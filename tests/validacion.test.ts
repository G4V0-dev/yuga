import { describe, expect, it } from "vitest";
import {
  DATOS_CHECKOUT_INICIALES,
  DEPARTAMENTOS,
  generarNumeroPedido,
  normalizarTelefono,
  tieneErrores,
  validarCheckout,
  type DatosCheckout
} from "@/lib/validacion";

const datosValidos: DatosCheckout = {
  nombre: "Mariana",
  apellidos: "Restrepo",
  email: "mariana@correo.com",
  telefono: "310 000 0000",
  direccion: "Calle 45 # 12-34, apto 502",
  ciudad: "Bogotá",
  departamento: "Bogotá D.C.",
  indicaciones: "Torre 2, dejar en portería.",
  aceptaTerminos: true
};

describe("validación del formulario de checkout", () => {
  it("acepta un formulario completo", () => {
    expect(validarCheckout(datosValidos)).toEqual({});
    expect(tieneErrores(validarCheckout(datosValidos))).toBe(false);
  });

  it("marca todos los campos obligatorios cuando está vacío", () => {
    const errores = validarCheckout(DATOS_CHECKOUT_INICIALES);
    expect(Object.keys(errores).sort()).toEqual(
      ["aceptaTerminos", "apellidos", "ciudad", "departamento", "direccion", "email", "nombre", "telefono"].sort()
    );
  });

  it("valida nombre y apellidos con al menos dos letras", () => {
    expect(validarCheckout({ ...datosValidos, nombre: "M" }).nombre).toBeDefined();
    expect(validarCheckout({ ...datosValidos, nombre: "123" }).nombre).toContain("letras");
    expect(validarCheckout({ ...datosValidos, apellidos: " " }).apellidos).toBeDefined();
    expect(validarCheckout({ ...datosValidos, apellidos: "22" }).apellidos).toBeDefined();
  });

  it("rechaza correos con formato inválido", () => {
    expect(validarCheckout({ ...datosValidos, email: "mariana@correo" }).email).toBeDefined();
    expect(validarCheckout({ ...datosValidos, email: "mariana correo.com" }).email).toBeDefined();
    expect(validarCheckout({ ...datosValidos, email: "mariana@correo.co" }).email).toBeUndefined();
  });

  it("exige celular colombiano de 10 dígitos que inicie por 3", () => {
    expect(validarCheckout({ ...datosValidos, telefono: "310000000" }).telefono).toContain("10 dígitos");
    expect(validarCheckout({ ...datosValidos, telefono: "2100000000" }).telefono).toContain("iniciar por 3");
    expect(validarCheckout({ ...datosValidos, telefono: "(310) 000-0000" }).telefono).toBeUndefined();
  });

  it("valida dirección, ciudad y departamento", () => {
    expect(validarCheckout({ ...datosValidos, direccion: "Calle 1" }).direccion).toBeDefined();
    expect(validarCheckout({ ...datosValidos, ciudad: "B" }).ciudad).toBeDefined();
    expect(validarCheckout({ ...datosValidos, departamento: "Atlántida" }).departamento).toBeDefined();
    expect(validarCheckout({ ...datosValidos, departamento: "Antioquia" }).departamento).toBeUndefined();
  });

  it("limita las indicaciones a 240 caracteres", () => {
    expect(validarCheckout({ ...datosValidos, indicaciones: "x".repeat(240) }).indicaciones).toBeUndefined();
    expect(validarCheckout({ ...datosValidos, indicaciones: "x".repeat(241) }).indicaciones).toBeDefined();
  });

  it("exige aceptar las condiciones", () => {
    expect(validarCheckout({ ...datosValidos, aceptaTerminos: false }).aceptaTerminos).toBeDefined();
  });

  it("normaliza el teléfono eliminando separadores", () => {
    expect(normalizarTelefono("(310) 000-0000")).toBe("3100000000");
    expect(normalizarTelefono("310 123 4567")).toBe("3101234567");
  });

  it("incluye los 32 departamentos y Bogotá D.C.", () => {
    expect(DEPARTAMENTOS).toHaveLength(33);
    expect(DEPARTAMENTOS).toContain("Bogotá D.C.");
    expect(DEPARTAMENTOS).toContain("San Andrés y Providencia");
  });
});

describe("número de pedido", () => {
  it("genera un identificador local con formato estable", () => {
    const numero = generarNumeroPedido(1700000000000, 0.5);
    expect(numero).toMatch(/^YG-[0-9A-Z]{5}-[0-9A-Z]{3}$/);
    expect(numero.startsWith("YG-")).toBe(true);
  });

  it("cambia el sufijo con el valor aleatorio", () => {
    const primero = generarNumeroPedido(1700000000000, 0);
    const segundo = generarNumeroPedido(1700000000000, 0.99);
    expect(primero).not.toBe(segundo);
    expect(primero.endsWith("-000")).toBe(true);
  });
});
