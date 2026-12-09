import type { Metadata } from "next";
import Link from "next/link";
import { BotonWhatsApp } from "@/components/contacto/boton-whatsapp";
import { IconoDevolucion, IconoEscudo, IconoFlecha } from "@/components/iconos";
import { mensajeEnvio } from "@/lib/contacto";

export const metadata: Metadata = {
  title: "Cambios y devoluciones",
  description: "Política de cambios y devoluciones de Yuga: 30 días, envío de vuelta sin costo y reembolsos claros."
};

const pasos = [
  ["01", "Escríbenos", "Envíanos el número de pedido y el motivo a hola@yuga.co dentro de los 30 días siguientes a la entrega."],
  ["02", "Confirmamos", "Te respondemos en un día hábil con la guía de devolución y las instrucciones de empaque."],
  ["03", "Enviamos de vuelta", "Empaca la pieza sin uso y entrégala a la transportadora. El envío de vuelta corre por nuestra cuenta."],
  ["04", "Revisamos y resolvemos", "Verificamos la pieza y procesamos el cambio o el reembolso según tu elección."]
];

const condiciones = [
  "La pieza debe estar sin uso, sin lavar y sin olores.",
  "Conserva las etiquetas, la bolsa de tela y el empaque original cuando sea posible.",
  "Incluye el número de pedido dentro del paquete.",
  "Las variaciones de tono, textura o medidas propias del tejido artesanal no se consideran defectos.",
  "Si recibiste una pieza con un daño de fabricación, escríbenos el mismo día con fotos y la reemplazamos sin costo."
];

const preguntas = [
  {
    pregunta: "¿Puedo cambiar una talla?",
    respuesta:
      "Sí. Solicita el cambio dentro de los 30 días y te enviamos la talla disponible. Si no está en stock, puedes elegir otra pieza o recibir el reembolso completo."
  },
  {
    pregunta: "¿Cuánto tarda el reembolso?",
    respuesta:
      "Una vez recibimos y revisamos la pieza, procesamos el reembolso en 5 a 10 días hábiles. En esta demostración el pago es simulado, así que no se realiza un abono real."
  },
  {
    pregunta: "¿Qué piezas no se pueden devolver?",
    respuesta:
      "Las piezas personalizadas, los adornos usados y las pantuflas que hayan sido usadas sin protección no admiten devolución por razones de higiene. Si tienen un defecto de fabricación, siempre las revisamos."
  },
  {
    pregunta: "¿Puedo devolver un regalo?",
    respuesta:
      "Sí, con el número de pedido o el correo con el que se hizo la compra. El reembolso se hace al medio de pago original o se entrega un bono por el mismo valor."
  }
];

export default function PaginaDevoluciones() {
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
          <li aria-current="page" className="text-tinta/70">
            Devoluciones
          </li>
        </ol>
      </nav>

      <header className="mt-8 max-w-3xl">
        <p className="etiqueta">Compra sin prisa</p>
        <h1 className="mt-2 font-serif text-5xl leading-[1.02] sm:text-6xl">Cambios y devoluciones</h1>
        <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-tinta/65 sm:text-base">
          Queremos que la pieza te acompañe de verdad. Si la talla no es la correcta o el color no era lo que
          esperabas, tienes 30 días para cambiarla o devolverla.
        </p>
      </header>

      <div className="mt-9 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-tinta/10 bg-crema p-5">
          <p className="etiqueta">Plazo</p>
          <p className="mt-2 font-serif text-3xl">30 días</p>
          <p className="mt-1 text-xs text-tinta/55">Desde la entrega del pedido.</p>
        </div>
        <div className="rounded-2xl border border-tinta/10 bg-crema p-5">
          <p className="etiqueta">Envío de vuelta</p>
          <p className="mt-2 font-serif text-3xl">Sin costo</p>
          <p className="mt-1 text-xs text-tinta/55">Cubrimos la guía nacional.</p>
        </div>
        <div className="rounded-2xl border border-tinta/10 bg-crema p-5">
          <p className="etiqueta">Reembolso</p>
          <p className="mt-2 font-serif text-3xl">5 a 10 días</p>
          <p className="mt-1 text-xs text-tinta/55">Hábiles tras la revisión.</p>
        </div>
      </div>

      <section className="mt-14" aria-labelledby="titulo-como">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-beige text-oliva">
            <IconoDevolucion className="h-5 w-5" />
          </span>
          <div>
            <p className="etiqueta">Proceso</p>
            <h2 id="titulo-como" className="font-serif text-3xl">
              Cómo hacer un cambio
            </h2>
          </div>
        </div>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {pasos.map(([numero, titulo, texto]) => (
            <li key={numero} className="flex gap-4 rounded-2xl border border-tinta/10 bg-crema/70 p-5">
              <span className="font-serif text-2xl text-terracota">{numero}</span>
              <div>
                <h3 className="font-serif text-xl">{titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-tinta/60">{texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]" aria-labelledby="titulo-condiciones">
        <div>
          <p className="etiqueta">Condiciones</p>
          <h2 id="titulo-condiciones" className="mt-2 font-serif text-3xl">
            Para que la devolución sea ágil
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-tinta/65">
            {condiciones.map((condicion) => (
              <li key={condicion} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracota" aria-hidden="true" />
                {condicion}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-tinta/10 bg-beige/40 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <IconoEscudo className="h-6 w-6 text-oliva" />
            <h2 className="font-serif text-2xl">Garantía de oficio</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-tinta/65">
            Revisamos cada pieza antes de despachar. Si encuentras una costura abierta, un remate suelto o una
            medida fuera de lo publicado, repáralo con nosotros o recibe una pieza nueva.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-tinta/65">
            Escríbenos a{" "}
            <a href="mailto:hola@yuga.co" className="font-medium text-terracota underline-offset-2 hover:underline">
              hola@yuga.co
            </a>{" "}
            con fotos y el número de pedido. Respondemos en un día hábil.
          </p>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="titulo-preguntas">
        <h2 id="titulo-preguntas" className="font-serif text-3xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-5 divide-y divide-tinta/10 rounded-2xl border border-tinta/10 bg-crema">
          {preguntas.map((item) => (
            <details key={item.pregunta} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium marker:hidden">
                {item.pregunta}
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-tinta/15 text-tinta/50 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-tinta/60">{item.respuesta}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-beige/45 px-5 py-6 sm:flex-row sm:items-center sm:px-7">
        <div>
          <p className="font-serif text-xl">¿Quieres iniciar una devolución?</p>
          <p className="mt-1 text-sm text-tinta/60">
            Escríbenos a{" "}
            <a href="mailto:hola@yuga.co" className="font-medium text-terracota hover:underline">
              hola@yuga.co
            </a>{" "}
            con tu número de pedido.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <BotonWhatsApp mensaje={mensajeEnvio} variante="contorno" texto="Escribir por WhatsApp" />
          <Link href="/productos" className="boton-primario shrink-0">
            Volver al catálogo
            <IconoFlecha className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
