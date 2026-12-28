// Genera, a partir del contrato OpenAPI, dos archivos en src/api/generated/:
// - entities.ts: metadata de cada entity set (campos, clave, navegaciones asignables, roles y altas desde el padre).
// - entity-api.ts: el mapa a las funciones CRUD que genera orval.
// Se ejecuta en `npm run api:gen`, despues de orval.
//
// Uso: node scripts/gen-entity-metadata.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { transformSimavehSpec } from '../openapi/transform.ts';

type Json = Record<string, any>;

const root = new URL('../', import.meta.url);
const raw = JSON.parse(readFileSync(new URL('openapi/simaveh.json', root), 'utf8'));
const spec: Json = transformSimavehSpec(raw);
const schemas: Json = spec.components.schemas;
const responses: Json = spec.components.responses ?? {};
const API_ROOT = '/simaveh/';

const refName = (ref: string | undefined) => ref?.split('/').pop();
const camel = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Esquema de la respuesta 200 de una operacion (resolviendo components/responses). */
function responseSchema(op: Json | undefined): Json | undefined {
  const ok = op?.responses?.['200'];
  if (!ok) return undefined;
  const response = ok.$ref ? responses[refName(ok.$ref)!] : ok;
  return response?.content?.['application/json']?.schema;
}

/** Propiedades de un tipo, incluyendo las heredadas por allOf. */
function propertiesOf(type: string): Json {
  const schema = schemas[type];
  if (!schema) return {};
  const parts: Json[] = schema.allOf ?? [schema];
  return Object.assign({}, ...parts.map((p) => (p.$ref ? propertiesOf(refName(p.$ref)!) : (p.properties ?? {}))));
}

/** Valor de una extension del esquema de un tipo, juntando las de sus tipos base (allOf). */
function schemaExtensionOf(type: string, extension: string): Json[] {
  const schema = schemas[type];
  if (!schema) return [];
  const parts: Json[] = schema.allOf ?? [schema];
  return parts.flatMap((p) => (p.$ref ? schemaExtensionOf(refName(p.$ref)!, extension) : (p[extension] ?? [])));
}

/** Tipo base directo (allOf con $ref), si lo tiene. */
const baseTypeOf = (type: string) => refName(schemas[type]?.allOf?.find((p: Json) => p.$ref)?.$ref);

const isSubtypeOf = (type: string, ancestor: string): boolean => {
  for (let t: string | undefined = type; t; t = baseTypeOf(t)) if (t === ancestor) return true;
  return false;
};

// 1. Entity sets: /simaveh/<Set> con GET de coleccion.
const sets: { set: string; type: string; entityPath: string; ops: Record<string, string> }[] = [];
for (const [path, item] of Object.entries<Json>(spec.paths)) {
  const match = /^\/simaveh\/([A-Za-z]+)$/.exec(path);
  if (!match || !item.get) continue;
  const collection = responseSchema(item.get);
  const collectionSchema = schemas[refName(collection?.$ref)!];
  const type = refName(collectionSchema?.properties?.value?.items?.$ref);
  if (!type) throw new Error(`No se pudo determinar el tipo de ${path}`);
  const set = match[1];
  const entityPath = Object.keys(spec.paths).find(
    (p) => p === `${API_ROOT}${set}({Id})` || p === `${API_ROOT}${set}('{Id}')`,
  );
  if (!entityPath) throw new Error(`${set}: falta el path de la entidad (${API_ROOT}${set}({Id}))`);
  const entity = spec.paths[entityPath];
  const ops = {
    list: item.get?.operationId,
    create: item.post?.operationId,
    get: entity.get?.operationId,
    update: entity.patch?.operationId,
    remove: entity.delete?.operationId,
  };
  for (const [name, id] of Object.entries(ops)) if (!id) throw new Error(`${set}: falta la operacion ${name}`);
  sets.push({ set, type, entityPath, ops });
}
sets.sort((a, b) => a.set.localeCompare(b.set));

// 2. Navegaciones asignables segun los endpoints $ref.
function refEnum(set: string, suffix: string, method: string): string[] {
  const item = spec.paths[`${API_ROOT}${set}({Id})/{navigationProperty}${suffix}`];
  const param = (item?.[method]?.parameters ?? []).find((p: Json) => p.name === 'navigationProperty');
  return param?.schema?.enum ?? [];
}

