// backend/src/config/env.js

require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 3001,
  DB_PATH: process.env.DB_PATH || "../database/vanconecta.db",
  JWT_SECRET: process.env.JWT_SECRET || "vanconecta_secret_key",
};