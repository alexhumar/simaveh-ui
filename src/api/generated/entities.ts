/**
 * Generado por scripts/gen-entity-metadata.ts a partir de openapi/simaveh.json.
 * No editar a mano: se regenera con `npm run api:gen`.
 */
import type { EntityMeta } from '../../entities/types';

export type EntitySet = 'Aceites' | 'Automoviles' | 'CategoriasMarca' | 'Direcciones' | 'EntidadesReparadoras' | 'EquipamientosAirbags' | 'Fluidos' | 'FuentesEnergia' | 'GruposModelo' | 'KitsRepuestos' | 'Localidades' | 'Mantenimientos' | 'Marcas' | 'ModelosVehiculo' | 'Monedas' | 'Neumaticos' | 'Paises' | 'Partidos' | 'PeriodicidadesMantenimiento' | 'Piezas' | 'PresionesNeumatico' | 'Provincias' | 'Reparadores' | 'Repuestos' | 'ServiciosReparadores' | 'Telefonos' | 'TiposCambio' | 'TiposDocumento' | 'TiposEntidadReparadora' | 'TiposFuenteEnergia' | 'TiposTelefono' | 'UbicacionesPieza' | 'Usuarios';

/** Namespace de los tipos del modelo, para los casts de OData (`Navegacion/<namespace>.<Tipo>/Campo`). */
export const MODEL_NAMESPACE = 'SiMaVeh.Domain.Models';

/** Maximo de elementos por respuesta de las colecciones de la API (`x-simaveh-tamanio-pagina`): un `$top` mayor devuelve esta cantidad. */
export const TAMANIO_PAGINA_API = 25;

export const ENTITY_SETS = ["Aceites","Automoviles","CategoriasMarca","Direcciones","EntidadesReparadoras","EquipamientosAirbags","Fluidos","FuentesEnergia","GruposModelo","KitsRepuestos","Localidades","Mantenimientos","Marcas","ModelosVehiculo","Monedas","Neumaticos","Paises","Partidos","PeriodicidadesMantenimiento","Piezas","PresionesNeumatico","Provincias","Reparadores","Repuestos","ServiciosReparadores","Telefonos","TiposCambio","TiposDocumento","TiposEntidadReparadora","TiposFuenteEnergia","TiposTelefono","UbicacionesPieza","Usuarios"] as const satisfies readonly EntitySet[];

