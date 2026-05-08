1. ¿Cuándo es contraproducente crear un índice? 
En tablas con muchas escrituras (INSERT, UPDATE, DELETE) y pocas lecturas Cada vez que se cambia un dato, PostgreSQL tiene que reescribir y ordenar el índice en el disco, ralentizando el rendimiento del servidor.


2. ¿Qué diferencia hay entre RANK() y DENSE_RANK()?
RANK(): Deja huecos en la numeración si hay un empate de elementos.
DENSE_RANK(): No deja huecos; la numeración siempre es consecutiva aunque haya empates.

En la base de datos hay dos instancias de DUNE en la posición 4. La siguiente película en la lista es Oppemheimer, cuya posición con RANK() es 6 (se salta la posición 5) y cuya posición con DENSE_RANK() es 5 (sigue el orden).


3. ¿Por qué el trigger usa AFTER INSERT OR UPDATE OR DELETE en lugar de BEFORE?

Porque las estadísticas o logs deben calcularse con datos reales y ya confirmados. Si se usa BEFORE y la operación falla en el último segundo (por un duplicado o un valor nulo), el trigger calculará datos falsos. En un DELETE se necesita que el registro ya no exista para calcular la nueva media correctamente.