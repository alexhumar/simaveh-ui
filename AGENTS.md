# AGENTS.md

Guia para agentes de IA (y personas) que trabajan en este repositorio. Complementa al [README](README.md): aca va lo que no se deduce leyendo el codigo.

## Proyecto

Front-End de **SiMaVeh**, API REST **OData** (ASP.NET) para administrar y registrar mantenimientos vehiculares.

Stack: React 19, Vite 8, TypeScript 7, Mantine 9 (UI), Tabler Icons (`@tabler/icons-react`), Barlow (`@fontsource/barlow`), TanStack Query 5 (estado del servidor), React Router 7, react-hook-form + zod 4 (formularios), axios, orval (generacion del cliente), Vitest, oxlint, Prettier.

Idioma: la UI, los mensajes y los comentarios estan en **espanol**. Los nombres de entidades y propiedades respetan los de la API (`Marca`, `Nombre`, `ServicioReparador`, ...).

## Comandos

| Comando             | Uso                                                           |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Regenera el cliente y levanta Vite en http://localhost:5173   |
| `npm run build`     | Regenera el cliente, type-check y build de produccion         |
| `npm run typecheck` | `tsc -b` (app + archivos de configuracion)                    |
| `npm run lint`      | oxlint                                                        |
| `npm run test`      | Vitest (logica pura: `src/**/*.test.ts`)                      |
| `npm run format`    | Prettier                                                      |
| `npm run api:sync`  | Descarga el contrato desde la API (requiere la API levantada) |
| `npm run api:gen`   | Genera `src/api/generated/` (orval + metadata de entidades)   |

**Para validar un cambio**: `npm run typecheck && npm run lint && npm run test && npm run build`. Los tests cubren la logica pura (registry, odata, http, estado del listado, patente); todavia no hay tests de componentes. Ademas, revisar que las specs reflejen el cambio (seccion siguiente).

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
| `src/api/generated/endpoints/<set>/<set>.ts` | Funciones y hooks de React Query por entity set (orval)                                                                                                                    |
| `src/api/generated/model/`                   | Tipos de las entidades (orval)                                                                                                                                             |
| `src/api/generated/entities.ts`              | `EntitySet`, `ENTITY_SETS` y `ENTITY_METADATA`: campos con tipo, clave, enums, navegaciones con sus sets destino y si se pueden asignar (`scripts/gen-entity-metadata.ts`) |
| `src/api/generated/entity-api.ts`            | `ENTITY_API`: mapa set → funciones CRUD de orval (`list`, `get`, `create`, `update`, `remove`)                                                                             |

`entities.ts` y `entity-api.ts` van separados para que el menu y las rutas no carguen todo el cliente.

Nombres de los hooks generados:

- CRUD del entity set, sin prefijo: `useListMarca`, `useGetMarca`, `useCreateMarca`, `useUpdateMarca` (PATCH), `useReplaceMarca` (PUT), `useDeleteMarca`.
- Navegaciones y referencias, con el set como prefijo: `useMarcasListCategorias`, `useMarcasCreateRef`, `useMarcasDeleteRef`.
- Las query keys son la URL: `['/simaveh/Marcas', params]`, `['/simaveh/Marcas(1)']`.

## Particularidades de la API (OData)

- Las colecciones aceptan `$filter`, `$top`, `$skip`, `$count`, `$orderby`, `$select` y `$expand`. Las listas se mandan separadas por coma; eso lo resuelve `src/api/http.ts`.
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
src/
  api/http.ts            instancia axios usada por orval (mutator)
  api/references.ts      operaciones $ref genericas y raiz del servicio
  api/generated/         cliente y metadata generados (no editar)
  app/                   providers (Mantine, Dates, React Query, AuthProvider) y router
  auth/                  sesion: token (session.ts), AuthProvider, useAuth/usePermisos, RequireAuth
  components/            layout (AppLayout), PageHeader, QueryState (PageLoader, ApiErrorAlert), Logo, Patente,
                         menuIcons (icono por grupo), ColorSchemeToggle, NotFound, SinAcceso
  entities/types.ts      tipos de la metadata y de EntityApi
  entities/config.ts     presentacion por entidad (a mano)
  entities/registry.ts   une metadata + config; helpers de textos, claves, busqueda y formato
  features/entities/     CRUD generico: lista, detalle, formulario, EntitySelect, RelationCollection, hooks
  features/inicio/       pagina de inicio
  features/auth/         login, menu de cuenta, cambio de contrasena
  features/cuentas/      administracion de cuentas (solo Administrador)
  lib/odata.ts           helpers OData
  lib/patente.ts         formato de patentes para mostrar
