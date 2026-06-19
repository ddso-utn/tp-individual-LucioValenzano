const db = {
  usuarios: [],
  categorias: [],
  gigs: [],
  pedidos: [],
  mensajes: [],
  opiniones: [],
};

let idCounter = 1;
function nextId() {
  return String(idCounter++);
}

module.exports = { db, nextId };