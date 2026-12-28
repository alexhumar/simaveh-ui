# simaveh-ui

Front-End para la API SiMaVeh (registro de mantenimientos vehiculares).

Angular 22 (Angular CLI) + TypeScript, Angular Material (UI), TanStack Query para Angular (estado del servidor), Signal Forms + zod (formularios).
El cliente HTTP (tipos + funciones `inject*` de TanStack Query sobre `HttpClient`) se **genera** con [orval](https://orval.dev) a partir del contrato OpenAPI de la API.

La especificacion funcional de la interfaz (pantallas, flujos, permisos, decisiones y pendientes) esta en [specs/](specs/README.md). La del dominio y la API, en el repositorio de la API (`simaveh/specs/`).

## Puesta en marcha

```bash
npm install
cp .env.example .env      # opcional: por defecto la API se espera en https://localhost:44340
npm run dev               # regenera el cliente y levanta ng serve en http://localhost:5173
```

En desarrollo `ng serve` hace de proxy de `/simaveh`, `/version`, `/auth` y `/mantenimientos-proximos` hacia la API (`API_PROXY_TARGET`, ver `proxy.conf.mjs`),
asi no hay problemas de CORS ni con el certificado autofirmado de ASP.NET.

## Acceso

Requiere la API 0.21.0 o posterior (desde la 0.12.1, la API exige iniciar sesion). Al arrancar por primera vez, la API crea la cuenta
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

- CRUD del entity set: `injectListMarca`, `injectGetMarca`, `injectCreateMarca`, `injectUpdateMarca` (PATCH), `injectReplaceMarca` (PUT), `injectDeleteMarca`.
- Navegaciones y referencias, prefijadas con el set: `injectMarcasListCategorias`, `injectMarcasCreateRef`, `injectMarcasDeleteRef`.
- Las funciones sin `inject` (`listMarca(params, http)`) hacen el pedido directo y devuelven una promesa.

## Estructura

```
src/
  api/                   cliente HTTP: mutator de orval, operaciones $ref y cliente generado (no editar generated/)
  entities/              metadata + presentacion de cada entidad (config.ts, a mano) y helpers
  lib/                   helpers puros: OData, debounce, fechas, numeros, patentes
  app/                   arranque: providers, rutas, QueryClient
  core/                  servicios de toda la app: sesion y permisos, notificaciones, modo claro/oscuro
  layout/                cascara: header, menu lateral, menu de la cuenta
  shared/ui, shared/forms  componentes reutilizables (alertas, encabezado, textos del paginador...) y ayudas de formulario
  features/              pantallas por area: inicio, auth, cuentas y entities (CRUD generico, con sus rutas)
  styles.scss            tema de Angular Material (petroleo + Barlow) y utilidades de layout
```

Cada componente tiene su carpeta (`.ts`, `.html` y `.css`). No hay `NgModule`: todo es standalone y cada feature se carga en diferido.

Las 33 entidades usan las mismas pantallas, armadas desde la metadata generada del contrato (campos, tipos y relaciones asignables).
Para cambiar como se muestra una entidad, editar `src/entities/config.ts`. Mas detalle en [AGENTS.md](AGENTS.md).

## Scripts

`dev` (ng serve), `build` (ng build), `preview`, `typecheck` (plantillas incluidas), `lint` (oxlint), `test` (ng test con Vitest), `format` (prettier), `api:sync`, `api:gen`.