```

### Sesion y permisos

- La API exige un token JWT en todo, salvo `POST /auth/login`, `/version` y el contrato. El login es por **usuario** (no email). La API crea al iniciar la cuenta `admin` / `admin` si no hay ningun administrador.
- `src/auth/session.ts` guarda `{ token, expiraEn }` en `localStorage`. El interceptor de `src/api/http.ts` agrega `Authorization: Bearer` a cada pedido.
- Ante un 401 de un pedido con token, se cierra la sesion (`invalidarSesion`) y `RequireAuth` manda al login con `?volver=<ruta>`. Solo pasa si el token rechazado es el vigente o si ya no queda ninguno: un pedido que salio con un token ya reemplazado no cierra la sesion nueva.
- `AuthProvider` valida el token guardado con `GET /auth/me` al iniciar. Expone `login`, `logout` y `actualizarSesion`, y vacia la cache de React Query al cambiar de cuenta. `useAuth()` da la cuenta (`roles`, `usuarioId`, `debeCambiarPassword`).
- **Varias pestañas**: `AuthProvider` escucha el evento `storage` (`escucharOtrasPestanas`). Si otra pestaña cierra sesion, se cierra en todas; si inicia sesion o la renueva, las demas leen la cuenta con el token nuevo.
- El rol de administrador se compara con `CuentaRolesItem.Administrador`, el enum generado del contrato, no con un string escrito a mano.
- El token lleva el security stamp de la cuenta (API 0.9.1 o posterior). Si un administrador bloquea, borra o cambia el rol de la cuenta, o le restablece la contrasena, el proximo pedido responde 401 y la sesion se cierra sola, sin esperar al vencimiento.
- Cambiar la contrasena propia (`POST /auth/cambiar-password`) invalida el token actual: la API responde con una `RespuestaLogin` nueva y `CambiarPasswordModal` la guarda con `actualizarSesion`, sin cerrar la sesion.
- **Permisos por operacion, derivados del contrato** (`x-simaveh-roles`):
  - La metadata de cada entidad trae `rolesAlta` (POST /Set), `rolesModificacion` (PATCH, vale tambien para `$ref`), `rolesBaja` (DELETE) y `altasDesdePadre`.
  - `altasDesdePadre` sale de los POST a `/Padre({Id})/Navegacion` del contrato. Ej.: Servicio desde `Automoviles(k)/ServiciosReparadores`, vinculado por `Vehiculo`.
  - `usePermisos()` da:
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
- Los proximos mantenimientos (`GET /mantenimientos-proximos`, fuera de OData) usan el hook generado `useListProximosMantenimientos`, en `src/features/inicio/ProximosMantenimientosCard.tsx`. La API calcula y ordena; el front solo filtra los que estan al dia. Para conservar una ruta nueva fuera de `/simaveh` hay que sumarla a `keepPath` (`openapi/transform.ts`) y al proxy de `vite.config.ts`.
- Las cuentas (`/auth/cuentas`) usan los hooks que genera orval (`useListCuentas`, `useCreateCuenta`, `useUpdateCuenta`, `useRestablecerPassword`, `useDeleteCuenta`).
  - La persona vinculada es un `Usuario` del dominio (`usuarioId`).
  - Con rol Usuario es **obligatoria**: se elige una existente o se crea una nueva en el mismo paso (`nuevoUsuario`: nombre, apellido, documento).

**Las pantallas son genericas y se arman desde la metadata.** No hay una feature por entidad.

- Rutas: `/:slug`, `/:slug/nueva`, `/:slug/:id` y `/:slug/:id/editar`. El slug es el entity set en kebab-case (`CategoriasMarca` → `/categorias-marca`). Todas se cargan en diferido.
- Menu: se arma con `MENU` (registry), agrupado segun `group` de `config.ts`.
- `src/entities/config.ts` es lo unico que se escribe a mano por entidad:
  - `singular`, `plural`, `femenino` (para "Nuevo"/"Nueva") y `group`.
  - Opcionales: `listColumns`, `searchFields`, `defaultSort` y `tituloComo` (`'patente'`: el titulo del detalle como placa).
  - `TYPE_DISPLAY_FIELDS`: como se muestra una entidad cuando aparece como relacion o en un selector.
  - `FIELD_LABELS`: etiquetas que no salen bien al separar el PascalCase. Las demas se humanizan con tildes (diccionario `WORDS` en registry).
  - `satisfies Record<EntitySet, EntityConfig>` hace que falle la compilacion si aparece un entity set nuevo sin configurar.
- Lista:
  - Busqueda: `contains` sobre los campos de texto, o `Id eq n` si el texto es numerico.
  - Orden por columna, paginacion y `$expand` de las relaciones simples.
  - **El estado vive en la URL** (`useEstadoListado`): `?q=&pagina=&tam=&orden=-Campo`. Se conserva al volver del detalle y funciona con atras/adelante.
  - El input escribe la URL directo (reemplazando la entrada del historial) y la consulta aplica el texto con debounce.
  - Cambiar busqueda, filas u orden vuelve a la pagina 1. No escribir la URL durante el render.
  - La primera columna es un link al detalle (teclado, abrir en otra pestaña); el click en la fila tambien navega.
- Detalle:
  - Campos y relaciones simples, con link al detalle de la relacionada.
  - Una tarjeta por coleccion, paginada, con agregar y quitar segun `canAdd` y `canRemove`.
- Formulario:
  - El schema zod se arma desde los campos: `nullable` → opcional; `min`/`max`; enums.
  - Inputs por tipo: texto, numero, switch, select de enum y `DateTimePicker`. Las fechas se mandan en ISO con zona horaria.
  - La clave de texto solo se carga en el alta.
  - Las relaciones simples asignables se eligen con `EntitySelect` (busqueda remota; en tipos abstractos se elige primero el set).
  - `useSaveEntity` hace POST o PATCH y despues los `PUT $ref` de las relaciones que cambiaron. Si falla un `$ref` despues de un alta, navega a la edicion del registro creado y avisa que relacion falto.
- Personalizar una entidad puntual:
  - Primero probar con `config.ts`.
  - Si no alcanza, crear una pagina propia en `src/features/<entidad>/` y registrar una ruta especifica (`/marcas/...`) antes de `:slug` en `src/app/router.tsx`.
  - Reutilizar los hooks de `features/entities/hooks.ts` o los de orval.
- Hooks genericos (`useEntityList`, `useEntity`, `useNavigationCollection`, `useSaveEntity`, `useDeleteEntity`, `useCollectionReference`): usan `ENTITY_API` (funciones de orval) con query keys en el formato de orval (la URL). Asi `invalidateEntitySet` invalida tanto lo generico como lo generado.
- Despues de una mutacion: llamar a `invalidateEntitySet` (los hooks genericos ya lo hacen, con `invalidarEscritura`: invalidan tambien los sets que la API modifica como efecto, por ejemplo `Automoviles` al guardar un servicio reparador porque sube su kilometraje, y los proximos mantenimientos) y mostrar una notificacion (`@mantine/notifications`).
- Errores y carga: usar `PageLoader` y `ApiErrorAlert`, no reinventarlos.
- Encabezado de cada pantalla con `PageHeader` (titulo, migas y acciones). Textos con genero con `textoNuevo` y `concordar` (registry), no con `femenino ? 'a' : 'o'`.
- UI con componentes de Mantine. Evitar CSS propio salvo que haga falta.
- **Estetica** (spec 02, "Estetica"): Barlow, primario `petroleo` (paleta propia en `src/app/providers.tsx`) y defaults de componentes en el tema (`Card` con borde, `Modal` centrado: no repetirlos). La placa de la patente es el unico elemento "de marca".
- **Iconos**: Tabler, importados de a uno con export default (`import IconPlus from '@tabler/icons-react/icons/IconPlus'`), nunca desde `@tabler/icons-react` (salvo `import type`). Decorativos con `aria-hidden`; si un boton solo tiene icono, `aria-label`.
- Prettier: comillas simples, ancho 120.

## Entorno local

- La API corre en `https://localhost:44340`, con el certificado de desarrollo de ASP.NET (autofirmado).
- En desarrollo Vite hace de proxy de `/simaveh`, `/version`, `/auth` y `/mantenimientos-proximos` hacia `VITE_API_PROXY_TARGET`, y `VITE_API_BASE_URL` queda vacio (ver `.env.example`).
- Para consultar la API directamente hace falta un token:
  ```bash
  TOKEN=$(curl -sk -X POST https://localhost:44340/auth/login -H "Content-Type: application/json" -d '{"usuario":"admin","password":"admin"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')
  curl -k -H "Authorization: Bearer $TOKEN" "https://localhost:44340/simaveh/Marcas?\$top=5&\$count=true"
  ```
