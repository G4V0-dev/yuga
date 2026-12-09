import Link from "next/link";
import { BotonCarrito } from "@/components/carrito/boton-carrito";
import { BotonFavoritosHeader } from "@/components/favoritos/boton-favoritos-header";
import { BuscadorHeader } from "@/components/buscador/buscador-header";
import { IconoBusqueda } from "@/components/iconos";

const enlaces = [
  { href: "/productos", texto: "Catálogo" },
  { href: "/productos?categoria=bufandas", texto: "Bufandas" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/envios", texto: "Envíos" },
  { href: "/devoluciones", texto: "Devoluciones" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-tinta/10 bg-hueso/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-contenido items-center justify-between gap-2 px-2.5 sm:h-20 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-baseline gap-2.5" aria-label="Yuga, ir al inicio">
          <span className="font-serif text-[26px] font-medium leading-none tracking-tight sm:text-3xl">Yuga</span>
          <span className="hidden text-[9px] font-semibold uppercase leading-tight tracking-[0.22em] text-tinta/50 lg:block">
            Lana
            <br />
            & oficio
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-3 text-xs md:flex lg:gap-7 lg:text-sm">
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

        <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3">
          <BuscadorHeader />
          <Link
            href="/productos#buscador"
            className="grid h-10 w-10 place-items-center rounded-full border border-tinta/15 text-tinta/70 transition hover:border-tinta/35 hover:bg-beige/40 sm:h-11 sm:w-11 md:hidden"
            aria-label="Buscar en el catálogo"
          >
            <IconoBusqueda className="h-5 w-5" />
          </Link>
          <Link
            href="/nosotros"
            className="rounded-full px-1.5 py-2 text-[11px] font-medium text-tinta/70 transition hover:text-tinta sm:text-xs md:hidden"
          >
            Nosotros
          </Link>
          <BotonFavoritosHeader />
          <BotonCarrito />
        </div>
      </div>
    </header>
  );
}
