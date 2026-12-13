import { Prisma, type shipment_type } from "@prisma/client";
import { prisma } from "../db/prisma.js";

export interface SearchShipmentsParams {
  query?: string;
  locationId?: number;
  shipmentType?: shipment_type;
  page: number;
  limit: number;
}

export async function searchShipments(params: SearchShipmentsParams) {
  const { query, locationId, shipmentType, page, limit } = params;
  const trimmed = query?.trim();

  const where: Prisma.shipment_containersWhereInput = {
    ...(locationId ? { location_id: locationId } : {}),
    ...(shipmentType ? { shipments: { shipment_type: shipmentType } } : {}),
    ...(trimmed
      ? {
          OR: [
            {
              shipments: {
                hbl_number: { contains: trimmed, mode: "insensitive" },
              },
            },
            {
              containers: {
                container_number: { contains: trimmed, mode: "insensitive" },
              },
            },
            {
              container_raw: { contains: trimmed, mode: "insensitive" },
            },
          ],
        }
      : {}),
  };

  const [total, records] = await Promise.all([
    prisma.shipment_containers.count({ where }),
    prisma.shipment_containers.findMany({
      where,
      orderBy: { updated_at: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        shipments: true,
        containers: true,
        locations: { select: { id: true, name: true, code: true } },
        ports: { select: { id: true, name: true, code: true } },
      },
    }),
  ]);

  return {
    records,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
}
