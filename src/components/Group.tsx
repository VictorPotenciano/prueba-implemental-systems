import { ChevronDown, ChevronRight, Plus, X } from "lucide-react";
import AddInput from "./AddInput";
import { useState } from "react";
import { Group as GroupType } from "../../typing";
import GroupCard from "./GroupCard";

interface GroupProps {
  group: GroupType;
  colId: string;
  selectedCardId: string | null;
  connectedCardIds: Set<string>;
  onSelectCard: (cardId: string) => void;
  onAddCard: (colId: string, groupId: string, title: string) => void;
  onDeleteCard: (colId: string, groupId: string, cardId: string) => void;
  onDeleteGroup: (colId: string, groupId: string) => void;
  onToggleCollapse: (colId: string, groupId: string) => void;
  registerCardRef: (cardId: string, el: HTMLElement | null) => void;
}

const Group = ({
  group,
  colId,
  selectedCardId,
  connectedCardIds,
  onSelectCard,
  onAddCard,
  onDeleteCard,
  onDeleteGroup,
  onToggleCollapse,
  registerCardRef,
}: GroupProps) => {
  const [addingCard, setAddingCard] = useState(false);
  return (
    <div className="rounded-2xl border mb-3 overflow-hidden bg-black/20 border-violet-400/20">
      <div className="flex items-center gap-2 px-3 py-2.5">
        {/* Boton para desplegar/ocultar el grupo */}
        <button
          onClick={() => onToggleCollapse(colId, group.id)}
          className="text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
        >
          {group.collapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
        {/* Punto y titulo del grupo */}
        <span className="w-2 h-2 rounded-full shrink-0 bg-violet-400" />
        <span className="flex-1 text-[10px] font-bold uppercase text-violet-400">
          {group.title}
        </span>
        {/* Contador de tarjetas en el grupo */}
        <span className="text-[10px] text-white font-mono">
          {group.cards.length}
        </span>
        {/* Boton para eliminar el grupo */}
        <button
          onClick={() => onDeleteGroup(colId, group.id)}
          className="text-white hover:text-slate-400 transition-colors rounded-md p-0.5 hover:bg-white/10 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {!group.collapsed && (
        <div className="px-3 pb-3 pt-1">
          {/* Tarjetas */}
          {group.cards.map((card) => (
            <GroupCard
              key={card.id}
              card={card}
              isSelected={selectedCardId === card.id}
              isConnected={connectedCardIds.has(card.id)}
              onSelect={() => onSelectCard(card.id)}
              onDelete={(cardId) => onDeleteCard(colId, group.id, cardId)}
              registerRef={registerCardRef}
            />
          ))}
          {/* Input y boton para añadir nuevas tarjetas */}
          {addingCard ? (
            <AddInput
              placeholder="Nombre de la tarjeta…"
              onCommit={(title) => {
                onAddCard(colId, group.id, title);
                setAddingCard(false);
              }}
              onCancel={() => setAddingCard(false)}
            />
          ) : (
            <button
              onClick={() => setAddingCard(true)}
              className="w-full mt-1 flex items-center justify-center gap-1.5 rounded-xl border border-dashed py-2 text-xs font-semibold transition-all duration-150 bg-violet-400/10 border-violet-400/30 text-violet-400/70 hover:text-violet-400 hover:bg-violet-400/20 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Nueva tarjeta
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Group;
