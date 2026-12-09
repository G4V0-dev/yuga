import type { Metadata } from "next";
import Link from "next/link";
import { BotonWhatsApp } from "@/components/contacto/boton-whatsapp";
import { IconoEscudo, IconoFlecha, IconoTabla } from "@/components/iconos";
import { mensajeEnvio } from "@/lib/contacto";

export const metadata: Metadata = {
  title: "Envíos y entregas",
  description: "Tiempos, costos y cobertura de los envíos de Yuga en Colombia."
};

const datos = [
  { titulo: "Envío gratis", detalle: "En compras desde $250.000 COP.", nota: "Antes de ese monto, el envío cuesta $14.900." },
  { titulo: "Preparación", detalle: "1 a 2 días hábiles.", nota: "Cada pieza se revisa y se empaca a mano." },
  { titulo: "Entrega", detalle: "3 a 5 días hábiles.", nota: "En ciudades principales y zonas urbanas." },
  { titulo: "Cobertura", detalle: "Todo Colombia.", nota: "Incluye ciudades capitales y municipios." }
];

const zonas = [
  { zona: "Bogotá y Cundinamarca", tiempo: "1 a 3 días hábiles", costo: "Gratis desde $250.000" },
  { zona: "Medellín, Cali, Barranquilla, Bucaramanga", tiempo: "2 a 4 días hábiles", costo: "Gratis desde $250.000" },
  { zona: "Resto del país", tiempo: "3 a 6 días hábiles", costo: "Gratis desde $250.000" },
  { zona: "Zonas especiales y rurales", tiempo: "5 a 8 días hábiles", costo: "Se confirma al despachar" }
];

const preguntas = [
  {
    pregunta: "¿Puedo cambiar la dirección después de comprar?",
    respuesta:
      "Sí, si el pedido aún no ha sido despachado. Escríbenos a hola@yuga.co con el número de pedido y la dirección correcta. Si ya salió, te ayudamos a gestionar el cambio con la transportadora."
  },
  {
    pregunta: "¿Cómo hago seguimiento a mi pedido?",
    respuesta:
      "Cuando el pedido sale del taller recibes un correo con la transportadora y el número de guía. En esta demostración la confirmación es simulada y no se genera una guía real."
  },
  {
    pregunta: "¿Qué pasa si no hay nadie en la dirección?",
    respuesta:
      "La transportadora intenta la entrega hasta dos veces. Si no es posible, el paquete vuelve a nuestra bodega y te contactamos para coordinar un nuevo envío."
  },
  {
    pregunta: "¿Los envíos tienen seguro?",
    respuesta:
      "Todos los despachos van asegurados por el valor declarado. Si el paquete llega abierto o con signos de daño, recíbelo con novedad y escríbenos el mismo día con fotos."
  }
];

export default function PaginaEnvios() {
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
            Envíos
          </li>
        </ol>
      </nav>

      <header className="mt-8 max-w-3xl">
        <p className="etiqueta">Logística con cuidado</p>
        <h1 className="mt-2 font-serif text-5xl leading-[1.02] sm:text-6xl">Envíos y entregas</h1>
        <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-tinta/65 sm:text-base">
          Empacamos cada pieza como si fuera para alguien de la casa: papel seda, protección y una nota escrita a
          mano. Estos son los tiempos y costos para Colombia.
        </p>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {datos.map((dato) => (
          <div key={dato.titulo} className="rounded-2xl border border-tinta/10 bg-crema p-5">
            <p className="etiqueta">{dato.titulo}</p>
            <p className="mt-2 font-serif text-2xl leading-tight">{dato.detalle}</p>
            <p className="mt-2 text-xs leading-relaxed text-tinta/55">{dato.nota}</p>
          </div>
        ))}
      </div>

      <section className="mt-14" aria-labelledby="titulo-tiempos">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-beige text-oliva">
            <IconoTabla className="h-5 w-5" />
          </span>
          <div>
            <p className="etiqueta">Referencia</p>
            <h2 id="titulo-tiempos" className="font-serif text-3xl">
              Tiempos estimados
            </h2>
          </div>
        </div>
        <div className="mt-5 overflow-hidden rounded-2xl border border-tinta/10">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Tiempos y costos de envío por zona</caption>
            <thead className="bg-beige/50 text-xs uppercase tracking-wider text-tinta/55">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Zona
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Tiempo estimado
                </th>
                <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">
                  Costo
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tinta/10 bg-crema">
              {zonas.map((fila) => (
                <tr key={fila.zona}>
                  <th scope="row" className="px-4 py-3 font-medium">
                    {fila.zona}
                  </th>
                  <td className="px-4 py-3 text-tinta/65">{fila.tiempo}</td>
                  <td className="hidden px-4 py-3 text-tinta/65 sm:table-cell">{fila.costo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-tinta/45">
          Los tiempos cuentan desde el despacho, no desde la compra. En temporadas altas pueden extenderse uno o dos
          días hábiles.
        </p>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]" aria-labelledby="titulo-proceso">
        <div>
          <p className="etiqueta">Paso a paso</p>
          <h2 id="titulo-proceso" className="mt-2 font-serif text-3xl">
            Del taller a tu puerta
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-tinta/60">
            Trabajamos con transportadoras nacionales y despachos consolidados para reducir viajes. Si tu pedido
            incluye varias piezas, llega en un solo paquete.
          </p>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2">
          {[
            ["01", "Confirmación", "Recibes el número de pedido y el resumen de tu compra."],
            ["02", "Alistamiento", "Revisamos costuras, remates y medidas de cada pieza."],
            ["03", "Despacho", "Empacamos y entregamos a la transportadora."],
            ["04", "Entrega", "Te contactan para coordinar la entrega en tu dirección."]
          ].map(([numero, titulo, texto]) => (
            <li key={numero} className="rounded-2xl border border-tinta/10 bg-crema/70 p-4">
              <span className="text-xs font-bold text-terracota">{numero}</span>
              <p className="mt-1 font-serif text-lg">{titulo}</p>
              <p className="mt-1 text-xs leading-relaxed text-tinta/55">{texto}</p>
            </li>
          ))}
        </ol>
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
        <div className="flex items-start gap-3">
          <IconoEscudo className="mt-0.5 h-6 w-6 shrink-0 text-oliva" />
          <div>
            <p className="font-serif text-xl">¿Dudas con tu entrega?</p>
            <p className="mt-1 text-sm text-tinta/60">Escríbenos a hola@yuga.co y te respondemos el mismo día hábil.</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <BotonWhatsApp mensaje={mensajeEnvio} variante="contorno" texto="Preguntar por WhatsApp" />
          <Link href="/productos" className="boton-primario shrink-0">
            Ver catálogo
            <IconoFlecha className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
