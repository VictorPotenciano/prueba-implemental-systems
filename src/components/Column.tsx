import { LayoutGrid } from "lucide-react";
import { Column as ColumnType } from "../../typing";
import AddInput from "./AddInput";
import Group from "./Group";
import { useState } from "react";

interface ColumnProps {
  column: ColumnType;
  selectedCardId: string | null;
  connectedCardIds: Set<string>;
  onSelectCard: (cardId: string) => void;
  onAddCard: (colId: string, groupId: string, title: string) => void;
  onDeleteCard: (colId: string, groupId: string, cardId: string) => void;
  onAddGroup: (colId: string, title: string) => void;
  onDeleteGroup: (colId: string, groupId: string) => void;
  onToggleCollapse: (colId: string, groupId: string) => void;
  registerCardRef: (cardId: string, el: HTMLElement | null) => void;
}

const Column = ({
  column,
  selectedCardId,
  connectedCardIds,
  onSelectCard,
  onAddCard,
  onDeleteCard,
  onAddGroup,
  onDeleteGroup,
  onToggleCollapse,
  registerCardRef,
}: ColumnProps) => {
  const [addingGroup, setAddingGroup] = useState(false);
  return (
    <div className="flex flex-col rounded-2xl bg-slate-900/60 border border-white/20 p-4">
      <div className="flex-1">
        {/* Cuando no hay columnas */}
        {column.groups.length === 0 && (
          <p className="text-center text-xs text-white py-8">
            Sin grupos todavía
          </p>
        )}
        {/* Grupos */}
        {column.groups.map((group) => (
          <Group
            key={group.id}
            group={group}
            colId={column.id}
            selectedCardId={selectedCardId}
            connectedCardIds={connectedCardIds}
            onSelectCard={onSelectCard}
            onAddCard={onAddCard}
            onDeleteCard={onDeleteCard}
            onDeleteGroup={onDeleteGroup}
            onToggleCollapse={onToggleCollapse}
            registerCardRef={registerCardRef}
          />
        ))}
      </div>

      {/* Input y boton para añadir nuevos grupos */}
      {addingGroup ? (
        <AddInput
          placeholder="Nombre del grupo…"
          onCommit={(title) => {
            onAddGroup(column.id, title);
            setAddingGroup(false);
          }}
          onCancel={() => setAddingGroup(false)}
        />
      ) : (
        <button
          onClick={() => setAddingGroup(true)}
          className="mt-2 w-full flex items-center justify-center gap-2 rounded-2xl border border-dashed border-violet-500/25 bg-violet-500/6 py-3 text-xs font-semibold text-violet-400/60 hover:text-violet-400 hover:bg-violet-500/12 hover:border-violet-500/40 transition-all duration-150 cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4" />
          Crear grupo
        </button>
      )}
    </div>
  );
};

export default Column;
