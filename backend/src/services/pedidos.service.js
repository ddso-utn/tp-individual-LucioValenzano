const { db, nextId } = require("../store/db");
const { EstadoPedido } = require("../models/enums");

const TRANSICIONES_PERMITIDAS = {
    [EstadoPedido.PENDIENTE]: [EstadoPedido.CONFIRMADO, EstadoPedido.CANCELADO],
    [EstadoPedido.CONFIRMADO]: [EstadoPedido.EN_REVISION, EstadoPedido.CANCELADO],
    [EstadoPedido.EN_REVISION]: [EstadoPedido.ENTREGADO, EstadoPedido.CANCELADO],
    [EstadoPedido.ENTREGADO]: [],
    [EstadoPedido.CANCELADO]: [],
};

function crearPedido({ clienteId, gigId, paqueteId, requerimientos }) {
    const gig = db.gigs.find((g) => g.id === gigId);
    if (!gig) throw new Error("Gig no encontrado"); 

    if (clienteId === gig.vendedorId) {
    throw new Error("No podés pedir tu propio Gig");
    }

    const paquete = gig.paquetes.find((p) => p.id === paqueteId);
    if (!paquete) throw new Error("Paquete no encontrado para ese Gig");

    const cliente = db.usuarios.find((u) => u.id === clienteId);
    if (!cliente) throw new Error("Cliente no encontrado");

    const pedido = {
        id: nextId(),
        clienteId,
        gigId,
        vendedorId: gig.vendedorId,
        paquete,
        requerimientos: requerimientos || "",
        total: paquete.precio,
        estado: EstadoPedido.PENDIENTE,
        fechaCreacion: new Date().toISOString(),
        fechaConfirmacion: null,
        puntuacion: null,
        comentario: null,
    };

    db.pedidos.push(pedido);
    registrarCambioEstado(pedido.id, EstadoPedido.PENDIENTE, clienteId);

    return pedido;
}

function registrarCambioEstado(pedidoId, estado, quienId) {
    db.cambiosEstado.push({
        id: nextId(),
        pedidoId,
        estado,
        quienId,
        fecha: new Date().toISOString(),
    });
}

function cambiarEstado(pedidoId, nuevoEstado, quienId) {
  const pedido = db.pedidos.find((p) => p.id === pedidoId);
  if (!pedido) throw new Error("Pedido no encontrado");

    const permitidos = TRANSICIONES_PERMITIDAS[pedido.estado] || [];
    if (!permitidos.includes(nuevoEstado)) {
        throw new Error(
            `No se puede pasar de ${pedido.estado} a ${nuevoEstado}`
        );
    }

    pedido.estado = nuevoEstado;
    if (nuevoEstado === EstadoPedido.CONFIRMADO) {
        pedido.fechaConfirmacion = new Date().toISOString();
    }

    registrarCambioEstado(pedido.id, nuevoEstado, quienId);
    return pedido;
}

function cancelarPedido(pedidoId, quienId) {
    const pedido = db.pedidos.find((p) => p.id === pedidoId);
    if (!pedido) throw new Error("Pedido no encontrado");

    if (pedido.estado === EstadoPedido.ENTREGADO) {
        throw new Error("No se puede cancelar un pedido ya entregado");
    }
    if (pedido.estado === EstadoPedido.CANCELADO) {
        throw new Error("El pedido ya está cancelado");
    }

    return cambiarEstado(pedidoId, EstadoPedido.CANCELADO, quienId);
}

function calcularDiasRestantes(pedido) {
    if (pedido.estado !== EstadoPedido.CONFIRMADO || !pedido.fechaConfirmacion) {
        return null;
    }
    const fechaLimite = new Date(pedido.fechaConfirmacion);
    fechaLimite.setDate(fechaLimite.getDate() + pedido.paquete.diasEntrega);

    const hoy = new Date();
    const msRestantes = fechaLimite.getTime() - hoy.getTime();
    return Math.ceil(msRestantes / (1000 * 60 * 60 * 24));
}

function enriquecerPedido(pedido) {
    return { ...pedido, diasRestantes: calcularDiasRestantes(pedido) };
}

module.exports = {
    crearPedido,
    cambiarEstado,
    cancelarPedido,
    enriquecerPedido,
};