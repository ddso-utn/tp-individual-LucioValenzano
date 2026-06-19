const { db } = require("../store/db");
const pedidosService = require("../services/pedidos.service");

function crearPedido(req, res) {
    try {
        const pedido = pedidosService.crearPedido(req.body);
        res.status(201).json(pedido);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

function listarPedidos(req, res) {
    const { clienteId, vendedorId } = req.query;
    let pedidos = db.pedidos;
    if (clienteId) pedidos = pedidos.filter((p) => p.clienteId === clienteId);
    if (vendedorId) pedidos = pedidos.filter((p) => p.vendedorId === vendedorId);
    res.json(pedidos.map(pedidosService.enriquecerPedido));
}

function listarPedidosPorGig(req, res) {
    const { gigId } = req.params;
    const pedidos = db.pedidos.filter((p) => p.gigId === gigId);
    res.json(pedidos.map(pedidosService.enriquecerPedido));
}

function cambiarEstado(req, res) {
    try {
        const { nuevoEstado, quienId } = req.body;
        const pedido = pedidosService.cambiarEstado(req.params.id, nuevoEstado, quienId);
        res.json(pedidosService.enriquecerPedido(pedido));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

function cancelarPedido(req, res) {
    try {
        const { quienId } = req.body;
        const pedido = pedidosService.cancelarPedido(req.params.id, quienId);
        res.json(pedidosService.enriquecerPedido(pedido));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

module.exports = {
    crearPedido,
    listarPedidos,
    listarPedidosPorGig,
    cambiarEstado,
    cancelarPedido,
};