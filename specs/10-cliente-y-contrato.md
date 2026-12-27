# 10 - Cliente y contrato

La interfaz no escribe a mano ningún tipo, modelo ni llamada a la API: **todo se genera del contrato OpenAPI** que publica la API.

## Flujo

```
API (/openapi.json) ──api:sync──► openapi/simaveh.json ──transform──► orval ──► src/api/generated/
                                    (versionado en git)                         (cliente, tipos, inject*)
                                                     └──gen-entity-metadata──► entities.ts, entity-api.ts
```

| Paso                  | Comando             | Qué hace                                                                                                                                                                     |
| --------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Descargar el contrato | `npm run api:sync`  | Baja `/openapi.json` de la API (por defecto `https://localhost:44340/openapi.json`, configurable con `OPENAPI_URL`) a `openapi/simaveh.json`. Requiere la API levantada.     |
| Generar el cliente    | `npm run api:gen`   | Corre automáticamente antes de `dev` y `build`. Genera las funciones y los `inject*` de TanStack Query para Angular de cada entidad (orval), y la metadata de las entidades. |
| Verificar             | `npm run typecheck` | Si el contrato cambió de forma incompatible, TypeScript marca lo que hay que adaptar.                                                                                        |

`openapi/simaveh.json` es la **fuente de verdad** del front: el cliente se genera desde ahí, no desde la API en vivo. Así el build no depende de que la API esté levantada, y los cambios de contrato quedan en el historial de git.

## Transformación previa

Antes de generar, el contrato se ajusta, sin modificar el archivo:

- Se descartan endpoints que la interfaz no usa: propiedades sueltas (`/Marcas({Id})/Nombre`), `$value`, `/$count`, `$metadata` y el documento de servicio.
- Se acortan los nombres: `SiMaVeh.Domain.Models.Marca` → `Marca`, y las operaciones → `ListMarca`, `GetMarca`.
- Las claves de texto se entrecomillan en la URL: `Monedas('{Id}')`.
- Las relaciones opcionales quedan tipadas como `Moneda | null`.
- Se declaran `@odata.count` y `@odata.nextLink` en las respuestas de colecciones.
- Se conservan las rutas de `/auth` (sesión y cuentas) y `/mantenimientos-proximos` (avisos del inicio, `injectListProximosMantenimientos`). Una ruta nueva fuera de `/simaveh` hay que agregarla en `keepPath` (`openapi/transform.ts`); si no, el transform la descarta.

## Metadata de entidades

Además del cliente, se genera la metadata con la que se arman las pantallas genéricas:

| Dato                                                                                                                       | Uso en la interfaz                                    |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Entity sets y tipos                                                                                                        | Menú, rutas, títulos                                  |
| Campos, con tipo, si aceptan nulos, mínimo, máximo, largos, formato (`pattern` y su mensaje), mayúsculas y valores de enum | Columnas, formato, inputs y validación del formulario |
| Clave (nombre y si es numérica o de texto)                                                                                 | URLs y formulario                                     |
| Navegaciones, con sus sets destino (varios para los tipos abstractos) y si se pueden asignar, agregar o quitar             | Selectores, links, colecciones del detalle            |
| Roles por operación y altas desde el padre (`x-simaveh-roles`)                                                             | Permisos ([04](04-permisos-en-la-ui.md))              |

## Reglas

- El cliente usa el `HttpClient` de Angular (orval con `client: 'angular-query'` y `httpClient: 'angular'`). Todos los pedidos pasan por el mismo interceptor, que agrega el token de la sesión.

- **No se edita `src/api/generated/`**: se borra y se regenera.
- Los archivos generados se **versionan en git**, en el mismo commit que actualiza el contrato, para que el diff muestre qué cambió.
- Los generados llevan un encabezado fijo, sin la versión de la API. Así, un cambio de versión de la API solo modifica `openapi/simaveh.json` y no ensucia el diff de todos los archivos.
- Si el contrato necesita ajustes para generar mejor código, se hacen en la transformación (`openapi/transform.ts`), no en el JSON.

## Conexión con la API

- **Desarrollo**: el servidor de desarrollo de Angular (`ng serve`, `http://localhost:5173`) hace de proxy de `/simaveh`, `/version`, `/auth` y `/mantenimientos-proximos` hacia la API (`API_PROXY_TARGET` en `.env`, por defecto `https://localhost:44340`; ver `proxy.conf.mjs`). Así se evitan los problemas de CORS y del certificado autofirmado.
- **Producción**: `apiBaseUrl` en `src/environments/environment.production.ts` indica la URL de la API (vacía: mismo origen que el front). **Sin definir**: dónde y cómo se publica el front, y la configuración de CORS de la API ([pendientes](pendientes.md)).
- Las relaciones (los enlaces `@odata.bind` del guardado y los `$ref` de las colecciones) necesitan la URL absoluta de la entidad relacionada. Se arma con la raíz del servicio que informa la propia API, no con la del proxy.
- El cuerpo del alta y la edición es el tipo generado `<Entidad>Escritura` (la entidad más un `"<Relación>@odata.bind"` opcional por relación simple), que viene del contrato.
