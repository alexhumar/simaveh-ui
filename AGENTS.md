# AGENTS.md

Guia para agentes de IA (y personas) que trabajan en este repositorio. Complementa al [README](README.md): aca va lo que no se deduce leyendo el codigo.

## Proyecto

Front-End de **SiMaVeh**, API REST **OData** (ASP.NET) para administrar y registrar mantenimientos vehiculares.

Stack: Vue 3.5 (SFC con `<script setup lang="ts">`) con Vite 8, TypeScript 6.0 (`vue-tsc` usa su API de JavaScript), Reka UI (controles accesibles sin estilos) + CSS propio, VueUse, Tabler Icons (`@tabler/icons-vue`), Barlow y Barlow Condensed (`@fontsource`), TanStack Query 5 para Vue (`@tanstack/vue-query`, estado del servidor), `fetch`, vue-router 5, zod 4 + `useFormulario` (formularios), date-fns, orval (generacion del cliente), Vitest, oxlint, Prettier.

Hasta la 0.7.0 el front era React + Mantine; de la 0.8.0 a la 0.9.0, Angular + Material. La 0.10.0 es una **prueba conceptual** en Vue con un diseño propio (rama `prueba-conceptual-vue-d`): mismas pantallas, rutas, textos, permisos y flujos (ver `specs/decisiones.md`).

Idioma: la UI, los mensajes y los comentarios estan en **espanol**. Los nombres de entidades y propiedades respetan los de la API (`Marca`, `Nombre`, `ServicioReparador`, ...).

## Comandos

| Comando             | Uso                                                              |
| ------------------- | ---------------------------------------------------------------- |
| `npm run dev`       | Regenera el cliente y levanta Vite en http://localhost:5173      |
| `npm run build`     | Regenera el cliente, type-check y build de produccion            |
| `npm run typecheck` | `vue-tsc -b`: app (plantillas estrictas), tests y configuracion  |
| `npm run lint`      | oxlint                                                           |
| `npm run test`      | Vitest (logica pura: `src/**/*.test.ts`), via `scripts/test.mjs` |
| `npm run format`    | Prettier                                                         |
| `npm run api:sync`  | Descarga el contrato desde la API (requiere la API levantada)    |
| `npm run api:gen`   | Genera `src/api/generated/` (orval + metadata de entidades)      |

**Para validar un cambio**: `npm run typecheck && npm run lint && npm run test && npm run build`. Los tests cubren la logica pura (registry, odata, http, formulario, estado y columnas del listado, campos del formulario, selector de relaciones, cuentas, fechas, numeros, patente, ruta del inicio) y los componentes base de `shared/` con `@vue/test-utils` (`controles.test.ts`, `componentes.test.ts`: v-model, atributos ARIA, links); todavia no hay tests de pantallas. Usar `npm run test` y no `npx vitest`: en Windows, desde una terminal abierta en `c:\...` (minuscula, como la de VS Code), Vitest se carga dos veces y fallan todos. Ademas, revisar que las specs reflejen el cambio (seccion siguiente).

## Specs

[specs/](specs/README.md) es la especificacion funcional de la interfaz: pantallas, flujos, permisos en la UI, presentacion por entidad, cliente generado, decisiones y pendientes. Esta escrita para que el responsable del proyecto consulte **que** hace el sistema y **por que**. Este archivo describe el **como**. El dominio y la API se especifican en `simaveh/specs/` (repositorio de la API), y aca se remite a esas specs en lugar de repetirlas.

- **Todo cambio de comportamiento de la interfaz actualiza la spec en el mismo cambio**: pantallas, textos y mensajes visibles, permisos, rutas, configuracion de entidades (`config.ts` → `specs/09-presentacion-por-entidad.md`), sesion o flujo del cliente generado.
- **Toda decision tomada con el usuario** se agrega a [specs/decisiones.md](specs/decisiones.md), con fecha y motivo. Si es de dominio o de API, va en las specs de la API.
- Lo que quede sin definir va a [specs/pendientes.md](specs/pendientes.md). Al resolverlo, se saca de ahi.
- Al subir la version, se agrega la fila en [specs/11-versionado.md](specs/11-versionado.md), con la version minima de la API.
- Si el cambio tambien toca la API, actualizar las dos specs.
- Las specs no inventan reglas: lo que no esta definido se marca como **Sin definir**.
- Prettier formatea las specs (`npm run format`).

## Contrato OpenAPI y cliente generado

Es la regla mas importante del repo:

