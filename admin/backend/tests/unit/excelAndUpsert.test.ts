import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { Prisma } from "@prisma/client";
import {
  extractHeaderCells,
  loadWorkbook,
  previewWorkbook,
} from "../../src/excel/workbookReader.js";
import { mapHeaders } from "../../src/excel/headerMapper.js";
import {
  parseContainerField,
  parseSheetRow,
  parseStuffingDate,
} from "../../src/excel/rowParser.js";
import { validateParsedRow, type PortRecord } from "../../src/excel/rowValidator.js";
import { buildNonBlankDiff } from "../../src/services/upsert.service.js";

const MOCK_XLSX_PATH = path.resolve(
  import.meta.dirname,
  "../../CargoMax_Mock_FCL_LCL_50_each.xlsx"
);

describe("Excel Workbook & Header Mapping", () => {
  it("previews CargoMax_Mock_FCL_LCL_50_each.xlsx and detects FCL/LCL without depending on filename", async () => {
    const buffer = fs.readFileSync(MOCK_XLSX_PATH);
    const workbook = await loadWorkbook(buffer);
    const previews = previewWorkbook(workbook);

    expect(previews).toHaveLength(2);
    expect(previews[0]).toMatchObject({
      name: "FCL 26-27",
      rowCount: 50,
      detectedType: "FCL",
      isValidStructure: true,
      missingRequiredHeaders: [],
    });
    expect(previews[1]).toMatchObject({
      name: "LCL 26-27",
      rowCount: 50,
      detectedType: "LCL",
      isValidStructure: true,
      missingRequiredHeaders: [],
    });
  });

  it("maps approved FCL / LCL headers including DO RELEASED ON & FINAL DESTINATION and ignores SHIPPING BILL NO & duplicate REMARKS", async () => {
    const buffer = fs.readFileSync(MOCK_XLSX_PATH);
    const workbook = await loadWorkbook(buffer);

    const fclSheet = workbook.getWorksheet("FCL 26-27")!;
    const fclMap = mapHeaders(extractHeaderCells(fclSheet));
    expect(fclMap.columnMap.size).toBe(28);
    expect(fclMap.matchedHeaders).not.toContain("SHIPPING BILL NO");
    expect(fclMap.matchedHeaders).not.toContain("REMARKS");

    const lclSheet = workbook.getWorksheet("LCL 26-27")!;
    const lclMap = mapHeaders(extractHeaderCells(lclSheet));
    expect(lclMap.columnMap.size).toBe(26);

    const customMap = mapHeaders([
      "HBL NUMBER",
      "CONTAINER NO",
      "PORT OF LOADING",
      "PORT",
      "FINAL DESTINATION",
      "DO RELEASED ON",
    ]);
    expect(customMap.matchedHeaders).toContain("FINAL DESTINATION");
    expect(customMap.matchedHeaders).toContain("DO RELEASED ON");
  });

  it("preserves combined ETD/ETA strings verbatim and parses container suffix", async () => {
    const buffer = fs.readFileSync(MOCK_XLSX_PATH);
    const workbook = await loadWorkbook(buffer);
    const fclSheet = workbook.getWorksheet("FCL 26-27")!;
    const fclMap = mapHeaders(extractHeaderCells(fclSheet));

    const parsed = parseSheetRow(
      fclSheet.getRow(2),
      "FCL 26-27",
      2,
      "FCL",
      fclMap.columnMap
    );

    expect(parsed.hblNumber).toBe("990100000001");
    expect(parsed.containerRaw).toBe("TSTU1000000/20GP");
    expect(parsed.containerNumber).toBe("TSTU1000000");
    expect(parsed.containerType).toBe("20GP");
    expect(parsed.etdMaa).toBe("ETD MAA: 06.04.2026");
    expect(parsed.etaHub).toBe("ERA CMB:11.04.2026");
    expect(parsed.stuffingDate?.toISOString().slice(0, 10)).toBe("2026-04-02");
  });
});

