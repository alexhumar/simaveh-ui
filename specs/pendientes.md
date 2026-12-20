# Pendientes

Lo que está sin definir, sin probar o se sabe que no funciona como debería en la interfaz. Al resolver un punto, se quita de acá y se documenta en la spec que corresponda. Los pendientes de dominio y API están en `simaveh/specs/pendientes.md`.

## Defectos o comportamientos a revisar

| Tema                                                    | Detalle                                                                                                                                                                     |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Relación simple no vaciable**                         | Una relación simple ya asignada no se puede quitar desde el formulario, porque la API no tiene la operación. Solo se puede reemplazar; si se borra, el formulario lo avisa. |
| **Altas con relaciones en varios pedidos**              | Si falla un `$ref` después de un alta, el registro queda creado sin esa relación. La interfaz lleva a la edición y avisa, pero no es atómico.                               |
| **Validaciones del dominio que el contrato no expresa** | Los textos obligatorios, los mínimos (`> 0`, `> 1890`) y las fechas coherentes se validan recién en la API, al guardar.                                                     |
| **Búsqueda por relaciones**                             | No se puede buscar por campos de entidades relacionadas (ej. servicios por patente) ni por números o fechas.                                                                |

## Sin probar

- **Guardar en las 24 entidades sin test de escritura**. La suite `simaveh-e2e` prueba las escrituras contra la API real, en una base propia y con los dos roles: altas, ediciones, bajas, `$ref` y altas desde el padre. Desde la interfaz guarda en Marcas, Monedas, Grupos de modelo, Automóviles, Servicios de reparadores, Mantenimientos, Teléfonos, Tipos de cambio y Periodicidades de mantenimiento, además de las cuentas. En las demás entidades solo abre y cancela los formularios. Usan el mismo formulario genérico, así que el riesgo está en las validaciones y relaciones propias de cada una.

## Sin definir

- **Qué front sigue**: la 0.10.0 es una prueba conceptual en Vue. Falta decidir si reemplaza al de Angular (0.9.0, en `main`) o queda como experimento.
- **Tests de pantallas**: hay tests con Vitest de la lógica pura y de los componentes base de `shared/` (`@vue/test-utils`), pero no de las pantallas (listado, detalle, formulario, cuentas), que necesitan simular la API. Hoy las cubre la suite `simaveh-e2e`.
- **Publicación**: dónde se publica el front, con qué URL de API y con qué CORS. El servidor que publique el front tiene que reenviar a la API también `/mantenimientos-proximos`, además de `/simaveh`, `/version` y `/auth`.
- **Próximos mantenimientos**: si el Administrador necesita filtrar la lista del inicio (por vehículo o por estado) cuando tenga muchos vehículos, y si hace falta una vista por vehículo en el detalle del automóvil (la API ya acepta `vehiculoId`).
