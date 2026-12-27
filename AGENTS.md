# AGENTS.md

Guia para agentes de IA (y personas) que trabajan en este repositorio. Complementa al [README](README.md): aca va lo que no se deduce leyendo el codigo.

## Proyecto

Front-End de **SiMaVeh**, API REST **OData** (ASP.NET) para administrar y registrar mantenimientos vehiculares.

Stack: Angular 22 (standalone, signals, zoneless) con Angular CLI, TypeScript 6.0 (Angular 22 no acepta 7), Angular Material 22 + CDK (UI), Tabler Icons (`@tabler/icons-angular`), Barlow (`@fontsource/barlow`), TanStack Query 5 para Angular (`@tanstack/angular-query`, estado del servidor), `HttpClient`, Angular Router, Signal Forms (`@angular/forms/signals`) + zod 4 (formularios), date-fns, orval (generacion del cliente), Vitest (via `ng test`), oxlint, Prettier.

Hasta la 0.7.0 el front era React + Mantine; se migro a Angular en la 0.8.0 sin cambios de funcionalidad (ver `specs/decisiones.md`). En la 0.9.0 se rediseño con los controles y el comportamiento nativos de Material.

Idioma: la UI, los mensajes y los comentarios estan en **espanol**. Los nombres de entidades y propiedades respetan los de la API (`Marca`, `Nombre`, `ServicioReparador`, ...).

## Comandos

| Comando             | Uso                                                                  |
| ------------------- | -------------------------------------------------------------------- |
| `npm run dev`       | Regenera el cliente y levanta `ng serve` en http://localhost:5173    |
| `npm run build`     | Regenera el cliente, type-check y build de produccion                |
| `npm run typecheck` | `ngc` (app con plantillas estrictas) + `tsc` (tests y configuracion) |
| `npm run lint`      | oxlint                                                               |
| `npm run test`      | `ng test` con Vitest (logica pura: `src/**/*.test.ts`)               |
| `npm run format`    | Prettier                                                             |
| `npm run api:sync`  | Descarga el contrato desde la API (requiere la API levantada)        |
| `npm run api:gen`   | Genera `src/api/generated/` (orval + metadata de entidades)          |

**Para validar un cambio**: `npm run typecheck && npm run lint && npm run test && npm run build`. Los tests cubren la logica pura (registry, busqueda del listado, odata, http, estado del listado, fechas, numeros, patente); todavia no hay tests de componentes. Ademas, revisar que las specs reflejen el cambio (seccion siguiente).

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

