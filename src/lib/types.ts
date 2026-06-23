export type EstadoTurno = "pendiente" | "confirmado" | "completado" | "cancelado";

export interface Cliente {
  id: string;
  nombre: string;
  telefono: string;
  email?: string;
}

export interface Peluquero {
  id: string;
  nombre: string;
  especialidades: string[];
}

export interface Servicio {
  id: string;
  nombre: string;
  duracionMinutos: number;
  precioARS: number;
}

export interface Turno {
  id: string;
  clienteId: string;
  peluqueroId: string;
  servicioId: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  estado: EstadoTurno;
  notas?: string;
}