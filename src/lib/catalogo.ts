import type { Categoria } from "@/data/productos";

export type OrdenCatalogo = "relevancia" | "precio-asc" | "precio-desc" | "novedades";

export function construirUrlCatalogo(categoria?: Categoria, orden?: OrdenCatalogo, q?: string): string {
  const params = new URLSearchParams();
  if (categoria) params.set("categoria", categoria);
  if (orden && orden !== "relevancia") params.set("orden", orden);
  if (q && q.trim()) params.set("q", q);
  const consulta = params.toString();
  return consulta ? `/productos?${consulta}` : "/productos";
}
