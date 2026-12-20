<script setup lang="ts">
import { computed, type Component } from 'vue';
import { useRouter } from 'vue-router';
import { z } from 'zod';
import type { EntitySet } from '../../api/generated/entities';
import { useAuth } from '../../core/auth/auth';
import { notificar } from '../../core/notificaciones';
import { CAMPOS_SIN_MILES } from '../../entities/config';
import {
  concordar,
  displayEntity,
  entityPath,
  enumLabel,
  fieldLabel,
  textoNuevo,
  type EntityDefinition,
} from '../../entities/registry';
import type { EntityKey, EntityRecord, FieldMeta } from '../../entities/types';
import CampoFecha from '../../shared/forms/CampoFecha.vue';
import CampoNumero from '../../shared/forms/CampoNumero.vue';
import CampoTexto from '../../shared/forms/CampoTexto.vue';
import Interruptor from '../../shared/forms/Interruptor.vue';
import Selector from '../../shared/forms/Selector.vue';
import { useFormulario, type CampoEnlazado } from '../../shared/forms/formulario';
import Aviso from '../../shared/ui/Aviso.vue';
import Boton from '../../shared/ui/Boton.vue';
import Encabezado, { type Miga } from '../../shared/ui/Encabezado.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import EntitySelect, { type EntityRef } from './EntitySelect.vue';
import {
  REQUERIDO,
  camposEditables,
  esRequerido,
  relacionInicial,
  relacionesDelFormulario,
  schemaDeCampo,
  valorInicial,
} from './data/campos-formulario';
import { ReferenceAssignmentError, useSaveEntity } from './data/entity-queries';

/**
 * Formulario de una entidad. Se monta con la entidad ya cargada (en edicion) y arma campos, reglas y relaciones una
 * sola vez. Las relaciones simples se guardan aparte, con `$ref`, pero se editan en el mismo modelo.
 */
const props = defineProps<{ definition: EntityDefinition; entityKey?: EntityKey; entity?: EntityRecord }>();

const router = useRouter();
const { permisos } = useAuth();
const { definition, entityKey } = props;
const esEdicion = entityKey !== undefined;

/**
 * Alta a traves del padre: si la cuenta no puede crear suelto (ej. un Usuario y un Servicio), la relacion con el
 * padre es obligatoria y el registro se crea ya vinculado (POST /Padre(k)/Navegacion).
 */
const alta = esEdicion ? undefined : permisos.value.altaDesdePadre(definition.set);

const fields = camposEditables(definition, esEdicion);
const relaciones = relacionesDelFormulario(definition, permisos.value.esAdmin).map((n) => {
  const inicial = relacionInicial(n, props.entity);
  const esPadre = n.name === alta?.navegacionHijo;
  return {
    nombre: n.name,
    label: fieldLabel(n.name),
    sets: (esPadre ? [alta!.setPadre] : n.targetSets) as EntitySet[],
    inicial,
    // El padre es obligatorio; una relacion ya asignada, tambien: la API no permite vaciarla (no hay DELETE $ref).
    requerido: esPadre || inicial !== null,
  };
});

/** Control de cada campo segun su tipo, con sus propiedades. */
function controlDe(f: FieldMeta): { componente: Component; props?: Record<string, unknown> } {
  switch (f.kind) {
    case 'boolean':
      return { componente: Interruptor };
    case 'integer':
      return { componente: CampoNumero, props: { entero: true, sinMiles: CAMPOS_SIN_MILES.has(f.name) } };
    case 'decimal':
      return { componente: CampoNumero };
    case 'datetime':
      return { componente: CampoFecha };
    case 'enum': {
      const opciones = (f.enumValues ?? []).map((v) => ({ value: v, label: enumLabel(v) }));
      return { componente: Selector, props: { opciones, opcional: f.nullable } };
    }
    default:
      return { componente: CampoTexto };
  }
}
const controles = fields.map((f) => {
  const { componente, props: propias } = controlDe(f);
  const requerido = esRequerido(definition, f);
  return {
    nombre: f.name,
    componente,
    props: { ...propias, etiqueta: fieldLabel(f.name), ...(requerido && { requerido }) },
  };
});

type Valores = Record<string, unknown>;
const { campo, enviar } = useFormulario<Valores, Valores>({
  inicial: {
    ...Object.fromEntries(fields.map((f) => [f.name, valorInicial(f, props.entity)])),
    ...Object.fromEntries(relaciones.map((r) => [r.nombre, r.inicial])),
  },
  schema: z.object({
    ...Object.fromEntries(fields.map((f) => [f.name, schemaDeCampo(f, f.name === definition.key.name)])),
    ...Object.fromEntries(relaciones.map((r) => [r.nombre, z.custom((v) => v !== null || !r.requerido, REQUERIDO)])),
  }),
  alEnviar: guardar,
});
const campoRelacion = (nombre: string) => campo(nombre) as CampoEnlazado<EntityRef | null>;

