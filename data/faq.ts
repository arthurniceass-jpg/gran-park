export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "Aceitamos dinheiro, PIX, cartão de débito e crédito. Para mensalistas, o pagamento pode ser feito via PIX ou transferência bancária.",
  },
  {
    question: "Preciso agendar a lavagem do meu carro?",
    answer:
      "O agendamento não é obrigatório, mas recomendamos para garantir atendimento rápido. Você pode agendar pelo nosso WhatsApp.",
  },
  {
    question: "O estacionamento é seguro?",
    answer:
      "Sim. Contamos com monitoramento por câmeras, equipe de vigilância e controle de acesso. Seu veículo fica protegido durante toda a permanência.",
  },
  {
    question: "E se chover durante a lavagem?",
    answer:
      "Nosso espaço de lavagem é coberto. Caso as condições climáticas impeçam o serviço externo, reagendamos sem custo adicional.",
  },
  {
    question: "Aceitam motos no estacionamento?",
    answer:
      "Sim, temos vagas específicas para motocicletas com preço diferenciado. Entre em contato pelo WhatsApp para saber os valores.",
  },
  {
    question: "Como funciona o plano mensalista?",
    answer:
      "O mensalista tem direito a vaga garantida com acesso ilimitado durante o horário de funcionamento. O pagamento é feito no início de cada mês e inclui descontos nos serviços de lavagem.",
  },
];
