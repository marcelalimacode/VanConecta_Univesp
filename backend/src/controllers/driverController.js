// backend/src/controllers/driverController.js

const db = require("../config/database");

// Listar motoristas
const getDrivers = (req, res) => {
  const sql = "SELECT * FROM drivers";

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ drivers: rows });
  });
};

// Criar motorista
const createDriver = (req, res) => {
  const { name, license_number, phone } = req.body;

  const sql = `
    INSERT INTO drivers (name, license_number, phone)
    VALUES (?, ?, ?)
  `;

  db.run(sql, [name, license_number, phone], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Motorista criado com sucesso",
      driverId: this.lastID,
    });
  });
};

// Buscar motorista por ID
const getDriverById = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM drivers WHERE id = ?";

  db.get(sql, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ driver: row });
  });
};

module.exports = {
  getDrivers,
  createDriver,
  getDriverById,
};