// backend/src/server.js

const app = require("./app");
const env = require("./config/env");

const PORT = env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});