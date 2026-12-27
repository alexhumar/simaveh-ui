# 07 - Formulario (alta y edición)

Pantallas `/:slug/nueva` (alta) y `/:slug/:id/editar` (edición), comunes a las 33 entidades. Título: "Nuevo/Nueva _entidad_" o "Editar _entidad_". Arriba, las migas: el plural de la entidad (link al listado) y, en la edición, el registro (link a su detalle).

Requieren permiso de alta o de modificación ([04](04-permisos-en-la-ui.md)). Sin permiso, se muestra "Sin acceso".

## Campos

Se muestran todas las propiedades simples de la entidad, con un input según su tipo:

| Tipo             | Input                                                                                                    | Validación en la interfaz                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Texto            | Campo de texto                                                                                           | Si es obligatorio (no nullable en el contrato), no vacío. Si es opcional, vacío se manda como `null`. Se recortan los espacios, y se pasa a mayúsculas si la API lo guarda así (`x-simaveh-mayusculas`: patente, código postal, código de moneda). Largo máximo del contrato ("Máximo 100 caracteres."). Formato del contrato (`pattern`), con el mensaje de la API: ej. "La patente tiene que tener el formato AAA123, AA123BB o ABC1234.". En un campo opcional, el formato aplica solo si se completa. |
| Entero / decimal | Campo numérico (miles `.`, decimal `,`; el entero no admite decimales; año y número de calle, sin miles) | Mínimo y máximo del contrato: "Mínimo 0." o, si el límite no se incluye, "Tiene que ser mayor que 0.". Un valor fuera de rango no se corrige solo. Vacío: `null` si es opcional; "Campo obligatorio." si no.                                                                                                                                                                                                                                                                                              |
| Booleano         | Interruptor                                                                                              | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Enum             | Desplegable con los valores legibles                                                                     | Valor del enum; obligatorio si no es nullable                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Fecha y hora     | Un solo campo, el de fecha y hora del navegador                                                          | Obligatoria si no es nullable. Se envía en ISO 8601 con la zona horaria local, ej. `2026-11-27T19:00:00-03:00`.                                                                                                                                                                                                                                                                                                                                                                                           |

- Los obligatorios llevan asterisco.
- Los **errores de validación** aparecen debajo del campo al **salir de él**. Al guardar se marcan todos los que falten, también los de las relaciones, y no se envía nada hasta corregirlos. Vale para todos los formularios, incluidos los de inicio de sesión, contraseña y cuentas.
- El campo de fecha y hora es el del navegador: el formato en que se ve (`dd/mm/aaaa` o `mm/dd/aaaa`, 24 h o a. m./p. m.) y el calendario dependen del idioma del navegador, no de la aplicación.
- La **clave numérica** no se muestra: la asigna la API.
- La **clave de texto** (ej. el código de una Moneda) se carga **solo en el alta** y es obligatoria. En la edición no se puede cambiar.
- **Las reglas del dominio vienen del contrato**: la API publica las de sus validadores (ver `simaveh/specs/04-api-odata.md`, "Reglas de validación"), y el front las aplica antes de enviar. No hay reglas escritas a mano por entidad. Además de las de cada campo (tabla de arriba), hay dos reglas entre campos:
  - **Comparación con otro campo** (`x-simaveh-comparaciones`): ej. en un servicio de reparador, la fecha de fin da "No puede ser anterior a «Fecha inicio»." y la de inicio "No puede ser posterior a «Fecha fin».". Si alguno de los dos está vacío, la regla no aplica.
  - **Al menos uno** (`x-simaveh-al-menos-uno`): ej. en una periodicidad de mantenimiento, si no hay ningún plazo, el primero (Kilómetros) da "Completá al menos uno: Kilómetros, Días, Meses o Años.".
  - Se ven aunque otros campos tengan errores, y se corrigen solas al cambiar cualquiera de los campos involucrados.
