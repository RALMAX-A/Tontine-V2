const jwt = require("jsonwebtoken");

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || Buffer.byteLength(jwtSecret) < 32) {
  throw new Error("JWT_SECRET doit contenir au moins 32 caractères dans backend/.env");
}

function authenticate(req, res, next) {
  const token = req.cookies?.tontine_token;
  if (!token) {
    res.status(401).json({ message: "Authentification requise" });
    return;
  }

  try {
    const payload = jwt.verify(token, jwtSecret);
    const userId = Number(payload.sub);
    if (!Number.isSafeInteger(userId) || userId < 1) {
      res.status(401).json({ message: "Session invalide" });
      return;
    }
    req.user = { id: userId };
    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
      res.status(401).json({ message: "Session expirée ou invalide" });
      return;
    }
    next(error);
  }
}

module.exports = { authenticate, jwtSecret };
