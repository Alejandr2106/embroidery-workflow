import { useState } from "react";
import Sidebar from "./components/Sidebar";
import DetailPanel from "./components/DetailPanel";
import { designsData } from "./designsData";
import type { Design } from "./types/Design";

export default function App() {
  const [designs, setDesigns] = useState<Design[]>(designsData);
  const [selectedDesign, setSelectedDesign] = useState<number | null>(null);

  const design = designs.find((d) => d.id === selectedDesign) || null;

  function handleCreate(design: Design) {
    setDesigns((prev) => [design, ...prev]);
    setSelectedDesign(design.id);
  }

  function updateDesignEstado(id: number, nuevoEstado: Design["estado"]) {
    setDesigns((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              estado: nuevoEstado,
              ultimaActualizacion: new Date().toISOString(),
            }
          : d
      )
    );
  }

  function deleteDesign(id: number) {
    setDesigns((prev) => prev.filter((d) => d.id !== id));
    setSelectedDesign((sel) => (sel === id ? null : sel));
  }

  return (
    <div className="flex h-screen bg-gray-100 p-6 gap-6">
      {/* Sidebar */}
      <Sidebar
        designs={designs}
        onSelectDesign={(id) => setSelectedDesign(id)}
        onCreate={handleCreate}
      />

      {/* Detail Panel ocupa el resto */}
      <div className="flex-1">
        <DetailPanel
          design={design}
          onChangeEstado={updateDesignEstado}
          onDelete={deleteDesign}
        />
      </div>
    </div>
  );
}
