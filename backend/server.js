const express = require("express");
const cors = require("cors");
const seed = require("./src/data/seed");
const gigsRoutes = require("./src/routes/gigs.routes");
const pedidosRoutes = require("./src/routes/pedidos.routes");
const mensajesRoutes = require("./src/routes/mensajes.routes");
const categoriasRoutes = require("./src/routes/categorias.routes");
const { pedidoRouter, gigRouter } = require("./src/routes/opiniones.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/gigs", gigsRoutes);
app.use("/api/gigs", gigRouter);
app.use("/api/pedidos", pedidosRoutes);
app.use("/api/pedidos", mensajesRoutes);
app.use("/api/pedidos", pedidoRouter);
app.use("/api/categorias", categoriasRoutes);

app.get("/", (req, res) => {
    res.json({ status: "AI Do It backend corriendo" });
});

seed();

const PORT = 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});