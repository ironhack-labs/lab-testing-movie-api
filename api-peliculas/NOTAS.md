# NOTAS — Lab TDD con Jest y Supertest

## Pregunta 1: ¿Qué ventaja tiene escribir los tests ANTES de la implementación?

Escribir los tests primero (ciclo Red → Green → Refactor) obliga a **pensar en el
comportamiento esperado antes de pensar en cómo implementarlo**. Esto tiene varias
ventajas concretas:

- **Diseño más limpio**: al escribir el test, ya defines la interfaz pública del
  código (qué recibe, qué devuelve, qué errores lanza). La implementación queda
  supeditada a esa interfaz, no al revés.
- **Cobertura real**: los tests cubren los casos que importan, no los casos que
  la implementación hace fácil de testear.
- **Confianza en los fallos**: si el test empieza en rojo y luego pasa a verde,
  sabes que realmente está probando algo. Un test escrito después de implementar
  puede estar en verde desde el principio sin haber probado nada útil.

**Situación donde escribirlos después habría escondido un bug:**

Imagina que implementas `POST /api/favoritos/:peliculaId` y, por error, no validas
que la película exista antes de insertar en favoritos. La inserción falla con un
error de FK de PostgreSQL, pero en lugar de devolver un 404 limpio, la API devuelve
un 500 genérico.

Si escribes el test después, ves que el endpoint "funciona" para el caso feliz y
quizás no piensas en escribir el test del 404. El bug queda oculto. Si hubieras
escrito primero `expect(res.status).toBe(404)` para una película inexistente, el
test te habría forzado a manejar ese caso explícitamente.

---

## Pregunta 2: ¿Por qué usamos una base de datos de test separada en lugar de mockear `db`?

Usamos una base de datos real de test (`peliculas_test`) porque queremos probar
**el comportamiento completo del sistema**, incluyendo las queries SQL, los
constraints de la base de datos y la lógica de negocio juntos. Si mockeáramos el
módulo `db`, estaríamos probando solo la lógica del controlador asumiendo que las
queries funcionan — y errores reales como un JOIN mal escrito o un constraint
violado pasarían desapercibidos.

Un ejemplo claro en este lab: el error **23505 de duplicado** (favorito repetido)
lo lanza PostgreSQL, no nuestro código. Si mockeamos la DB, nunca veríamos ese
error y no podríamos testear que devolvemos un 409 correcto.

**¿Cuándo sí tendría sentido mockear?**

- Cuando la base de datos es un servicio externo de pago o con límites de uso (APIs
  de terceros, servicios cloud).
- En **tests unitarios puros** de una función de transformación o validación que no
  necesita persistencia.
- Cuando quieres aislar un controlador específico para testear solo su lógica de
  ramificación, sin depender de que la infraestructura esté levantada.
- En pipelines de CI muy lentos donde levantar una base de datos real es inviable.

La regla general: tests de integración → base de datos real de test;
tests unitarios de lógica pura → mocks.

---

## Pregunta 3: ¿Qué es el error 23505 de PostgreSQL y por qué lo capturamos específicamente?

El código **23505** es el error estándar de PostgreSQL para violaciones de
**restricción UNIQUE** (`unique_violation`). Se dispara cuando intentas insertar
o actualizar un registro que duplicaría un valor que debe ser único en la tabla.

En nuestro caso, la tabla `favoritos` tiene esta restricción:

```sql
UNIQUE(usuario_id, pelicula_id)
```

Esto garantiza a nivel de base de datos que un usuario no puede tener la misma
película dos veces en favoritos. Si se intenta insertar un duplicado, PostgreSQL
lanza el error 23505 antes de que el registro llegue a escribirse.

Lo capturamos **específicamente** por dos razones:

1. **Semántica correcta**: un 23505 no es un error interno del servidor (500), sino
   un conflicto de negocio predecible. El cliente merece una respuesta 409 Conflict
   con un mensaje claro, no un 500 genérico que parece un fallo inesperado.

2. **No ahogar otros errores**: si capturáramos cualquier error de la inserción con
   el mismo `catch`, podríamos enmascarar fallos reales (pérdida de conexión,
   error de FK, etc.) devolviéndolos también como 409. Filtrar por `err.code ===
'23505'` garantiza que solo los duplicados reciben ese tratamiento, y el resto
   se propaga correctamente hacia el manejador de errores global.
