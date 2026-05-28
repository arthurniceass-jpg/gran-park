"use client";

import Image from "next/image";
import { whatsappLink } from "@/lib/whatsapp";
import { useInView } from "@/lib/useInView";

export default function Hero() {
  const { ref, inView } = useInView();

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <Image
        src="/hero-bg.jpg"
        alt="Polimento automotivo profissional no Gran Park Estacionamento"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1117]/60 via-[#0d1117]/70 to-[#0d1117]/95" />

      <div
        className={`relative z-10 mx-auto max-w-[900px] px-4 pt-20 text-center sm:px-6 ${
          inView ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        <span className="section-tag">Estacionamento e Lava-Jato</span>

        <h1
          className="font-heading leading-[1.1] tracking-wider text-white"
          style={{ fontSize: "clamp(1.8rem, 5vw, 4rem)" }}
        >
          GRAN PARK
          <br />
          <span className="text-brand">ESTACIONAMENTO</span>
        </h1>

        <p className="mx-auto mt-4 max-w-[640px] text-sm leading-[1.7] text-[#8b9ea0] sm:mt-5 sm:text-[1.05rem]">
          Estacionamento seguro e lava-jato completo no coração do centro de Recife.
          Próximo ao Mercado de São José e Pátio de São Pedro.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4">
          <a
            href={whatsappLink("Olá! Vim pelo site da Gran Park e gostaria de reservar uma vaga.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-cta-shadow inline-flex w-full items-center justify-center bg-brand px-6 py-3 text-[0.85rem] font-bold text-[#0d1117] transition-all duration-300 hover:bg-brand-dark sm:w-auto sm:px-8 sm:py-3.5 sm:text-[0.9rem]"
          >
            Reservar vaga
          </a>
          <a
            href="#servicos"
            className="btn-pill inline-flex w-full items-center justify-center border border-white/20 px-6 py-3 text-[0.85rem] font-medium text-white transition-all duration-300 hover:border-brand/40 hover:bg-brand/10 sm:w-auto sm:px-8 sm:py-3.5 sm:text-[0.9rem]"
          >
            Ver serviços
          </a>
        </div>
      </div>
    </section>
  );
}
