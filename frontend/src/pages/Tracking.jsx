// frontend/src/pages/Tracking.jsx

import React, { useEffect, useState } from "react";
import MapView from "../components/MapView";
import NotificationCard from "../components/NotificationCard";

const Tracking = () => {
  const [status, setStatus] = useState("INICIANDO");

  useEffect(() => {
    const interval = setInterval(() => {
      const statuses = ["INICIANDO", "EM_ROTA", "PARADA", "FINALIZADO"];
      const random = Math.floor(Math.random() * statuses.length);
      setStatus(statuses[random]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <h2>Monitoramento da Van</h2>

      <NotificationCard
        message={`Status atual: ${status}`}
        type="info"
      />

      <MapView />
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
  },
};

export default Tracking;