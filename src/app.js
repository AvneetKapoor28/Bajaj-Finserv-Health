import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import bfhlRoutes from "./routes/bfhl.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { notFound } from "./middleware/notFound.middleware.js";

const app = express();

// Security & essentials
app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json({ limit: "1mb" }));

// Basic API rate limit
app.use(
  "/bfhl",
  rateLimit({ windowMs: 60 * 1000, max: 60, standardHeaders: true })
);

// Routes
app.use(bfhlRoutes);

// 404 + error handler
app.use(notFound);
app.use(errorHandler);

export default app;
