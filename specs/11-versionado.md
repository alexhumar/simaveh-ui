# 11 - Versionado

## Política

- [Semantic Versioning](https://semver.org/lang/es/), con la versión en `package.json`. Se muestra en el header (`UI v…`) junto a la de la API.
- En desarrollo inicial (`0.y.z`):
  - **MINOR** para funcionalidad o recursos nuevos.
  - **PATCH** para correcciones.
- `1.0.0` cuando el front se considere estable.
- Cada versión indica qué versión mínima de la API requiere.

## Historial

| Versión   | Fecha      | API mínima | Contenido                                                                                                                                                                                                                                                                                                          |
| --------- | ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0.1.0     | 2026-11-27 | 0.8.1      | Proyecto inicial: React + Vite + TypeScript, cliente generado del contrato OpenAPI y CRUD genérico (listado, detalle, formulario, relaciones)                                                                                                                                                                      |
| 0.3.0     | 2026-11-27 | 0.8.1      | Menú con todas las entidades agrupadas por área, y modo claro / oscuro                                                                                                                                                                                                                                             |
| 0.4.0     | 2026-12-02 | 0.9.0      | Etapa 1 de roles: login, sesión, menú y botones según los permisos del contrato, administración de cuentas, cambio de contraseña                                                                                                                                                                                   |
| 0.4.2     | 2026-12-02 | 0.9.1      | Correcciones de la revisión: encabezado fijo en los generados (sin ruido de versión), fin de línea LF, estado del listado en la URL, carrera de 401 al cambiar la contraseña, sincronización entre pestañas, optimizaciones del bundle                                                                             |
| 0.5.0     | 2026-12-04 | 0.10.0     | Etapa 2 de roles: cada Usuario ve y gestiona solo lo suyo. Permisos por operación (alta, modificación, baja), alta desde el padre en el formulario, dueño automático del automóvil, persona obligatoria (existente o nueva) en las cuentas de rol Usuario, aviso de cuenta sin persona vinculada                   |
| **0.5.1** | 2026-12-05 | 0.10.0     | Correcciones de la revisión general: "Volver" del detalle restaura la búsqueda y la página del listado, una página del listado que ya no existe pasa a la última, la colección del detalle no queda vacía al quitar el último elemento de una página, textos con tilde y limpieza de código y dependencias sin uso |
| **0.6.0** | 2026-12-07 | 0.12.0     | Próximos mantenimientos en el inicio: tarjeta con los repuestos vencidos y por vencer de los vehículos de la cuenta. Contrato actualizado a la API 0.12.0 (plazos de periodicidad opcionales)                                                                                                                      |
| **0.7.0** | 2026-12-07 | 0.12.0     | Revisión de calidad y estética propia: tipografía Barlow, azul petróleo, logo, íconos, migas de pan, patente como placa Mercosur, lista vacía con botón de alta, validación del email de las cuentas, menos pedidos en Cuentas y tests con Vitest de la lógica pura                                                |
| **0.8.0** | 2026-12-10 | 0.12.0     | Migración de React a Angular 22, sin cambios de funcionalidad: Angular Material con tema propio, TanStack Query para Angular con `HttpClient`, Signal Forms con zod y Angular CLI                                                                                                                                  |

No hay un commit con la 0.2.0 (ni con la 0.4.1): sus cambios quedaron dentro de los commits de la versión siguiente.
