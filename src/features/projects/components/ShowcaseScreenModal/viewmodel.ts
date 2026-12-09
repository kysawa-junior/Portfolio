"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { createElementLenis } from "@/lib/smooth-scroll";
import { composeScreenCode } from "./composeCode";

export type ShowcaseProject = "saae" | "dalen" | "dorava" | "lienne";
export type ShowcaseScreenVariant = "phone" | "desktop";

export interface ShowcaseScreenSelection {
  layoutId: string;
  label: string;
  content: ReactNode;
  variant: ShowcaseScreenVariant;
  code: string;
  project: ShowcaseProject;
}

export type OpenShowcaseScreen = Omit<
  ShowcaseScreenSelection,
  "code" | "project" | "variant"
> & { variant?: ShowcaseScreenVariant };

const projectNames: Record<ShowcaseProject, string> = {
  saae: "SAAE",
  dalen: "Dalen",
  dorava: "Dorava",
  lienne: "Lienne",
};

function screenNameParts(label: string) {
  return label
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);
}

export function createShowcaseScreenId(
  project: ShowcaseProject,
  label: string,
) {
  const slug = screenNameParts(label).join("-").toLowerCase();
  return `${project}-screen-${slug}`;
}

export function getShowcaseScreenCode(
  project: ShowcaseProject,
  label: string,
) {
  const realCode = composeScreenCode[createShowcaseScreenId(project, label)];
  if (realCode) return realCode;

  const componentName = `${screenNameParts(label)
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join("")}Screen`;

  return `// ${projectNames[project]} · ${label}\n// Exemplo temporário: substitua pelo código real desta tela.\nexport function ${componentName}() {\n  return (\n    <section aria-label="${label}">\n      <h1>${label}</h1>\n    </section>\n  );\n}`;
}

export function useShowcaseScreenModalViewModel(
  selected: ShowcaseScreenSelection | null,
  onClose: () => void,
) {
  const codeRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const element = codeRef.current;
    if (!selected || !element) return;

    const lenis = createElementLenis(element);

    return () => {
      lenis.destroy();
    };
  }, [selected]);

  useEffect(() => {
    if (!selected) return;

    const focusFrame = requestAnimationFrame(() => {
      codeRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable: HTMLElement[] = [codeRef.current].filter(
        (element) => element !== null,
      );
      const currentIndex = focusable.indexOf(
        document.activeElement as HTMLElement,
      );
      const nextIndex = event.shiftKey
        ? currentIndex <= 0
          ? focusable.length - 1
          : currentIndex - 1
        : currentIndex === focusable.length - 1
          ? 0
          : currentIndex + 1;

      event.preventDefault();
      event.stopPropagation();
      focusable[nextIndex]?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document
        .querySelector<HTMLElement>(
          `[data-screen-trigger="${selected.layoutId}"]`,
        )
        ?.focus();
    };
  }, [selected, onClose]);

  return { codeRef };
}
