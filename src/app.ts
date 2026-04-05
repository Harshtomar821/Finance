import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import routes from "./routes";
import { notFound } from "./middleware/notFound";
import { errorHandler } from "./middleware/errorHandler";

export const app = express();

const rateLimitConfig = {
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false
};

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(rateLimit(rateLimitConfig));

app.get("/health", (_req, res) => {
  res.json({ success: true, message: "Finance Processing API is healthy" });
});

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);
