"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { IconoFlecha } from "@/components/iconos";
import { formatearCOP } from "@/lib/format";

function leerParametro(valor: string | null): string {
  return valor ?? "";
}

function leerNumero(valor: string | null): number {
  const numero = Number(leerParametro(valor));
  return Number.isFinite(numero) && numero >= 0 ? numero : 0;
}

export function ContenidoConfirmacion() {
  const searchParams = useSearchParams();

  const pedido = leerParametro(searchParams.get("pedido"));
  const nombre = leerParametro(searchParams.get("nombre"));
  const email = leerParametro(searchParams.get("email"));
  const direccion = leerParametro(searchParams.get("direccion"));
  const ciudad = leerParametro(searchParams.get("ciudad"));
  const departamento = leerParametro(searchParams.get("departamento"));
  const subtotal = leerNumero(searchParams.get("subtotal"));
  const envio = leerNumero(searchParams.get("envio"));
  const total = leerNumero(searchParams.get("total"));
  const unidades = leerNumero(searchParams.get("unidades"));

  if (!pedido) {
    return (
      <div className="contenedor py-16">
        <div className="mx-auto max-w-xl rounded-3xl border border-tinta/10 bg-crema px-6 py-14 text-center">
          <p className="etiqueta">Confirmación</p>
          <h1 className="mt-2 font-serif text-4xl">No encontramos este pedido</h1>
          <p className="mx-auto mt-3 max-w-sm text-sm text-tinta/60">
            El enlace no incluye un número de pedido. Vuelve al catálogo para comenzar de nuevo.
          </p>
          <Link href="/productos" className="boton-primario mt-6">
            Volver al catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="contenedor py-10 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-oliva text-crema">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
              <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="etiqueta mt-5">Pedido confirmado</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">
            Gracias{nombre ? `, ${nombre}` : ""}.
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-tinta/60">
            Tu pedido quedó registrado en esta demostración. Tejemos y empacamos con cuidado; recibirás
            novedades en {email || "el correo que registraste"}.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-tinta/10 bg-crema p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-tinta/10 pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-tinta/45">Número de pedido</p>
              <p className="mt-1 font-serif text-2xl tracking-tight">{pedido}</p>
            </div>
            <span className="rounded-full bg-oliva/10 px-3 py-1.5 text-xs font-semibold text-oliva">
              En preparación
            </span>
          </div>

          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-tinta/55">Subtotal</dt>
              <dd className="tabular-nums">{formatearCOP(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-tinta/55">Envío</dt>
              <dd className="tabular-nums">{envio === 0 ? "Gratis" : formatearCOP(envio)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-tinta/10 pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatearCOP(total)}</dd>
            </div>
          </dl>
          <p className="mt-2 text-xs text-tinta/45">
            {unidades} {unidades === 1 ? "unidad" : "unidades"} · Precios en COP · Pago simulado, sin cobro
          </p>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-tinta/10 p-5">
            <p className="etiqueta">Entrega</p>
            <p className="mt-2 text-sm font-medium">{direccion || "Dirección registrada"}</p>
            <p className="mt-1 text-sm text-tinta/60">
              {[ciudad, departamento].filter(Boolean).join(", ") || "Colombia"}
            </p>
            <p className="mt-3 text-xs text-tinta/50">Llega en 3 a 5 días hábiles.</p>
          </div>
          <div className="rounded-2xl border border-tinta/10 p-5">
            <p className="etiqueta">Siguiente paso</p>
            <ol className="mt-2 space-y-2 text-xs text-tinta/65">
              <li className="flex gap-2">
                <span className="font-semibold text-terracota">01</span>
                Confirmamos disponibilidad de cada pieza.
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-terracota">02</span>
                Empacamos con papel y protección.
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-terracota">03</span>
                Te compartimos la guía de envío.
              </li>
            </ol>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          <Link href="/productos" className="boton-primario">
            Seguir explorando
            <IconoFlecha className="h-4 w-4" />
          </Link>
          <p className="max-w-md text-[11px] leading-relaxed text-tinta/45">
            Esta compra es una simulación de Yuga. No se procesó ningún pago ni se guardaron datos personales en
            un servidor.
          </p>
        </div>
      </div>
    </div>
  );
}
