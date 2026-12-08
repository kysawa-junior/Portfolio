export type SaaeServiceIcon = "receipt" | "drop" | "home" | "chart";

export const saaeShowcaseModel = {
  greeting: "Olá, Mariana",
  enrollment: "Matrícula 048291-7",
  invoice: {
    label: "Próxima fatura",
    period: "Novembro / 2026",
    amount: "R$ 118,40",
    dueDate: "Vencimento em 10/12/2026",
    primaryAction: "Pagar fatura",
    secondaryAction: "Emitir 2ª via",
  },
  servicesTitle: "Serviços rápidos",
  services: [
    { id: "duplicate", label: "2ª via de conta", icon: "receipt" },
    { id: "leak", label: "Vazamento", icon: "drop" },
    { id: "outage", label: "Falta de água", icon: "home" },
    { id: "history", label: "Histórico", icon: "chart" },
  ] satisfies readonly { id: string; label: string; icon: SaaeServiceIcon }[],
  consumption: {
    title: "Consumo Mensal",
    unit: "em metros cúbicos (m³)",
    action: "Detalhes",
  },
} as const;
