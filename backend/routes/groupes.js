const crypto = require("crypto");
const express = require("express");
const { db } = require("../db");
const { authenticate } = require("../middleware/auth");

const router = express.Router();
router.use(authenticate);

function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function isDuplicateEntry(error) {
  return error && error.code === "ER_DUP_ENTRY";
}

router.get("/", async (req, res, next) => {
  try {
    const [groups] = await db.execute(
      `SELECT g.id, g.nom, g.description, g.montant_cotisation, g.devise,
        g.date_debut, g.date_fin, g.frequence, g.statut, g.code_invitation,
        gm.date_adhesion,
        (SELECT COUNT(*) FROM groupes_membres gm2
         WHERE gm2.groupe_id = g.id AND gm2.est_actif = TRUE) AS nombre_membres,
        (SELECT COALESCE(SUM(c.montant), 0) FROM cotisations c
         WHERE c.groupe_id = g.id AND c.statut = 'payee'
           AND c.numero_cycle = (
             SELECT COALESCE(MAX(cy.numero_cycle), 0) FROM cycles cy
             WHERE cy.groupe_id = g.id
           )) AS cagnotte
       FROM groupes g
       INNER JOIN groupes_membres gm ON gm.groupe_id = g.id
       WHERE gm.utilisateur_id = ? AND gm.est_actif = TRUE
       ORDER BY g.date_creation DESC`,
      [req.user.id],
    );
    res.json({ groupes: groups });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  const { nom, description = "", montantCotisation, dateDebut, frequence = "mensuel" } = req.body || {};
  const normalizedName = typeof nom === "string" ? nom.trim() : "";
  const amount = Number(montantCotisation);

  if (
    !normalizedName
    || normalizedName.length > 100
    || typeof description !== "string"
    || description.length > 2000
    || !Number.isFinite(amount)
    || amount <= 0
    || amount > 999_999_999_999.99
    || !validDate(dateDebut)
    || !["hebdomadaire", "mensuel"].includes(frequence)
  ) {
    res.status(400).json({ message: "Vérifiez le nom, la cotisation, la fréquence et la date de début du groupe" });
    return;
  }

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const invitationCode = crypto.randomBytes(6).toString("hex").toUpperCase();
    const [groupResult] = await connection.execute(
      `INSERT INTO groupes
        (nom, description, montant_cotisation, devise, date_debut, statut, code_invitation, frequence)
       VALUES (?, ?, ?, 'XAF', ?, 'actif', ?, ?)`,
      [normalizedName, description.trim() || null, amount, dateDebut, invitationCode, frequence],
    );
    const groupId = groupResult.insertId;
    await connection.execute(
      "INSERT INTO groupes_membres (groupe_id, utilisateur_id, position) VALUES (?, ?, 1)",
      [groupId, req.user.id],
    );
    await connection.execute(
      "INSERT INTO cycles (groupe_id, numero_cycle, date_debut, statut) VALUES (?, 1, ?, 'en_cours')",
      [groupId, dateDebut],
    );
    await connection.commit();
    res.status(201).json({
      groupe: {
        id: groupId,
        nom: normalizedName,
        montant_cotisation: amount,
        date_debut: dateDebut,
        frequence,
        code_invitation: invitationCode,
      },
    });
  } catch (error) {
    await connection.rollback();
    if (isDuplicateEntry(error)) {
      res.status(409).json({ message: "Un groupe avec ce code existe déjà, veuillez réessayer" });
      return;
    }
    next(error);
  } finally {
    connection.release();
  }
});

router.post("/join", async (req, res, next) => {
  const code = typeof req.body?.codeInvitation === "string"
    ? req.body.codeInvitation.trim().toUpperCase()
    : "";
  if (!/^[A-F0-9]{12}$/.test(code)) {
    res.status(400).json({ message: "Saisissez un code d'invitation valide" });
    return;
  }

  try {
    const [groups] = await db.execute(
      "SELECT id, nom FROM groupes WHERE code_invitation = ? AND statut = 'actif' LIMIT 1",
      [code],
    );
    if (!groups.length) {
      res.status(404).json({ message: "Aucun groupe actif ne correspond à ce code" });
      return;
    }
    await db.execute(
      "INSERT INTO groupes_membres (groupe_id, utilisateur_id) VALUES (?, ?)",
      [groups[0].id, req.user.id],
    );
    res.status(201).json({ message: `Vous avez rejoint le groupe ${groups[0].nom}` });
  } catch (error) {
    if (isDuplicateEntry(error)) {
      res.status(409).json({ message: "Vous êtes déjà membre de ce groupe" });
      return;
    }
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  const groupId = Number(req.params.id);
  if (!Number.isSafeInteger(groupId) || groupId < 1) {
    res.status(400).json({ message: "Identifiant de groupe invalide" });
    return;
  }

  try {
    const [groups] = await db.execute(
      `SELECT g.id, g.nom, g.description, g.montant_cotisation, g.devise,
        g.date_debut, g.date_fin, g.frequence, g.statut, g.code_invitation,
        gm.date_adhesion
       FROM groupes g
       INNER JOIN groupes_membres gm ON gm.groupe_id = g.id
       WHERE g.id = ? AND gm.utilisateur_id = ? AND gm.est_actif = TRUE
       LIMIT 1`,
      [groupId, req.user.id],
    );
    if (!groups.length) {
      res.status(404).json({ message: "Groupe introuvable" });
      return;
    }
    const [members] = await db.execute(
      `SELECT u.id, u.username, u.nom, u.prenom, gm.position
       FROM groupes_membres gm INNER JOIN utilisateurs u ON u.id = gm.utilisateur_id
       WHERE gm.groupe_id = ? AND gm.est_actif = TRUE
       ORDER BY gm.position, u.nom, u.prenom`,
      [groupId],
    );
    res.json({ groupe: groups[0], membres: members });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
