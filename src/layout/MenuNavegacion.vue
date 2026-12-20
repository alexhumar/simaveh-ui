<script setup lang="ts">
import IconChevronDown from '@tabler/icons-vue/icons/IconChevronDown';
import IconHome from '@tabler/icons-vue/icons/IconHome';
import IconShieldLock from '@tabler/icons-vue/icons/IconShieldLock';
import IconUserCircle from '@tabler/icons-vue/icons/IconUserCircle';
import { AccordionContent, AccordionHeader, AccordionItem, AccordionRoot, AccordionTrigger } from 'reka-ui';
import { computed, type Component } from 'vue';
import { useRoute } from 'vue-router';
import { useAuth } from '../core/auth/auth';
import { ENTITIES, MENU, entityPath } from '../entities/registry';
import { ICONO_GRUPO } from '../shared/ui/iconos-grupo';
import EnlaceMenu from './EnlaceMenu.vue';

/**
 * Administrador: todas las entidades agrupadas + Administración.
 * Usuario: solo lo que puede gestionar ("Mis datos") y su perfil; el resto (catálogos) se consulta desde las
 * relaciones y los selectores, en modo lectura.
 */
interface Enlace {
  to: string;
  label: string;
  icono?: Component;
  exacto?: boolean;
}

const { cuenta, permisos } = useAuth();
const route = useRoute();

const grupos: { label: string; icono: Component; enlaces: Enlace[] }[] = [
  ...MENU.map(({ group, entities }) => ({
    label: group,
    icono: ICONO_GRUPO[group],
    enlaces: entities.map((e) => ({ to: `/${e.slug}`, label: e.plural })),
  })),
  {
    label: 'Administración',
    icono: IconShieldLock,
    enlaces: [{ to: '/administracion/cuentas', label: 'Cuentas' }],
  },
];

const propios = computed<Enlace[]>(() => {
  const { puedeGestionar } = permisos.value;
  const enlaces: Enlace[] = Object.values(ENTITIES)
    .filter((e) => e.set !== 'Usuarios' && puedeGestionar(e.set))
    .sort((a, b) => a.plural.localeCompare(b.plural, 'es'))
    .map((e) => ({ to: `/${e.slug}`, label: e.plural, icono: ICONO_GRUPO[e.group] }));
  const usuarioId = cuenta.value?.usuarioId;
  if (usuarioId != null)
    enlaces.push({ to: entityPath('Usuarios', usuarioId), label: 'Mi perfil', icono: IconUserCircle, exacto: true });
  return enlaces;
});

/** Grupo de la seccion actual: es el que aparece abierto al entrar. */
const grupoActual = grupos.find((g) => g.enlaces.some((e) => `${route.path}/`.startsWith(`${e.to}/`)))?.label;
</script>

<template>
  <nav aria-label="Principal">
    <EnlaceMenu to="/" label="Inicio" :icono="IconHome" exacto />

    <AccordionRoot v-if="permisos.esAdmin" type="multiple" :default-value="grupoActual ? [grupoActual] : []">
      <AccordionItem v-for="g in grupos" :key="g.label" :value="g.label">
        <AccordionHeader as="div">
          <AccordionTrigger class="grupo">
            <component :is="g.icono" :size="20" aria-hidden="true" />
            <span>{{ g.label }}</span>
            <IconChevronDown class="flecha" :size="18" aria-hidden="true" />
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionContent class="enlaces">
          <EnlaceMenu v-for="e in g.enlaces" :key="e.to" v-bind="e" />
        </AccordionContent>
      </AccordionItem>
    </AccordionRoot>

    <template v-else>
      <div class="titulo">Mis datos</div>
      <EnlaceMenu v-for="e in propios" :key="e.to" v-bind="e" />
    </template>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.grupo {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 40px;
  padding: 6px 10px;
  border: 0;
  border-radius: var(--radio-control);
  background: none;
  color: inherit;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
}

.grupo:hover {
  background: rgb(255 255 255 / 0.12);
}

.flecha {
  margin-left: auto;
  transition: rotate 0.15s;
}

.grupo[data-state='open'] .flecha {
  rotate: 180deg;
}

.enlaces {
  padding: 2px 0 6px 30px;
}

.titulo {
  padding: 14px 10px 6px;
  font-family: var(--condensada);
  font-size: 1.25rem;
  font-weight: 600;
}
</style>
