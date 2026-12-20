<script setup lang="ts">
import { useQueryClient } from '@tanstack/vue-query';
import { z } from 'zod';
import { useRestablecerPassword } from '../../api/generated/endpoints/cuentas/cuentas';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { notificar } from '../../core/notificaciones';
import CampoPassword from '../../shared/forms/CampoPassword.vue';
import { useFormulario } from '../../shared/forms/formulario';
import BotonTexto from '../../shared/ui/BotonTexto.vue';
import DialogoModal from '../../shared/ui/DialogoModal.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import { POLITICA_PASSWORD } from '../auth/politica-password';
import { refrescarCuentas } from './refrescar-cuentas';

const props = defineProps<{ cuenta: Cuenta }>();
const emit = defineEmits<{ cerrar: [] }>();
const queryClient = useQueryClient();
const { mutate, error, isPending } = useRestablecerPassword();

const { campo, enviar } = useFormulario({
  inicial: { password: '', confirmacion: '' },
  schema: z
    .object({ password: z.string().min(1, 'Ingresá la contraseña.'), confirmacion: z.string() })
    .refine((v) => v.password === v.confirmacion, {
      path: ['confirmacion'],
      message: 'Las contraseñas no coinciden.',
    }),
  alEnviar: ({ password }) =>
    mutate(
      { id: props.cuenta.id, data: { password } },
      {
        onSuccess: async () => {
          await refrescarCuentas(queryClient);
          notificar(`Contraseña de ${props.cuenta.usuario} restablecida.`);
          emit('cerrar');
        },
      },
    ),
});
</script>

<template>
  <DialogoModal :titulo="`Restablecer contraseña de ${cuenta.usuario}`" @cerrar="emit('cerrar')">
    <form class="pila" novalidate @submit.prevent="enviar">
      <p class="tenue">La cuenta queda marcada para que el titular cambie la contraseña al ingresar.</p>
      <CampoPassword
        v-bind="campo('password')"
        etiqueta="Contraseña nueva"
        autocomplete="new-password"
        :ayuda="POLITICA_PASSWORD"
      />
      <CampoPassword v-bind="campo('confirmacion')" etiqueta="Repetir contraseña" autocomplete="new-password" />
      <ErrorApi v-if="error" :error="error" titulo="No se pudo restablecer" />
      <div class="acciones">
        <BotonTexto variante="secundario" @click="emit('cerrar')">Cancelar</BotonTexto>
        <BotonTexto type="submit" :cargando="isPending">Restablecer</BotonTexto>
      </div>
    </form>
  </DialogoModal>
</template>
