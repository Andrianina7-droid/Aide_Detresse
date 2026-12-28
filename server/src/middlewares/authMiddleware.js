import jwt from "jsonwebtoken";

export function requireAuth(req, res, next) {
  const authorization = req.get("authorization");
  const match = authorization?.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return res.status(401).json({ success: false, message: "Authentification requise." });
  }

  try {
    const payload = jwt.verify(match[1], process.env.JWT_SECRET);
    if (!payload.sub) throw new Error("Invalid token subject");
    req.user = { id: Number(payload.sub) };
    return next();
  } catch {
    return res.status(401).json({ success: false, message: "Votre session est invalide ou a expiré." });
  }
}
