import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import { prisma } from "../db/prisma.js";

const router = Router();

router.get("/locations", authenticate, async (_req, res, next) => {
  try {
    const locations = await prisma.locations.findMany({
      where: { is_active: true },
      orderBy: { id: "asc" },
      include: {
        ports: {
          where: { is_active: true },
          orderBy: { name: "asc" },
          select: { id: true, name: true, code: true },
        },
      },
    });
    res.json({ locations });
  } catch (err) {
    next(err);
  }
});

export default router;
