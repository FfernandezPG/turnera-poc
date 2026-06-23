import TurnoCard from "@/components/TurnoCard";
import { turnos, clientes, peluqueros, servicios } from "@/lib/mock-data";

export default function TurnosPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900">Turnos</h1>
      <p className="mt-1 text-sm text-gray-500">
        {turnos.length} turno(s) registrado(s)
      </p>
      <div className="mt-6 flex flex-col gap-3">
        {turnos.map((turno) => {
          const cliente = clientes.find((c) => c.id === turno.clienteId);
          const peluquero = peluqueros.find((p) => p.id === turno.peluqueroId);
          const servicio = servicios.find((s) => s.id === turno.servicioId);
          return (
            <TurnoCard
              key={turno.id}
              turno={turno}
              clienteNombre={cliente?.nombre ?? "Desconocido"}
              peluqueroNombre={peluquero?.nombre ?? "Desconocido"}
              servicioNombre={servicio?.nombre ?? "Desconocido"}
            />
          );
        })}
      </div>
    </main>
  );
}