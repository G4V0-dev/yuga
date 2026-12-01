import { describe, expect, it } from "vitest";
import { CATEGORIAS, productos, productosDestacados, buscarProducto, esCategoria } from "@/data/productos";

describe("catálogo de productos", () => {
  it("tiene al menos 12 productos", () => {
    expect(productos.length).toBeGreaterThanOrEqual(12);
  });

  it("cubre las cinco categorías con al menos dos piezas cada una", () => {
    for (const categoria of CATEGORIAS) {
      const piezas = productos.filter((producto) => producto.categoria === categoria);
      expect(piezas.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("usa slugs únicos y precios en pesos", () => {
    const slugs = productos.map((producto) => producto.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const producto of productos) {
      expect(producto.precio).toBeGreaterThan(0);
      expect(Number.isInteger(producto.precio)).toBe(true);
      expect(producto.stock).toBeGreaterThanOrEqual(0);
      expect(producto.colores.length).toBeGreaterThan(0);
      expect(producto.tallas.length).toBeGreaterThan(0);
    }
  });

  it("encuentra productos por slug y detecta categorías válidas", () => {
    expect(buscarProducto("saco-fjord")?.nombre).toBe("Saco Fjord");
    expect(buscarProducto("no-existe")).toBeUndefined();
    expect(esCategoria("bufandas")).toBe(true);
    expect(esCategoria("zapatos")).toBe(false);
  });

  it("tiene piezas destacadas y una agotada para probar estados", () => {
    expect(productosDestacados.length).toBeGreaterThanOrEqual(3);
    expect(productos.some((producto) => producto.stock === 0)).toBe(true);
  });
});
