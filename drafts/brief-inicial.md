# Brief inicial — Turnera Peluquería

> Notas crudas para /sdd-refine. No es el input.md final.

## Contexto del negocio

Peluquería de barrio, 2 peluqueros, atiende por turno.
Hoy gestionan los turnos por WhatsApp y una libreta física.
Problemas: doble reserva, olvidos, no pueden ver la agenda del día de un vistazo.

## Qué queremos

- Que los clientes puedan reservar un turno online (sin login)
- Que la peluquería vea los turnos del día por peluquero
- Que se pueda cancelar un turno
- Que no se pisen dos turnos del mismo peluquero al mismo horario

## Flujos principales

1. Cliente reserva turno → elige servicio, peluquero, día y hora → confirma
2. Peluquero ve su agenda del día → lista de turnos por hora
3. Turno se puede cancelar (por el cliente o por la peluquería)

## Restricciones (fuera de scope v1)

- Sin login
- Sin pagos online
- Sin notificaciones por WhatsApp
- Slots de 30 minutos fijos (no dinámicos por servicio)

## Servicios disponibles

- Corte de cabello: 30 min — $3.500
- Coloración completa: 90 min — $12.000
- Corte + barba: 45 min — $5.000

## Horario de atención

Lunes a sábado, 9:00 a 19:00. Domingo: cerrado.

## Stack

Next.js 14, TypeScript, Tailwind, Vitest, pnpm. Deploy en Vercel.
