import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Design } from "../types/Design";

interface Props {
  onClose: () => void;
  onCreate?: (design: Design) => void;
}

export default function CreateOrderForm({ onClose, onCreate }: Props) {
  const [form, setForm] = useState<any>({
    nombre: "",
    cliente: "",
    contactoCliente: "",
    telefonoCliente: "",
    estado: "Pendiente",
    prioridad: "Media",
    tamano: "",
    prenda: "Camiseta",
    dimensiones: "",
    tipografia: "",
    colores: "",
    material: "",
    puntadas: "",
    cantidad: 1,
    maquinaAsignada: "",
    observaciones: "",
    notasInternas: "",
    fechaRecepcion: new Date().toISOString().slice(0, 10),
    fechaEntrega: "",
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((s: any) => ({ ...s, [name]: value }));
  }

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files && e.target.files[0];
    if (f) {
      setImageFile(f);
      setPreview(URL.createObjectURL(f));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const newDesign: Design = {
      id: Date.now(),
      ordenNumero: `ORD-${Date.now()}`,
      nombre: form.nombre || "Nuevo pedido",
      cliente: form.cliente || "-",
      contactoCliente: form.contactoCliente || "",
      telefonoCliente: form.telefonoCliente || "",
      estado: form.estado,
      prioridad: form.prioridad,
      imagen: preview || "",
      tamano: form.tamano,
      prenda: form.prenda,
      dimensiones: form.dimensiones,
      tipografia: form.tipografia,
      colores: form.colores,
      material: form.material,
      puntadas: form.puntadas,
      cantidad: Number(form.cantidad) || 1,
      maquinaAsignada: form.maquinaAsignada,
      observaciones: form.observaciones,
      notasInternas: form.notasInternas,
      fechaRecepcion: form.fechaRecepcion,
      fechaEntrega: form.fechaEntrega || undefined,
    } as Design;

    // For now, just log the data and optionally call onCreate
    console.log("Nuevo pedido (prueba):", newDesign, imageFile);
    if (onCreate) onCreate(newDesign);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-lg max-w-2xl w-full p-6 overflow-auto max-h-[90vh]"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Crear nuevo pedido</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            Cerrar
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500">Nombre</label>
            <input
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Cliente</label>
            <input
              name="cliente"
              value={form.cliente}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Contacto</label>
            <input
              name="contactoCliente"
              value={form.contactoCliente}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Teléfono</label>
            <input
              name="telefonoCliente"
              value={form.telefonoCliente}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Estado</label>
            <select
              name="estado"
              value={form.estado}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            >
              <option>Pendiente</option>
              <option>En proceso</option>
              <option>Terminado</option>
              <option>Hecho</option>
              <option>Error</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-500">Prioridad</label>
            <select
              name="prioridad"
              value={form.prioridad}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            >
              <option>Baja</option>
              <option>Media</option>
              <option>Alta</option>
              <option>Urgente</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-500">Tamaño</label>
            <input
              name="tamano"
              value={form.tamano}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Prenda</label>
            <select
              name="prenda"
              value={form.prenda}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            >
              <option>Camiseta</option>
              <option>Gorra</option>
              <option>Chaqueta</option>
              <option>Bolsa</option>
              <option>Parche</option>
              <option>Sudadera</option>
              <option>Polo</option>
              <option>Etiqueta</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-500">Dimensiones</label>
            <input
              name="dimensiones"
              value={form.dimensiones}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Tipografía</label>
            <input
              name="tipografia"
              value={form.tipografia}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">
              Colores (coma-separados)
            </label>
            <input
              name="colores"
              value={form.colores}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Material</label>
            <input
              name="material"
              value={form.material}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Puntadas</label>
            <input
              name="puntadas"
              value={form.puntadas}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Cantidad</label>
            <input
              type="number"
              name="cantidad"
              value={form.cantidad}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Máquina asignada</label>
            <input
              name="maquinaAsignada"
              value={form.maquinaAsignada}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Fecha recepción</label>
            <input
              type="date"
              name="fechaRecepcion"
              value={form.fechaRecepcion}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500">Fecha entrega</label>
            <input
              type="date"
              name="fechaEntrega"
              value={form.fechaEntrega}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-2 py-1"
            />
          </div>
        </div>

        <div className="mt-3">
          <label className="text-xs text-gray-500">Observaciones</label>
          <textarea
            name="observaciones"
            value={form.observaciones}
            onChange={handleChange}
            className="mt-1 w-full border rounded px-2 py-1"
          />
        </div>

        <div className="mt-3">
          <label className="text-xs text-gray-500">Notas internas</label>
          <textarea
            name="notasInternas"
            value={form.notasInternas}
            onChange={handleChange}
            className="mt-1 w-full border rounded px-2 py-1"
          />
        </div>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
          <div>
            <label className="text-xs text-gray-500">Subir imagen</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="mt-1"
            />
          </div>

          <div className="flex items-center gap-3">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="w-24 h-24 object-cover rounded"
              />
            ) : (
              <div className="w-24 h-24 bg-gray-100 rounded flex items-center justify-center text-sm text-gray-400">
                Preview
              </div>
            )}
            <div className="text-xs text-gray-500">
              (Imagen local no se guarda permanentemente en esta prueba)
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-100"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-blue-600 text-white"
          >
            Crear pedido (prueba)
          </button>
        </div>
      </form>
    </div>
  );
}
