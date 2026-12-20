<script setup lang="ts">
import { TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipTrigger } from 'reka-ui';

/** Aclaracion breve al pasar el mouse o enfocar el elemento que envuelve. */
defineProps<{ texto: string }>();
defineOptions({ inheritAttrs: false });
</script>

<template>
  <TooltipProvider :delay-duration="400">
    <TooltipRoot>
      <TooltipTrigger as-child v-bind="$attrs"><slot /></TooltipTrigger>
      <TooltipPortal>
        <TooltipContent class="globo" :side-offset="6" :collision-padding="8">{{ texto }}</TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>

<style scoped>
.globo {
  z-index: 70;
  max-width: 280px;
  padding: 6px 10px;
  border-radius: var(--radio-control);
  background: light-dark(var(--asfalto), #e8ecee);
  color: light-dark(#fff, #1d262b);
  font-size: 0.875rem;
  line-height: 1.35;
}
</style>
