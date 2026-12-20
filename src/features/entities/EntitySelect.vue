<script lang="ts">
import type { EntitySet } from '../../api/generated/entities';
import type { EntityKey } from '../../entities/types';

export interface EntityRef {
  set: EntitySet;
  key: EntityKey;
  label: string;
}
</script>

<script setup lang="ts">
import IconX from '@tabler/icons-vue/icons/IconX';
import { refDebounced } from '@vueuse/core';
import {
  ComboboxAnchor,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxPortal,
  ComboboxRoot,
  ComboboxViewport,
} from 'reka-ui';
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue';
import { ENTITIES, defaultSortOf, displayEntity, displayFieldsOf, keyOf, searchFilter } from '../../entities/registry';
import Campo from '../../shared/forms/Campo.vue';
import Segmentado from '../../shared/forms/Segmentado.vue';
import BotonIcono from '../../shared/ui/BotonIcono.vue';
import { useEntityList } from './data/entity-queries';

/**
 * Selector con busqueda remota sobre uno o varios entity sets (mas de uno para tipos abstractos, ej. Persona ->
 * Reparadores | Usuarios: primero se elige el set). El valor es la entidad elegida o null; si el campo no es
 * obligatorio, se puede vaciar. Escribir sin elegir una opcion lo deja vacio.
 */
const props = withDefaults(
  defineProps<{
    modelValue: EntityRef | null;
    sets: EntitySet[];
    etiqueta?: string;
    placeholder?: string;
    /** Claves a excluir de las opciones (ej. elementos ya agregados a una coleccion). */
    excluir?: EntityKey[];
    requerido?: boolean;
    error?: string;
  }>(),
  { etiqueta: undefined, placeholder: 'Buscar...', excluir: () => [], error: undefined },
);
const emit = defineEmits<{ 'update:modelValue': [valor: EntityRef | null]; salir: [] }>();

/** Set elegido con los botones; mientras no se elige, el del valor o el primero. */
const setElegido = ref<EntitySet | null>(null);
const set = computed(() => setElegido.value ?? props.modelValue?.set ?? props.sets[0]!);
const opcionesSet = computed(() => props.sets.map((s) => ({ value: s, label: ENTITIES[s].singular })));
function cambiarSet(nuevo: EntitySet) {
  setElegido.value = nuevo;
  emit('update:modelValue', null);
}

/** Texto buscado: lo que se esta escribiendo. Al elegir una opcion o cerrar la lista, se vuelve a buscar todo. */
const busqueda = ref('');
const busquedaAplicada = refDebounced(busqueda, 300);

const lista = useEntityList(set, () => {
  const definition = ENTITIES[set.value];
  const display = displayFieldsOf(definition.type, definition.fields).filter((n) =>
    definition.fields.some((f) => f.name === n),
  );
  return {
    $top: 20,
    $filter: searchFilter(definition, busquedaAplicada.value),
    $orderby: [defaultSortOf(definition)],
    $select: [...new Set([definition.key.name, ...display])],
  };
});

const opciones = computed((): EntityRef[] => {
  const definition = ENTITIES[set.value];
  return (lista.data.value?.value ?? [])
    .map((e) => ({ set: set.value, key: keyOf(definition, e), label: displayEntity(e, definition.type) }))
    .filter((o) => !props.excluir.includes(o.key));
});

const mostrar = (valor: unknown) => (valor as EntityRef | null)?.label ?? '';
const misma = (a: unknown, b: unknown) =>
  (a as EntityRef | null)?.key === (b as EntityRef | null)?.key &&
  (a as EntityRef | null)?.set === (b as EntityRef | null)?.set;

const raiz = useTemplateRef('raiz');
const input = useTemplateRef('input');
const abierto = ref(false);
/** Se escribio algo despues de la ultima eleccion: si la lista se cierra asi, no hay nada elegido. */
let escrito = false;

function escribir(evento: Event) {
  escrito = true;
  busqueda.value = (evento.target as HTMLInputElement).value;
}

function elegir(valor: unknown) {
  escrito = false;
  busqueda.value = '';
  emit('update:modelValue', valor as EntityRef | null);
}

async function alCambiarApertura(valor: boolean) {
  abierto.value = valor;
  if (valor) return;
  // Reka avisa que se cierra antes de entregar la opcion elegida: se espera para saber si hubo una.
  await nextTick();
  if (escrito) elegir(null);
  if (document.activeElement !== input.value?.$el) emit('salir');
}

// Con resultados nuevos queda marcado el primero, asi Enter lo elige.
watch(opciones, async () => {
  if (!abierto.value || !escrito) return;
  await nextTick();
  raiz.value?.highlightFirstItem?.();
});
</script>

<template>
  <Campo v-slot="{ atributos }" :etiqueta="etiqueta" :requerido="requerido" :error="error">
    <div class="entidad">
      <Segmentado
        v-if="sets.length > 1"
        :model-value="set"
        :opciones="opcionesSet"
        :etiqueta="`Tipo de ${etiqueta ?? 'entidad'}`"
        @update:model-value="cambiarSet"
      />
      <ComboboxRoot
        ref="raiz"
        :model-value="modelValue"
        :by="misma"
        ignore-filter
        open-on-click
        @update:model-value="elegir"
        @update:open="alCambiarApertura"
      >
        <ComboboxAnchor class="control-con-boton">
          <ComboboxInput
            ref="input"
            v-bind="atributos"
            class="control"
            :aria-label="etiqueta ? undefined : placeholder"
            :placeholder="placeholder"
            :display-value="mostrar"
            @input="escribir"
            @blur="!abierto && emit('salir')"
          />
          <BotonIcono
            v-if="modelValue && !requerido"
            etiqueta="Quitar selección"
            @click="emit('update:modelValue', null)"
          >
            <IconX :size="18" aria-hidden="true" />
          </BotonIcono>
        </ComboboxAnchor>
        <ComboboxPortal>
          <ComboboxContent class="flotante del-ancho-del-campo" position="popper" :side-offset="4">
            <ComboboxViewport>
              <ComboboxItem v-for="o in opciones" :key="o.key" :value="o" class="opcion">{{ o.label }}</ComboboxItem>
              <div v-if="opciones.length === 0" role="option" aria-disabled="true" class="opcion">
                {{ lista.isFetching.value ? 'Buscando...' : 'Sin resultados' }}
              </div>
            </ComboboxViewport>
          </ComboboxContent>
        </ComboboxPortal>
      </ComboboxRoot>
    </div>
  </Campo>
</template>

<style scoped>
.entidad {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
</style>
