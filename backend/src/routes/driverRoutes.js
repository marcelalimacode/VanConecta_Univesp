// backend/src/routes/driverRoutes.js

const express = require("express");
const router = express.Router();

const {
  getDrivers,
  createDriver,
  getDriverById,
} = require("../controllers/driverController");

router.get("/", getDrivers);
router.post("/", createDriver);
router.get("/:id", getDriverById);

module.exports = router;