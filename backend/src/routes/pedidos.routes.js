const express = require("express");
const router = express.Router();
const controller = require("../controllers/pedidos.controller");

router.post("/", controller.crearPedido);
router.get("/", controller.listarPedidosPorCliente);
router.get("/gig/:gigId", controller.listarPedidosPorGig);
router.patch("/:id/estado", controller.cambiarEstado);
router.patch("/:id/cancelar", controller.cancelarPedido);

module.exports = router;