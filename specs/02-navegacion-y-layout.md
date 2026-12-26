# 02 - Navegación y layout

## Rutas

| Ruta                      | Pantalla                                     | Acceso                               |
| ------------------------- | -------------------------------------------- | ------------------------------------ |
| `/login`                  | Inicio de sesión ([03](03-sesion.md))        | Sin sesión                           |
| `/`                       | Inicio                                       | Con sesión                           |
| `/:slug`                  | Listado de una entidad ([05](05-listado.md)) | Con sesión                           |
| `/:slug/nueva`            | Alta ([07](07-formulario.md))                | Con sesión y permiso de alta         |
| `/:slug/:id`              | Detalle ([06](06-detalle.md))                | Con sesión                           |
| `/:slug/:id/editar`       | Edición ([07](07-formulario.md))             | Con sesión y permiso de modificación |
| `/administracion/cuentas` | Cuentas ([08](08-cuentas.md))                | Administrador                        |
| Cualquier otra            | "Página no encontrada"                       | —                                    |

- El **slug** es el entity set en kebab-case: `CategoriasMarca` → `/categorias-marca`, `ServiciosReparadores` → `/servicios-reparadores`. Un slug que no corresponde a ninguna entidad, o una clave inválida para la entidad (ej. `/marcas/abc`: las claves numéricas son enteros), muestra "Página no encontrada" sin consultar la API.
- Las claves de texto van tal cual: `/monedas/ARS`, `/equipamientos-airbags/CALLNN`.
- Sin sesión, cualquier ruta redirige a `/login?volver=<ruta>` y, al iniciar sesión, vuelve a donde se quería ir.
- Las pantallas se cargan en diferido: el primer ingreso descarga solo lo necesario.
- Sin permiso para una pantalla de alta o edición: "Sin acceso — Tu cuenta no tiene permiso para realizar esta acción."

## Header

