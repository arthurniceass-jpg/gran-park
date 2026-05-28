"use client";

import { ShieldCheck, Droplets, Car, Star, Clock, Sparkles } from "lucide-react";

const items = [
  { icon: ShieldCheck, text: "SEGURANÇA 24 HORAS" },
  { icon: Droplets, text: "LAVAGEM COMPLETA" },
  { icon: Car, text: "VAGAS COBERTAS" },
  { icon: Star, text: "ATENDIMENTO DE QUALIDADE" },
  { icon: Clock, text: "HORÁRIO FLEXÍVEL" },
  { icon: Sparkles, text: "POLIMENTO PROFISSIONAL" },
];

function MarqueeContent() {
  return (
    <>
      {items.map((item) => (
        <span
          key={item.text}
          className="inline-flex shrink-0 items-center gap-2 px-4 sm:gap-3 sm:px-8"
        >
          <item.icon className="h-4 w-4 text-brand sm:h-5 sm:w-5" />
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-white sm:text-sm sm:tracking-[0.12em]">
            {item.text}
          </span>
        </span>
      ))}
    </>
  );
}

export default function MarqueeBanner() {
  return (
    <div className="relative overflow-hidden border-y border-brand/20 bg-brand/10 py-3 sm:py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        <MarqueeContent />
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </div>
  );
}
