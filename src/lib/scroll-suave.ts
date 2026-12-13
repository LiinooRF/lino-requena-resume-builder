import type Lenis from "lenis";

// Instancia de Lenis viva mientras el CV esta montado. Si no hay (o el
// usuario prefiere menos movimiento), todo cae a scroll nativo suave.
let instancia: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instancia = l;
};

export const scrollSuave = (destino: string | number) => {
  if (instancia) {
    instancia.scrollTo(destino as string, {
      offset: typeof destino === "string" ? -84 : 0,
    });
    return;
  }
  if (typeof destino === "number") {
    window.scrollTo({ top: destino, behavior: "smooth" });
    return;
  }
  document
    .querySelector(destino)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};
