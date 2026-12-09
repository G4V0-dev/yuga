"use client";

import { useEffect, useState, type FormEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { IconoBusqueda, IconoX } from "@/components/iconos";

type Props = {
  cantidad: number;
};

export function BuscadorCatalogo({ cantidad }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const qUrl = searchParams.get("q") ?? "";
  const [texto, setTexto] = useState(qUrl);

  useEffect(() => {
    setTexto(qUrl);
  }, [qUrl]);

  useEffect(() => {
    if (window.location.hash !== "#buscador") return;
    const campo = document.getElementById("buscador");
    if (!campo) return;
    campo.scrollIntoView({ block: "center" });
    campo.focus({ preventScroll: true });
  }, []);

  function escribir(valor: string) {
    setTexto(valor);
    const siguiente = new URLSearchParams(searchParams.toString());
    if (valor.trim()) {
      siguiente.set("q", valor);
    } else {
      siguiente.delete("q");
    }
    const consulta = siguiente.toString();
    router.replace(consulta ? `${pathname}?${consulta}` : pathname, { scroll: false });
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
  }

  return (
    <form role="search" onSubmit={enviar} className="flex flex-wrap items-center gap-3">
      <div className="flex min-h-11 flex-1 items-center gap-2.5 rounded-full border border-tinta/15 bg-crema px-4 transition focus-within:border-terracota sm:max-w-md">
        <IconoBusqueda className="h-4 w-4 shrink-0 text-tinta/45" />
        <label htmlFor="buscador" className="sr-only">
          Buscar piezas del catálogo
        </label>
        <input
          id="buscador"
          type="search"
          role="searchbox"
          value={texto}
          onChange={(evento) => escribir(evento.target.value)}
          placeholder="Buscar por nombre, material o medida"
          autoComplete="off"
          className="w-full scroll-mt-28 bg-transparent py-2.5 text-sm outline-none placeholder:text-tinta/40"
        />
        {texto ? (
          <button
            type="button"
            onClick={() => escribir("")}
            aria-label="Limpiar búsqueda"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-tinta/50 transition hover:bg-beige/60 hover:text-tinta"
          >
            <IconoX className="h-4 w-4" />
          </button>
        ) : null}
      </div>
      <p className="text-xs text-tinta/55" aria-live="polite">
        {cantidad} {cantidad === 1 ? "pieza" : "piezas"}
      </p>
    </form>
  );
}
