# Reflexión sobre el Lab de TDD con Jest y Supertest

## 1. ¿Qué ventaja tiene escribir los tests ANTES de la implementación?

Escribir los tests antes de la implementación (TDD) tiene varias ventajas clave:

- **Claridad de requisitos**: Al escribir el test primero, te obligas a definir exactamente qué comportamiento esperas antes de escribir código. Esto ayuda a evitar ambigüedades en la especificación.
- **Diseño más limpio**: Los tests te guían hacia un diseño más modular y desacoplado, ya que el código debe ser testeable.
- **Seguridad durante refactorizaciones**: Con una suite de tests completa, puedes refactorizar con confianza sabiendo que si algo se rompe, los tests te lo avisarán.
- **Documentación viva**: Los tests actúan como documentación del comportamiento esperado del sistema.

**Situación donde haberlos escrito después habría escondido un bug:**

Imagina que implementamos el endpoint `POST /api/favoritos/:peliculaId` y olvidamos verificar si el usuario ya tiene esa película en favoritos. Si escribimos el test después, es probable que probemos el caso "feliz" (añadir favorito correctamente) pero nos olvidemos de probar el caso de duplicado. El bug de permitir duplicados pasaría desapercibido hasta que un usuario lo encuentre en producción. Con TDD, escribiríamos el test del caso de duplicado antes de implementar, lo que nos obligaría a manejar ese escenario desde el principio.

## 2. ¿Por qué usamos una base de datos de test separada en lugar de mockear el módulo `db`? ¿Cuándo sí tendría sentido mockear?

**Por qué usamos una base de datos de test separada:**

- **Tests de integración más realistas**: Al usar una base de datos real, estamos probando la integración real con PostgreSQL, incluyendo constraints, tipos de datos, y comportamiento de transacciones.
- **Detectar errores de SQL**: Los mocks no detectan errores de sintaxis SQL, nombres de columnas incorrectos, o problemas de tipos de datos que solo se manifiestan al ejecutar queries reales.
- **Probar el comportamiento de la base de datos**: Podemos probar constraints UNIQUE, CASCADE deletes, y otras características de PostgreSQL que son difíciles de mockear correctamente.
- **Mayor confianza**: Si los tests pasan con una base de datos real, hay más confianza de que funcionará en producción.

**Cuándo tendría sentido mockear:**

- **Tests unitarios de lógica de negocio pura**: Si estamos probando lógica que no depende de la base de datos (por ejemplo, validaciones de formato de email, cálculos matemáticos), mockear es apropiado.
- **Cuando la base de datos es externa o lenta**: Si la base de datos es un servicio externo (como una API de terceros) o es muy lenta, mockear puede hacer los tests más rápidos y fiables.
- **Cuando queremos aislar completamente un componente**: Para tests unitarios puros donde queremos probar solo una función sin dependencias externas.
- **En CI/CD con recursos limitados**: Si el entorno de CI no tiene acceso a una base de datos o es costoso mantener una, los mocks pueden ser necesarios.

## 3. ¿Qué es el error de PostgreSQL con código `23505` y por qué lo capturamos específicamente?

El error con código `23505` en PostgreSQL es el error de **violación de constraint UNIQUE**. Ocurre cuando intentas insertar un valor que viola una constraint UNIQUE en una tabla.

En nuestro caso, la tabla `favoritos` tiene una constraint UNIQUE en la combinación `(usuario_id, pelicula_id)`:

```sql
UNIQUE(usuario_id, pelicula_id)
```

Esto significa que un usuario no puede tener la misma película en favoritos más de una vez.

**Por qué lo capturamos específicamente:**

- **UX mejorada**: En lugar de devolver un error genérico de base de datos, devolvemos un mensaje claro y amigable: "Esta película ya está en tus favoritos".
- **Código de estado HTTP apropiado**: Convertimos el error de base de datos en un código HTTP 409 (Conflict), que es semánticamente correcto para este caso.
- **Manejo controlado**: Al capturar este error específicamente, podemos manejarlo de forma diferente a otros errores de base de datos (como errores de conexión o sintaxis).
- **Consistencia**: Esto nos permite mantener una API consistente donde los errores de negocio se devuelven con mensajes claros y códigos HTTP apropiados.

Sin esta captura específica, el usuario recibiría un error técnico de PostgreSQL que no sería muy útil desde el punto de vista de la experiencia del usuario.
