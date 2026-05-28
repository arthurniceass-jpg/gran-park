"use client";

import { Check } from "lucide-react";
import { plans } from "@/data/pricing";
import { whatsappLink } from "@/lib/whatsapp";
import { useInView } from "@/lib/useInView";

const parkingPlans = plans.filter((p) =>
  ["hora", "diaria", "mensalista"].includes(p.id)
);
const washPlans = plans.filter((p) =>
  ["lavagem-simples", "lavagem-completa", "polimento"].includes(p.id)
);

function PlanCard({
  plan,
  index,
  inView,
}: {
  plan: (typeof plans)[number];
  index: number;
  inView: boolean;
}) {
  return (
    <div
      className={`card-premium flex flex-col border border-brand/10 bg-[#161b22] p-5 sm:p-8 ${
        inView ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <h3 className="text-base font-bold text-white sm:text-lg">{plan.name}</h3>
      <div className="mt-3 sm:mt-4">
        <span className="font-heading text-3xl tracking-wider text-brand sm:text-4xl">
          {plan.price}
        </span>
        <span className="ml-2 text-xs text-[#8b9ea0] sm:text-sm">{plan.period}</span>
      </div>
      <ul className="mt-4 flex-1 space-y-2.5 sm:mt-6 sm:space-y-3">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2 text-sm text-foreground/80"
          >
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            {feature}
          </li>
        ))}
      </ul>
      <a
        href={whatsappLink(plan.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-pill btn-cta-shadow mt-6 inline-flex w-full items-center justify-center bg-brand px-6 py-2.5 text-sm font-bold text-[#0d1117] transition-all duration-300 hover:bg-brand-dark sm:mt-8 sm:py-3"
      >
        Contratar
      </a>
    </div>
  );
}

export default function Pricing() {
  const { ref, inView } = useInView();

  return (
    <section id="precos" ref={ref} className="bg-[#161b22] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div
          className={`flex flex-col items-center text-center ${
            inView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="section-tag">Tabela de valores</span>
          <h2 className="font-heading text-3xl tracking-wider text-white sm:text-4xl md:text-5xl">
            PREÇOS E PLANOS
          </h2>
          <p className="mx-auto mt-3 max-w-[640px] text-sm leading-[1.7] text-[#8b9ea0] sm:mt-4 sm:text-[1.05rem]">
            Valores acessíveis para estacionamento e lavagem. Escolha o plano ideal para você.
          </p>
        </div>

        <h3
          className={`mt-10 text-center font-heading text-xl tracking-wider text-white/80 sm:mt-14 sm:text-2xl ${
            inView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          ESTACIONAMENTO
        </h3>
        <div className="mt-4 grid gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {parkingPlans.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} index={i} inView={inView} />
          ))}
        </div>

        <h3
          className={`mt-12 text-center font-heading text-xl tracking-wider text-white/80 sm:mt-16 sm:text-2xl ${
            inView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          LAVA-JATO
        </h3>
        <div className="mt-4 grid gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {washPlans.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} index={i + 3} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
