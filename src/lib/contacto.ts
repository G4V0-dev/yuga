export const TELEFONO_MOSTRADO = "+57 321 349 7551";
export const TELEFONO_E164 = "+573213497551";
export const WHATSAPP_NUMERO = "573213497551";

export const mensajeGeneral =
  "Hola Yuga, quiero conocer más sobre sus piezas tejidas y recibir asesoría.";

export const mensajeEnvio =
  "Hola Yuga, tengo una pregunta sobre envíos, entregas o devoluciones.";

export function mensajeProducto(nombre: string, slug: string): string {
  return `Hola Yuga, quiero preguntar por «${nombre}» (${slug}).`;
}

export function construirEnlaceWhatsApp(mensaje?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMERO}`;
  if (!mensaje) return base;
  return `${base}?text=${encodeURIComponent(mensaje)}`;
}

export function enlaceTelefono(): string {
  return `tel:${TELEFONO_E164}`;
}
