import * as XLSX from "xlsx";
import { mapHeaders } from "./headerMapper.js";
import type { SheetPreviewInfo } from "../types/excel.types.js";
import { AppError } from "../middleware/errorHandler.js";

export interface LoadedSheet {
  name: string;
  rows: unknown[][];
}

export interface LoadedWorkbook {
  sheets: LoadedSheet[];
  getSheet(name: string): LoadedSheet | undefined;
}

export async function loadWorkbook(buffer: Buffer): Promise<LoadedWorkbook> {
  let wb: XLSX.WorkBook;
  try {
    wb = XLSX.read(buffer, {
      type: "buffer",
      cellDates: true,
      cellNF: false,
      cellText: false,
    });
  } catch {
    throw new AppError(400, "Invalid or corrupt Excel (.xlsx) workbook");
  }

  if (!wb.SheetNames || wb.SheetNames.length === 0) {
    throw new AppError(400, "Workbook contains no worksheets");
  }

  const sheets: LoadedSheet[] = wb.SheetNames.map((name) => {
    const ws = wb.Sheets[name];
    const rows = XLSX.utils.sheet_to_json<unknown[]>(ws, {
      header: 1,
      defval: null,
      raw: true,
      blankrows: false,
    });
    return { name, rows };
  });

  const byName = new Map(sheets.map((s) => [s.name, s]));

  return {
    sheets,
    getSheet(name: string) {
      return byName.get(name);
    },
  };
}

export function isRowEmpty(row: unknown[], maxCol: number): boolean {
  const limit = Math.min(row.length, maxCol);
  for (let c = 0; c < limit; c++) {
    const val = row[c];
    if (val !== null && val !== undefined && String(val).trim() !== "") {
      return false;
    }
  }
  return true;
}

export function extractHeaderCells(sheet: LoadedSheet): unknown[] {
  return sheet.rows[0] ?? [];
}

export function previewWorkbook(workbook: LoadedWorkbook): SheetPreviewInfo[] {
  return workbook.sheets.map((sheet) => {
    const headerCells = extractHeaderCells(sheet);
    const mapping = mapHeaders(headerCells);
    const maxCol = headerCells.length;

    let rowCount = 0;
    for (let r = 1; r < sheet.rows.length; r++) {
      if (!isRowEmpty(sheet.rows[r], maxCol)) {
        rowCount++;
      }
    }

    return {
      name: sheet.name,
      rowCount,
      detectedType: mapping.detectedType,
      matchedHeaders: mapping.matchedHeaders,
      missingRequiredHeaders: mapping.missingRequiredHeaders,
      isValidStructure:
        mapping.missingRequiredHeaders.length === 0 &&
        mapping.detectedType !== "UNKNOWN",
    };
  });
}
