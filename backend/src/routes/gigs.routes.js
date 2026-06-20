const express = require("express");
const router = express.Router();
const { listarGigs, obtenerGigPorId, crearGig, actualizarGig } = require("../controllers/gigs.controller");

router.get("/", listarGigs);
router.get("/:id", obtenerGigPorId);
router.post("/", crearGig);
router.put("/:id", actualizarGig);

module.exports = router;