import { usePreferredDark } from '@vueuse/core';
import { computed, ref } from 'vue';

type Eleccion = 'light' | 'dark' | 'auto';

/** Clave historica (de cuando el front usaba Mantine): se conserva la eleccion que el usuario ya habia hecho. */
const CLAVE = 'mantine-color-scheme-value';

function leerEleccion(): Eleccion {
  try {
    const guardada = localStorage.getItem(CLAVE);
    return guardada === 'light' || guardada === 'dark' ? guardada : 'auto';
  } catch {
    return 'auto';
  }
}

const eleccion = ref(leerEleccion());

function aplicar(nueva: Eleccion) {
  eleccion.value = nueva;
  document.documentElement.style.colorScheme = nueva === 'auto' ? '' : nueva;
}

/**
 * Si otra pestaña cambia el modo, se aplica aca tambien. Lo llama `main.ts` al arrancar; devuelve la funcion para
 * dejar de escuchar.
 */
export function escucharModoDeOtrasPestanas(): () => void {
  const alCambiar = (e: StorageEvent) => {
    if (e.key === CLAVE) aplicar(leerEleccion());
  };
  window.addEventListener('storage', alCambiar);
  return () => window.removeEventListener('storage', alCambiar);
}

/**
 * Modo claro u oscuro. Mientras el usuario no elige, se sigue la preferencia del sistema; la eleccion queda en
 * localStorage. Los colores usan `light-dark()`, asi que alcanza con fijar `color-scheme` en <html> (el script de
 * `index.html` lo hace antes de que cargue la aplicacion, para evitar el destello claro).
 */
export function useColorScheme() {
  const sistemaOscuro = usePreferredDark();
  const esOscuro = computed(() => (eleccion.value === 'auto' ? sistemaOscuro.value : eleccion.value === 'dark'));

  function alternar() {
    const nueva = esOscuro.value ? 'light' : 'dark';
    aplicar(nueva);
    try {
      localStorage.setItem(CLAVE, nueva);
    } catch {
      // Sin localStorage (modo privado estricto): el cambio vale solo para esta pagina.
    }
  }

  return { esOscuro, alternar };
}
