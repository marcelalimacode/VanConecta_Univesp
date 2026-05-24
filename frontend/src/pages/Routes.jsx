// frontend/src/pages/Routes.jsx

import React, { useEffect, useState } from "react";

const Routes = () => {
  const [routes, setRoutes] = useState([]);

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const response = await fetch("http://localhost:3001/routes");
        const data = await response.json();
        setRoutes(data.routes || []);
      } catch (error) {
        console.error("Erro ao buscar rotas");
      }
    };

    fetchRoutes();
  }, []);

  return (
    <div style={styles.container}>
      <h2>Rotas</h2>

      <ul>
        {routes.map((route) => (
          <li key={route.id}>
            <strong>{route.name}</strong> - {route.origin} → {route.destination}
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
  },
};

export default Routes;