- `openapi/simaveh.json` es la **fuente de verdad** de entidades y endpoints.
- **Nunca** escribir a mano tipos, modelos o servicios de la API, y **nunca** editar `src/api/generated/`: se borra y se regenera en cada `api:gen`.
- Si el contrato necesita ajustes para generar mejor codigo, se hacen en `openapi/transform.ts` (transformacion previa a orval), no en el JSON.
- Cuando cambia la API: `npm run api:sync && npm run api:gen && npm run typecheck`, y corregir lo que marque TypeScript.
- El spec pesa ~800 KB: para explorarlo usar `node -e` o grep (paths, `components.schemas`), no leerlo entero.
- Los tipos y enums del modelo se importan **por archivo** (`../api/generated/model/cuentaRolesItem`), no desde `model/index.ts`: el indice arrastra los ~260 modulos del modelo.

`npm run api:gen` produce:

| Archivo generado                             | Contenido                                                                                                                                                                  |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/api/generated/endpoints/<set>/<set>.ts` | Funciones y composables `use*` de TanStack Query para Vue por entity set (orval)                                                                                           |
| `src/api/generated/model/`                   | Tipos de las entidades (orval)                                                                                                                                             |
| `src/api/generated/entities.ts`              | `EntitySet`, `ENTITY_SETS` y `ENTITY_METADATA`: campos con tipo, clave, enums, navegaciones con sus sets destino y si se pueden asignar (`scripts/gen-entity-metadata.ts`) |
| `src/api/generated/entity-api.ts`            | `ENTITY_API`: mapa set → funciones CRUD de orval (`list`, `get`, `create`, `update`, `remove`)                                                                             |

`entities.ts` y `entity-api.ts` van separados para que el menu y las rutas no carguen todo el cliente.

Nombres de las funciones generadas (orval `client: 'vue-query'`):

- CRUD del entity set, sin prefijo: `useListMarca`, `useGetMarca`, `useCreateMarca`, `useUpdateMarca` (PATCH), `useReplaceMarca` (PUT), `useDeleteMarca`. Se llaman en el `setup` y aceptan parametros reactivos (`ref` o `computed`).
- Navegaciones y referencias, con el set como prefijo: `useMarcasListCategorias`, `useMarcasCreateRef`, `useMarcasDeleteRef`.
- Sin `use`, la funcion hace el pedido y devuelve una promesa: `listMarca(params, signal)`. Todas pasan por el mutator `httpClient` (`src/api/http.ts`). `httpClient: 'axios'` en `orval.config.ts` solo define la forma del pedido (`url`, `method`, `params`, `data`): axios no es una dependencia.
- Las query keys son la URL **partida en segmentos**: `['simaveh', 'Marcas', params]`, `['simaveh', 'Marcas(', 1, ')']`. Las genericas usan el mismo formato.

## Particularidades de la API (OData)

- Las colecciones aceptan `$filter`, `$top`, `$skip`, `$count`, `$orderby`, `$select` y `$expand`. Las listas se mandan separadas por coma; eso lo resuelve `src/api/http.ts` (arma el query string a mano).
- Paginacion: `$top` + `$skip` + `$count: true`, y el total viene en `data['@odata.count']`.
- Helpers en `src/lib/odata.ts`:
  - `containsFilter(campo, texto)`: busqueda sin distinguir mayusculas.
  - `odataString(texto)`: escapa literales para usarlos en `$filter`.
  - `invalidateEntitySet(queryClient, 'Marcas')`: llamarlo despues de cada mutacion.
  - `getApiErrorMessages(error)`: arma los mensajes para la UI (se muestran con `ApiErrorAlert`).
- Claves de texto: `Monedas('ARS')`, `EquipamientosAirbags`, `UbicacionesPieza`. El transform ya genera la URL con comillas.
- **Relaciones**: los bodies no tienen campos de clave foranea. El flujo, confirmado con el usuario, es crear la entidad (POST) y despues asignar cada relacion con los endpoints `$ref` (`src/api/references.ts`):
  - Simples: `PUT .../{nav}/$ref`. No hay DELETE para las simples, asi que una relacion simple asignada no se puede vaciar.
  - Colecciones: `POST .../{nav}/$ref` para agregar y `DELETE .../{nav}({IdRelacionado})/$ref` para quitar.
  - El body es `{"@odata.id": "<url absoluta>"}`. La URL se arma con la raiz del servicio que informa la propia API (`@odata.context` de `GET /simaveh`), no con la del proxy.
  - Que navegaciones se pueden asignar sale de los enums de los endpoints `$ref`; queda en `canSet`, `canAdd` y `canRemove` de la metadata.
- **Tipos abstractos**: `Vehiculo` → Automoviles; `Persona` → Reparadores | Usuarios; `Recambio` → Repuestos | KitsRepuestos; `TargetMantenimiento` → Aceites | Fluidos | Piezas. Las entidades expandidas traen `@odata.type` con el tipo concreto (ver `setOfEntity`).
- `$expand` usa el nombre de la propiedad de navegacion (`Categorias`), no el del entity set (`CategoriasMarca`).
- **Discrepancia con el contrato**: el 400 de validacion llega como `{ "@odata.context": ..., "value": string[] }`, aunque el spec declara `string[]`. `getApiErrorMessages` acepta las dos formas.
- Las entidades heredan con `allOf`: por ejemplo, `Automovil` es `Vehiculo & {...}`.

## Arquitectura y convenciones

```
index.html               entrada de Vite (aplica el modo claro/oscuro antes de arrancar)
vite.config.ts           plugin de Vue, proxy de desarrollo y Vitest
src/
  main.ts                arranque
  styles/base.css        sistema visual: variables (colores, radios, tipografia), elementos base y clases compartidas
  api/http.ts            mutator de orval sobre fetch (httpClient, HttpError), token, regla del 401 y serializacion OData
  api/references.ts      operaciones $ref genericas y raiz del servicio
  api/generated/         cliente y metadata generados (no editar)
  entities/              metadata a mano y helpers (TS puro):
                         types.ts, config.ts (presentacion por entidad), registry.ts (textos, claves, busqueda, formato)
  lib/                   TS puro: odata, fechas (ISO <-> datetime-local), numero (formato es-AR), patente
  app/                   App.vue, router.ts (rutas y guard), query-client.ts
  core/                  estado de toda la app, sin pantallas:
    auth/                session.ts (token), auth.ts (useAuth: cuenta, permisos), destinos.ts (login y "volver")
    notificaciones.ts    notificar(mensaje)
    color-scheme.ts      modo claro/oscuro
  layout/                cascara: AppLayout, MenuNavegacion, EnlaceMenu, MenuCuenta, BotonTema
  shared/ui/             BotonTexto, BotonIcono, EncabezadoPagina, AvisoEstado, ErrorApi, IndicadorCarga, InsigniaEstado,
                         PlacaPatente, LogoSimaveh, GloboAyuda, IconoGiro, DialogoModal, ConfirmarDialogo, MenuAcciones,
                         PaginadorLista, NotificacionActual, PaginaNoEncontrada, ...
  shared/forms/          formulario.ts (useFormulario, escucharPuntero) y los controles: CampoMarco, CampoTexto, CampoNumero,
                         CampoFecha, CampoPassword, CampoInterruptor, CampoSelector, ListaDesplegable, ControlSegmentado
  features/inicio/       InicioPage, ProximosMantenimientos, RutaMantenimientos + ruta.ts, CartelTotales, FilaTotal
  features/auth/         LoginPage, CambiarPasswordDialogo, politica-password.ts
  features/cuentas/      CuentasPage, CuentaFormDialogo, RestablecerPasswordDialogo, refrescar-cuentas.ts,
                         formulario-cuenta.ts (schema y cuerpos), nombres-usuarios.ts (personas vinculadas)
  features/entities/     CRUD generico: EntityListPage, EntityDetailPage, EntityFormPage (permisos y carga) + EntityForm,
                         EntitySelect, RelationCollection, controles-formulario.ts (control por tipo de campo),
                         data/ (entity-queries, estado-listado, listado-entidad, columnas-listado, campos-formulario,
                         guardar-entidad, consulta-selector, entidad-ruta)
