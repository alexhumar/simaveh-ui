const MERCOSUR = /^([A-Z]{2})\s*(\d{3})\s*([A-Z]{2})$/;
const ANTERIOR = /^([A-Z]{3})\s*(\d{3})$/;

/**
 * Patente con los espacios de la placa, solo para mostrar: `AB123CD` -> `AB 123 CD` (Mercosur),
 * `ABC123` -> `ABC 123` (formato anterior). Lo que no coincide con ninguno se devuelve tal cual.
 */
export function formatearPatente(patente: string): string {
  const texto = patente.trim().toUpperCase();
  const mercosur = MERCOSUR.exec(texto);
  if (mercosur) return `${mercosur[1]} ${mercosur[2]} ${mercosur[3]}`;
  const anterior = ANTERIOR.exec(texto);
  if (anterior) return `${anterior[1]} ${anterior[2]}`;
  return patente;
}
