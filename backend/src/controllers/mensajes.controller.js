const { db, nextId } = require("../store/db");

function listarMensajesPorPedido(req, res) {
    const { pedidoId } = req.params;
    const pedido = db.pedidos.find((p) => p.id === pedidoId);
    if (!pedido) return res.status(404).json({ error: "Pedido no encontrado" });    

    const mensajes = db.mensajes
        .filter((m) => m.pedidoId === pedidoId)
        .sort((a, b) => new Date(a.enviado) - new Date(b.enviado));   

    res.json(mensajes);
}

function enviarMensaje(req, res) {
    const { pedidoId } = req.params;
    const { usuarioId, mensaje } = req.body;

    const pedido = db.pedidos.find((p) => p.id === pedidoId);
    if (!pedido) return res.status(404).json({ error: "Pedido no encontrado" });

    if (!usuarioId || !mensaje) {
        return res.status(400).json({ error: "Faltan usuarioId o mensaje" });
    }

    if (usuarioId !== pedido.clienteId && usuarioId !== pedido.vendedorId) {
      return res.status(403).json({ error: "El usuario no pertenece a este pedido" });
    }

    const nuevoMensaje = {
        id: nextId(),
        pedidoId,
        usuarioId,
        mensaje,
        enviado: new Date().toISOString(),
    };

    db.mensajes.push(nuevoMensaje);
    res.status(201).json(nuevoMensaje);
}

module.exports = { listarMensajesPorPedido, enviarMensaje };