export const ENTITY_METADATA: Record<EntitySet, EntityMeta> = {
  "Aceites": {
    "set": "Aceites",
    "type": "Aceite",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Descripcion",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      },
      {
        "name": "ViscosidadSAEBajaTemperatura",
        "nullable": false,
        "kind": "integer",
        "min": 0,
        "max": 2147483647
      },
      {
        "name": "ViscosidadSAEAltaTemperatura",
        "nullable": false,
        "kind": "integer",
        "min": 0,
        "max": 2147483647
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "RecomendacionesModeloVehiculo",
        "collection": true,
        "targetType": "ModeloVehiculo",
        "targetSets": [
          "ModelosVehiculo"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Automoviles": {
    "set": "Automoviles",
    "type": "Automovil",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Kilometraje",
        "nullable": false,
        "kind": "decimal",
        "min": 0
      },
      {
        "name": "AnioFabricacion",
        "nullable": false,
        "kind": "integer",
        "min": 1890,
        "minExclusive": true,
        "max": 2147483647
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      },
      {
        "name": "Patente",
        "nullable": false,
        "kind": "string",
        "minLength": 1,
        "pattern": "^([A-Z]{3}[0-9]{3}|[A-Z]{2}[0-9]{3}[A-Z]{2}|[A-Z]{3}[0-9]{4})$",
        "mensajePatron": "La patente tiene que tener el formato AAA123, AA123BB o ABC1234.",
        "mayusculas": true
      },
      {
        "name": "NumeroChasis",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "CodigoColorPintura",
        "nullable": true,
        "kind": "string"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "ModeloVehiculo",
        "collection": false,
        "targetType": "ModeloVehiculo",
        "targetSets": [
          "ModelosVehiculo"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Usuario",
        "collection": false,
        "targetType": "Usuario",
        "targetSets": [
          "Usuarios"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "ServiciosReparadores",
        "collection": true,
        "targetType": "ServicioReparador",
        "targetSets": [
          "ServiciosReparadores"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador",
      "Usuario"
    ],
    "rolesModificacion": [
      "Administrador",
      "Usuario"
    ],
    "rolesBaja": [
      "Administrador",
      "Usuario"
    ],
    "altasDesdePadre": []
  },
  "CategoriasMarca": {
    "set": "CategoriasMarca",
    "type": "CategoriaMarca",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Marcas",
        "collection": true,
        "targetType": "Marca",
        "targetSets": [
          "Marcas"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Direcciones": {
    "set": "Direcciones",
    "type": "Direccion",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Calle",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "NumeroCalle",
        "nullable": false,
        "kind": "integer",
        "min": 0,
        "minExclusive": true,
        "max": 2147483647
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Localidad",
        "collection": false,
        "targetType": "Localidad",
        "targetSets": [
          "Localidades"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "EntidadesReparadoras": {
    "set": "EntidadesReparadoras",
    "type": "EntidadReparadora",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "TipoEntidadReparadora",
        "collection": false,
        "targetType": "TipoEntidadReparadora",
        "targetSets": [
          "TiposEntidadReparadora"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "ServiciosReparadores",
        "collection": true,
        "targetType": "ServicioReparador",
        "targetSets": [
          "ServiciosReparadores"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      },
      {
        "name": "Reparadores",
        "collection": true,
        "targetType": "Reparador",
        "targetSets": [
          "Reparadores"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      },
      {
        "name": "Direccion",
        "collection": false,
        "targetType": "Direccion",
        "targetSets": [
          "Direcciones"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "EquipamientosAirbags": {
    "set": "EquipamientosAirbags",
    "type": "EquipamientoAirbags",
    "key": {
      "name": "Id",
      "kind": "string"
    },
    "fields": [
      {
        "name": "Id",
        "nullable": false,
        "kind": "string"
      },
      {
        "name": "Conductor",
        "nullable": false,
        "kind": "boolean"
      },
      {
        "name": "Acompanante",
        "nullable": false,
        "kind": "boolean"
      },
      {
        "name": "DelanteroIzquierdo",
        "nullable": false,
        "kind": "enum",
        "enumValues": [
          "NoPosee",
          "Lateral",
          "Cortina",
          "Ambos"
        ]
      },
      {
        "name": "DelanteroDerecho",
        "nullable": false,
        "kind": "enum",
        "enumValues": [
          "NoPosee",
          "Lateral",
          "Cortina",
          "Ambos"
        ]
      },
      {
        "name": "TraseroIzquierdo",
        "nullable": false,
        "kind": "enum",
        "enumValues": [
          "NoPosee",
          "Lateral",
          "Cortina",
          "Ambos"
        ]
      },
      {
        "name": "TraseroDerecho",
        "nullable": false,
        "kind": "enum",
        "enumValues": [
          "NoPosee",
          "Lateral",
          "Cortina",
          "Ambos"
        ]
      }
    ],
    "alMenosUno": [],
    "navigations": [],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Fluidos": {
    "set": "Fluidos",
    "type": "Fluido",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Descripcion",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "FuentesEnergia": {
    "set": "FuentesEnergia",
    "type": "FuenteEnergia",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Marca",
        "collection": false,
        "targetType": "Marca",
        "targetSets": [
          "Marcas"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "TipoFuenteEnergia",
        "collection": false,
        "targetType": "TipoFuenteEnergia",
        "targetSets": [
          "TiposFuenteEnergia"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "RecomendacionesModeloVehiculo",
        "collection": true,
        "targetType": "ModeloVehiculo",
        "targetSets": [
          "ModelosVehiculo"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "GruposModelo": {
    "set": "GruposModelo",
    "type": "GrupoModelo",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Marca",
        "collection": false,
        "targetType": "Marca",
        "targetSets": [
          "Marcas"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "KitsRepuestos": {
    "set": "KitsRepuestos",
    "type": "Kit",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      },
      {
        "name": "Nombre",
        "nullable": true,
        "kind": "string"
      },
      {
        "name": "Descripcion",
        "nullable": true,
        "kind": "string"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Marca",
        "collection": false,
        "targetType": "Marca",
        "targetSets": [
          "Marcas"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Repuestos",
        "collection": true,
        "targetType": "Repuesto",
        "targetSets": [
          "Repuestos"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Localidades": {
    "set": "Localidades",
    "type": "Localidad",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "CPA",
        "nullable": true,
        "kind": "string",
        "pattern": "^([A-Z][0-9]{4}[A-Z]{3}|[0-9]{4,5})?$",
        "mensajePatron": "El código postal tiene que ser un CPA (A1234ABC) o tener 4 o 5 dígitos.",
        "mayusculas": true
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Partido",
        "collection": false,
        "targetType": "Partido",
        "targetSets": [
          "Partidos"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Mantenimientos": {
    "set": "Mantenimientos",
    "type": "Mantenimiento",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Accion",
        "nullable": false,
        "kind": "enum",
        "enumValues": [
          "Reparacion",
          "Reemplazo"
        ]
      },
      {
        "name": "MontoRecambio",
        "nullable": false,
        "kind": "decimal",
        "min": 0
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Recambio",
        "collection": false,
        "targetType": "Recambio",
        "targetSets": [
          "KitsRepuestos",
          "Repuestos"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "MonedaMontoRecambio",
        "collection": false,
        "targetType": "Moneda",
        "targetSets": [
          "Monedas"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "ServicioReparador",
        "collection": false,
        "targetType": "ServicioReparador",
        "targetSets": [
          "ServiciosReparadores"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Reparador",
        "collection": false,
        "targetType": "Reparador",
        "targetSets": [
          "Reparadores"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador",
      "Usuario"
    ],
    "rolesBaja": [
      "Administrador",
      "Usuario"
    ],
    "altasDesdePadre": [
      {
        "navegacionHijo": "ServicioReparador",
        "setPadre": "ServiciosReparadores",
        "navegacionPadre": "Mantenimientos",
        "roles": [
          "Administrador",
          "Usuario"
        ]
      }
    ]
  },
  "Marcas": {
    "set": "Marcas",
    "type": "Marca",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Categorias",
        "collection": true,
        "targetType": "CategoriaMarca",
        "targetSets": [
          "CategoriasMarca"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "ModelosVehiculo": {
    "set": "ModelosVehiculo",
    "type": "ModeloVehiculo",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Version",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "GrupoModelo",
        "collection": false,
        "targetType": "GrupoModelo",
        "targetSets": [
          "GruposModelo"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Airbags",
        "collection": false,
        "targetType": "EquipamientoAirbags",
        "targetSets": [
          "EquipamientosAirbags"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "TipoFuenteEnergia",
        "collection": false,
        "targetType": "TipoFuenteEnergia",
        "targetSets": [
          "TiposFuenteEnergia"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "AceitesRecomendados",
        "collection": true,
        "targetType": "Aceite",
        "targetSets": [
          "Aceites"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      },
      {
        "name": "FuentesEnergiaRecomendadas",
        "collection": true,
        "targetType": "FuenteEnergia",
        "targetSets": [
          "FuentesEnergia"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      },
      {
        "name": "RepuestosRecomendados",
        "collection": true,
        "targetType": "Repuesto",
        "targetSets": [
          "Repuestos"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      },
      {
        "name": "PresionesNeumaticoRecomendadas",
        "collection": true,
        "targetType": "PresionNeumatico",
        "targetSets": [
          "PresionesNeumatico"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Monedas": {
    "set": "Monedas",
    "type": "Moneda",
    "key": {
      "name": "Id",
      "kind": "string"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "string",
        "minLength": 1,
        "pattern": "^[A-Z]{3}$",
        "mensajePatron": "El código de la moneda tiene que tener tres letras (código ISO 4217, por ejemplo ARS).",
        "mayusculas": true
      }
    ],
    "alMenosUno": [],
    "navigations": [],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Neumaticos": {
    "set": "Neumaticos",
    "type": "Neumatico",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Modelo",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Tipo",
        "nullable": false,
        "kind": "enum",
        "enumValues": [
          "Pasajero",
          "CamionLigero",
          "TrailerEspecial",
          "UsoTemporal"
        ]
      },
      {
        "name": "ConstruccionCarcasa",
        "nullable": false,
        "kind": "enum",
        "enumValues": [
          "CintasOpuestas",
          "Diagonal",
          "Radial"
        ]
      },
      {
        "name": "RelacionAnchoAlto",
        "nullable": true,
        "kind": "integer",
        "min": -2147483648,
        "max": 2147483647
      },
      {
        "name": "DiametroLLanta",
        "nullable": false,
        "kind": "integer",
        "min": 0,
        "minExclusive": true,
        "max": 2147483647
      },
      {
        "name": "AnchuraSeccionalNominal",
        "nullable": false,
        "kind": "integer",
        "min": 0,
        "minExclusive": true,
        "max": 2147483647
      },
      {
        "name": "IndiceCarga",
        "nullable": false,
        "kind": "integer",
        "min": 0,
        "minExclusive": true,
        "max": 2147483647
      },
      {
        "name": "IndiceVelocidad",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Marca",
        "collection": false,
        "targetType": "Marca",
        "targetSets": [
          "Marcas"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Paises": {
    "set": "Paises",
    "type": "Pais",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Provincias",
        "collection": true,
        "targetType": "Provincia",
        "targetSets": [
          "Provincias"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Partidos": {
    "set": "Partidos",
    "type": "Partido",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Provincia",
        "collection": false,
        "targetType": "Provincia",
        "targetSets": [
          "Provincias"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Localidades",
        "collection": true,
        "targetType": "Localidad",
        "targetSets": [
          "Localidades"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "PeriodicidadesMantenimiento": {
    "set": "PeriodicidadesMantenimiento",
    "type": "PeriodicidadMantenimiento",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Kilometros",
        "nullable": true,
        "kind": "integer",
        "min": 0,
        "minExclusive": true
      },
      {
        "name": "Dias",
        "nullable": true,
        "kind": "integer",
        "min": 0,
        "minExclusive": true,
        "max": 2147483647
      },
      {
        "name": "Meses",
        "nullable": true,
        "kind": "integer",
        "min": 0,
        "minExclusive": true,
        "max": 2147483647
      },
      {
        "name": "Anios",
        "nullable": true,
        "kind": "integer",
        "min": 0,
        "minExclusive": true,
        "max": 2147483647
      },
      {
        "name": "EsDefault",
        "nullable": false,
        "kind": "boolean"
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [
      {
        "campos": [
          "Kilometros",
          "Dias",
          "Meses",
          "Anios"
        ],
        "nombre": "Plazos"
      }
    ],
    "navigations": [
      {
        "name": "ModeloVehiculo",
        "collection": false,
        "targetType": "ModeloVehiculo",
        "targetSets": [
          "ModelosVehiculo"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Repuesto",
        "collection": false,
        "targetType": "Repuesto",
        "targetSets": [
          "Repuestos"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Piezas": {
    "set": "Piezas",
    "type": "Pieza",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Descripcion",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "UbicacionPieza",
        "collection": false,
        "targetType": "UbicacionPieza",
        "targetSets": [
          "UbicacionesPieza"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "PresionesNeumatico": {
    "set": "PresionesNeumatico",
    "type": "PresionNeumatico",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "RuedasDelanteras",
        "nullable": false,
        "kind": "decimal",
        "min": 0,
        "minExclusive": true
      },
      {
        "name": "RuedasTraseras",
        "nullable": false,
        "kind": "decimal",
        "min": 0,
        "minExclusive": true
      },
      {
        "name": "VehiculoCargado",
        "nullable": false,
        "kind": "boolean"
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Neumatico",
        "collection": false,
        "targetType": "Neumatico",
        "targetSets": [
          "Neumaticos"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "RecomendacionesModeloVehiculo",
        "collection": true,
        "targetType": "ModeloVehiculo",
        "targetSets": [
          "ModelosVehiculo"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Provincias": {
    "set": "Provincias",
    "type": "Provincia",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Pais",
        "collection": false,
        "targetType": "Pais",
        "targetSets": [
          "Paises"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Partidos",
        "collection": true,
        "targetType": "Partido",
        "targetSets": [
          "Partidos"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Reparadores": {
    "set": "Reparadores",
    "type": "Reparador",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Apellido",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "NumeroDocumento",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "TipoDocumento",
        "collection": false,
        "targetType": "TipoDocumento",
        "targetSets": [
          "TiposDocumento"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Telefonos",
        "collection": true,
        "targetType": "Telefono",
        "targetSets": [
          "Telefonos"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      },
      {
        "name": "EntidadesReparadoras",
        "collection": true,
        "targetType": "EntidadReparadora",
        "targetSets": [
          "EntidadesReparadoras"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Repuestos": {
    "set": "Repuestos",
    "type": "Repuesto",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      },
      {
        "name": "CodigoIdentificador",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Marca",
        "collection": false,
        "targetType": "Marca",
        "targetSets": [
          "Marcas"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "TargetMantenimiento",
        "collection": false,
        "targetType": "TargetMantenimiento",
        "targetSets": [
          "Aceites",
          "Fluidos",
          "Piezas"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "PeriodicidadesMantenimiento",
        "collection": true,
        "targetType": "PeriodicidadMantenimiento",
        "targetSets": [
          "PeriodicidadesMantenimiento"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      },
      {
        "name": "Kits",
        "collection": true,
        "targetType": "Kit",
        "targetSets": [
          "KitsRepuestos"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      },
      {
        "name": "RecomendacionesModeloVehiculo",
        "collection": true,
        "targetType": "ModeloVehiculo",
        "targetSets": [
          "ModelosVehiculo"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": true
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "ServiciosReparadores": {
    "set": "ServiciosReparadores",
    "type": "ServicioReparador",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "FechaInicio",
        "nullable": false,
        "kind": "datetime",
        "comparaciones": [
          {
            "operador": "menorOIgual",
            "campo": "FechaFin"
          }
        ]
      },
      {
        "name": "FechaFin",
        "nullable": false,
        "kind": "datetime",
        "comparaciones": [
          {
            "operador": "mayorOIgual",
            "campo": "FechaInicio"
          }
        ]
      },
      {
        "name": "MontoManoObra",
        "nullable": false,
        "kind": "decimal"
      },
      {
        "name": "KilometrajeVehiculo",
        "nullable": false,
        "kind": "decimal",
        "min": 0,
        "minExclusive": true
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "Mantenimientos",
        "collection": true,
        "targetType": "Mantenimiento",
        "targetSets": [
          "Mantenimientos"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": false
      },
      {
        "name": "EntidadReparadora",
        "collection": false,
        "targetType": "EntidadReparadora",
        "targetSets": [
          "EntidadesReparadoras"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Vehiculo",
        "collection": false,
        "targetType": "Vehiculo",
        "targetSets": [
          "Automoviles"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "MonedaMontoManoObra",
        "collection": false,
        "targetType": "Moneda",
        "targetSets": [
          "Monedas"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador",
      "Usuario"
    ],
    "rolesBaja": [
      "Administrador",
      "Usuario"
    ],
    "altasDesdePadre": [
      {
        "navegacionHijo": "Vehiculo",
        "setPadre": "Automoviles",
        "navegacionPadre": "ServiciosReparadores",
        "roles": [
          "Administrador",
          "Usuario"
        ]
      }
    ]
  },
  "Telefonos": {
    "set": "Telefonos",
    "type": "Telefono",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Numero",
        "nullable": false,
        "kind": "string",
        "minLength": 1,
        "maxLength": 20,
        "pattern": "^\\+?[0-9]+([ -][0-9]+)*$",
        "mensajePatron": "El teléfono solo puede tener dígitos, un + al principio y espacios o guiones entre los números."
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "TipoTelefono",
        "collection": false,
        "targetType": "TipoTelefono",
        "targetSets": [
          "TiposTelefono"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Persona",
        "collection": false,
        "targetType": "Persona",
        "targetSets": [
          "Reparadores",
          "Usuarios"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador",
      "Usuario"
    ],
    "rolesBaja": [
      "Administrador",
      "Usuario"
    ],
    "altasDesdePadre": [
      {
        "navegacionHijo": "Persona",
        "setPadre": "Usuarios",
        "navegacionPadre": "Telefonos",
        "roles": [
          "Administrador",
          "Usuario"
        ]
      }
    ]
  },
  "TiposCambio": {
    "set": "TiposCambio",
    "type": "TipoCambio",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "CoeficienteCambio",
        "nullable": false,
        "kind": "decimal",
        "min": 0,
        "minExclusive": true
      },
      {
        "name": "Fecha",
        "nullable": false,
        "kind": "datetime"
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "MonedaOrigen",
        "collection": false,
        "targetType": "Moneda",
        "targetSets": [
          "Monedas"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "MonedaDestino",
        "collection": false,
        "targetType": "Moneda",
        "targetSets": [
          "Monedas"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "TiposDocumento": {
    "set": "TiposDocumento",
    "type": "TipoDocumento",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Descripcion",
        "nullable": true,
        "kind": "string",
        "maxLength": 100
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "TiposEntidadReparadora": {
    "set": "TiposEntidadReparadora",
    "type": "TipoEntidadReparadora",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Descripcion",
        "nullable": true,
        "kind": "string",
        "maxLength": 100
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "TiposFuenteEnergia": {
    "set": "TiposFuenteEnergia",
    "type": "TipoFuenteEnergia",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Descripcion",
        "nullable": true,
        "kind": "string",
        "maxLength": 100
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "TiposTelefono": {
    "set": "TiposTelefono",
    "type": "TipoTelefono",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Descripcion",
        "nullable": true,
        "kind": "string",
        "maxLength": 100
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "UbicacionesPieza": {
    "set": "UbicacionesPieza",
    "type": "UbicacionPieza",
    "key": {
      "name": "Id",
      "kind": "string"
    },
    "fields": [
      {
        "name": "Id",
        "nullable": false,
        "kind": "string"
      },
      {
        "name": "Izquierda",
        "nullable": false,
        "kind": "boolean"
      },
      {
        "name": "Superior",
        "nullable": false,
        "kind": "boolean"
      }
    ],
    "alMenosUno": [],
    "navigations": [],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  },
  "Usuarios": {
    "set": "Usuarios",
    "type": "Usuario",
    "key": {
      "name": "Id",
      "kind": "number"
    },
    "fields": [
      {
        "name": "Nombre",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Apellido",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "NumeroDocumento",
        "nullable": false,
        "kind": "string",
        "minLength": 1
      },
      {
        "name": "Id",
        "nullable": false,
        "kind": "integer"
      }
    ],
    "alMenosUno": [],
    "navigations": [
      {
        "name": "TipoDocumento",
        "collection": false,
        "targetType": "TipoDocumento",
        "targetSets": [
          "TiposDocumento"
        ],
        "canSet": true,
        "canAdd": false,
        "canRemove": false
      },
      {
        "name": "Telefonos",
        "collection": true,
        "targetType": "Telefono",
        "targetSets": [
          "Telefonos"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": false
      },
      {
        "name": "Vehiculos",
        "collection": true,
        "targetType": "Vehiculo",
        "targetSets": [
          "Automoviles"
        ],
        "canSet": false,
        "canAdd": true,
        "canRemove": false
      }
    ],
    "rolesAlta": [
      "Administrador"
    ],
    "rolesModificacion": [
      "Administrador",
      "Usuario"
    ],
    "rolesBaja": [
      "Administrador"
    ],
    "altasDesdePadre": []
  }
};
