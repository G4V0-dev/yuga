"use client";

import Link from "next/link";
import { usarIdsFavoritos } from "@/components/favoritos/use-favoritos";
import { IconoCorazon } from "@/components/iconos";

export function BotonFavoritosHeader() {
  const cantidad = usarIdsFavoritos().length;

  return (
    <Link
      href="/favoritos"
      className="relative inline-flex min-h-11 items-center gap-1.5 rounded-full border border-tinta/15 px-2.5 py-2 text-sm font-medium transition hover:border-tinta/35 hover:bg-beige/40 lg:gap-2 lg:px-4"
      aria-label={`Ver favoritos, ${cantidad} ${cantidad === 1 ? "pieza" : "piezas"}`}
    >
      <IconoCorazon className="h-5 w-5" fill={cantidad > 0 ? "currentColor" : "none"} />
      <span className="hidden xl:inline">Favoritos</span>
      <span
        key={cantidad}
        className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold ${
          cantidad > 0 ? "animate-pulso bg-terracota text-crema" : "bg-beige text-tinta/60"
        }`}
        aria-hidden="true"
      >
        {cantidad}
      </span>
    </Link>
  );
}
