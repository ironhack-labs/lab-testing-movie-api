require('dotenv').config()
const express = require('express')
const app = express()

app.use(express.json())

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500
  res.status(statusCode).json({
    error: err.message || 'Error interno del servidor'
  })
})

// Mount favoritos router
const favoritosRouter = require('./src/routes/favoritos')
app.use('/api/favoritos', favoritosRouter)

const PORT = process.env.PORT || 3000

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`)
  })
}

module.exports = app
