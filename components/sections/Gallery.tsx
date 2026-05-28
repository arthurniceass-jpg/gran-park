"use client";

import Image from "next/image";
import { ShieldCheck, Users, MapPin, Sparkles } from "lucide-react";
import { differentials } from "@/data/differentials";
import { useInView } from "@/lib/useInView";

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck,
  Users,
  MapPin,
  Sparkles,
};

export default function Gallery() {
  const { ref, inView } = useInView();

  return (
    <section id="galeria" ref={ref} className="bg-[#0d1117] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div
            className={`flex flex-col ${
              inView ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            <span className="section-tag">Por que nos escolher</span>

            <h2
              className="font-heading leading-[1.1] tracking-wider text-white"
              style={{ fontSize: "clamp(1.6rem, 4vw, 2.8rem)" }}
            >
              Excelência em cada
              <br />
              <span className="text-brand">detalhe</span>
            </h2>

            <p className="mt-4 text-sm leading-[1.7] text-[#8b9ea0] sm:mt-5 sm:max-w-[540px] sm:text-[1.05rem]">
              O Gran Park é referência em estacionamento e estética automotiva
              no centro de Recife. Nossa equipe é treinada para entregar o mais
              alto padrão de qualidade e segurança.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:gap-5">
              {differentials.map((item, i) => {
                const Icon = iconMap[item.icon];
                return (
                  <div
                    key={item.title}
                    className={`card-premium flex items-start gap-4 border border-brand/10 bg-[#161b22] p-4 sm:gap-5 sm:p-6 ${
                      inView ? "animate-fade-in-up" : "opacity-0"
                    }`}
                    style={{ animationDelay: `${(i + 1) * 150}ms` }}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 sm:h-12 sm:w-12">
                      {Icon && <Icon className="h-5 w-5 text-brand sm:h-6 sm:w-6" />}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#8b9ea0] sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={`relative order-first lg:order-last ${
              inView ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: "300ms" }}
          >
            <div className="card-premium overflow-hidden">
              <Image
                src="/detalhe.jpg"
                alt="Higienização interna profissional no Gran Park Estacionamento"
                width={1200}
                height={1200}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div
              className="absolute -top-3 right-3 z-10 rounded-xl border border-brand/20 bg-[#161b22] px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)] sm:-top-4 sm:right-4 sm:rounded-2xl sm:px-6 sm:py-4 lg:-right-6"
            >
              <p className="font-heading text-2xl tracking-wider text-brand sm:text-3xl">#1</p>
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.1em] text-[#8b9ea0] sm:text-[0.7rem]">
                Estacionamento e lava-jato
                <br />
                no centro de Recife
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
