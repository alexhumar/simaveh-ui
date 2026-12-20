<script setup lang="ts">
import IconMenu2 from '@tabler/icons-vue/icons/IconMenu2';
import { useMediaQuery } from '@vueuse/core';
import { DialogContent, DialogOverlay, DialogPortal, DialogRoot, DialogTitle } from 'reka-ui';
import { computed, defineAsyncComponent, ref } from 'vue';
import { RouterLink, RouterView, useRoute } from 'vue-router';
import { version as versionUi } from '../../package.json';
import { useGetVersion } from '../api/generated/endpoints/version/version';
import { useAuth } from '../core/auth/auth';
import AvisoEstado from '../shared/ui/AvisoEstado.vue';
import BotonIcono from '../shared/ui/BotonIcono.vue';
import BotonTexto from '../shared/ui/BotonTexto.vue';
import LogoSimaveh from '../shared/ui/LogoSimaveh.vue';
import BotonTema from './BotonTema.vue';
import MenuCuenta from './MenuCuenta.vue';
import MenuNavegacion from './MenuNavegacion.vue';

/** Cascara de la aplicacion: menu (cartel de ruta), barra superior y avisos de la cuenta. */

// En diferido: arrastra zod, que no hace falta en el bundle inicial.
const CambiarPasswordDialogo = defineAsyncComponent(() => import('../features/auth/CambiarPasswordDialogo.vue'));

const { cuenta, permisos } = useAuth();
const route = useRoute();
const { data: versionApi } = useGetVersion();
const versiones = computed(() => `UI v${versionUi}${versionApi.value ? ` · API v${versionApi.value.version}` : ''}`);

/** Debajo de este ancho el menu se oculta y se abre con el boton de la barra. */
const movil = useMediaQuery('(max-width: 767.98px)');
const menuAbierto = ref(false);
const cambiandoPassword = ref(false);

/** En el celular, elegir una seccion cierra el menu (tambien si es la actual). */
function alTocarMenu(evento: MouseEvent) {
  if ((evento.target as Element).closest('a')) menuAbierto.value = false;
}

/** Rol Usuario sin persona vinculada: la API no le muestra datos propios ni le deja crear. */
const sinVinculo = computed(() => cuenta.value != null && !permisos.value.esAdmin && cuenta.value.usuarioId == null);
</script>

<template>
  <div class="aplicacion">
    <div v-if="!movil" class="lateral">
      <div class="cartel chapa">
        <RouterLink to="/" class="marca"><LogoSimaveh :tamanio="32" />SiMaVeh</RouterLink>
        <MenuNavegacion />
      </div>
      <div class="postes" aria-hidden="true"></div>
    </div>

    <div class="contenido">
      <header>
        <template v-if="movil">
          <BotonIcono etiqueta="Abrir menú" @click="menuAbierto = true">
            <IconMenu2 :size="22" aria-hidden="true" />
          </BotonIcono>
          <RouterLink to="/" class="marca"><LogoSimaveh :tamanio="26" />SiMaVeh</RouterLink>
        </template>
        <span class="version tenue chico">{{ versiones }}</span>
        <BotonTema />
        <MenuCuenta @cambiar-password="cambiandoPassword = true" />
      </header>

      <main class="pila">
        <AvisoEstado v-if="sinVinculo" color="naranja" titulo="Cuenta sin persona vinculada">
          Tu cuenta no está vinculada a un Usuario del sistema, así que no vas a ver ni poder cargar vehículos, services
          ni mantenimientos. Pedile a un administrador que la vincule.
        </AvisoEstado>
        <AvisoEstado v-if="cuenta?.debeCambiarPassword" color="amarillo" titulo="Cambiá tu contraseña">
          <div class="fila-extremos">
            <span class="texto-aviso">
              La contraseña de esta cuenta fue asignada por un administrador (o es la inicial). Te recomendamos
              cambiarla.
            </span>
            <BotonTexto variante="secundario" @click="cambiandoPassword = true">Cambiar contraseña</BotonTexto>
          </div>
        </AvisoEstado>
        <!-- La clave recrea la pantalla al cambiar de entidad o de registro; si solo cambia la busqueda, se reutiliza. -->
        <RouterView v-slot="{ Component }">
          <component :is="Component" :key="route.path" />
        </RouterView>
      </main>
    </div>

    <DialogRoot v-if="movil" v-model:open="menuAbierto">
      <DialogPortal>
        <DialogOverlay class="velo" />
        <DialogContent class="cartel panel" :aria-describedby="undefined">
          <DialogTitle class="solo-lector">Menú</DialogTitle>
          <MenuNavegacion @click="alTocarMenu" />
        </DialogContent>
      </DialogPortal>
    </DialogRoot>

    <CambiarPasswordDialogo v-if="cambiandoPassword" @cerrar="cambiandoPassword = false" />
  </div>
</template>

<style scoped>
.aplicacion {
  display: flex;
  min-height: 100dvh;
}

/* El cartel del menu, plantado sobre sus dos postes. */
.lateral {
  position: sticky;
  top: 0;
  flex: none;
  display: flex;
  flex-direction: column;
  width: 284px;
  height: 100dvh;
  padding: 16px 0 0 16px;
}

.chapa {
  position: relative;
  z-index: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 16px;
  scrollbar-width: thin;
  scrollbar-color: rgb(255 255 255 / 0.4) transparent;
}

.postes {
  flex: 1 0 28px;
  margin: -2px 48px 0;
  border: solid light-dark(#98a4a8, #4c585f);
  border-width: 0 10px;
}

.marca {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: inherit;
  font-family: var(--condensada);
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
}

.chapa .marca {
  margin: 0 6px 14px;
}

.contenido {
  flex: 1;
  min-width: 0;
}

header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 32px 0;
}

header .marca {
  font-size: 1.375rem;
}

.version {
  margin-left: auto;
  margin-right: 8px;
}

main {
  max-width: 1280px;
  padding: 8px 32px 48px;
  gap: 20px;
}

.texto-aviso {
  flex: 1 1 320px;
}

.velo {
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgb(18 26 31 / 0.55);
}

.panel {
  position: fixed;
  inset: 8px auto 8px 8px;
  z-index: 41;
  width: min(300px, calc(100vw - 56px));
  overflow-y: auto;
  padding: 18px 16px;
  animation: entrar 0.18s ease-out;
}

@keyframes entrar {
  from {
    transform: translateX(-100%);
  }
}

@media (max-width: 767.98px) {
  header {
    padding: 8px 12px 0;
  }

  .version {
    font-size: 0.75rem;
    line-height: 1.2;
    text-align: right;
  }

  main {
    padding: 12px 16px 40px;
  }
}
</style>
