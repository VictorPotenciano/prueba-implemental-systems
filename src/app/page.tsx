"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { DEFAULT_DATA } from "@/data/data";
import Column from "@/components/Column";
import { Column as ColumnType, Connection } from "../../typing";

// Genera un ID único aleatorio de 7 caracteres
const uid = () => Math.random().toString(36).slice(2, 9);
// Llave para el local storage
const STORAGE_KEY = "storage_key";

export default function Home() {
  const [columns, setColumns] = useState<ColumnType[]>(DEFAULT_DATA);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [cssLines, setCssLines] = useState<
    { id: string; x: number; y: number; length: number; angle: number }[]
  >([]);

  // Mapa de refs a los elementos DOM de cada tarjeta, indexados por su ID
  const cardRefs = useRef<Map<string, HTMLElement>>(new Map());

  // Registra o elimina la ref DOM de una tarjeta según si el elemento existe o no
  const registerCardRef = useCallback(
    (cardId: string, el: HTMLElement | null) => {
      if (el) cardRefs.current.set(cardId, el);
      else cardRefs.current.delete(cardId);
    },
    []
  );

  // Carga el estado guardado en localStorage al montar el componente
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setColumns(JSON.parse(saved));
    } catch (error) {
      console.log(error);
    }
  }, []);

  // Persiste el estado en localStorage cada vez que cambian las columnas
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
    } catch (error) {
      console.log(error);
    }
  }, [columns]);

  // Cuando hay una tarjeta seleccionada en cada columna, crea una nueva conexión entre ellas (si no existe ya) y resetea la selección
  useEffect(() => {
    if (selectedLeft && selectedRight) {
      const alreadyExists = connections.some(
        (c) => c.leftCardId === selectedLeft && c.rightCardId === selectedRight
      );
      if (!alreadyExists) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setConnections((prev) => [
          ...prev,
          {
            id: `conn-${uid()}`,
            leftCardId: selectedLeft,
            rightCardId: selectedRight,
          },
        ]);
      }
      setSelectedLeft(null);
      setSelectedRight(null);
    }
  }, [selectedLeft, selectedRight, connections]);

  // Recalcula la posición, longitud y ángulo de cada línea de conexión leyendo las coordenadas reales del DOM de las tarjetas involucradas.
  const computeLines = useCallback(() => {
    const lines = connections
      .map((conn) => {
        const leftEl = cardRefs.current.get(conn.leftCardId);
        const rightEl = cardRefs.current.get(conn.rightCardId);
        if (!leftEl || !rightEl) return null;
        const lr = leftEl.getBoundingClientRect();
        const rr = rightEl.getBoundingClientRect();
        // Punto de salida
        const x1 = lr.right + window.scrollX;
        const y1 = lr.top + lr.height / 2 + window.scrollY;
        // Punto de llegada
        const x2 = rr.left + window.scrollX;
        const y2 = rr.top + rr.height / 2 + window.scrollY;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const length = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        return { id: conn.id, x: x1, y: y1, length, angle };
      })
      .filter(Boolean) as typeof cssLines;
    setCssLines(lines);
  }, [connections]);

  // Re-ejecuta computeLines al cambiar las conexiones, al hacer scroll o al redimensionar la ventana, para mantener las líneas siempre alineadas con las tarjetas
  useEffect(() => {
    computeLines();
    window.addEventListener("resize", computeLines);
    window.addEventListener("scroll", computeLines);
    return () => {
      window.removeEventListener("resize", computeLines);
      window.removeEventListener("scroll", computeLines);
    };
  }, [computeLines]);

  // Selecciona o deselecciona una tarjeta de la columna izquierda.
  const handleSelectLeft = (cardId: string) => {
    setSelectedLeft((prev) => (prev === cardId ? null : cardId));
  };

  // Selecciona o deselecciona una tarjeta de la columna derecha.
  const handleSelectRight = (cardId: string) => {
    setSelectedRight((prev) => (prev === cardId ? null : cardId));
  };

  // Elimina una conexión existente
  const handleDeleteConnection = (connId: string) => {
    setConnections((prev) => prev.filter((c) => c.id !== connId));
  };

  // Funcion para añadir una tarjeta
  const handleAddCard = (colId: string, groupId: string, title: string) =>
    setColumns((prev) =>
      prev.map((col) =>
        col.id !== colId
          ? col
          : {
              ...col,
              groups: col.groups.map((g) =>
                g.id !== groupId
                  ? g
                  : { ...g, cards: [...g.cards, { id: `c-${uid()}`, title }] }
              ),
            }
      )
    );

  // Funcion para eliminar una tarjeta
  const handleDeleteCard = (colId: string, groupId: string, cardId: string) => {
    // Elimina las conexiones que involucren a la tarjeta
    setConnections((prev) =>
      prev.filter((c) => c.leftCardId !== cardId && c.rightCardId !== cardId)
    );
    setColumns((prev) =>
      prev.map((col) =>
        col.id !== colId
          ? col
          : {
              ...col,
              groups: col.groups.map((g) =>
                g.id !== groupId
                  ? g
                  : { ...g, cards: g.cards.filter((c) => c.id !== cardId) }
              ),
            }
      )
    );
  };

  // Funcion para añadir un grupo
  const handleAddGroup = (colId: string, title: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id !== colId
          ? col
          : {
              ...col,
              groups: [
                ...col.groups,
                { id: `grp-${uid()}`, title, collapsed: false, cards: [] },
              ],
            }
      )
    );
  };

  // Funcion para eliminar un grupo
  const handleDeleteGroup = (colId: string, groupId: string) => {
    // Obtiene los IDs de las tarjetas del grupo a eliminar
    const col = columns.find((c) => c.id === colId);
    const group = col?.groups.find((g) => g.id === groupId);
    const cardIdsToRemove = new Set(group?.cards.map((c) => c.id) ?? []);

    // Elimina las conexiones que involucren cualquier tarjeta del grupo
    setConnections((prev) =>
      prev.filter(
        (c) =>
          !cardIdsToRemove.has(c.leftCardId) &&
          !cardIdsToRemove.has(c.rightCardId)
      )
    );
    setColumns((prev) =>
      prev.map((col) =>
        col.id !== colId
          ? col
          : {
              ...col,
              groups: col.groups.filter((g) => g.id !== groupId),
            }
      )
    );
  };

  // Funcion para desplegar/esconder un grupo
  const handleToggleCollapse = (colId: string, groupId: string) =>
    setColumns((prev) =>
      prev.map((col) =>
        col.id !== colId
          ? col
          : {
              ...col,
              groups: col.groups.map((g) =>
                g.id !== groupId ? g : { ...g, collapsed: !g.collapsed }
              ),
            }
      )
    );

  // Cuenta el total de tarjetas, grupos y conexiones en todas las columnas
  const totalCards = columns.reduce(
    (s, c) => s + c.groups.reduce((ss, g) => ss + g.cards.length, 0),
    0
  );
  const totalGroups = columns.reduce((s, c) => s + c.groups.length, 0);

  const connectedCardIds = new Set(
    connections.flatMap((c) => [c.leftCardId, c.rightCardId])
  );

  return (
    <div className="relative min-h-screen bg-slate-900">
      {/* Lineas de conexion */}
      <div className="pointer-events-none absolute inset-0 z-50 overflow-visible">
        {cssLines.map((line) => (
          <div
            key={line.id}
            className="absolute origin-left"
            style={{
              left: line.x,
              top: line.y,
              width: line.length,
              height: 2,
              transform: `rotate(${line.angle}deg)`,
            }}
          >
            <div className="absolute -inset-y-0.75 inset-x-0 rounded bg-violet-500/25 blur-sm" />

            {/* Línea discontinua */}
            <div
              className="absolute inset-0 rounded-sm"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #a78bfa 0px, #a78bfa 5px, transparent 5px, transparent 9px)",
              }}
            />

            {/* Punto izquierdo */}
            <div className="absolute -left-0.75 top-1/2 -translate-y-1/2 size-1.5 rounded-full bg-violet-400 shadow-[0_0_4px_#a78bfa]" />

            {/* Punto derecho */}
            <div className="absolute -right-0.75 top-1/2 -translate-y-1/2 size-1.5 rounded-full bg-violet-400 shadow-[0_0_4px_#a78bfa]" />

            {/* Área invisible para eliminar la conexión al hacer clic */}
            <div
              className="pointer-events-auto absolute -inset-y-2 inset-x-0 cursor-pointer"
              onClick={() => handleDeleteConnection(line.id)}
            />
          </div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-baseline gap-3">
            {/* Titulo */}
            <h1 className="text-2xl font-bold text-slate-100">
              Tablero de Grupos
            </h1>
            {/* Contador de tarjetas y grupos */}
            <span className="text-[10px] font-mono text-white bg-white/4 border border-white rounded-md px-2 py-0.5">
              {totalCards} tarjetas · {totalGroups} grupos
            </span>
            {/* Contador de conexiones */}
            {connections.length > 0 && (
              <span className="text-[10px] font-mono text-violet-300 bg-violet-500/10 border border-violet-500/30 rounded-md px-2 py-0.5">
                {connections.length} conexión
                {connections.length !== 1 ? "es" : ""}
              </span>
            )}
            {(selectedLeft || selectedRight) && (
              <p className="mt-2 text-[11px] text-violet-300/70">
                {selectedLeft && !selectedRight
                  ? "Tarjeta izquierda seleccionada — ahora selecciona una de la columna derecha"
                  : "Selecciona una tarjeta de la columna izquierda"}
              </p>
            )}
          </div>
        </div>

        {/* Columnas */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-32 lg:gap-96 items-start">
          {columns.map((col, index) => (
            <Column
              key={col.id}
              column={col}
              selectedCardId={index === 0 ? selectedLeft : selectedRight}
              connectedCardIds={connectedCardIds}
              onSelectCard={index === 0 ? handleSelectLeft : handleSelectRight}
              onAddCard={handleAddCard}
              onDeleteCard={handleDeleteCard}
              onAddGroup={handleAddGroup}
              onDeleteGroup={handleDeleteGroup}
              onToggleCollapse={handleToggleCollapse}
              registerCardRef={registerCardRef}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
