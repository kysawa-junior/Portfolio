import type { ShowcaseIconName } from "../SaaeShowcase/icons";

export type DoravaProductArt =
  | "headphones"
  | "watch"
  | "sneaker"
  | "backpack"
  | "home"
  | "beauty"
  | "sport";

export const doravaShowcaseFullModel = {
  labels: {
    splash: "Splashscreen",
    auth: "Autenticação",
    home: "Home",
    product: "Detalhes do Produto",
    categories: "Categorias",
    profile: "Perfil",
    settings: "Configurações",
  },
  home: {
    greeting: "Olá, Mariana",
    address: "Rua das Acácias, 240",
    search: "Buscar produtos na Dorava...",
    offer: "Ofertas Relâmpago",
    timer: "02:14:38",
    discount: "Até 60% OFF",
    shipping: "Frete grátis no app acima de R$ 79,00",
  },
  products: [
    {
      id: "headphones",
      art: "headphones",
      name: "Fone Bluetooth Pro ANC",
      cardName: "FONE BLUETOOTH PRO ANC",
      price: "R$189,90",
      oldPrice: "R$299,00",
      sold: "2,4k",
      rating: 5,
    },
    {
      id: "watch",
      art: "watch",
      name: "Smartwatch Dorava Fit",
      cardName: "SMARTWATCH DORAVA FIT",
      price: "R$249,90",
      oldPrice: "R$349,00",
      sold: "1,8k",
      rating: 5,
    },
    {
      id: "sneaker",
      art: "sneaker",
      name: "Tênis Casual Urban",
      cardName: "TÊNIS CASUAL URBAN",
      price: "R$159,90",
      oldPrice: "R$219,00",
      sold: "3,1k",
      rating: 4,
    },
    {
      id: "backpack",
      art: "backpack",
      name: "Mochila Tech 20L",
      cardName: "MOCHILA TECH 20L",
      price: "R$129,90",
      oldPrice: "R$179,00",
      sold: "980",
      rating: 4,
    },
  ] satisfies readonly {
    id: string;
    art: DoravaProductArt;
    name: string;
    cardName: string;
    price: string;
    oldPrice: string;
    sold: string;
    rating: number;
  }[],
  product: {
    category: "Áudio • Dorava Tech",
    sold: "2,4k vendidos",
    title: "Fone Bluetooth Pro ANC",
    rating: "4.9",
    reviews: "(412 avaliações)",
    price: "R$ 189,90",
    oldPrice: "R$ 299,00",
    installments: "em até 10x de R$ 18,99 sem juros",
    pix: "R$ 179,90 no Pix (5% OFF)",
    colors: ["Preto", "Prata", "Areia"],
    highlights: [
      "Cancelamento ativo de ruído (ANC) até 42 dB",
      "Bateria de até 40 horas com estojo USB-C",
      "Bluetooth 5.3 multiponto e baixa latência",
      "Resistência à água e suor IPX5",
    ],
  },
  categories: [
    { name: "Eletrônicos", count: "1.240 itens", art: "headphones" },
    { name: "Moda & Tênis", count: "2.890 itens", art: "sneaker" },
    { name: "Casa & Cozinha", count: "1.650 itens", art: "home" },
    { name: "Beleza & Saúde", count: "940 itens", art: "beauty" },
    { name: "Esporte & Lazer", count: "780 itens", art: "sport" },
    { name: "Mochilas & Tech", count: "620 itens", art: "backpack" },
  ] satisfies readonly { name: string; count: string; art: DoravaProductArt }[],
  popularSearches: ["Fones ANC", "Smartwatches", "Tênis Urban", "Mochilas", "Skincare", "Cafeteiras"],
  profile: {
    initials: "MS",
    name: "Mariana Silva",
    membership: "Clube Dorava Ouro • 480 pts",
    status: "Frete grátis ativo • Desde 2024",
    email: "mariana.silva@email.com",
    phone: "(11) 99841-2034",
    address: "Rua das Acácias, 240 — Centro",
    addressDetail: "Principal • Entrega expressa disponível",
    payment: "Mastercard •••• 4821 e Pix",
  },
  notificationSettings: [
    { title: "Alertas de pedidos", description: "Atualizações de envio e entrega", icon: "bell", enabled: true },
    { title: "Ofertas e cupons", description: "Promoções relâmpago e descontos", icon: "receipt", enabled: true },
    { title: "Novidades da Dorava", description: "Lançamentos e coleções exclusivas", icon: "info", enabled: false },
  ] satisfies readonly {
    title: string;
    description: string;
    icon: ShowcaseIconName;
    enabled: boolean;
  }[],
} as const;
