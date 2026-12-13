import { useEffect, useRef } from "react";

// Venezuela y Chile ondeando en pixel-art, dibujadas por código. La onda
// corre por cada bandera (el borde del mástil queda quieto, la punta
// ondea más); el cursor mete brisa cerca de donde pasa y un clic la manda
// entera. Sin dependencias: canvas 2D y una función seno. Decorativo:
// aria-hidden y fuera del PDF.

const COLS = 25;
const FILAS = 14;
const CELDA = 14;
const SEP = 40; // aire entre banderas
const MARGEN = 12;
const W = MARGEN * 2 + COLS * CELDA * 2 + SEP;
const H = FILAS * CELDA + MARGEN * 2 - 8;

// Ocho estrellas de Venezuela: semicírculo sobre la franja azul (filas 5–9).
const ESTRELLAS_VE: Array<[number, number]> = (() => {
  const pts: Array<[number, number]> = [];
  const cx = COLS / 2;
  const cy = 7.4;
  for (let i = 0; i < 8; i++) {
    const a = Math.PI - (Math.PI * i) / 7;
    pts.push([
      Math.round(cx + 4.6 * Math.cos(a)),
      Math.round(cy - 3.4 * Math.sin(a)),
    ]);
  }
  return pts;
})();

// Estrella de Chile: punto de 2×2 celdas en el centro del cantón (a esta
// escala la estrella real se ve como un punto blanco, no como una cruz).
const ESTRELLA_CL: Array<[number, number]> = [
  [3, 2],
  [4, 2],
  [3, 3],
  [4, 3],
];

// Color de la franja por celda, sin contar estrellas: se usa para pintar
// cada columna como barras continuas (sin rajaduras al ondear).
function colorBase(colGlobal: number, fila: number, claro: boolean): string {
  const blanco = claro ? "#ffffff" : "#f0eade";
  const azul = claro ? "#1d50c8" : "#3d64e0";
  if (colGlobal < COLS) {
    // Venezuela: amarillo / azul / rojo en tercios.
    if (fila < 5) return "#ffcc00";
    if (fila < 10) return azul;
    return "#cf142b";
  }
  // Chile: cantón azul, franja blanca y base roja.
  const c = colGlobal - COLS;
  if (fila < 7) return c < 9 ? azul : blanco;
  return "#d52b1e";
}

const Banderas = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    let raf = 0;
    let rafaga = 0; // impulso del clic, decae solo
    let brisa = 0; // fuerza que deja el cursor al pasar, decae solo
    let mouse = { x: -9999, y: -9999 };
    const t0 = performance.now();

    const pinta = (ahora: number) => {
      const t = (ahora - t0) / 1000;
      const claro = document.documentElement.dataset.theme === "light";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      rafaga *= 0.95;
      brisa *= 0.9;

      for (let b = 0; b < 2; b++) {
        const x0 = MARGEN + b * (COLS * CELDA + SEP);
        const fase = b * 1.7;
        for (let col = 0; col < COLS; col++) {
          const avance = col / COLS;
          const ond = Math.sin(t * 2.4 + col * 0.45 + fase) * Math.pow(avance, 1.3) * 7;
          const cx = x0 + col * CELDA + CELDA / 2;
          const dx = mouse.x - cx;
          const ondExtra =
            brisa * 9 * Math.abs(Math.sin(t * 5 + col * 0.6)) * Math.exp(-(dx * dx) / 5200) +
            rafaga * 7 * Math.sin(t * 4.5 - col * 0.55 + fase);
          const dy = mouse.y - (MARGEN + H / 2);
          const cerca = Math.exp(-(dx * dx + dy * dy) / 4200) * brisa;
          const yOff =
            MARGEN + ond + ondExtra * (0.35 + 0.65 * avance) + cerca * 5 * Math.sin(t * 6);

          // la columna entera ondea junta: franjas continuas, sin rajaduras
          const x = x0 + col * CELDA;
          let fila = 0;
          while (fila < FILAS) {
            const color = colorBase(b * COLS + col, fila, claro);
            let fin = fila + 1;
            while (fin < FILAS && colorBase(b * COLS + col, fin, claro) === color) fin++;
            ctx.fillStyle = color;
            ctx.fillRect(x, yOff + fila * CELDA, CELDA - 1, (fin - fila) * CELDA - 1);
            fila = fin;
          }

          // estrellas: celdas blancas puntuales sobre la franja azul
          ctx.fillStyle = claro ? "#ffffff" : "#f0eade";
          for (const [c, f] of b === 0 ? ESTRELLAS_VE : ESTRELLA_CL) {
            if (c === col) ctx.fillRect(x, yOff + f * CELDA, CELDA - 1, CELDA - 1);
          }
        }
      }
      if (!reduce) raf = requestAnimationFrame(pinta);
    };

    if (reduce) pinta(t0 + 500);
    else raf = requestAnimationFrame(pinta);

    const alMover = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * W;
      const ny = ((e.clientY - r.top) / r.height) * H;
      brisa = Math.min(1.4, brisa + Math.hypot(nx - mouse.x, ny - mouse.y) * 0.05);
      mouse = { x: nx, y: ny };
    };
    const alSalir = () => {
      brisa = 0;
    };
    const alClic = () => {
      rafaga = 1;
    };

    canvas.addEventListener("pointermove", alMover);
    canvas.addEventListener("pointerleave", alSalir);
    canvas.addEventListener("pointerdown", alClic);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", alMover);
      canvas.removeEventListener("pointerleave", alSalir);
      canvas.removeEventListener("pointerdown", alClic);
    };
  }, []);

  return (
    <div className="cv-banderas">
      <canvas
        ref={ref}
        style={{ width: "100%", height: "auto", imageRendering: "pixelated" }}
        aria-hidden="true"
      />
      <p className="cv-caption cv-mono">Venezuela → Chile</p>
    </div>
  );
};

export default Banderas;