describe("Parsing Helpers", () => {
  it("parses container numbers with and without size suffix", () => {
    expect(parseContainerField(" tstu1000001/40hc ")).toEqual({
      containerRaw: "TSTU1000001/40HC",
      containerNumber: "TSTU1000001",
      containerType: "40HC",
    });
    expect(parseContainerField("MSCU1234567")).toEqual({
      containerRaw: "MSCU1234567",
      containerNumber: "MSCU1234567",
      containerType: null,
    });
  });

  it("validates DD.MM.YYYY stuffing dates", () => {
    const valid = parseStuffingDate("14.05.2026");
    expect(valid.invalid).toBe(false);
    expect(valid.date?.toISOString().slice(0, 10)).toBe("2026-05-14");

    const invalid = parseStuffingDate("31.02.2026");
    expect(invalid.invalid).toBe(true);
    expect(invalid.date).toBeNull();
  });
});

describe("Validation & Blank-Cell Preservation", () => {
  it("preserves existing database values when incoming Excel cells are blank (null)", () => {
    const existing = {
      feeder_vessel_voy: "DEMO FEEDER 1",
      etd_maa: "ETD MAA: 06.04.2026",
      delivery_status: "IN TRANSIT",
      volume: new Prisma.Decimal("20.0000"),
    };

    const incoming = {
      feeder_vessel_voy: null,
      etd_maa: null,
      delivery_status: "DO RELEASED",
      volume: new Prisma.Decimal("20"),
    };

    const { patch, hasChanges } = buildNonBlankDiff(incoming, existing);
    expect(hasChanges).toBe(true);
    expect(patch).toEqual({ delivery_status: "DO RELEASED" });
    expect("feeder_vessel_voy" in patch).toBe(false);
    expect("etd_maa" in patch).toBe(false);
  });

  it("detects port-location mismatch and duplicate HBL+Container within the same sheet", () => {
    const portsByName = new Map<string, PortRecord>([
      ["chennai", { id: 1, name: "Chennai", location_id: 2 }],
      ["nhava sheva", { id: 4, name: "Nhava Sheva", location_id: 1 }],
    ]);
    const seen = new Set<string>();

    const baseRow = {
      sheetName: "FCL 26-27",
      rowNumber: 2,
      shipmentType: "FCL" as const,
      hblNumber: "990100000001",
      jobNumber: "99010000001",
      jobType: "FCL",
      customerName: "DEMO",
      destinationPort: "LONDON",
      portOfLoading: "Chennai",
      containerRaw: "TSTU1000000/20GP",
      containerNumber: "TSTU1000000",
      containerType: "20GP",
      volume: 20,
      grossWeight: 12000,
      packages: 10,
      sealNumber: null,
      mblNumber: null,
      carrierColoaderName: null,
      agentName: null,
      stuffingDate: null,
      stuffingDateInvalid: false,
      feederVesselVoy: null,
      etdMaa: null,
      etaHub: null,
      motherVesselVoy: null,
      etdHub: null,
      etaDest: null,
      secondLegConnection: null,
      etdSecondHub: null,
      etaFinalDestination: null,
      thirdLegConnection: null,
      etdThirdHub: null,
      deliveryStatus: null,
      numericErrors: [],
    };

    expect(validateParsedRow(baseRow, portsByName, 2, seen)).toHaveLength(0);

    const dupErrors = validateParsedRow(
      { ...baseRow, rowNumber: 3 },
      portsByName,
      2,
      seen
    );
    expect(dupErrors.some((e) => e.errorCode === "DUPLICATE_ROW_IN_SHEET")).toBe(true);

    const mismatchErrors = validateParsedRow(
      {
        ...baseRow,
        rowNumber: 4,
        hblNumber: "990100000002",
        portOfLoading: "Nhava Sheva",
      },
      portsByName,
      2,
      seen
    );
    expect(
      mismatchErrors.some((e) => e.errorCode === "PORT_LOCATION_MISMATCH")
    ).toBe(true);
  });
});
