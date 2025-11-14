import type { Design } from "../types/Design";

interface Props {
  design: Design;
  onSelect: (id: number) => void;
}

export default function DesignItem({ design, onSelect }: Props) {
  return (
    <div
      onClick={() => onSelect(design.id)}
      className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 cursor-pointer hover:shadow-md hover:bg-gray-50 transition"
    >
      <div className="flex items-center gap-3">
        {/* Icono del hilo */}
        <div className="w-4 h-4 rounded-full bg-red-400" />

        <h2 className="font-semibold">{design.nombre}</h2>
      </div>

      <p className="text-sm text-gray-500 mt-1">Cliente: {design.cliente}</p>

      <div className="flex items-center justify-between mt-2">
        <span
          className={
            "text-sm px-2 py-1 rounded-full " +
            (design.estado === "Pendiente"
              ? "bg-yellow-100 text-yellow-700"
              : design.estado === "En proceso"
              ? "bg-blue-100 text-blue-700"
              : "bg-green-100 text-green-700")
          }
        >
          {design.estado}
        </span>

        <span className="text-xs text-gray-400">
          {design.fechaRecepcion}
        </span>
      </div>
    </div>
  );
}
