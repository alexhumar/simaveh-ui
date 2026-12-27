# 04 - Permisos en la UI

## Fuente

La interfaz **no define permisos**. Los lee del contrato de la API: cada operación de escritura declara `x-simaveh-roles`, con los roles que pueden ejecutarla. Al generar el cliente, esos roles quedan en la metadata de cada entidad ([10](10-cliente-y-contrato.md)):

| Metadata            | Operación del contrato                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------------------------- |
| `rolesAlta`         | `POST /Set` (alta suelta)                                                                                 |
| `altasDesdePadre`   | `POST /Padre({key})/Navegacion`. Incluye el set del padre, las navegaciones de ida y vuelta, y los roles. |
| `rolesModificacion` | `PATCH /Set({key})`. Vale también para los `$ref`, que la API trata como modificación.                    |
| `rolesBaja`         | `DELETE /Set({key})`                                                                                      |

Una lista vacía es una operación que **ningún rol** puede hacer: desde la API 0.19.0, las escrituras de `EquipamientosAirbags` y `UbicacionesPieza` (catálogos calculados, de solo lectura). Esas entidades se ven en el menú y se asignan a los modelos y las piezas, pero no tienen "Nuevo", "Editar" ni "Eliminar", tampoco para el Administrador. Si a una operación le falta la extensión, generar el cliente falla: es un error del contrato.

La matriz vigente (qué rol puede qué) está en la spec de la API: `simaveh/specs/06-roles-y-propiedad.md`. Si la API cambia la matriz, la interfaz se adapta al regenerar el cliente, sin tocar código.

La interfaz **no hardcodea roles por entidad**. El único rol que se nombra en el código es el de Administrador, y sale del enum generado del contrato. Se usa para el menú completo y para la administración de cuentas.

## Qué habilita cada permiso

| Permiso             | Condición                                                                | Habilita                                                                                                |
| ------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Crear               | El rol está en `rolesAlta`, o en los roles de alguna alta desde el padre | Botón "Nuevo/Nueva …" del listado y la pantalla de alta                                                 |
| Modificar           | El rol está en `rolesModificacion`                                       | Botón "Editar" del detalle, la pantalla de edición, y "Agregar" / "Quitar" en las colecciones           |
| Borrar              | El rol está en `rolesBaja`                                               | Botón "Eliminar" del detalle                                                                            |
| Alta desde el padre | Puede crear desde un padre, pero no suelto                               | El formulario de alta exige el padre y crea a través de él ([07](07-formulario.md#alta-desde-el-padre)) |

- Sin el permiso, el botón no se muestra.
- Si se entra por URL a una pantalla de alta o edición sin permiso, se muestra "Sin acceso".
- Leer está permitido a cualquier cuenta con sesión.
- La API aplica los mismos permisos aunque un cliente intente saltearlos (403 por rol, 404 por propiedad). La interfaz solo evita ofrecer lo que va a fallar.

## Propiedad (lo de cada Usuario)

- La interfaz **no filtra por dueño**: las listas, los detalles, los selectores y las colecciones ya vienen filtrados por la API. Lo ajeno responde 404 y se muestra como un error de carga.
- En los formularios, para quien no es Administrador:
  - El **dueño de un automóvil** no se elige: no aparece el selector, porque lo asigna la API.
  - Las relaciones que apuntan a una persona (por ejemplo, la persona de un teléfono) ofrecen solo `Usuarios`, que para él es solo él mismo. Los reparadores no aparecen como opción.
- Con permiso de modificación, puede editar sus registros. Los ajenos ni siquiera los ve.
