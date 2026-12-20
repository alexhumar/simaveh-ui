import { isValid, parseISO } from 'date-fns';
import { z } from 'zod';
import type { EntitySet } from '../../../api/generated/entities';
import {
  ENTITIES,
  displayEntity,
  fieldLabel,
  keyOf,
  setOfEntity,
  type EntityDefinition,
} from '../../../entities/registry';
import type { AltaDesdePadre, EntityRecord, FieldMeta, NavigationMeta } from '../../../entities/types';
import { isoALocal, localAIso } from '../../../lib/fechas';
import type { EntityRef } from '../EntitySelect.vue';
import type { ReferenceChange } from './entity-queries';

/** Campos, reglas y valores iniciales del formulario generico, a partir de la metadata de la entidad. */

export const REQUERIDO = 'Campo obligatorio.';

/** Campos editables: la clave numerica la asigna la API; la de texto se carga solo en el alta. */
export const camposEditables = (definition: EntityDefinition, esEdicion: boolean) =>
  definition.fields.filter((f) => f.name !== definition.key.name || (definition.key.kind === 'string' && !esEdicion));

export const esRequerido = (definition: EntityDefinition, field: FieldMeta) =>
  field.name === definition.key.name || (!field.nullable && field.kind !== 'boolean');

export function schemaDeCampo(field: FieldMeta, esClave: boolean): z.ZodType {
  switch (field.kind) {
    case 'string': {
      if (esClave || !field.nullable) return z.string({ error: REQUERIDO }).trim().min(1, REQUERIDO);
      return z
        .string()
        .trim()
        .transform((v) => (v === '' ? null : v))
        .nullable();
    }
    case 'integer':
    case 'decimal': {
      let n = z.number({ error: REQUERIDO });
      if (field.kind === 'integer') n = n.int('Debe ser un número entero.');
      if (field.min !== undefined) n = n.min(field.min, `Mínimo ${field.min}.`);
      if (field.max !== undefined) n = n.max(field.max, `Máximo ${field.max}.`);
      return field.nullable ? n.nullable() : n;
    }
    case 'boolean':
      return z.boolean();
    case 'enum': {
      const e = z.enum(field.enumValues as [string, ...string[]], { error: REQUERIDO });
      return field.nullable ? e.nullable() : e;
    }
    case 'datetime':
      // El campo edita texto local (o FECHA_INCOMPLETA); a la API va en ISO con zona horaria.
      return (field.nullable ? z.string() : z.string().min(1, REQUERIDO))
        .refine((v) => v === '' || isValid(parseISO(v)), 'Valor incompleto o inválido.')
        .transform(localAIso);
  }
}

export function valorInicial(field: FieldMeta, entity?: EntityRecord) {
  const valor = entity?.[field.name];
  if (field.kind === 'datetime') return isoALocal(valor as string | null | undefined);
  if (valor != null) return valor;
  if (field.kind === 'boolean') return false;
  return field.kind === 'string' ? '' : null;
}

/** Entidad asignada a una relacion simple expandida, o null. */
export function relacionInicial(navigation: NavigationMeta, entity?: EntityRecord): EntityRef | null {
  const relacionada = entity?.[navigation.name] as EntityRecord | null | undefined;
  const set = relacionada ? setOfEntity(relacionada, navigation.targetSets) : undefined;
  if (!relacionada || !set) return null;
  return { set, key: keyOf(ENTITIES[set], relacionada), label: displayEntity(relacionada, navigation.targetType) };
}

export const relacionesAsignables = (definition: EntityDefinition) =>
  definition.navigations.filter((n) => !n.collection && n.canSet);

/**
 * Relaciones simples que se muestran en el formulario. Para quien no es administrador, las que apuntan a una persona
 * se limitan a su propio Usuario (la API rechaza cualquier otra), y el dueño de un vehículo no se elige: lo asigna la API.
 */
export function relacionesDelFormulario(definition: EntityDefinition, esAdmin: boolean): NavigationMeta[] {
  const relaciones = relacionesAsignables(definition);
  if (esAdmin) return relaciones;
  return relaciones
    .filter((n) => !(n.targetSets.length === 1 && n.targetSets[0] === 'Usuarios'))
    .map((n) => (n.targetSets.includes('Usuarios') ? { ...n, targetSets: ['Usuarios'] } : n));
}

/** Relacion simple del formulario, con su valor inicial y si es obligatoria. */
export interface RelacionFormulario {
  nombre: string;
  label: string;
  sets: EntitySet[];
  inicial: EntityRef | null;
  requerido: boolean;
}

/**
 * Relaciones del formulario con su valor inicial. En un alta a traves del padre, la relacion con el padre solo ofrece
 * ese set y es obligatoria; una relacion ya asignada tambien, porque la API no permite vaciarla (no hay DELETE $ref).
 */
export function relacionesConValores(
  definition: EntityDefinition,
  esAdmin: boolean,
  alta?: AltaDesdePadre,
  entity?: EntityRecord,
): RelacionFormulario[] {
  return relacionesDelFormulario(definition, esAdmin).map((n) => {
    const inicial = relacionInicial(n, entity);
    const esPadre = n.name === alta?.navegacionHijo;
    return {
      nombre: n.name,
      label: fieldLabel(n.name),
      sets: (esPadre ? [alta!.setPadre] : n.targetSets) as EntitySet[],
      inicial,
      requerido: esPadre || inicial !== null,
    };
  });
}

/**
 * Relaciones a asignar con `$ref` al guardar: las que tienen valor y cambiaron. La del padre no, porque el alta a
 * traves del padre ya la deja hecha.
 */
export function referenciasCambiadas(
  relaciones: RelacionFormulario[],
  valores: Record<string, unknown>,
  navegacionPadre?: string,
): ReferenceChange[] {
  return relaciones
    .filter((r) => r.nombre !== navegacionPadre)
    .map((r) => ({ navigation: r.nombre, valor: valores[r.nombre] as EntityRef | null, inicial: r.inicial }))
    .filter(({ valor, inicial }) => valor && (valor.set !== inicial?.set || valor.key !== inicial?.key))
    .map(({ navigation, valor }) => ({ navigation, targetSet: valor!.set, targetKey: valor!.key }));
}
