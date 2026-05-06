# Notas del Lab — TDD con Jest y Supertest

## Parte 2 — Reflexión

### 1. ¿Qué ventaja tiene escribir los tests ANTES de la implementación?

La mayor ventaja de escribir los tests antes de la implementación es ahorrar tiempo de desarrollo comprobando que el código hace lo que en origen estaba llamado a hacer. Además, sirve como una guía de seguimiento al estado de desarrollo.

### 2. ¿Por qué usamos una base de datos de test separada en lugar de mockear el módulo `db`?

Se usa una base de datos de test separada por seguridad, ya que los tests se prestan mucho a manipular la base de datos para tareas CRUD, lo cual podría corromper los datos de la DB o incluso la propia base de datos de producción.

### 3. ¿Qué es el error de PostgreSQL con código `23505` y por qué lo capturamos específicamente?

Ese error indica que estás intentando introducir un valor ya existente en un campo con restricción UNIQUE. Se captura específicamente para poder devolver un 409 con un mensaje claro al cliente, en lugar de un 500 genérico que no le dice nada útil.
