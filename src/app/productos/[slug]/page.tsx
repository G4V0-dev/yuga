import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompraProducto } from "@/components/producto/compra-producto";
import { GaleriaProducto } from "@/components/producto/galeria-producto";
import { BotonWhatsApp } from "@/components/contacto/boton-whatsapp";
import { Revelar } from "@/components/revelar";
import { TarjetaProducto } from "@/components/tarjeta-producto";
import { IconoDevolucion, IconoFlecha, IconoTabla } from "@/components/iconos";
import {
  ETIQUETAS_CATEGORIA,
  buscarProducto,
  productos,
  productosPorCategoria
} from "@/data/productos";
import { formatearCOP } from "@/lib/format";
import { mensajeProducto } from "@/lib/contacto";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return productos.map((producto) => ({ slug: producto.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const producto = buscarProducto(params.slug);
  if (!producto) return { title: "Producto no encontrado" };
  return {
    title: producto.nombre,
    description: producto.descripcion,
    openGraph: {
      title: `${producto.nombre} · Yuga`,
      description: producto.descripcion,
      type: "website"
    }
  };
}

export default function PaginaProducto({ params }: Props) {
  const producto = buscarProducto(params.slug);
  if (!producto) notFound();

  const relacionados = productosPorCategoria(producto.categoria)
    .filter((item) => item.id !== producto.id)
    .slice(0, 3);

  return (
    <div className="contenedor pb-16 pt-8 sm:pt-10">
      <nav aria-label="Migas de pan" className="text-xs text-tinta/50">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="transition hover:text-terracota">
              Inicio
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/productos" className="transition hover:text-terracota">
              Catálogo
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/productos?categoria=${producto.categoria}`}
              className="transition hover:text-terracota"
            >
              {ETIQUETAS_CATEGORIA[producto.categoria]}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-tinta/70">
            {producto.nombre}
          </li>
        </ol>
      </nav>

      <div className="mt-7 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        <div className="self-start lg:sticky lg:top-28">
          <GaleriaProducto producto={producto} />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-tinta/50">
            <Link
              href={`/productos?categoria=${producto.categoria}`}
              className="font-semibold uppercase tracking-[0.16em] text-terracota hover:underline"
            >
              {ETIQUETAS_CATEGORIA[producto.categoria]}
            </Link>
            <span aria-hidden="true">·</span>
            <span>{producto.medidas}</span>
            {producto.novedad ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="rounded-full bg-oliva/10 px-2 py-0.5 font-semibold uppercase tracking-wider text-oliva">
                  Nuevo
                </span>
              </>
            ) : null}
          </div>

          <h1 className="mt-3 font-serif text-4xl leading-[1.05] sm:text-5xl">{producto.nombre}</h1>

          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <p className="text-2xl font-semibold tracking-tight">{formatearCOP(producto.precio)}</p>
            <p className="text-xs text-tinta/45">IVA incluido · COP</p>
          </div>

          <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-tinta/70 sm:text-base">
            {producto.descripcion}
          </p>

          <div className="mt-7 border-t border-tinta/10 pt-7">
            <CompraProducto producto={producto} />
            <BotonWhatsApp
              mensaje={mensajeProducto(producto.nombre, producto.slug)}
              variante="contorno"
              texto="Preguntar por WhatsApp"
              className="mt-3 w-full"
            />
          </div>

          <section className="mt-10 grid gap-8 border-t border-tinta/10 pt-7 sm:grid-cols-2" aria-label="Detalles y cuidado">
            <div>
              <h2 className="etiqueta">Materiales</h2>
              <ul className="mt-3 space-y-2 text-sm text-tinta/70">
                {producto.materiales.map((material) => (
                  <li key={material} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-terracota" aria-hidden="true" />
                    {material}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="etiqueta">Cuidados</h2>
              <ol className="mt-3 space-y-2 text-sm text-tinta/70">
                {producto.cuidados.map((cuidado, indice) => (
                  <li key={cuidado} className="flex gap-2.5">
                    <span className="text-[11px] font-semibold text-terracota" aria-hidden="true">
                      {String(indice + 1).padStart(2, "0")}
                    </span>
                    {cuidado}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="mt-7 rounded-2xl border border-tinta/10 bg-crema/70 p-5" aria-label="Historia de la pieza">
            <h2 className="etiqueta">Detrás de la pieza</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-tinta/65">{producto.historia}</p>
          </section>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link
              href="/envios"
              className="group flex items-start gap-3 rounded-xl border border-tinta/10 p-4 transition hover:border-tinta/25"
            >
              <IconoTabla className="mt-0.5 h-5 w-5 shrink-0 text-oliva" />
              <span>
                <span className="flex items-center gap-1.5 text-sm font-medium">
                  Envíos y entregas
                  <IconoFlecha className="h-3.5 w-3.5 text-tinta/40 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-0.5 block text-xs text-tinta/55">3 a 5 días hábiles en Colombia.</span>
              </span>
            </Link>
            <Link
              href="/devoluciones"
              className="group flex items-start gap-3 rounded-xl border border-tinta/10 p-4 transition hover:border-tinta/25"
            >
              <IconoDevolucion className="mt-0.5 h-5 w-5 shrink-0 text-oliva" />
              <span>
                <span className="flex items-center gap-1.5 text-sm font-medium">
                  Cambios y devoluciones
                  <IconoFlecha className="h-3.5 w-3.5 text-tinta/40 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-0.5 block text-xs text-tinta/55">30 días para decidir con calma.</span>
              </span>
            </Link>
          </div>
        </div>
      </div>

      {relacionados.length > 0 ? (
        <section className="mt-20 border-t border-tinta/10 pt-12" aria-labelledby="titulo-relacionados">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="etiqueta">Combina bien con</p>
              <h2 id="titulo-relacionados" className="mt-2 font-serif text-3xl sm:text-4xl">
                Más de {ETIQUETAS_CATEGORIA[producto.categoria].toLowerCase()}
              </h2>
            </div>
            <Link
              href={`/productos?categoria=${producto.categoria}`}
              className="text-sm font-medium text-terracota hover:underline"
            >
              Ver la colección
            </Link>
          </div>
          <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {relacionados.map((item, indice) => (
              <Revelar key={item.id} retraso={indice * 0.06}>
                <TarjetaProducto producto={item} />
              </Revelar>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
