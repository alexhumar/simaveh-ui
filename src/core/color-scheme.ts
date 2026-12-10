import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';

type Eleccion = 'light' | 'dark' | 'auto';

/** Misma clave que usaba Mantine: se conserva la eleccion que el usuario ya habia hecho. */
const CLAVE = 'mantine-color-scheme-value';

function leerEleccion(): Eleccion {
  try {
    const guardada = localStorage.getItem(CLAVE);
    return guardada === 'light' || guardada === 'dark' ? guardada : 'auto';
  } catch {
    return 'auto';
  }
}

/**
 * Modo claro u oscuro. Mientras el usuario no elige, se sigue la preferencia del sistema; la eleccion queda en
 * localStorage. El tema de Material usa `light-dark()`, asi que alcanza con fijar `color-scheme` en <html> (el
 * script de `index.html` lo hace antes de que cargue la aplicacion, para evitar el destello claro).
 */
@Injectable({ providedIn: 'root' })
export class ColorScheme {
  private readonly eleccion = signal<Eleccion>(leerEleccion());
  private readonly sistemaOscuro = signal(false);

  /** Modo efectivo: el elegido, o el del sistema si no se eligio. */
  readonly esOscuro = computed(() => (this.eleccion() === 'auto' ? this.sistemaOscuro() : this.eleccion() === 'dark'));

  constructor() {
    const consulta = matchMedia('(prefers-color-scheme: dark)');
    this.sistemaOscuro.set(consulta.matches);
    const alCambiar = (e: MediaQueryListEvent) => this.sistemaOscuro.set(e.matches);
    consulta.addEventListener('change', alCambiar);
    // Otra pestaña cambio el modo: se aplica aca tambien.
    const alGuardar = (e: StorageEvent) => {
      if (e.key === CLAVE) this.aplicar(leerEleccion());
    };
    addEventListener('storage', alGuardar);
    inject(DestroyRef).onDestroy(() => {
      consulta.removeEventListener('change', alCambiar);
      removeEventListener('storage', alGuardar);
    });
  }

  alternar(): void {
    const nueva: Eleccion = this.esOscuro() ? 'light' : 'dark';
    this.aplicar(nueva);
    try {
      localStorage.setItem(CLAVE, nueva);
    } catch {
      // Sin localStorage (modo privado estricto): el cambio vale solo para esta pagina.
    }
  }

  private aplicar(eleccion: Eleccion): void {
    this.eleccion.set(eleccion);
    document.documentElement.style.colorScheme = eleccion === 'auto' ? '' : eleccion;
  }
}
