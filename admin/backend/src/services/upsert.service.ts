import {
  Prisma,
  type containers,
  type shipment_containers,
  type shipments,
} from "@prisma/client";
import { prisma } from "../db/prisma.js";
import type { ParsedRow } from "../types/excel.types.js";
import type { PortRecord } from "../excel/rowValidator.js";

export type RowOutcome = "INSERTED" | "UPDATED" | "UNCHANGED";

export interface UpsertCaches {
  shipmentsByHbl: Map<string, shipments>;
  containersByNumber: Map<string, containers>;
  relsByPair: Map<string, shipment_containers>;
}

function valuesEqual(incoming: unknown, existing: unknown): boolean {
  if (incoming === null || incoming === undefined) return true;
  if (existing === null || existing === undefined) return false;

  if (incoming instanceof Date && existing instanceof Date) {
    return (
      incoming.toISOString().slice(0, 10) === existing.toISOString().slice(0, 10)
    );
  }
  if (existing instanceof Prisma.Decimal) {
    return Number(incoming) === Number(existing.toString());
  }
  return String(incoming) === String(existing);
}

/**
 * Builds an update patch containing ONLY non-null incoming fields whose values
 * differ from the existing database record. Blank Excel cells (`null`) never
 * overwrite existing database values (PRD §4.5).
 */
export function buildNonBlankDiff<T extends Record<string, unknown>>(
  incoming: Partial<T>,
  existing: T
): { patch: Partial<T>; hasChanges: boolean } {
  const patch: Partial<T> = {};
  let hasChanges = false;

  for (const [key, val] of Object.entries(incoming)) {
    if (val === null || val === undefined) continue;
    const current = existing[key];
    if (!valuesEqual(val, current)) {
      (patch as Record<string, unknown>)[key] = val;
      hasChanges = true;
    }
  }

  return { patch, hasChanges };
}

export async function prefetchUpsertCaches(
  rows: ParsedRow[]
): Promise<UpsertCaches> {
  const hbls = Array.from(
    new Set(rows.map((r) => r.hblNumber).filter((v): v is string => Boolean(v)))
  );
  const containerNums = Array.from(
    new Set(
      rows.map((r) => r.containerNumber).filter((v): v is string => Boolean(v))
    )
  );

  const [existingShipments, existingContainers] = await Promise.all([
    hbls.length > 0
      ? prisma.shipments.findMany({ where: { hbl_number: { in: hbls } } })
      : Promise.resolve([]),
    containerNums.length > 0
      ? prisma.containers.findMany({
          where: { container_number: { in: containerNums } },
        })
      : Promise.resolve([]),
  ]);

  const shipmentsByHbl = new Map(
    existingShipments.map((s) => [s.hbl_number, s])
  );
  const containersByNumber = new Map(
    existingContainers.map((c) => [c.container_number, c])
  );

  const shipmentIds = existingShipments.map((s) => s.id);
  const containerIds = existingContainers.map((c) => c.id);

  const existingRels =
    shipmentIds.length > 0 && containerIds.length > 0
      ? await prisma.shipment_containers.findMany({
          where: {
            shipment_id: { in: shipmentIds },
            container_id: { in: containerIds },
          },
        })
      : [];

  const relsByPair = new Map(
    existingRels.map((r) => [`${r.shipment_id}::${r.container_id}`, r])
  );

  return { shipmentsByHbl, containersByNumber, relsByPair };
}

export async function upsertShipmentRow(
  row: ParsedRow,
  port: PortRecord,
  batchId: string,
  caches: UpsertCaches
): Promise<RowOutcome> {
  const hblNumber = row.hblNumber!;
  const containerNumber = row.containerNumber!;
  const containerRaw = row.containerRaw!;

  // 1. Find or create/update Shipment by unique hbl_number
  let shipment = caches.shipmentsByHbl.get(hblNumber);

  const incomingShipmentFields = {
    job_number: row.jobNumber,
    job_type: row.jobType,
    customer_name: row.customerName,
    destination_port: row.destinationPort,
    final_destination: row.finalDestination,
  };

  if (!shipment) {
    shipment = await prisma.shipments.upsert({
      where: { hbl_number: hblNumber },
      create: {
        hbl_number: hblNumber,
        shipment_type: row.shipmentType,
        ...incomingShipmentFields,
      },
      update: {},
    });
    caches.shipmentsByHbl.set(hblNumber, shipment);
  } else {
    const { patch, hasChanges } = buildNonBlankDiff(
      incomingShipmentFields,
      shipment
    );
    if (hasChanges) {
      shipment = await prisma.shipments.update({
        where: { id: shipment.id },
        data: { ...patch, updated_at: new Date() },
      });
      caches.shipmentsByHbl.set(hblNumber, shipment);
    }
  }

  // 2. Find or create Container by unique container_number
  let container = caches.containersByNumber.get(containerNumber);

  if (!container) {
    container = await prisma.containers.upsert({
      where: { container_number: containerNumber },
      create: { container_number: containerNumber },
      update: {},
    });
    caches.containersByNumber.set(containerNumber, container);
  }

  // 3. Find or create/update Shipment-Container relationship
  const pairKey = `${shipment.id}::${container.id}`;
  const existingRel = caches.relsByPair.get(pairKey);

  const incomingRelFields = {
    location_id: port.location_id,
    port_id: port.id,
    container_raw: containerRaw,
    container_type: row.containerType,
    volume: row.volume !== null ? new Prisma.Decimal(row.volume) : null,
    gross_weight:
      row.grossWeight !== null ? new Prisma.Decimal(row.grossWeight) : null,
    packages: row.packages,
    seal_number: row.sealNumber,
    mbl_number: row.mblNumber,
    carrier_coloader_name: row.carrierColoaderName,
    agent_name: row.agentName,
    stuffing_date: row.stuffingDate,
    feeder_vessel_voy: row.feederVesselVoy,
    etd_maa: row.etdMaa,
    eta_hub: row.etaHub,
    mother_vessel_voy: row.motherVesselVoy,
    etd_hub: row.etdHub,
    eta_dest: row.etaDest,
    second_leg_connection: row.secondLegConnection,
    etd_second_hub: row.etdSecondHub,
    eta_final_destination: row.etaFinalDestination,
    third_leg_connection: row.thirdLegConnection,
    etd_third_hub: row.etdThirdHub,
    delivery_status: row.deliveryStatus,
    do_released_on: row.doReleasedOn,
  };

  if (!existingRel) {
    const createdRel = await prisma.shipment_containers.create({
      data: {
        shipment_id: shipment.id,
        container_id: container.id,
        last_upload_id: batchId,
        ...incomingRelFields,
        status_updated_at: row.deliveryStatus ? new Date() : null,
      },
    });
    caches.relsByPair.set(pairKey, createdRel);
    return "INSERTED";
  }

  const { patch, hasChanges } = buildNonBlankDiff(incomingRelFields, existingRel);

  if (!hasChanges) {
    return "UNCHANGED";
  }

  const statusChanged = "delivery_status" in patch;

  const updatedRel = await prisma.shipment_containers.update({
    where: { id: existingRel.id },
    data: {
      ...patch,
      last_upload_id: batchId,
      updated_at: new Date(),
      ...(statusChanged ? { status_updated_at: new Date() } : {}),
    },
  });
  caches.relsByPair.set(pairKey, updatedRel);

  return "UPDATED";
}
