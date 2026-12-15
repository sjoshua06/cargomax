import type { shipment_type } from "@prisma/client";
import type { CanonicalFieldKey, ParsedRow } from "../types/excel.types.js";

function toTrimmedString(val: unknown): string | null {
  if (val === null || val === undefined) return null;
  if (val instanceof Date) {
    if (Number.isNaN(val.getTime())) return null;
    const dd = String(val.getUTCDate()).padStart(2, "0");
    const mm = String(val.getUTCMonth() + 1).padStart(2, "0");
    const yyyy = val.getUTCFullYear();
    return `${dd}.${mm}.${yyyy}`;
  }
  const str = String(val).trim();
  return str === "" ? null : str;
}

/**
 * Splits `TSTU1000000/20GP` into:
 * - containerRaw: `TSTU1000000/20GP`
 * - containerNumber: `TSTU1000000`
 * - containerType: `20GP`
 */
export function parseContainerField(raw: string | null): {
  containerRaw: string | null;
  containerNumber: string | null;
  containerType: string | null;
} {
  if (!raw) {
    return { containerRaw: null, containerNumber: null, containerType: null };
  }

  const trimmed = raw.trim().toUpperCase();
  const slashIdx = trimmed.indexOf("/");
  if (slashIdx === -1) {
    return {
      containerRaw: trimmed,
      containerNumber: trimmed,
      containerType: null,
    };
  }

  const base = trimmed.slice(0, slashIdx).trim();
  const suffix = trimmed.slice(slashIdx + 1).trim();
  return {
    containerRaw: trimmed,
    containerNumber: base || trimmed,
    containerType: suffix || null,
  };
}

const MONTHS: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

/**
 * Parses `DD.MM.YYYY`, `DD-MM-YYYY`, `YYYY-MM-DD`, `DD-MMM-YY`, or Date into UTC Date.
 */
export function parseStuffingDate(val: unknown): {
  date: Date | null;
  invalid: boolean;
} {
  if (val === null || val === undefined) {
    return { date: null, invalid: false };
  }

  if (val instanceof Date && !Number.isNaN(val.getTime())) {
    return {
      date: new Date(
        Date.UTC(val.getUTCFullYear(), val.getUTCMonth(), val.getUTCDate())
      ),
      invalid: false,
    };
  }

  const str = String(val).trim();
  if (!str) return { date: null, invalid: false };

  // DD.MM.YYYY or DD/MM/YYYY or DD-MM-YYYY
  const dmy = str.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (dmy) {
    const day = Number(dmy[1]);
    const month = Number(dmy[2]);
    const year = Number(dmy[3]);
    const dt = new Date(Date.UTC(year, month - 1, day));
    if (
      dt.getUTCFullYear() === year &&
      dt.getUTCMonth() === month - 1 &&
      dt.getUTCDate() === day
    ) {
      return { date: dt, invalid: false };
    }
    return { date: null, invalid: true };
  }

  // DD-MMM-YY or DD-MMM-YYYY (e.g. 08-Nov-26)
  const dMonY = str.match(/^(\d{1,2})[- ]([A-Za-z]{3})[- ](\d{2,4})$/);
  if (dMonY) {
    const day = Number(dMonY[1]);
    const mon = MONTHS[dMonY[2].toLowerCase()];
    const rawYear = Number(dMonY[3]);
    const year = rawYear < 100 ? 2000 + rawYear : rawYear;
    if (mon !== undefined) {
      const dt = new Date(Date.UTC(year, mon, day));
      if (
        dt.getUTCFullYear() === year &&
        dt.getUTCMonth() === mon &&
        dt.getUTCDate() === day
      ) {
        return { date: dt, invalid: false };
      }
    }
    return { date: null, invalid: true };
  }

  // YYYY-MM-DD
  const ymd = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (ymd) {
    const year = Number(ymd[1]);
    const month = Number(ymd[2]);
    const day = Number(ymd[3]);
    const dt = new Date(Date.UTC(year, month - 1, day));
    if (
      dt.getUTCFullYear() === year &&
      dt.getUTCMonth() === month - 1 &&
      dt.getUTCDate() === day
    ) {
      return { date: dt, invalid: false };
    }
    return { date: null, invalid: true };
  }

  return { date: null, invalid: true };
}

