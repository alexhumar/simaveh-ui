# 08 - Cuentas

Pantalla `/administracion/cuentas`, **solo para el Administrador** (menú "Administración → Cuentas"). Las reglas de las cuentas las define la API: ver `simaveh/specs/07-cuentas.md`. Esta spec describe la pantalla.

## Listado

Tabla con todas las cuentas:

| Columna           | Contenido                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| Usuario           | Nombre de usuario; la cuenta propia se marca con "(vos)"                                       |
| Email             | O "—"                                                                                          |
| Rol               | Administrador o Usuario                                                                        |
| Persona vinculada | Apellido y nombre del Usuario vinculado, con link a su detalle; "—" si no tiene                |
| Estado            | "Activa" (verde) o "Bloqueada" (rojo), más "Debe cambiar contraseña" (amarillo) si corresponde |

Acciones por cuenta (menú `⋯`): **Editar**, **Restablecer contraseña** y **Eliminar**. Eliminar está deshabilitado para la cuenta propia. Arriba, el botón **Nueva cuenta**.

## Alta y edición

Un mismo modal, "Nueva cuenta" o "Editar cuenta _usuario_":

| Campo                           | Alta | Edición                  | Reglas en la interfaz                                                                                                   |
| ------------------------------- | ---- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Usuario                         | Sí   | No (no se puede cambiar) | Obligatorio                                                                                                             |
| Email                           | Sí   | Sí                       | Opcional. Si se carga, tiene que ser válido: "Ingresá un email válido."                                                 |
| Contraseña inicial y repetición | Sí   | No                       | Obligatoria y coincidentes. Ayuda: "Al menos 8 caracteres, con un número y una minúscula. El titular deberá cambiarla." |
| Rol                             | Sí   | Sí                       | Por defecto, Usuario                                                                                                    |
| Persona vinculada               | Sí   | Sí                       | Ver abajo                                                                                                               |
| Bloqueada                       | No   | Sí                       | Interruptor "Bloqueada (no puede iniciar sesión)"                                                                       |

**Persona vinculada**:

- Con rol **Usuario** es obligatoria. Un selector permite elegir entre:
  - **Persona existente**: selector con búsqueda sobre los Usuarios del dominio; hay que elegir una opción de la lista. Si falta: "Una cuenta con rol Usuario tiene que estar vinculada a una persona.".
  - **Crear persona nueva**: nombre, apellido y documento, los tres obligatorios (en el celular, uno debajo del otro). La API crea la persona en el mismo paso.
- Debajo, la explicación: "La cuenta ve y gestiona solo los datos de esta persona (sus vehículos, services y mantenimientos).".
- Con rol **Administrador** es opcional ("Opcional para administradores.") y solo se ofrece una persona existente.
- En la edición se muestra la persona actual con su nombre, en cuanto se carga.

Al guardar: notificación "Cuenta creada." o "Cuenta actualizada.". Los errores de la API (usuario repetido, contraseña que no cumple la política, persona ya vinculada, último administrador, etc.) se muestran en el modal, bajo "No se pudo guardar".

Cada apertura del modal empieza con el formulario limpio.

## Restablecer contraseña

- Modal "Restablecer contraseña de _usuario_": contraseña nueva y repetición (coincidentes).
- Notificación: "Contraseña de _usuario_ restablecida.".
- La cuenta queda marcada para cambiar la contraseña, y sus sesiones abiertas se cortan.

## Eliminar

- Confirmación: "¿Eliminar la cuenta _usuario_? No podrá volver a iniciar sesión. Los datos del sistema (vehículos, mantenimientos) no se borran.".
- Notificación: "Cuenta eliminada.".
- La API rechaza borrar la cuenta propia o el último administrador activo, y el mensaje se muestra en el modal.

## Efecto sobre la sesión del titular

Bloquear, borrar, cambiar el rol o la persona vinculada, o restablecer la contraseña **cierra la sesión del titular** en su próximo pedido ([03](03-sesion.md#cierre-de-sesión)).
