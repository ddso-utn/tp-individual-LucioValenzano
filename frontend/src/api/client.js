const BASE_URL = "http://10.0.2.2:3000/api";

async function request(path, options = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.error || "Error en la petición");
    }
    return data;
}

export const api = {
    // Gigs
    getGigs: (params = {}) => {
        const query = new URLSearchParams(params).toString();
        return request(`/gigs${query ? `?${query}` : ""}`);
    },
    
    getGig: (id) => request(`/gigs/${id}`),
    
    crearGig: (body) => request("/gigs", { method: "POST", body: JSON.stringify(body) }),
    
    actualizarGig: (id, body) => request(`/gigs/${id}`, { method: "PUT", body: JSON.stringify(body) }),
    
    getOpinionesDeGig: (gigId) => request(`/gigs/${gigId}/opiniones`),  

    // Pedidos
    crearPedido: (body) => request("/pedidos", { method: "POST", body: JSON.stringify(body) }),

    getPedidosDeCliente: (clienteId) => request(`/pedidos?clienteId=${clienteId}`),

    getPedidosDeVendedor: (vendedorId) => request(`/pedidos?vendedorId=${vendedorId}`),

    getTodosLosPedidos: () => request(`/pedidos`),

    getPedidosDeGig: (gigId) => request(`/pedidos/gig/${gigId}`),

    cambiarEstadoPedido: (id, body) =>
        request(`/pedidos/${id}/estado`, { method: "PATCH", body: JSON.stringify(body) }),

    cancelarPedido: (id, body) =>
        request(`/pedidos/${id}/cancelar`, { method: "PATCH", body: JSON.stringify(body) }),

    crearOpinion: (pedidoId, body) =>
        request(`/pedidos/${pedidoId}/opinion`, { method: "POST", body: JSON.stringify(body) }),  

    // Mensajes
    getMensajes: (pedidoId) => request(`/pedidos/${pedidoId}/mensajes`),
    
    enviarMensaje: (pedidoId, body) =>
        request(`/pedidos/${pedidoId}/mensajes`, { method: "POST", body: JSON.stringify(body) }),

    // Categorías
    getCategorias: () => request("/categorias"),
};