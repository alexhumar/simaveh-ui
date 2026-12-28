# Decisiones

Decisiones de diseño de la interfaz, con su motivo. Las más nuevas van arriba. Cada decisión nueva se agrega acá **con su fecha**, en el mismo cambio que la implementa. Las decisiones de dominio, permisos y API están en `simaveh/specs/decisiones.md`.

## 2026-12-27 — La sesión se renueva sola (UI 0.15.0)

La API 0.21.0 acorta el token de acceso a 30 minutos y agrega un token de refresco rotativo de 7 días (decisión del usuario, ver `simaveh/specs/decisiones.md`).

- **Se renueva sin interrumpir**: antes del pedido si el token ya venció, y ante un 401 una vez, repitiendo el pedido. Se descartó renovar con un temporizador: una pestaña suspendida no lo ejecuta, y al volver el primer pedido igual tendría que renovar.
- **Una sola renovación a la vez, también entre pestañas** (Web Locks): el token de refresco se canjea una sola vez, y canjearlo dos veces corta la sesión. La pestaña que llega después usa la sesión que guardó la otra. Si el navegador no tiene Web Locks, queda el margen de 30 segundos de la API: la segunda pestaña recibe 401 sin cortar la sesión y toma la sesión nueva de `localStorage` en el próximo pedido.
- **Una renovación de otra pestaña no recarga nada**: la sesión guardada lleva la cuenta, así que solo un inicio de sesión con otra cuenta vacía la caché.
- **Un corte de red no cierra la sesión**: solo un rechazo de la API (401) la termina.
- **Cerrar sesión revoca el token de refresco** en la API, sin esperar la respuesta.
- **La API mínima pasa a ser la 0.21.0**. Las sesiones guardadas por la UI anterior (sin token de refresco) no valen: hay que iniciar sesión una vez.

## 2026-12-27 — Guardado en un solo pedido (UI 0.14.0)

La API 0.20.0 acepta las relaciones simples en el cuerpo del alta y la edición, como enlaces (`Nav@odata.bind`), y guarda todo junto (decisión del usuario, "enlaces en el cuerpo", ver `simaveh/specs/decisiones.md`). Resuelve el pendiente "Altas con relaciones en varios pedidos".

- **El formulario guarda en un pedido**: el `POST`, el `PATCH` o el alta desde el padre llevan las relaciones que cambiaron. Si algo falla, no queda nada a medio guardar, así que desaparecen el aviso "Relaciones sin asignar" y el paso a la edición del registro recién creado.
- **Las colecciones siguen desde el detalle**, con `$ref`: la API no las acepta en el cuerpo, y agregar o quitar elementos es otra operación.
- **La API mínima pasa a ser la 0.20.0**: una API anterior rechaza los enlaces del cuerpo.

## 2026-12-27 — Catálogos de solo lectura desde el contrato (UI 0.13.1)

La API 0.19.0 deja `EquipamientosAirbags` y `UbicacionesPieza` en solo lectura para todos los roles (decisión del usuario, ver `simaveh/specs/decisiones.md`), y lo publica con `x-simaveh-roles: []` en sus escrituras.

- **Una lista de roles vacía es válida**: el generador la tomaba como un error del contrato. Ahora solo falla si falta la extensión, y la lista vacía deja la entidad sin acciones de escritura para todos, como cualquier otro permiso que viene del contrato. Se descartó ocultar esas acciones por nombre de entidad en el front: sería un permiso escrito a mano.
- Las demás reglas de la API 0.19.0 (monedas distintas en un tipo de cambio, periodicidad por defecto sin modelo, periodicidades que no se repiten, validación al asignar una relación) no se publican en el contrato, porque dependen de relaciones: sus mensajes se ven al guardar, en el aviso del formulario (desde la 0.14.0, en el mismo pedido del alta).

## 2026-12-26 — Formatos y mayúsculas desde el contrato (UI 0.13.0)

La API 0.18.0 recorta los textos, valida formatos (patente, código postal, código de moneda, teléfono y DNI), guarda algunos códigos en mayúsculas, rechaza los datos repetidos y pasa el teléfono a texto (decisiones del usuario, ver `simaveh/specs/decisiones.md`).

- **El formulario valida el formato que publica el contrato** (`pattern`), con el mismo mensaje que daría la API (`x-simaveh-mensaje-patron`). No hay expresiones escritas a mano en el front.
- **Las mayúsculas también vienen del contrato** (`x-simaveh-mayusculas`): el front valida el formato sobre el valor en mayúsculas, como la API. Sin eso, "ab123cd" se rechazaría en el front aunque la API lo acepta. Se descartó convertir a mayúsculas en el front por nombre de campo: sería una regla escrita a mano.
- **El DNI y los repetidos los controla solo la API**: el formato del DNI depende del tipo de documento (una regla condicional, que el contrato no publica), y los repetidos dependen de los datos. Sus mensajes se ven al guardar.
- **La API mínima pasa a ser la 0.18.0**: el teléfono se envía como texto.

