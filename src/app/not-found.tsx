import Link from "next/link";

export default function NoEncontrado() {
  return (
    <div className="contenedor py-20">
      <div className="mx-auto max-w-xl rounded-3xl border border-tinta/10 bg-crema px-6 py-16 text-center">
        <p className="font-serif text-7xl text-terracota">404</p>
        <h1 className="mt-3 font-serif text-4xl">Esta página se deshilachó</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-tinta/60">
          No encontramos lo que buscabas. Vuelve al catálogo o regresa al inicio para seguir explorando.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/productos" className="boton-primario">
            Ver catálogo
          </Link>
          <Link href="/" className="boton-secundario">
            Ir al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
