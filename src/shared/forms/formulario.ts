import { computed, nextTick, reactive, ref, toValue, type MaybeRefOrGetter } from 'vue';
import type { z } from 'zod';

/** Lo que un control necesita para editar un campo: se enlaza entero con `v-bind="campo('nombre')"`. */
export interface CampoEnlazado<V> {
  modelValue: V;
  'onUpdate:modelValue': (valor: V) => void;
  /** Mensaje a mostrar: solo despues de salir del campo o de intentar guardar. */
  error: string | undefined;
  onSalir: () => void;
}

/**
 * Al tocar un boton con el mouse, el campo pierde el foco antes de que se complete el click. Si en ese momento apareciera
 * su error, el boton se correria y el click se perderia: los errores por salir del campo esperan a que se suelte.
 */
let apretado = false;
const enEspera: (() => void)[] = [];
function alSoltar(accion: () => void) {
  if (apretado) enEspera.push(accion);
  else accion();
}

/**
 * Sigue el boton del mouse para `alSoltar`. Lo llama `main.ts` al arrancar; sin esto, los errores aparecen en cuanto
 * se sale del campo. Devuelve la funcion para dejar de escuchar.
 */
export function escucharPuntero(): () => void {
  const apretar = () => (apretado = true);
  // Despues del click, que el navegador despacha a continuacion.
  const soltar = () =>
    setTimeout(() => {
      apretado = false;
      for (const accion of enEspera.splice(0)) accion();
    });
  window.addEventListener('pointerdown', apretar, true);
  window.addEventListener('pointerup', soltar, true);
  window.addEventListener('pointercancel', soltar, true);
  return () => {
    window.removeEventListener('pointerdown', apretar, true);
    window.removeEventListener('pointerup', soltar, true);
    window.removeEventListener('pointercancel', soltar, true);
    apretado = false;
    for (const accion of enEspera.splice(0)) accion();
  };
}

/**
 * Formulario sobre un modelo reactivo, validado con un schema zod.
 * Los errores de un campo aparecen al salir de el. Al enviar se marcan todos, y `alEnviar` recibe los valores ya
 * transformados por el schema (texto recortado, opcionales vacios como null) solo si son validos.
 */
export function useFormulario<M extends object, V>(opciones: {
  inicial: M;
  schema: MaybeRefOrGetter<z.ZodType<V>>;
  alEnviar: (valores: V) => unknown;
}) {
  const modelo = reactive({ ...opciones.inicial }) as M;
  const tocados = reactive(new Set<PropertyKey>());
  const enviado = ref(false);

  const resultado = computed(() => toValue(opciones.schema).safeParse({ ...modelo }));
  /** Primer mensaje de cada campo. */
  const errores = computed(() => {
    const mensajes = new Map<PropertyKey, string>();
    for (const { path, message } of resultado.value.error?.issues ?? [])
      if (path.length && !mensajes.has(path[0]!)) mensajes.set(path[0]!, message);
    return mensajes;
  });

  function campo<K extends keyof M>(nombre: K): CampoEnlazado<M[K]> {
    return {
      modelValue: modelo[nombre],
      'onUpdate:modelValue': (valor) => {
        modelo[nombre] = valor;
      },
      error: enviado.value || tocados.has(nombre) ? errores.value.get(nombre) : undefined,
      onSalir: () => alSoltar(() => tocados.add(nombre)),
    };
  }

  /** Para `@submit.prevent` del <form>. Con errores, lleva el foco al primer campo que hay que corregir. */
  async function enviar(evento: Event) {
    const form = evento.currentTarget as HTMLElement | null;
    enviado.value = true;
    if (resultado.value.success) {
      await opciones.alEnviar(resultado.value.data);
      return;
    }
    await nextTick();
    form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }

  return { modelo, campo, enviar };
}
