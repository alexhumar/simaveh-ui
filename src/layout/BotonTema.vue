<script setup lang="ts">
import IconMoon from '@tabler/icons-vue/icons/IconMoon';
import IconSun from '@tabler/icons-vue/icons/IconSun';
import { computed } from 'vue';
import { useColorScheme } from '../core/color-scheme';
import BotonIcono from '../shared/ui/BotonIcono.vue';
import GloboAyuda from '../shared/ui/GloboAyuda.vue';

const { esOscuro, alternar } = useColorScheme();
const etiqueta = computed(() => (esOscuro.value ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'));
</script>

<template>
  <GloboAyuda :texto="etiqueta">
    <BotonIcono :etiqueta="etiqueta" @click="alternar">
      <component :is="esOscuro ? IconSun : IconMoon" :size="20" aria-hidden="true" />
    </BotonIcono>
  </GloboAyuda>
</template>
