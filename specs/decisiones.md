# Decisiones

Decisiones de diseño de la interfaz, con su motivo. Las más nuevas van arriba. Cada decisión nueva se agrega acá **con su fecha**, en el mismo cambio que la implementa. Las decisiones de dominio, permisos y API están en `simaveh/specs/decisiones.md`.

## 2026-12-20 — Buenas prácticas de Vue (UI 0.10.0)

Revisión pedida por el usuario sobre adecuación a los estándares de Vue. No cambia el comportamiento.

- **Componentes con nombres de dos palabras** (regla esencial de la guía de estilo de Vue): `Boton` pasa a `BotonTexto`, `Campo` a `CampoMarco`, `Dialogo` a `DialogoModal`, `Encabezado` a `EncabezadoPagina`, `Paginador` a `PaginadorLista`, `Patente` a `PlacaPatente`, etc. Las clases CSS no cambian.
- **`defineModel`** en los controles de formulario, en lugar de `modelValue` + `update:modelValue` a mano.
- **Sin efectos al importar módulos**: las escuchas de `window` (puntero de los formularios, modo claro/oscuro entre pestañas) se inician desde `main.ts`.
- **Tests de los componentes base** con `@vue/test-utils`. Los de pantallas quedan [pendientes](pendientes.md).
- **`checkUnknownProps` / `checkUnknownEvents` de `vue-tsc` apagados**: marcan como error los atributos y eventos que Vue pasa al elemento raíz (`@click` en un botón, `autocomplete` en un campo, eventos nativos en Reka UI). oxlint suma reglas de Vue para el `<script>`.

## 2026-12-19 — Prueba conceptual en Vue (UI 0.10.0)

Pedido del usuario: experimentar con Vue y ver cómo queda, con el proyecto entero convertido y un diseño pensado de cero, sin partir de Material. Probablemente no se integre. No cambian las pantallas, los textos, las rutas, los permisos ni los flujos.

- **Estética: señalética vial a fondo** (elegida por el usuario). El menú es un cartel de ruta, los totales un cartel de distancias y los próximos mantenimientos van sobre una ruta. Se conservan Barlow, el azul petróleo, la patente como placa, el modo claro / oscuro y los íconos de Tabler.
- **Reka UI + CSS propio** (elegido por el usuario). Reka UI resuelve el foco, el teclado y la accesibilidad de diálogos, menús y listas, sin imponer un aspecto.
- **En la ruta, el lado sale del estado que calcula la API** y la distancia es solo orientativa, porque junta kilómetros y días. Por eso la tabla completa queda debajo.
- **Los errores siguen apareciendo al salir del campo**, pero si se sale tocando un botón esperan a que termine el click: el mensaje corría el botón y el click se perdía.
- **Vue 3 con Vite, vue-router y TanStack Query para Vue**; `fetch` en lugar de `HttpClient`. Los formularios usan los mismos schemas zod con un composable propio y chico. Sin Pinia: el único estado compartido grande es la sesión.
- **Un archivo `.vue` por componente**, con lógica, plantilla y estilos juntos: es la convención de Vue. Reemplaza, en esta rama, a la carpeta por componente de Angular.
- **TypeScript sigue en 6.0**: `vue-tsc` usa la API de JavaScript del compilador.
- **La suite `simaveh-e2e` se adapta en una rama local** (elegido por el usuario): cambian los page objects, no lo que verifican los tests.

## 2026-12-19 — Rediseño con Material nativo (UI 0.9.0)

Planteo del usuario: la migración a Angular había conservado el diseño pensado para React y Mantine, y para imitarlo hacían falta controles propios. Esos controles eran la parte más frágil (de ahí salieron los defectos D-005 y D-006 de `simaveh-e2e`). Se rediseñó a partir de lo que Material ya resuelve, para tener menos lógica propia.

