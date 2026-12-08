export type DalenActionIcon = "scan" | "arrowUp" | "arrowDown" | "network";

export const dalenShowcaseModel = {
  accountLabel: "Conta Dalen",
  greeting: "Olá, Lucas",
  balance: {
    label: "Saldo em conta",
    address: "dln1q9v8...7x4k",
    amount: "12.480,50",
    fiat: "≈ R$ 34.945,40 BRL",
    change: "+2,4% hoje",
    send: "Enviar",
    receive: "Receber",
  },
  quickActions: [
    { id: "pay", label: "Pagar QR", icon: "scan" },
    { id: "transfer", label: "Transferir", icon: "arrowUp" },
    { id: "deposit", label: "Depositar", icon: "arrowDown" },
    { id: "network", label: "Rede", icon: "network" },
  ] satisfies readonly { id: string; label: string; icon: DalenActionIcon }[],
  credit: {
    title: "Crédito",
    action: "Ver detalhes",
    cardsTitle: "Meus cartões",
    cardsDescription: "Físico e virtual · 2 ativos",
    invoiceLabel: "Fatura atual",
    invoiceStatus: "Aberta",
    invoiceAmount: "443,14",
    invoiceFiat: "≈ R$ 1.240,80 BRL",
    availableLabel: "Limite disponível",
    availableAmount: "1.699,71",
    closingDate: "Fecha 03 Dez",
  },
  statement: {
    title: "Extrato",
    action: "Ver completo",
  },
} as const;
