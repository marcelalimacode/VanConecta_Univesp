// backend/src/services/trackingService.js

const db = require("../config/database");

// Atualiza status da rota (simulação de tempo real)
const updateRouteStatus = (route_id, status, location = null) => {
  const sql = `
    UPDATE routes
    SET status = ?, last_location = ?, updated_at = datetime('now')
    WHERE id = ?
  `;

  db.run(sql, [status, location, route_id], function (err) {
    if (err) {
      console.error("Erro ao atualizar rota:", err.message);
      return;
    }

    console.log("Status da rota atualizado:", route_id);
  });
};

// Busca status atual da rota
const getRouteStatus = (route_id, callback) => {
  const sql = "SELECT * FROM routes WHERE id = ?";

  db.get(sql, [route_id], (err, row) => {
    if (err) {
      console.error(err.message);
      return callback(err, null);
    }

    callback(null, row);
  });
};

// Simulação de movimentação da van
const simulateMovement = (route_id) => {
  const statuses = ["INICIADA", "EM_ROTA", "PARADA", "FINALIZADA"];

  let index = 0;

  const interval = setInterval(() => {
    if (index >= statuses.length) {
      clearInterval(interval);
      return;
    }

    updateRouteStatus(route_id, statuses[index], `POINT_${index + 1}`);
    index++;
  }, 5000);
};

module.exports = {
  updateRouteStatus,
  getRouteStatus,
  simulateMovement,
};