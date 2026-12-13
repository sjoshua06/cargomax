import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import { prisma } from "../db/prisma.js";

const router = Router();

router.get("/me", authenticate, async (req, res, next) => {
  try {
    await prisma.public_users.update({
      where: { id: req.user!.id },
      data: { last_login_at: new Date() },
    });
    res.json({ user: req.user });
  } catch (err) {
    next(err);
  }
});

export default router;
