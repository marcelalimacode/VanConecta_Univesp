// backend/src/routes/checkinRoutes.js

const express = require("express");
const router = express.Router();

const {
  getCheckins,
  createCheckin,
  getCheckinById,
} = require("../controllers/checkinController");

router.get("/", getCheckins);
router.post("/", createCheckin);
router.get("/:id", getCheckinById);

module.exports = router;