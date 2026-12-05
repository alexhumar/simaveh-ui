# 01 - Resumen del sistema

SiMaVeh registra los **mantenimientos de vehículos**: dueños, automóviles, servicios en talleres, mantenimientos (reparaciones y reemplazos) y sus costos. Además, mantiene los catálogos técnicos que les dan contexto: marcas, modelos, repuestos, aceites, neumáticos, presiones, periodicidades, geografía y monedas.

El sistema tiene dos partes:

| Parte        | Repositorio         | Responsabilidad                                                                  |
| ------------ | ------------------- | -------------------------------------------------------------------------------- |
| API          | `simaveh`           | Dominio, reglas, persistencia, seguridad y permisos. Es la **fuente de verdad**. |
| Interfaz web | `simaveh-ui` (este) | Pantallas para consultar y cargar datos. Se adapta al contrato de la API.        |

## Roles

| Rol               | En la interfaz                                                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Administrador** | Ve el menú completo (todas las entidades agrupadas) y la administración de cuentas. Puede crear, editar y borrar todo.                                               |
| **Usuario**       | Ve "Mis datos": sus automóviles, servicios, mantenimientos y teléfonos, más su perfil. Consulta los catálogos en modo lectura desde las relaciones y los selectores. |

Una cuenta de rol Usuario está vinculada a una persona del dominio (un `Usuario`). Esa vinculación define qué datos son "suyos". La API filtra todo lo ajeno: la interfaz no filtra por dueño.

## Dónde está cada definición

| Tema                                               | Spec                                 |
| -------------------------------------------------- | ------------------------------------ |
| Entidades, propiedades, validaciones, relaciones   | API: `specs/02-dominio/`             |
| Qué puede hacer cada rol, qué datos ve cada cuenta | API: `specs/06-roles-y-propiedad.md` |
| Login, tokens, contraseñas                         | API: `specs/05-seguridad.md`         |
| Reglas de las cuentas                              | API: `specs/07-cuentas.md`           |
| Rutas, consultas, `$ref`, errores, contrato        | API: `specs/04-api-odata.md`         |
| Cómo se ve y se comporta cada pantalla             | Este repositorio, `specs/`           |

## Principio de diseño de la interfaz

**Las pantallas son genéricas y se arman desde el contrato.** No hay una pantalla escrita a mano por entidad: las 33 entidades comparten el mismo listado, detalle y formulario. Se arman con la metadata generada del contrato OpenAPI (campos, tipos, claves, relaciones y permisos). Lo único que se define a mano por entidad es su presentación: nombres, grupo del menú y orden ([09](09-presentacion-por-entidad.md)). Así, cuando la API cambia, la interfaz se adapta al regenerar el cliente ([10](10-cliente-y-contrato.md)).