- Botón de menú (solo en pantallas chicas), el logo (un cartel vial con una ruta) y el título **SiMaVeh**, que llevan al inicio. El mismo logo es el ícono de la pestaña.
- Versiones: `UI v0.12.1 · API v0.16.0` (se oculta en pantallas muy chicas).
- Alternador de **modo claro / oscuro** ([abajo](#tema-claro-y-oscuro)).
- **Menú de la cuenta**: muestra el usuario y su rol, e incluye "Cambiar contraseña" y "Cerrar sesión", con íconos.

## Menú lateral

Cambia según el rol. Inicio, cada grupo y Administración llevan un ícono; en "Mis datos", cada entidad lleva el ícono de su grupo.

**Administrador**

- Inicio.
- Un grupo desplegable por área, en este orden: Vehículos, Mantenimiento, Repuestos e insumos, Reparadores, Personas, Geografía, Monedas y Catálogos. Cada grupo lista sus entidades ([09](09-presentacion-por-entidad.md)).
- "Administración" → "Cuentas".
- El grupo de la sección actual aparece abierto. Se pueden tener varios abiertos a la vez.

**Usuario**

- Inicio.
- **Mis datos**: las entidades que puede crear o modificar, en orden alfabético y sin `Usuarios`. Hoy son Automóviles, Mantenimientos, Servicios de reparadores y Teléfonos.
- **Mi perfil**: el detalle de su persona vinculada (`/usuarios/<id>`). Solo aparece si la cuenta está vinculada.
- Los catálogos no aparecen en su menú. Los consulta desde las relaciones (links en los detalles) y desde los selectores de los formularios.

En pantallas chicas, el menú se cierra al elegir una opción.

## Avisos del layout

Aparecen arriba del contenido, en todas las pantallas:

| Condición                                                                        | Aviso                                                                                                                                             |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cuenta de rol Usuario sin persona vinculada                                      | "Cuenta sin persona vinculada": no va a ver ni poder cargar vehículos, services ni mantenimientos; que le pida a un administrador que la vincule. |
| La contraseña la asignó un administrador o es la inicial (`debeCambiarPassword`) | "Cambiá tu contraseña", con un botón que abre el cambio de contraseña ([03](03-sesion.md#cambio-de-contraseña)).                                  |

## Inicio

- Título "Inicio" y saludo con el nombre de la cuenta ("Hola, admin.").
- Tarjeta **Próximos mantenimientos**, debajo del saludo ([abajo](#próximos-mantenimientos)).
- Tarjetas con el **total de registros** de las entidades destacadas: Automóviles, Mantenimientos, Servicios de reparadores, Reparadores, Repuestos y Marcas. Cada tarjeta muestra el ícono del grupo de la entidad, el nombre y el total, y lleva a su listado.
- El rol Usuario ve solo las tarjetas de lo que gestiona (sus automóviles, mantenimientos y servicios), con los totales de **sus** registros.

### Próximos mantenimientos

Avisa qué repuestos de los vehículos están vencidos o por vencer. Lo calcula la API (`GET /mantenimientos-proximos`), con las reglas de `simaveh/specs/02-dominio/mantenimiento.md#próximos-mantenimientos`: vence por kilómetros o por tiempo, lo que ocurra primero, y está "próximo" cuando faltan 1.000 km o 30 días (configurable en la API).

- El rol Usuario ve los de **sus** vehículos; el Administrador, los de todos. Una cuenta de rol Usuario sin persona vinculada no ve la tarjeta (el layout ya le avisa).
- Muestra solo los **vencidos** y los **próximos**, en el orden de la API (primero los vencidos y, dentro de cada estado, lo que vence antes). Arriba, un resumen: "2 vencidos · 1 próximo".
- Cada fila tiene:
  - el estado: insignia roja "Vencido" o amarilla "Próximo";
  - el repuesto: lo que se mantiene (por ejemplo "Filtro de aceite") con link al repuesto, y su código debajo. Si nunca se registró un reemplazo, una insignia "Sin historial" explica que se calcula desde 0 km y el año de fabricación;
  - el vehículo: la patente como placa ([09](09-presentacion-por-entidad.md#patente-como-placa)), con link al automóvil;
  - el vencimiento, en kilómetros y en días, según los plazos que tenga la periodicidad: "Faltan 450 km", "Excedido en 1.200 km", "Vence en 12 días (19/12/2026)", "Venció hace 3 días (04/12/2026)".
- Si no hay nada vencido ni próximo: "Todo al día 👍".
- La lista tiene alto máximo, con desplazamiento: no se pagina.
- Si la API falla, se muestra el error en la tarjeta y el resto del inicio sigue funcionando.
- Se vuelve a calcular después de cualquier alta, edición, baja o cambio de relación hecho desde las pantallas.

## Estética

Estilo "señalética vial", aplicado con un tema propio de Angular Material (Material 3):

- Tipografía **Barlow**, inspirada en los carteles de ruta, incluida en la aplicación (no se descarga de un servicio externo). Las cifras de tablas y totales usan números tabulares, para que queden alineadas.
- Color principal **azul petróleo**. Los estados usan sus colores habituales: rojo (vencido, eliminar, error), amarillo (próximo, avisos) y verde (activo, éxito).
- El único elemento "de marca" es la patente como placa ([09](09-presentacion-por-entidad.md#patente-como-placa)). El resto de la interfaz es sobria.
- Los componentes (campos, botones, tablas, menús, diálogos, paginador, notificaciones) tienen el **aspecto y el comportamiento de Material 3**, sin adaptarlos: botones redondeados, tarjetas y campos con contorno (decisión del usuario, ver [decisiones](decisiones.md)).
- Las notificaciones aparecen abajo, al centro, de a una: una nueva reemplaza a la anterior. Se van solas a los 5 segundos o con el botón "Cerrar".
- Mientras se guarda, el botón muestra un indicador de progreso y queda deshabilitado.

## Tema claro y oscuro

- Mientras el usuario no elige, se sigue la preferencia del sistema operativo.
- El botón del header alterna entre claro y oscuro. La elección se recuerda en el navegador.
