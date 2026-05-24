// frontend/src/components/Sidebar.jsx

import React from "react";

const Sidebar = () => {
  return (
    <aside style={styles.sidebar}>
      <ul style={styles.list}>
        <li>Dashboard</li>
        <li>Alunos</li>
        <li>Motoristas</li>
        <li>Rotas</li>
        <li>Check-ins</li>
      </ul>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: "200px",
    height: "100vh",
    backgroundColor: "#f4f4f4",
    padding: "20px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
};

export default Sidebar;