- El codigo de la API esta en `C:\Users\alexh\source\repos\simaveh` (tiene su propio AGENTS.md).

## Skills

Los skills viven en `.agents/skills/<nombre>/`, compartidos con cualquier agente. En `.claude/skills/<nombre>/SKILL.md` hay solo un puntero con el mismo frontmatter, para que Claude Code los descubra.

| Skill (terceros)              | Cuándo                                                                                                                      |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `vercel-react-best-practices` | Al escribir, revisar o refactorizar componentes React. Las reglas de Next.js y de servidor no aplican: es una SPA con Vite. |
| `frontend-design`             | Al crear o rediseñar pantallas: dirección visual, tipografía. Respetar Mantine y evitar CSS propio (ver arriba).            |
| `find-skills`                 | Para buscar e instalar skills nuevos.                                                                                       |
| `grill-me`                    | Solo a pedido del usuario: entrevista para afinar un plan o un diseño.                                                      |

**Skills de terceros**: se instalan con `npx skills` y quedan registrados (origen y commit) en `skills-lock.json`. El instalador crea `.claude/skills/<nombre>` como junction con ruta absoluta hacia `.agents/skills/<nombre>`. Git no las reconoce como enlaces (`core.symlinks=false`) y las trata como carpetas, así que se commitearía todo el contenido duplicado; además, la ruta absoluta se rompe en otro clon. **Después de instalar o actualizar**, reemplazar la junction por el puntero: borrarla con `cmd /c rmdir .claude\skills\<nombre>` (sin `/s`, para no tocar `.agents`) y crear `.claude/skills/<nombre>/SKILL.md` con el mismo frontmatter que el de `.agents` y el texto de puntero. Ver `grill-me` como ejemplo. No se editan a mano.

