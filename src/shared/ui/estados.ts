/** Colores de estado de avisos e insignias: variables `--<color>` y `--<color>-fondo` de `styles/base.css`. */
export type ColorEstado = 'rojo' | 'amarillo' | 'naranja' | 'verde' | 'gris';

export const coloresDe = (color: ColorEstado) => ({
  '--estado': `var(--${color})`,
  '--estado-fondo': `var(--${color}-fondo)`,
});
