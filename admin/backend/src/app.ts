import path from "node:path";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";
import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import locationRoutes from "./routes/location.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import shipmentRoutes from "./routes/shipment.routes.js";
import trackingRoutes from "./routes/tracking.routes.js";

export const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "https://esm.sh"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        connectSrc: ["'self'", env.SUPABASE_URL, "https://esm.sh"],
      },
    },
  })
);
app.use(
  cors({
    origin: env.CORS_ORIGIN.split(",")
      .map((o) => o.trim().replace(/\/+$/, ""))
      .filter(Boolean),
    credentials: true,
  })
);
app.use(express.json());

// Dev-only dummy test UI for Auth + Excel Upload testing
if (env.NODE_ENV !== "production") {
  const testUiDir = path.resolve(process.cwd(), "test-ui");
  app.get("/test/config", (_req, res) => {
    res.json({
      supabaseUrl: env.SUPABASE_URL,
      supabaseKey: env.SUPABASE_PUBLISHABLE_KEY,
    });
  });
  app.use("/test", express.static(testUiDir));
}

app.use("/api", healthRoutes);
app.use("/api", trackingRoutes);
app.use("/api", authRoutes);
app.use("/api", locationRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/shipments", shipmentRoutes);

app.use(errorHandler);
