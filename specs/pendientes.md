# Pendientes

Lo que está sin definir, sin probar o se sabe que no funciona como debería en la interfaz. Al resolver un punto, se quita de acá y se documenta en la spec que corresponda. Los pendientes de dominio y API están en `simaveh/specs/pendientes.md`.

## Sin definir

- **Tests de componentes**: hay tests con Vitest de la lógica pura (`npm run test`), pero no de componentes ni de pantallas. Si se agregan, con `TestBed` de Angular (y Angular Testing Library, si hace falta).
- **Publicación**: dónde se publica el front y con qué URL de API. Si se sirve desde otro origen que la API, hay que configurar `Cors:Origenes` en la API (desde la 0.22.0). El servidor que publique el front tiene que reenviar a la API también `/mantenimientos-proximos`, además de `/simaveh`, `/version` y `/auth`.
- **Próximos mantenimientos**: si el Administrador necesita filtrar la lista del inicio (por vehículo o por estado) cuando tenga muchos vehículos, y si hace falta una vista por vehículo en el detalle del automóvil (la API ya acepta `vehiculoId`).
