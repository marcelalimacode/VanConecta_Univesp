// backend/src/routes/studentRoutes.js

const express = require("express");
const router = express.Router();

const {
  getStudents,
  createStudent,
  getStudentById,
} = require("../controllers/studentController");

router.get("/", getStudents);
router.post("/", createStudent);
router.get("/:id", getStudentById);

module.exports = router;