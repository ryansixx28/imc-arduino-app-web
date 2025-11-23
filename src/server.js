// src/server.js
const express = require("express");
const path = require("path");

const app = express();
const publicPath = path.join(__dirname, "public");

app.use(express.static(publicPath));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Servidor Web IMC-Arduino activo en puerto ${PORT}`);
});
