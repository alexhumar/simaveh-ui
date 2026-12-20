<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { z } from 'zod';
import { useAuth } from '../../core/auth/auth';
import { destinoSeguro } from '../../core/auth/destinos';
import BotonTema from '../../layout/BotonTema.vue';
import CampoPassword from '../../shared/forms/CampoPassword.vue';
import CampoTexto from '../../shared/forms/CampoTexto.vue';
import { useFormulario } from '../../shared/forms/formulario';
import BotonTexto from '../../shared/ui/BotonTexto.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import LogoSimaveh from '../../shared/ui/LogoSimaveh.vue';

const { cuenta, login } = useAuth();
const route = useRoute();
const router = useRouter();

const error = ref<unknown>(null);
const enviando = ref(false);

const { campo, enviar } = useFormulario({
  inicial: { usuario: '', password: '' },
  schema: z.object({
    usuario: z.string().trim().min(1, 'Ingresá el usuario.'),
    password: z.string().min(1, 'Ingresá la contraseña.'),
  }),
  alEnviar: async ({ usuario, password }) => {
    error.value = null;
    enviando.value = true;
    try {
      await login(usuario, password);
    } catch (e) {
      error.value = e;
    } finally {
      enviando.value = false;
    }
  },
});

// Con sesion abierta, al destino (specs/03): al iniciarla con este formulario y tambien si la inicia otra pestaña.
watch(cuenta, (nueva) => nueva && router.replace(destinoSeguro(route.query.volver)));
</script>

<template>
  <div class="login">
    <div class="esquina"><BotonTema /></div>
    <div class="conjunto">
      <div class="cartel nombre">
        <LogoSimaveh :tamanio="56" />
        <div>
          <h2>SiMaVeh</h2>
          <p>Registro de mantenimientos vehiculares</p>
        </div>
      </div>
      <form class="pila" novalidate @submit.prevent="enviar">
        <CampoTexto v-bind="campo('usuario')" etiqueta="Usuario" autocomplete="username" autofocus />
        <CampoPassword v-bind="campo('password')" etiqueta="Contraseña" autocomplete="current-password" />
        <ErrorApi v-if="error !== null" :error="error" titulo="No se pudo iniciar sesión" />
        <BotonTexto type="submit" :cargando="enviando">Ingresar</BotonTexto>
      </form>
      <div class="postes" aria-hidden="true"></div>
    </div>
    <div class="ruta" aria-hidden="true"></div>
  </div>
</template>

<style scoped>
.login {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

.esquina {
  align-self: flex-end;
  padding: 12px 16px 0;
}

/* El cartel y el formulario, montados en los mismos postes al costado de la ruta. */
.conjunto {
  flex: 1;
  display: flex;
  flex-direction: column;
  width: min(440px, 100% - 32px);
  margin: max(16px, 8dvh) auto 0;
}

.nombre {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 26px 28px;
}

h2 {
  font-size: 2.75rem;
  line-height: 1;
}

form {
  position: relative;
  margin: 10px 14px 0;
  padding: 24px;
  border: 1px solid var(--borde);
  border-radius: var(--radio);
  background: var(--superficie);
}

.postes {
  flex: 1;
  min-height: 56px;
  margin: 0 72px;
  border: solid light-dark(#98a4a8, #4c585f);
  border-width: 0 12px;
}

.ruta {
  height: 88px;
  border-top: 4px solid light-dark(#fff, #8a949a);
  background:
    repeating-linear-gradient(90deg, var(--amarillo-vial) 0 48px, transparent 48px 84px) center / 100% 5px no-repeat,
    var(--asfalto);
}
</style>
