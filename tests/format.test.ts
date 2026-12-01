import { describe, expect, it } from "vitest";
import { formatearCOP, formatearCantidad, formatearPorcentaje } from "@/lib/format";

describe("formateo de precios", () => {
  it("formatea pesos colombianos con separador de miles", () => {
    expect(formatearCOP(129000)).toBe("$ 129.000");
    expect(formatearCOP(1234567)).toBe("$ 1.234.567");
    expect(formatearCOP(0)).toBe("$ 0");
    expect(formatearCOP(59000)).toBe("$ 59.000");
  });

  it("redondea valores decimales al peso", () => {
    expect(formatearCOP(129000.4)).toBe("$ 129.000");
    expect(formatearCOP(129000.6)).toBe("$ 129.001");
  });

  it("protege contra valores no finitos", () => {
    expect(formatearCOP(Number.NaN)).toBe("$ 0");
    expect(formatearCOP(Number.POSITIVE_INFINITY)).toBe("$ 0");
  });
});

describe("formateo auxiliar", () => {
  it("usa singular y plural para cantidades", () => {
    expect(formatearCantidad(1)).toBe("1 unidad");
    expect(formatearCantidad(3)).toBe("3 unidades");
  });

  it("limita porcentajes al rango visible", () => {
    expect(formatearPorcentaje(0)).toBe(0);
    expect(formatearPorcentaje(49.6)).toBe(50);
    expect(formatearPorcentaje(120)).toBe(100);
    expect(formatearPorcentaje(-4)).toBe(0);
  });
});
