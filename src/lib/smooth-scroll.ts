import Lenis from "lenis";

export function smoothScrollTo(
  target: string | HTMLElement,
  lenis?: Lenis | null,
  offset = 0,
) {
  const el =
    typeof target === "string" ? document.getElementById(target) : target;
  if (!el) return;

  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.2 });
    return;
  }

  el.scrollIntoView({ behavior: "smooth" });
}

// Lenis sobre um elemento com overflow: anima o scrollTop nativo (barra continua funcional).
// autoRaf: true porque a instância manual não é dirigida pelo rAF do ReactLenis raiz.
export function createElementLenis(element: HTMLElement) {
  const lenis = new Lenis({
    wrapper: element,
    content: element,
    smoothWheel: true,
    duration: 1.2,
    autoRaf: true,
  });
  lenis.start();
  return lenis;
}