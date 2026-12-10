import { construirEnlaceWhatsApp, mensajeGeneral } from "@/lib/contacto";
import { IconoWhatsApp } from "@/components/iconos";

type Props = {
  mensaje?: string;
  variante?: "solido" | "contorno";
  texto?: string;
  className?: string;
};

export function BotonWhatsApp({
  mensaje = mensajeGeneral,
  variante = "solido",
  texto = "Escribir por WhatsApp",
  className = ""
}: Props) {
  const clases =
    variante === "solido"
      ? "bg-oliva text-crema hover:bg-[#41503a]"
      : "border border-tinta/20 bg-transparent text-tinta hover:border-tinta/45 hover:bg-beige/40";

  return (
    <a
      href={construirEnlaceWhatsApp(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      className={`boton ${clases} ${className}`}
    >
      <IconoWhatsApp className="h-4 w-4" />
      {texto}
    </a>
  );
}
