import { useState } from "react";

interface AddInputProps {
  placeholder: string;
  onCommit: (val: string) => void;
  onCancel: () => void;
}

const AddInput = ({ placeholder, onCommit, onCancel }: AddInputProps) => {
  const [value, setValue] = useState("");
  // Funcion para añadir valor
  const commit = () => {
    if (value.trim()) {
      onCommit(value.trim());
      setValue("");
    }
  };
  return (
    <div className="mt-2">
      {/* Input */}
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg bg-white/6 border border-white/12 px-3 py-2 text-xs text-slate-200 placeholder-slate-600 outline-none focus:border-violet-500/40 focus:bg-white/9 transition-all"
      />
      {/* Botones */}
      <div className="flex gap-2 mt-2">
        <button
          onClick={commit}
          className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-violet-500/20 border border-violet-500/30 text-violet-300 hover:bg-violet-500/30 transition-all cursor-pointer"
        >
          Confirmar
        </button>
        <button
          onClick={onCancel}
          className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10 transition-all cursor-pointer"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default AddInput;
