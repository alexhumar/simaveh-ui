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
- Una fila aparece si **alguno** de estos campos coincide:
  - **Texto**, sin distinguir mayúsculas: los campos de texto de la entidad (o los que defina la configuración) contienen lo buscado.
  - **Relaciones**: el texto de la columna de cada relación simple contiene lo buscado. Es el texto con que se muestra la entidad relacionada ([09](09-presentacion-por-entidad.md#representación-de-una-entidad)): un servicio se encuentra por la patente de su vehículo, un grupo de modelo por el nombre de su marca, un mantenimiento por el código del repuesto o el nombre del kit.
  - **Números**: si lo buscado es un número entero, con o sin puntos de miles (`1500` o `1.500`), los campos numéricos, incluidos el `Id` y los decimales, iguales a ese número. También los números de las columnas de relaciones (ej. el número de calle de una dirección).
  - **Fechas**: si lo buscado es una fecha `dd/mm/aaaa` (también `d/m/aaaa`), los campos de fecha de ese día, de 00:00 a 24:00 en la hora local. También las fechas de las columnas de relaciones (ej. un mantenimiento por la fecha de inicio de su servicio). Una fecha inválida (`31/02/2026`) solo se busca como texto.
- No se busca por enums ni booleanos, ni por números con decimales (`15,5`).
- El cuadro dice "Buscar...". Una entidad sin texto donde buscar diría "Buscar por número o fecha..." (o "Buscar por Id..." si solo tiene la clave), pero hoy todas tienen texto propio o en alguna relación.
- Cada cuenta encuentra solo lo que ve: la búsqueda por relaciones respeta la propiedad (un Usuario no encuentra servicios por la patente de un vehículo ajeno).
- Los **selectores** del formulario ([07](07-formulario.md#relaciones-simples)) buscan solo en el texto propio y por `Id`: la opción muestra solo el texto de la entidad, y un resultado encontrado por una relación no mostraría lo buscado.
- Las comillas simples del texto se escapan: buscar `O'Higgins` funciona.
- Sin resultados: "No hay resultados para la búsqueda.". Lista vacía sin búsqueda: "Todavía no hay registros." y, si la cuenta puede crear, el botón "Nuevo …" / "Nueva …" debajo.

## Orden

- Cada columna de propiedad simple ordena con un click: el primer click ascendente (flecha hacia arriba), el siguiente descendente (flecha hacia abajo). Las columnas que se pueden ordenar y no están ordenadas muestran un indicador tenue. Las columnas de relaciones no ordenan.
- Los lectores de pantalla anuncian el orden de cada columna (`aria-sort`).
- Orden inicial: el que defina la configuración de la entidad; si no, el primer campo con el que se representa a la entidad (ej. Nombre); si no, el Id. Ver [09](09-presentacion-por-entidad.md).

## Paginación

- Filas por página: 10 o **25** (por defecto). No se ofrecen más porque la API devuelve a lo sumo 25 elementos por respuesta (ver [decisiones](decisiones.md)). Ese máximo sale del contrato (`x-simaveh-tamanio-pagina`): si la API lo cambia, el listado ofrece las opciones de 10, 25, 50 y 100 que entren, sin tocar el código. Un `tam` que no se ofrece, en una URL vieja o editada a mano, pasa al valor por defecto.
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
