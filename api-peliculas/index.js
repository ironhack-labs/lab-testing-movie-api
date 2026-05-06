require('dotenv').config()
require('./src/config/db') 

const express = require('express')

const peliculasRouter = require('./src/routes/peliculas')
const authRouter = require('./src/routes/auth')
const favoritosRouter = require('./src/routes/favoritos')

const { obtenerEstadisticas } = require('./src/controllers/peliculasController')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware global
app.use(express.json())

// Rutas
app.use('/api/peliculas', peliculasRouter)

app.get('/api/estadisticas', obtenerEstadisticas)

app.use('/api/auth', authRouter)

app.use('/api/favoritos', favoritosRouter)

// Middleware global de manejo de errores
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500
  res.status(statusCode).json({
    error: err.message || 'Error interno del servidor'
  })
})

// 404 global
app.use((req, res) => {
  res.status(404).json({
    error: `Ruta ${req.method} ${req.url} no encontrada`
  })
})

// SOLO levantar servidor fuera de tests
if (process.env.NODE_ENV !== 'test') {

  app.listen(PORT, () => {
    console.log(`🚀 Servidor en http://localhost:${PORT}`)
  }).on('error', (err) => {
    console.error('❌ Error al levantar el servidor:', err.message)
  })

}

// Exportar app para Supertest
module.exports = app