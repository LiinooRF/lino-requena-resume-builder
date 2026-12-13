import { useEffect, useRef } from "react";

// Escena pixel-art del hero: Santiago al anochecer. La cordillera al fondo,
// la ciudad con ventanas encendidas al pie y los racks de servidores en
// primer plano, con LEDs verdes. Todo se dibuja por codigo en un canvas de
// 320x110 pixeles logicos (el navegador lo escala con image-rendering:
// pixelated), con dither Bayer para las transiciones. Cero imagenes.
//
// La escena es determinista (azar() es un hash, no un random): carga igual
// siempre. Lo unico que se mueve es un LED de un rack que parpadea; con
// prefers-reduced-motion la escena queda estatica.

const ANCHO = 320;
const ALTO = 80;
const HORIZONTE = 44; // linea donde la cordillera se encuentra con la ciudad
const PISO = 62; // base de los edificios

const TONOS_CIELO = ["#151310", "#1b1712", "#231d15", "#2b2318"];

const C = {
  estrella: "#45403a",
  estrellaViva: "#7a7468",
  luna: "#e8e2d4",
  cerroFondo: "#3b3428",
  nieve: "#6a6252",
  cerroFrente: "#292219",
  edificio: "#0f0d0a",
  ventana: "#d9a85c",
  rackMarco: "#3a332a",
  rackCuerpo: "#1e1a15",
  ranura: "#12100c",
  ledVerde: "#25d366",
  ledApagado: "#22402e",
  ledAmbar: "#d9a85c",
};

// Dither ordenado 4x4 (Bayer). Devuelve un umbral 0..0.94 para decidir si un
// pixel toma el tono de arriba o el de abajo en una transicion.
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const trama = (x: number, y: number) => BAYER[y & 3][x & 3] / 16;

// Hash determinista: mismo resultado en cada carga, para estrellas,
// ventanas y rugosidad de los cerros sin estado ni seed externo.
const azar = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

// Rugosidad del borde de los cerros: -1, 0 o +1 por columna.
const ruga = (x: number, k: number) => Math.floor(azar(x * k) * 3) - 1;

const cimaFondo = (x: number) =>
  Math.round(26 - 10 * Math.abs(Math.sin(x * 0.017 + 1.3)) - 4 * Math.sin(x * 0.043 + 4.1)) +
  ruga(x, 1.7);

const cimaFrente = (x: number) =>
  Math.round(36 - 8 * Math.abs(Math.sin(x * 0.024 + 0.6)) - 3 * Math.sin(x * 0.058 + 2.2)) +
  ruga(x + 57, 2.3);

