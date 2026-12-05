# 03 - Sesión

Las reglas de autenticación (token, vencimiento, contraseñas, bloqueo) las define la API: ver `simaveh/specs/05-seguridad.md`. Esta spec describe cómo las vive la interfaz.

## Inicio de sesión

- Pantalla `/login` con "Usuario" y "Contraseña". Si falta alguno: "Ingresá el usuario." / "Ingresá la contraseña.".
- El login es por **nombre de usuario**, no por email.
- Credenciales incorrectas, cuenta inexistente o bloqueada: "No se pudo iniciar sesión — Usuario o contraseña incorrectos.".
- Al ingresar, va a la ruta de `?volver=` (o al inicio).
  - `volver` solo acepta rutas internas (que empiecen con `/` y no con `//`), para no redirigir a otros sitios.
- Con sesión abierta, `/login` redirige directo al destino.
- La primera vez, la cuenta es `admin` / `admin`. La interfaz pide cambiar esa contraseña con un aviso.

## Persistencia de la sesión

- El token y su vencimiento se guardan en el `localStorage` del navegador: la sesión sobrevive a recargar la página o cerrar la pestaña.
- Al abrir la aplicación con un token guardado, se valida con la API (`GET /auth/me`) antes de mostrar las pantallas. Mientras tanto se muestra un indicador de carga.
- Un token vencido se descarta sin consultar a la API.
- Todos los pedidos a la API llevan el token.

## Cierre de sesión

La sesión se cierra:

| Caso                                                                                                                       | Comportamiento                                                       |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| "Cerrar sesión" en el menú de la cuenta                                                                                    | Borra el token y va al login                                         |
| El token vence (8 h)                                                                                                       | El próximo pedido recibe 401: se cierra y va al login con `?volver=` |
| Un administrador bloquea, borra o cambia el rol de la cuenta, le cambia la persona vinculada o le restablece la contraseña | La API rechaza el token (401) en el próximo pedido: se cierra sola   |
| Se cierra la sesión en otra pestaña                                                                                        | Se cierra también en esta                                            |

Al cambiar de cuenta (cerrar sesión e ingresar con otra), se **vacía la caché** de datos, para no mostrarle a una cuenta lo que vio otra.

Un 401 cierra la sesión solo si el token rechazado es el vigente, o si ya no queda ninguno. Un pedido que salió con un token ya reemplazado (por ejemplo, justo antes de cambiar la contraseña) no cierra la sesión nueva.

## Varias pestañas

- Si en otra pestaña se cierra la sesión, se cierra en todas.
- Si en otra pestaña se inicia sesión (con la misma cuenta o con otra) o se renueva el token, las demás leen la cuenta con el token nuevo y vacían la caché.

## Cambio de contraseña

- Se abre desde el menú de la cuenta o desde el aviso "Cambiá tu contraseña".
- Campos: contraseña actual, contraseña nueva y repetir la nueva. Si no coinciden: "Las contraseñas no coinciden.".
- La política (mínimo 8 caracteres, con un número y una minúscula) la valida la API, y sus mensajes se muestran en el modal.
- El cambio invalida el token anterior: la API devuelve uno nuevo y la interfaz lo guarda **sin cerrar la sesión**. Notificación: "Contraseña actualizada.". Desaparece el aviso de cambiar la contraseña.
