import type { Metadata } from "next";
import Link from "next/link";
import { BotonWhatsApp } from "@/components/contacto/boton-whatsapp";
import { IconoFlecha } from "@/components/iconos";
import { VisualProducto } from "@/components/visual-producto";
import { ETIQUETAS_CATEGORIA, buscarProducto, type Producto } from "@/data/productos";
import { mensajeGeneral } from "@/lib/contacto";
import { formatearCOP } from "@/lib/format";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce el taller de Yuga: lana de Boyacá, telares familiares, series cortas y un lookbook de piezas tejidas a mano en Colombia."
};

const SLUGS_LOOKBOOK = [
  "bufanda-bruma",
  "saco-fjord",
  "gorro-brezo",
  "pantuflas-refugio",
  "adorno-estrella",
  "bufanda-sendero"
] as const;

const pasos = [
  ["01", "Selección de lana", "Revisamos vellones por textura, color y longitud de fibra. Solo pasa la lana que se siente suave al cuello."],
  ["02", "Hilado y tinte", "Hilamos en pequeños lotes y teñimos con baños de bajo impacto para lograr tonos de tierra que no se repiten."],
  ["03", "Tejido", "Cada pieza se monta en telar o agujas y avanza al ritmo de las manos. No hay dos tejidos exactamente iguales."],
  ["04", "Remate y revisión", "Cerramos orillos, revisamos medidas y damos forma. La pieza se firma cuando cumple el estándar del taller."]
];

const cifras = [
  { valor: "10–12", etiqueta: "años de oficio" },
  { valor: "20–25", etiqueta: "tejedoras y tejedores" },
  { valor: "6–8", etiqueta: "piezas por serie" },
  { valor: "800–1.000", etiqueta: "kilómetros de lana" }
];

