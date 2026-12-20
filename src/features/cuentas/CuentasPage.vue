<script setup lang="ts">
import IconDots from '@tabler/icons-vue/icons/IconDots';
import IconKey from '@tabler/icons-vue/icons/IconKey';
import IconPencil from '@tabler/icons-vue/icons/IconPencil';
import IconPlus from '@tabler/icons-vue/icons/IconPlus';
import IconTrash from '@tabler/icons-vue/icons/IconTrash';
import { useQueryClient } from '@tanstack/vue-query';
import { computed, shallowRef } from 'vue';
import { RouterLink } from 'vue-router';
import { useDeleteCuenta, useListCuentas } from '../../api/generated/endpoints/cuentas/cuentas';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { useAuth } from '../../core/auth/auth';
import { notificar } from '../../core/notificaciones';
import { entityPath } from '../../entities/registry';
import BotonIcono from '../../shared/ui/BotonIcono.vue';
import BotonTexto from '../../shared/ui/BotonTexto.vue';
import ConfirmarDialogo from '../../shared/ui/ConfirmarDialogo.vue';
import EncabezadoPagina from '../../shared/ui/EncabezadoPagina.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import IndicadorCarga from '../../shared/ui/IndicadorCarga.vue';
import InsigniaEstado from '../../shared/ui/InsigniaEstado.vue';
import MenuAcciones, { type AccionMenu } from '../../shared/ui/MenuAcciones.vue';
import SinAcceso from '../../shared/ui/SinAcceso.vue';
import CuentaFormDialogo from './CuentaFormDialogo.vue';
import RestablecerPasswordDialogo from './RestablecerPasswordDialogo.vue';
import { useNombresUsuarios } from './nombres-usuarios';
import { refrescarCuentas } from './refrescar-cuentas';

/** Administración de cuentas de acceso (solo administradores; la API lo exige igual). */

const { cuenta: propia, permisos } = useAuth();
const queryClient = useQueryClient();
const { data: cuentas, error, isPending } = useListCuentas({ query: { enabled: () => permisos.value.esAdmin } });
const borrar = useDeleteCuenta();

/** Dialogo abierto. */
const formulario = shallowRef<{ cuenta?: Cuenta } | null>(null);
const aRestablecer = shallowRef<Cuenta | null>(null);
const aEliminar = shallowRef<Cuenta | null>(null);

/** Texto de cada persona vinculada. Mientras carga, o si falla, cada fila muestra "Usuario #id". */
const nombres = useNombresUsuarios(() =>
  (cuentas.value ?? []).flatMap((c) => (c.usuarioId != null ? [c.usuarioId] : [])),
);

const accionesDe = (cuenta: Cuenta): AccionMenu[] => [
  { label: 'Editar', icono: IconPencil, accion: () => (formulario.value = { cuenta }) },
  { label: 'Restablecer contraseña', icono: IconKey, accion: () => (aRestablecer.value = cuenta) },
  {
    label: 'Eliminar',
    icono: IconTrash,
    accion: () => (aEliminar.value = cuenta),
    disabled: cuenta.id === propia.value?.id,
    peligro: true,
  },
];

/** Cuentas con su persona vinculada ya resuelta (link y nombre) y sus acciones. */
const filas = computed(() =>
  (cuentas.value ?? []).map((cuenta) => ({
    cuenta,
    roles: cuenta.roles.join(', ') || '—',
    persona:
      cuenta.usuarioId != null
        ? {
            ruta: entityPath('Usuarios', cuenta.usuarioId),
            nombre: nombres.value.get(cuenta.usuarioId) ?? `Usuario #${cuenta.usuarioId}`,
          }
        : null,
    acciones: accionesDe(cuenta),
  })),
);

async function eliminar() {
  await borrar.mutateAsync({ id: aEliminar.value!.id });
  await refrescarCuentas(queryClient);
}
function alEliminar() {
  aEliminar.value = null;
  notificar('Cuenta eliminada.');
}
</script>

<template>
  <SinAcceso v-if="!permisos.esAdmin" />
  <div v-else class="pila">
    <EncabezadoPagina titulo="Cuentas">
      <template #acciones>
        <BotonTexto @click="formulario = {}">
          <IconPlus :size="18" aria-hidden="true" />
          Nueva cuenta
        </BotonTexto>
      </template>
    </EncabezadoPagina>
    <ErrorApi v-if="error" :error="error" titulo="No se pudieron cargar las cuentas" />
    <IndicadorCarga v-if="isPending" />
    <div v-else class="tabla-marco">
      <table class="tabla">
        <thead>
          <tr>
            <th scope="col">Usuario</th>
            <th scope="col">Email</th>
            <th scope="col">Rol</th>
            <th scope="col">Persona vinculada</th>
            <th scope="col">Estado</th>
            <th scope="col"><span class="solo-lector">Acciones</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="{ cuenta: c, roles, persona, acciones } in filas" :key="c.id">
            <td>
              {{ c.usuario }}
              <span v-if="c.id === propia?.id" class="tenue chico"> (vos)</span>
            </td>
            <td>{{ c.email || '—' }}</td>
            <td>{{ roles }}</td>
            <td>
              <RouterLink v-if="persona" :to="persona.ruta">{{ persona.nombre }}</RouterLink>
              <template v-else>—</template>
            </td>
            <td>
              <div class="estado">
                <InsigniaEstado :color="c.bloqueada ? 'rojo' : 'verde'">{{
                  c.bloqueada ? 'Bloqueada' : 'Activa'
                }}</InsigniaEstado>
                <InsigniaEstado v-if="c.debeCambiarPassword" color="amarillo">Debe cambiar contraseña</InsigniaEstado>
              </div>
            </td>
            <td class="menu">
              <MenuAcciones :acciones="acciones">
                <BotonIcono :etiqueta="`Acciones de ${c.usuario}`">
                  <IconDots :size="20" aria-hidden="true" />
                </BotonIcono>
              </MenuAcciones>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <CuentaFormDialogo v-if="formulario" :cuenta="formulario.cuenta" @cerrar="formulario = null" />
    <RestablecerPasswordDialogo v-if="aRestablecer" :cuenta="aRestablecer" @cerrar="aRestablecer = null" />
    <ConfirmarDialogo
      v-if="aEliminar"
      titulo="Eliminar cuenta"
      confirmar="Eliminar"
      titulo-error="No se pudo eliminar"
      :accion="eliminar"
      @cerrar="aEliminar = null"
      @hecho="alEliminar"
    >
      ¿Eliminar la cuenta <b>{{ aEliminar.usuario }}</b>? No podrá volver a iniciar sesión. Los datos del sistema
      (vehículos, mantenimientos) no se borran.
    </ConfirmarDialogo>
  </div>
</template>

<style scoped>
.estado {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.menu {
  width: 1%;
  text-align: right;
}
</style>
