import type { Categoria } from "@/data/productos";

export type OrdenCatalogo = "relevancia" | "precio-asc" | "precio-desc" | "novedades";

export function construirUrlCatalogo(categoria?: Categoria, orden?: OrdenCatalogo): string {
  const params = new URLSearchParams();
  if (categoria) params.set("categoria", categoria);
  if (orden && orden !== "relevancia") params.set("orden", orden);
  const consulta = params.toString();
  return consulta ? `/productos?${consulta}` : "/productos";
}
