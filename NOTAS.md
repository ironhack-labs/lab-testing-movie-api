# Reflexión - Lab TDD con Jest y Supertest

## 1. ¿Qué ventaja tiene escribir los tests ANTES de la implementación?

La mayor ventaja es que los tests actúan como **especificación ejecutable** del comportamiento esperado. Cuando escribes tests primero (TDD):

- **Defines claramente los requisitos** antes de escribir código
- **Evitas sobre-ingeniería**: solo escribes el código necesario para pasar los tests
- **Detectas edge cases temprano**: por ejemplo, en este lab, el test de duplicado (409) nos fuerza a pensar en qué sucede si alguien intenta añadir la misma película dos veces

**Situación donde habría escondido un bug**: Sin el test `debe devolver 409 si la película ya está en favoritos`, podrías haber implementado `POST /api/favoritos` sin considerar la restricción UNIQUE. El código habría sido enviado a producción, y un usuario habría generado un error 500 (Internal Server Error) en lugar de un error 409 (Conflict) bien manejado. Con TDD, el test habría fallado inmediatamente.

## 2. ¿Por qué usamos una base de datos de test separada en lugar de mockear el módulo `db`?

Usamos una **BD de test real** porque queremos **testear el comportamiento real de PostgreSQL**:

- Validamos restricciones de integridad (FOREIGN KEY, UNIQUE)
- Probamos las queries SQL reales contra el motor de BD
- Detectamos problemas de SQL que no aparecerían con mocks

**Cuándo SÍ tendría sentido mockear**:

- Cuando el controlador tiene lógica compleja independiente de la BD (transformación de datos, validaciones)
- Cuando quieres aislar el controlador para tests unitarios rápidos
- Cuando trabajas en equipo y no todos tienen PostgreSQL configurado
- En tests de "happy path" rápidos, reservando BD real para tests de integración

En este lab, usar BD real es la decisión correcta porque el objetivo es **TDD de una API real**.

## 3. ¿Qué es el error de PostgreSQL con código `23505` y por qué lo capturamos específicamente?

El código **`23505` es la violación de restricción UNIQUE** en PostgreSQL.

En nuestro controlador:

```javascript
if (err.code === "23505") {
  throw new AppError("Esta película ya está en tus favoritos", 409);
}
```

Lo capturamos porque:

- **Sin capturarlo**: PostgreSQL devolvería un error 500 genérico confuso
- **Con captura**: Devolvemos un error 409 (Conflict) con mensaje amigable

Es **específico** porque otros errores de BD (como problemas de conexión) deberían ser tratados diferente y devolver 500, no 409.

---

## Resultados de cobertura esperada

Después de ejecutar:

```bash
NODE_ENV=test npx jest --coverage
```

Se espera alcanzar **>80% de cobertura en `favoritosController.js`**:

- Líneas: Todas las ramas principales cubiertas
- Branches: Casos de error (404, 409) testiados
- Functions: Todas las tres funciones (POST, DELETE, GET) probadas
