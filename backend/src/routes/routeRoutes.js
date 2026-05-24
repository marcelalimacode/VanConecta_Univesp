// backend/src/routes/routeRoutes.js

const express = require("express");
const router = express.Router();

const {
  getRoutes,
  createRoute,
  getRouteById,
} = require("../controllers/routeController");

router.get("/", getRoutes);
router.post("/", createRoute);
router.get("/:id", getRouteById);

module.exports = router;