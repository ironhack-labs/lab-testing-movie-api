require("dotenv").config();
const express = require("express");
const pool = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

const peliculasRouter = require("./routes/peliculas");
const authRouter = require("./routes/auth");
const estadisticasRouter = require("./routes/estadisticas");
const favoritosRouter = require("./routes/favoritos");

// Middlewares
app.use(express.json());

// Rutas
app.use("/api/peliculas", peliculasRouter);
app.use("/api/auth", authRouter);
app.use("/api/estadisticas", estadisticasRouter);
app.use("/api/favoritos", favoritosRouter);

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ mensaje: "API de Películas - PostgreSQL" });
});

// Ruta para obtener estadísticas de la BD
app.get("/api/stats", async (req, res) => {
  try {
    const result = await pool.query("SELECT COUNT(*) FROM peliculas");
    res.json({
      mensaje: "Estadísticas",
      total_peliculas: result.rows[0].count,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Error en el servidor";
  res.status(status).json({ error: message });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// Exportar la app para tests
module.exports = app;

// Iniciar servidor solo si se ejecuta directamente (no en tests)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
  });
}
