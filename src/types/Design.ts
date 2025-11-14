export interface Design {
  id: number;
  ordenNumero?: string;
  nombre: string;
  cliente: string;
  contactoCliente?: string;
  telefonoCliente?: string;
  estado: "Pendiente" | "En proceso" | "Terminado" | "Hecho" | "Error";
  prioridad?: "Baja" | "Media" | "Alta" | "Urgente";
  imagen: string;
  tamano: string;
  dimensiones?: string;
  tipografia: string;
  colores: string;
  prenda?:
    | "Camiseta"
    | "Gorra"
    | "Chaqueta"
    | "Bolsa"
    | "Parche"
    | "Sudadera"
    | "Polo"
    | "Etiqueta";
  material?: string;
  puntadas: string;
  cantidad?: number;
  maquinaAsignada?: string;
  observaciones: string;
  notasInternas?: string;
  fechaRecepcion: string;
  fechaEntrega?: string;
  ultimaActualizacion?: string;
}
