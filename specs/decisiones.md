# Decisiones

Decisiones de diseño de la interfaz, con su motivo. Las más nuevas van arriba. Cada decisión nueva se agrega acá **con su fecha**, en el mismo cambio que la implementa. Las decisiones de dominio, permisos y API están en `simaveh/specs/decisiones.md`.

## 2026-12-07 — Próximos mantenimientos en el inicio (UI 0.6.0)

- **Los avisos van en el panel de inicio** (pedido del usuario), en una tarjeta propia arriba de los totales. Las reglas del cálculo son de dominio y están en `simaveh/specs/decisiones.md`.
- **Solo vencidos y próximos**: la API también devuelve los que están al día, pero en el inicio serían ruido. Quedan disponibles para una vista por vehículo más adelante.
- **El front no calcula nada**: muestra lo que devuelve la API, en su orden. Así la regla vive en un solo lugar.
- **Datos derivados al día**: la API sube el kilometraje del automóvil al guardar un servicio reparador (decisión de dominio en `simaveh/specs/decisiones.md`). Por eso, guardar un servicio también vuelve a leer los automóviles, aunque no se haya cambiado la relación. Además, cualquier escritura del CRUD genérico vuelve a calcular los próximos mantenimientos. Se resuelve en un solo lugar (`invalidarEscritura` en `features/entities/hooks.ts`), con un mapa de los sets que la API modifica como efecto de otros.
- **Sin paginación**: la lista tiene alto máximo con desplazamiento. Para un Usuario son pocos elementos; para el Administrador puede ser larga, y queda [pendiente](pendientes.md) si hace falta filtrar.

## 2026-12-04 — Etapa 2 de roles (UI 0.5.0)

- **Alta desde el padre en el formulario genérico**. Si la cuenta no puede crear suelto pero sí a través de un padre, la relación con el padre se vuelve obligatoria y el alta va por el padre. No se hicieron pantallas especiales para el Usuario.
- **El dueño del automóvil no se elige** para el rol Usuario: lo asigna la API. Las relaciones a personas se limitan a `Usuarios`.
- **Persona obligatoria al crear una cuenta de rol Usuario**, existente o nueva en el mismo paso (decisión del usuario: "vincular al crear").
- **Aviso para las cuentas sin persona vinculada**, en lugar de bloquearles el acceso.
- **El front no filtra por dueño**: confía en la API, que ya devuelve todo filtrado.

## 2026-12-02 — Etapa 1 de roles y revisión (UI 0.4.x)

- **Permisos derivados del contrato** (`x-simaveh-roles`), sin roles hardcodeados por entidad. La API es la única fuente de los permisos.
- **Menú distinto por rol**: el Administrador ve todo agrupado; el Usuario ve "Mis datos" y "Mi perfil", y consulta los catálogos desde las relaciones.
- **Token en `localStorage`**, para que la sesión sobreviva a recargar, con validación contra la API (`/auth/me`) al abrir.
- **Sesión sincronizada entre pestañas**: cerrar en una cierra en todas.
- **Caché vaciada al cambiar de cuenta**, para no mezclar datos de cuentas distintas.
- **Estado del listado en la URL** (búsqueda, página, filas, orden): se conserva al volver del detalle y funciona con atrás / adelante.
- **Encabezado fijo en los archivos generados**, sin la versión de la API. Antes, cada cambio de versión modificaba todos los archivos generados (pedido del usuario: reducir ese ruido).
- **Fin de línea LF** en todo el repositorio (`.gitattributes`), para evitar archivos "modificados" sin cambios.
- **Dependencias separadas en chunks** y pantallas cargadas en diferido: el bundle inicial no carga los formularios.

## 2026-11-27 — Proyecto inicial (UI 0.1.0 – 0.3.0)

- **React + TypeScript** (opción recomendada, elegida por el usuario), con Vite, Mantine (componentes), TanStack Query (datos del servidor), React Router, react-hook-form + zod (formularios).
- **Contrato OpenAPI versionado en el repositorio** (decisión del usuario), descargado de la API con `api:sync`.
- **Cliente generado automáticamente** con orval (decisión del usuario), antes de cada `dev` y `build`.
- **Pantallas genéricas armadas desde la metadata del contrato**, en lugar de una pantalla por entidad. Con 33 entidades, es la única forma razonable de cubrirlas todas y de seguir los cambios de la API.
- **Una entrada de menú por entidad**, agrupadas por área (pedido del usuario: "como mínimo, una entrada por entidad").
- **Modo claro / oscuro** que sigue al sistema hasta que el usuario elige (pedido del usuario).
- **Relaciones con `$ref` después del alta**: la API no acepta relaciones en el cuerpo. Si falla un `$ref` tras un alta, se pasa a la edición del registro creado, para no duplicarlo.
- **Interfaz en español**, con los nombres de entidades y propiedades de la API.
- **SemVer** desde la 0.1.0 (pedido del usuario).
