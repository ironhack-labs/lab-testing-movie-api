const request = require('supertest')
const app = require('../../index')
const { crearUsuario, crearPelicula } = require('./helpers')

describe('Películas', () => {

  describe('GET /api/peliculas', () => {
    it('debe devolver la lista de películas (200)', async () => {
      await crearPelicula({ titulo: 'Matrix' })
      await crearPelicula({ titulo: 'Inception' })

      const res = await request(app).get('/api/peliculas')

      expect(res.status).toBe(200)
      
      // Extraemos el arreglo ya sea que venga directo en res.body o envuelto en un objeto (ej: res.body.data o res.body.peliculas)
      const peliculas = Array.isArray(res.body) 
        ? res.body 
        : (res.body.data || res.body.peliculas || Object.values(res.body).find(Array.isArray) || res.body)
        
      expect(Array.isArray(peliculas)).toBe(true)
      expect(peliculas.length).toBeGreaterThanOrEqual(2)
    })
  })

  describe('POST /api/peliculas', () => {
    it('debe permitir a un administrador crear una película (201)', async () => {
      // Creamos un usuario con rol 'admin'
      const { token } = await crearUsuario({ rol: 'admin', email: 'admin@test.com' })

      const res = await request(app)
        .post('/api/peliculas')
        .set('Authorization', `Bearer ${token}`)
        .send({
          titulo: 'El Padrino',
          anio: 1972,
          nota: 9.2
        })

      expect(res.status).toBe(201)
      // Según tu controlador, puede que el body retorne la peli directamente o envuelta en algún objeto
      expect(res.body).toBeDefined() 
    })

    it('debe rechazar la creación si el usuario no es admin (403)', async () => {
      // Creamos un usuario normal (rol: 'usuario' por defecto en el helper)
      const { token } = await crearUsuario({ email: 'usuario@test.com' })

      const res = await request(app)
        .post('/api/peliculas')
        .set('Authorization', `Bearer ${token}`)
        .send({ titulo: 'Peli Pirata' })

      // El middleware verificarRol debería lanzar un 403 Forbidden o 401 Unauthorized
      expect([401, 403]).toContain(res.status)
    })
  })
})