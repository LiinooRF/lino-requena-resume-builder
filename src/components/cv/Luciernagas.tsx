import { useEffect, useRef } from "react";

// Luciernagas pixel sobre la escena del hero: puntos verdes (y algunas
// brasas ambar) que flotan hacia arriba y huyen del cursor, como el halo
// de particulas que llevan los sitios hechos con canvas en dos capas.
// Aqui la capa es una sola y el vocabulario es pixel: cuadraditos de 1
// celda, sin glow. Canvas en resolucion baja (1 celda = 6 px) con
// image-rendering: pixelated para que muerda con la escena de abajo.
// Decorativo: aria-hidden, fuera del PDF, y con
// prefers-reduced-motion queda un cuadro fijo.

const CELDA = 6; // px CSS por celda logica

type Bicho = {
  x: number; // en celdas
  y: number;
  vx: number; // celdas/s
  fase: number;
  vel: number; // velocidad de parpadeo
  ampl: number; // amplitud del vaiven
  vaiven: number; // frecuencia del vaiven
  brasa: boolean; // ambar (como las ventanas) en vez de verde
};

const Luciernagas = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let cols = 0;
    let filas = 0;
    let bichos: Bicho[] = [];
    let cursorX = -9999;
    let cursorY = -9999;

    const alCursor = (e: PointerEvent) => {
      const caja = cv.getBoundingClientRect();
      cursorX = e.clientX - caja.left;
      cursorY = e.clientY - caja.top;
    };
    const alSalir = () => {
      cursorX = -9999;
      cursorY = -9999;
    };
    window.addEventListener("pointermove", alCursor);
    window.addEventListener("pointerout", alSalir);

    const nacer = (f: number, x?: number, y?: number): Bicho => ({
      x: x ?? Math.random() * cols,
      y: y ?? Math.random() * filas,
      vx: -(2 + Math.random() * 5), // ascienden lento (celdas/s)
      fase: Math.random() * Math.PI * 2,
      vel: 0.8 + Math.random() * 1.6,
      ampl: 1 + Math.random() * 2.2,
      vaiven: 0.4 + Math.random() * 0.7,
      brasa: f % 4 === 3,
    });

    const medir = () => {
      // el rect de la ESCENA (aspect 4:1, igual que PixelScene), no el del
      // bloque completo: las luciernagas son de noche, no salen al crema
      // de las banderas
      const caja = cv.getBoundingClientRect();
      cols = Math.max(1, Math.round(caja.width / CELDA));
      filas = Math.max(1, Math.round(caja.height / CELDA));
      cv.width = cols;
      cv.height = filas;
      const n = Math.round(Math.min(26, Math.max(10, cols / 9)));
      bichos = Array.from({ length: n }, (_, i) => nacer(i));
    };
    medir();
    window.addEventListener("resize", medir);

    const pinta = (t: number, dt: number) => {
      ctx.clearRect(0, 0, cols, filas);
      for (const b of bichos) {
        // parpadeo: destello suave con minimo visible
        const luz = 0.15 + 0.85 * Math.pow(Math.sin(t * b.vel + b.fase), 2);

        // vaiven lateral + ascenso
        const ox = Math.sin(t * b.vaiven + b.fase) * b.ampl;
        let x = b.x + ox;
        let y = b.y;

        // el cursor las espanta (repulsion gaussiana, en px)
        const px = x * CELDA;
        const py = y * CELDA;
        const d = Math.hypot(px - cursorX, py - cursorY);
        if (d < 120 && d > 0.1) {
          const fuerza = (1 - d / 120) * 30 * dt;
          b.x += ((px - cursorX) / d) * (fuerza / CELDA);
          b.y += ((py - cursorY) / d) * (fuerza / CELDA);
          x = b.x + ox;
          y = b.y;
        }

        if (!reduce) {
          b.y += b.vx * dt;
          if (b.y < -2) Object.assign(b, nacer(9, undefined, filas + 2));
          if (b.x < -3) b.x = cols + 2;
          if (b.x > cols + 3) b.x = -2;
        }

        const ix = Math.round(x);
        const iy = Math.round(y);
        if (ix < 0 || ix >= cols || iy < 0 || iy >= filas) continue;

        ctx.globalAlpha = b.brasa ? luz * 0.55 : luz;
        ctx.fillStyle = b.brasa ? "#d9a85c" : "#25d366";
        ctx.fillRect(ix, iy, 1, 1);
        // en el pico del destello, un pixel extra encima (estrella pixel)
        if (luz > 0.92) {
          ctx.globalAlpha = luz * 0.5;
          ctx.fillRect(ix, iy - 1, 1, 1);
          ctx.fillRect(ix + 1, iy, 1, 1);
          ctx.fillRect(ix - 1, iy, 1, 1);
        }
      }
      ctx.globalAlpha = 1;
    };

    if (reduce) {
      pinta(1.2, 0);
      return () => {
        window.removeEventListener("pointermove", alCursor);
        window.removeEventListener("pointerout", alSalir);
        window.removeEventListener("resize", medir);
      };
    }

    let prev = performance.now();
    const frame = (ahora: number) => {
      const dt = Math.min(0.05, (ahora - prev) / 1000);
      prev = ahora;
      pinta(ahora / 1000, dt);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", alCursor);
      window.removeEventListener("pointerout", alSalir);
      window.removeEventListener("resize", medir);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="cv-luciernagas"
      style={{
        imageRendering: "pixelated",
        aspectRatio: "4 / 1",
        height: "auto",
      }}
    />
  );
};

export default Luciernagas;
