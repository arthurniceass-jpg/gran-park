"use client";

import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const navItems = [
  { label: "Serviços", href: "#servicos" },
  { label: "Preços", href: "#precos" },
  { label: "Localização", href: "#localizacao" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 glass transition-all duration-300 ${
        scrolled
          ? "bg-[#0d1117]/95 shadow-[0_2px_20px_rgba(0,0,0,0.5)] border-b border-brand/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="font-heading text-[1.6rem] tracking-wider text-white">
            GRAN <span className="text-brand">PARK</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground/70 transition-all duration-300 hover:text-brand"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappLink("Olá! Vim pelo site da Gran Park e tenho interesse.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-whatsapp-shadow inline-flex items-center gap-2 bg-green-cta px-5 py-2.5 text-[0.82rem] font-bold text-white transition-all duration-300 hover:bg-green-hover"
            >
              <MessageCircle className="h-4 w-4" />
              Fale no WhatsApp
            </a>
          </nav>

          <button
            className="text-foreground md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="glass border-t border-brand/10 bg-[#0d1117]/95 md:hidden">
          <nav className="flex flex-col gap-1 px-6 py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-foreground/70 transition-all duration-300 hover:bg-brand/10 hover:text-brand"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappLink("Olá! Vim pelo site da Gran Park e tenho interesse.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-whatsapp-shadow mt-2 inline-flex items-center justify-center gap-2 bg-green-cta px-5 py-2.5 text-[0.82rem] font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Fale no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