```

### Sesion y permisos

- La API exige un token JWT en todo, salvo `POST /auth/login`, `/version` y el contrato. El login es por **usuario** (no email). La API crea al iniciar la cuenta `admin` / `admin` si no hay ningun administrador.
- `src/core/auth/session.ts` guarda `{ token, expiraEn }` en `localStorage`. `httpClient` (`src/api/http.ts`) agrega `Authorization: Bearer` a cada pedido.
- Ante un 401 de un pedido con token, `httpClient` cierra la sesion (`invalidarSesion`) y el router manda al login con `?volver=<ruta>` (`alCerrarSesion`). Al entrar a una ruta sin sesion, el `beforeEach` de `src/app/router.ts` hace lo mismo; `/login` con sesion iniciada lleva al destino. Solo pasa si el token rechazado es el vigente o si ya no queda ninguno: un pedido que salio con un token ya reemplazado no cierra la sesion nueva.
- `src/core/auth/auth.ts` tiene el estado de la sesion en el modulo (sin Pinia: es uno solo). `iniciarAuth` valida el token guardado con `GET /auth/me`; mientras tanto, `cargando` es verdadero y `App.vue` muestra un indicador. `useAuth()` expone `cuenta`, `cargando`, `permisos`, `login`, `logout` y `actualizarSesion`, y al cambiar de cuenta se vacia la cache de TanStack Query. `cuenta` trae `roles`, `usuarioId` y `debeCambiarPassword`.
- **Varias pestañas**: se escucha el evento `storage` (`escucharOtrasPestanas`). Si otra pestaña cierra sesion, se cierra en todas; si inicia sesion o la renueva, las demas leen la cuenta con el token nuevo.
- El rol de administrador se compara con `CuentaRolesItem.Administrador`, el enum generado del contrato, no con un string escrito a mano.
- El token lleva el security stamp de la cuenta (API 0.9.1 o posterior). Si un administrador bloquea, borra o cambia el rol de la cuenta, o le restablece la contrasena, el proximo pedido responde 401 y la sesion se cierra sola, sin esperar al vencimiento.
- Cambiar la contrasena propia (`POST /auth/cambiar-password`) invalida el token actual: la API responde con una `RespuestaLogin` nueva y `CambiarPasswordDialogo` la guarda con `actualizarSesion`, sin cerrar la sesion.
- **Permisos por operacion, derivados del contrato** (`x-simaveh-roles`):
  - La metadata de cada entidad trae `rolesAlta` (POST /Set), `rolesModificacion` (PATCH, vale tambien para `$ref`), `rolesBaja` (DELETE) y `altasDesdePadre`.
  - `altasDesdePadre` sale de los POST a `/Padre({Id})/Navegacion` del contrato. Ej.: Servicio desde `Automoviles(k)/ServiciosReparadores`, vinculado por `Vehiculo`.
  - `permisos` (`computed` de `useAuth()`) da:
    - `puedeCrear(set)`: suelto o desde un padre; boton "Nuevo".
    - `puedeModificar(set)`: Editar, Agregar y Quitar.
    - `puedeBorrar(set)`: Eliminar.
    - `altaDesdePadre(set)`: el alta a usar cuando no puede crear suelto.
  - El formulario devuelve `SinAcceso` si no hay permiso para crear o modificar.
  - No hardcodear roles por entidad en el front: la fuente es la matriz de la API (`PoliticaAccesoEntidades`).
- **Cada Usuario ve solo lo suyo**: lo resuelve la API, con filtros globales por cuenta. Las listas, detalles y selectores ya vienen filtrados; lo ajeno responde 404. El front no filtra por dueno.
- **Alta desde el padre en el formulario**: si la cuenta no puede crear suelto pero si desde un padre (un Usuario creando un Servicio, Mantenimiento o Telefono):
  - La relacion con el padre se vuelve **obligatoria** y solo ofrece ese set.
  - El alta va a `POST /Padre(k)/Navegacion` (`crearDesde` en `useSaveEntity`, `crearDesdePadre` en `src/api/references.ts`); despues se asignan las demas relaciones.
- **Relaciones con personas** para quien no es administrador:
  - El dueno de un Automovil no se elige: la API lo asigna al crearlo.
  - Las que apuntan a una persona (ej. `Telefono.Persona`) se limitan a `Usuarios`, que para el solo es el mismo.
- Menu:
  - El Administrador ve todo (`MENU`) mas "Administracion → Cuentas" (`/administracion/cuentas`).
  - El rol Usuario ve "Mis datos", con las entidades que puede crear o modificar (sin `Usuarios`), y "Mi perfil" (`/usuarios/<usuarioId>`) si la cuenta esta vinculada. Los catalogos los consulta en lectura desde relaciones y selectores.
- Avisos del layout:
  - Si `debeCambiarPassword` es verdadero (cuenta inicial, alta o restablecimiento por un admin), invita a cambiar la contrasena.
  - Si una cuenta de rol Usuario no tiene persona vinculada, avisa que no va a ver datos propios.
- Los proximos mantenimientos (`GET /mantenimientos-proximos`, fuera de OData) usan el generado `useListProximosMantenimientos`, en `src/features/inicio/ProximosMantenimientos.vue`. La API calcula y ordena; el front solo filtra los que estan al dia y los ubica en la ruta (`ruta.ts`): el lado sale del estado de la API, la distancia es orientativa. Para conservar una ruta nueva fuera de `/simaveh` hay que sumarla a `keepPath` (`openapi/transform.ts`) y al proxy de `vite.config.ts`.
- Las cuentas (`/auth/cuentas`) usan lo que genera orval (`useListCuentas`, `useCreateCuenta`, `useUpdateCuenta`, `useRestablecerPassword`, `useDeleteCuenta`).
  - La persona vinculada es un `Usuario` del dominio (`usuarioId`).
  - Con rol Usuario es **obligatoria**: se elige una existente o se crea una nueva en el mismo paso (`nuevoUsuario`: nombre, apellido, documento).

**Las pantallas son genericas y se arman desde la metadata.** No hay una feature por entidad.

- Rutas (`src/app/router.ts`): `/:slug`, `/:slug/nueva`, `/:slug/:id` y `/:slug/:id/editar`. El slug es el entity set en kebab-case (`CategoriasMarca` → `/categorias-marca`). Todas se cargan en diferido (`import()`).
  - El `beforeEach` valida la URL de las rutas con `meta.entidad` (`urlDeEntidadValida`, `data/entidad-ruta.ts`): un slug que no es una entidad o una clave invalida (`/marcas/abc`) muestra "Pagina no encontrada" sin cambiar la URL ni pedir nada a la API.
  - `propsDeEntidad` entrega `definition` (la `EntityDefinition`) y `entityKey` (la clave tipada) como props. Las pantallas no resuelven el slug ni tienen rama "no encontrada".
  - `AppLayout` dibuja la pantalla con `:key="route.path"`: se recrea si cambia la entidad o el registro, y se reutiliza si solo cambia el query string.
- Menu: se arma con `MENU` (registry), agrupado segun `group` de `config.ts`.
- `src/entities/config.ts` es lo unico que se escribe a mano por entidad:
  - `singular`, `plural`, `femenino` (para "Nuevo"/"Nueva") y `group`.
  - Opcionales: `listColumns`, `searchFields`, `defaultSort` y `tituloComo` (`'patente'`: el titulo del detalle como placa).
  - `TYPE_DISPLAY_FIELDS`: como se muestra una entidad cuando aparece como relacion o en un selector.
  - `CAMPOS_SIN_MILES`: campos numericos que no son cantidades (`Id`, `AnioFabricacion`, `NumeroCalle`), sin separador de miles en listado, detalle y formulario.
  - `FIELD_LABELS`: etiquetas que no salen bien al separar el PascalCase. Las demas se humanizan con tildes (diccionario `WORDS` en registry).
  - `satisfies Record<EntitySet, EntityConfig>` hace que falle la compilacion si aparece un entity set nuevo sin configurar.
- Lista:
  - Busqueda: `contains` sobre los campos de texto, o `Id eq n` si el texto es numerico.
  - Orden por columna, paginacion y `$expand` de las relaciones simples.
  - **El estado vive en la URL** (`useEstadoListado`): `?q=&pagina=&tam=&orden=-Campo`. Se conserva al volver del detalle y funciona con atras/adelante.
  - El input escribe la URL directo (reemplazando la entrada del historial) y la consulta aplica el texto con debounce.
  - Cambiar busqueda, filas u orden vuelve a la pagina 1. No escribir la URL dentro de un `computed`.
  - El estado del listado viaja al detalle en `history.state` (`state` del destino del `RouterLink`), para que "Volver" lo restaure.
  - La primera columna es un link al detalle (teclado, abrir en otra pestaña); el click en la fila tambien navega.
- Detalle:
  - Campos y relaciones simples, con link al detalle de la relacionada.
  - Un bloque por coleccion (`RelationCollection` + `PaginadorLista`), con agregar y quitar segun `canAdd` y `canRemove`.
- Formulario:
  - El schema zod se arma desde los campos: `nullable` → opcional; `min`/`max`; enums.
  - `useFormulario({ inicial, schema, alEnviar })` (`src/shared/forms/formulario.ts`) tiene el modelo reactivo y lo valida con zod. Cada control se enlaza entero con `v-bind="campo('nombre')"` (valor, error y aviso de salida). Los errores aparecen al salir del campo; al enviar se marcan todos, el foco va al primero con error y `alEnviar` solo corre si son validos, con los valores ya transformados (trim, `''` → `null`).
  - Los errores por salir del campo esperan a que se suelte el boton del mouse: si aparecieran antes, el boton que se esta tocando se correria y el click se perderia.
  - Inputs por tipo: `CampoTexto`, `CampoNumero` (formato es-AR; no usar `type="number"`, que leeria `1.234` como 1,234), `CampoInterruptor`, `CampoSelector` de enum y `CampoFecha` (`datetime-local` del navegador). Todos usan `CampoMarco`, que pone la etiqueta, el asterisco, la ayuda, el error y los atributos ARIA. Un control nuevo tambien.
  - Las relaciones obligatorias se validan en el schema, como cualquier campo: el padre en un alta desde el padre, la persona de una cuenta de rol Usuario y las ya asignadas en una edicion (la API no tiene DELETE para vaciarlas).
  - Las fechas viven en el modelo como texto local (`''` si estan vacias) y se convierten con `isoALocal` / `localAIso` (`src/lib/fechas.ts`). Se mandan en ISO con zona horaria.
  - La clave de texto solo se carga en el alta.
  - Las relaciones simples asignables son parte del modelo del formulario y se eligen con `EntitySelect` (Combobox de Reka con busqueda remota; escribir sin elegir una opcion lo deja vacio; en tipos abstractos se elige primero el set).
  - `useSaveEntity` hace POST o PATCH y despues los `PUT $ref` de las relaciones que cambiaron. Si falla un `$ref` despues de un alta, navega a la edicion del registro creado y avisa que relacion falto.
- Personalizar una entidad puntual:
  - Primero probar con `config.ts`.
  - Si no alcanza, crear una pagina propia en `src/features/<entidad>/` y registrar su ruta (`/marcas/...`) en `src/app/router.ts`: las rutas fijas tienen prioridad sobre `:slug`.
  - Reutilizar las funciones de `features/entities/data/entity-queries.ts` o las de orval.
- Composables genericos (`useEntityList`, `useEntity`, `useNavigationCollection`, `useSaveEntity`, `useDeleteEntity`, `useCollectionReference`, en `entity-queries.ts`): reciben getters (`() => props.set`), asi reaccionan a los props; usan `ENTITY_API` (funciones de orval) con query keys en el formato de orval. Asi `invalidateEntitySet` invalida tanto lo generico como lo generado.
- Despues de una mutacion: llamar a `invalidateEntitySet` (las funciones genericas ya lo hacen, con `invalidarEscritura`: invalidan tambien los sets que la API modifica como efecto, por ejemplo `Automoviles` al guardar un servicio reparador porque sube su kilometraje, y los proximos mantenimientos) y mostrar una notificacion (`notificar(mensaje)`, `src/core/notificaciones.ts`).
- Errores y carga: usar `IndicadorCarga` y `ErrorApi`, no reinventarlos.
- Encabezado de cada pantalla con `EncabezadoPagina` (titulo, migas y acciones). Textos con genero con `textoNuevo` y `concordar` (registry), no con `femenino ? 'a' : 'o'`.
- **Organizacion**:
  - Por responsabilidad, no por tipo: `core/` (estado de toda la app), `layout/` (cascara), `shared/ui` y `shared/forms` (reutilizables sin logica de negocio), `features/<feature>/` (pantallas y sus piezas). `entities/` y `lib/` son TS puro.
  - **Un componente por archivo `.vue`**, con nombre en PascalCase de **dos palabras o mas** (`BotonTexto`, `CampoMarco`; regla esencial de la guia de estilo de Vue, para no chocar con elementos HTML; `App` es la excepcion), con su plantilla, su `<script setup>` y sus estilos (convencion de Vue). No se separan en `.html` / `.ts` / `.css` con `src`: `<script setup>` no lo admite y el chequeo de las plantillas pierde alcance.
  - **El `<script setup>` conecta, no calcula**: props y emits, la llamada a un composable, lo que lee la plantilla y lo propio de la interaccion (foco, teclado, Reka). La logica va a `.ts` de la feature:
    - Funciones puras (columnas, consultas OData, reglas, schemas, cuerpos de la API), con su `*.test.ts` al lado. Ej.: `columnas-listado.ts`, `campos-formulario.ts`, `formulario-cuenta.ts`, `ruta.ts`.
    - Composables `useX(...)` cuando combinan estado reactivo, consultas y navegacion; reciben getters, como `useEntityList`. Ej.: `useListadoEntidad`, `useGuardarEntidad`, `useNombresUsuarios`.
    - La logica de datos de una feature va en `data/`; lo que comparten dos componentes, en un `.ts` suelto de la feature (ej. `refrescar-cuentas.ts`).
- **Plantillas sin logica**: lo que se muestra se arma en `computed` (modelos de vista: filas, encabezados, campos, links y permisos ya resueltos) y la plantilla solo lo lee. No llamar desde la plantilla a funciones que formatean, arman arrays u objetos o resuelven rutas (se vuelven a ejecutar en cada render, mientras que un `computed` se guarda hasta que cambian sus dependencias), ni exponer helpers del registry como propiedades del componente. La excepcion es `v-bind="campo('nombre')"` de los formularios.
- Enlaces activos del menu con las clases de `RouterLink` (no se calcula a mano).
- Componentes con `<script setup lang="ts">`, `defineProps` / `defineEmits` con tipos, y estado local con `ref` / `computed`. Estado compartido: un modulo con `ref` y un `useX()` (como `useAuth`); no hace falta Pinia.
  - Nada de efectos al importar un modulo (`window.addEventListener`, timers): se exporta una funcion que empieza a escuchar y devuelve la que deja de hacerlo, y la llama `main.ts` (`escucharPuntero`, `escucharModoDeOtrasPestanas`) o quien la necesite (`escucharOtrasPestanas` en `iniciarAuth`). Asi los tests importan los modulos sin listeners colgados.
  - El `v-model` de un control se declara con `defineModel` (no `modelValue` + `update:modelValue` a mano). Es compatible con `campo()`, que enlaza `modelValue` y `onUpdate:modelValue`.
  - Para leer props una sola vez (un formulario que arma su modelo al montarse), desestructurar `defineProps` (`const { cuenta } = defineProps<...>()`), no `props`: asi el compilador mantiene la reactividad donde se usen.
  - Las claves de `v-for` son un dato estable del elemento (id, nombre, ruta), no el indice.
- **Chequeos**: `vue-tsc` con `strictTemplates`; `checkUnknownProps` y `checkUnknownEvents` quedan apagados porque marcan los atributos y eventos que Vue pasa al elemento raiz (`@click` en `BotonTexto`, `autocomplete` en `CampoTexto`, eventos nativos en los componentes de Reka). oxlint suma reglas de Vue para el `<script>` (props y emits con tipos, `ref` tipados, `nextTick` como promesa; ver `.oxlintrc.json`); no revisa las plantillas, eso queda para `vue-tsc`.
- **Reka UI para lo que necesita foco o teclado** (dialogos, menus, listas, autocompletado, acordeon, tooltip): da el comportamiento y los roles ARIA, sin estilos. Lo demas es HTML nativo (los radios de `ControlSegmentado`, `datetime-local`).
- **CSS**: los colores, radios y tipografias son variables de `src/styles/base.css`; no escribir colores sueltos en los componentes. Ahi estan tambien las clases compartidas (`.pila`, `.fila-extremos`, `.acciones`, `.grilla-2`, `.superficie`, `.cartel`, `.control`, `.tabla`, `.flotante`, `.opcion`, `.tenue`, `.chico`, `.solo-lector`). Lo propio de un componente va en su `<style scoped>`, salvo lo que Reka dibuja al final del `<body>` (listas y menus): ahi los estilos scoped no llegan, usar las clases de `base.css`.
- Botones con `BotonTexto` (`variante`, `to` si navega, `cargando` mientras se guarda) y `BotonIcono` (con `etiqueta` accesible).
- Dialogos con `DialogoModal`; para confirmar una accion destructiva, `ConfirmarDialogo`.
- **Estetica** (spec 02, "Estetica"): señaletica vial. El menu es un cartel de ruta sobre postes, los totales un cartel de distancias, y los proximos mantenimientos van sobre una ruta: ese es el elemento distintivo, lo demas es sobrio. Barlow Condensed para titulos y carteles, Barlow para el resto. Rojo, amarillo y verde solo para estados (variables `--rojo`, `--amarillo`, ...). Foco siempre visible y `prefers-reduced-motion` respetado.
- **Modo claro / oscuro**: `src/core/color-scheme.ts` pone `color-scheme` en `<html>` y los colores usan `light-dark()`. La clave de `localStorage` sigue siendo `mantine-color-scheme-value`, para conservar la eleccion de versiones anteriores; `index.html` la aplica antes de arrancar.
- **Iconos**: Tabler, importados de a uno (`import IconPlus from '@tabler/icons-vue/icons/IconPlus'`; el paquete entero pesa 6 MB y en desarrollo se serviria completo) y mostrados con `<IconPlus :size="18" aria-hidden="true" />`. Si un boton solo tiene icono, usar `BotonIcono`.
- Prettier: comillas simples, ancho 120.

## Entorno local

- La API corre en `https://localhost:44340`, con el certificado de desarrollo de ASP.NET (autofirmado).
- En desarrollo Vite hace de proxy de `/simaveh`, `/version`, `/auth` y `/mantenimientos-proximos` (`vite.config.ts`) hacia `VITE_API_PROXY_TARGET` (de `.env`, ver `.env.example`; hasta la 0.9.0 se llamaba `API_PROXY_TARGET`), y `VITE_API_BASE_URL` queda vacia.
- Para consultar la API directamente hace falta un token:
  ```bash
  TOKEN=$(curl -sk -X POST https://localhost:44340/auth/login -H "Content-Type: application/json" -d '{"usuario":"admin","password":"admin"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')
  curl -k -H "Authorization: Bearer $TOKEN" "https://localhost:44340/simaveh/Marcas?\$top=5&\$count=true"
  ```
