const { Router } = require("express");
const router = Router();
const {
  estadisticasDirectores,
  estadisticasGeneros,
} = require("../controllers/peliculasController");

// Rutas públicas de estadísticas
router.get("/directores", estadisticasDirectores);
router.get("/generos", estadisticasGeneros);

module.exports = router;
