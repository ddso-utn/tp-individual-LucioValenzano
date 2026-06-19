const db = {
  usuarios: [],
  categorias: [],
  gigs: [],
  pedidos: [],
  cambiosEstado: [],
  mensajes: [],
  opiniones: [],
};

let idCounter = 1;
function nextId() {
  return String(idCounter++);
}

module.exports = { db, nextId };