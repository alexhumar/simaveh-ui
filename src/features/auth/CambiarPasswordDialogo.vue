<script setup lang="ts">
import { z } from 'zod';
import { useCambiarPassword } from '../../api/generated/endpoints/auth/auth';
import { useAuth } from '../../core/auth/auth';
import { notificar } from '../../core/notificaciones';
import CampoPassword from '../../shared/forms/CampoPassword.vue';
import { useFormulario } from '../../shared/forms/formulario';
import Boton from '../../shared/ui/Boton.vue';
import Dialogo from '../../shared/ui/Dialogo.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import { POLITICA_PASSWORD } from './politica-password';

/** Cambio de la contraseña propia. La política la valida la API. */
const emit = defineEmits<{ cerrar: [] }>();
const { actualizarSesion } = useAuth();
const { mutate, error, isPending } = useCambiarPassword();

const { campo, enviar } = useFormulario({
  inicial: { passwordActual: '', passwordNueva: '', confirmacion: '' },
  schema: z
    .object({
      passwordActual: z.string().min(1, 'Ingresá la contraseña actual.'),
      passwordNueva: z.string().min(1, 'Ingresá la contraseña nueva.'),
      confirmacion: z.string(),
    })
    .refine((v) => v.passwordNueva === v.confirmacion, {
      path: ['confirmacion'],
      message: 'Las contraseñas no coinciden.',
    }),
  alEnviar: ({ passwordActual, passwordNueva }) =>
    mutate(
      { data: { passwordActual, passwordNueva } },
      {
        // El cambio invalida el token anterior: la API devuelve una sesion nueva y se guarda.
        onSuccess: (respuesta) => {
          actualizarSesion(respuesta);
          notificar('Contraseña actualizada.');
          emit('cerrar');
        },
      },
    ),
});
</script>

<template>
  <Dialogo titulo="Cambiar contraseña" @cerrar="emit('cerrar')">
    <form class="pila" novalidate @submit.prevent="enviar">
      <CampoPassword v-bind="campo('passwordActual')" etiqueta="Contraseña actual" autocomplete="current-password" />
      <CampoPassword
        v-bind="campo('passwordNueva')"
        etiqueta="Contraseña nueva"
        autocomplete="new-password"
        :ayuda="POLITICA_PASSWORD"
      />
      <CampoPassword v-bind="campo('confirmacion')" etiqueta="Repetir contraseña nueva" autocomplete="new-password" />
      <ErrorApi v-if="error" :error="error" titulo="No se pudo cambiar la contraseña" />
      <div class="acciones">
        <Boton variante="secundario" @click="emit('cerrar')">Cancelar</Boton>
        <Boton type="submit" :cargando="isPending">Guardar</Boton>
      </div>
    </form>
  </Dialogo>
</template>
