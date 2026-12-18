/**
 * Pide que se abra el cuestionario del diagnóstico desde cualquier botón de la web
 * (por ejemplo el de la portada). El bloque del diagnóstico escucha este aviso.
 */
export const OPEN_DIAGNOSTIC_EVENT = 'div:open-diagnostic'

export function requestDiagnostic(): void {
  window.dispatchEvent(new Event(OPEN_DIAGNOSTIC_EVENT))
}
