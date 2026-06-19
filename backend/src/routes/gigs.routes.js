const express = require("express");
const router = express.Router();
const { listarGigs, obtenerGigPorId, crearGig } = require("../controllers/gigs.controller");

router.get("/", listarGigs);
router.get("/:id", obtenerGigPorId);
router.post("/", crearGig);

module.exports = router;