| Archivo generado                             | Contenido                                                                                                                                                                                                                                 |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/api/generated/endpoints/<set>/<set>.ts` | Funciones y `inject*` de TanStack Query para Angular por entity set (orval)                                                                                                                                                               |
| `src/api/generated/model/`                   | Tipos de las entidades (orval)                                                                                                                                                                                                            |
| `src/api/generated/entities.ts`              | `EntitySet`, `ENTITY_SETS`, `MODEL_NAMESPACE`, `TAMANIO_PAGINA_API` y `ENTITY_METADATA`: campos con tipo, clave, enums, reglas de validacion, navegaciones con sus sets destino y si se pueden asignar (`scripts/gen-entity-metadata.ts`) |
| `src/api/generated/entity-api.ts`            | `ENTITY_API`: mapa set → funciones CRUD de orval (`list`, `get`, `create`, `update`, `remove`)                                                                                                                                            |

`entities.ts` y `entity-api.ts` van separados para que el menu y las rutas no carguen todo el cliente.

Nombres de las funciones generadas (orval `client: 'angular-query'`, `httpClient: 'angular'`):

- CRUD del entity set, sin prefijo: `injectListMarca`, `injectGetMarca`, `injectCreateMarca`, `injectUpdateMarca` (PATCH), `injectReplaceMarca` (PUT), `injectDeleteMarca`. Se llaman en un contexto de inyeccion (inicializador de campo o constructor) y reciben las opciones como funcion: `injectListMarca(() => ({ params: ... }))`.
- Navegaciones y referencias, con el set como prefijo: `injectMarcasListCategorias`, `injectMarcasCreateRef`, `injectMarcasDeleteRef`.
- Sin `inject`, la funcion hace el pedido y devuelve una promesa: `listMarca(params, http, signal)`. El `HttpClient` va como argumento porque el mutator (`httpClient(config, http)` en `src/api/http.ts`) tiene dos parametros: con uno solo, orval 8.52 genera codigo roto para las consultas sin parametros.
- Las query keys son la URL: `['/simaveh/Marcas', params]`, `['/simaveh/Marcas(1)']`.

## Particularidades de la API (OData)

- Las colecciones aceptan `$filter`, `$top`, `$skip`, `$count`, `$orderby`, `$select` y `$expand`. Las listas se mandan separadas por coma; eso lo resuelve `src/api/http.ts` (arma el query string a mano: `HttpParams` codificaria mal los `+`).
- Paginacion: `$top` + `$skip` + `$count: true`, y el total viene en `data['@odata.count']`.
- Helpers en `src/lib/odata.ts`:
  - `containsFilter(campo, texto)`: busqueda sin distinguir mayusculas.
  - `odataString(texto)`: escapa literales para usarlos en `$filter`.
  - `invalidateEntitySet(queryClient, 'Marcas')`: llamarlo despues de cada mutacion.
  - `getApiErrorMessages(error)`: arma los mensajes para la UI (se muestran con `ApiErrorAlert`).
- Claves de texto: `Monedas('ARS')`, `EquipamientosAirbags`, `UbicacionesPieza`. El transform ya genera la URL con comillas.
- **Relaciones**: los bodies no tienen campos de clave foranea (`src/api/references.ts`):
  - Simples: van en el **mismo cuerpo** del POST, PATCH o alta desde el padre, como enlace: `"Marca@odata.bind": "<url absoluta>"` (`enlacesCuerpo`; desde la API 0.20.0, que guarda todo junto o nada). El cuerpo es el tipo generado `<Entidad>Escritura`. Por diseño no se vacian (no hay DELETE para las simples): una relacion simple asignada solo se reemplaza (`simaveh/specs/decisiones.md`, 2026-12-20). La API tambien ofrece `PUT .../{nav}/$ref`, que el front ya no usa.
  - Colecciones: `POST .../{nav}/$ref` para agregar y `DELETE .../{nav}({IdRelacionado})/$ref` para quitar, desde el detalle. No van en el cuerpo.
  - El body de `$ref` es `{"@odata.id": "<url absoluta>"}`. Las URLs (de `$ref` y de `@odata.bind`) se arman con la raiz del servicio que informa la propia API (`@odata.context` de `GET /simaveh`), no con la del proxy.
  - Que navegaciones se pueden asignar sale de los enums de los endpoints `$ref`; queda en `canSet`, `canAdd` y `canRemove` de la metadata.
- **Tipos abstractos**: `Vehiculo` → Automoviles; `Persona` → Reparadores | Usuarios; `Recambio` → Repuestos | KitsRepuestos; `TargetMantenimiento` → Aceites | Fluidos | Piezas. Las entidades expandidas traen `@odata.type` con el tipo concreto (ver `setOfEntity`).
- `$expand` usa el nombre de la propiedad de navegacion (`Categorias`), no el del entity set (`CategoriasMarca`).
- **Errores de la API**: desde la API 0.16.0, todo error con cuerpo (400, 409, 429, 500) es `string[]`, como declara el contrato (esquema `ErroresValidacion`), tambien en las rutas OData. `getApiErrorMessages` acepta ademas las formas de la API anterior (`{ value: string[] }` y `{ error: { message } }`), que quedaron de cuando la UI admitia la API 0.12.1 (desde la UI 0.13.0 la minima es la 0.18.0, asi que ya no llegan; se pueden quitar).
- Las entidades heredan con `allOf`: por ejemplo, `Automovil` es `Vehiculo & {...}`.

## Arquitectura y convenciones

```
src/
  main.ts, index.html     arranque (bootstrapApplication)
  styles.scss            tema de Material (styles/_theme-colors.scss, generado del petroleo), Barlow, utilidades
  environments/          apiBaseUrl (desarrollo y produccion, con fileReplacements)
  api/http.ts            mutator de orval sobre HttpClient (httpClient) y serializacion OData
  api/references.ts      enlaces del cuerpo, operaciones $ref genericas y raiz del servicio (reciben el HttpClient)
  api/generated/         cliente y metadata generados (no editar)
  entities/              metadata a mano y helpers (TS puro, sin Angular):
                         types.ts, config.ts (presentacion por entidad), registry.ts (textos, claves, busqueda, formato)
  lib/                   TS puro: odata, debounce, fechas (ISO <-> datetime-local), numero (formato es-AR), patente
  app/                   raiz: app (componente), app.config.ts (providers), app.routes.ts, query-client.ts,
                         reuso-rutas.ts
  core/                  servicios de toda la app, sin pantallas:
    auth/                sesion: token (session.ts), AuthService (cuenta, permisos), authInterceptor, guards
    notificaciones.ts    Notificaciones (snackbar de Material)
    color-scheme.ts      modo claro/oscuro
  layout/                cascara: app-layout/, menu-navegacion/, cuenta-menu/, color-scheme-toggle/
  shared/ui/             alert/, badge/, page-header/, page-loader/, api-error-alert/, patente/, logo/,
                         not-found/, sin-acceso/, confirmar-dialog/, menu-icons.ts (icono por grupo),
                         paginador-es.ts (textos de mat-paginator)
  shared/forms/          numero.ts (directiva appNumero), mensaje-error.ts, ver-password/
  features/inicio/       inicio-page/, count-card/, proximos-mantenimientos-card/
  features/auth/         login-page/, cambiar-password-dialog/, politica-password.ts
  features/cuentas/      cuentas-page/, cuenta-form-dialog/, restablecer-password-dialog/, refrescar-cuentas.ts
  features/entities/     CRUD generico: entities.routes.ts, entity-list-page/, entity-detail-page/,
                         entity-form-page/ (permisos y carga) + entity-form-body/ (formulario), entity-select/,
                         relation-collection/, data/ (entity-queries: inject*, estado-listado, entidad-ruta)
