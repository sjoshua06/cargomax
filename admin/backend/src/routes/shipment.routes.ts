import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/authenticate.js";
import { authorize } from "../middleware/authorize.js";
import { AppError } from "../middleware/errorHandler.js";
import { searchShipments } from "../services/shipment.service.js";

const router = Router();

const querySchema = z.object({
  q: z.string().trim().optional(),
  locationId: z.coerce.number().int().positive().optional(),
  shipmentType: z.enum(["FCL", "LCL"]).optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(25),
});

router.use(authenticate, authorize("ADMIN", "EXPORT"));

router.get("/", async (req, res, next) => {
  try {
    const parsed = querySchema.safeParse(req.query);
    if (!parsed.success) {
      throw new AppError(
        400,
        "Invalid shipment query parameters",
        parsed.error.flatten().fieldErrors
      );
    }

    const result = await searchShipments({
      query: parsed.data.q,
      locationId: parsed.data.locationId,
      shipmentType: parsed.data.shipmentType,
      page: parsed.data.page,
      limit: parsed.data.limit,
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
