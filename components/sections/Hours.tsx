"use client";

import { Clock } from "lucide-react";
import { schedule } from "@/data/hours";
import { useInView } from "@/lib/useInView";

export default function Hours() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="bg-[#0d1117] py-16 sm:py-24">
      <div className="mx-auto max-w-[700px] px-4 sm:px-6">
        <div
          className={`flex flex-col items-center text-center ${
            inView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="section-tag">Funcionamento</span>
          <h2 className="font-heading text-3xl tracking-wider text-white sm:text-4xl md:text-5xl">
            HORÁRIO DE FUNCIONAMENTO
          </h2>
        </div>

        <div
          className={`card-premium mt-8 overflow-hidden border border-brand/10 bg-[#161b22] sm:mt-12 ${
            inView ? "animate-fade-in-up" : "opacity-0"
          }`}
          style={{ animationDelay: "150ms" }}
        >
          <table className="w-full">
            <tbody>
              {schedule.map((item, i) => (
                <tr
                  key={item.day}
                  className={`transition-colors duration-200 hover:bg-brand/5 ${
                    i % 2 === 0 ? "bg-[#161b22]" : "bg-[#0d1117]/40"
                  }`}
                >
                  <td className="px-4 py-3 text-sm font-semibold text-white sm:px-8 sm:py-4">
                    {item.day}
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-[#8b9ea0] sm:px-8 sm:py-4">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="hidden h-3.5 w-3.5 text-brand/60 sm:inline-block" />
                      {item.hours}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
