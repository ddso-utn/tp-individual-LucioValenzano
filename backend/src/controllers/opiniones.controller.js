const { db, nextId } = require("../store/db");
const { EstadoPedido } = require("../models/enums");

function crearOpinion(req, res) {
    const { pedidoId } = req.params;
    const { clienteId, detalle, puntuacion } = req.body;

    const pedido = db.pedidos.find((p) => p.id === pedidoId);
    if (!pedido) return res.status(404).json({ error: "Pedido no encontrado" });

    if (pedido.estado !== EstadoPedido.ENTREGADO) {
      return res.status(400).json({ error: "Solo se puede opinar sobre un pedido entregado" });
    }

    if (clienteId !== pedido.clienteId) {
      return res.status(403).json({ error: "Solo el cliente del pedido puede dejar la opinión" });
    }

    const yaOpino = db.opiniones.some((o) => o.pedidoId === pedidoId);
    if (yaOpino) {
      return res.status(400).json({ error: "Este pedido ya tiene una opinión registrada" });
    }

    if (typeof puntuacion !== "number" || puntuacion < 1 || puntuacion > 5) {
      return res.status(400).json({ error: "La puntuación debe ser un número entre 1 y 5" });
    }

    const gig = db.gigs.find((g) => g.id === pedido.gigId);

    const opinion = {
      id: nextId(),
      pedidoId,
      clienteId,
      gigId: pedido.gigId,
      detalle: detalle || "",
      puntuacion,
      fecha: new Date().toISOString(),
    };

    db.opiniones.push(opinion);
    actualizarPuntuacionPromedio(gig);

    res.status(201).json(opinion);
}

function listarOpinionesPorGig(req, res) {
    const { gigId } = req.params;
    const opiniones = db.opiniones.filter((o) => o.gigId === gigId);
    res.json(opiniones);
}

function actualizarPuntuacionPromedio(gig) {
    const opinionesDelGig = db.opiniones.filter((o) => o.gigId === gig.id);
    const suma = opinionesDelGig.reduce((acc, o) => acc + o.puntuacion, 0);
    gig.puntuacionPromedio = opinionesDelGig.length ? Number((suma / opinionesDelGig.length).toFixed(2)) : 0;
}

module.exports = { crearOpinion, listarOpinionesPorGig };