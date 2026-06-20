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

    // validaciones
    if (!nombre || typeof nombre !== "string" || !nombre.trim()) {
        return res.status(400).json({ error: "El nombre es obligatorio" });
    }
    if (!descripcion || typeof descripcion !== "string" || !descripcion.trim()) {
        return res.status(400).json({ error: "La descripción es obligatoria" });
    }
    if (!categoriaId) return res.status(400).json({ error: "Falta la categoría" });

    const categoria = db.categorias.find((c) => c.id === categoriaId);
    if (!categoria) return res.status(400).json({ error: "Categoría inválida" });
    
    if (!vendedorId) return res.status(400).json({ error: "Falta el vendedor" });

    if (!Array.isArray(paquetes) || paquetes.length === 0) {
        return res.status(400).json({ error: "Debe incluir al menos un paquete" });
    }

    for (const p of paquetes) {
        if (!p.nombre || typeof p.nombre !== "string" || !p.nombre.trim()) {
            return res.status(400).json({ error: "Cada paquete necesita un nombre" });
      }
      const precio = Number(p.precio);
      if (isNaN(precio) || precio <= 0) {
            return res.status(400).json({ error: `Precio inválido en el paquete "${p.nombre}"` });
      }
      const dias = Number(p.diasEntrega);
      if (isNaN(dias) || dias <= 0 || !Number.isInteger(dias)) {
            return res.status(400).json({ error: `Días de entrega inválidos en el paquete "${p.nombre}"` });
      }
    }

    const nuevoGig = {
      id: nextId(),
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      categoria,
      multimedia: multimedia || [],
      vendedorId,
      puntuacionPromedio: 0,
      fechaPublicacion: new Date().toISOString(),
      paquetes: paquetes.map((p) => ({
        id: nextId(),
        nombre: p.nombre.trim(),
        descripcion: p.descripcion || "",
        precio: Number(p.precio),
        diasEntrega: Number(p.diasEntrega),
      })),
    };

    db.gigs.push(nuevoGig);
    res.status(201).json(nuevoGig);
}

function actualizarGig(req, res) {
    const gig = db.gigs.find((g) => g.id === req.params.id);
    if (!gig) return res.status(404).json({ error: "Gig no encontrado" });

    const { nombre, descripcion, categoriaId, vendedorId, paquetes, multimedia } = req.body;

    if (vendedorId !== gig.vendedorId) {
        return res.status(403).json({ error: "Solo el dueño del Gig puede editarlo" });
    }

    if (!nombre || typeof nombre !== "string" || !nombre.trim()) {
        return res.status(400).json({ error: "El nombre es obligatorio" });
    }
    if (!descripcion || typeof descripcion !== "string" || !descripcion.trim()) {
        return res.status(400).json({ error: "La descripción es obligatoria" });
    }

    let categoria = gig.categoria;
    if (categoriaId) {
      const cat = db.categorias.find((c) => c.id === categoriaId);
        if (!cat) return res.status(400).json({ error: "Categoría inválida" });
        categoria = cat;
    }

    if (!Array.isArray(paquetes) || paquetes.length === 0) {
        return res.status(400).json({ error: "Debe incluir al menos un paquete" });
    }
    for (const p of paquetes) {
        if (!p.nombre || typeof p.nombre !== "string" || !p.nombre.trim()) {
            return res.status(400).json({ error: "Cada paquete necesita un nombre" });
        }
        const precio = Number(p.precio);
        if (isNaN(precio) || precio <= 0) {
            return res.status(400).json({ error: `Precio inválido en el paquete "${p.nombre}"` });
        }
        const dias = Number(p.diasEntrega);
        if (isNaN(dias) || dias <= 0 || !Number.isInteger(dias)) {
            return res.status(400).json({ error: `Días de entrega inválidos en el paquete "${p.nombre}"` });
        }
    }

    gig.nombre = nombre.trim();
    gig.descripcion = descripcion.trim();
    gig.categoria = categoria;
    gig.multimedia = multimedia || gig.multimedia;
    gig.paquetes = paquetes.map((p) => ({
        id: p.id || nextId(), // si ya tenía id lo mantiene, si es nuevo le crea uno
        nombre: p.nombre.trim(),
        descripcion: p.descripcion || "",
        precio: Number(p.precio),
        diasEntrega: Number(p.diasEntrega),
    }));

    res.json(gig);
}

module.exports = { listarGigs, obtenerGigPorId, crearGig, actualizarGig };