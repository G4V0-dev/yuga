import Link from "next/link";
import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { Revelar } from "@/components/revelar";
import { TarjetaProducto } from "@/components/tarjeta-producto";
import { VisualProducto } from "@/components/visual-producto";
import { IconoDevolucion, IconoEscudo, IconoFlecha, IconoLana } from "@/components/iconos";
import { productosDestacados, productosPorCategoria } from "@/data/productos";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Yuga es una boutique de lana: bufandas, sacos, gorros, pantuflas y adornos tejidos a mano en Colombia."
};

const colecciones = [
  { categoria: "bufandas" as const, titulo: "Bufandas", texto: "El primer abrazo del día." },
  { categoria: "sacos" as const, titulo: "Sacos", texto: "Calor de invierno, silueta limpia." },
  { categoria: "gorros" as const, titulo: "Gorros", texto: "Para las mañanas de niebla." }
];

const valores = [
  {
    icono: IconoLana,
    titulo: "Lana con origen",
    texto: "Merino, alpaca y lana de oveja de proveedores nacionales, con tintes de bajo impacto."
  },
  {
    icono: IconoEscudo,
    titulo: "Poco y bueno",
    texto: "Producimos en lotes pequeños. Cada pieza se revisa y remata a mano antes de salir."
  },
  {
    icono: IconoDevolucion,
    titulo: "Compra sin prisa",
    texto: "Tienes 30 días para cambiar o devolver. El envío de vuelta corre por nuestra cuenta."
  }
];

export default function PaginaInicio() {
  return (
    <>
      <Hero />

      <div className="border-y border-tinta/10 bg-beige/35">
        <div className="contenedor flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-tinta/55 sm:text-[11px]">
          <span>Lana merino</span>
          <span>Alpaca de altura</span>
          <span>Tejido a mano</span>
          <span>Tintes naturales</span>
          <span>Envíos a Colombia</span>
        </div>
      </div>

      <section className="contenedor py-16 sm:py-24" aria-labelledby="titulo-colecciones">
        <Revelar>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="etiqueta">Colecciones</p>
              <h2 id="titulo-colecciones" className="mt-2 max-w-[18ch] font-serif text-4xl leading-tight sm:text-5xl">
                Tres formas de abrigarse
              </h2>
            </div>
            <Link href="/productos" className="group inline-flex items-center gap-2 text-sm font-medium text-terracota">
              Ver todo el catálogo
              <IconoFlecha className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Revelar>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {colecciones.map((coleccion, indice) => {
            const producto = productosPorCategoria(coleccion.categoria)[0];
            return (
              <Revelar key={coleccion.categoria} retraso={indice * 0.08}>
                <Link
                  href={`/productos?categoria=${coleccion.categoria}`}
                  className="group relative block overflow-hidden rounded-2xl border border-tinta/10"
                >
                  {producto ? (
                    <VisualProducto
                      nombre={producto.nombre}
                      categoria={producto.categoria}
                      paleta={producto.paleta}
                      vista={indice}
                      className="aspect-[4/5] w-full transition duration-700 group-hover:scale-[1.03]"
                    />
                  ) : null}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-tinta/75 via-tinta/30 to-transparent p-5 pt-20 text-crema">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-crema/70">
                      0{indice + 1} · Colección
                    </p>
                    <div className="mt-1 flex items-end justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-3xl text-crema">{coleccion.titulo}</h3>
                        <p className="mt-1 text-sm text-crema/75">{coleccion.texto}</p>
                      </div>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-crema/40 transition group-hover:bg-crema group-hover:text-tinta">
                        <IconoFlecha className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Revelar>
            );
          })}
        </div>
      </section>

      <section className="bg-crema/70 py-16 sm:py-24" aria-labelledby="titulo-destacados">
        <div className="contenedor">
          <Revelar>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="etiqueta">Selección de la casa</p>
                <h2 id="titulo-destacados" className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">
                  Piezas que se quedan
                </h2>
                <p className="mt-3 max-w-[46ch] text-sm text-tinta/60">
                  Las favoritas de temporada, tejidas en cantidades pequeñas y pensadas para usarse todos los días.
                </p>
              </div>
              <Link href="/productos?orden=precio-asc" className="text-sm font-medium text-terracota hover:underline">
                Ver por precio
              </Link>
            </div>
          </Revelar>

          <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {productosDestacados.map((producto, indice) => (
              <Revelar key={producto.id} retraso={(indice % 3) * 0.07}>
                <TarjetaProducto producto={producto} />
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      <section className="contenedor py-16 sm:py-24" aria-labelledby="titulo-oficio">
        <Revelar>
          <div className="grid gap-10 rounded-3xl border border-tinta/10 bg-beige/40 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-14">
            <div>
              <p className="etiqueta">Nuestro oficio</p>
              <h2 id="titulo-oficio" className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
                La calma de hacer las cosas despacio
              </h2>
              <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-tinta/65">
                Trabajamos con tejedoras y tejedores de Boyacá, Nariño y Cundinamarca. Pagamos por pieza, no por
                hora, y mantenemos series cortas para que cada prenda conserve su carácter.
              </p>
            </div>
            <dl className="grid gap-6 sm:grid-cols-1">
              {valores.map((valor) => (
                <div key={valor.titulo} className="flex gap-4 border-b border-tinta/10 pb-5 last:border-0 last:pb-0">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-hueso text-oliva">
                    <valor.icono className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="font-serif text-xl">{valor.titulo}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-tinta/60">{valor.texto}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Revelar>
      </section>

      <section className="contenedor pb-8">
        <Revelar>
          <div className="relative overflow-hidden rounded-3xl bg-oliva px-7 py-12 text-crema sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-crema/15" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 right-20 h-72 w-72 rounded-full border border-crema/10" aria-hidden="true" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-crema/60">
                  Temporada de abrigo
                </p>
                <h2 className="mt-3 max-w-[22ch] font-serif text-4xl leading-tight text-crema sm:text-5xl">
                  Encuentra la pieza que te acompañe este invierno
                </h2>
              </div>
              <div className="flex flex-col items-start gap-3">
                <Link
                  href="/productos"
                  className="inline-flex items-center gap-2 rounded-full bg-crema px-6 py-3 text-sm font-semibold text-tinta transition hover:bg-beige"
                >
                  Comprar ahora
                  <IconoFlecha className="h-4 w-4" />
                </Link>
                <p className="text-xs text-crema/60">Envío gratis desde $250.000 COP</p>
              </div>
            </div>
          </div>
        </Revelar>
      </section>
    </>
  );
}