- El codigo de la API esta en `C:\Users\alexh\source\repos\simaveh` (tiene su propio AGENTS.md).

## Skills

Los skills viven en `.agents/skills/<nombre>/`, compartidos con cualquier agente. En `.claude/skills/<nombre>/SKILL.md` hay solo un puntero con el mismo frontmatter, para que Claude Code los descubra.

| Skill (terceros)  | Cuándo                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `frontend-design` | Al crear o rediseñar pantallas: dirección visual, tipografía. Respetar el sistema visual de `src/styles/base.css` (ver arriba). |
| `find-skills`     | Para buscar e instalar skills nuevos.                                                                                           |
| `grill-me`        | Solo a pedido del usuario: entrevista para afinar un plan o un diseño.                                                          |

**Skills de terceros**: se instalan con `npx skills` y quedan registrados (origen y commit) en `skills-lock.json`. El instalador crea `.claude/skills/<nombre>` como junction con ruta absoluta hacia `.agents/skills/<nombre>`. Git no las reconoce como enlaces (`core.symlinks=false`) y las trata como carpetas, así que se commitearía todo el contenido duplicado; además, la ruta absoluta se rompe en otro clon. **Después de instalar o actualizar**, reemplazar la junction por el puntero: borrarla con `cmd /c rmdir .claude\skills\<nombre>` (sin `/s`, para no tocar `.agents`) y crear `.claude/skills/<nombre>/SKILL.md` con el mismo frontmatter que el de `.agents` y el texto de puntero. Ver `grill-me` como ejemplo. No se editan a mano.

