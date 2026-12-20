<script setup lang="ts">
import { useQueryClient } from '@tanstack/vue-query';
import { computed, watch } from 'vue';
import { useCreateCuenta, useUpdateCuenta } from '../../api/generated/endpoints/cuentas/cuentas';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { CuentaRolesItem } from '../../api/generated/model/cuentaRolesItem';
import { notificar } from '../../core/notificaciones';
import { displayEntity } from '../../entities/registry';
import CampoInterruptor from '../../shared/forms/CampoInterruptor.vue';
import CampoPassword from '../../shared/forms/CampoPassword.vue';
import CampoSelector from '../../shared/forms/CampoSelector.vue';
import CampoTexto from '../../shared/forms/CampoTexto.vue';
import ControlSegmentado from '../../shared/forms/ControlSegmentado.vue';
import { useFormulario, type CampoEnlazado } from '../../shared/forms/formulario';
import BotonTexto from '../../shared/ui/BotonTexto.vue';
import DialogoModal from '../../shared/ui/DialogoModal.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import { POLITICA_PASSWORD } from '../auth/politica-password';
import EntitySelect from '../entities/EntitySelect.vue';
import { useEntity } from '../entities/data/entity-queries';
import {
  ROLES,
  cuerpoAlta,
  cuerpoModificacion,
  schemaCuenta,
  valoresIniciales,
  type CuentaForm,
} from './formulario-cuenta';
import { refrescarCuentas } from './refrescar-cuentas';

/** Alta (sin `cuenta`) o edición de una cuenta. La persona vinculada es un Usuario del dominio. */
const { cuenta } = defineProps<{ cuenta?: Cuenta }>();
const emit = defineEmits<{ cerrar: [] }>();

const OPCIONES_ROL = ROLES.map((r) => ({ value: r, label: r }));
const MODOS = [
  { value: 'existente' as const, label: 'Persona existente' },
  { value: 'nueva' as const, label: 'Crear persona nueva' },
];

const esAlta = !cuenta;
const usuarioId = cuenta?.usuarioId ?? undefined;

const { modelo, campo, enviar } = useFormulario({
  inicial: valoresIniciales(cuenta),
  schema: schemaCuenta(esAlta),
  alEnviar: guardar,
});
/** El selector es generico (texto o null); sus opciones son los roles y no se puede vaciar. */
const campoRol = () => campo('rol') as unknown as CampoEnlazado<string | null>;

const requierePersona = computed(() => modelo.rol === CuentaRolesItem.Usuario);

// La persona ya vinculada se muestra con su nombre en cuanto se carga (si no se eligio otra mientras tanto).
const { data: vinculado } = useEntity('Usuarios', usuarioId);
watch(
  vinculado,
  (data) => {
    if (data && usuarioId !== undefined && modelo.persona?.key === usuarioId)
      modelo.persona = { set: 'Usuarios', key: usuarioId, label: displayEntity(data, 'Usuario') };
  },
  { immediate: true },
);

const queryClient = useQueryClient();
const crear = useCreateCuenta();
const modificar = useUpdateCuenta();
const { error, isPending } = esAlta ? crear : modificar;

function guardar(v: CuentaForm) {
  const alTerminar = {
    onSuccess: async () => {
      await refrescarCuentas(queryClient);
      notificar(esAlta ? 'Cuenta creada.' : 'Cuenta actualizada.');
      emit('cerrar');
    },
  };
  if (cuenta) modificar.mutate({ id: cuenta.id, data: cuerpoModificacion(v) }, alTerminar);
  else crear.mutate({ data: cuerpoAlta(v) }, alTerminar);
}
</script>

<template>
  <DialogoModal
    :titulo="cuenta ? `Editar cuenta ${cuenta.usuario}` : 'Nueva cuenta'"
    :ancho="540"
    @cerrar="emit('cerrar')"
  >
    <form class="pila" novalidate @submit.prevent="enviar">
      <CampoTexto v-if="esAlta" v-bind="campo('usuario')" etiqueta="Usuario" autocomplete="off" requerido />
      <CampoTexto v-bind="campo('email')" etiqueta="Email" type="email" />
      <template v-if="esAlta">
        <CampoPassword
          v-bind="campo('password')"
          etiqueta="Contraseña inicial"
          autocomplete="new-password"
          requerido
          :ayuda="`${POLITICA_PASSWORD} El titular deberá cambiarla.`"
        />
        <CampoPassword
          v-bind="campo('confirmacion')"
          etiqueta="Repetir contraseña"
          autocomplete="new-password"
          requerido
        />
      </template>
      <CampoSelector v-bind="campoRol()" etiqueta="Rol" :opciones="OPCIONES_ROL" requerido />

      <ControlSegmentado
        v-if="requierePersona"
        v-bind="campo('modoPersona')"
        etiqueta="Persona vinculada"
        :opciones="MODOS"
      />
      <div v-if="requierePersona && modelo.modoPersona === 'nueva'" class="persona">
        <CampoTexto v-bind="campo('nombre')" etiqueta="Nombre" requerido />
        <CampoTexto v-bind="campo('apellido')" etiqueta="Apellido" requerido />
        <CampoTexto v-bind="campo('numeroDocumento')" etiqueta="Documento" requerido />
      </div>
      <EntitySelect
        v-else
        v-bind="campo('persona')"
        etiqueta="Persona vinculada (Usuario)"
        :sets="['Usuarios']"
        :requerido="requierePersona"
        :placeholder="requierePersona ? 'Elegí una persona' : 'Sin vincular'"
      />
      <p class="tenue chico">
        {{
          requierePersona
            ? 'La cuenta ve y gestiona solo los datos de esta persona (sus vehículos, services y mantenimientos).'
            : 'Opcional para administradores.'
        }}
      </p>

      <CampoInterruptor v-if="cuenta" v-bind="campo('bloqueada')" etiqueta="Bloqueada (no puede iniciar sesión)" />
      <ErrorApi v-if="error" :error="error" titulo="No se pudo guardar" />
      <div class="acciones">
        <BotonTexto variante="secundario" @click="emit('cerrar')">Cancelar</BotonTexto>
        <BotonTexto type="submit" :cargando="isPending">Guardar</BotonTexto>
      </div>
    </form>
  </DialogoModal>
</template>

<style scoped>
.persona {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
}
</style>