const dibujar = (ctx: CanvasRenderingContext2D, ledEncendido: boolean) => {
  ctx.fillStyle = "#151310";
  ctx.fillRect(0, 0, ANCHO, ALTO);

  // Cielo: degradado anochecer con dither por pixel (Bayer), sin bandas.
  for (let y = 0; y < HORIZONTE; y++) {
    const f = (y / HORIZONTE) * (TONOS_CIELO.length - 1);
    const i = Math.min(Math.floor(f), TONOS_CIELO.length - 2);
    const paso = f - i;
    for (let x = 0; x < ANCHO; x++) {
      ctx.fillStyle = trama(x, y) < paso ? TONOS_CIELO[i + 1] : TONOS_CIELO[i];
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // Estrellas en el tercio alto.
  for (let i = 0; i < 30; i++) {
    const sx = Math.floor(azar(i * 3.1) * ANCHO);
    const sy = Math.floor(azar(i * 7.9) * 16);
    ctx.fillStyle = azar(i * 11.3) < 0.2 ? C.estrellaViva : C.estrella;
    ctx.fillRect(sx, sy, 1, 1);
  }

  // Luna creciente.
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      const adentro = dx * dx + dy * dy <= 8;
      const mordisco = (dx + 2) * (dx + 2) + (dy + 1) * (dy + 1) <= 6;
      if (adentro && !mordisco) {
        ctx.fillStyle = C.luna;
        ctx.fillRect(252 + dx, 9 + dy, 1, 1);
      }
    }
  }

  // Cordillera de atras, con nieve ditherada en las cimas.
  for (let x = 0; x < ANCHO; x++) {
    const cima = Math.max(cimaFondo(x), 6);
    for (let y = cima; y < HORIZONTE; y++) {
      const alturaNieve = (20 - y) / 8;
      ctx.fillStyle = y < 20 && trama(x, y) < alturaNieve ? C.nieve : C.cerroFondo;
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // Cordillera de adelante, mas oscura y baja.
  for (let x = 0; x < ANCHO; x++) {
    const cima = Math.max(cimaFrente(x), 16);
    for (let y = cima; y < HORIZONTE; y++) {
      ctx.fillStyle = C.cerroFrente;
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // Ciudad al pie de los cerros: manzanas con ventanas encendidas dispersas.
  let bx = 0;
  while (bx < ANCHO) {
    const w = 10 + Math.floor(azar(bx * 3.3) * 12);
    const gap = Math.floor(azar(bx * 7.7) * 3);
    const h = 10 + Math.floor(azar(bx * 5.1) * 16);
    const top = PISO - h;
    ctx.fillStyle = C.edificio;
    ctx.fillRect(bx, top, w, h);
    // Antena en algunos edificios.
    if (azar(bx * 9.1) > 0.82) {
      ctx.fillRect(bx + 2, top - 3, 1, 3);
    }
    for (let wy = top + 2; wy < PISO - 1; wy += 3) {
      for (let wx = bx + 2; wx < bx + w - 2; wx += 2) {
        if (azar(wx * 13.7 + wy * 7.3) < 0.1) {
          ctx.fillStyle = C.ventana;
          ctx.fillRect(wx, wy, 1, 1);
        }
      }
    }
    bx += w + gap;
  }

  // Racks de servidores en primer plano: el taller donde vive todo esto.
  const RACK_ANCHO = 30;
  const RACK_ALTO = 20;
  const RACK_Y = ALTO - RACK_ALTO;
  const PASO = 36;
  const INICIO = Math.round((ANCHO - (7 * PASO + RACK_ANCHO)) / 2);

  for (let i = 0; i < 8; i++) {
    const rx = INICIO + i * PASO;
    ctx.fillStyle = C.rackMarco;
    ctx.fillRect(rx, RACK_Y, RACK_ANCHO, RACK_ALTO);
    ctx.fillStyle = C.rackCuerpo;
    ctx.fillRect(rx + 1, RACK_Y + 1, RACK_ANCHO - 2, RACK_ALTO - 2);

    // Bandejas con LEDs: verde la mayoria, ambar alguna, casi siempre apagados.
    for (let sy = RACK_Y + 4; sy < RACK_Y + RACK_ALTO - 2; sy += 4) {
      ctx.fillStyle = C.ranura;
      ctx.fillRect(rx + 2, sy, RACK_ANCHO - 4, 2);
      const r = azar(rx * 1.3 + sy * 3.1);
      if (r < 0.38) {
        ctx.fillStyle = r < 0.09 ? C.ledAmbar : C.ledVerde;
        ctx.fillRect(rx + 3, sy, 1, 1);
      }
    }
  }

  // El LED que respira: mismo pulso que el punto de estado del hero.
  const rxParpadeo = INICIO + 1 * PASO;
  ctx.fillStyle = ledEncendido ? C.ledVerde : C.ledApagado;
  ctx.fillRect(rxParpadeo + 3, RACK_Y + 8, 1, 1);
};

const PixelScene = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let encendido = false;
    dibujar(ctx, encendido);

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (quieto) return;

    const t = window.setInterval(() => {
      encendido = !encendido;
      dibujar(ctx, encendido);
    }, 600);
    return () => window.clearInterval(t);
  }, []);

  return (
    <canvas
      ref={ref}
      width={ANCHO}
      height={ALTO}
      role="img"
      aria-label="Escena pixel art: la cordillera y Santiago al anochecer, con una fila de racks de servidores encendidos en primer plano"
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        imageRendering: "pixelated",
      }}
    />
  );
};

export default PixelScene;
