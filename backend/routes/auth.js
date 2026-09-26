const crypto = require("crypto");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { db } = require("../db");
const { authenticate, jwtSecret } = require("../middleware/auth");

const router = express.Router();
const cookieName = "tontine_token";
const tokenLifetimeMs = 7 * 24 * 60 * 60 * 1000;

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: tokenLifetimeMs,
  };
}

function publicUser(user) {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    nom: user.nom,
    prenom: user.prenom,
    telephone: user.telephone,
  };
}

function validatePassword(password) {
  return typeof password === "string"
    && password.length >= 8
    && Buffer.byteLength(password, "utf8") <= 72
    && /[a-z]/.test(password)
    && /[A-Z]/.test(password)
    && /\d/.test(password);
}

function isDuplicateEntry(error) {
  return error && error.code === "ER_DUP_ENTRY";
}

function setLoginCookie(res, userId) {
  const token = jwt.sign({}, jwtSecret, {
    subject: String(userId),
    expiresIn: "7d",
    jwtid: crypto.randomUUID(),
  });
  res.cookie(cookieName, token, cookieOptions());
}

router.post("/register", async (req, res, next) => {
  const {
    username,
    email,
    password,
    nom,
    prenom,
    telephone = "",
  } = req.body || {};

  const normalizedUsername = typeof username === "string" ? username.trim() : "";
  const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  const normalizedNom = typeof nom === "string" ? nom.trim() : "";
  const normalizedPrenom = typeof prenom === "string" ? prenom.trim() : "";
  const normalizedTelephone = typeof telephone === "string" ? telephone.trim() : "";

  if (
    !/^[A-Za-z0-9_.-]{3,30}$/.test(normalizedUsername)
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
    || normalizedEmail.length > 100
    || !normalizedNom
    || normalizedNom.length > 50
    || !normalizedPrenom
    || normalizedPrenom.length > 50
    || normalizedTelephone.length > 20
    || !validatePassword(password)
  ) {
    res.status(400).json({
      message: "Vérifiez vos informations : nom d'utilisateur valide, nom/prénom requis et mot de passe d'au moins 8 caractères avec majuscule, minuscule et chiffre.",
    });
    return;
  }

  try {
    const [existing] = await db.execute(
      "SELECT id FROM utilisateurs WHERE username = ? OR email = ? LIMIT 1",
      [normalizedUsername, normalizedEmail],
    );
    if (existing.length) {
      res.status(409).json({ message: "Ce nom d'utilisateur ou cet email est déjà utilisé" });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await db.execute(
      `INSERT INTO utilisateurs
        (username, nom, prenom, email, telephone, mot_de_passe, role, statut)
       VALUES (?, ?, ?, ?, ?, ?, 'membre', 'actif')`,
      [
        normalizedUsername,
        normalizedNom,
        normalizedPrenom,
        normalizedEmail,
        normalizedTelephone || null,
        passwordHash,
      ],
    );
    res.status(201).json({ user: publicUser({
      id: result.insertId,
      username: normalizedUsername,
      email: normalizedEmail,
      nom: normalizedNom,
      prenom: normalizedPrenom,
      telephone: normalizedTelephone || null,
    }) });
  } catch (error) {
    if (isDuplicateEntry(error)) {
      res.status(409).json({ message: "Ce nom d'utilisateur ou cet email est déjà utilisé" });
      return;
    }
    next(error);
  }
});

router.post("/login", async (req, res, next) => {
  const { identifier, password } = req.body || {};
  if (
    typeof identifier !== "string"
    || !identifier.trim()
    || typeof password !== "string"
    || !password
  ) {
    res.status(400).json({ message: "Saisissez votre email/nom d'utilisateur et votre mot de passe" });
    return;
  }

  try {
    const normalizedIdentifier = identifier.trim();
    const [users] = await db.execute(
      `SELECT id, username, email, nom, prenom, telephone, mot_de_passe, statut
       FROM utilisateurs
       WHERE email = ? OR username = ?
       LIMIT 1`,
      [normalizedIdentifier.toLowerCase(), normalizedIdentifier],
    );
    const user = users[0];
    const passwordMatches = user
      ? await bcrypt.compare(password, user.mot_de_passe)
      : false;

    if (!passwordMatches || user.statut !== "actif") {
      res.status(401).json({ message: "Identifiants incorrects ou compte inactif" });
      return;
    }

    setLoginCookie(res, user.id);
    res.json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
});

router.get("/me", authenticate, async (req, res, next) => {
  try {
    const [users] = await db.execute(
      `SELECT id, username, email, nom, prenom, telephone
       FROM utilisateurs WHERE id = ? LIMIT 1`,
      [req.user.id],
    );
    if (!users.length) {
      res.clearCookie(cookieName, cookieOptions());
      res.status(401).json({ message: "Compte introuvable" });
      return;
    }
    res.json({ user: publicUser(users[0]) });
  } catch (error) {
    next(error);
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie(cookieName, cookieOptions());
  res.status(204).end();
});

module.exports = router;
