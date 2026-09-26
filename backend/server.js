require("dotenv").config();

const cors = require("cors");
const cookieParser = require("cookie-parser");
const express = require("express");
const authRoutes = require("./routes/auth");
const dashboardRoutes = require("./routes/dashboard");
const groupesRoutes = require("./routes/groupes");
const historiqueRoutes = require("./routes/historique");
const profileRoutes = require("./routes/profile");
const { authenticate } = require("./middleware/auth");
const { db } = require("./db");

const app = express();
const allowedOrigins = (process.env.FRONTEND_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    const error = new Error("Origine non autorisée");
    error.statusCode = 403;
    callback(error);
  },
  credentials: true,
}));
app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/groupes", groupesRoutes);
app.use("/api/historique", historiqueRoutes);
app.use("/api/user/profile", profileRoutes);

const listMembers = async (req, res) => {
  const [members] = await db.execute(
    "SELECT nom, prenom, telephone, statut FROM utilisateurs ORDER BY nom, prenom",
  );
  res.json(members);
};

app.get("/api/membres", authenticate, listMembers);
app.get("/membres", authenticate, listMembers);

app.use((req, res) => {
  res.status(404).json({ message: "Route introuvable" });
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const status = Number.isInteger(error.statusCode)
    ? error.statusCode
    : Number.isInteger(error.status) && error.status >= 400 && error.status < 500
      ? error.status
      : 500;
  if (status >= 500) {
    console.error(error);
  }
  res.status(status).json({
    message: status >= 500 ? "Une erreur serveur est survenue" : error.message,
  });
});

const port = Number(process.env.PORT || 5000);
app.listen(port, () => {
  console.log(`Serveur lancé sur le port ${port}`);
});

process.on("SIGINT", async () => {
  await db.end();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await db.end();
  process.exit(0);
});