function fieldOf(name: string, schema: Json) {
  const field: Json = { name, nullable: !!schema.nullable };
  if (schema.$ref) {
    const target = schemas[refName(schema.$ref)!];
    if (!target?.enum) throw new Error(`Campo ${name}: $ref no soportado (${schema.$ref})`);
    Object.assign(field, { kind: 'enum', enumValues: target.enum });
  } else if (schema.type === 'boolean') {
    field.kind = 'boolean';
  } else if (schema.type === 'string') {
    field.kind = schema.format === 'date-time' ? 'datetime' : 'string';
    if (field.kind === 'string' && schema.minLength !== undefined) field.minLength = schema.minLength;
    if (field.kind === 'string' && schema.maxLength !== undefined) field.maxLength = schema.maxLength;
    // Formato (Matches del validador) con el mensaje de la API, y si la API guarda el valor en mayusculas.
    if (field.kind === 'string' && schema.pattern !== undefined) {
      field.pattern = schema.pattern;
      field.mensajePatron = schema['x-simaveh-mensaje-patron'] ?? 'Formato inválido.';
    }
    if (field.kind === 'string' && schema['x-simaveh-mayusculas'] === true) field.mayusculas = true;
  } else if (schema.type === 'number' || schema.type === 'integer') {
    field.kind =
      schema.format === 'decimal' || schema.format === 'double' || schema.format === 'float' ? 'decimal' : 'integer';
    // OpenAPI 3.0: exclusiveMinimum/exclusiveMaximum son booleanos que modifican minimum/maximum.
    if (schema.minimum !== undefined) field.min = schema.minimum;
    if (schema.minimum !== undefined && schema.exclusiveMinimum === true) field.minExclusive = true;
    if (schema.maximum !== undefined) field.max = schema.maximum;
    if (schema.maximum !== undefined && schema.exclusiveMaximum === true) field.maxExclusive = true;
  } else {
    throw new Error(`Campo ${name}: tipo no soportado (${JSON.stringify(schema)})`);
  }
  // Reglas entre campos (extension propia de la API): { operador, propiedad }.
  const comparaciones: Json[] = schema['x-simaveh-comparaciones'] ?? [];
  if (comparaciones.length)
    field.comparaciones = comparaciones.map((c) => {
      if (!OPERADORES.includes(c.operador)) throw new Error(`Campo ${name}: operador no soportado (${c.operador})`);
      return { operador: c.operador, campo: c.propiedad };
    });
  return field;
}

const OPERADORES = ['igual', 'distinto', 'menor', 'menorOIgual', 'mayor', 'mayorOIgual'];

const metadata: Json = {};
for (const { set, type, entityPath } of sets) {
  const canSet = refEnum(set, '/$ref', 'put');
  const canAdd = refEnum(set, '/$ref', 'post');
  const canRemove = refEnum(set, '({IdRelacionado})/$ref', 'delete');
  const fields: Json[] = [];
  const navigations: Json[] = [];
  let keyKind: 'number' | 'string' = 'number';

  for (const [name, schema] of Object.entries<Json>(propertiesOf(type))) {
    const navRef = schema['x-ms-navigationProperty']
      ? refName(schema.allOf?.[0]?.$ref ?? schema.anyOf?.[0]?.$ref)
      : undefined;
    const collectionRef = schema.type === 'array' ? refName(schema.items?.$ref) : undefined;
    const targetType =
      navRef ??
      (collectionRef && (schemas[collectionRef]?.properties || schemas[collectionRef]?.allOf)
        ? collectionRef
        : undefined);

    if (targetType) {
      const collection = !navRef;
      const targetSets = sets.filter((s) => isSubtypeOf(s.type, targetType)).map((s) => s.set);
      navigations.push({
        name,
        collection,
        targetType,
        targetSets,
        canSet: !collection && canSet.includes(name),
        canAdd: collection && canAdd.includes(name),
        canRemove: collection && canRemove.includes(name),
      });
      continue;
    }
    const field = fieldOf(name, schema);
    if (name === 'Id') keyKind = field.kind === 'string' ? 'string' : 'number';
    fields.push(field);
  }

  // Roles por operacion (extension x-simaveh-roles de la matriz de acceso de la API):
  // alta = POST /Set, modificacion = PATCH /Set(k) (tambien vale para $ref), baja = DELETE /Set(k).
  // Una lista vacia es una operacion que ningun rol puede hacer (catalogos de solo lectura, API 0.19.0); que falte la
  // extension es un error del contrato.
  const roles = (op: Json | undefined, operacion: string): string[] => {
    const r = op?.['x-simaveh-roles'];
    if (!Array.isArray(r)) throw new Error(`${set}: el contrato no declara x-simaveh-roles en ${operacion}`);
    return r;
  };
  const rolesAlta = roles(spec.paths[`${API_ROOT}${set}`]?.post, 'el POST');
  const rolesModificacion = roles(spec.paths[entityPath]?.patch, 'el PATCH');
  const rolesBaja = roles(spec.paths[entityPath]?.delete, 'el DELETE');

  // Al menos uno de varios campos (extension propia de la API): { propiedades, nombre, mensaje }.
  const alMenosUno = schemaExtensionOf(type, 'x-simaveh-al-menos-uno').map((r) => {
    const faltantes = r.propiedades.filter((p: string) => !fields.some((f) => f.name === p));
    if (faltantes.length) throw new Error(`${set}: x-simaveh-al-menos-uno con campos desconocidos (${faltantes})`);
    return { campos: r.propiedades, nombre: r.nombre };
  });
  for (const field of fields)
    for (const c of field.comparaciones ?? [])
      if (!fields.some((f) => f.name === c.campo))
        throw new Error(`${set}.${field.name}: x-simaveh-comparaciones con un campo desconocido (${c.campo})`);

  metadata[set] = {
    set,
    type,
    key: { name: 'Id', kind: keyKind },
    fields,
    alMenosUno,
    navigations,
    rolesAlta,
    rolesModificacion,
    rolesBaja,
    altasDesdePadre: [],
  };
}

