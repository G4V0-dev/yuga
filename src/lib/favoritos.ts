export const VERSION_ESQUEMA_FAVORITOS = 1;
export const CLAVE_ALMACENAMIENTO_FAVORITOS = "yuga:favoritos:v1";

export type EstadoFavoritos = {
  version: number;
  ids: string[];
};

export type AccionFavoritos =
  | { tipo: "hidratar"; estado: EstadoFavoritos }
  | { tipo: "alternar"; id: string }
  | { tipo: "limpiar" };

export const FAVORITOS_VACIO: EstadoFavoritos = {
  version: VERSION_ESQUEMA_FAVORITOS,
  ids: []
};

function deduplicar(ids: string[]): string[] {
  return Array.from(new Set(ids));
}

export function reductorFavoritos(estado: EstadoFavoritos, accion: AccionFavoritos): EstadoFavoritos {
  switch (accion.tipo) {
    case "hidratar":
      return { version: VERSION_ESQUEMA_FAVORITOS, ids: deduplicar(accion.estado.ids) };
    case "alternar": {
      if (!accion.id) return estado;
      if (estado.ids.includes(accion.id)) {
        return { ...estado, ids: estado.ids.filter((id) => id !== accion.id) };
      }
      return { ...estado, ids: deduplicar([...estado.ids, accion.id]) };
    }
    case "limpiar":
      return { ...estado, ids: [] };
    default:
      return estado;
  }
}

export function serializarFavoritos(estado: EstadoFavoritos): string {
  return JSON.stringify({
    version: VERSION_ESQUEMA_FAVORITOS,
    ids: estado.ids
  });
}

export function parsearFavoritos(crudo: string | null): EstadoFavoritos {
  if (!crudo) return FAVORITOS_VACIO;
  try {
    const datos: unknown = JSON.parse(crudo);
    if (!datos || typeof datos !== "object" || Array.isArray(datos)) return FAVORITOS_VACIO;
    const bruto = datos as { version?: unknown; ids?: unknown };
    if (bruto.version !== VERSION_ESQUEMA_FAVORITOS) return FAVORITOS_VACIO;
    if (!Array.isArray(bruto.ids)) return FAVORITOS_VACIO;
    const ids = bruto.ids.filter(
      (id): id is string => typeof id === "string" && id.length > 0
    );
    return { version: VERSION_ESQUEMA_FAVORITOS, ids: deduplicar(ids) };
  } catch {
    return FAVORITOS_VACIO;
  }
}

let estadoActual: EstadoFavoritos = FAVORITOS_VACIO;
const oyentes = new Set<() => void>();

export function obtenerFavoritos(): EstadoFavoritos {
  return estadoActual;
}

export function suscribirFavoritos(oyente: () => void): () => void {
  oyentes.add(oyente);
  return () => {
    oyentes.delete(oyente);
  };
}

function notificar(): void {
  oyentes.forEach((oyente) => oyente());
}

function persistir(estado: EstadoFavoritos): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CLAVE_ALMACENAMIENTO_FAVORITOS, serializarFavoritos(estado));
  } catch {
    return;
  }
}

export function esFavorito(id: string): boolean {
  return estadoActual.ids.includes(id);
}

export function alternarFavorito(id: string): void {
  const siguiente = reductorFavoritos(estadoActual, { tipo: "alternar", id });
  if (siguiente === estadoActual) return;
  estadoActual = siguiente;
  persistir(estadoActual);
  notificar();
}

export function limpiarFavoritos(): void {
  const siguiente = reductorFavoritos(estadoActual, { tipo: "limpiar" });
  if (siguiente === estadoActual) return;
  estadoActual = siguiente;
  persistir(estadoActual);
  notificar();
}

export function iniciarFavoritos(): () => void {
  if (typeof window === "undefined") return () => undefined;

  const alCambiarOtraPestana = (evento: StorageEvent): void => {
    if (evento.key !== CLAVE_ALMACENAMIENTO_FAVORITOS) return;
    estadoActual = parsearFavoritos(evento.newValue);
    notificar();
  };

  estadoActual = parsearFavoritos(window.localStorage.getItem(CLAVE_ALMACENAMIENTO_FAVORITOS));
  notificar();
  window.addEventListener("storage", alCambiarOtraPestana);
  return () => {
    window.removeEventListener("storage", alCambiarOtraPestana);
  };
}
