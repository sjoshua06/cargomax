import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { AppError } from "../middleware/errorHandler.js";
import { lookupPublicTracking } from "../services/tracking.service.js";

const router = Router();

const trackingLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many tracking requests. Please try again shortly." },
});

const trackingQuerySchema = z.object({
  q: z.string().trim().min(2, "Enter an HBL number or container number").max(100),
});

router.get("/tracking", trackingLimiter, async (req, res, next) => {
  try {
    const parsed = trackingQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      throw new AppError(
        400,
        "Please enter a valid HBL number or container number"
      );
    }

    const result = await lookupPublicTracking(parsed.data.q);
    if (!result.found) {
      res.status(404).json(result);
      return;
    }

    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
