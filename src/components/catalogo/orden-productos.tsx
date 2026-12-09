"use client";

import { useRouter } from "next/navigation";
import type { Categoria } from "@/data/productos";
import { construirUrlCatalogo, type OrdenCatalogo } from "@/lib/catalogo";

type Props = {
  categoria?: Categoria;
  orden: OrdenCatalogo;
  q?: string;
};

export function OrdenProductos({ categoria, orden, q }: Props) {
  const router = useRouter();

  return (
    <div className="flex items-center gap-3">
      <label htmlFor="orden-catalogo" className="text-xs font-medium text-tinta/55">
        Ordenar por
      </label>
      <select
        id="orden-catalogo"
        value={orden}
        onChange={(evento) => {
          const siguiente = evento.target.value as OrdenCatalogo;
          router.push(construirUrlCatalogo(categoria, siguiente, q), { scroll: false });
        }}
        className="min-h-10 rounded-full border border-tinta/15 bg-crema px-4 pr-8 text-sm font-medium outline-none transition focus:border-terracota"
      >
        <option value="relevancia">Relevancia</option>
        <option value="precio-asc">Precio: menor a mayor</option>
        <option value="precio-desc">Precio: mayor a menor</option>
        <option value="novedades">Novedades</option>
      </select>
    </div>
  );
}
