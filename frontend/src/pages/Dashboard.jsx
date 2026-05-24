// frontend/src/pages/Dashboard.jsx

import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";
import NotificationCard from "../components/NotificationCard";

const Dashboard = () => {
  return (
    <div style={styles.container}>
      <Sidebar />

      <div style={styles.content}>
        <Navbar />

        <h2>Dashboard</h2>

        <MapView />

        <div style={styles.notifications}>
          <NotificationCard
            message="Van saiu da rota"
            type="warning"
          />
          <NotificationCard
            message="Aluno embarcou com sucesso"
            type="success"
          />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
  },
  content: {
    flex: 1,
    padding: "10px",
  },
  notifications: {
    marginTop: "20px",
  },
};

export default Dashboard;