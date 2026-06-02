const request = require('supertest')
const jwt = require('jsonwebtoken')
const app = require('../../index')

describe('Middleware verificarToken', () => {

  // ¡BONUS! Test paramétrico
  // Ejecuta la misma prueba inyectando diferentes valores para ver si todas fallan correctamente
  it.each([
    ['sin header Authorization', undefined],
    ['con formato incorrecto', 'token-sin-bearer'],
    ['con prefijo Bearer pero vacío', 'Bearer ']
  ])('debe rechazar la petición %s (401)', async (descripcion, authHeader) => {
    
    const req = request(app).get('/api/favoritos')
    
    // Solo agregamos el header si en nuestro array no es undefined
    if (authHeader !== undefined) {
      req.set('Authorization', authHeader)
    }

    const res = await req
    expect(res.status).toBe(401)
  })

  it('debe rechazar tokens expirados (401)', async () => {
    const tokenExpirado = jwt.sign(
      { id: 1, email: 'test@test.com', rol: 'usuario' },
      process.env.JWT_SECRET || 'test-secret',
      { expiresIn: '0s' }
    )

    const res = await request(app)
      .get('/api/favoritos')
      .set('Authorization', `Bearer ${tokenExpirado}`)

    expect(res.status).toBe(401)
  })
})