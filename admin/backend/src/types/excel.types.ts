import type { shipment_type } from "@prisma/client";

export type CanonicalFieldKey =
  | "jobNumber"
  | "hblNumber"
  | "portOfLoading"
  | "destinationPort"
  | "finalDestination"
  | "containerRaw"
  | "feederVesselVoy"
  | "etdMaa"
  | "etaHub"
  | "volume"
  | "grossWeight"
  | "packages"
  | "motherVesselVoy"
  | "etdHub"
  | "etaDest"
  | "secondLegConnection"
  | "etdSecondHub"
  | "etaFinalDestination"
  | "sealNumber"
  | "agentName"
  | "customerName"
  | "jobType"
  | "mblNumber"
  | "carrierColoaderName"
  | "stuffingDate"
  | "deliveryStatus"
  | "doReleasedOn"
  | "thirdLegConnection"
  | "etdThirdHub";

export interface HeaderMappingResult {
  /** Maps 1-based Excel column index -> canonical field key */
  columnMap: Map<number, CanonicalFieldKey>;
  matchedHeaders: string[];
  missingRequiredHeaders: string[];
  detectedType: shipment_type | "UNKNOWN";
}

export interface SheetPreviewInfo {
  name: string;
  rowCount: number;
  detectedType: shipment_type | "UNKNOWN";
  matchedHeaders: string[];
  missingRequiredHeaders: string[];
  isValidStructure: boolean;
}

export interface ParsedRow {
  sheetName: string;
  rowNumber: number;
  shipmentType: shipment_type;
  hblNumber: string | null;
  jobNumber: string | null;
  jobType: string | null;
  customerName: string | null;
  destinationPort: string | null;
  finalDestination: string | null;
  portOfLoading: string | null;
  containerRaw: string | null;
  containerNumber: string | null;
  containerType: string | null;
  volume: number | null;
  grossWeight: number | null;
  packages: number | null;
  sealNumber: string | null;
  mblNumber: string | null;
  carrierColoaderName: string | null;
  agentName: string | null;
  stuffingDate: Date | null;
  stuffingDateInvalid: boolean;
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
  deliveryStatus: string | null;
  doReleasedOn: string | null;
  numericErrors: Array<{ field: string; message: string }>;
}

export interface RowValidationError {
  sheetName: string;
  rowNumber: number;
  hblNumber: string | null;
  containerNumber: string | null;
  fieldName: string;
  errorCode: string;
  errorMessage: string;
}
