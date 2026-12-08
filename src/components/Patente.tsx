import { formatearPatente } from '../lib/patente';

const TAMANIOS = {
  sm: { fontSize: 13, franja: 4, padding: '1px 6px 2px', borde: 1.5, radio: 4 },
  lg: { fontSize: 26, franja: 7, padding: '3px 14px 4px', borde: 2, radio: 6 },
} as const;

/**
 * Patente presentada como una placa Mercosur: fondo blanco, franja azul y caracteres negros, igual en modo claro
 * y oscuro (las placas reales no cambian de color). Es el unico elemento "de marca" de la interfaz.
 */
export function Patente({ valor, size = 'sm' }: { valor: string; size?: keyof typeof TAMANIOS }) {
  const t = TAMANIOS[size];
  return (
    <span
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        verticalAlign: 'middle',
        background: '#fff',
        color: '#000',
        border: `${t.borde}px solid #000`,
        borderRadius: t.radio,
        overflow: 'hidden',
        lineHeight: 1.1,
      }}
    >
      <span aria-hidden="true" style={{ height: t.franja, background: '#003399' }} />
      <span
        style={{
          padding: t.padding,
          fontSize: t.fontSize,
          fontWeight: 700,
          letterSpacing: '0.08em',
          whiteSpace: 'nowrap',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {formatearPatente(valor)}
      </span>
    </span>
  );
}