const guardado = useSaveEntity(definition.set);
const { isPending: guardando } = guardado;
const errorRelaciones = computed(() => {
  const error = guardado.error.value;
  return error instanceof ReferenceAssignmentError ? error : null;
});
const errorApi = computed(() => errorRelaciones.value?.failed[0]?.error ?? guardado.error.value);
const nombresFallidos = (error: ReferenceAssignmentError) =>
  error.failed.map((f) => fieldLabel(f.navigation)).join(', ');

const detalle = (key: EntityKey) => entityPath(definition.set, key);
const titulo = esEdicion ? `Editar ${definition.singular.toLowerCase()}` : textoNuevo(definition);
const migas: Miga[] = [{ label: definition.plural, to: entityPath(definition.set) }];
if (esEdicion) migas.push({ label: displayEntity(props.entity, definition.type), to: detalle(entityKey) });
const cancelar = esEdicion ? detalle(entityKey) : entityPath(definition.set);

function guardar(valores: Valores) {
  const valorDe = (nombre: string) => valores[nombre] as EntityRef | null;
  const padre = alta ? valorDe(alta.navegacionHijo) : null;
  // Solo las relaciones que cambiaron; la del padre ya queda hecha en el alta.
  const references = relaciones
    .filter((r) => r.nombre !== alta?.navegacionHijo)
    .map((r) => ({ navigation: r.nombre, valor: valorDe(r.nombre), inicial: r.inicial }))
    .filter(({ valor, inicial }) => valor && (valor.set !== inicial?.set || valor.key !== inicial?.key))
    .map(({ navigation, valor }) => ({ navigation, targetSet: valor!.set, targetKey: valor!.key }));

  guardado.mutate(
    {
      key: entityKey,
      data: Object.fromEntries(fields.map((f) => [f.name, valores[f.name]])),
      references,
      crearDesde:
        alta && padre
          ? { setPadre: alta.setPadre as EntitySet, clavePadre: padre.key, navegacionPadre: alta.navegacionPadre }
          : undefined,
    },
    {
      onSuccess: (key) => {
        notificar(`${definition.singular} ${concordar(definition, esEdicion ? 'actualizad' : 'cread')}.`);
        void router.push(detalle(key));
      },
      onError: (error) => {
        // Alta guardada pero con relaciones pendientes: seguir en la edicion del registro creado.
        if (!(error instanceof ReferenceAssignmentError) || esEdicion) return;
        const guardada = `${definition.singular} ${concordar(definition, 'guardad')}`;
        notificar(`${guardada}. No se pudo asignar: ${nombresFallidos(error)}.`);
        void router.replace(`${detalle(error.key)}/editar`);
      },
    },
  );
}
</script>

<template>
  <div class="pila formulario">
    <Encabezado :migas="migas" :titulo="titulo" />
    <form class="superficie pila" novalidate @submit.prevent="enviar">
      <div v-if="controles.length > 0" class="grilla-2">
        <component
          :is="c.componente"
          v-for="c in controles"
          :key="c.nombre"
          v-bind="{ ...c.props, ...campo(c.nombre) }"
        />
      </div>

      <template v-if="relaciones.length > 0">
        <h3 v-if="controles.length > 0">Relaciones</h3>
        <div class="grilla-2">
          <EntitySelect
            v-for="r in relaciones"
            :key="r.nombre"
            v-bind="campoRelacion(r.nombre)"
            :etiqueta="r.label"
            :sets="r.sets"
            :requerido="r.requerido"
          />
        </div>
      </template>

      <Aviso v-if="errorRelaciones" color="amarillo" titulo="Relaciones sin asignar">
        Los datos se guardaron, pero no se pudo asignar: {{ nombresFallidos(errorRelaciones) }}. Revisá y volvé a
        guardar.
      </Aviso>
      <ErrorApi v-if="errorApi" :error="errorApi" titulo="No se pudo guardar" />

      <div class="acciones">
        <Boton variante="secundario" :to="cancelar">Cancelar</Boton>
        <Boton type="submit" :cargando="guardando">Guardar</Boton>
      </div>
    </form>
  </div>
</template>

<style scoped>
.formulario {
  max-width: 880px;
}

form {
  gap: 20px;
}

h3 {
  padding-top: 20px;
  border-top: 1px solid var(--borde);
}

/* Los interruptores no llevan etiqueta arriba: se alinean con los controles de su fila. */
.grilla-2 > :deep(.interruptor) {
  align-self: end;
}
</style>
