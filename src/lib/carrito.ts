import type { Categoria, Producto } from "@/data/productos";

export const VERSION_ESQUEMA_CARRITO = 1;
export const CLAVE_ALMACENAMIENTO_CARRITO = "yuga:carrito:v1";
export const UMBRAL_ENVIO_GRATIS = 250000;
export const COSTO_ENVIO_ESTANDAR = 14900;
export const CANTIDAD_MAXIMA = 99;

export type ItemCarrito = {
  key: string;
  productoId: string;
  slug: string;
  nombre: string;
  categoria: Categoria;
  precio: number;
  color: string;
  colorHex: string;
  talla: string;
  cantidad: number;
  stock: number;
  paleta: [string, string];
};

export type ItemEliminado = {
  item: ItemCarrito;
  indice: number;
  momento: number;
};

export type EstadoCarrito = {
  version: number;
  items: ItemCarrito[];
  ultimoEliminado: ItemEliminado | null;
};

export type AccionCarrito =
  | { tipo: "hidratar"; estado: EstadoCarrito }
  | { tipo: "agregar"; item: Omit<ItemCarrito, "key" | "cantidad">; cantidad: number }
  | { tipo: "fijarCantidad"; key: string; cantidad: number }
  | { tipo: "incrementar"; key: string }
  | { tipo: "disminuir"; key: string }
  | { tipo: "eliminar"; key: string; momento: number }
  | { tipo: "deshacer" }
  | { tipo: "descartarDeshacer" }
  | { tipo: "vaciar" };

export const CARRITO_VACIO: EstadoCarrito = {
  version: VERSION_ESQUEMA_CARRITO,
  items: [],
  ultimoEliminado: null
};

export function claveVariante(productoId: string, color: string, talla: string): string {
  return `${productoId}__${color}__${talla}`;
}

export function normalizarCantidad(cantidad: number): number {
  if (!Number.isFinite(cantidad)) return 1;
  return Math.min(CANTIDAD_MAXIMA, Math.max(1, Math.trunc(cantidad)));
}

export function crearItemDesdeProducto(
  producto: Producto,
  color: string,
  talla: string
): Omit<ItemCarrito, "key" | "cantidad"> {
  const variante = producto.colores.find((opcion) => opcion.nombre === color) ?? producto.colores[0];
  return {
    productoId: producto.id,
    slug: producto.slug,
    nombre: producto.nombre,
    categoria: producto.categoria,
    precio: producto.precio,
    color: variante?.nombre ?? "Natural",
    colorHex: variante?.hex ?? "#B5643F",
    talla,
    stock: producto.stock,
    paleta: producto.paleta
  };
}

function agregarItem(
  items: ItemCarrito[],
  item: Omit<ItemCarrito, "key" | "cantidad">,
  cantidad: number
): ItemCarrito[] {
  const key = claveVariante(item.productoId, item.color, item.talla);
  const existente = items.find((linea) => linea.key === key);
  if (existente) {
    return items.map((linea) =>
      linea.key === key
        ? { ...linea, cantidad: normalizarCantidad(linea.cantidad + cantidad) }
        : linea
    );
  }
  return [...items, { ...item, key, cantidad: normalizarCantidad(cantidad) }];
}

export function reductorCarrito(estado: EstadoCarrito, accion: AccionCarrito): EstadoCarrito {
  switch (accion.tipo) {
    case "hidratar":
      return accion.estado;
    case "agregar":
      return {
        ...estado,
        items: agregarItem(estado.items, accion.item, accion.cantidad)
      };
    case "fijarCantidad": {
      if (!Number.isFinite(accion.cantidad)) return estado;
      const cantidad = normalizarCantidad(accion.cantidad);
      return {
        ...estado,
        items: estado.items.map((linea) =>
          linea.key === accion.key ? { ...linea, cantidad } : linea
        )
      };
    }
    case "incrementar":
      return {
        ...estado,
        items: estado.items.map((linea) =>
          linea.key === accion.key
            ? { ...linea, cantidad: normalizarCantidad(linea.cantidad + 1) }
            : linea
        )
      };
    case "disminuir":
      return {
        ...estado,
        items: estado.items.map((linea) =>
          linea.key === accion.key
            ? { ...linea, cantidad: normalizarCantidad(linea.cantidad - 1) }
            : linea
        )
      };
    case "eliminar": {
      const indice = estado.items.findIndex((linea) => linea.key === accion.key);
      if (indice < 0) return estado;
      const item = estado.items[indice];
      if (!item) return estado;
      return {
        ...estado,
        items: estado.items.filter((linea) => linea.key !== accion.key),
        ultimoEliminado: { item, indice, momento: accion.momento }
      };
    }
    case "deshacer": {
      if (!estado.ultimoEliminado) return estado;
      const { item, indice } = estado.ultimoEliminado;
      const existente = estado.items.find((linea) => linea.key === item.key);
      const items = existente
        ? estado.items.map((linea) =>
            linea.key === item.key
              ? { ...linea, cantidad: normalizarCantidad(linea.cantidad + item.cantidad) }
              : linea
          )
        : [
            ...estado.items.slice(0, Math.min(indice, estado.items.length)),
            item,
            ...estado.items.slice(Math.min(indice, estado.items.length))
          ];
      return { ...estado, items, ultimoEliminado: null };
    }
    case "descartarDeshacer":
      return { ...estado, ultimoEliminado: null };
    case "vaciar":
      return { ...estado, items: [], ultimoEliminado: null };
    default:
      return estado;
  }
}

