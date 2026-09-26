const express = require("express");
const { db } = require("../db");
const { authenticate } = require("../middleware/auth");

const router = express.Router();
router.use(authenticate);

router.get("/", async (req, res, next) => {
  try {
    const [transactions] = await db.execute(
      `(SELECT c.id, 'cotisation' AS type, c.montant, c.date_paiement AS date,
          c.statut, g.id AS groupe_id, g.nom AS groupe
        FROM cotisations c INNER JOIN groupes g ON g.id = c.groupe_id
        WHERE c.utilisateur_id = ?)
       UNION ALL
       (SELECT p.id, 'versement' AS type, p.montant, p.date_paiement AS date,
          p.statut, g.id AS groupe_id, g.nom AS groupe
        FROM paiements p INNER JOIN groupes g ON g.id = p.groupe_id
        WHERE p.beneficiaire_utilisateur_id = ?)
       ORDER BY date DESC`,
      [req.user.id, req.user.id],
    );
    res.json({ transactions });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
