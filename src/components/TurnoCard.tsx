import type { Turno, EstadoTurno } from "@/lib/types";

const estadoStyles: Record<EstadoTurno, string> = {
  pendiente: "bg-yellow-100 text-yellow-800",
  confirmado: "bg-green-100 text-green-800",
  completado: "bg-gray-100 text-gray-600",
  cancelado: "bg-red-100 text-red-700",
};

interface TurnoCardProps {
  turno: Turno;
  clienteNombre: string;
  peluqueroNombre: string;
  servicioNombre: string;
}

export default function TurnoCard({
  turno,
  clienteNombre,
  peluqueroNombre,
  servicioNombre,
}: TurnoCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-gray-900">{clienteNombre}</p>
          <p className="text-sm text-gray-500">{servicioNombre}</p>
        </div>
        <span
          className={`rounded-full px-2 py-1 text-xs font-medium ${estadoStyles[turno.estado]}`}
        >
          {turno.estado}
        </span>
      </div>
      <div className="mt-2 text-sm text-gray-600">
        <p>{turno.fecha} · {turno.horaInicio}–{turno.horaFin}</p>
        <p>Peluquero/a: {peluqueroNombre}</p>
      </div>
    </div>
  );
}