## Reglas para agentes

- **No escribir en la API local** (POST/PUT/PATCH/DELETE) sin permiso explicito del usuario: es su base de datos. Las lecturas (GET) estan permitidas. El login (`POST /auth/login`) no modifica datos y esta permitido, pero no hay que dejar cuentas de prueba creadas sin avisar.
- No commitear `.env` ni secretos. No hacer commit, tag ni push sin pedido del usuario.
- No correr `api:sync` si la API no esta levantada: fallaria sin modificar el archivo, pero no aporta nada.
- Ante una decision de dominio que el contrato no define (que campos mostrar, reglas de negocio, como asignar relaciones), preguntar en lugar de suponer.
- Para agregar una dependencia, preferir lo que ya esta en el stack.

## Versionado

- Se usa [Semantic Versioning](https://semver.org/lang/es/) en `package.json`. Version actual: **0.10.0** (prueba conceptual en Vue; requiere la API 0.12.1 o posterior), en desarrollo inicial (`0.y.z`).
  - MINOR: funcionalidad o recurso nuevo.
  - PATCH: correcciones.
  - `1.0.0`: cuando el front se considere estable.
- La version del front se muestra en la barra superior (`import { version } from '../../package.json'` en `AppLayout.vue`; el build solo incluye ese campo) junto a la de la API.
- `src/api/generated/` **se versiona en git** para que los diffs muestren los cambios de contrato. Se regenera y se commitea en el mismo commit que actualiza `openapi/simaveh.json`.
  - Los generados llevan un **encabezado fijo**, sin la version ni la descripcion de la API (`override.header` en `orval.config.ts`). Asi, un cambio de version o de descripcion de la API solo modifica `openapi/simaveh.json`, y el diff de los generados muestra unicamente cambios reales del contrato. No volver al encabezado por defecto de orval; lo mismo vale para el que escribe `scripts/gen-entity-metadata.ts`.
- **Fin de linea**: `.gitattributes` fija LF (`* text=auto eol=lf`), igual que Prettier y orval, asi no aparecen avisos LF/CRLF ni archivos "modificados" sin cambios.
- **Bundle**: las pantallas se cargan en diferido y el dialogo de cambio de contrasena con `defineAsyncComponent` (arrastra zod). Los devtools de TanStack Query solo se cargan en desarrollo.

## Pendientes conocidos

La lista completa esta en [specs/pendientes.md](specs/pendientes.md). Los que mas afectan al trabajo con el codigo:

- Las escrituras del CRUD generico se prueban con la suite `simaveh-e2e` (repositorio hermano; `npm test` levanta su propia base, API y front, sin tocar los de desarrollo). Guarda en 9 de las 33 entidades y en las cuentas; en las demas solo abre y cancela los formularios.
- Tests: hay de la logica pura y de los componentes base (Vitest + `@vue/test-utils`); faltan los de pantallas.
