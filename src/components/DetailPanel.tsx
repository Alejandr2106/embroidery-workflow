import type { Design } from "../types/Design";

interface Props {
  design: Design | null;
  onChangeEstado: (id: number, nuevoEstado: Design["estado"]) => void;
  onDelete: (id: number) => void;
}

export default function DetailPanel({
  design,
  onChangeEstado,
  onDelete,
}: Props) {
  if (!design) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-400 text-xl">
        Selecciona un diseño
      </div>
    );
  }
  function setEstado(nuevoEstado: Design["estado"]) {
    if (!design) return;
    // update through parent handler
    onChangeEstado(design.id, nuevoEstado);
    console.log(`Pedido ${design.id} -> ${nuevoEstado}`);
  }

  const statusClass = (estado?: string) => {
    switch (estado) {
      case "Terminado":
      case "Hecho":
        return "bg-green-100 text-green-800";
      case "En proceso":
        return "bg-blue-100 text-blue-800";
      case "Error":
        return "bg-red-100 text-red-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-8 w-full">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="text-2xl font-semibold">{design.nombre}</div>
            <div className="text-sm text-gray-500">
              {design.cliente}{" "}
              {design.ordenNumero ? `• ${design.ordenNumero}` : ""}
            </div>
          </div>

          <div className="text-right flex flex-col items-end gap-2">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${statusClass(
                design.estado
              )}`}
            >
              {design.estado}
            </span>
            {design.prioridad && (
              <span className="text-xs text-gray-500">
                Prioridad: {design.prioridad}
              </span>
            )}
          </div>
        </div>

        {/* Main content: image + details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="md:col-span-1 flex justify-center">
            <img
              src={design.imagen}
              alt={design.nombre}
              className="w-64 h-64 object-cover rounded-lg border border-gray-200 shadow-sm"
            />
          </div>

          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-xs text-gray-500">Cliente</div>
              <div className="font-medium">{design.cliente}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Contacto</div>
              <div className="font-medium">{design.contactoCliente || "-"}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Teléfono</div>
              <div className="font-medium">{design.telefonoCliente || "-"}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Orden</div>
              <div className="font-medium">{design.ordenNumero || "-"}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Material</div>
              <div className="font-medium">{design.material || "-"}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Máquina asignada</div>
              <div className="font-medium">{design.maquinaAsignada || "-"}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Prenda</div>
              <div className="font-medium">{design.prenda || "-"}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Cantidad</div>
              <div className="font-medium">{design.cantidad ?? "-"}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Tamaño</div>
              <div className="font-medium">{design.tamano}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Tipografía</div>
              <div className="font-medium">{design.tipografia}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Colores</div>
              <div className="font-medium">{design.colores}</div>
            </div>

            <div>
              <div className="text-xs text-gray-500">Puntadas</div>
              <div className="font-medium">{design.puntadas}</div>
            </div>
          </div>
        </div>

        {/* Meta row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-gray-600 mb-4">
          <div>
            <strong>Recepción:</strong> {design.fechaRecepcion}
            {design.fechaEntrega ? (
              <span className="ml-4">
                <strong>Entrega:</strong> {design.fechaEntrega}
              </span>
            ) : null}
          </div>
          <div className="text-gray-500">
            Última actualización: {design.ultimaActualizacion || "-"}
          </div>
        </div>

        {/* Observaciones y notas internas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="text-xs text-gray-500">Observaciones</div>
            <div className="mt-1 text-sm">{design.observaciones || "-"}</div>
          </div>

          <div>
            <div className="text-xs text-gray-500">Notas internas</div>
            <div className="mt-1 text-sm">{design.notasInternas || "-"}</div>
          </div>
        </div>
      </div>

      {/* FOOTER: botones para cambiar estado (Pendiente / En proceso / Terminado) + eliminar */}
      <div className="mt-4 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={() => setEstado("Pendiente")}
            className={
              "px-5 py-2 rounded-full transition " +
              (design.estado === "Pendiente"
                ? "bg-amber-400 text-white"
                : "bg-amber-100 text-gray-800 hover:bg-amber-200")
            }
          >
            Pendiente
          </button>

          <button
            onClick={() => setEstado("En proceso")}
            className={
              "px-5 py-2 rounded-full transition " +
              (design.estado === "En proceso"
                ? "bg-blue-500 text-white"
                : "bg-blue-100 text-blue-800 hover:bg-blue-200")
            }
          >
            En proceso
          </button>

          <button
            onClick={() => setEstado("Terminado")}
            className={
              "px-5 py-2 rounded-full transition " +
              (design.estado === "Terminado"
                ? "bg-green-500 text-white"
                : "bg-green-200 text-green-800 hover:bg-green-300")
            }
          >
            Terminado
          </button>
        </div>

        <div className="flex items-center justify-end">
          <button
            onClick={() => {
              if (!design) return;
              onDelete(design.id);
            }}
            className="px-4 py-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition"
          >
            Eliminar pedido
          </button>
        </div>
      </div>
    </div>
  );
}
