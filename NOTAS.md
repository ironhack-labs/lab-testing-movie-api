## ¿Qué ventaja tiene escribir los tests ANTES de la implementación?

Escribir los tests antes ayuda mucho a tener claro qué debe hacer el código desde el principio. Básicamente, primero piensas en el comportamiento esperado y luego implementas lo necesario para que funcione. Además, da bastante seguridad al hacer cambios o refactors, porque si rompes algo los tests lo detectan enseguida. También evita acabar con código sin probar. Por ejemplo, si haces un endpoint de favoritos y escribes los tests después, es fácil olvidarte de casos como intentar añadir la misma película dos veces. En cambio, con TDD normalmente ese caso ya lo piensas desde el inicio y evitas bugs bastante comunes.

## ¿Por qué usamos una base de datos de test separada en lugar de mockear el módulo db?

Porque así las pruebas son mucho más reales. No solo compruebas la lógica del código, sino también que las consultas SQL, las relaciones y las restricciones de la base de datos funcionan correctamente. Si mockearas la DB, podrías tener tests “verdes” aunque luego la query real falle en PostgreSQL. Aun así, mockear tiene sentido en algunos casos, sobre todo en tests unitarios rápidos donde solo quieres comprobar la lógica de una función sin depender de una base de datos real.

## ¿Qué es el error 23505 de PostgreSQL y por qué lo capturamos específicamente?

El error 23505 significa que se está violando una restricción UNIQUE, es decir, que estás intentando guardar un dato duplicado que no debería repetirse. En este caso pasa porque un usuario intenta añadir la misma película a favoritos más de una vez. Capturarlo específicamente permite devolver un error mucho más claro, como un 409 Conflict, en lugar de un típico error genérico del servidor. Así el usuario entiende realmente qué ha pasado.