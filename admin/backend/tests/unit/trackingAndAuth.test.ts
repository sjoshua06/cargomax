import { describe, expect, it, vi } from "vitest";
import type { Request, Response, NextFunction } from "express";
import { toPublicTrackingItem } from "../../src/services/tracking.service.js";
import { authorize } from "../../src/middleware/authorize.js";

describe("Public Tracking Projection & LCL Privacy", () => {
  const sampleRow = {
    container_type: "40HC",
    volume: 20.15,
    gross_weight: 12037.5,
    packages: 11,
    feeder_vessel_voy: "DEMO FEEDER 1 - 101W",
    etd_maa: "ETD MAA: 06.04.2026",
    eta_hub: "ERA CMB:11.04.2026",
    mother_vessel_voy: "DEMO MOTHER 2 - 202W",
    etd_hub: "ETD PKL: 16.04.2026",
    eta_dest: "ETA LON: 03.05.2026",
    second_leg_connection: null,
    etd_second_hub: null,
    eta_final_destination: "ETA LON: 06.05.2026",
    third_leg_connection: null,
    etd_third_hub: null,
    delivery_status: "IN TRANSIT",
    do_released_on: "15.05.2026",
    latest_customer_status: null,
    status_updated_at: new Date("2026-04-10T00:00:00.000Z"),
    shipments: {
      hbl_number: "990200000001",
      shipment_type: "LCL" as const,
      destination_port: "LONDON GATEWAY PORT",
      final_destination: "BIRMINGHAM",
    },
    containers: { container_number: "TSTU2000000" },
    ports: { name: "Chennai" },
  };

  it("includes only approved public tracking fields", () => {
    const item = toPublicTrackingItem(sampleRow, false);
    expect(item.hblNumber).toBe("990200000001");
    expect(item.containerNumber).toBe("TSTU2000000");
    expect(item.portOfLoading).toBe("Chennai");
    expect(item.destinationPort).toBe("LONDON GATEWAY PORT");
    expect(item.finalDestination).toBe("BIRMINGHAM");
    expect(item.doReleasedOn).toBe("15.05.2026");
    expect(item.volume).toBe(20.15);
    expect(item.grossWeight).toBe(12037.5);
    expect(item.packages).toBe(11);
    expect(item.latestStatus).toBe("IN TRANSIT");
    expect(item.isSharedLclContainer).toBe(false);

    // Ensure no customer-private or internal keys exist
    expect("customer_name" in item).toBe(false);
    expect("agent_name" in item).toBe(false);
    expect("seal_number" in item).toBe(false);
    expect("mbl_number" in item).toBe(false);
  });

  it("masks HBL and destinationPort when searching a shared LCL container", () => {
    const masked = toPublicTrackingItem(sampleRow, true);
    expect(masked.hblNumber).toBeNull();
    expect(masked.destinationPort).toBeNull();
    expect(masked.finalDestination).toBeNull();
    expect(masked.doReleasedOn).toBeNull();
    expect(masked.volume).toBeNull();
    expect(masked.grossWeight).toBeNull();
    expect(masked.packages).toBeNull();
    expect(masked.containerNumber).toBe("TSTU2000000");
    expect(masked.feederVesselVoy).toBe("DEMO FEEDER 1 - 101W");
    expect(masked.isSharedLclContainer).toBe(true);
  });
});

describe("RBAC authorize middleware", () => {
  function mockRes() {
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
    };
    return res as unknown as Response;
  }

  it("returns 401 when req.user is missing", () => {
    const req = {} as Request;
    const res = mockRes();
    const next = vi.fn() as NextFunction;

    authorize("ADMIN")(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it("returns 403 when EXPORT user attempts ADMIN-only action", () => {
    const req = {
      user: { id: "u1", name: "Exp", username: "exp", role: "EXPORT" },
    } as Request;
    const res = mockRes();
    const next = vi.fn() as NextFunction;

    authorize("ADMIN")(req, res, next);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  it("calls next() when user role is authorized", () => {
    const req = {
      user: { id: "u2", name: "Adm", username: "adm", role: "ADMIN" },
    } as Request;
    const res = mockRes();
    const next = vi.fn() as NextFunction;

    authorize("ADMIN", "EXPORT")(req, res, next);
    expect(next).toHaveBeenCalledOnce();
  });
});