// 2b. Altas desde el padre: POST /Padre({Id})/Navegacion. El hijo es el entity set destino de esa coleccion; su
//     navegacion simple hacia el padre es la que queda vinculada (ej. ServicioReparador.Vehiculo ↔ Automoviles.ServiciosReparadores).
for (const [path, item] of Object.entries<Json>(spec.paths)) {
  const match = /^\/simaveh\/([A-Za-z]+)\((?:\{Id\}|'\{Id\}')\)\/([A-Za-z]+)$/.exec(path);
  if (!match || !item.post) continue;
  const [, setPadre, navegacionPadre] = match;
  const coleccion = metadata[setPadre]?.navigations.find((n: Json) => n.name === navegacionPadre && n.collection);
  if (!coleccion || coleccion.targetSets.length !== 1)
    throw new Error(`No se pudo resolver el alta desde el padre ${path}`);
  const setHijo = coleccion.targetSets[0];
  const navegacionHijo = metadata[setHijo].navigations.find(
    (n: Json) => !n.collection && n.targetSets.includes(setPadre),
  );
  if (!navegacionHijo) throw new Error(`${setHijo}: no tiene una navegacion simple hacia ${setPadre} (${path})`);
  metadata[setHijo].altasDesdePadre.push({
    navegacionHijo: navegacionHijo.name,
    setPadre,
    navegacionPadre,
    roles: item.post['x-simaveh-roles'] ?? [],
  });
}

// 2c. Namespace de los tipos del modelo (el transform lo quita de los nombres): hace falta para los casts de OData
//     en un $filter sobre una navegacion a un tipo abstracto (ej. Vehiculo/SiMaVeh.Domain.Models.Automovil/Patente).
const tipoConNamespace = Object.keys(raw.components.schemas).find((k) => k.endsWith(`.${sets[0]!.type}`));
const modelNamespace = tipoConNamespace?.slice(0, -(sets[0]!.type.length + 1));
if (!modelNamespace) throw new Error(`No se pudo determinar el namespace del tipo ${sets[0]!.type}`);

// 2d. Paginacion del servidor (x-simaveh-tamanio-pagina): maximo de elementos por respuesta. Cada listado lo tiene que
//     declarar; se toma el menor de todas las colecciones, para que ningun pedido del front pierda elementos.
const TAMANIO = 'x-simaveh-tamanio-pagina';
for (const { set } of sets)
  if (!(spec.paths[`${API_ROOT}${set}`]?.get?.[TAMANIO] > 0))
    throw new Error(`${set}: el contrato no declara ${TAMANIO} en el GET de la coleccion`);
const tamanioPagina = Math.min(
  ...Object.values<Json>(spec.paths)
    .map((item) => item.get?.[TAMANIO])
    .filter((t): t is number => typeof t === 'number' && t > 0),
);

// 3. Emitir el archivo.
const setUnion = sets.map((s) => `'${s.set}'`).join(' | ');
const apiEntries = sets
  .map(
    ({ set, ops }) =>
      `  ${set}: {\n` +
      Object.entries(ops)
        .map(([name, id]) => `    ${name}: api.${camel(id)},`)
        .join('\n') +
      `\n  } as unknown as EntityApi,`,
  )
  .join('\n');

const header = `/**
 * Generado por scripts/gen-entity-metadata.ts a partir de openapi/simaveh.json.
 * No editar a mano: se regenera con \`npm run api:gen\`.
 */
`;

// Metadata y API en archivos separados: la metadata (menu, rutas) no arrastra todo el cliente generado.
const metadataFile = `${header}import type { EntityMeta } from '../../entities/types';

export type EntitySet = ${setUnion};

/** Namespace de los tipos del modelo, para los casts de OData (\`Navegacion/<namespace>.<Tipo>/Campo\`). */
export const MODEL_NAMESPACE = '${modelNamespace}';

/** Maximo de elementos por respuesta de las colecciones de la API (\`x-simaveh-tamanio-pagina\`): un \`$top\` mayor devuelve esta cantidad. */
export const TAMANIO_PAGINA_API = ${tamanioPagina};

export const ENTITY_SETS = ${JSON.stringify(sets.map((s) => s.set))} as const satisfies readonly EntitySet[];

export const ENTITY_METADATA: Record<EntitySet, EntityMeta> = ${JSON.stringify(metadata, null, 2)};
`;

const apiFile = `${header}import * as api from './endpoints';
import type { EntityApi } from '../../entities/types';
import type { EntitySet } from './entities';

/** Funciones CRUD generadas por orval para cada entity set. */
export const ENTITY_API: Record<EntitySet, EntityApi> = {
${apiEntries}
};
`;

writeFileSync(new URL('src/api/generated/entities.ts', root), metadataFile, 'utf8');
writeFileSync(new URL('src/api/generated/entity-api.ts', root), apiFile, 'utf8');
console.log(`entities.ts + entity-api.ts: ${sets.length} entity sets`);
