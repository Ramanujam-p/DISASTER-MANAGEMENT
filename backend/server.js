import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import disasterRoutes from "./routes/disasterRoutes.js";
import helpRequestRoutes from "./routes/helpRequestRoutes.js";

dotenv.config();

const app = express();

// 🔥 Connect DB
connectDB();

// 🔥 CORS Configuration (Important Fix)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// 🔥 Health Check Route
app.get("/", (req, res) => {
  res.status(200).send("SafeZone Backend Running 🚀");
});

// 🔥 Routes
app.use("/api/auth", authRoutes);
app.use("/api/disasters", disasterRoutes);
app.use("/api/help-requests", helpRequestRoutes);

// 🔥 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// 🔥 Global Error Handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({
    message: err.message || "Internal Server Error",
  });
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
