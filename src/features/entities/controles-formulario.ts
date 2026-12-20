import type { Component } from 'vue';
import { CAMPOS_SIN_MILES } from '../../entities/config';
import { enumLabel, fieldLabel, type EntityDefinition } from '../../entities/registry';
import type { FieldMeta } from '../../entities/types';
import CampoFecha from '../../shared/forms/CampoFecha.vue';
import CampoInterruptor from '../../shared/forms/CampoInterruptor.vue';
import CampoNumero from '../../shared/forms/CampoNumero.vue';
import CampoSelector from '../../shared/forms/CampoSelector.vue';
import CampoTexto from '../../shared/forms/CampoTexto.vue';
import { esRequerido } from './data/campos-formulario';

/** Control del formulario generico para un campo: el componente y sus propiedades (sin las del enlace al modelo). */
export interface ControlFormulario {
  nombre: string;
  componente: Component;
  props: Record<string, unknown>;
}

/** Componente segun el tipo del campo, con las propiedades propias de ese tipo. */
function controlDe(f: FieldMeta): { componente: Component; props?: Record<string, unknown> } {
  switch (f.kind) {
    case 'boolean':
      return { componente: CampoInterruptor };
    case 'integer':
      return { componente: CampoNumero, props: { entero: true, sinMiles: CAMPOS_SIN_MILES.has(f.name) } };
    case 'decimal':
      return { componente: CampoNumero };
    case 'datetime':
      return { componente: CampoFecha };
    case 'enum': {
      const opciones = (f.enumValues ?? []).map((v) => ({ value: v, label: enumLabel(v) }));
      return { componente: CampoSelector, props: { opciones, opcional: f.nullable } };
    }
    default:
      return { componente: CampoTexto };
  }
}

/** Un control por campo editable, con su etiqueta y la marca de obligatorio. */
export function controlesDe(definition: EntityDefinition, fields: FieldMeta[]): ControlFormulario[] {
  return fields.map((f) => {
    const { componente, props: propias } = controlDe(f);
    const requerido = esRequerido(definition, f);
    return {
      nombre: f.name,
      componente,
      props: { ...propias, etiqueta: fieldLabel(f.name), ...(requerido && { requerido }) },
    };
  });
}
