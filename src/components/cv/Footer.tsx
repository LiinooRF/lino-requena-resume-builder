import { ArrowUp, Github, Linkedin } from "lucide-react";
import { useSantiagoClock } from "@/hooks/useSantiagoClock";
import { scrollSuave } from "@/lib/scroll-suave";

const NAV = [
  ["Qué hago", "#que-hago"],
  ["Productos", "#productos"],
  ["Historia", "#historia"],
  ["Proyectos", "#proyectos"],
  ["Stack", "#stack"],
];

const GITHUB = "https://github.com/LiinooRF";
const LINKEDIN = "https://www.linkedin.com/in/liinoo/";

// Losa verde monumental: el CTA gigante, el sticker giratorio asomado al
// borde y el nombre recortado por el fin de la página. En el PDF nada de
// esto existe: entra un pie de pagina de una linea (cv-print-block).
const Footer = () => {
  const hora = useSantiagoClock();

  return (
    <footer className="cv-footer">
      <div className="cv-footer-slab cv-print-hide">
        <span className="cv-sticker" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <defs>
              <path
                id="cv-sticker-arco"
                d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
              />
            </defs>
            <circle cx="60" cy="60" r="59" fill="#f0eade" />
            <circle cx="60" cy="60" r="15" fill="#151310" />
            <rect x="56" y="56" width="8" height="8" fill="#25d366" />
            <text className="cv-sticker-text">
              <textPath href="#cv-sticker-arco">
                HECHO EN CHILE · CÓDIGO Y SERVIDORES ·
              </textPath>
            </text>
          </svg>
        </span>

        <div className="cv-footer-slab-in">
          <div className="cv-footer-top">
            <div className="cv-footer-cta-zone">
              <p className="cv-footer-cta cv-display">
                ¿Construimos
                <br />
                algo juntos?
              </p>
              <a href="#contacto" className="cv-footer-btn">
                Escríbeme <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="cv-footer-cols">
              <div>
                <p className="cv-footer-col-h cv-mono">Navegar</p>
                {NAV.map(([texto, href]) => (
                  <a key={href} href={href} className="cv-footer-link">
                    {texto}
                  </a>
                ))}
              </div>
              <div>
                <p className="cv-footer-col-h cv-mono">En la red</p>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-footer-link cv-footer-pill"
                >
                  <Github className="w-[18px] h-[18px]" aria-hidden="true" />
                  GitHub ↗
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-footer-link cv-footer-pill"
                >
                  <Linkedin className="w-[18px] h-[18px]" aria-hidden="true" />
                  LinkedIn ↗
                </a>
                <p className="cv-footer-reloj cv-mono">Son las {hora} en Santiago</p>
              </div>
            </div>
          </div>

          <div className="cv-footer-bar cv-mono">
            <p>© 2026 Lino Requena</p>
            <p>Diseñado y programado por mí. Sin plantillas.</p>
            <button
              type="button"
              className="cv-footer-arriba"
              onClick={() => scrollSuave(0)}
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              Arriba
            </button>
          </div>
        </div>

        <div className="cv-footer-giant-wrap">
          <p className="cv-footer-giant cv-display" aria-hidden="true">
            LINO
          </p>
        </div>
      </div>

      <div className="cv-print-block">
        <p className="cv-footer-line">Diseñado y programado por mí. Sin plantillas.</p>
        <p className="cv-caption cv-mono mt-2">© 2026 Lino Requena · liinoo.tech</p>
      </div>
    </footer>
  );
};

export default Footer;