- Las reglas que la API no publica (condicionales o con lógica propia) las sigue validando solo la API, y sus mensajes se muestran al guardar: ej. el formato del DNI, que depende del tipo de documento, y los **datos repetidos** ("Ya existe una marca con el nombre 'Peugeot'."). Un texto con solo espacios se rechaza en el front y en la API, que también recorta.

## Relaciones simples

- Van en un bloque propio, debajo de los campos, separado con la etiqueta "Relaciones" (si la entidad tiene campos y relaciones).
- Cada relación simple que la API permite asignar aparece como un **selector con búsqueda** (ej. "Marca" en un Grupo de modelo):
  - Busca en la API mientras se escribe, con los mismos criterios que el listado ([05](05-listado.md#búsqueda)).
  - Muestra hasta 20 opciones, ordenadas como el listado.
  - Muestra cada opción con su texto de representación ([09](09-presentacion-por-entidad.md#representación-de-una-entidad)).
- **Tipos abstractos**: si la relación admite varios tipos (ej. la persona de un teléfono: Reparador o Usuario; el recambio de un mantenimiento: Repuesto o Kit; el target de un repuesto: Pieza, Aceite o Fluido), primero se elige el tipo y después la entidad.
- Hay que **elegir una opción de la lista**: si se escribe sin elegir, al salir el campo queda vacío.
- Una relación ya asignada **no se puede vaciar**, solo reemplazar (decisión de diseño de la API, ver `simaveh/specs/decisiones.md`). En la edición se muestra como obligatoria, con asterisco; si se borra, da "Campo obligatorio." y no se guarda. Las que no estaban asignadas son opcionales y tienen un botón para quitar la selección.
- En una relación a un tipo abstracto, cambiar el tipo borra la selección.
- Las colecciones no se editan en el formulario: se gestionan desde el detalle ([06](06-detalle.md#colecciones)).
- Para quien no es Administrador:
  - No aparece el selector del dueño de un automóvil (lo asigna la API).
  - Las relaciones a personas ofrecen solo `Usuarios`.

## Guardado

1. **Alta**: `POST` con las propiedades simples. **Edición**: `PATCH` con las propiedades simples.
2. Después, un `PUT $ref` por cada relación simple que **cambió** (en el alta, las elegidas).
3. Si todo sale bien: notificación "_Entidad_ creada/o" o "actualizada/o", y se va al detalle.

Errores:

- **Si falla el alta o la edición**, se muestra "No se pudo guardar" con los mensajes de la API, y el formulario queda como estaba.
- **Si la entidad se guardó pero falló alguna relación**:
  - En el **alta**, se pasa a la **edición del registro creado** (para no crearlo dos veces) con una notificación: "_Entidad_ guardada/o. No se pudo asignar: Marca, …".
  - En la **edición**, se queda en el formulario con el aviso "Relaciones sin asignar", la lista y el error de la API.

Después de guardar, se refrescan los datos de la entidad y de las entidades relacionadas en todas las pantallas.

## Alta desde el padre

Algunas entidades el rol Usuario no las puede crear sueltas, pero sí **a través de su padre** (ver `simaveh/specs/06-roles-y-propiedad.md`):

| Entidad               | Padre                 | Relación del formulario |
| --------------------- | --------------------- | ----------------------- |
| Servicio de reparador | Automóvil             | "Vehículo"              |
| Mantenimiento         | Servicio de reparador | "Servicio reparador"    |
| Teléfono              | Usuario               | "Persona"               |

En ese caso el formulario de alta:

- Vuelve **obligatoria** la relación con el padre (con asterisco) y limita el selector al set del padre: por ejemplo, el Vehículo de un servicio solo ofrece Automóviles, que para el Usuario son los suyos. Si falta: "Campo obligatorio.".
- Crea con `POST /Padre(k)/Navegacion`: el registro nace vinculado al padre. Después asigna las demás relaciones con `$ref`.
- El Administrador, que sí puede crear suelto, usa el alta normal. Para él la relación con el padre es opcional.

## Cancelar

"Cancelar" vuelve al detalle (edición) o al listado (alta) sin guardar.
