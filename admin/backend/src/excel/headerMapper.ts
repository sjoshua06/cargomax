import type {
  CanonicalFieldKey,
  HeaderMappingResult,
} from "../types/excel.types.js";

/**
 * Normalizes an Excel header string:
 * trims surrounding whitespace, collapses internal spaces, uppercases.
 */
export function normalizeHeader(raw: unknown): string {
  return String(raw ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toUpperCase();
}

/**
 * Explicit mapping of approved PRD §4.3 Excel headers (and known typos/aliases
 * present in CargoMax workbooks) to canonical field keys.
 *
 * Unapproved columns (e.g. SHIPPING BILL NO, REMARKS, MONTH, SALES NAME)
 * are intentionally omitted so they are never imported.
 */
const HEADER_ALIASES: Record<string, CanonicalFieldKey> = {
  "JOB NO": "jobNumber",
  "HBL NUMBER": "hblNumber",
  "PORT OF LOADING": "portOfLoading",
  PORT: "destinationPort",
  "FINAL DESTINATION": "finalDestination",
  "FINAL DESTIANTION": "finalDestination",
  "CONTAINER NO": "containerRaw",
  "FEEDER VESSEL & VOY": "feederVesselVoy",
  "ETD MAA": "etdMaa",
  "ETA HUB": "etaHub",
  VOLUME: "volume",
  "GROSS WEIGHT": "grossWeight",
  PKGS: "packages",
  "MOTHER VESSEL & VOY": "motherVesselVoy",
  "ETD HUB": "etdHub",
  "ETA DEST": "etaDest",
  "2LEG CONNECTION": "secondLegConnection",
  "ETD 2ND HUB": "etdSecondHub",
  "ETA FINAL DESTIANTION": "etaFinalDestination", // Matches actual Excel & PRD spelling
  "ETA FINAL DESTINATION": "etaFinalDestination",
  "SEAL NO": "sealNumber",
  "AGENT NAME": "agentName",
  "CUSTOMER NAME": "customerName",
  "JOB TYPE": "jobType",
  "MBL NUMBER": "mblNumber",
  "CARRIER / CO-LOADER NAME": "carrierColoaderName",
  "STUFFING DATE": "stuffingDate",
  "DELIVERY STATUS": "deliveryStatus",
  "DO RELEASED ON": "doReleasedOn",
  "D/O RELEASED ON": "doReleasedOn",
  "DO RELEASE DATE": "doReleasedOn",
  // FCL-only columns:
  "3LEG CONNECTION": "thirdLegConnection",
  "ETD 3RD HUB": "etdThirdHub",
};

const REQUIRED_HEADERS: Array<{ header: string; key: CanonicalFieldKey }> = [
  { header: "HBL NUMBER", key: "hblNumber" },
  { header: "CONTAINER NO", key: "containerRaw" },
  { header: "PORT OF LOADING", key: "portOfLoading" },
];

export function mapHeaders(headerCells: unknown[]): HeaderMappingResult {
  const columnMap = new Map<number, CanonicalFieldKey>();
  const seenKeys = new Set<CanonicalFieldKey>();
  const matchedHeaders: string[] = [];

  headerCells.forEach((raw, idx) => {
    const colIndex = idx + 1; // 1-based ExcelJS column index
    const normalized = normalizeHeader(raw);
    if (!normalized) return;

    const canonical = HEADER_ALIASES[normalized];
    if (!canonical || seenKeys.has(canonical)) return;

    seenKeys.add(canonical);
    columnMap.set(colIndex, canonical);
    matchedHeaders.push(normalized);
  });

  const missingRequiredHeaders = REQUIRED_HEADERS.filter(
    (req) => !seenKeys.has(req.key)
  ).map((req) => req.header);

  const hasFclColumns =
    seenKeys.has("thirdLegConnection") || seenKeys.has("etdThirdHub");

  let detectedType: HeaderMappingResult["detectedType"] = "UNKNOWN";
  if (missingRequiredHeaders.length === 0) {
    detectedType = hasFclColumns ? "FCL" : "LCL";
  }

  return {
    columnMap,
    matchedHeaders,
    missingRequiredHeaders,
    detectedType,
  };
}
