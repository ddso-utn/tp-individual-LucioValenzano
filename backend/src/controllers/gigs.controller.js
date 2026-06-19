const { db, nextId } = require("../store/db");

function listarGigs(req, res) {
    let resultado = [...db.gigs];   
    const { busqueda, categoriaId, ordenarPor } = req.query;    
    if (busqueda) {
        const texto = busqueda.toLowerCase();
        resultado = resultado.filter(
            (g) =>
                g.nombre.toLowerCase().includes(texto) ||
                g.descripcion.toLowerCase().includes(texto)
        );
    }   
    if (categoriaId) {
        resultado = resultado.filter((g) => g.categoria.id === categoriaId);
    }   
    if (ordenarPor === "precio") {
        resultado.sort((a, b) => {
            const precioMinA = Math.min(...a.paquetes.map((p) => p.precio));
            const precioMinB = Math.min(...b.paquetes.map((p) => p.precio));
            return precioMinA - precioMinB;
      });
    } else if (ordenarPor === "puntaje") {
        resultado.sort((a, b) => b.puntuacionPromedio - a.puntuacionPromedio);
    } else if (ordenarPor === "fecha") {
        resultado.sort(
            (a, b) => new Date(b.fechaPublicacion) - new Date(a.fechaPublicacion)
        );
    }   
    res.json(resultado);
}

function obtenerGigPorId(req, res) {
    const gig = db.gigs.find((g) => g.id === req.params.id);
    if (!gig) return res.status(404).json({ error: "Gig no encontrado" });
    res.json(gig);
}

function crearGig(req, res) {
    const { nombre, descripcion, categoriaId, vendedorId, paquetes, multimedia } = req.body;

    if (!nombre || !descripcion || !categoriaId || !vendedorId || !paquetes?.length) {
        return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    const categoria = db.categorias.find((c) => c.id === categoriaId);
    if (!categoria) return res.status(400).json({ error: "Categoría inválida" });

    const nuevoGig = {
        id: nextId(),
        nombre,
        descripcion,
        categoria,
        multimedia: multimedia || [],
        vendedorId,
        puntuacionPromedio: 0,
        fechaPublicacion: new Date().toISOString(),
        paquetes: paquetes.map((p) => ({ id: nextId(), ...p })),
    };

    db.gigs.push(nuevoGig);
    res.status(201).json(nuevoGig);
}

module.exports = { listarGigs, obtenerGigPorId, crearGig };