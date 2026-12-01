"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { useCarritoUI } from "@/components/carrito/carrito-provider";
import { usarItemsCarrito } from "@/components/carrito/use-carrito";
import { IconoFlecha } from "@/components/iconos";
import {
  calcularEnvio,
  calcularSubtotal,
  calcularTotal,
  calcularUnidades,
  despacharCarrito,
  hayExcesoDeStock
} from "@/lib/carrito";
import { formatearCOP } from "@/lib/format";
import {
  DATOS_CHECKOUT_INICIALES,
  DEPARTAMENTOS,
  generarNumeroPedido,
  normalizarTelefono,
  tieneErrores,
  validarCheckout,
  type DatosCheckout,
  type ErroresCheckout
} from "@/lib/validacion";

type CampoProps = {
  id: string;
  etiqueta: string;
  valor: string;
  alCambiar: (valor: string) => void;
  error?: string;
  tipo?: string;
  modoEntrada?: "text" | "tel" | "email" | "numeric";
  autocompletar?: string;
  marcador?: string;
  maximo?: number;
  className?: string;
};

function Campo({
  id,
  etiqueta,
  valor,
  alCambiar,
  error,
  tipo = "text",
  modoEntrada,
  autocompletar,
  marcador,
  maximo,
  className = ""
}: CampoProps) {
  const idError = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-xs font-semibold text-tinta/70">
        {etiqueta}
      </label>
      <input
        id={id}
        name={id}
        type={tipo}
        inputMode={modoEntrada}
        autoComplete={autocompletar}
        placeholder={marcador}
        maxLength={maximo}
        value={valor}
        onChange={(evento) => alCambiar(evento.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? idError : undefined}
        className={`campo mt-1.5 ${error ? "border-terracota ring-2 ring-terracota/15" : ""}`}
      />
      {error ? (
        <p id={idError} role="alert" className="mt-1.5 text-xs font-medium text-[#9a4526]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function FormularioCheckout() {
  const items = usarItemsCarrito();
  const { abrir } = useCarritoUI();
  const router = useRouter();
  const [datos, setDatos] = useState<DatosCheckout>(DATOS_CHECKOUT_INICIALES);
  const [errores, setErrores] = useState<ErroresCheckout>({});
  const [enviando, setEnviando] = useState(false);

  const subtotal = useMemo(() => calcularSubtotal(items), [items]);
  const envio = useMemo(() => calcularEnvio(subtotal), [subtotal]);
  const total = useMemo(() => calcularTotal(items), [items]);
  const unidades = useMemo(() => calcularUnidades(items), [items]);
  const exceso = hayExcesoDeStock(items);

  function actualizar(campo: keyof DatosCheckout, valor: string | boolean) {
    setDatos((previos) => ({ ...previos, [campo]: valor }));
    setErrores((previos) => {
      if (!previos[campo]) return previos;
      const siguiente = { ...previos };
      delete siguiente[campo];
      return siguiente;
    });
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (enviando) return;
    const encontrados = validarCheckout(datos);
    setErrores(encontrados);
    if (tieneErrores(encontrados)) {
      const primero = Object.keys(encontrados)[0];
      if (primero) document.getElementById(primero)?.focus();
      return;
    }
    if (items.length === 0 || exceso) return;

    setEnviando(true);
    const numero = generarNumeroPedido();
    const parametros = new URLSearchParams({
      pedido: numero,
      subtotal: String(subtotal),
      envio: String(envio),
      total: String(total),
      unidades: String(unidades),
      nombre: datos.nombre.trim(),
      email: datos.email.trim(),
      telefono: normalizarTelefono(datos.telefono),
      direccion: datos.direccion.trim(),
      ciudad: datos.ciudad.trim(),
      departamento: datos.departamento
    });
    despacharCarrito({ tipo: "vaciar" });
    router.push(`/checkout/confirmacion?${parametros.toString()}`);
  }

  if (items.length === 0 && !enviando) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-tinta/10 bg-crema px-6 py-14 text-center">
        <p className="etiqueta">Checkout</p>
        <h2 className="mt-2 font-serif text-4xl">Tu carrito está vacío</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm text-tinta/60">
          Añade una pieza al carrito para continuar con el envío y la confirmación del pedido.
        </p>
        <Link href="/productos" className="boton-primario mt-6">
          Explorar el catálogo
          <IconoFlecha className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const totalErrores = Object.keys(errores).length;

  return (
    <form onSubmit={enviar} noValidate className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
      <div>
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-tinta text-xs font-bold text-crema">1</span>
          <h2 className="font-serif text-2xl">Datos de envío</h2>
        </div>

        {totalErrores > 0 ? (
          <div role="alert" className="mt-4 rounded-xl border border-terracota/30 bg-terracota/10 px-4 py-3 text-sm text-[#8f4528]">
            Revisa los campos marcados. Faltan {totalErrores} {totalErrores === 1 ? "dato" : "datos"} para
            continuar.
          </div>
        ) : null}

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Campo
            id="nombre"
            etiqueta="Nombre"
            valor={datos.nombre}
            alCambiar={(valor) => actualizar("nombre", valor)}
            error={errores.nombre}
            autocompletar="given-name"
            marcador="Mariana"
          />
          <Campo
            id="apellidos"
            etiqueta="Apellidos"
            valor={datos.apellidos}
            alCambiar={(valor) => actualizar("apellidos", valor)}
            error={errores.apellidos}
            autocompletar="family-name"
            marcador="Restrepo"
          />
          <Campo
            id="email"
            etiqueta="Correo electrónico"
            valor={datos.email}
            alCambiar={(valor) => actualizar("email", valor)}
            error={errores.email}
            tipo="email"
            modoEntrada="email"
            autocompletar="email"
            marcador="mariana@correo.com"
            className="sm:col-span-2"
          />
          <Campo
            id="telefono"
            etiqueta="Celular"
            valor={datos.telefono}
            alCambiar={(valor) => actualizar("telefono", valor)}
            error={errores.telefono}
            tipo="tel"
            modoEntrada="tel"
            autocompletar="tel"
            marcador="310 000 0000"
            maximo={16}
            className="sm:col-span-2 sm:max-w-[calc(50%-0.5rem)]"
          />
          <Campo
            id="direccion"
            etiqueta="Dirección"
            valor={datos.direccion}
            alCambiar={(valor) => actualizar("direccion", valor)}
            error={errores.direccion}
            autocompletar="street-address"
            marcador="Calle 45 # 12-34, apto 502"
            className="sm:col-span-2"
          />
          <Campo
            id="ciudad"
            etiqueta="Ciudad o municipio"
            valor={datos.ciudad}
            alCambiar={(valor) => actualizar("ciudad", valor)}
            error={errores.ciudad}
            autocompletar="address-level2"
            marcador="Bogotá"
          />
          <div>
            <label htmlFor="departamento" className="text-xs font-semibold text-tinta/70">
              Departamento
            </label>
            <select
              id="departamento"
              name="departamento"
              autoComplete="address-level1"
              value={datos.departamento}
              onChange={(evento) => actualizar("departamento", evento.target.value)}
              aria-invalid={errores.departamento ? true : undefined}
              aria-describedby={errores.departamento ? "departamento-error" : undefined}
              className={`campo mt-1.5 ${errores.departamento ? "border-terracota ring-2 ring-terracota/15" : ""}`}
            >
              <option value="">Selecciona…</option>
              {DEPARTAMENTOS.map((departamento) => (
                <option key={departamento} value={departamento}>
                  {departamento}
                </option>
              ))}
            </select>
            {errores.departamento ? (
              <p id="departamento-error" role="alert" className="mt-1.5 text-xs font-medium text-[#9a4526]">
                {errores.departamento}
              </p>
            ) : null}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="indicaciones" className="text-xs font-semibold text-tinta/70">
              Indicaciones de entrega <span className="font-normal text-tinta/40">(opcional)</span>
            </label>
            <textarea
              id="indicaciones"
              name="indicaciones"
              rows={3}
              maxLength={240}
              value={datos.indicaciones}
              onChange={(evento) => actualizar("indicaciones", evento.target.value)}
              aria-invalid={errores.indicaciones ? true : undefined}
              aria-describedby={errores.indicaciones ? "indicaciones-error" : "indicaciones-ayuda"}
              className={`campo mt-1.5 resize-y ${errores.indicaciones ? "border-terracota ring-2 ring-terracota/15" : ""}`}
              placeholder="Torre, apartamento, indicaciones para llegar…"
            />
            <div className="mt-1 flex justify-between gap-3">
              {errores.indicaciones ? (
                <p id="indicaciones-error" role="alert" className="text-xs font-medium text-[#9a4526]">
                  {errores.indicaciones}
                </p>
              ) : (
                <p id="indicaciones-ayuda" className="text-xs text-tinta/45">
                  Ayúdanos a llegar sin contratiempos.
                </p>
              )}
              <p className="text-[11px] tabular-nums text-tinta/40">{datos.indicaciones.length}/240</p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-tinta/10 bg-crema/70 p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-tinta text-xs font-bold text-crema">2</span>
            <h2 className="font-serif text-2xl">Pago</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-tinta/65">
            Este checkout es una demostración: no se procesan pagos reales ni se piden datos de tarjeta. Al
            confirmar, generaremos un número de pedido localmente.
          </p>
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-oliva/20 bg-oliva/5 px-4 py-3">
            <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-oliva text-[10px] font-bold text-crema">
              ✓
            </span>
            <p className="text-sm text-tinta/70">Pago simulado · sin cobro</p>
          </div>
        </div>

        <div className="mt-6">
          <label className="flex items-start gap-3 text-sm text-tinta/70">
            <input
              type="checkbox"
              id="aceptaTerminos"
              checked={datos.aceptaTerminos}
              onChange={(evento) => actualizar("aceptaTerminos", evento.target.checked)}
              aria-invalid={errores.aceptaTerminos ? true : undefined}
              aria-describedby={errores.aceptaTerminos ? "aceptaTerminos-error" : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 accent-terracota"
            />
            <span>
              Acepto las condiciones de compra y la política de{" "}
              <Link href="/devoluciones" className="font-medium text-terracota underline-offset-2 hover:underline">
                devoluciones
              </Link>
              .
            </span>
          </label>
          {errores.aceptaTerminos ? (
            <p id="aceptaTerminos-error" role="alert" className="mt-1.5 text-xs font-medium text-[#9a4526]">
              {errores.aceptaTerminos}
            </p>
          ) : null}
        </div>
      </div>

      <aside className="rounded-3xl border border-tinta/10 bg-crema p-5 sm:p-6 lg:sticky lg:top-28" aria-labelledby="resumen-pedido">
        <div className="flex items-center justify-between gap-3">
          <h2 id="resumen-pedido" className="font-serif text-2xl">
            Tu pedido
          </h2>
          <button
            type="button"
            onClick={abrir}
            className="text-xs font-semibold text-terracota underline-offset-2 hover:underline"
          >
            Editar carrito
          </button>
        </div>

        <ul className="mt-5 max-h-72 space-y-3 overflow-y-auto pr-1">
          {items.map((item) => (
            <li key={item.key} className="flex items-start justify-between gap-3 text-sm">
              <div className="min-w-0">
                <p className="truncate font-medium">{item.nombre}</p>
                <p className="mt-0.5 text-xs text-tinta/50">
                  {item.color} · {item.talla} · {item.cantidad} {item.cantidad === 1 ? "unidad" : "unidades"}
                </p>
              </div>
              <p className="shrink-0 tabular-nums">{formatearCOP(item.precio * item.cantidad)}</p>
            </li>
          ))}
        </ul>

        <dl className="mt-5 space-y-2 border-t border-tinta/10 pt-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-tinta/60">Subtotal</dt>
            <dd className="tabular-nums">{formatearCOP(subtotal)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-tinta/60">Envío</dt>
            <dd className="tabular-nums">{envio === 0 ? "Gratis" : formatearCOP(envio)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-tinta/10 pt-2 text-base font-semibold">
            <dt>Total</dt>
            <dd className="tabular-nums">{formatearCOP(total)}</dd>
          </div>
        </dl>

        <p className="mt-2 text-xs text-tinta/45">
          {unidades} {unidades === 1 ? "unidad" : "unidades"} · Precios en COP
        </p>

        {exceso ? (
          <p role="alert" className="mt-4 rounded-xl bg-terracota/10 px-3 py-2 text-xs font-medium text-[#8f4528]">
            Hay cantidades por encima del stock. Ajusta el carrito antes de confirmar.
          </p>
        ) : null}

        <button
          type="submit"
          disabled={enviando || exceso}
          className="boton-primario mt-5 w-full"
        >
          {enviando ? "Generando pedido…" : "Confirmar pedido"}
          {!enviando ? <IconoFlecha className="h-4 w-4" /> : null}
        </button>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-tinta/45">
          Compra simulada. No se realizará ningún cobro.
        </p>
      </aside>
    </form>
  );
}
