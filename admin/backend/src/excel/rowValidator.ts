import type { ParsedRow, RowValidationError } from "../types/excel.types.js";

export interface PortRecord {
  id: number;
  name: string;
  location_id: number;
}

/**
 * Validates a parsed row against PRD §4.6 rules, DB constraints,
 * port-to-location membership, and in-sheet duplicate detection.
 */
export function validateParsedRow(
  row: ParsedRow,
  portsByName: Map<string, PortRecord>,
  selectedLocationId: number,
  seenPairsInSheet: Set<string>
): RowValidationError[] {
  const errors: RowValidationError[] = [];

  if (!row.hblNumber) {
    errors.push({
      sheetName: row.sheetName,
      rowNumber: row.rowNumber,
      hblNumber: null,
      containerNumber: row.containerNumber,
      fieldName: "HBL NUMBER",
      errorCode: "MISSING_HBL",
      errorMessage: "HBL NUMBER is required",
    });
  } else if (row.hblNumber.length > 100) {
    errors.push({
      sheetName: row.sheetName,
      rowNumber: row.rowNumber,
      hblNumber: row.hblNumber,
      containerNumber: row.containerNumber,
      fieldName: "HBL NUMBER",
      errorCode: "INVALID_HBL_LENGTH",
      errorMessage: "HBL NUMBER exceeds 100 characters",
    });
  }

  if (!row.containerNumber || !row.containerRaw) {
    errors.push({
      sheetName: row.sheetName,
      rowNumber: row.rowNumber,
      hblNumber: row.hblNumber,
      containerNumber: null,
      fieldName: "CONTAINER NO",
      errorCode: "MISSING_CONTAINER",
      errorMessage: "CONTAINER NO is required",
    });
  } else if (row.containerNumber.length > 50) {
    errors.push({
      sheetName: row.sheetName,
      rowNumber: row.rowNumber,
      hblNumber: row.hblNumber,
      containerNumber: row.containerNumber,
      fieldName: "CONTAINER NO",
      errorCode: "INVALID_CONTAINER_LENGTH",
      errorMessage: "CONTAINER NO exceeds 50 characters",
    });
  }

  if (!row.portOfLoading) {
    errors.push({
      sheetName: row.sheetName,
      rowNumber: row.rowNumber,
      hblNumber: row.hblNumber,
      containerNumber: row.containerNumber,
      fieldName: "PORT OF LOADING",
      errorCode: "MISSING_PORT_OF_LOADING",
      errorMessage: "PORT OF LOADING is required",
    });
  } else {
    const port = portsByName.get(row.portOfLoading.trim().toLowerCase());
    if (!port) {
      errors.push({
        sheetName: row.sheetName,
        rowNumber: row.rowNumber,
        hblNumber: row.hblNumber,
        containerNumber: row.containerNumber,
        fieldName: "PORT OF LOADING",
        errorCode: "UNKNOWN_PORT",
        errorMessage: `Unrecognized PORT OF LOADING: "${row.portOfLoading}"`,
      });
    } else if (port.location_id !== selectedLocationId) {
      errors.push({
        sheetName: row.sheetName,
        rowNumber: row.rowNumber,
        hblNumber: row.hblNumber,
        containerNumber: row.containerNumber,
        fieldName: "PORT OF LOADING",
        errorCode: "PORT_LOCATION_MISMATCH",
        errorMessage: `Port "${row.portOfLoading}" does not belong to the selected location`,
      });
    }
  }

  if (row.stuffingDateInvalid) {
    errors.push({
      sheetName: row.sheetName,
      rowNumber: row.rowNumber,
      hblNumber: row.hblNumber,
      containerNumber: row.containerNumber,
      fieldName: "STUFFING DATE",
      errorCode: "INVALID_DATE",
      errorMessage: "STUFFING DATE is not a valid date",
    });
  }

  for (const numErr of row.numericErrors) {
    errors.push({
      sheetName: row.sheetName,
      rowNumber: row.rowNumber,
      hblNumber: row.hblNumber,
      containerNumber: row.containerNumber,
      fieldName: numErr.field,
      errorCode: "INVALID_NUMBER",
      errorMessage: numErr.message,
    });
  }

  if (row.hblNumber && row.containerNumber) {
    const pairKey = `${row.hblNumber.toUpperCase()}::${row.containerNumber.toUpperCase()}`;
    if (seenPairsInSheet.has(pairKey)) {
      errors.push({
        sheetName: row.sheetName,
        rowNumber: row.rowNumber,
        hblNumber: row.hblNumber,
        containerNumber: row.containerNumber,
        fieldName: "HBL NUMBER / CONTAINER NO",
        errorCode: "DUPLICATE_ROW_IN_SHEET",
        errorMessage: `Duplicate HBL (${row.hblNumber}) and Container (${row.containerNumber}) in sheet "${row.sheetName}"`,
      });
    } else {
      seenPairsInSheet.add(pairKey);
    }
  }

  return errors;
}
