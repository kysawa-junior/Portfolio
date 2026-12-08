import { dalenShowcaseModel } from "../DalenShowcase/model";

export const dalenShowcaseFullModel = {
  labels: {
    splash: "Splashscreen",
    home: "Início",
    send: "Enviar DLN",
    receive: "Receber DLN",
    network: "Rede",
    profile: "Perfil",
    receipt: "Comprovante",
    qr: "Pagar QR",
    cards: "Cartões (Visão Geral)",
    card: "Meus cartões",
    limit: "Ajustar limite",
    limitUpdated: "Limite Atualizado",
    createVirtual: "Criar cartão Virtual",
    virtualCreated: "Cartão virtual criado",
    invoice: "Fatura",
    purchase: "Detalhes da compra",
  },
  home: dalenShowcaseModel,
  contacts: [
    { initials: "MS", name: "Marina", tone: "violet" },
    { initials: "JP", name: "João P.", tone: "orchid" },
    { initials: "AC", name: "Ana C.", tone: "green" },
  ],
  networkStats: [
    { label: "Época atual", value: "#482" },
    { label: "Finalidade DPCA", value: "~3,8s" },
    { label: "Oferta máxima", value: "100B" },
    { label: "Pré-mineração", value: "0" },
  ],
  cardTiers: [
    { name: "Black", tone: "black" },
    { name: "Platinum", tone: "platinum" },
    { name: "Gold", tone: "gold" },
  ],
  invoiceChart: [
    { month: "Set", value: 389, height: 64 },
    { month: "Out", value: 612, height: 100 },
    { month: "Nov", value: 443, height: 72 },
    { month: "Dez", value: 95, height: 16 },
    { month: "Jan", value: 0, height: 6 },
  ],
  purchases: [
    { name: "Mercado Central", detail: "Cartão físico · 28 Nov", amount: "185,40", icon: "bag" },
    { name: "Assinatura Cloud", detail: "Cartão virtual · 25 Nov", amount: "42,50", icon: "cloud" },
  ],
} as const;
