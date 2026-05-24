// frontend/src/components/StudentCard.jsx

import React from "react";

const StudentCard = ({ student }) => {
  return (
    <div style={styles.card}>
      <h4>{student.name}</h4>
      <p>Email: {student.email}</p>
      <p>ID: {student.id}</p>
    </div>
  );
};

const styles = {
  card: {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    backgroundColor: "#f4f4f4",
  },
};

export default StudentCard;