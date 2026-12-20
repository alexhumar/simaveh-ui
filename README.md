# simaveh-ui

Front-End para la API SiMaVeh (registro de mantenimientos vehiculares).

Vue 3 (Vite) + TypeScript, Reka UI + CSS propio (UI), TanStack Query para Vue (estado del servidor), zod (formularios).

> Esta version (0.10.0, rama `prueba-conceptual-vue-d`) es una **prueba conceptual**: el mismo front, reescrito de Angular a Vue con un diseño propio.

El cliente HTTP (tipos + composables `use*` de TanStack Query sobre `fetch`) se **genera** con [orval](https://orval.dev) a partir del contrato OpenAPI de la API.

La especificacion funcional de la interfaz (pantallas, flujos, permisos, decisiones y pendientes) esta en [specs/](specs/README.md). La del dominio y la API, en el repositorio de la API (`simaveh/specs/`).

## Puesta en marcha

```bash
npm install
cp .env.example .env      # opcional: por defecto la API se espera en https://localhost:44340
npm run dev               # regenera el cliente y levanta Vite en http://localhost:5173
```

En desarrollo Vite hace de proxy de `/simaveh`, `/version`, `/auth` y `/mantenimientos-proximos` hacia la API (`VITE_API_PROXY_TARGET`, ver `vite.config.ts`),
asi no hay problemas de CORS ni con el certificado autofirmado de ASP.NET.

## Acceso

Requiere la API 0.12.1 o posterior, que exige iniciar sesion. Al arrancar por primera vez, la API crea la cuenta
**`admin` / `admin`**. Conviene cambiar esa contrasena desde el menu de la cuenta; la app lo recuerda con un aviso.

- **Administrador**: gestiona todas las entidades y las cuentas (Administracion → Cuentas).
- **Usuario**: ve y gestiona solo lo suyo (sus automoviles, servicios, mantenimientos, telefonos y su perfil). El resto (catalogos, monedas, geografia, talleres) lo ve en modo lectura. La cuenta tiene que estar vinculada a una persona.

Que puede hacer cada rol lo define la API y viene en el contrato (`x-simaveh-roles`); el front solo adapta la interfaz.

## Contrato OpenAPI

| Archivo / script       | Que hace                                                                                                                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `openapi/simaveh.json` | Contrato de la API, versionado en el repo.                                                                                                                                                                    |
| `npm run api:sync`     | Lo vuelve a descargar desde la API (`OPENAPI_URL`, por defecto `https://localhost:44340/openapi.json`).                                                                                                       |
| `npm run api:gen`      | Genera `src/api/generated/`: cliente con orval y metadata de entidades con `scripts/gen-entity-metadata.ts`. Se ejecuta solo antes de `dev` y `build`.                                                        |
| `openapi/transform.ts` | Ajusta el contrato antes de generar: descarta endpoints de propiedades sueltas/`$value`/`$count`, acorta nombres (`SiMaVeh.Domain.Models.Marca` -> `Marca`), entrecomilla claves de texto (`Monedas('ARS')`). |

Flujo cuando cambia la API: `npm run api:sync && npm run api:gen && npm run typecheck`; los errores de TypeScript marcan lo que hay que adaptar.

**No editar `src/api/generated/`**: se regenera.

### Nombres de las funciones generadas

- CRUD del entity set: `useListMarca`, `useGetMarca`, `useCreateMarca`, `useUpdateMarca` (PATCH), `useReplaceMarca` (PUT), `useDeleteMarca`.
- Navegaciones y referencias, prefijadas con el set: `useMarcasListCategorias`, `useMarcasCreateRef`, `useMarcasDeleteRef`.
- Las funciones sin `use` (`listMarca(params)`) hacen el pedido directo y devuelven una promesa.

## Estructura

```
src/
  api/                   cliente HTTP: mutator de orval, operaciones $ref y cliente generado (no editar generated/)
  entities/              metadata + presentacion de cada entidad (config.ts, a mano) y helpers
  lib/                   helpers puros: OData, fechas, numeros, patentes
  app/                   arranque: componente raiz, rutas, QueryClient
  core/                  estado de toda la app: sesion y permisos, notificaciones, modo claro/oscuro
  layout/                cascara: menu lateral, barra superior, menu de la cuenta
  shared/ui, shared/forms  componentes reutilizables (botones, dialogos, avisos, paginador...) y controles de formulario
  features/              pantallas por area: inicio, auth, cuentas y entities (CRUD generico)
  styles/base.css        sistema visual: colores, tipografia y clases compartidas
```

Cada componente es un archivo `.vue` con su logica, su plantilla y sus estilos. Las pantallas se cargan en diferido.

Las 33 entidades usan las mismas pantallas, armadas desde la metadata generada del contrato (campos, tipos y relaciones asignables).
Para cambiar como se muestra una entidad, editar `src/entities/config.ts`. Mas detalle en [AGENTS.md](AGENTS.md).

## Scripts

`dev` (Vite), `build`, `preview`, `typecheck` (`vue-tsc`, plantillas incluidas), `lint` (oxlint), `test` (Vitest), `format` (prettier), `api:sync`, `api:gen`.
