import { readonly, ref } from 'vue';

/** Avisos breves: de a uno (uno nuevo reemplaza al anterior), se cierran solos a los 5 segundos. */
const DURACION = 5000;

const actual = ref<{ id: number; mensaje: string } | null>(null);
let reloj: ReturnType<typeof setTimeout> | undefined;
let ultimoId = 0;

function cerrar() {
  clearTimeout(reloj);
  actual.value = null;
}

/** Muestra una notificacion. Se puede llamar desde cualquier lado; la dibuja `NotificacionActual.vue`. */
export function notificar(mensaje: string) {
  clearTimeout(reloj);
  actual.value = { id: ++ultimoId, mensaje };
  reloj = setTimeout(cerrar, DURACION);
}

export const useNotificacion = () => ({ actual: readonly(actual), cerrar });
