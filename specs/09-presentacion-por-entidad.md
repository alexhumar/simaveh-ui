# 09 - Presentación por entidad

La estructura de cada entidad (campos, tipos, relaciones, permisos) sale del contrato. Lo que el contrato no sabe se define a mano en `src/entities/config.ts`: textos, grupo del menú, orden inicial y cómo se representa la entidad. Esta tabla refleja esa configuración.

## Tabla

| Grupo               | Plural                          | Singular                      | Ruta                            | Entity set                  | Botón | Orden inicial       | Se representa con                | Búsqueda de texto en                                                |
| ------------------- | ------------------------------- | ----------------------------- | ------------------------------- | --------------------------- | ----- | ------------------- | -------------------------------- | ------------------------------------------------------------------- |
| Vehículos           | Automóviles                     | Automóvil                     | `/automoviles`                  | Automoviles                 | Nuevo | Patente             | Patente                          | Patente, NumeroChasis, CodigoColorPintura + ModeloVehiculo, Usuario |
| Vehículos           | Modelos de vehículo             | Modelo de vehículo            | `/modelos-vehiculo`             | ModelosVehiculo             | Nuevo | Version             | Version                          | Version + GrupoModelo, Airbags, TipoFuenteEnergia                   |
| Vehículos           | Grupos de modelo                | Grupo de modelo               | `/grupos-modelo`                | GruposModelo                | Nuevo | Nombre              | Nombre                           | Nombre + Marca                                                      |
| Vehículos           | Marcas                          | Marca                         | `/marcas`                       | Marcas                      | Nueva | Nombre              | Nombre                           | Nombre                                                              |
| Vehículos           | Categorías de marca             | Categoría de marca            | `/categorias-marca`             | CategoriasMarca             | Nueva | Nombre              | Nombre                           | Nombre                                                              |
| Vehículos           | Equipamientos de airbags        | Equipamiento de airbags       | `/equipamientos-airbags`        | EquipamientosAirbags        | Nuevo | Id                  | Id                               | Id                                                                  |
| Mantenimiento       | Mantenimientos                  | Mantenimiento                 | `/mantenimientos`               | Mantenimientos              | Nuevo | Id                  | Accion, Id                       | + Recambio, MonedaMontoRecambio, Reparador                          |
| Mantenimiento       | Servicios de reparadores        | Servicio de reparador         | `/servicios-reparadores`        | ServiciosReparadores        | Nuevo | FechaInicio         | FechaInicio                      | + EntidadReparadora, Vehiculo, MonedaMontoManoObra                  |
| Mantenimiento       | Periodicidades de mantenimiento | Periodicidad de mantenimiento | `/periodicidades-mantenimiento` | PeriodicidadesMantenimiento | Nueva | Id                  | Kilometros                       | + ModeloVehiculo, Repuesto                                          |
| Repuestos e insumos | Repuestos                       | Repuesto                      | `/repuestos`                    | Repuestos                   | Nuevo | CodigoIdentificador | CodigoIdentificador              | CodigoIdentificador + Marca, TargetMantenimiento                    |
| Repuestos e insumos | Kits de repuestos               | Kit de repuestos              | `/kits-repuestos`               | KitsRepuestos               | Nuevo | Nombre              | Nombre                           | Nombre, Descripcion + Marca                                         |
| Repuestos e insumos | Piezas                          | Pieza                         | `/piezas`                       | Piezas                      | Nueva | Nombre              | Nombre                           | Nombre, Descripcion + UbicacionPieza                                |
| Repuestos e insumos | Ubicaciones de pieza            | Ubicación de pieza            | `/ubicaciones-pieza`            | UbicacionesPieza            | Nueva | Id                  | Id                               | Id                                                                  |
| Repuestos e insumos | Aceites                         | Aceite                        | `/aceites`                      | Aceites                     | Nuevo | Nombre              | Nombre                           | Nombre, Descripcion                                                 |
| Repuestos e insumos | Fluidos                         | Fluido                        | `/fluidos`                      | Fluidos                     | Nuevo | Nombre              | Nombre                           | Nombre, Descripcion                                                 |
| Repuestos e insumos | Neumáticos                      | Neumático                     | `/neumaticos`                   | Neumaticos                  | Nuevo | Modelo              | Modelo                           | Modelo, IndiceVelocidad + Marca                                     |
| Repuestos e insumos | Presiones de neumático          | Presión de neumático          | `/presiones-neumatico`          | PresionesNeumatico          | Nueva | Id                  | RuedasDelanteras, RuedasTraseras | + Neumatico                                                         |
| Repuestos e insumos | Fuentes de energía              | Fuente de energía             | `/fuentes-energia`              | FuentesEnergia              | Nueva | Nombre              | Nombre                           | Nombre + Marca, TipoFuenteEnergia                                   |
| Reparadores         | Entidades reparadoras           | Entidad reparadora            | `/entidades-reparadoras`        | EntidadesReparadoras        | Nueva | Nombre              | Nombre                           | Nombre + TipoEntidadReparadora, Direccion                           |
| Reparadores         | Reparadores                     | Reparador                     | `/reparadores`                  | Reparadores                 | Nuevo | Apellido            | Apellido, Nombre                 | Nombre, Apellido, NumeroDocumento + TipoDocumento                   |
| Personas            | Usuarios                        | Usuario                       | `/usuarios`                     | Usuarios                    | Nuevo | Apellido            | Apellido, Nombre                 | Nombre, Apellido, NumeroDocumento + TipoDocumento                   |
| Personas            | Teléfonos                       | Teléfono                      | `/telefonos`                    | Telefonos                   | Nuevo | Numero              | Numero                           | + TipoTelefono, Persona                                             |
| Personas            | Direcciones                     | Dirección                     | `/direcciones`                  | Direcciones                 | Nueva | Calle               | Calle, NumeroCalle               | Calle + Localidad                                                   |
| Geografía           | Países                          | País                          | `/paises`                       | Paises                      | Nuevo | Nombre              | Nombre                           | Nombre                                                              |
| Geografía           | Provincias                      | Provincia                     | `/provincias`                   | Provincias                  | Nueva | Nombre              | Nombre                           | Nombre + Pais                                                       |
| Geografía           | Partidos                        | Partido                       | `/partidos`                     | Partidos                    | Nuevo | Nombre              | Nombre                           | Nombre + Provincia                                                  |
| Geografía           | Localidades                     | Localidad                     | `/localidades`                  | Localidades                 | Nueva | Nombre              | Nombre                           | Nombre, CPA + Partido                                               |
| Monedas             | Monedas                         | Moneda                        | `/monedas`                      | Monedas                     | Nueva | Nombre              | Nombre                           | Nombre, Id (código ISO)                                             |
| Monedas             | Tipos de cambio                 | Tipo de cambio                | `/tipos-cambio`                 | TiposCambio                 | Nuevo | Fecha               | Fecha                            | + MonedaOrigen, MonedaDestino                                       |
| Catálogos           | Tipos de documento              | Tipo de documento             | `/tipos-documento`              | TiposDocumento              | Nuevo | Nombre              | Nombre                           | Nombre, Descripcion                                                 |
| Catálogos           | Tipos de entidad reparadora     | Tipo de entidad reparadora    | `/tipos-entidad-reparadora`     | TiposEntidadReparadora      | Nuevo | Nombre              | Nombre                           | Nombre, Descripcion                                                 |
| Catálogos           | Tipos de fuente de energía      | Tipo de fuente de energía     | `/tipos-fuente-energia`         | TiposFuenteEnergia          | Nuevo | Nombre              | Nombre                           | Nombre, Descripcion                                                 |
| Catálogos           | Tipos de teléfono               | Tipo de teléfono              | `/tipos-telefono`               | TiposTelefono               | Nuevo | Nombre              | Nombre                           | Nombre, Descripcion                                                 |

