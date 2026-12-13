import ExcelJS from "exceljs";
import { mapHeaders } from "./headerMapper.js";
import type { SheetPreviewInfo } from "../types/excel.types.js";
import { AppError } from "../middleware/errorHandler.js";

export async function loadWorkbook(buffer: Buffer): Promise<ExcelJS.Workbook> {
  const workbook = new ExcelJS.Workbook();
  try {
    await workbook.xlsx.load(buffer as unknown as ArrayBuffer);
  } catch {
    throw new AppError(400, "Invalid or corrupt Excel (.xlsx) workbook");
  }

  if (workbook.worksheets.length === 0) {
    throw new AppError(400, "Workbook contains no worksheets");
  }

  return workbook;
}

export function isRowEmpty(row: ExcelJS.Row, maxCol: number): boolean {
  for (let c = 1; c <= maxCol; c++) {
    const val = row.getCell(c).value;
    if (val !== null && val !== undefined && String(val).trim() !== "") {
      return false;
    }
  }
  return true;
}

export function extractHeaderCells(sheet: ExcelJS.Worksheet): unknown[] {
  const headerRow = sheet.getRow(1);
  const maxCol = Math.max(headerRow.cellCount, sheet.columnCount);
  const cells: unknown[] = [];
  for (let c = 1; c <= maxCol; c++) {
    cells.push(headerRow.getCell(c).value);
  }
  return cells;
}

export function previewWorkbook(workbook: ExcelJS.Workbook): SheetPreviewInfo[] {
  return workbook.worksheets.map((sheet) => {
    const headerCells = extractHeaderCells(sheet);
    const mapping = mapHeaders(headerCells);
    const maxCol = headerCells.length;

    let rowCount = 0;
    for (let r = 2; r <= sheet.rowCount; r++) {
      if (!isRowEmpty(sheet.getRow(r), maxCol)) {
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
