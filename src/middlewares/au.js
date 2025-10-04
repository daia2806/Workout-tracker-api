const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET || "secretito";

function authenticate(req, res, next) {
  const header = req.get("Authorization");
  if (!header) return res.status(401).json({ message: "Token requerido" });
  const [type, token] = header.split(" ");
  if (type !== "Bearer" || !token) return res.status(401).json({ message: "Formato inválido" });

  try {
    const payload = jwt.verify(token, secret);
    req.user = { id: payload.sub, email: payload.email };
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
}

module.exports = authenticate;
