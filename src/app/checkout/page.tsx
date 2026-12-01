import type { Metadata } from "next";
import Link from "next/link";
import { FormularioCheckout } from "@/components/checkout/formulario-checkout";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Completa tus datos de envío y confirma tu pedido de Yuga."
};

export default function PaginaCheckout() {
  return (
    <div className="contenedor py-8 sm:py-12">
      <nav aria-label="Migas de pan" className="text-xs text-tinta/50">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="transition hover:text-terracota">
              Inicio
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/productos" className="transition hover:text-terracota">
              Catálogo
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-tinta/70">
            Checkout
          </li>
        </ol>
      </nav>

      <header className="mt-7 max-w-2xl">
        <p className="etiqueta">Compra simulada</p>
        <h1 className="mt-2 font-serif text-5xl leading-[1.02] sm:text-6xl">Finalizar compra</h1>
        <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-tinta/65 sm:text-base">
          Cuéntanos a dónde llevamos tu pedido. No pedimos datos de pago: esta es una demostración y no se
          realizará ningún cobro.
        </p>
      </header>

      <div className="mt-10">
        <FormularioCheckout />
      </div>
    </div>
  );
}