function parseNumber(
  val: unknown,
  field: string,
  integerOnly: boolean,
  errors: Array<{ field: string; message: string }>
): number | null {
  if (val === null || val === undefined) return null;
  if (typeof val === "string" && val.trim() === "") return null;

  const num =
    typeof val === "number" ? val : Number(String(val).replace(/,/g, "").trim());
  if (!Number.isFinite(num)) {
    errors.push({ field, message: `${field} must be a valid number` });
    return null;
  }
  if (num < 0) {
    errors.push({ field, message: `${field} cannot be negative` });
    return null;
  }
  if (integerOnly && !Number.isInteger(num)) {
    errors.push({ field, message: `${field} must be a whole integer` });
    return null;
  }
  return num;
}

export function parseSheetRow(
  row: unknown[],
  sheetName: string,
  rowNumber: number,
  shipmentType: shipment_type,
  columnMap: Map<number, CanonicalFieldKey>
): ParsedRow {
  const rawByKey = new Map<CanonicalFieldKey, unknown>();
  for (const [colIdx, key] of columnMap.entries()) {
    rawByKey.set(key, row[colIdx]);
  }

  const numericErrors: Array<{ field: string; message: string }> = [];
  const { containerRaw, containerNumber, containerType } = parseContainerField(
    toTrimmedString(rawByKey.get("containerRaw") ?? null)
  );
  const { date: stuffingDate, invalid: stuffingDateInvalid } = parseStuffingDate(
    rawByKey.get("stuffingDate") ?? null
  );

  return {
    sheetName,
    rowNumber,
    shipmentType,
    hblNumber: toTrimmedString(rawByKey.get("hblNumber") ?? null),
    jobNumber: toTrimmedString(rawByKey.get("jobNumber") ?? null),
    jobType: toTrimmedString(rawByKey.get("jobType") ?? null),
    customerName: toTrimmedString(rawByKey.get("customerName") ?? null),
    destinationPort: toTrimmedString(rawByKey.get("destinationPort") ?? null),
    finalDestination: toTrimmedString(rawByKey.get("finalDestination") ?? null),
    portOfLoading: toTrimmedString(rawByKey.get("portOfLoading") ?? null),
    containerRaw,
    containerNumber,
    containerType,
    volume: parseNumber(rawByKey.get("volume") ?? null, "VOLUME", false, numericErrors),
    grossWeight: parseNumber(
      rawByKey.get("grossWeight") ?? null,
      "GROSS WEIGHT",
      false,
      numericErrors
    ),
    packages: parseNumber(rawByKey.get("packages") ?? null, "PKGS", true, numericErrors),
    sealNumber: toTrimmedString(rawByKey.get("sealNumber") ?? null),
    mblNumber: toTrimmedString(rawByKey.get("mblNumber") ?? null),
    carrierColoaderName: toTrimmedString(
      rawByKey.get("carrierColoaderName") ?? null
    ),
    agentName: toTrimmedString(rawByKey.get("agentName") ?? null),
    stuffingDate,
    stuffingDateInvalid,
    feederVesselVoy: toTrimmedString(rawByKey.get("feederVesselVoy") ?? null),
    etdMaa: toTrimmedString(rawByKey.get("etdMaa") ?? null),
    etaHub: toTrimmedString(rawByKey.get("etaHub") ?? null),
    motherVesselVoy: toTrimmedString(rawByKey.get("motherVesselVoy") ?? null),
    etdHub: toTrimmedString(rawByKey.get("etdHub") ?? null),
    etaDest: toTrimmedString(rawByKey.get("etaDest") ?? null),
    secondLegConnection: toTrimmedString(
      rawByKey.get("secondLegConnection") ?? null
    ),
    etdSecondHub: toTrimmedString(rawByKey.get("etdSecondHub") ?? null),
    etaFinalDestination: toTrimmedString(
      rawByKey.get("etaFinalDestination") ?? null
    ),
    thirdLegConnection: toTrimmedString(
      rawByKey.get("thirdLegConnection") ?? null
    ),
    etdThirdHub: toTrimmedString(rawByKey.get("etdThirdHub") ?? null),
    deliveryStatus: toTrimmedString(rawByKey.get("deliveryStatus") ?? null),
    doReleasedOn: toTrimmedString(rawByKey.get("doReleasedOn") ?? null),
    numericErrors,
  };
}
