import DesignItem from "./DesignItem";
import SearchBar from "./SearchBar";
import { useState, useMemo } from "react";
import CreateOrderForm from "./CreateOrderForm";
import type { Design } from "../types/Design";

interface SidebarProps {
  designs: Design[];
  onSelectDesign: (id: number) => void;
  onCreate: (design: Design) => void;
}

export default function Sidebar({
  designs,
  onSelectDesign,
  onCreate,
}: SidebarProps) {
  const [showForm, setShowForm] = useState(false);
  const [query, setQuery] = useState("");

  function handleOpenForm() {
    setShowForm(true);
  }

  function handleCloseForm() {
    setShowForm(false);
  }

  function handleCreate(design: Design) {
    onCreate(design);
    handleCloseForm();
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return designs;
    return designs.filter((d) => (d.nombre || "").toLowerCase().includes(q));
  }, [designs, query]);

  return (
    <div className="w-64 h-full bg-gray-100 border-r border-gray-200 p-6 flex flex-col rounded-tr-2xl rounded-br-2xl shadow-sm">
      <h1 className="text-xl font-semibold mb-4">Inicio</h1>

      <div className="mb-3">
        <button
          onClick={handleOpenForm}
          className="w-full px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          + Crear nuevo pedido
        </button>
      </div>

      <SearchBar query={query} onChange={setQuery} />

      <div className="mt-4 flex flex-col gap-4 overflow-y-auto pr-2">
        {filtered.map((design) => (
          <DesignItem
            key={design.id}
            design={design}
            onSelect={onSelectDesign}
          />
        ))}
      </div>
      {showForm && (
        <CreateOrderForm onClose={handleCloseForm} onCreate={handleCreate} />
      )}
    </div>
  );
}
