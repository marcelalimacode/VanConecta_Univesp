// frontend/src/services/trackingService.js

import { api } from "./api";

export const getRoutesStatus = async () => {
  return await api.get("/routes");
};

export const getRouteById = async (id) => {
  return await api.get(`/routes/${id}`);
};

export const simulateTrackingUpdate = (callback) => {
  const statuses = ["INICIANDO", "EM_ROTA", "PARADA", "FINALIZADO"];

  let index = 0;

  const interval = setInterval(() => {
    callback(statuses[index]);
    index++;

    if (index >= statuses.length) {
      clearInterval(interval);
    }
  }, 4000);

  return interval;
};