- **Alcance: Material nativo** (elegido por el usuario). Cambian los controles y el aspecto; no cambian las pantallas, las rutas, los permisos ni los flujos. Se conservan Barlow, el azul petróleo, la patente como placa, el modo claro / oscuro y los íconos de Tabler.
- **Los errores aparecen al salir del campo** (elegido por el usuario), que es el comportamiento de Material. Reemplaza la decisión del 2026-12-10 de mostrarlos recién al intentar guardar.
- **La fecha y la hora usan el campo del navegador** (elegido por el usuario), en lugar de un calendario y una lista de horas. El formato que se ve depende del idioma del navegador. Se quitó el adaptador de fechas de Material.
- **El paginador es el de Material** (elegido por el usuario), con el rango y el total, sin números de página. Reemplaza a `app-paginacion`.
- **Los números siguen con formato argentino**, con una directiva propia, en lugar del campo numérico del navegador: ahí `1.234` podría guardarse como 1,234 en un importe, sin aviso. Un valor fuera de rango ya no se corrige solo: se muestra el error.
- **El Id, el año de fabricación y el número de calle se muestran sin separador de miles** ("2020", no "2.020"), pedido del usuario. Los campos numéricos que no son cantidades se listan en `CAMPOS_SIN_MILES` (`src/entities/config.ts`).
- **Una relación ya asignada es obligatoria en la edición**. La API no permite vaciarla; antes, borrarla no tenía efecto y no se avisaba.
- **Se conservan `app-alert`, `app-badge` y las tablas estáticas propias**: Material no trae alertas, y sus chips son para elementos interactivos.

## 2026-12-19 — Versión mínima de la API (UI 0.8.0)

- **La UI 0.8.0 requiere la API 0.12.1** (confirmado por el usuario; antes, 0.12.0). Con la 0.12.0 la interfaz ofrece dos acciones que la API rechaza con 501: agregar una categoría desde el detalle de una marca y asignar el vehículo de un servicio de reparador. Además, borrar un registro en uso responde 500, sin explicar el motivo; la 0.12.1 responde 409 con el mensaje.

## 2026-12-10 — Correcciones de la revisión e2e (UI 0.8.0)

- **Filas por página: 10 y 25** (elegido por el usuario, entre subir el límite de la API o limitar el listado). La API devuelve a lo sumo 25 elementos por respuesta: con 50 o 100 filas el listado mostraba 25 y la página siguiente salteaba registros. Un `tam` de 50 o 100 en una URL vieja pasa al valor por defecto.

## 2026-12-10 — Migración a Angular (UI 0.8.0)

Pedido del usuario: React no lo convencía y conoce Angular. Es solo un cambio de framework: no cambian la funcionalidad, los textos, las rutas, los permisos ni los flujos.

