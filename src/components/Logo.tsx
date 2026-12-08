/**
 * Marca de SiMaVeh: un cartel vial (cuadrado redondeado en azul petroleo) con una ruta en perspectiva.
 * Es decorativa: siempre va junto al nombre. El mismo dibujo esta en `public/favicon.svg`.
 */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="7" fill="#1c5d78" />
      <path d="M10 26.5 14.4 6.5M22 26.5 17.6 6.5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 25v-3.2M16 18v-2.6M16 12.2v-1.8" stroke="#f2b705" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
