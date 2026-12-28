# 06 - Detalle

Pantalla `/:slug/:id`, común a las 33 entidades.

## Encabezado

- Arriba, las migas: el nombre de la entidad en plural ("Grupos de modelo"), con link al listado (con su búsqueda y página si se venía de ahí).
- Como título, el texto que la representa ([09](09-presentacion-por-entidad.md#representación-de-una-entidad)), ej. "206". En un automóvil, la patente como placa ([09](09-presentacion-por-entidad.md#patente-como-placa)).
- Botones, con ícono:
  - **Volver**: al listado, con su búsqueda y página si se venía de ahí.
  - **Editar**: si la cuenta puede modificar.
  - **Eliminar**: si puede borrar.

## Datos

- Una tarjeta con todas las propiedades simples (etiqueta y valor, con el mismo formato que el listado).
- Las **relaciones simples** (ej. "Marca"), con el texto de la entidad relacionada como **link a su detalle**. Así, el rol Usuario puede consultar los catálogos aunque no estén en su menú.
- Si la relación es a un tipo abstracto (ej. la persona de un teléfono), el link va al detalle del tipo concreto (Reparador o Usuario).
- Si no existe, o es ajeno a la cuenta: "No se pudo cargar …" con el mensaje de la API.

## Colecciones

Una tarjeta por cada relación de colección (ej. "Categorías" en una Marca, "Mantenimientos" en un Servicio):

- El título de la relación.
- Lista **paginada de a 10**, cada elemento con link a su detalle. Abajo, el rango y el total ("1 – 10 de 24") y los botones de página anterior y siguiente. Si se quita el último elemento de una página, se pasa a la anterior.
- **Agregar**: un selector con búsqueda que excluye los elementos ya agregados, y el botón "Agregar". Aparece si la API admite agregar en esa relación y la cuenta puede modificar la entidad.
- **Quitar**: un botón por elemento ("Quitar de la relación"). Aparece si la API admite quitar y la cuenta puede modificar.
- Qué relaciones admiten agregar o quitar sale del contrato (columna "Asignación" de cada entidad en `simaveh/specs/02-dominio/`).
- Un error al agregar o quitar se muestra como notificación: "No se pudo actualizar la relación." y el mensaje de la API.
- Para el rol Usuario, las colecciones muestran solo lo suyo. Por ejemplo, los servicios de un taller muestran solo los propios.

## Eliminar

- Pide confirmación: "¿Eliminar _X_? Esta acción no se puede deshacer.".
- Si se borra: notificación "_Entidad_ eliminada/o." y vuelve al listado (con su búsqueda y página, si se venía de ahí).
- Si la API lo rechaza, el error se muestra dentro del modal. Por ejemplo, algo que otros registros referencian no se borra, y la API dice qué lo bloquea: "No se puede borrar porque está relacionado con: grupos de modelo. Primero hay que quitar o reasignar esas relaciones." (API 0.17.0; ver `simaveh/specs/08-persistencia-y-operacion.md`).
