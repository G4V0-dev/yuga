"use client";

import { useSyncExternalStore } from "react";
import { FAVORITOS_VACIO, esFavorito, obtenerFavoritos, suscribirFavoritos } from "@/lib/favoritos";

export function usarIdsFavoritos(): string[] {
  return useSyncExternalStore(
    suscribirFavoritos,
    () => obtenerFavoritos().ids,
    () => FAVORITOS_VACIO.ids
  );
}

export function usarEsFavorito(id: string): boolean {
  return useSyncExternalStore(
    suscribirFavoritos,
    () => esFavorito(id),
    () => false
  );
}
