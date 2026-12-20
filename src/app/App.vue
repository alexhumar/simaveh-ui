<script setup lang="ts">
import { defineAsyncComponent } from 'vue';
import { RouterView } from 'vue-router';
import { useAuth } from '../core/auth/auth';
import IndicadorCarga from '../shared/ui/IndicadorCarga.vue';
import NotificacionActual from '../shared/ui/NotificacionActual.vue';

const { cargando } = useAuth();
// Solo en desarrollo: no entra en el build de produccion.
const Devtools = import.meta.env.DEV
  ? defineAsyncComponent(() => import('@tanstack/vue-query-devtools').then((m) => m.VueQueryDevtools))
  : null;
</script>

<template>
  <!-- Mientras se valida el token guardado, solo un indicador de carga. -->
  <IndicadorCarga v-if="cargando" />
  <RouterView />
  <NotificacionActual />
  <component :is="Devtools" v-if="Devtools" button-position="bottom-left" />
</template>
