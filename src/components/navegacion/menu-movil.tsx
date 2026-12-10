"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { IconoMenu, IconoX } from "@/components/iconos";

const enlaces = [
  { href: "/productos", texto: "Catálogo" },
  { href: "/productos?categoria=bufandas", texto: "Bufandas" },
  { href: "/productos?categoria=sacos", texto: "Sacos" },
  { href: "/productos?categoria=gorros", texto: "Gorros" },
  { href: "/productos?categoria=pantuflas", texto: "Pantuflas" },
  { href: "/productos?categoria=adornos", texto: "Adornos" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/envios", texto: "Envíos" },
  { href: "/devoluciones", texto: "Devoluciones" },
  { href: "/favoritos", texto: "Favoritos" }
];

export function MenuMovil() {
  const [abierto, setAbierto] = useState(false);
  const botonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLAnchorElement>("a")?.focus();

    function alPulsarTecla(evento: KeyboardEvent) {
      if (evento.key !== "Escape") return;
      setAbierto(false);
      botonRef.current?.focus();
    }

    function alPulsarFuera(evento: PointerEvent) {
      const objetivo = evento.target;
      if (!(objetivo instanceof Node)) return;
      if (panelRef.current?.contains(objetivo) || botonRef.current?.contains(objetivo)) return;
      setAbierto(false);
    }

    document.addEventListener("keydown", alPulsarTecla);
    document.addEventListener("pointerdown", alPulsarFuera);
    return () => {
      document.removeEventListener("keydown", alPulsarTecla);
      document.removeEventListener("pointerdown", alPulsarFuera);
    };
  }, [abierto]);

  return (
    <div className="relative md:hidden">
      <button
        ref={botonRef}
        type="button"
        onClick={() => setAbierto((valor) => !valor)}
        aria-expanded={abierto}
        aria-controls="menu-movil"
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        className="grid h-11 w-11 place-items-center rounded-full border border-tinta/15 text-tinta/70 transition hover:border-tinta/35 hover:bg-beige/40 max-[359px]:w-[34px]"
      >
        {abierto ? <IconoX className="h-5 w-5" /> : <IconoMenu className="h-5 w-5" />}
      </button>

      {abierto ? (
        <div
          id="menu-movil"
          ref={panelRef}
          className="fixed right-4 top-16 z-40 max-h-[calc(100vh-5rem)] w-[min(22rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-2xl border border-tinta/10 bg-hueso shadow-[0_24px_60px_-24px_rgba(43,38,34,0.35)] sm:top-20"
        >
          <nav aria-label="Menú móvil">
            <ul className="divide-y divide-tinta/10">
              {enlaces.map((enlace) => (
                <li key={enlace.href}>
                  <Link
                    href={enlace.href}
                    onClick={() => setAbierto(false)}
                    className="flex min-h-11 items-center px-4 py-2.5 text-sm text-tinta/75 transition hover:bg-beige/50 hover:text-tinta"
                  >
                    {enlace.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
