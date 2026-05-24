// backend/src/middleware/authMiddleware.js

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Token não enviado" });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token inválido" });
  }

  if (token !== "fake-jwt-token") {
    return res.status(403).json({ message: "Token não autorizado" });
  }

  req.user = { id: 1, role: "admin" };
  next();
};

module.exports = authMiddleware;