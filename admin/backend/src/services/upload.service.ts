import crypto from "node:crypto";
import { upload_status } from "@prisma/client";
import { prisma } from "../db/prisma.js";
import { AppError } from "../middleware/errorHandler.js";
import {
  extractHeaderCells,
  isRowEmpty,
  loadWorkbook,
  previewWorkbook,
} from "../excel/workbookReader.js";
import { mapHeaders } from "../excel/headerMapper.js";
import { parseSheetRow } from "../excel/rowParser.js";
import { validateParsedRow, type PortRecord } from "../excel/rowValidator.js";
import {
  prefetchUpsertCaches,
  upsertShipmentRow,
} from "./upsert.service.js";
import type {
  ParsedRow,
  RowValidationError,
  SheetPreviewInfo,
} from "../types/excel.types.js";

export async function previewExcelUpload(
  buffer: Buffer,
  fileName: string
): Promise<{ fileName: string; sheets: SheetPreviewInfo[] }> {
  const workbook = await loadWorkbook(buffer);
  const sheets = previewWorkbook(workbook);
  return { fileName, sheets };
}

export interface ProcessUploadInput {
  buffer: Buffer;
  fileName: string;
  selectedSheets: string[];
  locationId: number;
  userId: string;
}

export async function processExcelUpload(input: ProcessUploadInput) {
  const { buffer, fileName, selectedSheets, locationId, userId } = input;

  if (selectedSheets.length === 0) {
    throw new AppError(400, "At least one sheet must be selected");
  }

  const location = await prisma.locations.findUnique({
    where: { id: locationId },
  });
  if (!location || !location.is_active) {
    throw new AppError(400, "Invalid or inactive operational location");
  }

  const workbook = await loadWorkbook(buffer);
  const availableSheetNames = new Set(workbook.sheets.map((s) => s.name));

  for (const sheetName of selectedSheets) {
    if (!availableSheetNames.has(sheetName)) {
      throw new AppError(
        400,
        `Selected sheet "${sheetName}" was not found in workbook`
      );
    }
  }

  const allPorts = await prisma.ports.findMany({
    where: { is_active: true },
    select: { id: true, name: true, location_id: true },
  });
  const portsByName = new Map<string, PortRecord>(
    allPorts.map((p) => [p.name.trim().toLowerCase(), p])
  );

  const fileHash = crypto.createHash("sha256").update(buffer).digest("hex");

  const batch = await prisma.upload_batches.create({
    data: {
      uploaded_by: userId,
      location_id: locationId,
      file_name: fileName,
      file_hash: fileHash,
      selected_sheets: selectedSheets,
      status: upload_status.PROCESSING,
    },
  });

  let totalRows = 0;
  let insertedCount = 0;
  let updatedCount = 0;
  let unchangedCount = 0;
  let failedCount = 0;
  const collectedErrors: RowValidationError[] = [];

  for (const sheetName of selectedSheets) {
    const sheet = workbook.getSheet(sheetName);
    if (!sheet) continue;

    const headerCells = extractHeaderCells(sheet);
    const mapping = mapHeaders(headerCells);
    const maxCol = headerCells.length;

    if (
      mapping.missingRequiredHeaders.length > 0 ||
      mapping.detectedType === "UNKNOWN"
    ) {
      collectedErrors.push({
        sheetName,
        rowNumber: 1,
        hblNumber: null,
        containerNumber: null,
        fieldName: "HEADER",
        errorCode: "INVALID_SHEET_STRUCTURE",
        errorMessage: `Missing required headers: ${mapping.missingRequiredHeaders.join(", ")}`,
      });
      failedCount++;
      totalRows++;
      continue;
    }

    const seenPairsInSheet = new Set<string>();
    const validRows: Array<{ parsed: ParsedRow; port: PortRecord }> = [];

    for (let r = 1; r < sheet.rows.length; r++) {
      const excelRow = sheet.rows[r];
      if (isRowEmpty(excelRow, maxCol)) continue;

      const excelRowNumber = r + 1;
      totalRows++;

      const parsed = parseSheetRow(
        excelRow,
        sheetName,
        excelRowNumber,
        mapping.detectedType,
        mapping.columnMap
      );

      const validationErrors = validateParsedRow(
        parsed,
        portsByName,
        locationId,
        seenPairsInSheet
      );

      if (validationErrors.length > 0) {
        collectedErrors.push(...validationErrors);
        failedCount++;
        continue;
      }

      const port = portsByName.get(parsed.portOfLoading!.trim().toLowerCase())!;
      validRows.push({ parsed, port });
    }

    // Prefetch existing shipments, containers & relationships in 3 bulk queries
    const caches = await prefetchUpsertCaches(validRows.map((v) => v.parsed));

    for (const { parsed, port } of validRows) {
      try {
        const outcome = await upsertShipmentRow(parsed, port, batch.id, caches);
        if (outcome === "INSERTED") insertedCount++;
        else if (outcome === "UPDATED") updatedCount++;
        else unchangedCount++;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Database UPSERT failed";
        collectedErrors.push({
          sheetName,
          rowNumber: parsed.rowNumber,
          hblNumber: parsed.hblNumber,
          containerNumber: parsed.containerNumber,
          fieldName: null as unknown as string,
          errorCode: "DB_UPSERT_ERROR",
          errorMessage: message.slice(0, 500),
        });
        failedCount++;
      }
    }
  }

  if (collectedErrors.length > 0) {
    await prisma.upload_errors.createMany({
      data: collectedErrors.map((e) => ({
        batch_id: batch.id,
        sheet_name: e.sheetName,
        row_number: e.rowNumber,
        hbl_number: e.hblNumber,
        container_number: e.containerNumber,
        field_name: e.fieldName ?? null,
        error_code: e.errorCode,
        error_message: e.errorMessage,
      })),
    });
  }

  let finalStatus: upload_status = upload_status.COMPLETED;
  if (failedCount > 0 && insertedCount + updatedCount + unchangedCount === 0) {
    finalStatus = upload_status.FAILED;
  } else if (failedCount > 0) {
    finalStatus = upload_status.PARTIAL_SUCCESS;
  }

  const completedBatch = await prisma.upload_batches.update({
    where: { id: batch.id },
    data: {
      status: finalStatus,
      total_rows: totalRows,
      inserted_count: insertedCount,
      updated_count: updatedCount,
      unchanged_count: unchangedCount,
      failed_count: failedCount,
      completed_at: new Date(),
    },
  });

  return {
    batch: completedBatch,
    errors: collectedErrors,
  };
}
