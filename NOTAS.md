1. ¿Qué ventaja tiene escribir los tests antes que el código?

PAra tener claro qué tiene que hacer la función antes de programarla.

2. ¿Por qué se usa una base de datos de test separada en lugar de mockear db?

Porque aquí no solo queremos probar una función aislada, sino que la API funcione con PostgreSQL.

Mockear db sería fingir las respuestas de la base de datos. Eso puede servir en algunos casos, pero aquí interesa comprobar que las rutas, los controladores y las consultas SQL funcionan juntos.

3. ¿Qué es el error PostgreSQL 23505 y por qué capturarlo?

El error 23505 aparece cuando se intenta repetir un dato que debería ser único.

Por ejemplo si se intenta añadir dos veces la misma película a favoritos. 

Ese error devuelve una respuesta más clara, como un 409 Conflict, en vez de un error 500 genérico.

Así la API responde algo entendible