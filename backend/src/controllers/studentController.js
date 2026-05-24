// backend/src/controllers/studentController.js

const db = require("../config/database");

// Listar todos os alunos
const getStudents = (req, res) => {
  const sql = "SELECT * FROM students";

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ students: rows });
  });
};

// Criar aluno
const createStudent = (req, res) => {
  const { name, email, qr_code } = req.body;

  const sql = `
    INSERT INTO students (name, email, qr_code)
    VALUES (?, ?, ?)
  `;

  db.run(sql, [name, email, qr_code], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Aluno criado com sucesso",
      studentId: this.lastID,
    });
  });
};

// Buscar aluno por ID
const getStudentById = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM students WHERE id = ?";

  db.get(sql, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ student: row });
  });
};

module.exports = {
  getStudents,
  createStudent,
  getStudentById,
};