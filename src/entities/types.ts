import type { HttpClient } from '@angular/common/http';

/** Entidad tal como la devuelve la API (propiedades en PascalCase). */
export type EntityRecord = Record<string, unknown>;
export type EntityKey = string | number;

export type FieldKind = 'string' | 'integer' | 'decimal' | 'boolean' | 'datetime' | 'enum';

export interface FieldMeta {
  name: string;
  kind: FieldKind;
  nullable: boolean;
  enumValues?: string[];
  min?: number;
  max?: number;
  /** El mínimo / máximo no se incluye ("mayor que", exclusiveMinimum del contrato). */
  minExclusive?: boolean;
  maxExclusive?: boolean;
  minLength?: number;
  maxLength?: number;
  /** Formato del texto (pattern del contrato), con el mensaje de la API (x-simaveh-mensaje-patron). */
  pattern?: string;
  mensajePatron?: string;
  /** La API guarda el texto en mayúsculas (x-simaveh-mayusculas): el formato se valida sobre el valor en mayúsculas. */
  mayusculas?: boolean;
  /** Reglas que comparan el campo con otro de la entidad (x-simaveh-comparaciones). */
  comparaciones?: Comparacion[];
}

export type OperadorComparacion = 'igual' | 'distinto' | 'menor' | 'menorOIgual' | 'mayor' | 'mayorOIgual';

export interface Comparacion {
  operador: OperadorComparacion;
  /** Campo de la misma entidad. */
  campo: string;
}

/** Al menos uno de los campos tiene que tener valor (x-simaveh-al-menos-uno). */
export interface ReglaAlMenosUno {
  campos: string[];
  /** Nombre con que la API informa el error (ej. Plazos). */
  nombre: string;
}

export interface NavigationMeta {
  name: string;
  collection: boolean;
  /** Tipo declarado (puede ser abstracto, ej. Persona). */
  targetType: string;
  /** Entity sets cuyo tipo es targetType o deriva de el. */
  targetSets: string[];
  /** Navegacion simple asignable con PUT .../$ref. */
  canSet: boolean;
  /** Coleccion: se pueden agregar (POST .../$ref) / quitar (DELETE .../$ref) elementos. */
  canAdd: boolean;
  canRemove: boolean;
}

export interface EntityMeta {
  set: string;
  type: string;
  key: { name: string; kind: 'number' | 'string' };
  fields: FieldMeta[];
  /** Reglas entre campos de la entidad, del contrato. */
  alMenosUno: ReglaAlMenosUno[];
  navigations: NavigationMeta[];
  /** Roles que pueden crear con POST /Set (x-simaveh-roles del contrato). */
  rolesAlta: string[];
  /** Roles que pueden modificar (PUT/PATCH) y cambiar relaciones ($ref). */
  rolesModificacion: string[];
  /** Roles que pueden borrar. */
  rolesBaja: string[];
  /** Formas de crear la entidad ya vinculada a un padre (POST /Padre(k)/Navegacion). */
  altasDesdePadre: AltaDesdePadre[];
}

/**
 * Alta de un hijo desde su padre: POST /{setPadre}({clave})/{navegacionPadre}. El hijo queda vinculado por
 * {navegacionHijo} (ej. Servicio.Vehiculo desde Automoviles(5)/ServiciosReparadores).
 */
export interface AltaDesdePadre {
  navegacionHijo: string;
  setPadre: string;
  navegacionPadre: string;
  roles: string[];
}

export interface ODataListParams {
  $top?: number;
  $skip?: number;
  $filter?: string;
  $count?: boolean;
  $orderby?: string[];
  $select?: string[];
  $expand?: string[];
}

export interface ODataCollection {
  value?: EntityRecord[];
  '@odata.count'?: number;
}

/**
 * Firma comun de las funciones CRUD generadas por orval. Reciben el `HttpClient` despues de los datos.
 * Los modelos generados no tienen index signature y no son asignables a `EntityRecord`, asi que `entity-api.ts`
 * convierte cada set con `as unknown as EntityApi`. La sintaxis de metodo (parametros bivariantes) deja que las
 * firmas concretas encajen en los parametros.
 */
export interface EntityApi {
  list(params: ODataListParams | undefined, http: HttpClient, signal?: AbortSignal): Promise<ODataCollection>;
  get(
    id: EntityKey,
    params: Pick<ODataListParams, '$select' | '$expand'> | undefined,
    http: HttpClient,
    signal?: AbortSignal,
  ): Promise<EntityRecord>;
  create(data: EntityRecord, http: HttpClient): Promise<EntityRecord>;
  update(id: EntityKey, data: EntityRecord, http: HttpClient): Promise<unknown>;
  remove(id: EntityKey, http: HttpClient): Promise<unknown>;
}
