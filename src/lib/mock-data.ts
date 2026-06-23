import type { Cliente, Peluquero, Servicio, Turno } from "./types";

export const clientes: Cliente[] = [
  { id: "c1", nombre: "Ana García", telefono: "1155667788" },
  { id: "c2", nombre: "Carlos Ruiz", telefono: "1144556677", email: "carlos@email.com" },
  { id: "c3", nombre: "María López", telefono: "1133445566" },
];

export const peluqueros: Peluquero[] = [
  { id: "p1", nombre: "Lucía Fernández", especialidades: ["corte", "color"] },
  { id: "p2", nombre: "Martín Sosa", especialidades: ["corte", "barba"] },
];

export const servicios: Servicio[] = [
  { id: "s1", nombre: "Corte de cabello", duracionMinutos: 30, precioARS: 3500 },
  { id: "s2", nombre: "Coloración completa", duracionMinutos: 90, precioARS: 12000 },
  { id: "s3", nombre: "Corte + barba", duracionMinutos: 45, precioARS: 5000 },
];

export const turnos: Turno[] = [
  {
    id: "t1",
    clienteId: "c1",
    peluqueroId: "p1",
    servicioId: "s1",
    fecha: "2026-06-25",
    horaInicio: "10:00",
    horaFin: "10:30",
    estado: "confirmado",
  },
  {
    id: "t2",
    clienteId: "c2",
    peluqueroId: "p2",
    servicioId: "s3",
    fecha: "2026-06-25",
    horaInicio: "11:00",
    horaFin: "11:45",
    estado: "pendiente",
  },
  {
    id: "t3",
    clienteId: "c3",
    peluqueroId: "p1",
    servicioId: "s2",
    fecha: "2026-06-26",
    horaInicio: "14:00",
    horaFin: "15:30",
    estado: "pendiente",
  },
];
