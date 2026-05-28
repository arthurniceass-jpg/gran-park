"use client";

import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { useInView } from "@/lib/useInView";

export default function Testimonials() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="bg-[#161b22] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div
          className={`flex flex-col items-center text-center ${
            inView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="section-tag">Depoimentos</span>
          <h2 className="font-heading text-3xl tracking-wider text-white sm:text-4xl md:text-5xl">
            O QUE DIZEM NOSSOS CLIENTES
          </h2>
          <p className="mx-auto mt-3 max-w-[640px] text-sm leading-[1.7] text-[#8b9ea0] sm:mt-4 sm:text-[1.05rem]">
            A confiança dos nossos clientes é o nosso maior patrimônio.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`card-premium flex flex-col border border-brand/10 bg-[#0d1117] p-5 sm:p-8 ${
                inView ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <Quote className="mb-3 h-6 w-6 text-brand/30 sm:mb-4 sm:h-7 sm:w-7" />
              <p className="flex-1 text-sm leading-[1.8] text-foreground/80">
                {t.text}
              </p>
              <div className="mt-5 border-t border-brand/10 pt-4 sm:mt-6 sm:pt-5">
                <p className="text-sm font-bold text-white">{t.name}</p>
                <p className="text-xs text-[#8b9ea0]">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
