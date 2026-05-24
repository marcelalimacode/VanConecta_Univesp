// backend/src/app.js

const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const driverRoutes = require("./routes/driverRoutes");
const routeRoutes = require("./routes/routeRoutes");
const checkinRoutes = require("./routes/checkinRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/students", studentRoutes);
app.use("/drivers", driverRoutes);
app.use("/routes", routeRoutes);
app.use("/checkins", checkinRoutes);
app.use("/auth", authRoutes);

module.exports = app;