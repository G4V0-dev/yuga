"use client";

import { useState, type MouseEvent } from "react";
import type { Producto } from "@/data/productos";
import { alternarFavorito } from "@/lib/favoritos";
import { usarEsFavorito } from "@/components/favoritos/use-favoritos";
import { IconoCorazon } from "@/components/iconos";

type Props = {
  producto: Pick<Producto, "id" | "nombre">;
  className?: string;
};

export function BotonFavorito({ producto, className = "" }: Props) {
  const activo = usarEsFavorito(producto.id);
  const [pulso, setPulso] = useState(0);

  function alternar(evento: MouseEvent<HTMLButtonElement>) {
    evento.preventDefault();
    evento.stopPropagation();
    alternarFavorito(producto.id);
    setPulso((valor) => valor + 1);
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-pressed={activo}
      aria-label={`${activo ? "Quitar" : "Añadir"} ${producto.nombre} ${activo ? "de" : "a"} favoritos`}
      className={`grid h-11 min-h-11 w-11 min-w-11 place-items-center rounded-full border backdrop-blur transition ${
        activo
          ? "border-terracota/35 bg-crema text-terracota"
          : "border-tinta/12 bg-crema/90 text-tinta/70 hover:border-terracota/35 hover:text-terracota"
      } ${className}`}
    >
      <span key={pulso} className={pulso > 0 ? "animate-pulso" : "grid place-items-center"}>
        <IconoCorazon className="h-5 w-5" fill={activo ? "currentColor" : "none"} />
      </span>
    </button>
  );
}
