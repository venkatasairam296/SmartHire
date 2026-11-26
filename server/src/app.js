import express from "express";
import authRoutes from './routes/authRoutes.js';
import { errorMiddleware } from "./middleware/errorMiddleware.js";
import { AppError } from "./utils/AppError.js";

const app = express();

app.use(express.json({ limit: "10kb"}));

app.get("/api/health", (req, res) => {
  return res.status(200).json({
    message: "The application is running."
  });
});

app.use("/api/auth", authRoutes);

app.use((req, res, next) => {
  next(new AppError("Route not found", 404));
});

app.use(errorMiddleware);

export default app;