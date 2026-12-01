import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CARRITO_VACIO,
  COSTO_ENVIO_ESTANDAR,
  UMBRAL_ENVIO_GRATIS,
  calcularEnvio,
  calcularFaltanteEnvioGratis,
  calcularSubtotal,
  calcularTotal,
  calcularUnidades,
  crearItemDesdeProducto,
  despacharCarrito,
  hayExcesoDeStock,
  itemExcedeStock,
  parsearCarrito,
  reductorCarrito,
  serializarCarrito,
  suscribirCarrito,
  type EstadoCarrito,
  type ItemCarrito
} from "@/lib/carrito";
import { buscarProducto } from "@/data/productos";

const itemBase: Omit<ItemCarrito, "key" | "cantidad"> = {
  productoId: "p-001",
  slug: "bufanda-altura",
  nombre: "Bufanda Altura",
  categoria: "bufandas",
  precio: 189000,
  color: "Arena",
  colorHex: "#D9C8AE",
  talla: "Única",
  stock: 8,
  paleta: ["#C9B79B", "#8C6A4F"]
};

function agregar(
  estado: EstadoCarrito,
  cambios: Partial<Omit<ItemCarrito, "key" | "cantidad">> = {},
  cantidad = 1
): EstadoCarrito {
  return reductorCarrito(estado, {
    tipo: "agregar",
    item: { ...itemBase, ...cambios },
    cantidad
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("reductor del carrito", () => {
  it("agrega una variante nueva con su clave y cantidad", () => {
    const estado = agregar(CARRITO_VACIO, {}, 2);
    expect(estado.items).toHaveLength(1);
    expect(estado.items[0]).toMatchObject({
      productoId: "p-001",
      color: "Arena",
      talla: "Única",
      cantidad: 2
    });
    expect(estado.items[0]?.key).toBe("p-001__Arena__Única");
  });

  it("fusiona la misma variante en una sola línea", () => {
    const estado = agregar(agregar(CARRITO_VACIO, {}, 2), {}, 3);
    expect(estado.items).toHaveLength(1);
    expect(estado.items[0]?.cantidad).toBe(5);
  });

  it("mantiene líneas separadas para distinto color o talla", () => {
    let estado = agregar(CARRITO_VACIO, { color: "Arena", talla: "Única" });
    estado = agregar(estado, { color: "Oliva", talla: "Única" });
    estado = agregar(estado, { color: "Arena", talla: "XL" });
    expect(estado.items).toHaveLength(3);
    expect(new Set(estado.items.map((item) => item.key)).size).toBe(3);
  });

  it("fija cantidades dentro del rango permitido", () => {
    const estado = agregar(CARRITO_VACIO);
    const key = estado.items[0]?.key ?? "";
    expect(reductorCarrito(estado, { tipo: "fijarCantidad", key, cantidad: 4 }).items[0]?.cantidad).toBe(4);
    expect(reductorCarrito(estado, { tipo: "fijarCantidad", key, cantidad: 0 }).items[0]?.cantidad).toBe(1);
    expect(reductorCarrito(estado, { tipo: "fijarCantidad", key, cantidad: 300 }).items[0]?.cantidad).toBe(99);
    expect(reductorCarrito(estado, { tipo: "fijarCantidad", key, cantidad: Number.NaN })).toBe(estado);
  });

  it("incrementa y disminuye sin bajar de una unidad", () => {
    let estado = agregar(CARRITO_VACIO);
    const key = estado.items[0]?.key ?? "";
    estado = reductorCarrito(estado, { tipo: "incrementar", key });
    expect(estado.items[0]?.cantidad).toBe(2);
    estado = reductorCarrito(estado, { tipo: "disminuir", key });
    estado = reductorCarrito(estado, { tipo: "disminuir", key });
    expect(estado.items[0]?.cantidad).toBe(1);
  });

  it("elimina y deshace en la posición original", () => {
    let estado = agregar(CARRITO_VACIO, { color: "Arena" });
    estado = agregar(estado, { color: "Oliva" });
    estado = agregar(estado, { color: "Terracota" });
    const claveArena = estado.items[0]?.key ?? "";
    estado = reductorCarrito(estado, { tipo: "eliminar", key: claveArena, momento: 1000 });
    expect(estado.items.map((item) => item.color)).toEqual(["Oliva", "Terracota"]);
    expect(estado.ultimoEliminado?.item.color).toBe("Arena");
    expect(estado.ultimoEliminado?.indice).toBe(0);
    estado = reductorCarrito(estado, { tipo: "deshacer" });
    expect(estado.items.map((item) => item.color)).toEqual(["Arena", "Oliva", "Terracota"]);
    expect(estado.ultimoEliminado).toBeNull();
  });

  it("al deshacer fusiona si la variante se volvió a agregar", () => {
    let estado = agregar(CARRITO_VACIO, {}, 2);
    const key = estado.items[0]?.key ?? "";
    estado = reductorCarrito(estado, { tipo: "eliminar", key, momento: 1000 });
    estado = agregar(estado, {}, 1);
    estado = reductorCarrito(estado, { tipo: "deshacer" });
    expect(estado.items).toHaveLength(1);
    expect(estado.items[0]?.cantidad).toBe(3);
  });

  it("descarta el deshacer sin modificar las líneas", () => {
    let estado = agregar(CARRITO_VACIO);
    const key = estado.items[0]?.key ?? "";
    estado = reductorCarrito(estado, { tipo: "eliminar", key, momento: 1000 });
    estado = reductorCarrito(estado, { tipo: "descartarDeshacer" });
    expect(estado.ultimoEliminado).toBeNull();
    expect(estado.items).toHaveLength(0);
  });

  it("vacía el carrito por completo", () => {
    const estado = reductorCarrito(agregar(CARRITO_VACIO), { tipo: "vaciar" });
    expect(estado.items).toEqual([]);
    expect(estado.ultimoEliminado).toBeNull();
  });

  it("ignora acciones sobre claves inexistentes", () => {
    const estado = agregar(CARRITO_VACIO);
    expect(reductorCarrito(estado, { tipo: "eliminar", key: "no-existe", momento: 1 })).toBe(estado);
    expect(reductorCarrito(estado, { tipo: "fijarCantidad", key: "no-existe", cantidad: 3 })).toEqual(estado);
  });

  it("construye un item desde el catálogo con la variante elegida", () => {
    const producto = buscarProducto("bufanda-altura");
    expect(producto).toBeDefined();
    if (!producto) return;
    const item = crearItemDesdeProducto(producto, "Oliva", "Única");
    expect(item).toMatchObject({
      productoId: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      color: "Oliva",
      colorHex: "#4E5B43",
      talla: "Única"
    });
  });
});

describe("totales y envío", () => {
  it("calcula subtotal, envío y total por debajo del umbral", () => {
    const estado = agregar(CARRITO_VACIO, { precio: 100000 }, 2);
    const subtotal = calcularSubtotal(estado.items);
    expect(subtotal).toBe(200000);
    expect(calcularEnvio(subtotal)).toBe(COSTO_ENVIO_ESTANDAR);
    expect(calcularTotal(estado.items)).toBe(214900);
    expect(calcularFaltanteEnvioGratis(subtotal)).toBe(50000);
  });

  it("aplica envío gratis al alcanzar el umbral", () => {
    const estado = agregar(CARRITO_VACIO, { precio: UMBRAL_ENVIO_GRATIS });
    const subtotal = calcularSubtotal(estado.items);
    expect(calcularEnvio(subtotal)).toBe(0);
    expect(calcularTotal(estado.items)).toBe(UMBRAL_ENVIO_GRATIS);
    expect(calcularFaltanteEnvioGratis(subtotal)).toBe(0);
  });

  it("no cobra envío en un carrito vacío", () => {
    expect(calcularEnvio(calcularSubtotal([]))).toBe(0);
    expect(calcularTotal([])).toBe(0);
    expect(calcularUnidades([])).toBe(0);
  });

  it("suma unidades de todas las líneas", () => {
    let estado = agregar(CARRITO_VACIO, { color: "Arena" }, 2);
    estado = agregar(estado, { color: "Oliva" }, 3);
    expect(calcularUnidades(estado.items)).toBe(5);
  });

  it("detecta cantidades por encima del stock", () => {
    let estado = agregar(CARRITO_VACIO, { stock: 3 }, 2);
    expect(hayExcesoDeStock(estado.items)).toBe(false);
    const key = estado.items[0]?.key ?? "";
    estado = reductorCarrito(estado, { tipo: "fijarCantidad", key, cantidad: 5 });
    const linea = estado.items[0];
    expect(linea).toBeDefined();
    if (!linea) return;
    expect(itemExcedeStock(linea)).toBe(true);
    expect(hayExcesoDeStock(estado.items)).toBe(true);
  });
});

describe("persistencia y migración", () => {
  it("serializa con versión de esquema y rehidrata las líneas", () => {
    const estado = agregar(CARRITO_VACIO, {}, 3);
    const crudo = serializarCarrito(estado);
    const datos = JSON.parse(crudo) as { version: number };
    expect(datos.version).toBe(1);
    const recuperado = parsearCarrito(crudo);
    expect(recuperado.version).toBe(1);
    expect(recuperado.items).toHaveLength(1);
    expect(recuperado.items[0]?.cantidad).toBe(3);
  });

  it("migra un arreglo legado de items", () => {
    const legado = JSON.stringify([{ ...itemBase, key: "legado", cantidad: 2 }]);
    const estado = parsearCarrito(legado);
    expect(estado.version).toBe(1);
    expect(estado.items[0]?.cantidad).toBe(2);
  });

  it("descarta datos inválidos y ajusta cantidades fuera de rango", () => {
    expect(parsearCarrito("no-es-json").items).toEqual([]);
    expect(parsearCarrito(JSON.stringify({ version: 1, items: "x" })).items).toEqual([]);
    const estado = parsearCarrito(
      JSON.stringify({
        version: 1,
        items: [{ ...itemBase, key: "a", cantidad: 500 }, { nombre: "sin datos" }]
      })
    );
    expect(estado.items).toHaveLength(1);
    expect(estado.items[0]?.cantidad).toBe(99);
  });

  it("retorna un carrito vacío cuando no hay datos", () => {
    expect(parsearCarrito(null)).toEqual(CARRITO_VACIO);
  });
});

describe("despacho del almacén", () => {
  it("persiste en localStorage y notifica a los suscriptores", () => {
    const almacen = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (clave: string) => almacen.get(clave) ?? null,
        setItem: (clave: string, valor: string) => {
          almacen.set(clave, valor);
        }
      }
    });

    despacharCarrito({ tipo: "vaciar" });
    let notificaciones = 0;
    const desuscribir = suscribirCarrito(() => {
      notificaciones += 1;
    });

    despacharCarrito({ tipo: "agregar", item: itemBase, cantidad: 1 });
    expect(notificaciones).toBe(1);
    expect(almacen.size).toBe(1);
    despacharCarrito({ tipo: "fijarCantidad", key: "p-001__Arena__Única", cantidad: 2 });
    expect(notificaciones).toBe(2);
    expect(almacen.get("yuga:carrito:v1")).toContain('"version":1');

    desuscribir();
    despacharCarrito({ tipo: "vaciar" });
    expect(notificaciones).toBe(2);
    vi.unstubAllGlobals();
  });
});