export function calcularSubtotal(items: ItemCarrito[]): number {
  return items.reduce((total, item) => total + item.precio * item.cantidad, 0);
}

export function calcularEnvio(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= UMBRAL_ENVIO_GRATIS ? 0 : COSTO_ENVIO_ESTANDAR;
}

export function calcularTotal(items: ItemCarrito[]): number {
  const subtotal = calcularSubtotal(items);
  return subtotal + calcularEnvio(subtotal);
}

export function calcularFaltanteEnvioGratis(subtotal: number): number {
  return Math.max(0, UMBRAL_ENVIO_GRATIS - subtotal);
}

export function calcularUnidades(items: ItemCarrito[]): number {
  return items.reduce((total, item) => total + item.cantidad, 0);
}

export function itemExcedeStock(item: ItemCarrito): boolean {
  return item.cantidad > item.stock;
}

export function hayExcesoDeStock(items: ItemCarrito[]): boolean {
  return items.some(itemExcedeStock);
}

export function serializarCarrito(estado: EstadoCarrito): string {
  return JSON.stringify({
    version: VERSION_ESQUEMA_CARRITO,
    items: estado.items
  });
}

function esCadena(valor: unknown): valor is string {
  return typeof valor === "string" && valor.length > 0;
}

function esNumero(valor: unknown): valor is number {
  return typeof valor === "number" && Number.isFinite(valor);
}

function sanearItem(valor: unknown): ItemCarrito | null {
  if (!valor || typeof valor !== "object") return null;
  const bruto = valor as Record<string, unknown>;
  if (!esCadena(bruto.productoId) || !esCadena(bruto.nombre) || !esCadena(bruto.color)) return null;
  if (!esCadena(bruto.talla) || !esNumero(bruto.precio) || !esNumero(bruto.cantidad)) return null;
  if (bruto.precio < 0 || bruto.cantidad < 1) return null;
  const stock = esNumero(bruto.stock) ? Math.max(0, Math.trunc(bruto.stock)) : 0;
  const paleta = Array.isArray(bruto.paleta) && bruto.paleta.length === 2 ? bruto.paleta : null;
  const desde = paleta && typeof paleta[0] === "string" ? paleta[0] : "#CDBCA3";
  const hasta = paleta && typeof paleta[1] === "string" ? paleta[1] : "#8C6A4F";
  const categoria = esCadena(bruto.categoria) ? bruto.categoria : "adornos";
  const slug = esCadena(bruto.slug) ? bruto.slug : "";
  const color = bruto.color;
  const talla = bruto.talla;
  const productoId = bruto.productoId;
  return {
    key:
      esCadena(bruto.key) && bruto.key.length > 0
        ? bruto.key
        : claveVariante(productoId, color, talla),
    productoId,
    slug,
    nombre: bruto.nombre,
    categoria: categoria as Categoria,
    precio: Math.max(0, Math.round(bruto.precio)),
    color,
    colorHex: esCadena(bruto.colorHex) ? bruto.colorHex : "#B5643F",
    talla,
    cantidad: normalizarCantidad(bruto.cantidad),
    stock,
    paleta: [desde, hasta]
  };
}

export function parsearCarrito(crudo: string | null): EstadoCarrito {
  if (!crudo) return CARRITO_VACIO;
  try {
    const datos: unknown = JSON.parse(crudo);
    if (Array.isArray(datos)) {
      const items = datos.map(sanearItem).filter((item): item is ItemCarrito => item !== null);
      return { version: VERSION_ESQUEMA_CARRITO, items, ultimoEliminado: null };
    }
    if (!datos || typeof datos !== "object") return CARRITO_VACIO;
    const bruto = datos as { version?: unknown; items?: unknown };
    if (!Array.isArray(bruto.items)) return CARRITO_VACIO;
    const items = bruto.items
      .map(sanearItem)
      .filter((item): item is ItemCarrito => item !== null);
    return { version: VERSION_ESQUEMA_CARRITO, items, ultimoEliminado: null };
  } catch {
    return CARRITO_VACIO;
  }
}

let estadoActual: EstadoCarrito = CARRITO_VACIO;
const oyentes = new Set<() => void>();

export function obtenerCarrito(): EstadoCarrito {
  return estadoActual;
}

export function suscribirCarrito(oyente: () => void): () => void {
  oyentes.add(oyente);
  return () => {
    oyentes.delete(oyente);
  };
}

function notificar(): void {
  oyentes.forEach((oyente) => oyente());
}

function persistir(estado: EstadoCarrito): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CLAVE_ALMACENAMIENTO_CARRITO, serializarCarrito(estado));
  } catch {
    return;
  }
}

export function despacharCarrito(accion: AccionCarrito): void {
  const siguiente = reductorCarrito(estadoActual, accion);
  if (siguiente === estadoActual) return;
  estadoActual = siguiente;
  persistir(estadoActual);
  notificar();
}

export function iniciarCarrito(): () => void {
  if (typeof window === "undefined") return () => undefined;

  const alCambiarOtraPestana = (evento: StorageEvent): void => {
    if (evento.key !== CLAVE_ALMACENAMIENTO_CARRITO) return;
    estadoActual = parsearCarrito(evento.newValue);
    notificar();
  };

  estadoActual = parsearCarrito(window.localStorage.getItem(CLAVE_ALMACENAMIENTO_CARRITO));
  notificar();
  window.addEventListener("storage", alCambiarOtraPestana);
  return () => {
    window.removeEventListener("storage", alCambiarOtraPestana);
  };
}
