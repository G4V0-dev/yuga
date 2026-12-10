import Link from "next/link";
import type { Producto } from "@/data/productos";
import { ETIQUETAS_CATEGORIA } from "@/data/productos";
import { formatearCOP } from "@/lib/format";
import { VisualProducto } from "@/components/visual-producto";
import { BotonFavorito } from "@/components/favoritos/boton-favorito";

type Props = {
  producto: Producto;
};

export function TarjetaProducto({ producto }: Props) {
  const agotado = producto.stock === 0;
  return (
    <article className="group relative flex h-full flex-col">
      <BotonFavorito producto={producto} className="absolute right-3 top-3 z-10" />
      <Link
        href={`/productos/${producto.slug}`}
        className="block rounded-2xl focus-visible:outline-offset-8"
        aria-label={`Ver ${producto.nombre}, ${formatearCOP(producto.precio)}`}
      >
        <div className="relative overflow-hidden rounded-2xl border border-tinta/10">
          <VisualProducto
            nombre={producto.nombre}
            categoria={producto.categoria}
            paleta={producto.paleta}
            className="aspect-[4/5] w-full transition duration-700 group-hover:scale-[1.025]"
          />
          <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {producto.novedad ? (
              <span className="rounded-full bg-crema/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-oliva">
                Nuevo
              </span>
            ) : null}
            {producto.stock > 0 && producto.stock <= 3 ? (
              <span className="rounded-full bg-terracota px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-crema">
                Últimas {producto.stock}
              </span>
            ) : null}
            {agotado ? (
              <span className="rounded-full bg-tinta/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-crema">
                Agotado
              </span>
            ) : null}
          </div>
        </div>
      </Link>
      <div className="flex flex-1 items-start justify-between gap-4 px-1 pt-4">
        <div>
          <p className="etiqueta">{ETIQUETAS_CATEGORIA[producto.categoria]}</p>
          <h3 className="mt-1.5 font-serif text-xl leading-tight">
            <Link href={`/productos/${producto.slug}`} className="hover:text-terracota">
              {producto.nombre}
            </Link>
          </h3>
          <div className="mt-2 flex items-center gap-1.5" aria-label="Colores disponibles">
            {producto.colores.slice(0, 4).map((color) => (
              <span
                key={color.nombre}
                className="h-2.5 w-2.5 rounded-full ring-1 ring-tinta/15"
                style={{ backgroundColor: color.hex }}
                title={color.nombre}
              />
            ))}
          </div>
        </div>
        <div className="text-right">
          <p className="font-semibold text-tinta">{formatearCOP(producto.precio)}</p>
          {producto.precioComparativo ? (
            <p className="text-xs text-tinta/45 line-through">{formatearCOP(producto.precioComparativo)}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