```

### Sesion y permisos

- La API exige un token JWT en todo, salvo `POST /auth/login`, `POST /auth/refrescar`, `POST /auth/cerrar-sesion`, `/version` y el contrato. El login es por **usuario** (no email). La API crea al iniciar la cuenta `admin` / `admin` si no hay ningun administrador.
- `src/core/auth/session.ts` guarda en `localStorage` `{ token, expiraEn, tokenRefresco, tokenRefrescoExpiraEn, cuentaId }` (`sesionDe(respuesta)`). `leerSesion` descarta una sesion incompleta (la de versiones anteriores) o con el refresco vencido. El interceptor funcional `authInterceptor` (`src/core/auth/auth.interceptor.ts`) agrega `Authorization: Bearer` a cada pedido.
- **Renovacion** (API 0.21.0): el token de acceso dura 30 minutos y el de refresco, 7 dias desde el ultimo uso. `RenovadorSesion` (`src/core/auth/renovador-sesion.ts`, sobre la logica pura de `renovador.ts`, con tests) renueva con `POST /auth/refrescar` antes del pedido si el token vencio (`tokenParaPedido`) o ante un 401, y el interceptor repite el pedido una vez. Hay una sola renovacion en curso, tambien entre pestanas (`navigator.locks`, `candadoEntrePestanas`): si al entrar al candado el token guardado ya cambio, se usa ese. Usa un `HttpClient` sobre `HttpBackend`, sin interceptores. Si la API rechaza el refresco (401 o 400), se cierra la sesion (`invalidarSesion`) y `AuthService` manda al login con `?volver=<ruta>`; un error de red no la cierra. Al entrar a una ruta sin sesion, el guard `requiereSesion` hace lo mismo; `/login` tiene el guard inverso `sinSesion`.
- `AuthService` (`src/core/auth/auth.service.ts`) valida el token guardado con `GET /auth/me` al iniciar; mientras tanto, `cargando()` es verdadero y la raiz muestra un spinner. Expone `login`, `logout` (revoca el token de refresco con `POST /auth/cerrar-sesion` y cierra la sesion aunque falle) y `actualizarSesion`, y vacia la cache de TanStack Query al cambiar de cuenta. `cuenta()` es un signal con `roles`, `usuarioId` y `debeCambiarPassword`.
- **Varias pestañas**: `AuthService` escucha el evento `storage` (`escucharOtrasPestanas`). Si otra pestaña cierra sesion, se cierra en todas; si inicia sesion con otra cuenta, las demas leen la cuenta con el token nuevo. Una renovacion de la misma cuenta (`cuentaId` igual) no recarga nada.
- El rol de administrador se compara con `CuentaRolesItem.Administrador`, el enum generado del contrato, no con un string escrito a mano.
- El token lleva el security stamp de la cuenta (API 0.9.1 o posterior). Si un administrador bloquea, borra o cambia el rol de la cuenta, o le restablece la contrasena, el proximo pedido responde 401, el refresco tambien falla y la sesion se cierra sola, sin esperar al vencimiento.
- Cambiar la contrasena propia (`POST /auth/cambiar-password`) invalida los tokens actuales (de acceso y de refresco): la API responde con una `RespuestaLogin` nueva y `CambiarPasswordDialog` la guarda con `actualizarSesion`, sin cerrar la sesion.
- **Permisos por operacion, derivados del contrato** (`x-simaveh-roles`):
  - La metadata de cada entidad trae `rolesAlta` (POST /Set), `rolesModificacion` (PATCH, vale tambien para `$ref`), `rolesBaja` (DELETE) y `altasDesdePadre`.
  - `altasDesdePadre` sale de los POST a `/Padre({Id})/Navegacion` del contrato. Ej.: Servicio desde `Automoviles(k)/ServiciosReparadores`, vinculado por `Vehiculo`.
  - `auth.permisos()` (signal computado de `AuthService`) da:
    - `puedeCrear(set)`: suelto o desde un padre; boton "Nuevo".
    - `puedeModificar(set)`: Editar, Agregar y Quitar.
    - `puedeBorrar(set)`: Eliminar.
    - `altaDesdePadre(set)`: el alta a usar cuando no puede crear suelto.
  - El formulario devuelve `SinAcceso` si no hay permiso para crear o modificar.
  - No hardcodear roles por entidad en el front: la fuente es la matriz de la API (`PoliticaAccesoEntidades`).
- **Cada Usuario ve solo lo suyo**: lo resuelve la API, con filtros globales por cuenta. Las listas, detalles y selectores ya vienen filtrados; lo ajeno responde 404. El front no filtra por dueno.
- **Alta desde el padre en el formulario**: si la cuenta no puede crear suelto pero si desde un padre (un Usuario creando un Servicio, Mantenimiento o Telefono):
  - La relacion con el padre se vuelve **obligatoria** y solo ofrece ese set.
  - El alta va a `POST /Padre(k)/Navegacion` (`crearDesde` en `injectSaveEntity`, `crearDesdePadre` en `src/api/references.ts`), con las demas relaciones en el mismo cuerpo.
- **Relaciones con personas** para quien no es administrador:
  - El dueno de un Automovil no se elige: la API lo asigna al crearlo.
  - Las que apuntan a una persona (ej. `Telefono.Persona`) se limitan a `Usuarios`, que para el solo es el mismo.
- Menu:
  - El Administrador ve todo (`MENU`) mas "Administracion → Cuentas" (`/administracion/cuentas`).
  - El rol Usuario ve "Mis datos", con las entidades que puede crear o modificar (sin `Usuarios`), y "Mi perfil" (`/usuarios/<usuarioId>`) si la cuenta esta vinculada. Los catalogos los consulta en lectura desde relaciones y selectores.
- Avisos del layout:
  - Si `debeCambiarPassword` es verdadero (cuenta inicial, alta o restablecimiento por un admin), invita a cambiar la contrasena.
  - Si una cuenta de rol Usuario no tiene persona vinculada, avisa que no va a ver datos propios.
- Los proximos mantenimientos (`GET /mantenimientos-proximos`, fuera de OData) usan el generado `injectListProximosMantenimientos`, en `src/features/inicio/proximos-mantenimientos-card/`. La API calcula y ordena; el front solo filtra los que estan al dia. Para conservar una ruta nueva fuera de `/simaveh` hay que sumarla a `keepPath` (`openapi/transform.ts`) y al proxy de `proxy.conf.mjs`.
- Las cuentas (`/auth/cuentas`) usan lo que genera orval (`injectListCuentas`, `injectCreateCuenta`, `injectUpdateCuenta`, `injectRestablecerPassword`, `injectDeleteCuenta`).
  - La persona vinculada es un `Usuario` del dominio (`usuarioId`).
  - Con rol Usuario es **obligatoria**: se elige una existente o se crea una nueva en el mismo paso (`nuevoUsuario`: nombre, apellido, documento).

**Las pantallas son genericas y se arman desde la metadata.** No hay una feature por entidad.

- Rutas (`src/app/app.routes.ts`): `/:slug`, `/:slug/nueva`, `/:slug/:id` y `/:slug/:id/editar`. El slug es el entity set en kebab-case (`CategoriasMarca` → `/categorias-marca`). Todas se cargan en diferido (`loadComponent`).
  - `:slug` carga `features/entities/entities.routes.ts` con `loadChildren`, protegido por el `canMatch` `entidadValida` (`data/entidad-ruta.ts`): un slug que no es una entidad o una clave invalida (`/marcas/abc`) no coincide y cae en `**` ("Pagina no encontrada"), sin pedir nada a la API.
  - Los resolvers de `entities.routes.ts` entregan `definition` (la `EntityDefinition`) y `entityKey` (la clave tipada) como `input.required()` de las pantallas (`withComponentInputBinding`). Las pantallas no resuelven el slug ni tienen rama "no encontrada".
  - `RecrearAlCambiarParametros` (`src/app/reuso-rutas.ts`) vuelve a crear el componente si cambian los parametros (otra entidad u otro id), como hacia el `key` de React. Si solo cambian los query params, el componente se reutiliza.
- Menu: se arma con `MENU` (registry), agrupado segun `group` de `config.ts`.
- `src/entities/config.ts` es lo unico que se escribe a mano por entidad:
  - `singular`, `plural`, `femenino` (para "Nuevo"/"Nueva") y `group`.
  - Opcionales: `listColumns`, `searchFields`, `defaultSort` y `tituloComo` (`'patente'`: el titulo del detalle como placa).
  - `TYPE_DISPLAY_FIELDS`: como se muestra una entidad cuando aparece como relacion o en un selector.
  - `CAMPOS_SIN_MILES`: campos numericos que no son cantidades (`Id`, `AnioFabricacion`, `NumeroCalle`), sin separador de miles en listado, detalle y formulario.
  - `FIELD_LABELS`: etiquetas que no salen bien al separar el PascalCase. Las demas se humanizan con tildes (diccionario `WORDS` en registry).
  - `satisfies Record<EntitySet, EntityConfig>` hace que falle la compilacion si aparece un entity set nuevo sin configurar.
- Lista:
  - Busqueda (`src/entities/busqueda.ts`, aparte de `registry.ts` para no sumar `date-fns` al bundle inicial del menu): `contains` sobre los campos de texto propios y sobre los campos de presentacion de cada relacion simple (`displayFieldsOf`), `eq` en los numericos si el texto es un entero, y el rango del dia en los de fecha si es `dd/mm/aaaa`. Una relacion a un tipo abstracto lleva un cast por tipo concreto (`Vehiculo/<MODEL_NAMESPACE>.Automovil/Patente`): el campo puede no estar en el tipo base. `MODEL_NAMESPACE` lo emite `gen-entity-metadata.ts`. Los selectores (`EntitySelect`) usan `searchFilter` de `registry.ts`: solo texto propio e `Id`.
  - Orden por columna, paginacion y `$expand` de las relaciones simples.
  - **Filas por pagina**: las opciones que entran en una respuesta de la API (`tamaniosPagina(TAMANIO_PAGINA_API)`, hoy 10 y 25). `TAMANIO_PAGINA_API` sale de `x-simaveh-tamanio-pagina` del contrato (el menor de todas las colecciones); con el mismo valor se limitan el selector, las colecciones del detalle y las tandas de Cuentas. **No escribir el 25 a mano**: un pedido con `$top` mayor recibe solo esa cantidad y la pagina siguiente salteria registros.
  - **El estado vive en la URL** (`injectEstadoListado`): `?q=&pagina=&tam=&orden=-Campo`. Se conserva al volver del detalle y funciona con atras/adelante.
  - `mat-paginator` cuenta las paginas desde 0 y la URL desde 1: la conversion se hace en `entity-list-page`. Sus textos (`PaginadorEs`) se proveen en `entities.routes.ts`, no en `app.config.ts`, para que el paginador no entre en el bundle inicial.
  - El input escribe la URL directo (reemplazando la entrada del historial) y la consulta aplica el texto con debounce.
  - Cambiar busqueda, filas u orden vuelve a la pagina 1. No escribir la URL dentro de un `computed`.
  - El estado del listado viaja al detalle en `history.state` (`[state]` del `routerLink`), para que "Volver" lo restaure.
  - La primera columna es un link al detalle (teclado, abrir en otra pestaña); el click en la fila tambien navega.
- Detalle:
  - Campos y relaciones simples, con link al detalle de la relacionada.
  - Una tarjeta por coleccion (`mat-list` + `mat-paginator`), con agregar y quitar segun `canAdd` y `canRemove`.
- Formulario:
  - Las reglas salen **todas del contrato** (la API publica las de sus validadores; no escribir reglas por entidad a mano). Estan en `entity-form-body/reglas.ts` (logica pura, con tests). El schema zod de cada campo: `nullable` → opcional; `min`/`max` (`minExclusive`/`maxExclusive` = `exclusiveMinimum`/`exclusiveMaximum` del contrato, "Tiene que ser mayor que"); `maxLength`/`minLength`; enums. Las reglas entre campos (`comparaciones` de cada campo, de `x-simaveh-comparaciones`, y `alMenosUno` de la entidad, de `x-simaveh-al-menos-uno`) se agregan con `validate()` de Signal Forms, fuera del schema zod: un refine del objeto no corre mientras otro campo tenga un error de tipo. "Al menos uno" muestra el error en el primero de sus campos.
  - Signal Forms: `form(modelo, p => validateStandardSchema(p, schema), { submission: { action } })` con `[formRoot]` en el `<form>`: al enviar marca todos los campos y ejecuta la accion solo si son validos. Se suma `required()` en los obligatorios (el atributo `[required]` no se puede poner junto a `[formField]`). Al enviar se usa `schema.parse(...)` para obtener los valores transformados (trim, `''` → `null`).
  - **`[formField]` va siempre sobre el `matInput`** (o el `mat-select`, `mat-slide-toggle`, ...), nunca sobre un componente que lo envuelva: asi el error, el asterisco y el borde rojo los maneja Material. Los errores se ven al salir del campo (default de Material), con `<mat-error>{{ mensajeError(campo) }}</mat-error>` (`src/shared/forms/mensaje-error.ts`).
  - Inputs por tipo: `matInput`, `matInput` con la directiva `appNumero` (formato es-AR; no usar `type="number"`, que leeria `1.234` como 1,234), `mat-slide-toggle`, `mat-select` de enum y `matInput type="datetime-local"`.
  - Las relaciones obligatorias usan `required()` como cualquier campo: el padre en un alta desde el padre, la persona de una cuenta de rol Usuario y las ya asignadas en una edicion (por diseño no se vacian: no hay DELETE).
  - Las fechas viven en el modelo como texto local (`''` si estan vacias) y se convierten con `isoALocal` / `localAIso` (`src/lib/fechas.ts`). Se mandan en ISO con zona horaria.
  - La clave de texto solo se carga en el alta.
  - Las relaciones simples asignables son parte del modelo del formulario (`{ campos, relaciones }`) y se eligen con `EntitySelect`, que recibe el campo (`[field]`) y lo enlaza a su autocompletado (busqueda remota, `requireSelection`; en tipos abstractos se elige primero el set).
  - `injectSaveEntity` hace un solo pedido (POST, PATCH o alta desde el padre) con los campos y las relaciones que cambiaron como `@odata.bind`. Si falla, no se guardo nada y el formulario muestra el error.
- Personalizar una entidad puntual:
  - Primero probar con `config.ts`.
  - Si no alcanza, crear una pagina propia en `src/features/<entidad>/` y registrar una ruta especifica (`/marcas/...`) antes de `:slug` en `src/app/app.routes.ts` (o, si es una subpantalla generica, en `entities.routes.ts`).
  - Reutilizar las funciones de `features/entities/data/entity-queries.ts` o las de orval.
- Funciones genericas (`injectEntityList`, `injectEntity`, `injectNavigationCollection`, `injectSaveEntity`, `injectDeleteEntity`, `injectCollectionReference`, en `entity-queries.ts`): reciben getters (`() => this.set()`), asi reaccionan a los inputs; usan `ENTITY_API` (funciones de orval) con query keys en el formato de orval (la URL). Asi `invalidateEntitySet` invalida tanto lo generico como lo generado.
- Despues de una mutacion: llamar a `invalidateEntitySet` (las funciones genericas ya lo hacen, con `invalidarEscritura`: invalidan tambien los sets que la API modifica como efecto, por ejemplo `Automoviles` al guardar un servicio reparador porque sube su kilometraje, y los proximos mantenimientos) y mostrar una notificacion (`Notificaciones.show(mensaje)`, `src/core/notificaciones.ts`, sobre el snackbar de Material).
- Errores y carga: usar `PageLoader` y `ApiErrorAlert`, no reinventarlos.
- Encabezado de cada pantalla con `PageHeader` (titulo, migas y acciones). Textos con genero con `textoNuevo` y `concordar` (registry), no con `femenino ? 'a' : 'o'`.
- **Organizacion** (pedido del usuario; es la recomendada por Angular 22):
  - **Sin `NgModule`**: todo es standalone. El equivalente de un "modulo" es la carpeta de la feature y, si tiene varias rutas, su `*.routes.ts` cargado con `loadChildren` (ej. `entities.routes.ts`).
  - Por responsabilidad, no por tipo: `core/` (servicios de toda la app), `layout/` (cascara), `shared/ui` y `shared/forms` (reutilizables sin logica de negocio), `features/<feature>/` (pantallas y sus piezas). `entities/` y `lib/` son TS puro.
  - **Una carpeta por componente**, como la que crea `ng g c`: `nombre/nombre.ts` con `templateUrl: './nombre.html'` y `styleUrl: './nombre.css'` (kebab-case). Un componente por archivo; nada de `template`/`styles` en linea, ni en componentes chicos. Si no hay estilos propios, no se crea el `.css`. Lo que comparten dos componentes va a un `.ts` suelto en la feature (ej. `refrescar-cuentas.ts`); la logica de datos de una feature, en `data/`.
- **Plantillas sin logica**: lo que se muestra se arma en `computed` (modelos de vista: filas, campos, links ya resueltos) y la plantilla solo lo lee. No llamar desde la plantilla a funciones que formatean o arman arrays (se ejecutan en cada deteccion de cambios), ni exponer helpers del registry como propiedades del componente.
- Enlaces activos del menu con `routerLinkActive` (no se calcula a mano).
- Componentes standalone con `ChangeDetectionStrategy.OnPush`, `input()`/`output()`/`model()`, `inject()` y control flow (`@if`, `@for`). Estado local con signals; nada de `NgModule` ni zone.js.
- **Usar el comportamiento por defecto de Material antes que un control propio** (decision del usuario, 0.9.0): no envolver sus controles, ni cambiar su forma, posicion o momento de validacion para imitar otro diseno. Un control propio se justifica solo si Material no lo trae o si evita un error de datos (ej. `appNumero`).
- UI con componentes de Angular Material. Evitar CSS propio salvo que haga falta: para el layout usar las utilidades de `src/styles.scss` (`.stack`, `.group-between`, `.group-end`, `.grid-2`, `.grid-2-md`, `.tenue`, `.texto-chico`, `.boton-peligro`, `table.tabla`). Material no trae alertas ni insignias de texto: usar `app-alert` y `app-badge`.
- Boton con una accion en curso: `[showProgress]` de `matButton` con un `mat-progress-spinner progressIndicator` adentro. El icono de un `matButton` lleva `matButtonIcon`.
- Diálogos con `MatDialog`; para confirmar una accion destructiva, `ConfirmarDialog` (`src/shared/ui/confirmar-dialog/`). El ancho por defecto de los dialogos (440 px) esta en `app.config.ts` (`MAT_DIALOG_DEFAULT_OPTIONS`): no repetirlo al abrirlos.
- **Estetica** (spec 02, "Estetica"): Barlow, primario petroleo (paleta generada con `ng g @angular/material:theme-color --primary-color=#1c5d78` en `src/styles/_theme-colors.scss`) y defaults en `app.config.ts` (`mat-form-field` con contorno, `mat-card` con borde: no repetirlos). Los colores de estado son variables CSS (`--estado-rojo`, ...) con `light-dark()`. La placa de la patente es el unico elemento "de marca".
- **Modo claro / oscuro**: `ColorScheme` (`src/core/color-scheme.ts`) pone `color-scheme` en `<html>` y el tema usa `theme-type: color-scheme`. La clave de `localStorage` sigue siendo `mantine-color-scheme-value`, para conservar la eleccion de la version anterior; `index.html` la aplica antes de arrancar.
- **Iconos**: Tabler, importados de a uno con export default (`import IconPlus from '@tabler/icons-angular/icons/IconPlus'`) y mostrados con `<tabler-icon [icon]="IconPlus" [size]="16" />` (`TablerIconComponent`). Decorativos con `aria-hidden`; si un boton solo tiene icono, `aria-label`.
- Prettier: comillas simples, ancho 120; las plantillas `.html` con el parser `angular`.