## 2026-12-20 — Filas por página desde el contrato (UI 0.12.0)

La API mantiene su límite de 25 elementos por respuesta y lo publica en el contrato (`x-simaveh-tamanio-pagina`, API 0.15.0; ver `simaveh/specs/decisiones.md`). Decisión del usuario.

- **El front toma el límite del contrato** (`TAMANIO_PAGINA_API`, generado). Ya no lo tiene escrito a mano en el listado ni en las tandas de Cuentas.
- **Las filas por página siguen siendo 10 y 25**: son las opciones habituales (10, 25, 50, 100) que entran en una respuesta. Si la API sube el límite, el listado ofrece más opciones al regenerar el cliente.
- El selector de relaciones (20 opciones) y las colecciones del detalle (10 por página) tampoco piden más que el límite.
- La API mínima sigue siendo la 0.12.1: el límite de 25 ya regía, el contrato solo lo publica.

## 2026-12-20 — Validaciones del dominio desde el contrato (UI 0.11.0)

Figuraba como pendiente: los textos obligatorios, los mínimos (`> 0`, `> 1890`), las fechas coherentes de un servicio y los plazos de la periodicidad se validaban recién en la API, al guardar.

- **Las reglas salen del contrato, derivadas de los validadores de la API** (decisión del usuario; ver `simaveh/specs/decisiones.md`, API 0.14.0). El front no tiene reglas escritas a mano por entidad: el generador de metadata las lee del contrato, igual que los tipos y los permisos.
- **Las dos reglas entre campos también vienen del contrato** (decisión del usuario), como extensiones de la API (`x-simaveh-comparaciones`, `x-simaveh-al-menos-uno`). El formulario las aplica fuera del schema zod, para que se vean aunque otros campos tengan errores.
- **Los mensajes son del front**, con las etiquetas de los campos (ej. "No puede ser anterior a «Fecha inicio»."). Los de la API usan los nombres de las propiedades y no llevan tildes.
- **La API mínima sigue siendo la 0.12.1**: el contrato 0.14.0 solo publica reglas que la API ya validaba, así que con una API anterior el comportamiento es el mismo.

## 2026-12-20 — Búsqueda por relaciones, números y fechas (UI 0.10.0)

Figuraba como pendiente: el listado no buscaba por campos de entidades relacionadas (ej. servicios por patente) ni por números o fechas.

- **Por relaciones, en el texto de cada columna** (elegido por el usuario), en lugar de configurar entidad por entidad en qué relaciones buscar. Se usan los mismos campos con que se muestra la entidad relacionada, así lo que se ve en la columna es lo que se puede buscar, y una entidad nueva queda cubierta sin configurarla.
- **Números enteros y fechas** (elegido por el usuario). Un entero busca igualdad también en los decimales, porque varios campos que se cargan como enteros son decimales en el contrato (`Kilometraje`). Los números con decimales no se buscan: habría que acertar el valor exacto. Una fecha busca el día completo en la hora local, la misma con que se guardan.
- **Solo en el listado** (elegido por el usuario). Los selectores del formulario muestran solo el texto de cada opción: si encontraran por una relación, aparecerían opciones que no contienen lo escrito.
- **No hizo falta cambiar la API**: ya acepta en `$filter` rutas por navegación y casts a los tipos concretos (`Vehiculo/SiMaVeh.Domain.Models.Automovil/Patente`), necesarios porque la patente no está en el tipo abstracto `Vehiculo`. La suite `simaveh-e2e` lo verifica contra PostgreSQL.

## 2026-12-20 — Las relaciones simples no se vacían

- **Una relación simple asignada solo se reemplaza, por diseño** (decisión del usuario, de dominio: ver `simaveh/specs/decisiones.md`). Ya no es un pendiente. El formulario conserva el comportamiento de la 0.9.0: en la edición, una relación asignada es obligatoria y no tiene botón para quitar la selección.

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
- **Los `PUT $ref` del guardado siguen en serie**. En paralelo serían más rápidos, pero las escrituras todavía no se probaron contra la API real. En serie se conservan el orden y el reporte de lo que falló. (Desde la 0.14.0 no hay `PUT $ref` en el guardado: las relaciones van en el mismo pedido.)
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
- **Relaciones con `$ref` después del alta**: la API no acepta relaciones en el cuerpo. Si falla un `$ref` tras un alta, se pasa a la edición del registro creado, para no duplicarlo. (Reemplazada en la 0.14.0: las relaciones simples van en el cuerpo.)
- **Interfaz en español**, con los nombres de entidades y propiedades de la API.
- **SemVer** desde la 0.1.0 (pedido del usuario).