Columnas:

- **Grupo**: grupo del menú del Administrador. El orden de la tabla es el del menú.
- **Botón**: "Nuevo" o "Nueva", según el género gramatical de la entidad.
- **Orden inicial**: campo por el que se ordena el listado al entrar.
- **Búsqueda de texto en**: campos de texto propios en los que busca el listado y, después del `+`, las relaciones simples cuyo texto también se busca: el de su columna, es decir, los campos de "Se representa con" de la entidad relacionada. Los números y las fechas se buscan aparte, en todas las entidades que los tienen ([05](05-listado.md#búsqueda)).

## Representación de una entidad

Cuando una entidad aparece como relación (en el listado, en el detalle, en un selector) o como título de su detalle, se muestra con los campos de la columna "Se representa con", separados por coma. Son también los campos en los que el listado de otra entidad busca por esa relación ([05](05-listado.md#búsqueda)):

- "Pérez, Juan" para un reparador.
- "Reemplazo, 12" para un mantenimiento.
- "32, 30" para una presión de neumático (delanteras y traseras).

Reglas:

- Si la entidad no tiene configuración, se usa `Nombre`; si no tiene nombre, `#Id`.
- Para los **tipos abstractos** se usa el tipo concreto que informa la API (un `Recambio` se muestra como Repuesto, con su código, o como Kit, con su nombre). Si no viene el tipo concreto: `Persona` → Apellido, Nombre; `Vehiculo` → Patente; `Recambio` → código identificador o nombre.
- Sin valor: "—".

### Patente como placa

Los Automóviles se configuran con `tituloComo: 'patente'`: el título de su detalle se muestra como una **placa Mercosur** (fondo blanco, franja azul arriba, caracteres negros en negrita, igual en modo claro y oscuro). La tarjeta de próximos mantenimientos del inicio también muestra así la patente de cada vehículo ([02](02-navegacion-y-layout.md#próximos-mantenimientos)).

- Solo al mostrarla, la patente se separa en grupos: `AB123CD` → "AB 123 CD" (Mercosur) y `ABC123` → "ABC 123" (formato anterior). Un texto con otro formato se muestra tal cual.
- En los listados, selectores y relaciones la patente sigue siendo texto.

## Etiquetas de los campos

Las etiquetas salen del nombre de la propiedad separado en palabras, con tildes: `NumeroDocumento` → "Número documento", `AnioFabricacion` → "Año fabricación". Los casos que no salen bien así están escritos a mano:

| Propiedad                                      | Etiqueta                               |
| ---------------------------------------------- | -------------------------------------- |
| CPA                                            | CPA                                    |
| DiametroLLanta                                 | Diámetro de llanta                     |
| ViscosidadSAEBajaTemperatura / AltaTemperatura | Viscosidad SAE baja / alta temperatura |
| MonedaMontoRecambio                            | Moneda del monto de recambio           |
| MonedaMontoManoObra                            | Moneda del monto de mano de obra       |
| MontoManoObra                                  | Monto de mano de obra                  |
| NumeroCalle                                    | Número                                 |
| EsDefault                                      | Por defecto                            |
| TargetMantenimiento                            | Objetivo de mantenimiento              |
| RecomendacionesModeloVehiculo                  | Modelos de vehículo que lo recomiendan |

## Cambiar la presentación

Para cambiar textos, grupo, orden, columnas, campos de búsqueda o la presentación del título de una entidad, se edita `src/entities/config.ts`. Una entidad nueva de la API que no esté configurada hace **fallar la compilación**: así no queda una entidad sin nombre en el menú.
