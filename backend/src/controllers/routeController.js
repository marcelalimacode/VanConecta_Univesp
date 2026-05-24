// backend/src/controllers/routeController.js

const db = require("../config/database");

// Listar rotas
const getRoutes = (req, res) => {
  const sql = "SELECT * FROM routes";

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ routes: rows });
  });
};

// Criar rota
const createRoute = (req, res) => {
  const { name, origin, destination, driver_id } = req.body;

  const sql = `
    INSERT INTO routes (name, origin, destination, driver_id)
    VALUES (?, ?, ?, ?)
  `;

  db.run(sql, [name, origin, destination, driver_id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Rota criada com sucesso",
      routeId: this.lastID,
    });
  });
};

// Buscar rota por ID
const getRouteById = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM routes WHERE id = ?";

  db.get(sql, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ route: row });
  });
};

module.exports = {
  getRoutes,
  createRoute,
  getRouteById,
};