// frontend/src/components/MapView.jsx

import React from "react";

const MapView = () => {
  return (
    <div style={styles.container}>
      <h3>Mapa da Rota</h3>
      <div style={styles.mapBox}>
        Mapa em tempo real (simulado)
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "10px",
  },
  mapBox: {
    height: "250px",
    backgroundColor: "#ddd",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "10px",
    borderRadius: "8px",
  },
};

export default MapView;