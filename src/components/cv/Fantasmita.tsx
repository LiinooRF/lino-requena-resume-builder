import { useEffect, useRef } from "react";

// Fantasmita pixel-art del CV: respira, parpadea, mira al cursor con las
// pupilas y celebra el clic con un brinco y confetti. Comportamiento
// inspirado en la mascota de dadi.build (breathe/eyeblink/cheer); el dibujo
// es propio y va en canvas, como el resto de la pagina. Respeta
// prefers-reduced-motion (cuadro quieto) y no existe en el PDF.
const CELDA = 4;
const COLS = 16;
const FILAS = 20; // 16 de cuerpo + margen para el brinco y el confetti
const W = COLS * CELDA;
const H = FILAS * CELDA;

// cuerpo base: cupula redonda + falda de dientes (1 fila de muescas)
const CUERPO: string[] = [
  "....########....",
  "..############..",
  ".##############.",
  ".##############.",
  "################",
  "################",
  "################",
  "################",
  "################",
  "################",
  "################",
  "################",
  "################",
  "################",
  "################",
  "###.####.####.##",
];

type Confeti = { x: number; y: number; vx: number; vy: number; vida: number };

const Fantasmita = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let cursorX = 0.5; // 0..1 respecto al viewport
    let cursorY = 0.5;
    let blinkHasta = 0;
    let felizHasta = 0;
    let hopInicio = 0;
    const confeti: Confeti[] = [];

    const alCursor = (e: PointerEvent) => {
      cursorX = e.clientX / window.innerWidth;
      cursorY = e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", alCursor);

    const celebrar = () => {
      const ahora = performance.now();
      felizHasta = ahora + 750;
      hopInicio = ahora;
      for (let i = 0; i < 7; i++) {
        confeti.push({
          x: COLS / 2 + (Math.random() * 8 - 4),
          y: 4,
          vx: Math.random() * 0.14 - 0.07,
          vy: -(0.08 + Math.random() * 0.1),
          vida: 1,
        });
      }
    };
    cv.addEventListener("pointerdown", celebrar);

    const dibujo = (ahora: number) => {
      const tinta = "#151310";
      const verde = "#25d366";

      // sobre la losa verde del footer, el cuerpo pasa a tinta y los ojos
      // a crema para no desaparecer en el verde
      const caja = cv.getBoundingClientRect();
      const bajo = document.elementFromPoint(
        caja.left + caja.width / 2,
        caja.top + caja.height / 2
      );
      const enLosa = !!(bajo && bajo.closest(".cv-footer-slab"));
      const cCuerpo = enLosa ? tinta : verde;
      const cOjo = enLosa ? "#f0eade" : tinta;

      ctx.clearRect(0, 0, W, H);

      // brinco: arco de 500ms
      let salto = 0;
      if (hopInicio && ahora - hopInicio < 500) {
        const p = (ahora - hopInicio) / 500;
        salto = -Math.sin(p * Math.PI) * 3.2;
      }
      // respiracion: bob pixel-perfect de 1 celda
      const bob = reduce
        ? 0
        : Math.round(Math.sin(ahora / 520) * 0.9) * CELDA * 0.5;
      const baseY = 4 + bob + salto;

      // sombra en el piso (peso)
      const sombraEscala = 1 - Math.min(0.3, -salto / 12);
      ctx.fillStyle = "rgba(0,0,0,0.14)";
      ctx.fillRect(
        (COLS / 2) * CELDA - 5 * CELDA * sombraEscala,
        16 * CELDA,
        10 * CELDA * sombraEscala,
        CELDA * 0.6
      );

      // cuerpo
      ctx.fillStyle = cCuerpo;
      CUERPO.forEach((fila, y) => {
        for (let x = 0; x < COLS; x++) {
          if (fila[x] === "#") {
            ctx.fillRect(x * CELDA, baseY * CELDA + y * CELDA, CELDA, CELDA);
          }
        }
      });

      // ojos: miran hacia el cursor (pupila desplazada 1 celda)
      const feliz = ahora < felizHasta;
      const parpado = ahora < blinkHasta;
      const dx = Math.max(-1, Math.min(1, Math.round((cursorX - 0.72) * 3)));
      const dy = Math.max(-1, Math.min(1, Math.round((cursorY - 0.45) * 3)));
      const ojoY = (baseY + 5) * CELDA;
      ctx.fillStyle = cOjo;
      [4, 10].forEach((ox) => {
        if (feliz) {
          // arcos felices ^^
          ctx.fillRect((ox - 1) * CELDA, ojoY + 2 * CELDA, CELDA, CELDA);
          ctx.fillRect(ox * CELDA, ojoY + CELDA, CELDA, CELDA);
          ctx.fillRect((ox + 1) * CELDA, ojoY + 2 * CELDA, CELDA, CELDA);
        } else if (parpado) {
          ctx.fillRect(ox * CELDA, ojoY + 2 * CELDA, 2 * CELDA, Math.ceil(CELDA * 0.8));
        } else {
          ctx.fillRect((ox + dx) * CELDA, ojoY + dy * CELDA, 2 * CELDA, 3 * CELDA);
        }
      });

      // boca
      if (feliz) {
        ctx.fillRect(6 * CELDA, (baseY + 10) * CELDA, 4 * CELDA, 2 * CELDA);
      } else {
        ctx.fillRect(7 * CELDA, (baseY + 10) * CELDA, 2 * CELDA, CELDA);
      }

      // confetti pixel
      for (let i = confeti.length - 1; i >= 0; i--) {
        const c = confeti[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.012;
        c.vida -= 0.016;
        if (c.vida <= 0) {
          confeti.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.min(1, c.vida * 1.6);
        ctx.fillStyle = i % 2 ? cCuerpo : cOjo;
        ctx.fillRect(
          Math.round(c.x) * CELDA,
          Math.round(c.y) * CELDA,
          CELDA,
          CELDA
        );
        ctx.globalAlpha = 1;
      }

      if (!reduce) {
        // programa el proximo parpadeo
        if (ahora > blinkHasta && Math.random() < 0.004) {
          blinkHasta = ahora + 130;
        }
        raf = requestAnimationFrame(dibujo);
      }
    };

    raf = requestAnimationFrame(dibujo);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", alCursor);
      cv.removeEventListener("pointerdown", celebrar);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      width={W}
      height={H}
      className="cv-fantasmita"
      aria-hidden="true"
      title="¿y si lo tocas?"
    />
  );
};

export default Fantasmita;
