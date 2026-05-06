# Reflexión — Lab TDD con Jest y Supertest

## 1. ¿Qué ventaja tiene escribir los tests ANTES de la implementación?

Escribir los tests primero te obliga a pensar en cómo debe comportarse el código antes de escribirlo. Esto tiene varias ventajas: primero, defines claramente qué debe hacer cada endpoint (qué devuelve, con qué status, en qué casos falla) antes de perderte en los detalles de implementación. Segundo, los tests actúan como especificación viva — si el test pasa, el comportamiento es correcto.

## 2. ¿Por qué usamos una base de datos de test separada en lugar de mockear el módulo db?

Usamos una DB de test real porque queremos probar el comportamiento completo del sistema, incluyendo las queries SQL, las restricciones de la base de datos (como el UNIQUE de favoritos) y las relaciones entre tablas. Si mockeáramos el módulo db, estaríamos probando solo la lógica JavaScript, no la integración real con PostgreSQL.

## 3. ¿Qué es el error PostgreSQL 23505 y por qué lo capturamos específicamente?

El código 23505 es el error de violación de restricción UNIQUE en PostgreSQL. Se lanza cuando intentas insertar una fila que ya existe según una restricción de unicidad — en nuestro caso, la combinación (usuario_id, pelicula_id) en la tabla favoritos.

Lo capturamos específicamente porque es un error esperado y controlado: no es un fallo del sistema sino una situación de negocio válida (el usuario intenta añadir una película que ya tiene en favoritos). Al capturarlo, podemos devolver un 409 Conflict con un mensaje claro, en lugar de dejar que el error se propague como un 500 genérico que confundiría al cliente de la API.