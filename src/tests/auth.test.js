const request = require('supertest')
const app = require('../../index')
const { crearUsuario } = require('./helpers')

describe('Autenticación', () => {

  describe('POST /api/auth/registro', () => {
    it('debe registrar un usuario nuevo y devolver un token (201)', async () => {
      const res = await request(app)
        .post('/api/auth/registro')
        .send({
          nombre: 'Juan Perez',
          email: 'juan@test.com',
          password: 'password123'
        })

      expect(res.status).toBe(201)
      expect(res.body).toHaveProperty('token')
    })

    it('debe devolver error si el email ya existe (400 o 409)', async () => {
      // Primero creamos un usuario
      await crearUsuario({ email: 'duplicado@test.com' })

      // Intentamos registrar el mismo email
      const res = await request(app)
        .post('/api/auth/registro')
        .send({
          nombre: 'Clon',
          email: 'duplicado@test.com',
          password: 'password123'
        })

      expect([400, 409]).toContain(res.status)
    })
  })

  describe('POST /api/auth/login', () => {
    it('debe iniciar sesión con credenciales válidas (200)', async () => {
      await crearUsuario({ email: 'login@test.com', password: 'mypassword' })

      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'login@test.com',
          password: 'mypassword'
        })

      expect(res.status).toBe(200)
      expect(res.body).toHaveProperty('token')
    })

    it.each([
      ['contraseña incorrecta', 'login@test.com', 'malaconstraseña'],
      ['email que no existe', 'noexisto@test.com', 'mypassword']
    ])('debe denegar el acceso con %s (401 o 404)', async (_, email, password) => {
      // Nos aseguramos de que haya al menos un usuario real para probar la mala contraseña
      await crearUsuario({ email: 'login@test.com', password: 'mypassword' })

      const res = await request(app)
        .post('/api/auth/login')
        .send({ email, password })

      expect([401, 404]).toContain(res.status)
    })
  })
})