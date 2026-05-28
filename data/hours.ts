export interface DaySchedule {
  day: string;
  hours: string;
}

export const schedule: DaySchedule[] = [
  { day: "Segunda-feira", hours: "06:00 - 20:00" },
  { day: "Terça-feira", hours: "06:00 - 20:00" },
  { day: "Quarta-feira", hours: "06:00 - 20:00" },
  { day: "Quinta-feira", hours: "06:00 - 20:00" },
  { day: "Sexta-feira", hours: "06:00 - 20:00" },
  { day: "Sábado", hours: "06:00 - 18:00" },
  { day: "Domingo", hours: "Fechado" },
];

export const shortSchedule = "Seg a Sex: 06h - 20h | Sáb: 06h - 18h";
