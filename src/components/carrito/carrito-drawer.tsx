"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import type { Producto } from "@/data/productos";
import { productosDestacados } from "@/data/productos";
import {
  UMBRAL_ENVIO_GRATIS,
  calcularEnvio,
  calcularFaltanteEnvioGratis,
  calcularSubtotal,
  calcularTotal,
  crearItemDesdeProducto,
  despacharCarrito,
  hayExcesoDeStock,
  itemExcedeStock,
  type ItemCarrito
} from "@/lib/carrito";
import { formatearCOP, formatearPorcentaje } from "@/lib/format";
import { useCarritoUI } from "@/components/carrito/carrito-provider";
import { usarItemsCarrito, usarUltimoEliminado } from "@/components/carrito/use-carrito";
import { IconoBasura, IconoBolsa, IconoFlecha, IconoMas, IconoMenos, IconoX } from "@/components/iconos";
import { VisualProducto } from "@/components/visual-producto";

const ENFOCABLES =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function LineaCarrito({ item, reducido }: { item: ItemCarrito; reducido: boolean }) {
  const { anunciar } = useCarritoUI();
  const excede = itemExcedeStock(item);

  return (
    <motion.li
      layout
      initial={reducido ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducido ? { opacity: 0 } : { opacity: 0, x: 26 }}
      transition={{ duration: reducido ? 0 : 0.22, ease: "easeOut" }}
      className="flex gap-3 border-b border-tinta/10 py-4"
    >
      <VisualProducto
        nombre={item.nombre}
        categoria={item.categoria}
        paleta={item.paleta}
        className="h-24 w-[76px] shrink-0 rounded-xl"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/productos/${item.slug}`}
              className="block truncate font-serif text-lg leading-tight hover:text-terracota"
            >
              {item.nombre}
            </Link>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-tinta/55">
              <span
                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-tinta/15"
                style={{ backgroundColor: item.colorHex }}
                aria-hidden="true"
              />
              {item.color} · Talla {item.talla}
            </p>
          </div>
          <p className="shrink-0 text-sm font-semibold">{formatearCOP(item.precio * item.cantidad)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <div className="inline-flex items-center rounded-full border border-tinta/15 bg-hueso">
            <button
              type="button"
              onClick={() => despacharCarrito({ tipo: "disminuir", key: item.key })}
              className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-beige/60 disabled:opacity-40"
              aria-label={`Quitar una unidad de ${item.nombre}, ${item.color}, talla ${item.talla}`}
              disabled={item.cantidad <= 1}
            >
              <IconoMenos className="h-4 w-4" />
            </button>
            <label className="sr-only" htmlFor={`cantidad-${item.key}`}>
              Cantidad de {item.nombre}, {item.color}, talla {item.talla}
            </label>
            <input
              id={`cantidad-${item.key}`}
              type="number"
              inputMode="numeric"
              min={1}
              max={99}
              value={item.cantidad}
              onChange={(evento) => {
                const valor = Number.parseInt(evento.target.value, 10);
                if (Number.isFinite(valor)) {
                  despacharCarrito({ tipo: "fijarCantidad", key: item.key, cantidad: valor });
                }
              }}
              className="h-10 w-9 appearance-none border-0 bg-transparent p-0 text-center text-sm font-semibold outline-none [moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
              aria-describedby={excede ? `stock-${item.key}` : undefined}
            />
            <button
              type="button"
              onClick={() => despacharCarrito({ tipo: "incrementar", key: item.key })}
              className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-beige/60"
              aria-label={`Añadir una unidad de ${item.nombre}, ${item.color}, talla ${item.talla}`}
            >
              <IconoMas className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              despacharCarrito({ tipo: "eliminar", key: item.key, momento: Date.now() });
              anunciar(`${item.nombre} eliminado del carrito. Puedes deshacer durante unos segundos.`);
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-2 text-xs font-medium text-tinta/55 transition hover:text-terracota"
            aria-label={`Eliminar ${item.nombre}, ${item.color}, talla ${item.talla}, del carrito`}
          >
            <IconoBasura className="h-4 w-4" />
            Eliminar
          </button>
        </div>
        {excede ? (
          <p id={`stock-${item.key}`} role="alert" className="mt-2 rounded-lg bg-terracota/10 px-2.5 py-1.5 text-xs font-medium text-[#8f4528]">
            Solo quedan {item.stock} {item.stock === 1 ? "unidad" : "unidades"}. Ajusta la cantidad para continuar.
          </p>
        ) : null}
      </div>
    </motion.li>
  );
}

function Sugerencia({ producto }: { producto: Producto }) {
  const { anunciar } = useCarritoUI();
  const color = producto.colores[0];
  const talla = producto.tallas[0];

  return (
    <div className="flex items-center gap-3 rounded-xl border border-tinta/10 bg-crema p-2.5 text-left">
      <VisualProducto
        nombre={producto.nombre}
        categoria={producto.categoria}
        paleta={producto.paleta}
        className="h-16 w-14 shrink-0 rounded-lg"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{producto.nombre}</p>
        <p className="text-xs text-tinta/55">{formatearCOP(producto.precio)}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          if (!color || !talla) return;
          despacharCarrito({
            tipo: "agregar",
            item: crearItemDesdeProducto(producto, color.nombre, talla),
            cantidad: 1
          });
          anunciar(`${producto.nombre} añadido al carrito`);
        }}
        className="shrink-0 rounded-full bg-oliva px-3 py-2 text-xs font-semibold text-crema transition hover:bg-[#41503a]"
        aria-label={`Añadir ${producto.nombre} al carrito`}
      >
        Añadir
      </button>
    </div>
  );
}

export function CarritoDrawer() {
  const { abierto, cerrar, anunciar } = useCarritoUI();
  const items = usarItemsCarrito();
  const ultimoEliminado = usarUltimoEliminado();
  const panelRef = useRef<HTMLElement | null>(null);
  const reducido = useReducedMotion();

  const subtotal = useMemo(() => calcularSubtotal(items), [items]);
  const envio = useMemo(() => calcularEnvio(subtotal), [subtotal]);
  const total = useMemo(() => calcularTotal(items), [items]);
  const faltante = useMemo(() => calcularFaltanteEnvioGratis(subtotal), [subtotal]);
  const progreso = formatearPorcentaje((subtotal / UMBRAL_ENVIO_GRATIS) * 100);
  const conExceso = hayExcesoDeStock(items);
  const sugerencias = useMemo(
    () =>
      productosDestacados
        .filter((producto) => producto.stock > 0)
        .filter((producto) => !items.some((item) => item.productoId === producto.id))
        .slice(0, 2),
    [items]
  );

  useEffect(() => {
    if (!ultimoEliminado) return;
    const temporizador = window.setTimeout(() => {
      despacharCarrito({ tipo: "descartarDeshacer" });
    }, 7000);
    return () => window.clearTimeout(temporizador);
  }, [ultimoEliminado]);

  useEffect(() => {
    if (!abierto) return;
    const panel = panelRef.current;
    const anterior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const body = document.body;
    const overflowPrevio = body.style.overflow;
    const paddingPrevio = body.style.paddingRight;
    const anchoBarra = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (anchoBarra > 0) body.style.paddingRight = `${anchoBarra}px`;

    const cerrarEnfocado = panel?.querySelector<HTMLElement>("[data-cerrar-carrito]");
    cerrarEnfocado?.focus();

    const alPulsar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        evento.preventDefault();
        cerrar();
        return;
      }
      if (evento.key !== "Tab" || !panel) return;
      const enfocables = Array.from(panel.querySelectorAll<HTMLElement>(ENFOCABLES)).filter(
        (elemento) => elemento.offsetParent !== null
      );
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      if (!primero || !ultimo) return;
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    };

    document.addEventListener("keydown", alPulsar);
    return () => {
      document.removeEventListener("keydown", alPulsar);
      body.style.overflow = overflowPrevio;
      body.style.paddingRight = paddingPrevio;
      anterior?.focus({ preventScroll: true });
    };
  }, [abierto, cerrar]);

  return (
    <AnimatePresence>
      {abierto
        ? [
            <motion.div
              key="carrito-fondo"
              className="fixed inset-0 z-50 bg-tinta/45 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducido ? 0 : 0.2 }}
              onClick={cerrar}
              aria-hidden="true"
            />,
            <motion.section
              key="carrito-panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-carrito"
              tabIndex={-1}
              className="fixed inset-y-0 right-0 z-50 flex h-dvh w-full flex-col bg-hueso shadow-suave outline-none sm:max-w-[440px]"
            initial={reducido ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reducido ? { opacity: 0 } : { x: "100%" }}
            transition={reducido ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 34 }}
          >
            <header className="flex items-start justify-between gap-4 border-b border-tinta/10 px-5 pb-4 pt-5">
              <div>
                <p className="etiqueta">Tu selección</p>
                <h2 id="titulo-carrito" className="mt-1 font-serif text-3xl">
                  Carrito
                </h2>
              </div>
              <button
                type="button"
                data-cerrar-carrito
                onClick={cerrar}
                className="grid h-11 w-11 place-items-center rounded-full border border-tinta/15 bg-crema transition hover:bg-beige/60"
                aria-label="Cerrar carrito"
              >
                <IconoX className="h-5 w-5" />
              </button>
            </header>

            <div className="border-b border-tinta/10 px-5 py-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-xs font-medium text-tinta/65">
                  {faltante > 0 ? (
                    <>
                      Te faltan <strong className="text-tinta">{formatearCOP(faltante)}</strong> para envío gratis
                    </>
                  ) : (
                    <strong className="text-oliva">Tu pedido tiene envío gratis</strong>
                  )}
                </p>
                <span className="text-[11px] tabular-nums text-tinta/45">{progreso}%</span>
              </div>
              <div
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-beige"
                role="progressbar"
                aria-label="Progreso hacia el envío gratis"
                aria-valuemin={0}
                aria-valuemax={UMBRAL_ENVIO_GRATIS}
                aria-valuenow={Math.min(subtotal, UMBRAL_ENVIO_GRATIS)}
                aria-valuetext={
                  faltante > 0 ? `Faltan ${formatearCOP(faltante)}` : "Envío gratis alcanzado"
                }
              >
                <div
                  className="h-full rounded-full bg-terracota transition-[width] duration-500"
                  style={{ width: `${progreso}%` }}
                />
              </div>
            </div>

            <AnimatePresence>
              {ultimoEliminado ? (
                <motion.div
                  initial={reducido ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mx-5 mt-4 flex items-center justify-between gap-3 rounded-xl bg-tinta px-3.5 py-2.5 text-crema"
                  role="status"
                >
                  <p className="min-w-0 truncate text-xs">
                    Eliminaste <strong>{ultimoEliminado.item.nombre}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      despacharCarrito({ tipo: "deshacer" });
                      anunciar(`${ultimoEliminado.item.nombre} volvió al carrito`);
                    }}
                    className="shrink-0 rounded-full bg-crema px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-tinta transition hover:bg-beige"
                  >
                    Deshacer
                  </button>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5">
              {items.length === 0 ? (
                <div className="flex min-h-full flex-col justify-center py-8">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-beige/70 text-tinta/50">
                    <IconoBolsa className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-center font-serif text-2xl">Tu carrito está en calma</h3>
                  <p className="mx-auto mt-2 max-w-[30ch] text-center text-sm text-tinta/60">
                    Aún no hay prendas aquí. Empieza por una pieza tejida para estos días de frío.
                  </p>
                  <Link href="/productos" onClick={cerrar} className="boton-primario mx-auto mt-5">
                    Explorar el catálogo
                    <IconoFlecha className="h-4 w-4" />
                  </Link>
                  {sugerencias.length > 0 ? (
                    <div className="mt-8 w-full border-t border-tinta/10 pt-5">
                      <p className="etiqueta mb-3">Para empezar</p>
                      <div className="space-y-2.5">
                        {sugerencias.map((producto) => (
                          <Sugerencia key={producto.id} producto={producto} />
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <ul className="divide-y divide-transparent">
                  <AnimatePresence initial={false} mode="popLayout">
                    {items.map((item) => (
                      <LineaCarrito key={item.key} item={item} reducido={Boolean(reducido)} />
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 ? (
              <footer className="border-t border-tinta/10 bg-hueso px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
                {conExceso ? (
                  <p role="alert" className="mb-3 rounded-xl bg-terracota/10 px-3 py-2 text-xs font-medium text-[#8f4528]">
                    Hay cantidades por encima del stock disponible. Ajusta tu pedido para continuar.
                  </p>
                ) : null}

                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-tinta/60">Subtotal</dt>
                    <dd className="tabular-nums">{formatearCOP(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-tinta/60">Envío</dt>
                    <dd className="tabular-nums">{envio === 0 ? "Gratis" : formatearCOP(envio)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-tinta/10 pt-2 text-base font-semibold">
                    <dt>Total</dt>
                    <dd className="tabular-nums">{formatearCOP(total)}</dd>
                  </div>
                </dl>

                {conExceso ? (
                  <span className="boton-primario mt-4 w-full cursor-not-allowed opacity-50" aria-disabled="true">
                    Ir a pagar
                  </span>
                ) : (
                  <Link href="/checkout" onClick={cerrar} className="boton-primario mt-4 w-full">
                    Ir a pagar
                    <IconoFlecha className="h-4 w-4" />
                  </Link>
                )}
                <p className="mt-2 text-center text-[11px] text-tinta/45">
                  Envío estándar a Colombia · Precios en COP
                </p>
                <button
                  type="button"
                  onClick={cerrar}
                  className="mt-2 min-h-11 w-full rounded-full text-xs font-semibold text-tinta/60 transition hover:bg-beige/40 hover:text-tinta"
                >
                  Seguir comprando
                </button>
              </footer>
            ) : null}
            </motion.section>
          ]
        : null}
    </AnimatePresence>
  );
}
