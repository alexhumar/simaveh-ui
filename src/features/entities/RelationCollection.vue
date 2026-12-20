<script setup lang="ts">
import IconPlus from '@tabler/icons-vue/icons/IconPlus';
import IconX from '@tabler/icons-vue/icons/IconX';
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import type { EntitySet } from '../../api/generated/entities';
import { useAuth } from '../../core/auth/auth';
import { notificar } from '../../core/notificaciones';
import { ENTITIES, displayEntity, entityPath, fieldLabel, keyOf, setOfEntity } from '../../entities/registry';
import type { EntityKey, NavigationMeta } from '../../entities/types';
import { getApiErrorMessages } from '../../lib/odata';
import BotonIcono from '../../shared/ui/BotonIcono.vue';
import BotonTexto from '../../shared/ui/BotonTexto.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import GloboAyuda from '../../shared/ui/GloboAyuda.vue';
import PaginadorLista from '../../shared/ui/PaginadorLista.vue';
import EntitySelect, { type EntityRef } from './EntitySelect.vue';
import { useCollectionReference, useNavigationCollection } from './data/entity-queries';

/** Relacion de coleccion en el detalle: lista paginada con links, y agregar/quitar si la API lo permite. */
const props = defineProps<{ set: EntitySet; entityKey: EntityKey; navigation: NavigationMeta }>();

const TAM = 10;
const { permisos } = useAuth();

const pagina = ref(1);
const elegida = ref<EntityRef | null>(null);

const titulo = computed(() => fieldLabel(props.navigation.name));
const targetSets = computed(() => props.navigation.targetSets as EntitySet[]);
// Las relaciones ($ref) se escriben con los permisos de la entidad que las contiene.
const puedeModificar = computed(() => permisos.value.puedeModificar(props.set));
const canAdd = computed(() => props.navigation.canAdd && puedeModificar.value);
const canRemove = computed(() => props.navigation.canRemove && puedeModificar.value);

const propia = [() => props.set, () => props.entityKey, () => props.navigation.name] as const;
const { data, error, isPending } = useNavigationCollection(...propia, () => ({
  $top: TAM,
  $skip: (pagina.value - 1) * TAM,
  $count: true,
}));
const { add, remove } = useCollectionReference(...propia);
const { isPending: agregando } = add;
const { isPending: quitando, variables: quitada } = remove;

const total = computed(() => data.value?.['@odata.count'] ?? 0);
const items = computed(() =>
  (data.value?.value ?? []).map((entity) => {
    const targetSet = setOfEntity(entity, targetSets.value);
    const key = targetSet ? keyOf(ENTITIES[targetSet], entity) : (entity['Id'] as EntityKey);
    return {
      targetSet,
      key,
      texto: displayEntity(entity, props.navigation.targetType),
      ruta: targetSet ? entityPath(targetSet, key) : undefined,
    };
  }),
);
const clavesActuales = computed(() => items.value.map((i) => i.key));

const alFallar = (e: unknown) => notificar(`No se pudo actualizar la relación. ${getApiErrorMessages(e).join(' ')}`);

function agregar() {
  if (!elegida.value) return;
  add.mutate(
    { targetSet: elegida.value.set, targetKey: elegida.value.key },
    { onSuccess: () => (elegida.value = null), onError: alFallar },
  );
}

function quitar(targetSet: EntitySet, targetKey: EntityKey) {
  const eraElUltimo = items.value.length === 1;
  remove.mutate(
    { targetSet, targetKey },
    {
      // Era el ultimo de una pagina que no es la primera: esa pagina deja de existir.
      onSuccess: () => {
        if (eraElUltimo && pagina.value > 1) pagina.value--;
      },
      onError: alFallar,
    },
  );
}
</script>

<template>
  <section class="superficie pila">
    <h3>{{ titulo }}</h3>
    <form v-if="canAdd" class="agregar" novalidate @submit.prevent="agregar">
      <EntitySelect
        v-model="elegida"
        :sets="targetSets"
        placeholder="Buscar para agregar..."
        :excluir="clavesActuales"
      />
      <BotonTexto type="submit" variante="suave" :disabled="!elegida" :cargando="agregando">
        <IconPlus :size="18" aria-hidden="true" />
        Agregar
      </BotonTexto>
    </form>
    <ErrorApi v-if="error" :error="error" />
    <p v-if="!isPending && items.length === 0" class="tenue">Sin elementos.</p>
    <ul v-if="items.length > 0">
      <li v-for="i in items" :key="`${i.targetSet}-${i.key}`">
        <RouterLink v-if="i.ruta" :to="i.ruta">{{ i.texto }}</RouterLink>
        <template v-else>{{ i.texto }}</template>
        <GloboAyuda v-if="canRemove && i.targetSet" texto="Quitar de la relación">
          <BotonIcono
            :etiqueta="`Quitar ${i.texto}`"
            :disabled="quitando"
            :cargando="quitando && quitada?.targetKey === i.key"
            @click="quitar(i.targetSet, i.key)"
          >
            <IconX :size="18" aria-hidden="true" />
          </BotonIcono>
        </GloboAyuda>
      </li>
    </ul>
    <PaginadorLista v-model:pagina="pagina" class="pie" :etiqueta="`Páginas de ${titulo}`" :total="total" :tam="TAM" />
  </section>
</template>

<style scoped>
.agregar {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: end;
  gap: 8px;
}

li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 44px;
}

li + li {
  border-top: 1px solid var(--borde);
}

/* Las tarjetas de una misma fila miden lo mismo: el paginador queda siempre abajo. */
.pie {
  margin-top: auto;
}
</style>