## Reglas para agentes

- **No escribir en la API local** (POST/PUT/PATCH/DELETE) sin permiso explicito del usuario: es su base de datos. Las lecturas (GET) estan permitidas. El login (`POST /auth/login`) no modifica datos y esta permitido, pero no hay que dejar cuentas de prueba creadas sin avisar.
- No commitear `.env` ni secretos. No hacer commit, tag ni push sin pedido del usuario.
- No correr `api:sync` si la API no esta levantada: fallaria sin modificar el archivo, pero no aporta nada.
- Ante una decision de dominio que el contrato no define (que campos mostrar, reglas de negocio, como asignar relaciones), preguntar en lugar de suponer.
- Para agregar una dependencia, preferir lo que ya esta en el stack.

## Versionado

- Se usa [Semantic Versioning](https://semver.org/lang/es/) en `package.json`. Version actual: **0.7.0** (revision de calidad y estetica propia; requiere la API 0.12.0 o posterior), en desarrollo inicial (`0.y.z`).
  - MINOR: funcionalidad o recurso nuevo.
  - PATCH: correcciones.
  - `1.0.0`: cuando el front se considere estable.
- La version del front se muestra en el header (`__APP_VERSION__`, inyectada por Vite desde `package.json`) junto a la de la API.
- `src/api/generated/` **se versiona en git** para que los diffs muestren los cambios de contrato. Se regenera y se commitea en el mismo commit que actualiza `openapi/simaveh.json`.
  - Los generados llevan un **encabezado fijo**, sin la version ni la descripcion de la API (`override.header` en `orval.config.ts`). Asi, un cambio de version o de descripcion de la API solo modifica `openapi/simaveh.json`, y el diff de los generados muestra unicamente cambios reales del contrato. No volver al encabezado por defecto de orval; lo mismo vale para el que escribe `scripts/gen-entity-metadata.ts`.
- **Fin de linea**: `.gitattributes` fija LF (`* text=auto eol=lf`), igual que Prettier y orval, asi no aparecen avisos LF/CRLF ni archivos "modificados" sin cambios.
- **Bundle**: `vite.config.ts` separa las dependencias en chunks propios (`react`, `mantine`, `tanstack`, `formularios`, `utilidades`, `iconos`) con `build.rolldownOptions.output.codeSplitting`. Las pantallas se cargan en diferido y `formularios` (zod, react-hook-form) solo con ellas.

## Pendientes conocidos

La lista completa esta en [specs/pendientes.md](specs/pendientes.md). Los que mas afectan al trabajo con el codigo:

- Las escrituras (alta, edicion, baja, `$ref`) del CRUD generico todavia no se probaron contra la API real. Las lecturas de las 33 entidades si.
- Tests: hay de la logica pura (Vitest, entorno node); faltan los de componentes (Testing Library).
