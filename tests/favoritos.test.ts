import { describe, expect, it } from "vitest";
import {
  FAVORITOS_VACIO,
  VERSION_ESQUEMA_FAVORITOS,
  parsearFavoritos,
  reductorFavoritos,
  serializarFavoritos,
  type EstadoFavoritos
} from "@/lib/favoritos";

function alternar(estado: EstadoFavoritos, id: string): EstadoFavoritos {
  return reductorFavoritos(estado, { tipo: "alternar", id });
}

describe("reductor de favoritos", () => {
  it("agrega un id nuevo al final", () => {
    const estado = alternar(FAVORITOS_VACIO, "p-001");
    expect(estado.ids).toEqual(["p-001"]);
    expect(estado.version).toBe(VERSION_ESQUEMA_FAVORITOS);
  });

  it("quita el id al volver a alternarlo", () => {
    const estado = alternar(alternar(FAVORITOS_VACIO, "p-001"), "p-001");
    expect(estado.ids).toEqual([]);
  });

  it("es idempotente con un doble alternado", () => {
    const estado = alternar(alternar(FAVORITOS_VACIO, "p-002"), "p-002");
    expect(estado).toEqual(FAVORITOS_VACIO);
  });

  it("no duplica un id ya guardado", () => {
    const estado = reductorFavoritos(
      { version: VERSION_ESQUEMA_FAVORITOS, ids: ["p-001", "p-001"] },
      { tipo: "alternar", id: "p-002" }
    );
    expect(estado.ids).toEqual(["p-001", "p-002"]);
  });

  it("limpia todos los favoritos", () => {
    const estado = reductorFavoritos(
      { version: VERSION_ESQUEMA_FAVORITOS, ids: ["p-001", "p-002"] },
      { tipo: "limpiar" }
    );
    expect(estado.ids).toEqual([]);
  });
});

describe("parser de favoritos", () => {
  it("lee un estado válido y deduplica conservando el orden", () => {
    const estado = parsearFavoritos('{"version":1,"ids":["p-003","p-001","p-003"]}');
    expect(estado.ids).toEqual(["p-003", "p-001"]);
  });

  it("resetea en silencio ante JSON corrupto", () => {
    expect(parsearFavoritos("{esto no es json")).toEqual(FAVORITOS_VACIO);
  });

  it("resetea en silencio ante una versión distinta", () => {
    expect(parsearFavoritos('{"version":2,"ids":["p-001"]}')).toEqual(FAVORITOS_VACIO);
  });

  it("resetea en silencio ante un valor nulo", () => {
    expect(parsearFavoritos(null)).toEqual(FAVORITOS_VACIO);
  });
});

describe("serialización de favoritos", () => {
  it("hace un viaje de ida y vuelta sin perder los ids", () => {
    const estado: EstadoFavoritos = { version: VERSION_ESQUEMA_FAVORITOS, ids: ["p-004", "p-007"] };
    expect(parsearFavoritos(serializarFavoritos(estado))).toEqual(estado);
    expect(JSON.parse(serializarFavoritos(estado))).toEqual({
      version: VERSION_ESQUEMA_FAVORITOS,
      ids: ["p-004", "p-007"]
    });
  });
});
