// frontend/src/components/NotificationCard.jsx

import React from "react";

const NotificationCard = ({ message, type }) => {
  return (
    <div style={{ ...styles.card, ...styles[type] }}>
      <p>{message}</p>
    </div>
  );
};

const styles = {
  card: {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    color: "#fff",
  },
  info: {
    backgroundColor: "#3498db",
  },
  warning: {
    backgroundColor: "#f39c12",
  },
  success: {
    backgroundColor: "#2ecc71",
  },
  error: {
    backgroundColor: "#e74c3c",
  },
};

export default NotificationCard;