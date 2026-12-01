"use client";

import { useSyncExternalStore } from "react";
import {
  CARRITO_VACIO,
  calcularUnidades,
  obtenerCarrito,
  suscribirCarrito,
  type EstadoCarrito
} from "@/lib/carrito";

export function usarCarritoSeleccion<T>(selector: (estado: EstadoCarrito) => T): T {
  return useSyncExternalStore(
    suscribirCarrito,
    () => selector(obtenerCarrito()),
    () => selector(CARRITO_VACIO)
  );
}

export function usarItemsCarrito() {
  return usarCarritoSeleccion((estado) => estado.items);
}

export function usarCantidadCarrito(): number {
  return usarCarritoSeleccion((estado) => calcularUnidades(estado.items));
}

export function usarUltimoEliminado() {
  return usarCarritoSeleccion((estado) => estado.ultimoEliminado);
}

export function usarLineaCarrito(key: string) {
  return usarCarritoSeleccion((estado) => estado.items.find((item) => item.key === key));
}
