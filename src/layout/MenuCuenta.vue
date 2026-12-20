<script setup lang="ts">
import IconKey from '@tabler/icons-vue/icons/IconKey';
import IconLogout from '@tabler/icons-vue/icons/IconLogout';
import { computed } from 'vue';
import { useAuth } from '../core/auth/auth';
import MenuAcciones, { type AccionMenu } from '../shared/ui/MenuAcciones.vue';

/** Menu de la cuenta: usuario y rol, cambiar contraseña, cerrar sesion. */
const emit = defineEmits<{ cambiarPassword: [] }>();
const { cuenta, logout } = useAuth();

const titulo = computed(
  () => cuenta.value && `${cuenta.value.usuario} · ${cuenta.value.roles.join(', ') || 'sin rol'}`,
);
/** Iniciales del usuario (hasta dos palabras). */
const iniciales = computed(() =>
  (cuenta.value?.usuario ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join(''),
);
const acciones: AccionMenu[] = [
  { label: 'Cambiar contraseña', icono: IconKey, accion: () => emit('cambiarPassword') },
  { label: 'Cerrar sesión', icono: IconLogout, accion: logout, peligro: true },
];
</script>

<template>
  <MenuAcciones v-if="titulo" :titulo="titulo" :acciones="acciones">
    <button type="button" class="iniciales" aria-label="Cuenta">{{ iniciales }}</button>
  </MenuAcciones>
</template>

<style scoped>
.iniciales {
  display: grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--accion);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.iniciales:hover {
  background: var(--accion-activa);
}
</style>
