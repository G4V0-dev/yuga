"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { IconoBusqueda } from "@/components/iconos";

export function BuscadorHeader() {
  const router = useRouter();
  const [texto, setTexto] = useState("");

  useEffect(() => {
    const consulta = texto.trim();
    if (!consulta) return;
    const temporizador = window.setTimeout(() => {
      router.push(`/productos?q=${encodeURIComponent(consulta)}`, { scroll: false });
    }, 350);
    return () => window.clearTimeout(temporizador);
  }, [texto, router]);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const consulta = texto.trim();
    if (!consulta) return;
    router.push(`/productos?q=${encodeURIComponent(consulta)}`, { scroll: false });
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