## Entorno local

- La API corre en `https://localhost:44340`, con el certificado de desarrollo de ASP.NET (autofirmado).
- En desarrollo `ng serve` hace de proxy de `/simaveh`, `/version`, `/auth` y `/mantenimientos-proximos` (`proxy.conf.mjs`) hacia `API_PROXY_TARGET` (de `.env`, ver `.env.example`), y `apiBaseUrl` de `src/environments/environment.ts` queda vacio.
- Para consultar la API directamente hace falta un token:
  ```bash
  TOKEN=$(curl -sk -X POST https://localhost:44340/auth/login -H "Content-Type: application/json" -d '{"usuario":"admin","password":"admin"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')
  curl -k -H "Authorization: Bearer $TOKEN" "https://localhost:44340/simaveh/Marcas?\$top=5&\$count=true"
  ```
- El codigo de la API esta en `C:\Users\alexh\source\repos\simaveh` (tiene su propio AGENTS.md).

## Skills

Los skills viven en `.agents/skills/<nombre>/`, compartidos con cualquier agente. En `.claude/skills/<nombre>/SKILL.md` hay solo un puntero con el mismo frontmatter, para que Claude Code los descubra.

| Skill (terceros)  | Cuándo                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `frontend-design` | Al crear o rediseñar pantallas: dirección visual, tipografía. Respetar Angular Material y evitar CSS propio (ver arriba). |
| `find-skills`     | Para buscar e instalar skills nuevos.                                                                                     |
| `grill-me`        | Solo a pedido del usuario: entrevista para afinar un plan o un diseño.                                                    |

