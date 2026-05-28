export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Carlos Henrique",
    role: "Mensalista há 2 anos",
    text: "Estaciono aqui todos os dias para trabalhar no centro. O atendimento é excelente e nunca tive nenhum problema com meu carro. Recomendo a todos que precisam de estacionamento seguro.",
  },
  {
    id: "2",
    name: "Mariana Silva",
    role: "Cliente do lava-jato",
    text: "Sempre trago meu carro para lavar na Gran Park. O serviço de lavagem completa é impecável, e a praticidade de deixar o carro estacionado enquanto fazem o serviço é um diferencial.",
  },
  {
    id: "3",
    name: "Roberto Nascimento",
    role: "Comerciante local",
    text: "Tenho uma loja aqui perto e indico a Gran Park para todos os meus clientes. Fica numa localização ótima, pertinho do Mercado de São José, e os preços são justos.",
  },
];
