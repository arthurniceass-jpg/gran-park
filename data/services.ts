export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  whatsappMessage: string;
}

export const services: Service[] = [
  {
    id: "estacionamento",
    icon: "Car",
    title: "Estacionamento",
    description:
      "Vagas para mensalistas, diaristas e por hora avulsa. Ambiente monitorado com segurança 24 horas no coração do centro de Recife.",
    whatsappMessage:
      "Olá! Vim pelo site da Gran Park e gostaria de saber mais sobre o estacionamento.",
  },
  {
    id: "lavagem",
    icon: "Droplets",
    title: "Lavagem Automotiva",
    description:
      "Lavagem simples, completa, polimento e higienização interna. Deixe seu carro impecável enquanto resolve seus compromissos no centro.",
    whatsappMessage:
      "Olá! Vim pelo site da Gran Park e gostaria de saber mais sobre os serviços de lavagem.",
  },
  {
    id: "combo",
    icon: "ShieldCheck",
    title: "Combo Estaciona + Lava",
    description:
      "Estacione e aproveite para lavar seu carro com condições especiais. Praticidade para quem precisa de tudo em um só lugar.",
    whatsappMessage:
      "Olá! Vim pelo site da Gran Park e tenho interesse no combo estacionamento + lavagem.",
  },
];
