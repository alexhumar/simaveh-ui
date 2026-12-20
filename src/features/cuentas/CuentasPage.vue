<script setup lang="ts">
import IconDots from '@tabler/icons-vue/icons/IconDots';
import IconKey from '@tabler/icons-vue/icons/IconKey';
import IconPencil from '@tabler/icons-vue/icons/IconPencil';
import IconPlus from '@tabler/icons-vue/icons/IconPlus';
import IconTrash from '@tabler/icons-vue/icons/IconTrash';
import { useQueries, useQueryClient } from '@tanstack/vue-query';
import { computed, shallowRef } from 'vue';
import { RouterLink } from 'vue-router';
import { useDeleteCuenta, useListCuentas } from '../../api/generated/endpoints/cuentas/cuentas';
import { getListUsuarioQueryOptions } from '../../api/generated/endpoints/usuarios/usuarios';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { useAuth } from '../../core/auth/auth';
import { notificar } from '../../core/notificaciones';
import { displayEntity, displayFieldsOf, entityPath } from '../../entities/registry';
import type { EntityRecord } from '../../entities/types';
import Boton from '../../shared/ui/Boton.vue';
import BotonIcono from '../../shared/ui/BotonIcono.vue';
import ConfirmarDialogo from '../../shared/ui/ConfirmarDialogo.vue';
import Encabezado from '../../shared/ui/Encabezado.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import IndicadorCarga from '../../shared/ui/IndicadorCarga.vue';
import Insignia from '../../shared/ui/Insignia.vue';
import MenuAcciones, { type AccionMenu } from '../../shared/ui/MenuAcciones.vue';
import SinAcceso from '../../shared/ui/SinAcceso.vue';
import CuentaFormDialogo from './CuentaFormDialogo.vue';
import RestablecerPasswordDialogo from './RestablecerPasswordDialogo.vue';
import { refrescarCuentas } from './refrescar-cuentas';

/** Administración de cuentas de acceso (solo administradores; la API lo exige igual). */

/** La API devuelve a lo sumo 25 elementos por respuesta: los ids se piden en tandas de ese tamaño. */
const TANDA = 25;

const { cuenta: propia, permisos } = useAuth();
const queryClient = useQueryClient();
const { data: cuentas, error, isPending } = useListCuentas({ query: { enabled: () => permisos.value.esAdmin } });
const borrar = useDeleteCuenta();

/** Dialogo abierto. */
const formulario = shallowRef<{ cuenta?: Cuenta } | null>(null);
const aRestablecer = shallowRef<Cuenta | null>(null);
const aEliminar = shallowRef<Cuenta | null>(null);

/**
 * Texto de cada persona vinculada, con un pedido por tanda (`Id eq 1 or Id eq 2 ...`) en lugar de uno por cuenta.
 * Mientras carga, o si falla, cada fila muestra "Usuario #id".
 */
const tandas = computed(() => {
  const ids = (cuentas.value ?? []).flatMap((c) => (c.usuarioId != null ? [c.usuarioId] : []));
  const unicos = [...new Set(ids)].sort((a, b) => a - b);
  return Array.from({ length: Math.ceil(unicos.length / TANDA) }, (_, i) => unicos.slice(i * TANDA, (i + 1) * TANDA));
});
const usuarios = useQueries({
  queries: computed(() =>
    tandas.value.map((tanda) =>
      getListUsuarioQueryOptions({
        $filter: tanda.map((id) => `Id eq ${id}`).join(' or '),
        $select: ['Id', ...displayFieldsOf('Usuario')],
      }),
    ),
  ),
});
const nombres = computed(
  () =>
    new Map(
      usuarios.value
        .flatMap((r) => r.data?.value ?? [])
        .map((u) => [u.Id, displayEntity(u as EntityRecord, 'Usuario')]),
    ),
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
    <Encabezado titulo="Cuentas">
      <template #acciones>
        <Boton @click="formulario = {}">
          <IconPlus :size="18" aria-hidden="true" />
          Nueva cuenta
        </Boton>
      </template>
    </Encabezado>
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
          <tr v-for="{ cuenta: c, persona, acciones } in filas" :key="c.id">
            <td>
              {{ c.usuario }}
              <span v-if="c.id === propia?.id" class="tenue chico"> (vos)</span>
            </td>
            <td>{{ c.email || '—' }}</td>
            <td>{{ c.roles.join(', ') || '—' }}</td>
            <td>
              <RouterLink v-if="persona" :to="persona.ruta">{{ persona.nombre }}</RouterLink>
              <template v-else>—</template>
            </td>
            <td>
              <div class="estado">
                <Insignia :color="c.bloqueada ? 'rojo' : 'verde'">{{ c.bloqueada ? 'Bloqueada' : 'Activa' }}</Insignia>
                <Insignia v-if="c.debeCambiarPassword" color="amarillo">Debe cambiar contraseña</Insignia>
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
