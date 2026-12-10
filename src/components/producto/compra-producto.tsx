"use client";

import { useState } from "react";
import type { Producto } from "@/data/productos";
import { CANTIDAD_MAXIMA, crearItemDesdeProducto, despacharCarrito } from "@/lib/carrito";
import { formatearCOP } from "@/lib/format";
import { useCarritoUI } from "@/components/carrito/carrito-provider";
import { BotonFavorito } from "@/components/favoritos/boton-favorito";
import { IconoFlecha, IconoMas, IconoMenos } from "@/components/iconos";

type Props = {
  producto: Producto;
};

export function CompraProducto({ producto }: Props) {
  const [color, setColor] = useState(producto.colores[0]?.nombre ?? "");
  const [talla, setTalla] = useState(producto.tallas[0] ?? "");
  const [cantidad, setCantidad] = useState(1);
  const { abrir, anunciar } = useCarritoUI();

  const agotado = producto.stock === 0;
  const maximo = Math.max(1, Math.min(producto.stock, CANTIDAD_MAXIMA));

  function ajustarCantidad(siguiente: number) {
    if (!Number.isFinite(siguiente)) return;
    setCantidad(Math.min(maximo, Math.max(1, Math.trunc(siguiente))));
  }

  function agregar() {
    if (agotado) return;
    despacharCarrito({
      tipo: "agregar",
      item: crearItemDesdeProducto(producto, color, talla),
      cantidad
    });
    anunciar(`${producto.nombre} en ${color}, talla ${talla}, añadido al carrito`);
    abrir();
  }

  return (
    <div>
      <div>
        <p className="etiqueta">Color</p>
        <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Selecciona un color">
          {producto.colores.map((opcion) => {
            const activo = opcion.nombre === color;
            return (
              <button
                key={opcion.nombre}
                type="button"
                onClick={() => setColor(opcion.nombre)}
                aria-pressed={activo}
                className={`flex min-h-10 items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3 text-xs font-medium transition ${
                  activo
                    ? "border-tinta bg-crema text-tinta"
                    : "border-tinta/15 text-tinta/65 hover:border-tinta/35"
                }`}
              >
                <span
                  className="h-6 w-6 rounded-full ring-1 ring-tinta/15"
                  style={{ backgroundColor: opcion.hex }}
                  aria-hidden="true"
                />
                {opcion.nombre}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <p className="etiqueta">Talla</p>
        <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Selecciona una talla">
          {producto.tallas.map((opcion) => {
            const activa = opcion === talla;
            return (
              <button
                key={opcion}
                type="button"
                onClick={() => setTalla(opcion)}
                aria-pressed={activa}
                className={`min-h-10 min-w-11 rounded-full border px-3.5 text-xs font-semibold transition ${
                  activa
                    ? "border-tinta bg-tinta text-crema"
                    : "border-tinta/15 text-tinta/65 hover:border-tinta/35"
                }`}
              >
                {opcion}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-4">
        <div>
          <p className="etiqueta">Cantidad</p>
          <div className="mt-2.5 inline-flex items-center rounded-full border border-tinta/15 bg-crema">
            <button
              type="button"
              onClick={() => ajustarCantidad(cantidad - 1)}
              disabled={agotado || cantidad <= 1}
              className="grid h-11 w-11 place-items-center rounded-full transition hover:bg-beige/60 disabled:opacity-40"
              aria-label="Quitar una unidad"
            >
              <IconoMenos className="h-4 w-4" />
            </button>
            <label htmlFor="cantidad-producto" className="sr-only">
              Cantidad de {producto.nombre}
            </label>
            <input
              id="cantidad-producto"
              type="number"
              inputMode="numeric"
              min={1}
              max={maximo}
              value={cantidad}
              disabled={agotado}
              onChange={(evento) => ajustarCantidad(Number.parseInt(evento.target.value, 10))}
              className="h-11 w-10 appearance-none border-0 bg-transparent p-0 text-center text-sm font-semibold outline-none [moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button
              type="button"
              onClick={() => ajustarCantidad(cantidad + 1)}
              disabled={agotado || cantidad >= maximo}
              className="grid h-11 w-11 place-items-center rounded-full transition hover:bg-beige/60 disabled:opacity-40"
              aria-label="Añadir una unidad"
            >
              <IconoMas className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex-1">
          <button
            type="button"
            onClick={agregar}
            disabled={agotado}
            className="boton-primario w-full"
            aria-describedby="estado-stock"
          >
            {agotado ? "Agotado temporalmente" : `Añadir al carrito · ${formatearCOP(producto.precio * cantidad)}`}
            {!agotado ? <IconoFlecha className="h-4 w-4" /> : null}
          </button>
        </div>
        <BotonFavorito producto={producto} className="shrink-0" />
      </div>

      <p id="estado-stock" className="mt-3 flex items-center gap-2 text-xs text-tinta/55">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            agotado ? "bg-tinta/30" : producto.stock <= 3 ? "bg-terracota" : "bg-oliva"
          }`}
          aria-hidden="true"
        />
        {agotado
          ? "Sin unidades por ahora. Escríbenos para avisarte cuando vuelva."
          : producto.stock <= 3
            ? `Últimas ${producto.stock} unidades tejidas`
            : `Disponible · quedan ${producto.stock} unidades`}
      </p>

      <div className="mt-5 grid gap-2 rounded-2xl bg-beige/40 px-4 py-3 text-xs text-tinta/65 sm:grid-cols-2">
        <p>Envío gratis desde $250.000 COP</p>
        <p className="sm:text-right">Entrega estimada: 3 a 5 días hábiles</p>
      </div>
    </div>
  );
}
