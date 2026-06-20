const { db } = require("../store/db");

function listarCategorias(req, res) {
  res.json(db.categorias);
}

module.exports = { listarCategorias };