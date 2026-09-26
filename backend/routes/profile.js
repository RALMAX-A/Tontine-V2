const bcrypt = require("bcryptjs");
const express = require("express");
const { db } = require("../db");
const { authenticate } = require("../middleware/auth");

const router = express.Router();
router.use(authenticate);

function validPassword(password) {
  return typeof password === "string"
    && password.length >= 8
    && Buffer.byteLength(password, "utf8") <= 72
    && /[a-z]/.test(password)
    && /[A-Z]/.test(password)
    && /\d/.test(password);
}

router.put("/", async (req, res, next) => {
  const { username, currentPassword, newPassword } = req.body || {};
  const normalizedUsername = typeof username === "string" ? username.trim() : undefined;
  const changingUsername = normalizedUsername !== undefined;
  const changingPassword = typeof newPassword === "string" && newPassword.length > 0;

  if (
    (!changingUsername && !changingPassword)
    || (changingUsername && !/^[A-Za-z0-9_.-]{3,30}$/.test(normalizedUsername))
    || (changingPassword && !validPassword(newPassword))
    || typeof currentPassword !== "string"
    || !currentPassword
  ) {
    res.status(400).json({
      message: "Saisissez votre mot de passe actuel et un nom d'utilisateur/mot de passe valide",
    });
    return;
  }

  try {
    const [users] = await db.execute(
      "SELECT id, username, email, nom, prenom, telephone, mot_de_passe FROM utilisateurs WHERE id = ? LIMIT 1",
      [req.user.id],
    );
    const user = users[0];
    if (!user || !(await bcrypt.compare(currentPassword, user.mot_de_passe))) {
      res.status(401).json({ message: "Mot de passe actuel incorrect" });
      return;
    }

    if (changingUsername && normalizedUsername !== user.username) {
      const [existing] = await db.execute(
        "SELECT id FROM utilisateurs WHERE username = ? AND id <> ? LIMIT 1",
        [normalizedUsername, req.user.id],
      );
      if (existing.length) {
        res.status(409).json({ message: "Ce nom d'utilisateur est déjà utilisé" });
        return;
      }
    }

    const passwordHash = changingPassword
      ? await bcrypt.hash(newPassword, 12)
      : null;
    const [result] = await db.execute(
      `UPDATE utilisateurs
       SET username = COALESCE(?, username),
           mot_de_passe = COALESCE(?, mot_de_passe)
       WHERE id = ?`,
      [
        changingUsername ? normalizedUsername : null,
        passwordHash,
        req.user.id,
      ],
    );
    if (!result.affectedRows) {
      res.status(404).json({ message: "Compte introuvable" });
      return;
    }

    res.json({
      user: {
        id: user.id,
        username: changingUsername ? normalizedUsername : user.username,
        email: user.email,
        nom: user.nom,
        prenom: user.prenom,
        telephone: user.telephone,
      },
    });
  } catch (error) {
    if (error && error.code === "ER_DUP_ENTRY") {
      res.status(409).json({ message: "Ce nom d'utilisateur est déjà utilisé" });
      return;
    }
    next(error);
  }
});

module.exports = router;
