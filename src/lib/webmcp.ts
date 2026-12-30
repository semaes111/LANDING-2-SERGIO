import herramientas from '../data/herramientas.json'

/**
 * WebMCP: ofrece a los asistentes de IA del navegador las mismas herramientas que el servidor de /mcp, que es quien
 * responde (public/paginas/mcp.php). Son de solo lectura.
 *
 * La norma está en borrador y cambió de sitio en 2026: ahora es document.modelContext, y navigator.modelContext dejó
 * de existir en Chrome 152. Se usa el que haya; si no hay ninguno, no se hace nada.
 */
type Herramienta = (typeof herramientas)[number] & { execute: (argumentos: unknown) => Promise<unknown> }
type ContextoDeModelo = { registerTool: (herramienta: Herramienta) => unknown }

declare global {
  interface Document {
    modelContext?: ContextoDeModelo
  }
  interface Navigator {
    modelContext?: ContextoDeModelo
  }
}

async function llamar(name: string, argumentos: unknown): Promise<unknown> {
  const res = await fetch('/mcp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: argumentos ?? {} } }),
  })
  const { result, error } = (await res.json()) as { result?: unknown; error?: { message: string } }
  if (error) throw new Error(error.message)
  return result
}

export async function registrarHerramientas(): Promise<void> {
  const contextos = new Set([document.modelContext, navigator.modelContext])
  for (const contexto of contextos) {
    if (!contexto?.registerTool) continue
    for (const herramienta of herramientas) {
      try {
        await contexto.registerTool({ ...herramienta, execute: (argumentos) => llamar(herramienta.name, argumentos) })
      } catch {
        // Ya registrada, o el navegador no lo permite aquí: la web funciona igual sin ella.
      }
    }
  }
}
