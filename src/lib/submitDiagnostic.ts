import type { DiagnosticAnswers } from './ui/diagnostic'

/**
 * ÚNICO punto donde se conectará el envío del diagnóstico (tarea T17).
 *
 * Mientras no exista, no envía, no guarda ni registra nada: devuelve
 * `sent: false` y la pantalla final avisa con honesidad. Cuando se conecte,
 * devuelve `sent: true`, o lanza un error si falla (la pantalla ya lo muestra).
 */
export async function submitDiagnostic(
  _answers: DiagnosticAnswers,
): Promise<{ sent: boolean }> {
  return { sent: false }
}