export default function PaginaNosotros() {
  const piezas = SLUGS_LOOKBOOK.map((slug) => buscarProducto(slug)).filter(
    (producto): producto is Producto => producto !== undefined
  );

  return (
    <div>
      <section className="contenedor pb-14 pt-10 sm:pb-20 sm:pt-16">
        <p className="etiqueta">El taller Yuga</p>
        <h1 className="mt-4 max-w-[16ch] font-serif text-[clamp(2.9rem,7vw,5.6rem)] font-normal leading-[0.98] tracking-[-0.02em]">
          Tejemos despacio, para que dure.
        </h1>
        <div className="mt-8 grid gap-8 border-t border-tinta/10 pt-8 sm:grid-cols-[1.1fr_0.9fr] sm:items-end">
          <p className="max-w-[52ch] text-base leading-relaxed text-tinta/70 sm:text-lg">
            Somos una boutique de lana que trabaja con telares familiares de Boyacá. Preferimos series cortas,
            materiales nobles y prendas que se heredan antes que temporadas que se olvidan.
          </p>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-tinta/45">Origen</dt>
              <dd className="mt-1 font-medium">Nobsa, Boyacá</dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-tinta/45">Oficio</dt>
              <dd className="mt-1 font-medium">Tejido a mano</dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-tinta/45">Materiales</dt>
              <dd className="mt-1 font-medium">Merino y alpaca</dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-tinta/45">Producción</dt>
              <dd className="mt-1 font-medium">Series cortas</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-y border-tinta/10 bg-crema/70 py-14 sm:py-20" aria-labelledby="titulo-relato">
        <div className="contenedor grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="etiqueta">Nuestro relato</p>
            <h2 id="titulo-relato" className="mt-2 max-w-[14ch] font-serif text-4xl leading-tight sm:text-5xl">
              Una casa que huele a lana
            </h2>
          </div>
          <div className="space-y-5 text-sm leading-relaxed text-tinta/70 sm:text-base">
            <p>
              Yuga nació en Nobsa, Boyacá, entre telares que ya estaban en la familia. Aprendimos a montar la
              urdimbre antes de aprender a leer un mapa y crecimos viendo cómo un vellón se convertía en abrigo.
            </p>
            <p>
              Trabajamos con telares familiares y con tejedoras que conocen el oficio por herencia. Compramos lana
              a proveedores nacionales, pagamos por pieza y mantenemos un ritmo que permite revisar cada remate.
            </p>
            <p>
              Por eso hacemos series cortas: seis, ocho, a veces diez piezas. Si un color se agota, esperamos la
              siguiente tinturada en lugar de forzar la máquina. Así cada prenda conserva su carácter y su origen.
            </p>
          </div>
        </div>
      </section>

      <section className="contenedor py-14 sm:py-20" aria-labelledby="titulo-proceso">
        <div className="max-w-2xl">
          <p className="etiqueta">Del vellón a la prenda</p>
          <h2 id="titulo-proceso" className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">
            Cuatro pasos, muchas manos
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-tinta/60">
            El proceso no se apura. Cada etapa tiene su tiempo y su revisión antes de pasar a la siguiente.
          </p>
        </div>
        <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pasos.map(([numero, titulo, texto]) => (
            <li key={numero} className="rounded-2xl border border-tinta/10 bg-crema p-5">
              <span className="text-xs font-bold text-terracota">{numero}</span>
              <h3 className="mt-2 font-serif text-xl leading-tight">{titulo}</h3>
              <p className="mt-2 text-xs leading-relaxed text-tinta/55">{texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-beige/35 py-14 sm:py-20" aria-labelledby="titulo-lookbook">
        <div className="contenedor">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="etiqueta">Lookbook</p>
              <h2 id="titulo-lookbook" className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">
                Seis piezas del taller
              </h2>
              <p className="mt-3 max-w-[50ch] text-sm text-tinta/60">
                Una selección real del catálogo. Toca cada pieza para ver materiales, medidas y colores disponibles.
              </p>
            </div>
            <Link href="/productos" className="group inline-flex items-center gap-2 text-sm font-medium text-terracota">
              Ver todo el catálogo
              <IconoFlecha className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {piezas.map((producto, indice) => (
              <Link
                key={producto.id}
                href={`/productos/${producto.slug}`}
                className="group relative block overflow-hidden rounded-2xl border border-tinta/10 focus-visible:outline-offset-8"
                aria-label={`Ver ${producto.nombre}, ${formatearCOP(producto.precio)}`}
              >
                <VisualProducto
                  nombre={producto.nombre}
                  categoria={producto.categoria}
                  paleta={producto.paleta}
                  vista={indice}
                  className="aspect-[4/5] w-full transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-tinta/80 via-tinta/30 to-transparent p-5 pt-20 text-crema">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-crema/70">
                    {ETIQUETAS_CATEGORIA[producto.categoria]}
                  </p>
                  <div className="mt-1 flex items-end justify-between gap-3">
                    <h3 className="font-serif text-2xl leading-tight text-crema">{producto.nombre}</h3>
                    <p className="shrink-0 text-sm font-medium text-crema/90">{formatearCOP(producto.precio)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="contenedor py-14 sm:py-20" aria-labelledby="titulo-cifras">
        <div className="rounded-3xl border border-tinta/10 bg-crema p-7 sm:p-10">
          <div className="max-w-2xl">
            <p className="etiqueta">El taller en números</p>
            <h2 id="titulo-cifras" className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">
              Un oficio medido en manos
            </h2>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {cifras.map((cifra) => (
              <div key={cifra.etiqueta} className="border-t border-tinta/10 pt-4">
                <dt className="sr-only">{cifra.etiqueta}</dt>
                <dd className="font-serif text-4xl leading-none text-terracota sm:text-5xl">{cifra.valor}</dd>
                <dd className="mt-2 text-xs leading-relaxed text-tinta/55">{cifra.etiqueta}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs text-tinta/45">* Cifras de la demostración.</p>
        </div>
      </section>

      <section className="contenedor pb-16 sm:pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-oliva px-7 py-10 text-crema sm:flex-row sm:items-center sm:px-10 sm:py-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-crema/60">Sigue el hilo</p>
            <h2 className="mt-2 max-w-[22ch] font-serif text-3xl leading-tight text-crema sm:text-4xl">
              Lleva a casa una pieza hecha despacio
            </h2>
            <p className="mt-2 text-sm text-crema/70">Envíos a todo Colombia y atención directa por WhatsApp.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/productos"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-crema px-6 py-3 text-sm font-semibold text-tinta transition hover:bg-beige"
            >
              Ver el catálogo
              <IconoFlecha className="h-4 w-4" />
            </Link>
            <BotonWhatsApp
              mensaje={mensajeGeneral}
              variante="contorno"
              texto="Hablar por WhatsApp"
              className="border-crema/40 !text-crema hover:!border-crema hover:!bg-crema hover:!text-tinta"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
