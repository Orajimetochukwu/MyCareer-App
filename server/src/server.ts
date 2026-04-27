import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

import { validateEnv } from "./lib/env";
import { isSupabaseConfigured } from "./lib/supabase.client";
import { seedDemoData } from "./lib/data-store";
import { authRateLimiter, generalRateLimiter } from "./middleware/rate-limit.middleware";
import authRoutes from "./routes/auth.routes";
import notificationRoutes from "./routes/notification.routes";
import resumeRoutes from "./routes/resume.routes";
import statsRoutes from "./routes/stats.routes";
import annotationRoutes from "./routes/annotation.routes";
import templateRoutes from "./routes/template.routes";

// Validate environment variables at startup
const envConfig = validateEnv();

const app = express();
const PORT = envConfig.PORT;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(express.static(path.join(__dirname, "../../client/dist")));

// Rate limiting
app.use("/api/auth", authRateLimiter);
app.use("/api", generalRateLimiter);

// Seed demo data (only outside production)
if (process.env.NODE_ENV !== "production") {
  seedDemoData();
}

// ============================================================
// Route Mounts
// ============================================================
app.use("/api/auth", authRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/resumes", annotationRoutes);
app.use("/api/staff", statsRoutes);
app.use("/api", statsRoutes);
app.use("/api/templates", templateRoutes);

// Serve Modern React SPA
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "../../client/dist/index.html"));
});

// Global error handler — must be after all routes
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({
    error: process.env.NODE_ENV === "production"
      ? "Internal server error"
      : err.message,
  });
});

// ============================================================
// Start Server
// ============================================================
app.listen(PORT, () => {
  console.log(`\n🚀 MyCareer API Server running at http://localhost:${PORT}`);
  if (isSupabaseConfigured()) {
    console.log("✅ Connected to Supabase");
  } else {
    console.log("⚠️  Running in DEMO MODE (in-memory storage)");
    console.log("   Set SUPABASE_URL and SUPABASE_ANON_KEY in .env for production");
  }
  console.log(`\n📋 API Endpoints:`);
  console.log(`   POST   /api/auth/signup`);
  console.log(`   POST   /api/auth/login`);
  console.log(`   POST   /api/auth/logout`);
  console.log(`   GET    /api/auth/me`);
  console.log(`   GET    /api/resumes`);
  console.log(`   POST   /api/resumes`);
  console.log(`   POST   /api/resumes/:id/submit`);
  console.log(`   PATCH  /api/resumes/:id/status`);
  console.log(`   PATCH  /api/resumes/:id/assign`);
  console.log(`   POST   /api/resumes/:id/upload`);
  console.log(`   GET    /api/resumes/:id/versions`);
  console.log(`   GET    /api/resumes/:id/versions/:vid/download`);
  console.log(`   GET    /api/resumes/:id/feedback`);
  console.log(`   POST   /api/resumes/:id/feedback`);
  console.log(`   GET    /api/staff/workload`);
  console.log(`   GET    /api/stats`);
  console.log(`   GET    /api/analytics`);
  console.log(`   GET    /api/notifications`);
  console.log(`   PATCH  /api/notifications/:id/read`);
  console.log(`   PATCH  /api/notifications/read-all`);
  console.log(`   GET    /api/templates`);
  console.log(`   POST   /api/templates`);
  console.log(`   GET    /api/templates/:id/download`);
  console.log(`   DELETE /api/templates/:id`);
  console.log(`   GET    /api/resumes/:id/annotations`);
  console.log(`   POST   /api/resumes/:id/annotations`);
  console.log(`   DELETE /api/annotations/:id\n`);
});
