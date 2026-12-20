<script setup lang="ts">
import { computed } from 'vue';
import { z } from 'zod';
import { useAuth } from '../../core/auth/auth';
import { displayEntity, entityPath, textoNuevo, type EntityDefinition } from '../../entities/registry';
import type { EntityKey, EntityRecord } from '../../entities/types';
import { useFormulario, type CampoEnlazado } from '../../shared/forms/formulario';
import AvisoEstado from '../../shared/ui/AvisoEstado.vue';
import BotonTexto from '../../shared/ui/BotonTexto.vue';
import EncabezadoPagina, { type Miga } from '../../shared/ui/EncabezadoPagina.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import EntitySelect, { type EntityRef } from './EntitySelect.vue';
import { controlesDe } from './controles-formulario';
import {
  REQUERIDO,
  camposEditables,
  relacionesConValores,
  schemaDeCampo,
  valorInicial,
} from './data/campos-formulario';
import { nombresFallidos, useGuardarEntidad } from './data/guardar-entidad';

/**
 * Formulario de una entidad. Se monta con la entidad ya cargada (en edicion) y arma campos, reglas y relaciones una
 * sola vez (la pantalla lo vuelve a crear si cambia el registro). Las relaciones simples se guardan aparte, con
 * `$ref`, pero se editan en el mismo modelo.
 */
const { definition, entityKey, entity } = defineProps<{
  definition: EntityDefinition;
  entityKey?: EntityKey;
  entity?: EntityRecord;
}>();

const { permisos } = useAuth();
const esEdicion = entityKey !== undefined;

/**
 * Alta a traves del padre: si la cuenta no puede crear suelto (ej. un Usuario y un Servicio), la relacion con el
 * padre es obligatoria y el registro se crea ya vinculado (POST /Padre(k)/Navegacion).
 */
const alta = esEdicion ? undefined : permisos.value.altaDesdePadre(definition.set);

const fields = camposEditables(definition, esEdicion);
const relaciones = relacionesConValores(definition, permisos.value.esAdmin, alta, entity);
const controles = controlesDe(definition, fields);

const { guardar, guardando, errorRelaciones, errorApi } = useGuardarEntidad({
  definition,
  entityKey,
  alta,
  fields,
  relaciones,
});

type Valores = Record<string, unknown>;
const { campo, enviar } = useFormulario<Valores, Valores>({
  inicial: {
    ...Object.fromEntries(fields.map((f) => [f.name, valorInicial(f, entity)])),
    ...Object.fromEntries(relaciones.map((r) => [r.nombre, r.inicial])),
  },
  schema: z.object({
    ...Object.fromEntries(fields.map((f) => [f.name, schemaDeCampo(f, f.name === definition.key.name)])),
    ...Object.fromEntries(relaciones.map((r) => [r.nombre, z.custom((v) => v !== null || !r.requerido, REQUERIDO)])),
  }),
  alEnviar: guardar,
});
/** Relaciones que no se pudieron asignar despues de guardar. */
const faltantes = computed(() => errorRelaciones.value && nombresFallidos(errorRelaciones.value));
const campoRelacion = (nombre: string) => campo(nombre) as CampoEnlazado<EntityRef | null>;

const detalle = (key: EntityKey) => entityPath(definition.set, key);
const titulo = esEdicion ? `Editar ${definition.singular.toLowerCase()}` : textoNuevo(definition);
const migas: Miga[] = [{ label: definition.plural, to: entityPath(definition.set) }];
if (esEdicion) migas.push({ label: displayEntity(entity, definition.type), to: detalle(entityKey) });
const cancelar = esEdicion ? detalle(entityKey) : entityPath(definition.set);
</script>

<template>
  <div class="pila formulario">
    <EncabezadoPagina :migas="migas" :titulo="titulo" />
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

      <AvisoEstado v-if="faltantes" color="amarillo" titulo="Relaciones sin asignar">
        Los datos se guardaron, pero no se pudo asignar: {{ faltantes }}. Revisá y volvé a guardar.
      </AvisoEstado>
      <ErrorApi v-if="errorApi" :error="errorApi" titulo="No se pudo guardar" />

      <div class="acciones">
        <BotonTexto variante="secundario" :to="cancelar">Cancelar</BotonTexto>
        <BotonTexto type="submit" :cargando="guardando">Guardar</BotonTexto>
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
