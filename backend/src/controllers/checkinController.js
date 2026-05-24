// backend/src/controllers/checkinController.js

const db = require("../config/database");

// Listar check-ins
const getCheckins = (req, res) => {
  const sql = "SELECT * FROM checkins";

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ checkins: rows });
  });
};

// Criar check-in (QR Code)
const createCheckin = (req, res) => {
  const { student_id, route_id, status } = req.body;

  const sql = `
    INSERT INTO checkins (student_id, route_id, status, created_at)
    VALUES (?, ?, ?, datetime('now'))
  `;

  db.run(sql, [student_id, route_id, status], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Check-in registrado com sucesso",
      checkinId: this.lastID,
    });
  });
};

// Buscar check-in por ID
const getCheckinById = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM checkins WHERE id = ?";

  db.get(sql, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ checkin: row });
  });
};

module.exports = {
  getCheckins,
  createCheckin,
  getCheckinById,
};