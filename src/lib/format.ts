const formateadorCOP = new Intl.NumberFormat("es-CO", {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0
});

export function formatearCOP(valor: number): string {
  const numero = Number.isFinite(valor) ? Math.round(valor) : 0;
  return `$ ${formateadorCOP.format(numero)}`;
}

export function formatearCantidad(cantidad: number): string {
  return `${cantidad} ${cantidad === 1 ? "unidad" : "unidades"}`;
}

export function formatearPorcentaje(valor: number): number {
  return Math.min(100, Math.max(0, Math.round(valor)));
}
