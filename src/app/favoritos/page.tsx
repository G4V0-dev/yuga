"use client";

import Link from "next/link";
import { TarjetaProducto } from "@/components/tarjeta-producto";
import { usarIdsFavoritos } from "@/components/favoritos/use-favoritos";
import { productos, type Producto } from "@/data/productos";

export default function PaginaFavoritos() {
  const ids = usarIdsFavoritos();
  const piezas = ids
    .map((id) => productos.find((producto) => producto.id === id))
    .filter((producto): producto is Producto => producto !== undefined);

  return (
    <div className="contenedor pb-16 pt-8 sm:pt-12">
      <nav aria-label="Migas de pan" className="text-xs text-tinta/50">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="transition hover:text-terracota">
              Inicio
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-tinta/70">
            Favoritos
          </li>
        </ol>
      </nav>

      <header className="mt-7 max-w-3xl">
        <p className="etiqueta">Tu selección</p>
        <h1 className="mt-2 font-serif text-5xl leading-[1.02] sm:text-6xl">Favoritos</h1>
        <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-tinta/65 sm:text-base">
          {piezas.length > 0
            ? `Tienes ${piezas.length} ${piezas.length === 1 ? "pieza guardada" : "piezas guardadas"} para volver cuando quieras.`
            : "Guarda las piezas que te gusten con el corazón y vuelve a ellas cuando quieras."}
        </p>
      </header>

      {piezas.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {piezas.map((producto) => (
            <TarjetaProducto key={producto.id} producto={producto} />
          ))}
        </div>
      ) : (
        <div className="mt-14 rounded-2xl border border-dashed border-tinta/20 bg-crema/60 px-6 py-14 text-center">
          <h2 className="font-serif text-3xl">Tu lista está vacía</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-tinta/60">
            Toca el corazón de cualquier pieza del catálogo para guardarla en este dispositivo.
          </p>
          <Link href="/productos" className="boton-primario mt-6">
            Ver todo el catálogo
          </Link>
        </div>
      )}
    </div>
  );
}
