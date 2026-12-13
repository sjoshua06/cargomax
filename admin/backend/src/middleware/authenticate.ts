import type { Request, Response, NextFunction } from "express";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { user_role } from "@prisma/client";
import { env } from "../config/env.js";
import { prisma } from "../db/prisma.js";

export interface AuthenticatedUser {
  id: string;
  name: string;
  username: string;
  role: user_role;
  email?: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

const jwks = createRemoteJWKSet(new URL(env.jwksUrl));
const expectedIssuer = `${env.SUPABASE_URL.replace(/\/$/, "")}/auth/v1`;

/**
 * Verifies the Supabase access token (signature + expiry + issuer) via JWKS,
 * then loads the employee's profile from `public.users` to enforce `is_active`
 * and authoritative `role` (never trusting frontend-supplied roles).
 */
export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing or invalid Authorization header" });
    return;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    res.status(401).json({ error: "Empty bearer token" });
    return;
  }

  try {
    const { payload } = await jwtVerify(token, jwks, {
      issuer: expectedIssuer,
      audience: "authenticated",
    });

    const userId = payload.sub;
    if (!userId) {
      res.status(401).json({ error: "Token missing subject claim" });
      return;
    }

    const dbUser = await prisma.public_users.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
        is_active: true,
      },
    });

    if (!dbUser) {
      res.status(403).json({ error: "Employee profile not found" });
      return;
    }

    if (!dbUser.is_active) {
      res.status(403).json({ error: "Employee account is deactivated" });
      return;
    }

    req.user = {
      id: dbUser.id,
      name: dbUser.name,
      username: dbUser.username,
      role: dbUser.role,
      email: typeof payload.email === "string" ? payload.email : undefined,
    };

    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid or expired access token" });
  }
}
