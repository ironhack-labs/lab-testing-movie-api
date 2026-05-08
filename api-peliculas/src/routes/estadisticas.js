const { Router } = require('express');
const { obtenerEstadisticas } = require('../controllers/peliculasController');

const router = Router();

router.get('/estadisticas', obtenerEstadisticas);
router.get('/directores', estadisticasDirectores)
router.get('/generos', estadisticasGeneros)
module.exports = router;