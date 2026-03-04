import { StickyNote, X } from "lucide-react";
import { Card } from "../../typing";
import { useEffect, useRef } from "react";

interface GroupCardProps {
  card: Card;
  isSelected: boolean;
  isConnected: boolean;
  onSelect: () => void;
  onDelete: (cardId: string) => void;
  registerRef: (cardId: string, el: HTMLElement | null) => void;
}
const GroupCard = ({
  card,
  isSelected,
  isConnected,
  onSelect,
  onDelete,
  registerRef,
}: GroupCardProps) => {
  // Referencia al elemento DOM para calcular la posición de las conexiones
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Registra la referencia al montar y la limpia al desmontar
    registerRef(card.id, ref.current);
    return () => registerRef(card.id, null);
  }, [card.id, registerRef]);

  return (
    <div
      ref={ref}
      onClick={onSelect}
      className={`
        flex items-start justify-between gap-2 rounded-xl px-3 py-2.5 mb-2 border cursor-pointer transition-all duration-150
        ${
          isSelected
            ? "bg-violet-500/20 border-violet-400/70"
            : isConnected
            ? "bg-violet-500/10 border-violet-400/40"
            : "bg-white/3 border-white/[0.07] hover:bg-white/[0.07] hover:border-white/12"
        }
      `}
    >
      <div className="flex items-start gap-2 min-w-0">
        {/* Icono de la tarjeta */}
        <StickyNote
          className={`w-3.5 h-3.5 mt-0.5 shrink-0 transition-colors ${
            isSelected
              ? "text-violet-400"
              : isConnected
              ? "text-violet-500/70"
              : "text-slate-600"
          }`}
        />
        {/* Titulo de la tarjeta */}
        <span
          className={`text-xs font-medium transition-colors ${
            isSelected
              ? "text-violet-200"
              : isConnected
              ? "text-slate-300"
              : "text-slate-300"
          }`}
        >
          {card.title}
        </span>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        {/* Punto indicador de conexion */}
        {isConnected && !isSelected && (
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400/60" />
        )}
        {/* Boton para eliminar la tarjeta */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(card.id);
          }}
          className="rounded-md p-0.5 text-slate-600 hover:text-slate-300 hover:bg-white/10 transition-all duration-100 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default GroupCard;
