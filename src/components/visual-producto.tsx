import type { Categoria } from "@/data/productos";

type Props = {
  nombre: string;
  categoria: Categoria;
  paleta: [string, string];
  vista?: number;
  className?: string;
};

const rotaciones = [-6, 5, -2];
const posiciones = ["18% 22%", "72% 68%", "46% 12%"];

export function VisualProducto({ nombre, categoria, paleta, vista = 0, className = "" }: Props) {
  const [desde, hasta] = paleta;
  const indice = vista % 3;
  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
      style={{
        backgroundImage: `linear-gradient(${125 + indice * 40}deg, ${desde} 0%, ${hasta} 100%)`
      }}
      role="img"
      aria-label={`Vista ${indice + 1} de ${nombre}`}
    >
      <div className="absolute inset-0 textil textil-lineas opacity-50" />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `radial-gradient(circle at ${posiciones[indice]}, rgba(255,255,255,0.42), transparent 46%), radial-gradient(circle at 80% 90%, rgba(43,38,34,0.28), transparent 55%)`
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 200 240"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M-10 70 C 40 40, 70 96, 120 66 S 190 32, 220 60" fill="none" stroke="#F7F3EC" strokeWidth="1.2" />
        <path d="M-10 120 C 40 90, 70 146, 120 116 S 190 82, 220 110" fill="none" stroke="#F7F3EC" strokeWidth="1.2" />
        <path d="M-10 170 C 40 140, 70 196, 120 166 S 190 132, 220 160" fill="none" stroke="#2B2622" strokeWidth="1" />
        <path d="M30 0 C 50 40, 20 80, 40 120 S 20 200, 40 240" fill="none" stroke="#F7F3EC" strokeWidth="1" />
        <path d="M150 0 C 170 40, 140 80, 160 120 S 140 200, 160 240" fill="none" stroke="#2B2622" strokeWidth="1" />
      </svg>
      <div
        className="absolute left-1/2 top-1/2 h-[62%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-[38%_62%_44%_56%/52%_42%_58%_48%] border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_20px_50px_-20px_rgba(43,38,34,0.6)]"
        style={{
          transform: `translate(-50%, -50%) rotate(${rotaciones[indice]}deg)`,
          backgroundImage: `linear-gradient(${45 + indice * 30}deg, rgba(255,255,255,0.22), rgba(43,38,34,0.18))`
        }}
      >
        <div className="absolute inset-3 rounded-[inherit] border border-white/20" />
        <div className="absolute inset-x-6 top-1/2 h-px bg-white/30" />
        <div className="absolute inset-x-8 top-[58%] h-px bg-tinta/20" />
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-tinta/45 via-tinta/10 to-transparent p-4 pt-14 text-crema">
        <span className="text-[10px] font-semibold uppercase tracking-[0.24em] opacity-90">Yuga</span>
        <span className="text-[10px] uppercase tracking-[0.18em] opacity-75">{categoria}</span>
      </div>
    </div>
  );
}