- **Angular 22** (standalone, signals, sin zone.js), con **Angular CLI** como build (elegido por el usuario). Es la última versión estable y la que recomienda el equipo de Angular.
- **TypeScript 6.0** en lugar de 7.0: el compilador de Angular 22 todavía no acepta TypeScript 7.
- **Angular Material** en lugar de Mantine (elegido por el usuario, aceptando que el aspecto no queda idéntico). Se lo acerca a la estética anterior con un tema propio: paleta generada del azul petróleo, Barlow y bordes rectos. Material no trae alertas, insignias ni una paginación con números de página: se hicieron componentes chicos propios (`app-alert`, `app-badge`, `app-paginacion`).
- **TanStack Query para Angular + `HttpClient`** (elegido por el usuario), en lugar de TanStack Query para React y axios. Se conservan las query keys, la invalidación y el cliente generado por orval (`angular-query`). Un error de conexión (sin respuesta de la API) ahora dice "No se pudo conectar con la API.".
- **Signal Forms + zod** (elegido por el usuario), en lugar de react-hook-form. Se reutilizan los mismos schemas zod y, como antes, los errores se muestran recién al intentar guardar.
- **date-fns** en lugar de dayjs: Angular Material trae un adaptador de fechas para date-fns y no para dayjs. La fecha y la hora del formulario se eligen en dos campos (calendario y lista de horas), porque Material no tiene un selector combinado.
- **Notificaciones con el snackbar de Material**: muestra una a la vez; Mantine las apilaba.
- **Sin chunks manuales de dependencias**: Angular CLI no los configura así. Las pantallas y el cambio de contraseña se siguen cargando en diferido, y el build controla el tamaño del bundle inicial con budgets.
- **Se quitó el skill `vercel-react-best-practices`**, que ya no aplica.
- **Cada componente con su plantilla (`.html`) y sus estilos (`.css`) en archivos aparte**, uno por archivo (pedido del usuario): es la convención de Angular y separa el marcado de la lógica.
- **Organización por responsabilidad y una carpeta por componente, sin `NgModule`** (pedido del usuario, que eligió la carpeta por componente). En Angular 22 los `NgModule` son legado: todo es standalone y la guía de estilo organiza por feature. Quedan `core` (servicios de toda la app), `layout` (cáscara), `shared` (UI y controles reutilizables) y `features`; el CRUD genérico tiene sus propias rutas, cargadas en diferido.
- **La entidad y la clave se validan en la ruta**, no en cada pantalla. Un slug o una clave inválidos muestran "Página no encontrada" sin consultar la API (antes, `/marcas/abc` pedía `Marcas(NaN)` y mostraba un error de la API, y un slug inválido hacía un pedido de más).
- **El modo claro / oscuro conserva la clave de `localStorage`** de la versión anterior, para no perder la elección del usuario.

## 2026-12-07 — Revisión de calidad y estética propia (UI 0.7.0)

Revisión con los skills `vercel-react-best-practices` y `frontend-design`. No cambian la funcionalidad, los permisos, las rutas ni los flujos.

- **Estética "señalética vial"** (elegida por el usuario): tipografía Barlow, color principal azul petróleo y un logo propio, que reemplaza al favicon de Vite. Todo con el tema de Mantine, sin hojas de estilo propias.
- **La patente como placa Mercosur** (elegida por el usuario). Es el único elemento "de marca", para que el resto quede sobrio. Se activa por entidad desde `config.ts` (`tituloComo`).
- **Íconos de Tabler** (`@tabler/icons-react`, elegidos por el usuario; es el set que recomienda Mantine). Se importan de a uno (`@tabler/icons-react/icons/IconX`), no desde el índice del paquete, y van en un chunk propio.
- **Migas de pan** en el detalle y el formulario. Reemplazan el singular que iba arriba del título del detalle. El botón "Volver" se mantiene.
- **Vitest para la lógica pura** (elegido por el usuario): textos, búsqueda, claves, errores de la API, serialización OData, estado del listado y patentes. Los tests de componentes quedan [pendientes](pendientes.md).
- **Los `PUT $ref` del guardado siguen en serie**. En paralelo serían más rápidos, pero las escrituras todavía no se probaron contra la API real. En serie se conservan el orden y el reporte de lo que falló.
- **Las personas vinculadas de Cuentas se piden por tanda** (`Id eq 1 or Id eq 2 …`, de a 25, el límite de la API por respuesta), en lugar de un pedido por cuenta.
- **El modelo generado se importa por archivo**, no desde `model/index.ts`. El índice arrastra los ~260 módulos del modelo al dev server.

## 2026-12-07 — Próximos mantenimientos en el inicio (UI 0.6.0)

