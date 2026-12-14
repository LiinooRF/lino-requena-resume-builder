import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import PixelScene from "./PixelScene";
import Banderas from "./Banderas";
import Luciernagas from "./Luciernagas";

// Las palabras del chip rotan en pantalla. En el PDF queda la frase completa
// (el chip se oculta y entra un span de impresión) y con
// prefers-reduced-motion no rotan.
const CHIP = [
  "productos que venden solos",
  "bots que atienden solos",
  "flujos de leads de punta a punta",
  "infra que no se cae",
];

const GITHUB = "https://github.com/LiinooRF";
const LINKEDIN = "https://www.linkedin.com/in/liinoo/";

const Hero = () => {
  const [chip, setChip] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setChip((v) => (v + 1) % CHIP.length), 2600);
    return () => window.clearInterval(t);
  }, []);

  return (
    <header className="cv-hero min-h-[86vh] flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-8 w-full">
          <p className="cv-status cv-mono">
            Hola, soy
            <span className="cv-print-show"> · Santiago, Chile</span>
          </p>

          <h1 className="cv-hero-h1 cv-display">
            <span className="cv-hero-word">Lino</span>{" "}
            <span className="cv-hero-word cv-hero-word-2">Requena.</span>
          </h1>

          <p className="cv-hero-chip-line cv-display">
            Construyo{" "}
            <span className="cv-hero-chip cv-print-hide" key={chip}>
              {CHIP[chip]}
            </span>
            <span className="cv-print-show">productos que atienden y venden solos</span>
          </p>

          <p className="cv-hero-sub">
            Venezolano en Chile. Desarrollador de software especializado en
            agentes de IA y workflows, y cofundador de VoxTi Labs. Hago IAxTi,
            VoxIA y SentryCore.{" "}
            <span className="cv-print-hide">Voy con todo hacia DevOps.</span>
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-8 cv-print-hide">
            <a href="/cv-lino-requena.pdf" download className="cv-btn cv-btn-primary">
              Descargar CV · PDF
            </a>
            <a href="#productos" className="cv-btn cv-btn-ghost">
              Ver los productos
            </a>
          </div>

          {/* Botones de redes, con nombre y grandes. El correo jamás va en
              el HTML: el sobre lleva a la sección de contacto. */}
          <div className="cv-social cv-print-hide">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-social-btn"
            >
              <Github className="w-5 h-5" aria-hidden="true" />
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-social-btn"
            >
              <Linkedin className="w-5 h-5" aria-hidden="true" />
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href="#contacto" className="cv-social-btn">
              <Mail className="w-5 h-5" aria-hidden="true" />
              Correo
            </a>
          </div>

          <p className="cv-meta-row cv-mono">
            3 productos en producción · 1 app en Google Play · Meta Tech Provider
          </p>
        </div>
      </div>

      {/* Santiago al anochecer y las dos banderas ondeando, dibujados por
          codigo. Fuera del PDF (allí manda el texto). */}
      <div className="cv-escena-wrap relative w-full cv-print-hide">
        <PixelScene />
        <Banderas />
        <Luciernagas />
      </div>
    </header>
  );
};

export default Hero;
