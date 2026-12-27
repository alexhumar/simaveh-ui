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

- Los dos tokens que entrega la API (el de acceso, de 30 minutos, y el de refresco, de 7 días sin uso), sus vencimientos y la cuenta se guardan en el `localStorage` del navegador: la sesión sobrevive a recargar la página o cerrar la pestaña.
- Al abrir la aplicación con una sesión guardada, se valida con la API (`GET /auth/me`, renovándola antes si el token de acceso venció) antes de mostrar las pantallas. Mientras tanto se muestra un indicador de carga.
- Una sesión con el token de refresco vencido se descarta sin consultar a la API. Una sesión guardada por una versión anterior a la 0.15.0 (sin token de refresco) también: hay que iniciar sesión de nuevo una vez.
- Todos los pedidos a la API llevan el token de acceso.

## Renovación

La sesión se renueva sola, sin pedir la contraseña ni interrumpir lo que se está haciendo:

- Si el token de acceso venció (o le quedan menos de 30 segundos), se renueva **antes** del pedido (`POST /auth/refrescar`).
- Si la API rechaza un pedido (401), se renueva **una vez** y se repite el pedido. Si el pedido había salido con un token que ya se reemplazó (por otra pestaña o por un cambio de contraseña), se repite con el vigente, sin renovar.
- Hay **una sola renovación a la vez**: el token de refresco se canjea una sola vez, así que los pedidos que esperan comparten la misma renovación. Entre pestañas se ordenan (Web Locks): la que llega después encuentra la sesión ya renovada y la usa.
- Si la renovación falla porque la API rechaza el token de refresco (venció, se revocó o la cuenta cambió), la sesión se cierra y va al login con `?volver=`. Si falla por un corte de red, la sesión sigue y el pedido muestra su error.

## Cierre de sesión

La sesión se cierra:

| Caso                                                                                                                       | Comportamiento                                                                                     |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| "Cerrar sesión" en el menú de la cuenta                                                                                    | Revoca el token de refresco en la API (`POST /auth/cerrar-sesion`), borra la sesión y va al login  |
| Pasan 7 días sin usar la aplicación                                                                                        | El token de refresco venció: al abrirla, va al login                                               |
| Un administrador bloquea, borra o cambia el rol de la cuenta, le cambia la persona vinculada o le restablece la contraseña | La API rechaza el token (401) y también la renovación: se cierra sola y va al login con `?volver=` |
| Se cierra la sesión en otra pestaña                                                                                        | Se cierra también en esta                                                                          |

Al cambiar de cuenta (cerrar sesión e ingresar con otra), se **vacía la caché** de datos, para no mostrarle a una cuenta lo que vio otra.

Un 401 ya no cierra la sesión directamente: primero se intenta renovar ([Renovación](#renovación)).

## Varias pestañas

- Si en otra pestaña se cierra la sesión, se cierra en todas.
- Si en otra pestaña se renueva la sesión de la misma cuenta, las demás usan el token nuevo en el próximo pedido, sin recargar nada.
- Si en otra pestaña se inicia sesión con otra cuenta, las demás leen la cuenta con el token nuevo y vacían la caché.

## Cambio de contraseña

- Se abre desde el menú de la cuenta o desde el aviso "Cambiá tu contraseña".
- Campos: contraseña actual, contraseña nueva y repetir la nueva. Si no coinciden: "Las contraseñas no coinciden.".
- La política (mínimo 8 caracteres, con un número y una minúscula) la valida la API, y sus mensajes se muestran en el modal.
- El cambio invalida los tokens anteriores (también las sesiones de otros dispositivos): la API devuelve una sesión nueva y la interfaz la guarda **sin cerrar la sesión**. Notificación: "Contraseña actualizada.". Desaparece el aviso de cambiar la contraseña.
