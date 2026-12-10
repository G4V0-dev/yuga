"use client";

import { useEffect, type ReactNode } from "react";
import { iniciarFavoritos } from "@/lib/favoritos";

type Props = {
  children: ReactNode;
};

export function FavoritosProvider({ children }: Props) {
  useEffect(() => iniciarFavoritos(), []);
  return <>{children}</>;
}
