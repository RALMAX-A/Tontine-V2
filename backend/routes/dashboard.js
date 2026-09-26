const express = require("express");
const { db } = require("../db");
const { authenticate } = require("../middleware/auth");

const router = express.Router();
router.use(authenticate);

function addMonths(date, months) {
  const result = new Date(date);
  const day = result.getUTCDate();
  result.setUTCDate(1);
  result.setUTCMonth(result.getUTCMonth() + months);
  const finalDay = new Date(Date.UTC(result.getUTCFullYear(), result.getUTCMonth() + 1, 0)).getUTCDate();
  result.setUTCDate(Math.min(day, finalDay));
  return result;
}

function nextCycleDate(baseDate, frequency, today) {
  const base = new Date(`${baseDate}T00:00:00Z`);
  const current = new Date(`${today}T00:00:00Z`);
  if (base >= current) {
    return { date: base, cyclesElapsed: 0 };
  }

  if (frequency === "hebdomadaire") {
    const elapsedDays = Math.floor((current.getTime() - base.getTime()) / 86_400_000);
    const cyclesElapsed = Math.floor(elapsedDays / 7) + 1;
    const date = new Date(base);
    date.setUTCDate(date.getUTCDate() + cyclesElapsed * 7);
    return { date, cyclesElapsed };
  }

  let cyclesElapsed = (current.getUTCFullYear() - base.getUTCFullYear()) * 12
    + current.getUTCMonth() - base.getUTCMonth();
  let date = addMonths(base, cyclesElapsed);
  if (date < current) {
    cyclesElapsed += 1;
    date = addMonths(base, cyclesElapsed);
  }
  return { date, cyclesElapsed };
}

router.get("/", async (req, res, next) => {
  try {
    const [totalsRows] = await db.execute(
      `SELECT
        COALESCE((
          SELECT SUM(montant) FROM cotisations
          WHERE utilisateur_id = ? AND statut = 'payee'
        ), 0) AS contributions,
        COALESCE((
          SELECT SUM(montant) FROM paiements
          WHERE beneficiaire_utilisateur_id = ? AND statut = 'payee'
        ), 0) AS payouts`,
      [req.user.id, req.user.id],
    );
    const [groups] = await db.execute(
      `SELECT g.id, g.nom, g.description, g.montant_cotisation, g.devise,
        g.date_debut, g.date_fin, g.frequence, g.statut,
        (SELECT COUNT(*) FROM groupes_membres gm2
         WHERE gm2.groupe_id = g.id AND gm2.est_actif = TRUE) AS nombre_membres,
        (SELECT COALESCE(SUM(c.montant), 0) FROM cotisations c
         WHERE c.groupe_id = g.id AND c.statut = 'payee'
           AND c.numero_cycle = (
             SELECT COALESCE(MAX(cy.numero_cycle), 0) FROM cycles cy
             WHERE cy.groupe_id = g.id
           )) AS cagnotte
       FROM groupes g
       INNER JOIN groupes_membres gm ON gm.groupe_id = g.id AND gm.est_actif = TRUE
       WHERE gm.utilisateur_id = ? AND g.statut = 'actif'
       ORDER BY g.nom`,
      [req.user.id],
    );
    const [[todayRows], [scheduledGroups]] = await Promise.all([
      db.execute("SELECT DATE_FORMAT(CURDATE(), '%Y-%m-%d') AS today"),
      db.execute(
        `SELECT g.id AS groupe_id, g.nom AS groupe, g.frequence,
          DATE_FORMAT(COALESCE(cy.date_debut, g.date_debut), '%Y-%m-%d') AS date_base,
          COALESCE(cy.numero_cycle, 1) AS numero_cycle
       FROM groupes_membres gm
       INNER JOIN groupes g ON g.id = gm.groupe_id
       LEFT JOIN cycles cy ON cy.groupe_id = g.id AND cy.numero_cycle = (
         SELECT MAX(cy2.numero_cycle) FROM cycles cy2 WHERE cy2.groupe_id = g.id
       )
       WHERE gm.utilisateur_id = ? AND gm.est_actif = TRUE
         AND g.statut = 'actif'
       ORDER BY g.nom
       LIMIT 10`,
        [req.user.id],
      ),
    ]);
    const today = todayRows[0].today;
    const deadlines = scheduledGroups.map((group) => {
      const next = nextCycleDate(group.date_base, group.frequence, today);
      return {
        groupe_id: group.groupe_id,
        groupe: group.groupe,
        numero_cycle: Number(group.numero_cycle) + next.cyclesElapsed,
        date_echeance: next.date.toISOString().slice(0, 10),
      };
    });
    const [recentTransactions] = await db.execute(
      `(SELECT c.id, 'cotisation' AS type, c.montant, c.date_paiement AS date,
          g.nom AS groupe, c.statut
        FROM cotisations c INNER JOIN groupes g ON g.id = c.groupe_id
        WHERE c.utilisateur_id = ?)
       UNION ALL
       (SELECT p.id, 'versement' AS type, p.montant, p.date_paiement AS date,
          g.nom AS groupe, p.statut
        FROM paiements p INNER JOIN groupes g ON g.id = p.groupe_id
        WHERE p.beneficiaire_utilisateur_id = ?)
       ORDER BY date DESC
       LIMIT 5`,
      [req.user.id, req.user.id],
    );

    const contributions = Number(totalsRows[0].contributions);
    const payouts = Number(totalsRows[0].payouts);
    res.json({
      solde: payouts - contributions,
      totalCotise: contributions,
      totalRecu: payouts,
      groupesActifs: groups,
      prochainesEcheances: deadlines,
      activiteRecente: recentTransactions,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