- **Los avisos van en el panel de inicio** (pedido del usuario), en una tarjeta propia arriba de los totales. Las reglas del cálculo son de dominio y están en `simaveh/specs/decisiones.md`.
- **Solo vencidos y próximos**: la API también devuelve los que están al día, pero en el inicio serían ruido. Quedan disponibles para una vista por vehículo más adelante.
- **El front no calcula nada**: muestra lo que devuelve la API, en su orden. Así la regla vive en un solo lugar.
- **Datos derivados al día**: la API sube el kilometraje del automóvil al guardar un servicio reparador (decisión de dominio en `simaveh/specs/decisiones.md`). Por eso, guardar un servicio también vuelve a leer los automóviles, aunque no se haya cambiado la relación. Además, cualquier escritura del CRUD genérico vuelve a calcular los próximos mantenimientos. Se resuelve en un solo lugar (`invalidarEscritura` en `features/entities/hooks.ts`), con un mapa de los sets que la API modifica como efecto de otros.
- **Sin paginación**: la lista tiene alto máximo con desplazamiento. Para un Usuario son pocos elementos; para el Administrador puede ser larga, y queda [pendiente](pendientes.md) si hace falta filtrar.

## 2026-12-04 — Etapa 2 de roles (UI 0.5.0)

- **Alta desde el padre en el formulario genérico**. Si la cuenta no puede crear suelto pero sí a través de un padre, la relación con el padre se vuelve obligatoria y el alta va por el padre. No se hicieron pantallas especiales para el Usuario.
- **El dueño del automóvil no se elige** para el rol Usuario: lo asigna la API. Las relaciones a personas se limitan a `Usuarios`.
- **Persona obligatoria al crear una cuenta de rol Usuario**, existente o nueva en el mismo paso (decisión del usuario: "vincular al crear").
- **Aviso para las cuentas sin persona vinculada**, en lugar de bloquearles el acceso.
- **El front no filtra por dueño**: confía en la API, que ya devuelve todo filtrado.

## 2026-12-02 — Etapa 1 de roles y revisión (UI 0.4.x)

- **Permisos derivados del contrato** (`x-simaveh-roles`), sin roles hardcodeados por entidad. La API es la única fuente de los permisos.
- **Menú distinto por rol**: el Administrador ve todo agrupado; el Usuario ve "Mis datos" y "Mi perfil", y consulta los catálogos desde las relaciones.
- **Token en `localStorage`**, para que la sesión sobreviva a recargar, con validación contra la API (`/auth/me`) al abrir.
- **Sesión sincronizada entre pestañas**: cerrar en una cierra en todas.
- **Caché vaciada al cambiar de cuenta**, para no mezclar datos de cuentas distintas.
- **Estado del listado en la URL** (búsqueda, página, filas, orden): se conserva al volver del detalle y funciona con atrás / adelante.
- **Encabezado fijo en los archivos generados**, sin la versión de la API. Antes, cada cambio de versión modificaba todos los archivos generados (pedido del usuario: reducir ese ruido).
- **Fin de línea LF** en todo el repositorio (`.gitattributes`), para evitar archivos "modificados" sin cambios.
- **Dependencias separadas en chunks** y pantallas cargadas en diferido: el bundle inicial no carga los formularios.

## 2026-11-27 — Proyecto inicial (UI 0.1.0 – 0.3.0)

- **React + TypeScript** (opción recomendada, elegida por el usuario), con Vite, Mantine (componentes), TanStack Query (datos del servidor), React Router, react-hook-form + zod (formularios).
- **Contrato OpenAPI versionado en el repositorio** (decisión del usuario), descargado de la API con `api:sync`.
- **Cliente generado automáticamente** con orval (decisión del usuario), antes de cada `dev` y `build`.
- **Pantallas genéricas armadas desde la metadata del contrato**, en lugar de una pantalla por entidad. Con 33 entidades, es la única forma razonable de cubrirlas todas y de seguir los cambios de la API.
- **Una entrada de menú por entidad**, agrupadas por área (pedido del usuario: "como mínimo, una entrada por entidad").
- **Modo claro / oscuro** que sigue al sistema hasta que el usuario elige (pedido del usuario).
- **Relaciones con `$ref` después del alta**: la API no acepta relaciones en el cuerpo. Si falla un `$ref` tras un alta, se pasa a la edición del registro creado, para no duplicarlo.
- **Interfaz en español**, con los nombres de entidades y propiedades de la API.
- **SemVer** desde la 0.1.0 (pedido del usuario).
