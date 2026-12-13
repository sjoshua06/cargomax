import { Router } from "express";
import { prisma } from "../db/prisma.js";

const router = Router();

router.get("/health", async (_req, res, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    next(err);
  }
});

export default router;
