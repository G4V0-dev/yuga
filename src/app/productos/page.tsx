import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogoProductos } from "@/components/catalogo/catalogo-productos";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Explora bufandas, sacos, gorros, pantuflas y adornos tejidos a mano en Colombia."
};

export default function PaginaProductos() {
  return (
    <Suspense
      fallback={
        <div className="contenedor pb-16 pt-8 sm:pt-12">
          <p className="etiqueta">Tienda Yuga</p>
          <h1 className="mt-2 font-serif text-5xl leading-[1.02] sm:text-6xl">El catálogo</h1>
        </div>
      }
    >
      <CatalogoProductos />
    </Suspense>
  );
}
