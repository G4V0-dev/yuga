import Link from "next/link";
import { BotonCarrito } from "@/components/carrito/boton-carrito";

const enlaces = [
  { href: "/productos", texto: "Catálogo" },
  { href: "/productos?categoria=bufandas", texto: "Bufandas" },
  { href: "/envios", texto: "Envíos" },
  { href: "/devoluciones", texto: "Devoluciones" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-tinta/10 bg-hueso/90 backdrop-blur-md">
      <div className="contenedor flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link href="/" className="flex items-baseline gap-2.5" aria-label="Yuga, ir al inicio">
          <span className="font-serif text-[26px] font-medium leading-none tracking-tight sm:text-3xl">Yuga</span>
          <span className="hidden text-[9px] font-semibold uppercase leading-tight tracking-[0.22em] text-tinta/50 sm:block">
            Lana
            <br />
            & oficio
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 text-sm md:flex">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className="relative py-2 text-tinta/70 transition hover:text-tinta after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-terracota after:transition-transform hover:after:scale-x-100"
            >
              {enlace.texto}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/productos"
            className="rounded-full px-2 py-2 text-sm font-medium text-tinta/70 transition hover:text-tinta md:hidden"
          >
            Productos
          </Link>
          <BotonCarrito />
        </div>
      </div>
    </header>
  );
}
