const { Router } = require('express')
const router = Router()
const pool = require('../config/db')
const verificarToken = require('../middleware/verificarToken')
const verificarRol = require('../middleware/verificarRol')

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM peliculas')
    res.json(rows)
  } catch (error) {
    next(error)
  }
})

router.post('/', verificarToken, verificarRol('admin'), async (req, res, next) => {
  try {
    const { titulo, anio, nota } = req.body
    const { rows } = await pool.query(
      'INSERT INTO peliculas (titulo, anio, nota) VALUES ($1, $2, $3) RETURNING *',
      [titulo, anio, nota]
    )
    res.status(201).json(rows[0])
  } catch (error) {
    next(error)
  }
})

router.put('/:id', verificarToken, verificarRol('admin'), (req, res) => {
  res.json({ message: `Endpoint de actualizar película ${req.params.id} (protegido, solo admin)` })
})

router.delete('/:id', verificarToken, verificarRol('admin'), (req, res) => {
  res.json({ message: `Endpoint de eliminar película ${req.params.id} (protegido, solo admin)` })
})

module.exports = router