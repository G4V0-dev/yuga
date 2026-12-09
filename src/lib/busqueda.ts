import { ETIQUETAS_CATEGORIA, type Producto } from "@/data/productos";

export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function textoBuscable(producto: Producto): string {
  return [
    producto.nombre,
    ETIQUETAS_CATEGORIA[producto.categoria],
    producto.descripcion,
    producto.materiales.join(" "),
    producto.medidas
  ].join(" ");
}

export function buscarProductos(texto: string, lista: Producto[]): Producto[] {
  const consulta = normalizarTexto(texto);
  if (!consulta) return lista;

  const palabras = consulta.split(" ");
  const coincidencias = lista
    .map((producto) => ({
      producto,
      nombre: normalizarTexto(producto.nombre),
      contenido: normalizarTexto(textoBuscable(producto))
    }))
    .filter(({ contenido }) => palabras.every((palabra) => contenido.includes(palabra)));

  const porNombre = coincidencias.filter(({ nombre }) =>
    palabras.every((palabra) => nombre.includes(palabra))
  );
  const resto = coincidencias.filter(({ nombre }) => !palabras.every((palabra) => nombre.includes(palabra)));

  return [...porNombre, ...resto].map(({ producto }) => producto);
}
