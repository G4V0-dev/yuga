import type { Metadata } from "next";
import { Suspense } from "react";
import { ContenidoConfirmacion } from "./contenido-confirmacion";

export const metadata: Metadata = {
  title: "Pedido confirmado",
  description: "Confirmación de tu pedido simulado en Yuga."
};

function CargandoConfirmacion() {
  return (
    <div className="contenedor py-16">
      <div className="mx-auto max-w-xl rounded-3xl border border-tinta/10 bg-crema px-6 py-14 text-center">
        <p className="etiqueta">Confirmación</p>
        <h1 className="mt-2 font-serif text-4xl">Cargando pedido…</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm text-tinta/60">
          Estamos leyendo los datos de tu pedido.
        </p>
      </div>
    </div>
  );
}

export default function PaginaConfirmacion() {
  return (
    <Suspense fallback={<CargandoConfirmacion />}>
      <ContenidoConfirmacion />
    </Suspense>
  );
}
