"use client";

import { useState } from "react";
import type { Producto } from "@/data/productos";
import { VisualProducto } from "@/components/visual-producto";

type Props = {
  producto: Producto;
};

export function GaleriaProducto({ producto }: Props) {
  const [vista, setVista] = useState(0);

  return (
    <div>
      <VisualProducto
        nombre={producto.nombre}
        categoria={producto.categoria}
        paleta={producto.paleta}
        vista={vista}
        className="aspect-[4/5] w-full rounded-2xl border border-tinta/10"
      />
      <div className="mt-3 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((indice) => (
          <button
            key={indice}
            type="button"
            onClick={() => setVista(indice)}
            aria-label={`Ver vista ${indice + 1} de ${producto.nombre}`}
            aria-pressed={vista === indice}
            className={`overflow-hidden rounded-xl border-2 transition ${
              vista === indice ? "border-terracota" : "border-transparent hover:border-tinta/20"
            }`}
          >
            <VisualProducto
              nombre={`${producto.nombre}, vista ${indice + 1}`}
              categoria={producto.categoria}
              paleta={producto.paleta}
              vista={indice}
              className="aspect-square w-full"
            />
          </button>
        ))}
      </div>
      <p className="mt-3 text-center text-[11px] text-tinta/45">
        Vista ilustrativa. El tejido y el tono pueden variar levemente por ser hecho a mano.
      </p>
    </div>
  );
}