**Skills de terceros**: se instalan con `npx skills` y quedan registrados (origen y commit) en `skills-lock.json`. El instalador crea `.claude/skills/<nombre>` como junction con ruta absoluta hacia `.agents/skills/<nombre>`. Git no las reconoce como enlaces (`core.symlinks=false`) y las trata como carpetas, así que se commitearía todo el contenido duplicado; además, la ruta absoluta se rompe en otro clon. **Después de instalar o actualizar**, reemplazar la junction por el puntero: borrarla con `cmd /c rmdir .claude\skills\<nombre>` (sin `/s`, para no tocar `.agents`) y crear `.claude/skills/<nombre>/SKILL.md` con el mismo frontmatter que el de `.agents` y el texto de puntero. Ver `grill-me` como ejemplo. No se editan a mano.

## Reglas para agentes

- **No escribir en la API local** (POST/PUT/PATCH/DELETE) sin permiso explicito del usuario: es su base de datos. Las lecturas (GET) estan permitidas. El login (`POST /auth/login`) no modifica datos y esta permitido, pero no hay que dejar cuentas de prueba creadas sin avisar.
- No commitear `.env` ni secretos. No hacer commit, tag ni push sin pedido del usuario.
- No correr `api:sync` si la API no esta levantada: fallaria sin modificar el archivo, pero no aporta nada.
- Ante una decision de dominio que el contrato no define (que campos mostrar, reglas de negocio, como asignar relaciones), preguntar en lugar de suponer.
- Para agregar una dependencia, preferir lo que ya esta en el stack.

