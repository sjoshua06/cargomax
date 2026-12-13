import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  CORS_ORIGIN: z.string().default("http://localhost:5173"),
  MAX_UPLOAD_MB: z.coerce.number().positive().default(10),

  SUPABASE_URL: z.string().url(),
  SUPABASE_PUBLISHABLE_KEY: z.string().min(1),
  SUPABASE_SECRET_KEY: z.string().min(1).optional(),
  SUPABASE_JWKS_URL: z.string().url().optional(),

  DATABASE_URL: z.string().min(1),
  DIRECT_URL: z.string().min(1).optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error(
    "Invalid environment variables:",
    parsed.error.flatten().fieldErrors
  );
  process.exit(1);
}

export const env = {
  ...parsed.data,
  jwksUrl:
    parsed.data.SUPABASE_JWKS_URL ??
    `${parsed.data.SUPABASE_URL.replace(/\/$/, "")}/auth/v1/.well-known/jwks.json`,
  maxUploadBytes: parsed.data.MAX_UPLOAD_MB * 1024 * 1024,
};
