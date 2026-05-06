# Reflexión

## ¿Qué ventaja tiene escribir los tests ANTES de la implementación?

Escribir los tests antes ayuda a pensar primero en el comportamiento que debe tener la aplicación antes de programar la lógica. De esta forma, tienes más claro qué debería pasar en cada caso y puedes detectar errores o casos límite desde el principio.

Además, con TDD vas comprobando poco a poco que todo funciona sin romper otras partes del código.

Por ejemplo, en este lab, si hubiera escrito los tests después, probablemente no habría detectado correctamente el caso de añadir una película duplicada a favoritos. Gracias al test del error 409, quedó claro que había que controlar el caso de favoritos repetidos y capturar el error de PostgreSQL.


## ¿Por qué usamos una base de datos de test separada en lugar de mockear el módulo db? ¿Cuándo sí tendría sentido mockear?

Usamos una base de datos de test separada porque así probamos el comportamiento real de la aplicación con PostgreSQL, incluyendo tablas, relaciones, claves foráneas y restricciones UNIQUE. Esto hace que los tests sean más fiables y parecidos a producción.

Además, durante los tests se eliminan y crean datos constantemente, así que es importante no tocar la base de datos real de la aplicación.

Mockear la base de datos tendría sentido en unit tests donde solo queremos probar una función concreta sin depender de PostgreSQL, o cuando queremos simular errores específicos de forma más controlada.


## ¿Qué es el error de PostgreSQL con código 23505 y por qué lo capturamos específicamente?

El error 23505 en PostgreSQL indica una violación de una restricción UNIQUE. En este laboratorio ocurre cuando un usuario intenta guardar la misma película más de una vez en favoritos.

Lo capturamos específicamente para poder devolver un error más claro y controlado al cliente, en este caso un 409 Conflict, en lugar de mostrar un error interno genérico de la base de datos.