## Versionado

- Se usa [Semantic Versioning](https://semver.org/lang/es/) en `package.json`. Version actual: **0.15.0** (contrato de la API 0.21.0, sesion con refresh token; requiere la API 0.21.0 o posterior), en desarrollo inicial (`0.y.z`).
  - MINOR: funcionalidad o recurso nuevo.
  - PATCH: correcciones.
  - `1.0.0`: cuando el front se considere estable.
- La version del front se muestra en el header (`import { version } from '../../package.json'` en `app-layout.ts`; el build solo incluye ese campo) junto a la de la API.
- `src/api/generated/` **se versiona en git** para que los diffs muestren los cambios de contrato. Se regenera y se commitea en el mismo commit que actualiza `openapi/simaveh.json`.
  - Los generados llevan un **encabezado fijo**, sin la version ni la descripcion de la API (`override.header` en `orval.config.ts`). Asi, un cambio de version o de descripcion de la API solo modifica `openapi/simaveh.json`, y el diff de los generados muestra unicamente cambios reales del contrato. No volver al encabezado por defecto de orval; lo mismo vale para el que escribe `scripts/gen-entity-metadata.ts`.
- **Fin de linea**: `.gitattributes` fija LF (`* text=auto eol=lf`), igual que Prettier y orval, asi no aparecen avisos LF/CRLF ni archivos "modificados" sin cambios.
- **Bundle**: Angular CLI no separa dependencias en chunks manuales. Las pantallas se cargan en diferido y el dialogo de cambio de contrasena con `import()`. `angular.json` tiene budgets (bundle inicial: aviso en 1 MB, error en 1,5 MB).

## Pendientes conocidos

La lista completa esta en [specs/pendientes.md](specs/pendientes.md). Los que mas afectan al trabajo con el codigo:

- Las escrituras del CRUD generico se prueban con la suite `simaveh-e2e` (repositorio hermano; `npm test` levanta su propia base, API y front, sin tocar los de desarrollo). Guarda en 9 de las 33 entidades y en las cuentas; en las demas solo abre y cancela los formularios.
- Tests: hay de la logica pura (Vitest via `ng test`); faltan los de componentes (`TestBed`).
