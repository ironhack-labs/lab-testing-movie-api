1. ¿Qué ventaja tiene escribir los tests ANTES de la implementación? Describe una situación donde haberlos escrito después habría escondido un bug.

Crear los test antes de la implementación obliga a definir el comportamiento de la API antes de empezar a programarla, con lo que se evita perder tiempo y recursos en código que finalmente no sería necesario.

Un ejemplo de un posible bug sería problemas en la verificación de tokens (sin Bearer o mal formados).

2. ¿Por qué usamos una base de datos de test separada en lugar de mockear el módulo db? ¿Cuándo sí tendría sentido mockear?

Al usar una base de datos de test separada podemos hacer tests de integración de PostgreSQL (consultas, respuestas, controaldores, autenticación, etc.). Además, como no es la base de datos original, no perdemos información durante las pruebas.

Mockear tendría sentido en tests unitarios y simulaciones de respuestas sin uar PostgreSQL, o en situaciones donde la conexión con la base de datos consumiese demasiado tiempo, recursos o incluso dinero.

3. ¿Qué es el error de PostgreSQL con código 23505 y por qué lo capturamos específicamente?

El código 23505 aparece cuando se intenta insertar un valor duplicado en una columna con restricción UNIQUE. Lo capturamos para crear una respuesta clara para el usuario.