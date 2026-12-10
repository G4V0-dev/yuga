import { describe, expect, it } from "vitest";
import { buscarProductos, normalizarTexto } from "@/lib/busqueda";
import { productos, type Producto } from "@/data/productos";

const productoPrueba: Producto = {
  id: "p-prueba",
  slug: "pieza-prueba",
  nombre: "Bufanda de Prueba",
  categoria: "bufandas",
  precio: 100000,
  stock: 1,
  descripcion: "Una pieza para probar el buscador.",
  historia: "Historia de prueba.",
  materiales: ["Lana de oveja"],
  cuidados: ["Lavar a mano"],
  colores: [{ nombre: "Natural", hex: "#FFFFFF" }],
  tallas: ["Única"],
  medidas: "100 cm × 20 cm",
  destacado: false,
  novedad: false,
  paleta: ["#FFFFFF", "#000000"]
};

describe("normalizarTexto", () => {
  it("pasa a minúsculas y quita acentos y diéresis", () => {
    expect(normalizarTexto("BUFANDÁ GüIRI")).toBe("bufanda güiri".normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase());
  });

  it("colapsa espacios repetidos y recorta extremos", () => {
    expect(normalizarTexto("  saco    de   lana  ")).toBe("saco de lana");
  });
});

describe("buscarProductos", () => {
  it("encuentra una pieza escribiendo sin acentos", () => {
    const resultados = buscarProductos("bufanda", productos);
    expect(resultados.length).toBeGreaterThan(0);
    expect(resultados.every((producto) => normalizarTexto(producto.nombre).includes("bufanda"))).toBe(true);
  });

  it("ignora mayúsculas y minúsculas", () => {
    const minusculas = buscarProductos("saco", productos);
    const mayusculas = buscarProductos("SACO", productos);
    expect(mayusculas.map((producto) => producto.id)).toEqual(minusculas.map((producto) => producto.id));
  });

  it("casa todas las palabras del texto entre nombre, categoría, descripción, materiales y medidas", () => {
    const resultados = buscarProductos("bufanda alpaca", productos);
    expect(resultados.map((producto) => producto.id)).toEqual(["p-002"]);
  });

  it("usa la etiqueta de categoría en español", () => {
    const resultados = buscarProductos("gorros", productos);
    expect(resultados).toHaveLength(3);
    expect(resultados.every((producto) => producto.categoria === "gorros")).toBe(true);
  });

  it("busca también dentro de las medidas", () => {
    const resultados = buscarProductos("190", productos);
    expect(resultados.map((producto) => producto.id)).toContain("p-001");
  });

  it("devuelve una lista vacía cuando el término no existe", () => {
    expect(buscarProductos("cristal de cuarzo", productos)).toEqual([]);
  });

  it("devuelve la misma lista cuando el texto está vacío", () => {
    const resultados = buscarProductos("", productos);
    expect(resultados).toBe(productos);
    expect(resultados).toHaveLength(productos.length);
  });

  it("devuelve la misma lista cuando el texto son solo espacios", () => {
    expect(buscarProductos("   ", productos)).toBe(productos);
  });

  it("prioriza las coincidencias en el nombre conservando el orden original", () => {
    const lista: Producto[] = [
      { ...productoPrueba, id: "p-1", nombre: "Saco Norte", descripcion: "Pieza de prueba sin la palabra clave." },
      { ...productoPrueba, id: "p-2", nombre: "Bufanda Sur", descripcion: "Hecha con lana merino." },
      { ...productoPrueba, id: "p-3", nombre: "Gorro Merino", descripcion: "Punto firme." },
      { ...productoPrueba, id: "p-4", nombre: "Pantuflas", descripcion: "Merino suave para el hogar." }
    ];
    const resultados = buscarProductos("merino", lista);
    expect(resultados.map((producto) => producto.id)).toEqual(["p-3", "p-2", "p-4"]);
  });

  it("no muta el arreglo de entrada", () => {
    const copia = JSON.parse(JSON.stringify(productos)) as Producto[];
    const resultados = buscarProductos("bufanda", productos);
    expect(productos).toEqual(copia);
    expect(resultados).not.toBe(productos);
  });
});
