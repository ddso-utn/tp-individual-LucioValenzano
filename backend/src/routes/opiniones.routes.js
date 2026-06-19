const express = require("express");
const pedidoRouter = express.Router();
const gigRouter = express.Router();
const controller = require("../controllers/opiniones.controller");

pedidoRouter.post("/:pedidoId/opinion", controller.crearOpinion);
gigRouter.get("/:gigId/opiniones", controller.listarOpinionesPorGig);

module.exports = { pedidoRouter, gigRouter };