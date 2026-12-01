export const DEPARTAMENTOS = [
  "Amazonas",
  "Antioquia",
  "Arauca",
  "Atlántico",
  "Bolívar",
  "Boyacá",
  "Caldas",
  "Caquetá",
  "Casanare",
  "Cauca",
  "Cesar",
  "Chocó",
  "Córdoba",
  "Cundinamarca",
  "Guainía",
  "Guaviare",
  "Huila",
  "La Guajira",
  "Magdalena",
  "Meta",
  "Nariño",
  "Norte de Santander",
  "Putumayo",
  "Quindío",
  "Risaralda",
  "San Andrés y Providencia",
  "Santander",
  "Sucre",
  "Tolima",
  "Valle del Cauca",
  "Vaupés",
  "Vichada",
  "Bogotá D.C."
] as const;

export type Departamento = (typeof DEPARTAMENTOS)[number];

export type DatosCheckout = {
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  departamento: string;
  indicaciones: string;
  aceptaTerminos: boolean;
};

export type ErroresCheckout = Partial<Record<keyof DatosCheckout, string>>;

export const DATOS_CHECKOUT_INICIALES: DatosCheckout = {
  nombre: "",
  apellidos: "",
  email: "",
  telefono: "",
  direccion: "",
  ciudad: "",
  departamento: "",
  indicaciones: "",
  aceptaTerminos: false
};

const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export function normalizarTelefono(valor: string): string {
  return valor.replace(/\D/g, "");
}

export function validarCheckout(datos: DatosCheckout): ErroresCheckout {
  const errores: ErroresCheckout = {};
  const nombre = datos.nombre.trim();
  const apellidos = datos.apellidos.trim();
  const direccion = datos.direccion.trim();
  const ciudad = datos.ciudad.trim();
  const email = datos.email.trim();
  const telefono = normalizarTelefono(datos.telefono);

  if (nombre.length < 2) {
    errores.nombre = "Escribe tu nombre.";
  } else if (!/[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(nombre)) {
    errores.nombre = "El nombre debe incluir letras.";
  }

  if (apellidos.length < 2) {
    errores.apellidos = "Escribe tus apellidos.";
  } else if (!/[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(apellidos)) {
    errores.apellidos = "Los apellidos deben incluir letras.";
  }

  if (!PATRON_EMAIL.test(email)) {
    errores.email = "Ingresa un correo válido, por ejemplo nombre@correo.com.";
  }

  if (telefono.length !== 10) {
    errores.telefono = "El celular debe tener 10 dígitos.";
  } else if (!telefono.startsWith("3")) {
    errores.telefono = "El celular debe iniciar por 3.";
  }

  if (direccion.length < 8) {
    errores.direccion = "Incluye dirección, número y detalles de acceso.";
  }

  if (ciudad.length < 2) {
    errores.ciudad = "Escribe la ciudad o municipio.";
  }

  if (!DEPARTAMENTOS.includes(datos.departamento as Departamento)) {
    errores.departamento = "Selecciona un departamento.";
  }

  if (datos.indicaciones.length > 240) {
    errores.indicaciones = "Máximo 240 caracteres.";
  }

  if (!datos.aceptaTerminos) {
    errores.aceptaTerminos = "Debes aceptar las condiciones de compra.";
  }

  return errores;
}

export function tieneErrores(errores: ErroresCheckout): boolean {
  return Object.keys(errores).length > 0;
}

export function generarNumeroPedido(
  ahora: number = Date.now(),
  aleatorio: number = Math.random()
): string {
  const base = ahora.toString(36).toUpperCase().slice(-5);
  const sufijo = Math.floor(aleatorio * 46656)
    .toString(36)
    .toUpperCase()
    .padStart(3, "0");
  return `YG-${base}-${sufijo}`;
}
