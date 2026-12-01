"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { iniciarCarrito } from "@/lib/carrito";
import { CarritoDrawer } from "@/components/carrito/carrito-drawer";

type ContextoCarritoUI = {
  abierto: boolean;
  abrir: () => void;
  cerrar: () => void;
  anunciar: (texto: string) => void;
};

const ContextoCarrito = createContext<ContextoCarritoUI | null>(null);

export function useCarritoUI(): ContextoCarritoUI {
  const contexto = useContext(ContextoCarrito);
  if (!contexto) {
    throw new Error("useCarritoUI debe usarse dentro de CarritoProvider");
  }
  return contexto;
}

type Props = {
  children: ReactNode;
};

export function CarritoProvider({ children }: Props) {
  const [abierto, setAbierto] = useState(false);
  const [anuncio, setAnuncio] = useState({ id: 0, texto: "" });

  useEffect(() => iniciarCarrito(), []);

  const valor = useMemo<ContextoCarritoUI>(
    () => ({
      abierto,
      abrir: () => setAbierto(true),
      cerrar: () => setAbierto(false),
      anunciar: (texto: string) => setAnuncio((previo) => ({ id: previo.id + 1, texto }))
    }),
    [abierto]
  );

  return (
    <ContextoCarrito.Provider value={valor}>
      {children}
      <CarritoDrawer />
      <p aria-live="polite" role="status" className="sr-only">
        <span key={anuncio.id}>{anuncio.texto}</span>
      </p>
    </ContextoCarrito.Provider>
  );
}
