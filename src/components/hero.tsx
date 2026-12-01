"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { IconoFlecha, IconoLana } from "@/components/iconos";
import { VisualProducto } from "@/components/visual-producto";
import { formatearCOP } from "@/lib/format";

export function Hero() {
  const reducido = useReducedMotion();

  const contenedor: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reducido ? 0 : 0.12, delayChildren: reducido ? 0 : 0.05 } }
  };

  const entrada: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducido ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const visual: Variants = {
    hidden: { opacity: 0, scale: 0.97 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: reducido ? 0 : 0.9, ease: [0.22, 1, 0.36, 1], delay: reducido ? 0 : 0.15 }
    }
  };

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-beige/60 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-oliva/10 blur-3xl" aria-hidden="true" />

      <div className="contenedor grid items-center gap-12 pb-16 pt-10 sm:pb-24 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28">
        <motion.div variants={contenedor} initial="hidden" animate="visible">
          <motion.div variants={entrada} className="flex items-center gap-3">
            <span className="h-px w-10 bg-terracota" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracota">
              Boutique de lana · Colombia
            </p>
          </motion.div>

          <motion.h1
            variants={entrada}
            className="mt-5 max-w-[15ch] font-serif text-[clamp(2.9rem,7vw,5.6rem)] font-normal leading-[0.98] tracking-[-0.02em]"
          >
            Abrigo que se siente como un <em className="font-light text-terracota">abrazo</em>.
          </motion.h1>

          <motion.p variants={entrada} className="mt-6 max-w-[46ch] text-base leading-relaxed text-tinta/70 sm:text-lg">
            Bufandas, sacos, gorros, pantuflas y adornos tejidos a mano en pequeños talleres de Colombia. Lana
            natural, colores de tierra y piezas que acompañan el frío sin prisa.
          </motion.p>

          <motion.div variants={entrada} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/productos" className="boton-primario">
              Ver el catálogo
              <IconoFlecha className="h-4 w-4" />
            </Link>
            <Link href="/productos?categoria=bufandas" className="boton-secundario">
              Empezar por bufandas
            </Link>
          </motion.div>

          <motion.dl variants={entrada} className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-tinta/10 pt-6">
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-tinta/45">Materiales</dt>
              <dd className="mt-1 text-sm font-medium">Lana y alpaca</dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-tinta/45">Hecho en</dt>
              <dd className="mt-1 text-sm font-medium">Talleres locales</dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-tinta/45">Envío gratis</dt>
              <dd className="mt-1 text-sm font-medium">Desde $250.000</dd>
            </div>
          </motion.dl>
        </motion.div>

        <motion.div variants={visual} initial="hidden" animate="visible" className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -inset-3 rounded-[2.5rem] border border-tinta/10 bg-crema/50" aria-hidden="true" />
          <div className="absolute -right-4 -top-5 z-20 grid h-24 w-24 place-items-center rounded-full bg-crema text-tinta shadow-suave sm:-right-6 sm:h-28 sm:w-28">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full p-2" aria-hidden="true">
              <defs>
                <path id="sello-yuga" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
              </defs>
              <text fontSize="8" letterSpacing="2.05" fill="currentColor">
                <textPath href="#sello-yuga">HECHO A MANO · LANA NATURAL · </textPath>
              </text>
            </svg>
            <IconoLana className="h-8 w-8 text-terracota" />
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-tinta/10 shadow-suave">
            <VisualProducto
              nombre="Saco Fjord"
              categoria="sacos"
              paleta={["#D6C4A6", "#9A7A58"]}
              className="aspect-[4/5] w-full"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-crema/95 px-4 py-3 shadow-papel backdrop-blur">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-tinta/45">Tejido insignia</p>
                <p className="mt-0.5 font-serif text-lg leading-tight">Saco Fjord</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{formatearCOP(389000)}</p>
                <Link href="/productos/saco-fjord" className="text-[11px] font-medium text-terracota hover:underline">
                  Ver pieza
                </Link>
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
