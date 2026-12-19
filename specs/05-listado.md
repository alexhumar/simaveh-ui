# 05 - Listado

Pantalla `/:slug`, común a las 33 entidades.

## Encabezado

- Título: el nombre en plural ("Marcas").
- Botón **"Nuevo …" / "Nueva …"** con ícono "+" (según el género de la entidad, ej. "Nueva marca") si la cuenta puede crear ([04](04-permisos-en-la-ui.md)).

## Columnas

- Por defecto:
  - El **Id** primero.
  - Después, todas las propiedades simples.
  - Al final, las relaciones simples (ej. "Marca" en Grupos de modelo), con el texto que representa a la entidad relacionada ([09](09-presentacion-por-entidad.md#representación-de-una-entidad)).
- Una entidad puede definir sus columnas en la configuración. Hoy ninguna lo hace.
- Las colecciones no se muestran en el listado; se ven en el detalle.
- Formato de los valores:
  - Booleanos: "Sí" / "No".
  - Fechas: `dd/mm/aa hh:mm` (formato argentino).
  - Números: separador de miles `.` y decimal `,`, con hasta 4 decimales. Los que no son cantidades (`Id`, `AnioFabricacion` y `NumeroCalle`) van sin separador: "2020".
  - Enums: el valor con las palabras separadas ("NoPosee" → "No posee", "CamionLigero" → "Camion ligero").
  - Vacíos: "—".
- Las relaciones simples de las columnas se traen en el mismo pedido (`$expand`).

## Búsqueda

- Un cuadro "Buscar..." (con ícono de lupa) filtra mientras se escribe (se aplica 300 ms después de la última tecla).
- Busca el texto, **sin distinguir mayúsculas**, en los campos de texto de la entidad (o en los que defina la configuración). Una fila aparece si **alguno** de esos campos contiene el texto.
- Si el texto es un **número entero** y la clave de la entidad es numérica, además busca por `Id` igual a ese número. Así, las entidades sin campos de texto (por ejemplo, Presiones de neumático) se pueden buscar por Id: el cuadro dice "Buscar por Id...", y un texto no numérico no da resultados.
- No se busca por los campos numéricos, de fecha ni de relaciones (ej. un servicio no se busca por la patente de su vehículo).
- Las comillas simples del texto se escapan: buscar `O'Higgins` funciona.
- Sin resultados: "No hay resultados para la búsqueda.". Lista vacía sin búsqueda: "Todavía no hay registros." y, si la cuenta puede crear, el botón "Nuevo …" / "Nueva …" debajo.

## Orden

- Cada columna de propiedad simple ordena con un click: el primer click ascendente (flecha hacia arriba), el siguiente descendente (flecha hacia abajo). Las columnas que se pueden ordenar y no están ordenadas muestran un indicador tenue. Las columnas de relaciones no ordenan.
- Los lectores de pantalla anuncian el orden de cada columna (`aria-sort`).
- Orden inicial: el que defina la configuración de la entidad; si no, el primer campo con el que se representa a la entidad (ej. Nombre); si no, el Id. Ver [09](09-presentacion-por-entidad.md).

## Paginación

- Filas por página: 10 o **25** (por defecto). No se ofrecen más porque la API devuelve a lo sumo 25 elementos por respuesta (ver [decisiones](decisiones.md)).
- Abajo, el paginador de Material: el selector "Filas por página", el rango y el total de registros ("1 – 25 de 312"; "0 de 0" si no hay) y los botones de primera, anterior, siguiente y última página. No hay números de página.
- Mientras se carga otra página, la tabla anterior queda visible y atenuada (no parpadea).

## Estado en la URL

La búsqueda, la página, las filas y el orden viven en la URL: `?q=peu&pagina=2&tam=10&orden=-Nombre` (`-` = descendente). Por eso:

- Al volver del detalle (con "Volver" o con "atrás" del navegador), el listado está como se dejó.
- Atrás y adelante del navegador recorren los cambios de página y de orden.
- Un listado filtrado se puede compartir o guardar como marcador.
- Escribir en la búsqueda **no** agrega una entrada al historial por cada tecla.
- Cambiar la búsqueda, las filas o el orden **vuelve a la página 1**.
- Los valores por defecto no se escriben en la URL. Valores inválidos editados a mano (un orden por un campo inexistente, un tamaño no ofrecido) se reemplazan por los valores por defecto.
- Una página que ya no existe (una URL vieja, o después de borrar el último registro de la última página) pasa a la última, sin agregar una entrada al historial.

## Navegación al detalle

- La primera columna es un **link** al detalle: se puede usar con teclado y abrir en otra pestaña.
- Hacer click en cualquier parte de la fila también abre el detalle.
