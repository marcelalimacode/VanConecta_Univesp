// backend/src/controllers/notificationController.js

const db = require("../config/database");

// Listar notificações
const getNotifications = (req, res) => {
  const sql = "SELECT * FROM notifications ORDER BY created_at DESC";

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ notifications: rows });
  });
};

// Criar notificação
const createNotification = (req, res) => {
  const { student_id, message, type } = req.body;

  const sql = `
    INSERT INTO notifications (student_id, message, type, created_at)
    VALUES (?, ?, ?, datetime('now'))
  `;

  db.run(sql, [student_id, message, type], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Notificação criada com sucesso",
      notificationId: this.lastID,
    });
  });
};

// Buscar notificação por ID
const getNotificationById = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM notifications WHERE id = ?";

  db.get(sql, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ notification: row });
  });
};

module.exports = {
  getNotifications,
  createNotification,
  getNotificationById,
};