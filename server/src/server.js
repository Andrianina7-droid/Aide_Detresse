
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET doit être défini dans server/.env");
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/api/health", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      success: true,
      message: "Serveur et PostgreSQL connectés !",
      database_time: result.rows[0].now
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erreur de connexion à PostgreSQL"
    });
  }
});

app.use((error, req, res, next) => {
  console.error("Erreur API:", error.message);
  res.status(error.status || 500).json({
    success: false,
    message: error.status ? error.message : "Une erreur serveur est survenue.",
  });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
