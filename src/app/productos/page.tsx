import type { Metadata } from "next";
import Link from "next/link";
import { Revelar } from "@/components/revelar";
import { TarjetaProducto } from "@/components/tarjeta-producto";
import { OrdenProductos } from "@/components/catalogo/orden-productos";
import { construirUrlCatalogo, type OrdenCatalogo } from "@/lib/catalogo";
import {
  CATEGORIAS,
  DESCRIPCION_CATEGORIA,
  ETIQUETAS_CATEGORIA,
  esCategoria,
  productos,
  type Categoria
} from "@/data/productos";

type Props = {
  searchParams: {
    categoria?: string | string[];
    orden?: string | string[];
  };
};

const ORDENES: OrdenCatalogo[] = ["relevancia", "precio-asc", "precio-desc", "novedades"];

function leerParametro(valor: string | string[] | undefined): string | undefined {
  return typeof valor === "string" ? valor : undefined;
}

function leerCategoria(valor: string | undefined): Categoria | undefined {
  return valor && esCategoria(valor) ? valor : undefined;
}

function leerOrden(valor: string | undefined): OrdenCatalogo {
  return valor && (ORDENES as string[]).includes(valor) ? (valor as OrdenCatalogo) : "relevancia";
}

function ordenarProductos(lista: typeof productos, orden: OrdenCatalogo) {
  if (orden === "precio-asc") {
    return [...lista].sort((a, b) => a.precio - b.precio);
  }
  if (orden === "precio-desc") {
    return [...lista].sort((a, b) => b.precio - a.precio);
  }
  if (orden === "novedades") {
    return [...lista].sort((a, b) => Number(b.novedad) - Number(a.novedad) || b.stock - a.stock);
  }
  return lista;
}

export function generateMetadata({ searchParams }: Props): Metadata {
  const categoria = leerCategoria(leerParametro(searchParams.categoria));
  const titulo = categoria ? ETIQUETAS_CATEGORIA[categoria] : "Catálogo";
  return {
    title: titulo,
    description: categoria
      ? `${ETIQUETAS_CATEGORIA[categoria]} tejidas a mano en Colombia. ${DESCRIPCION_CATEGORIA[categoria]}`
      : "Explora bufandas, sacos, gorros, pantuflas y adornos tejidos a mano en Colombia."
  };
}

export default function PaginaProductos({ searchParams }: Props) {
  const categoria = leerCategoria(leerParametro(searchParams.categoria));
  const orden = leerOrden(leerParametro(searchParams.orden));

  const filtrados = categoria ? productos.filter((producto) => producto.categoria === categoria) : productos;
  const listado = ordenarProductos(filtrados, orden);

  return (
    <div className="contenedor pb-16 pt-8 sm:pt-12">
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
          {categoria ? (
            <>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-tinta/70">
                {ETIQUETAS_CATEGORIA[categoria]}
              </li>
            </>
          ) : null}
        </ol>
      </nav>

      <header className="mt-7 max-w-3xl">
        <p className="etiqueta">Tienda Yuga</p>
        <h1 className="mt-2 font-serif text-5xl leading-[1.02] sm:text-6xl">
          {categoria ? ETIQUETAS_CATEGORIA[categoria] : "El catálogo"}
        </h1>
        <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-tinta/65 sm:text-base">
          {categoria
            ? DESCRIPCION_CATEGORIA[categoria]
            : "Piezas tejidas a mano en talleres de Colombia. Series cortas, lana natural y colores que se quedan."}
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-5 border-y border-tinta/10 py-4 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
          <Link
            href={construirUrlCatalogo(undefined, orden)}
            aria-current={!categoria ? "page" : undefined}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition ${
              !categoria
                ? "border-tinta bg-tinta text-crema"
                : "border-tinta/15 bg-crema text-tinta/65 hover:border-tinta/35 hover:text-tinta"
            }`}
          >
            Todo
            <span className="text-[10px] opacity-60">{productos.length}</span>
          </Link>
          {CATEGORIAS.map((opcion) => {
            const activa = categoria === opcion;
            const cantidad = productos.filter((producto) => producto.categoria === opcion).length;
            return (
              <Link
                key={opcion}
                href={construirUrlCatalogo(opcion, orden)}
                aria-current={activa ? "page" : undefined}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition ${
                  activa
                    ? "border-tinta bg-tinta text-crema"
                    : "border-tinta/15 bg-crema text-tinta/65 hover:border-tinta/35 hover:text-tinta"
                }`}
              >
                {ETIQUETAS_CATEGORIA[opcion]}
                <span className="text-[10px] opacity-60">{cantidad}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-tinta/55" aria-live="polite">
            {listado.length} {listado.length === 1 ? "pieza" : "piezas"}
            {categoria ? ` en ${ETIQUETAS_CATEGORIA[categoria].toLowerCase()}` : " en total"}
          </p>
          <OrdenProductos categoria={categoria} orden={orden} />
        </div>
      </div>

      {listado.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {listado.map((producto, indice) => (
            <Revelar key={producto.id} retraso={(indice % 3) * 0.06}>
              <TarjetaProducto producto={producto} />
            </Revelar>
          ))}
        </div>
      ) : (
        <div className="mt-16 rounded-2xl border border-dashed border-tinta/20 bg-crema/60 px-6 py-14 text-center">
          <h2 className="font-serif text-3xl">No encontramos piezas aquí</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-tinta/60">
            Prueba con otra categoría o vuelve al catálogo completo. Estamos tejiendo novedades cada mes.
          </p>
          <Link href="/productos" className="boton-primario mt-6">
            Ver todo el catálogo
          </Link>
        </div>
      )}

      <p className="mt-14 rounded-2xl bg-beige/40 px-5 py-4 text-center text-xs leading-relaxed text-tinta/60">
        Los tonos pueden variar ligeramente por ser piezas teñidas y tejidas a mano. Cada prenda es única.
      </p>
    </div>
  );
}
