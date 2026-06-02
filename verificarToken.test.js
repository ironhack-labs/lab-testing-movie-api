const request = require('supertest')
const jwt = require('jsonwebtoken')
const app = require('../../index')

describe('Middleware verificarToken', () => {

  it('debe rechazar peticiones sin header Authorization (401)', async () => {
    const res = await request(app)
      .get('/api/favoritos')

    expect(res.status).toBe(401)
    expect(res.body).toHaveProperty('message')
  })

  it('debe rechazar tokens con formato incorrecto (401)', async () => {
    const res = await request(app)
      .get('/api/favoritos')
      .set('Authorization', 'token-sin-bearer')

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
    // En tu middleware el mensaje es "Token expirado", podemos comprobarlo si lo deseamos
    // expect(res.body.message).toMatch(/expirado/i)
  })

  // Nota: El test del secreto incorrecto ya lo cubre el catch genérico de tu middleware
  // devolviendo "Token inválido".
})