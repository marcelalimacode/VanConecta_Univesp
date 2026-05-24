// backend/src/services/notificationService.js

const db = require("../config/database");

// Simula envio de notificação
const sendNotification = (student_id, message, type = "info") => {
  const sql = `
    INSERT INTO notifications (student_id, message, type, created_at)
    VALUES (?, ?, ?, datetime('now'))
  `;

  db.run(sql, [student_id, message, type], function (err) {
    if (err) {
      console.error("Erro ao enviar notificação:", err.message);
      return;
    }

    console.log("Notificação enviada com sucesso:", this.lastID);
  });
};

// Simulação de broadcast (todos responsáveis)
const sendBroadcast = (message, type = "info") => {
  const sql = `
    INSERT INTO notifications (student_id, message, type, created_at)
    VALUES (NULL, ?, ?, datetime('now'))
  `;

  db.run(sql, [message, type], function (err) {
    if (err) {
      console.error("Erro ao enviar broadcast:", err.message);
      return;
    }

    console.log("Broadcast enviado com sucesso:", this.lastID);
  });
};

module.exports = {
  sendNotification,
  sendBroadcast,
};