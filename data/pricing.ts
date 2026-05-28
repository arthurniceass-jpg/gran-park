export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  highlight?: boolean;
  features: string[];
  whatsappMessage: string;
}

export const plans: PricingPlan[] = [
  {
    id: "hora",
    name: "Hora Avulsa",
    price: "R$ 10",
    period: "por hora",
    features: [
      "Entrada e saída flexível",
      "Vigilância 24h",
      "Vaga coberta",
    ],
    whatsappMessage:
      "Olá! Vim pelo site da Gran Park e gostaria de saber mais sobre o estacionamento por hora.",
  },
  {
    id: "diaria",
    name: "Diária",
    price: "R$ 25",
    period: "por dia",
    highlight: true,
    features: [
      "Estacione o dia inteiro",
      "Vigilância 24h",
      "Vaga coberta",
      "Desconto na lavagem",
    ],
    whatsappMessage:
      "Olá! Vim pelo site da Gran Park e gostaria de saber mais sobre a diária.",
  },
  {
    id: "mensalista",
    name: "Mensalista",
    price: "R$ 250",
    period: "por mês",
    features: [
      "Vaga garantida",
      "Acesso ilimitado",
      "Vigilância 24h",
      "Vaga coberta",
      "Desconto exclusivo na lavagem",
    ],
    whatsappMessage:
      "Olá! Vim pelo site da Gran Park e gostaria de saber mais sobre o plano mensalista.",
  },
  {
    id: "lavagem-simples",
    name: "Lavagem Simples",
    price: "R$ 35",
    period: "por lavagem",
    features: [
      "Lavagem externa",
      "Secagem completa",
      "Limpeza dos vidros",
    ],
    whatsappMessage:
      "Olá! Vim pelo site da Gran Park e gostaria de agendar uma lavagem simples.",
  },
  {
    id: "lavagem-completa",
    name: "Lavagem Completa",
    price: "R$ 70",
    period: "por lavagem",
    highlight: true,
    features: [
      "Lavagem externa e interna",
      "Aspiração completa",
      "Hidratação dos plásticos",
      "Limpeza dos vidros",
    ],
    whatsappMessage:
      "Olá! Vim pelo site da Gran Park e gostaria de agendar uma lavagem completa.",
  },
  {
    id: "polimento",
    name: "Polimento",
    price: "R$ 150",
    period: "por serviço",
    features: [
      "Polimento técnico",
      "Remoção de riscos leves",
      "Brilho espelhado",
      "Proteção da pintura",
    ],
    whatsappMessage:
      "Olá! Vim pelo site da Gran Park e gostaria de saber mais sobre o serviço de polimento.",
  },
];
