const express = require("express");
const router = express.Router();
const controller = require("../controllers/mensajes.controller");

router.get("/:pedidoId/mensajes", controller.listarMensajesPorPedido);
router.post("/:pedidoId/mensajes", controller.enviarMensaje);

module.exports = router;