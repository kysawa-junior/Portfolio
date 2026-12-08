import type { Project } from "./types";

export const projects: Project[] = [
  {
    layout: "saae",
    name: "SAAE",
    category: "App Mobile de Água & Saneamento",
    description:
      "Aplicativo mobile para serviços de água e saneamento: faturas, consumo, solicitações e comunicados. Lógica compartilhada entre Android e iOS com Kotlin Multiplatform.",
    stack: ["Kotlin Multiplatform", "Jetpack Compose", "SwiftUI", "Ktor"],
  },
  {
    layout: "lienne",
    name: "Lienne",
    category: "AI Workspace",
    description:
      "Workspace de IA multiplataforma com terminal integrado e harness próprio. Construído com Kotlin e Compose, utilizando AI SDK interno 100% Kotlin.",
    stack: ["Kotlin", "Compose", "AI SDK"],
  },
  {
    layout: "dalen",
    name: "Dorava",
    category: "App Mobile de E-Commerce",
    description:
      "Aplicativo mobile de e-commerce multiplataforma, com Flutter e backend em Spring.",
    stack: ["TypeScript", "Kotlin", "Dart", "React", "Flutter", "Spring"],
  },
  {
    layout: "dorava",
    name: "Dalen",
    category: "Blockchain & Mobile Wallet",
    description:
      "Rede blockchain em devnet baseada no consenso DPCA e no ativo DLN, com carteira Android para transferências, pagamentos via QR e consulta da rede.",
    stack: ["Kotlin/Native", "DPCA", "Kotlin Multiplatform", "Android"],
  },
];
