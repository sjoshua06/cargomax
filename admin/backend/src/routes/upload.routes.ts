import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { authenticate } from "../middleware/authenticate.js";
import { authorize } from "../middleware/authorize.js";
import { AppError } from "../middleware/errorHandler.js";
import { env } from "../config/env.js";
import { prisma } from "../db/prisma.js";
import {
  previewExcelUpload,
  processExcelUpload,
} from "../services/upload.service.js";

const router = Router();

const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.maxUploadBytes },
  fileFilter: (_req, file, cb) => {
    const lower = file.originalname.toLowerCase();
    if (!lower.endsWith(".xlsx") && !lower.endsWith(".xls")) {
      cb(new AppError(400, "Only .xlsx or .xls Excel workbooks are supported"));
      return;
    }
    cb(null, true);
  },
});

const uploadBodySchema = z.object({
  locationId: z.coerce.number().int().positive(),
  selectedSheets: z.preprocess((val) => {
    if (typeof val === "string") {
      try {
        return JSON.parse(val);
      } catch {
        return val.split(",").map((s) => s.trim()).filter(Boolean);
      }
    }
    return val;
  }, z.array(z.string().min(1)).min(1)),
});

router.use(authenticate, authorize("ADMIN", "EXPORT"));

router.get("/", async (req, res, next) => {
  try {
    const locationId = req.query.locationId
      ? Number(req.query.locationId)
      : undefined;
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));

    const where =
      locationId && Number.isInteger(locationId)
        ? { location_id: locationId }
        : {};

    const [total, batches] = await Promise.all([
      prisma.upload_batches.count({ where }),
      prisma.upload_batches.findMany({
        where,
        orderBy: { started_at: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          locations: { select: { id: true, name: true, code: true } },
          users: { select: { id: true, name: true, username: true } },
        },
      }),
    ]);

    res.json({
      batches,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
    });
  } catch (err) {
    next(err);
  }
});

router.post(
  "/preview",
  uploadMiddleware.single("file"),
  async (req, res, next) => {
    try {
      if (!req.file) {
        throw new AppError(400, "Excel file is required (field name: file)");
      }
      const preview = await previewExcelUpload(
        req.file.buffer,
        req.file.originalname
      );
      res.json(preview);
    } catch (err) {
      next(err);
    }
  }
);

router.post(
  "/",
  uploadMiddleware.single("file"),
  async (req, res, next) => {
    try {
      if (!req.file) {
        throw new AppError(400, "Excel file is required (field name: file)");
      }

      const parsed = uploadBodySchema.safeParse(req.body);
      if (!parsed.success) {
        throw new AppError(
          400,
          "Invalid upload parameters (locationId and selectedSheets required)",
          parsed.error.flatten().fieldErrors
        );
      }

      const result = await processExcelUpload({
        buffer: req.file.buffer,
        fileName: req.file.originalname,
        selectedSheets: parsed.data.selectedSheets,
        locationId: parsed.data.locationId,
        userId: req.user!.id,
      });

      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  }
);

router.get("/:id", async (req, res, next) => {
  try {
    const batch = await prisma.upload_batches.findUnique({
      where: { id: req.params.id },
      include: {
        locations: { select: { id: true, name: true, code: true } },
        users: { select: { id: true, name: true, username: true } },
      },
    });
    if (!batch) {
      throw new AppError(404, "Upload batch not found");
    }
    res.json({ batch });
  } catch (err) {
    next(err);
  }
});

router.get("/:id/errors", async (req, res, next) => {
  try {
    const batch = await prisma.upload_batches.findUnique({
      where: { id: req.params.id },
      select: { id: true },
    });
    if (!batch) {
      throw new AppError(404, "Upload batch not found");
    }

    const errors = await prisma.upload_errors.findMany({
      where: { batch_id: req.params.id },
      orderBy: [{ sheet_name: "asc" }, { row_number: "asc" }],
    });
    res.json({ errors });
  } catch (err) {
    next(err);
  }
});

export default router;
