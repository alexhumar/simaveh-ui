# Especificaciones de SiMaVeh (interfaz web)

Especificación funcional del **front de SiMaVeh**: qué pantallas hay, cómo se comportan, qué ve cada rol y qué se decidió en cada caso. Es la referencia para consultar el comportamiento de la interfaz sin leer el código.

- El **dominio y la API** (entidades, reglas de validación, permisos, cuentas, datos iniciales) se especifican en el repositorio de la API: `simaveh/specs/` ([en GitHub](https://github.com/alexhumar/simaveh/tree/main/specs), o en la copia local `../simaveh/specs/` si los dos repositorios están clonados uno al lado del otro). Estas specs remiten allá en lugar de repetirlo.
- El **cómo** está implementado (estructura, composables, comandos) está en [AGENTS.md](../AGENTS.md).

Versión vigente: **UI 0.10.0**, una prueba conceptual en Vue con las mismas funciones y otro diseño. Requiere la **API 0.12.1** o posterior (ver [historial](11-versionado.md)).

## Índice

| Documento                                                       | Contenido                                                               |
| --------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [01 - Resumen del sistema](01-resumen-del-sistema.md)           | Qué es SiMaVeh, roles y dónde está cada definición                      |
| [02 - Navegación y layout](02-navegacion-y-layout.md)           | Rutas, header, menú por rol, avisos, inicio, tema claro/oscuro          |
| [03 - Sesión](03-sesion.md)                                     | Login, persistencia, vencimiento, varias pestañas, cambio de contraseña |
| [04 - Permisos en la UI](04-permisos-en-la-ui.md)               | Cómo se derivan del contrato y qué habilita cada uno                    |
| [05 - Listado](05-listado.md)                                   | Columnas, búsqueda, orden, paginación, estado en la URL                 |
| [06 - Detalle](06-detalle.md)                                   | Campos, relaciones, colecciones, eliminar                               |
| [07 - Formulario](07-formulario.md)                             | Alta y edición: inputs, validación, relaciones, alta desde el padre     |
| [08 - Cuentas](08-cuentas.md)                                   | Administración de cuentas (solo Administrador)                          |
| [09 - Presentación por entidad](09-presentacion-por-entidad.md) | Nombres, grupos, orden y representación de las 33 entidades             |
| [10 - Cliente y contrato](10-cliente-y-contrato.md)             | Cómo se obtiene el contrato y se genera el cliente                      |
| [11 - Versionado](11-versionado.md)                             | Política de versiones e historial                                       |
| [Decisiones](decisiones.md)                                     | Decisiones de la interfaz, con fecha y motivo                           |
| [Pendientes](pendientes.md)                                     | Lo no definido, lo no probado y los defectos conocidos                  |

## Mantenimiento de estas specs

Cada cambio de comportamiento de la interfaz actualiza la spec correspondiente **en el mismo cambio** (ver la sección "Specs" de [AGENTS.md](../AGENTS.md)). Las decisiones nuevas se registran en [decisiones.md](decisiones.md) con su fecha.
