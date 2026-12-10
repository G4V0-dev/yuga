import { describe, expect, it } from "vitest";
import {
  TELEFONO_E164,
  TELEFONO_MOSTRADO,
  WHATSAPP_NUMERO,
  construirEnlaceWhatsApp,
  enlaceTelefono,
  mensajeEnvio,
  mensajeGeneral,
  mensajeProducto
} from "@/lib/contacto";

describe("constantes de contacto", () => {
  it("expone el teléfono en sus dos formatos", () => {
    expect(TELEFONO_MOSTRADO).toBe("+57 321 349 7551");
    expect(TELEFONO_E164).toBe("+573213497551");
    expect(WHATSAPP_NUMERO).toBe("573213497551");
  });
});

describe("construirEnlaceWhatsApp", () => {
  it("apunta al número correcto de WhatsApp", () => {
    expect(construirEnlaceWhatsApp()).toBe("https://wa.me/573213497551");
    expect(construirEnlaceWhatsApp(mensajeGeneral)).toContain("wa.me/573213497551");
  });

  it("codifica el texto con espacios como %20 y sin + crudos", () => {
    const enlace = construirEnlaceWhatsApp("Hola Yuga, quiero preguntar por una pieza");
    expect(enlace).toContain("%20");
    expect(enlace.split("?text=")[1]).not.toContain("+");
  });

  it("incluye nombre y slug en el mensaje de producto", () => {
    const mensaje = mensajeProducto("Bufanda Altura", "bufanda-altura");
    expect(mensaje).toContain("Bufanda Altura");
    expect(mensaje).toContain("bufanda-altura");

    const enlace = construirEnlaceWhatsApp(mensaje);
    expect(enlace).toContain("Bufanda%20Altura");
    expect(enlace).toContain("bufanda-altura");
  });

  it("usa el mensaje de envíos en el enlace", () => {
    const enlace = construirEnlaceWhatsApp(mensajeEnvio);
    expect(enlace).toContain(encodeURIComponent(mensajeEnvio));
  });

  it("no genera un signo + literal en la consulta", () => {
    const enlace = construirEnlaceWhatsApp("Lana + alpaca");
    expect(enlace).not.toContain("+");
    expect(enlace).toContain("%2B");
  });
});

describe("enlaceTelefono", () => {
  it("usa el formato tel: con el E164", () => {
    expect(enlaceTelefono()).toBe(`tel:${TELEFONO_E164}`);
    expect(enlaceTelefono()).toBe("tel:+573213497551");
  });
});
