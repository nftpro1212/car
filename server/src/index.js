import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

// 🔹 Routes
import authRoutes from "./routes/authRoutes.js";
import subscriptionRoutes from "./routes/subscriptionRoutes.js";
import referralRoutes from "./routes/referralRoutes.js";
import prizeRoutes from "./routes/prizeRoutes.js";

// 🔹 Config
import connectDB from "./config/db.js";

// Env config
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/subscription", subscriptionRoutes);
app.use("/api/referrals", referralRoutes);
app.use("/api/prizes", prizeRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("🚀 Telegram WebApp Backend is Running...");
});

// Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
