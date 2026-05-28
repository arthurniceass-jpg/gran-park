import { Phone, MapPin, Camera, Clock } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { shortSchedule } from "@/data/hours";

export default function Footer() {
  const phone = process.env.NEXT_PUBLIC_PHONE_DISPLAY;
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL;

  return (
    <footer id="contato" className="border-t border-brand/10 bg-[#0d1117] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          <div>
            <span className="font-heading text-2xl tracking-wider text-white">
              GRAN <span className="text-brand">PARK</span>
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#8b9ea0] sm:mt-4">
              Estacionamento seguro e lava-jato completo no centro de Recife.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Endereço
            </h3>
            <div className="mt-3 flex items-start gap-2.5 text-sm text-[#8b9ea0] sm:mt-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand/60" />
              <span>
                {process.env.NEXT_PUBLIC_ADDRESS_STREET},{" "}
                {process.env.NEXT_PUBLIC_ADDRESS_NEIGHBORHOOD},{" "}
                {process.env.NEXT_PUBLIC_ADDRESS_CITY}/
                {process.env.NEXT_PUBLIC_ADDRESS_STATE},{" "}
                CEP {process.env.NEXT_PUBLIC_ADDRESS_POSTAL}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contato
            </h3>
            <div className="mt-3 space-y-3 sm:mt-4">
              <a
                href={`tel:+${whatsapp}`}
                className="flex items-center gap-2.5 text-sm text-[#8b9ea0] transition-all duration-300 hover:text-brand"
              >
                <Phone className="h-4 w-4 text-brand/60" />
                {phone}
              </a>
              <a
                href={whatsappLink("Olá! Vim pelo site da Gran Park e tenho interesse.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-[#8b9ea0] transition-all duration-300 hover:text-brand"
              >
                <Phone className="h-4 w-4 text-brand/60" />
                WhatsApp
              </a>
              {instagram && (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-[#8b9ea0] transition-all duration-300 hover:text-brand"
                >
                  <Camera className="h-4 w-4 text-brand/60" />
                  Instagram
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Horário
            </h3>
            <div className="mt-3 flex items-start gap-2.5 text-sm text-[#8b9ea0] sm:mt-4">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand/60" />
              <span>{shortSchedule}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-brand/10 pt-6 text-center text-xs text-[#8b9ea0] sm:mt-12 sm:pt-8">
          &copy; {new Date().getFullYear()} Gran Park Estacionamento. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
