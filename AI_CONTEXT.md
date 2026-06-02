# Contexto del Proyecto: API de Películas (PostgreSQL Avanzado + TDD)

Este documento sirve como contexto sobre el estado actual del proyecto, que se utilizará como base para el siguiente laboratorio o iteración.

## 1. Estado de la Base de Datos (`peliculas_db` y `peliculas_test`)
El proyecto utiliza PostgreSQL y actualmente cuenta con las siguientes características:
- **Tablas Principales**: `usuarios`, `directores`, `generos`, `peliculas`, `resenas`, `favoritos`.
- **Auditoría**: Existe una tabla `auditoria_peliculas` que registra los eventos `INSERT`, `UPDATE` y `DELETE` de la tabla `peliculas` de forma automática gracias a un **Trigger** (`AFTER INSERT OR UPDATE OR DELETE`).
- **Vistas**: Se creó la vista `v_peliculas_completas` que expone los datos de las películas unidos (LEFT JOIN) a sus directores, géneros y calcula estadísticas agregadas de las reseñas asociadas (número de reseñas y media).
- **Índices**: Se optimizaron las búsquedas con índices en `peliculas(anio)`, `peliculas(genero_id)`, `peliculas(genero_id, nota DESC)` y `resenas(pelicula_id)`.

## 2. Estructura de la API (Node.js + Express + pg)
El archivo de entrada es `index.js`, que registra las siguientes rutas:

### Autenticación (`/api/auth`)
Implementada en `src/controllers/authController.js`.
- `POST /registro`: Hashea contraseñas con `bcrypt` y genera usuarios.
- `POST /login`: Valida credenciales y devuelve un token `JWT`.
- `GET /perfil`: Devuelve la información del usuario logueado.

### Favoritos (`/api/favoritos`)
Implementada mediante metodología TDD en `src/controllers/favoritosController.js`.
- `GET /`: Devuelve las películas favoritas del usuario autenticado.
- `POST /:peliculaId`: Añade una película a favoritos.
- `DELETE /:peliculaId`: Elimina una película de favoritos.

### Estadísticas (`/api/estadisticas`)
Implementada en `src/controllers/peliculasController.js`.
- `GET /directores`: Agrupaciones (`GROUP BY`, `HAVING`) con `JOIN` para obtener conteo, medias, máximos y mínimos de notas por director.
- `GET /generos`: Utiliza **CTEs** y funciones de ventana (**Window Functions**) como `RANK() OVER (ORDER BY nota_media DESC)` para rankear géneros.

### Películas (`/api/peliculas`)
Expone rutas (CRUD) básicas de las películas de la base de datos (rutas de modificación protegidas con el middleware `verificarRol('admin')`).

## 3. Testing y Cobertura
- El proyecto cuenta con una robusta suite de pruebas automatizadas utilizando **Jest** y **Supertest**.
- Los tests se ejecutan sobre la base de datos independiente `peliculas_test` (`NODE_ENV=test`) usando `--runInBand` para evitar condiciones de carrera.
- Cobertura extensa para los módulos de Autenticación, Películas, Favoritos y middlewares de validación.

## 4. Trabajo Pendiente / Siguientes Pasos
El proyecto está preparado para explorar:
1. **Migraciones**: Creación de tabla `schema_migrations` y versionado de scripts.
2. **Full-Text Search**: Implementación de `tsvector`, `tsquery` y búsqueda por texto completo con índices GIN en la API.
3. **Funciones SQL**: Creación de funciones almacenadas (`peliculas_del_director`).