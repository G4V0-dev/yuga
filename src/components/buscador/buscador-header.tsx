"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { IconoBusqueda } from "@/components/iconos";

export function BuscadorHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [texto, setTexto] = useState("");
  const ultimoTexto = useRef("");
  const temporizador = useRef<number | null>(null);

  function limpiarConsulta() {
    const parametros = new URLSearchParams(window.location.search);
    if (!parametros.has("q")) return;
    parametros.delete("q");
    const consulta = parametros.toString();
    router.replace(consulta ? `${pathname}?${consulta}` : pathname, { scroll: false });
  }

  useEffect(() => {
    if (temporizador.current !== null) {
      window.clearTimeout(temporizador.current);
      temporizador.current = null;
    }
    if (ultimoTexto.current === texto) return;
    ultimoTexto.current = texto;

    const consulta = texto.trim();
    if (consulta.length < 2) {
      limpiarConsulta();
      return;
    }

    temporizador.current = window.setTimeout(() => {
      temporizador.current = null;
      router.replace(`/productos?q=${encodeURIComponent(consulta)}`, { scroll: false });
    }, 350);

    return () => {
      if (temporizador.current !== null) {
        window.clearTimeout(temporizador.current);
        temporizador.current = null;
      }
    };
  }, [texto, router, pathname]);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (temporizador.current !== null) {
      window.clearTimeout(temporizador.current);
      temporizador.current = null;
    }

    const consulta = texto.trim();
    if (consulta.length < 2) {
      limpiarConsulta();
      return;
    }
    router.replace(`/productos?q=${encodeURIComponent(consulta)}`, { scroll: false });
  }

  return (
    <form
      role="search"
      onSubmit={enviar}
      className="hidden min-h-10 items-center gap-1.5 rounded-full border border-tinta/15 bg-crema px-2.5 transition focus-within:border-terracota md:flex lg:gap-2 lg:px-3"
    >
      <IconoBusqueda className="h-4 w-4 shrink-0 text-tinta/45" />
      <label htmlFor="busqueda-header" className="sr-only">
        Buscar en el catálogo
      </label>
      <input
        id="busqueda-header"
        type="search"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        placeholder="Buscar"
        className="w-16 bg-transparent py-2 text-sm outline-none placeholder:text-tinta/40 lg:w-40"
      />
    </form>
  );
}
