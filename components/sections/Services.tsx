"use client";

import { Car, Droplets, ShieldCheck } from "lucide-react";
import { services } from "@/data/services";
import { whatsappLink } from "@/lib/whatsapp";
import { useInView } from "@/lib/useInView";

const iconMap: Record<string, React.ElementType> = {
  Car,
  Droplets,
  ShieldCheck,
};

export default function Services() {
  const { ref, inView } = useInView();

  return (
    <section id="servicos" ref={ref} className="bg-[#0d1117] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div
          className={`flex flex-col items-center text-center ${
            inView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="section-tag">O que oferecemos</span>
          <h2 className="font-heading text-3xl tracking-wider text-white sm:text-4xl md:text-5xl">
            NOSSOS SERVIÇOS
          </h2>
          <p className="mx-auto mt-3 max-w-[640px] text-sm leading-[1.7] text-[#8b9ea0] sm:mt-4 sm:text-[1.05rem]">
            Tudo o que seu carro precisa em um só lugar, no centro de Recife.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className={`card-premium flex flex-col items-center border border-brand/10 bg-[#161b22] p-6 text-center sm:p-10 ${
                  inView ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${i * 150}ms` }}
              >
                {Icon && (
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 sm:mb-5 sm:h-16 sm:w-16">
                    <Icon className="h-7 w-7 text-brand sm:h-8 sm:w-8" />
                  </div>
                )}
                <h3 className="text-lg font-bold text-white sm:text-xl">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8b9ea0] sm:mt-3">
                  {service.description}
                </p>
                <a
                  href={whatsappLink(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill mt-5 inline-flex items-center border border-brand/30 px-5 py-2 text-sm font-semibold text-brand transition-all duration-300 hover:bg-brand/10 sm:mt-7 sm:px-6 sm:py-2.5"
                >
                  Saiba mais
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
