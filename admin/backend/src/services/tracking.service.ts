import { prisma } from "../db/prisma.js";

export interface PublicTrackingItem {
  hblNumber: string | null;
  containerNumber: string;
  containerType: string | null;
  shipmentType: "FCL" | "LCL";
  portOfLoading: string;
  destinationPort: string | null;
  finalDestination: string | null;
  volume: number | null;
  grossWeight: number | null;
  packages: number | null;
  feederVesselVoy: string | null;
  etdMaa: string | null;
  etaHub: string | null;
  motherVesselVoy: string | null;
  etdHub: string | null;
  etaDest: string | null;
  secondLegConnection: string | null;
  etdSecondHub: string | null;
  etaFinalDestination: string | null;
  thirdLegConnection: string | null;
  etdThirdHub: string | null;
  latestStatus: string | null;
  doReleasedOn: string | null;
  statusUpdatedAt: Date | null;
  isSharedLclContainer: boolean;
}

export type PublicTrackingResult =
  | { found: true; matchType: "HBL" | "CONTAINER"; items: PublicTrackingItem[]; notice?: string }
  | { found: false; message: string };

/**
 * Projects a raw DB shipment_container record to ONLY approved public tracking
 * fields (PRD §8.2). Internal & customer-private fields are never included.
 */
export function toPublicTrackingItem(
  row: {
    container_type: string | null;
    volume: { toString(): string } | number | null;
    gross_weight: { toString(): string } | number | null;
    packages: number | null;
    feeder_vessel_voy: string | null;
    etd_maa: string | null;
    eta_hub: string | null;
    mother_vessel_voy: string | null;
    etd_hub: string | null;
    eta_dest: string | null;
    second_leg_connection: string | null;
    etd_second_hub: string | null;
    eta_final_destination: string | null;
    third_leg_connection: string | null;
    etd_third_hub: string | null;
    delivery_status: string | null;
    do_released_on: string | null;
    latest_customer_status: string | null;
    status_updated_at: Date | null;
    shipments: {
      hbl_number: string;
      shipment_type: "FCL" | "LCL";
      destination_port: string | null;
      final_destination: string | null;
    };
    containers: { container_number: string };
    ports: { name: string };
  },
  maskHblForSharedLcl = false
): PublicTrackingItem {
  return {
    hblNumber: maskHblForSharedLcl ? null : row.shipments.hbl_number,
    containerNumber: row.containers.container_number,
    containerType: row.container_type,
    shipmentType: row.shipments.shipment_type,
    portOfLoading: row.ports.name,
    destinationPort: maskHblForSharedLcl ? null : row.shipments.destination_port,
    finalDestination: maskHblForSharedLcl ? null : row.shipments.final_destination,
    volume:
      maskHblForSharedLcl || row.volume === null ? null : Number(row.volume.toString()),
    grossWeight:
      maskHblForSharedLcl || row.gross_weight === null
        ? null
        : Number(row.gross_weight.toString()),
    packages: maskHblForSharedLcl ? null : row.packages,
    feederVesselVoy: row.feeder_vessel_voy,
    etdMaa: row.etd_maa,
    etaHub: row.eta_hub,
    motherVesselVoy: row.mother_vessel_voy,
    etdHub: row.etd_hub,
    etaDest: row.eta_dest,
    secondLegConnection: row.second_leg_connection,
    etdSecondHub: row.etd_second_hub,
    etaFinalDestination: row.eta_final_destination,
    thirdLegConnection: row.third_leg_connection,
    etdThirdHub: row.etd_third_hub,
    latestStatus: row.latest_customer_status ?? row.delivery_status,
    doReleasedOn: maskHblForSharedLcl ? null : row.do_released_on,
    statusUpdatedAt: row.status_updated_at,
    isSharedLclContainer: maskHblForSharedLcl,
  };
}

/**
 * Public shipment tracking lookup using OR logic (HBL OR Container).
 * Enforces LCL privacy (PRD §8.4): searching by a shared LCL container
 * never exposes other customers' HBL numbers.
 */
export async function lookupPublicTracking(
  rawQuery: string
): Promise<PublicTrackingResult> {
  const q = rawQuery.trim();
  if (!q) {
    return { found: false, message: "No matching shipment found." };
  }

  const baseContainerQuery = q.split("/")[0].trim().toUpperCase();

  const matches = await prisma.shipment_containers.findMany({
    where: {
      OR: [
        { shipments: { hbl_number: { equals: q, mode: "insensitive" } } },
        {
          containers: {
            container_number: { equals: baseContainerQuery, mode: "insensitive" },
          },
        },
        { container_raw: { equals: q, mode: "insensitive" } },
      ],
    },
    orderBy: { updated_at: "desc" },
    select: {
      container_type: true,
      volume: true,
      gross_weight: true,
      packages: true,
      feeder_vessel_voy: true,
      etd_maa: true,
      eta_hub: true,
      mother_vessel_voy: true,
      etd_hub: true,
      eta_dest: true,
      second_leg_connection: true,
      etd_second_hub: true,
      eta_final_destination: true,
      third_leg_connection: true,
      etd_third_hub: true,
      delivery_status: true,
      do_released_on: true,
      latest_customer_status: true,
      status_updated_at: true,
      shipments: {
        select: {
          hbl_number: true,
          shipment_type: true,
          destination_port: true,
          final_destination: true,
        },
      },
      containers: { select: { container_number: true } },
      ports: { select: { name: true } },
    },
  });

  if (matches.length === 0) {
    return { found: false, message: "No matching shipment found." };
  }

  const isHblMatch = matches.some(
    (m) => m.shipments.hbl_number.toLowerCase() === q.toLowerCase()
  );

  if (isHblMatch) {
    const hblRows = matches.filter(
      (m) => m.shipments.hbl_number.toLowerCase() === q.toLowerCase()
    );
    return {
      found: true,
      matchType: "HBL",
      items: hblRows.map((r) => toPublicTrackingItem(r, false)),
    };
  }

  // Container match: check if this is a shared LCL container (multiple distinct HBLs)
  const distinctHbls = new Set(matches.map((m) => m.shipments.hbl_number));
  const isSharedLcl =
    distinctHbls.size > 1 || matches[0].shipments.shipment_type === "LCL";

  if (isSharedLcl && distinctHbls.size > 1) {
    return {
      found: true,
      matchType: "CONTAINER",
      items: [toPublicTrackingItem(matches[0], true)],
      notice:
        "This is a shared LCL container. Enter your specific HBL number for shipment-level details.",
    };
  }

  return {
    found: true,
    matchType: "CONTAINER",
    items: matches.map((r) => toPublicTrackingItem(r, false)),
  };
}
