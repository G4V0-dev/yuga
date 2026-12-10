"use client";

import { useCarritoUI } from "@/components/carrito/carrito-provider";
import { usarCantidadCarrito } from "@/components/carrito/use-carrito";
import { IconoBolsa } from "@/components/iconos";

export function BotonCarrito() {
  const cantidad = usarCantidadCarrito();
  const { abrir } = useCarritoUI();

  return (
    <button
      type="button"
      onClick={abrir}
      className="relative inline-flex min-h-11 items-center gap-2 rounded-full border border-tinta/15 px-4 py-2 text-sm font-medium transition hover:border-tinta/35 hover:bg-beige/40"
      aria-label={`Abrir carrito, ${cantidad} ${cantidad === 1 ? "unidad" : "unidades"}`}
    >
      <IconoBolsa className="h-5 w-5" />
      <span className="hidden lg:inline">Carrito</span>
      <span
        key={cantidad}
        className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold ${
          cantidad > 0 ? "animate-pulso bg-terracota text-crema" : "bg-beige text-tinta/60"
        }`}
        aria-hidden="true"
      >
        {cantidad}
      </span>
    </button>
  );
}
