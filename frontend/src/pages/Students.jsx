// frontend/src/pages/Students.jsx

import React, { useEffect, useState } from "react";
import StudentCard from "../components/StudentCard";

const Students = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch("http://localhost:3001/students");
        const data = await response.json();
        setStudents(data.students || []);
      } catch (error) {
        console.error("Erro ao buscar alunos");
      }
    };

    fetchStudents();
  }, []);

  return (
    <div style={styles.container}>
      <h2>Alunos</h2>

      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
  },
};

export default Students;