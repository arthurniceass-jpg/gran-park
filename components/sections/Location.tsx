"use client";

import { MapPin, Navigation } from "lucide-react";
import { useInView } from "@/lib/useInView";

const landmarks = [
  "Mercado de São José",
  "Basílica de Nossa Senhora da Penha",
  "Pátio de São Pedro",
];

const mapEmbedUrl =
  "https://www.google.com/maps?q=Rua+da+Concordia,+610-A,+S%C3%A3o+Jos%C3%A9,+Recife,+PE+50020-050&output=embed";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Rua+da+Concordia+610-A+S%C3%A3o+Jos%C3%A9+Recife+PE+50020-050";

export default function Location() {
  const { ref, inView } = useInView();

  return (
    <section id="localizacao" ref={ref} className="bg-[#161b22] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div
          className={`flex flex-col items-center text-center ${
            inView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="section-tag">Onde estamos</span>
          <h2 className="font-heading text-3xl tracking-wider text-white sm:text-4xl md:text-5xl">
            LOCALIZAÇÃO
          </h2>
          <p className="mx-auto mt-3 max-w-[640px] text-sm leading-[1.7] text-[#8b9ea0] sm:mt-4 sm:text-[1.05rem]">
            Fácil acesso no coração do centro histórico de Recife.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-2 lg:gap-8">
          <div
            className={`card-premium flex flex-col justify-center border border-brand/10 bg-[#0d1117] p-6 sm:p-10 ${
              inView ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <div>
                <p className="text-base font-bold text-white sm:text-lg">
                  {process.env.NEXT_PUBLIC_ADDRESS_STREET}
                </p>
                <p className="mt-1 text-sm text-[#8b9ea0]">
                  {process.env.NEXT_PUBLIC_ADDRESS_NEIGHBORHOOD},{" "}
                  {process.env.NEXT_PUBLIC_ADDRESS_CITY}/
                  {process.env.NEXT_PUBLIC_ADDRESS_STATE}
                </p>
                <p className="text-sm text-[#8b9ea0]">
                  CEP {process.env.NEXT_PUBLIC_ADDRESS_POSTAL}
                </p>
              </div>
            </div>

            <div className="mt-6 sm:mt-8">
              <h3 className="section-tag">Pontos de referência</h3>
              <ul className="mt-1 space-y-2.5">
                {landmarks.map((l) => (
                  <li
                    key={l}
                    className="flex items-center gap-2.5 text-sm text-[#8b9ea0]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-brand/60" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-cta-shadow mt-6 inline-flex w-full items-center justify-center gap-2 bg-brand px-5 py-2.5 text-sm font-bold text-[#0d1117] transition-all duration-300 hover:bg-brand-dark sm:mt-8 sm:w-fit sm:px-6 sm:py-3"
            >
              <Navigation className="h-4 w-4" />
              Como chegar
            </a>
          </div>

          <div
            className={`card-premium overflow-hidden ${
              inView ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: "200ms" }}
          >
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "300px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização do Gran Park Estacionamento no Google Maps"
              className="sm:min-h-[400px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
