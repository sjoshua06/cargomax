import { Router } from "express";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { authenticate } from "../middleware/authenticate.js";
import { authorize } from "../middleware/authorize.js";
import { AppError } from "../middleware/errorHandler.js";
import { env } from "../config/env.js";
import { prisma } from "../db/prisma.js";

const router = Router();

function getSupabaseAdmin() {
  if (!env.SUPABASE_SECRET_KEY) {
    throw new AppError(500, "SUPABASE_SECRET_KEY is not configured on server");
  }
  return createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

const createUserSchema = z.object({
  name: z.string().trim().min(2).max(150),
  username: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  password: z.string().min(8).max(128),
  role: z.enum(["ADMIN", "EXPORT"]).default("EXPORT"),
});

const updateUserSchema = z.object({
  is_active: z.boolean().optional(),
  role: z.enum(["ADMIN", "EXPORT"]).optional(),
});

router.use(authenticate, authorize("ADMIN"));

router.get("/users", async (_req, res, next) => {
  try {
    const users = await prisma.public_users.findMany({
      orderBy: { created_at: "desc" },
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
        is_active: true,
        last_login_at: true,
        created_at: true,
      },
    });
    res.json({ users });
  } catch (err) {
    next(err);
  }
});

router.post("/users", async (req, res, next) => {
  try {
    const parsed = createUserSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(
        400,
        "Invalid user details",
        parsed.error.flatten().fieldErrors
      );
    }

    const { name, username, email, password, role } = parsed.data;

    const existingUsername = await prisma.public_users.findUnique({
      where: { username },
      select: { id: true },
    });
    if (existingUsername) {
      throw new AppError(409, `Username "${username}" is already taken`);
    }

    const supabaseAdmin = getSupabaseAdmin();
    const { data: created, error: authErr } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { name, username },
      });

    if (authErr || !created.user) {
      throw new AppError(
        400,
        authErr?.message || "Failed to create Supabase auth user"
      );
    }

    try {
      const dbUser = await prisma.public_users.create({
        data: {
          id: created.user.id,
          name,
          username,
          role,
          is_active: true,
        },
        select: {
          id: true,
          name: true,
          username: true,
          role: true,
          is_active: true,
          created_at: true,
        },
      });

      res.status(201).json({ user: dbUser });
    } catch (dbErr) {
      // Roll back the auth.users record if public.users insert fails
      await supabaseAdmin.auth.admin.deleteUser(created.user.id);
      throw dbErr;
    }
  } catch (err) {
    next(err);
  }
});

router.patch("/users/:id", async (req, res, next) => {
  try {
    const parsed = updateUserSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(400, "Invalid update fields");
    }

    const updated = await prisma.public_users.update({
      where: { id: req.params.id },
      data: { ...parsed.data, updated_at: new Date() },
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
        is_active: true,
      },
    });

    res.json({ user: updated });
  } catch (err) {
    next(err);
  }
});

export default router;
