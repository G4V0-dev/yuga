import Link from "next/link";
import { CATEGORIAS, ETIQUETAS_CATEGORIA } from "@/data/productos";
import { construirEnlaceWhatsApp, enlaceTelefono, mensajeGeneral, TELEFONO_MOSTRADO } from "@/lib/contacto";
import { IconoWhatsApp } from "@/components/iconos";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-tinta/10 bg-beige/45">
      <div className="contenedor py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-serif text-3xl tracking-tight">
              Yuga
            </Link>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-tinta/65">
              Boutique de lana y oficio. Prendas tejidas en pequeños talleres de Colombia, pensadas para durar
              temporada tras temporada.
            </p>
            <p className="mt-5 text-xs text-tinta/50">Bogotá · Envíos a todo el país</p>
            <Link
              href="/nosotros"
              className="mt-4 inline-flex text-sm font-medium text-terracota underline-offset-2 hover:underline"
            >
              Nosotros · conoce el taller
            </Link>
          </div>

          <nav aria-label="Catálogo">
            <p className="etiqueta">Catálogo</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIAS.map((categoria) => (
                <li key={categoria}>
                  <Link
                    href={`/productos?categoria=${categoria}`}
                    className="text-tinta/65 transition hover:text-terracota"
                  >
                    {ETIQUETAS_CATEGORIA[categoria]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Ayuda">
            <p className="etiqueta">Ayuda</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/envios" className="text-tinta/65 transition hover:text-terracota">
                  Envíos y entregas
                </Link>
              </li>
              <li>
                <Link href="/devoluciones" className="text-tinta/65 transition hover:text-terracota">
                  Cambios y devoluciones
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="text-tinta/65 transition hover:text-terracota">
                  Finalizar compra
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="etiqueta">Contacto</p>
            <ul className="mt-4 space-y-2.5 text-sm text-tinta/65">
              <li>
                <a href="mailto:hola@yuga.co" className="transition hover:text-terracota">
                  hola@yuga.co
                </a>
              </li>
              <li>
                <a
                  href={construirEnlaceWhatsApp(mensajeGeneral)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-terracota"
                >
                  <IconoWhatsApp className="h-4 w-4 text-oliva" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={enlaceTelefono()} className="transition hover:text-terracota">
                  {TELEFONO_MOSTRADO}
                </a>
              </li>
              <li>Lun a vie · 9:00 a 18:00</li>
            </ul>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-oliva/20 bg-crema/60 px-3 py-1.5 text-[11px] font-medium text-oliva">
              <span className="h-1.5 w-1.5 rounded-full bg-oliva" aria-hidden="true" />
              Hecho a mano en Colombia
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-tinta/10 pt-6 text-xs text-tinta/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Yuga. Todos los derechos reservados.</p>
          <p>Precios en pesos colombianos (COP) · Compra simulada para demostración.</p>
        </div>
      </div>
    </footer>
  );
}
