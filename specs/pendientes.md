# Pendientes

Lo que está sin definir, sin probar o se sabe que no funciona como debería en la interfaz. Al resolver un punto, se quita de acá y se documenta en la spec que corresponda. Los pendientes de dominio y API están en `simaveh/specs/pendientes.md`.

## Defectos o comportamientos a revisar

| Tema                                                    | Detalle                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **50 y 100 filas por página**                           | La API devuelve a lo sumo 25 elementos por respuesta. Con 50 o 100 filas, el listado mostraría 25 y la página siguiente saltearía registros (`$skip` de 50 o 100). **A verificar** con la API levantada; después, decidir si la API sube su límite o el listado se limita a 10 y 25. |
| **Relación simple no vaciable**                         | Una relación simple ya asignada no se puede quitar desde el formulario, porque la API no tiene la operación. Solo se puede reemplazar.                                                                                                                                               |
| **Altas con relaciones en varios pedidos**              | Si falla un `$ref` después de un alta, el registro queda creado sin esa relación. La interfaz lleva a la edición y avisa, pero no es atómico.                                                                                                                                        |
| **Validaciones del dominio que el contrato no expresa** | Los textos obligatorios, los mínimos (`> 0`, `> 1890`) y las fechas coherentes se validan recién en la API, al guardar.                                                                                                                                                              |
| **Búsqueda por relaciones**                             | No se puede buscar por campos de entidades relacionadas (ej. servicios por patente) ni por números o fechas.                                                                                                                                                                         |

## Sin probar

- **Migración a Angular (0.8.0) con la API levantada**: compila, pasa los tests y se probó el login sin la API (redirección con `volver`, validaciones, modo claro / oscuro). Falta recorrer en el navegador las pantallas con datos: inicio, las 33 entidades en lectura, detalle con colecciones, cuentas, menú en pantallas chicas y cierre de sesión en otra pestaña.
- **Escrituras contra la API real**: altas, ediciones, bajas, `$ref` y altas desde el padre, con cuentas de los dos roles. Las lecturas de las 33 entidades sí se probaron. Requiere permiso del usuario, porque escribe en su base.

## Sin definir

- **Tests de componentes**: hay tests con Vitest de la lógica pura (`npm run test`), pero no de componentes ni de pantallas. Si se agregan, con `TestBed` de Angular (y Angular Testing Library, si hace falta).
- **Publicación**: dónde se publica el front, con qué URL de API y con qué CORS. El servidor que publique el front tiene que reenviar a la API también `/mantenimientos-proximos`, además de `/simaveh`, `/version` y `/auth`.
- **Próximos mantenimientos**: si el Administrador necesita filtrar la lista del inicio (por vehículo o por estado) cuando tenga muchos vehículos, y si hace falta una vista por vehículo en el detalle del automóvil (la API ya acepta `vehiculoId`).
