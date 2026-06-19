const { db, nextId } = require("../store/db");

function seed() {
  // Usuarios
  const freelancer = {
    id: nextId(),
    nombre: "Juan",
    apellido: "Pérez",
    rol: "freelancer",
    favoritos: [],
  };
  const cliente = {
    id: nextId(),
    nombre: "Ana",
    apellido: "Gómez",
    rol: "cliente",
    favoritos: [],
  };
  db.usuarios.push(freelancer, cliente);

  // Categorías
  const catDesarrollo = { id: nextId(), nombre: "Desarrollo Web", descripcion: "Sitios y apps web" };
  const catDiseño = { id: nextId(), nombre: "Diseño Gráfico", descripcion: "Logos, branding, etc." };
  db.categorias.push(catDesarrollo, catDiseño);

  // Gigs
  const gig1 = {
    id: nextId(),
    nombre: "Desarrollo de landing page",
    descripcion: "Landing page responsive en React",
    categoria: catDesarrollo,
    multimedia: [],
    vendedorId: freelancer.id,
    puntuacionPromedio: 0,
    fechaPublicacion: new Date().toISOString(),
    paquetes: [
      { id: nextId(), nombre: "Básico", descripcion: "1 página", precio: 50, diasEntrega: 3 },
      { id: nextId(), nombre: "Pro", descripcion: "Hasta 3 páginas", precio: 120, diasEntrega: 5 },
    ],
  };
  db.gigs.push(gig1);

  console.log("Seed cargado:", db.usuarios.length, "usuarios,", db.gigs.length, "gigs");
}

module.exports = seed;