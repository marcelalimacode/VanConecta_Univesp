// backend/src/routes/authRoutes.js

const express = require("express");
const router = express.Router();

// rota simples de teste de autenticação
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@vanconecta.com" && password === "123456") {
    return res.json({
      message: "Login realizado com sucesso",
      token: "fake-jwt-token",
    });
  }

  return res.status(401).json({
    message: "Credenciais inválidas",
  });
});

module.exports = router;