import type { AxiosRequestConfig } from 'axios';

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

type RequestOptions = AxiosRequestConfig;

/**
 * Firma comun de las funciones CRUD generadas por orval.
 * Los modelos generados no tienen index signature y no son asignables a `EntityRecord`, asi que `entity-api.ts`
 * convierte cada set con `as unknown as EntityApi`. La sintaxis de metodo (parametros bivariantes) deja que las
 * firmas concretas encajen en los parametros.
 */
export interface EntityApi {
  list(params?: ODataListParams, options?: RequestOptions, signal?: AbortSignal): Promise<ODataCollection>;
  get(
    id: EntityKey,
    params?: Pick<ODataListParams, '$select' | '$expand'>,
    options?: RequestOptions,
    signal?: AbortSignal,
  ): Promise<EntityRecord>;
  create(data: EntityRecord, options?: RequestOptions): Promise<EntityRecord>;
  update(id: EntityKey, data: EntityRecord, options?: RequestOptions): Promise<unknown>;
  remove(id: EntityKey, options?: RequestOptions): Promise<unknown>;
}
