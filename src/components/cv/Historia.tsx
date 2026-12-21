import { RevealSection } from "./Reveal";

const FLYER = "/flyer-track-n8n.jpg";
const GITHUB = "https://github.com/LiinooRF";
const LINKEDIN = "https://www.linkedin.com/in/liinoo/";

type Hito = {
  anio: string;
  titulo: string;
  detalle: string;
  tag: string;
  flyer?: boolean;
  hoy?: boolean;
};

const HITOS: Hito[] = [
  {
    anio: "Antes",
    titulo: "Minecraft",
    detalle:
      "Me gustaba jugar Minecraft: mundos que se arman bloque a bloque, con reglas que no se doblan. Ahí empezó lo de construir cosas que quedan de pie.",
    tag: "Origen",
  },
  {
    anio: "2022",
    titulo: "Desarrollo Web Full Stack",
    detalle:
      "Coderhouse. Mi primer título formal: de scripts sueltos a proyectos enteros.",
    tag: "Formación",
  },
  {
    anio: "2025",
    titulo: "Independiente",
    detalle:
      "Proyectos de punta a punta para pymes: bots de WhatsApp y Telegram, automatizaciones, landings y los primeros servidores propios.",
    tag: "Independiente",
  },
  {
    anio: "2026",
    titulo: "Automatización e infraestructura · Agencia Palena",
    detalle:
      "Con el equipo automatizo la operación de los clientes con n8n e IA, conecto su CRM con WhatsApp y otras APIs, hago landings de captación y mantengo los servidores donde corre todo: Linux, Docker, despliegues y monitoreo.",
    tag: "Agencia",
  },
  {
    anio: "2026",
    titulo: "Líder de Track · CITT Duoc UC",
    detalle:
      "Diseñé y dicté el track de Automatización con n8n + IA: clases, material propio y proyectos acompañados.",
    tag: "Docencia",
    flyer: true,
  },
  {
    anio: "HOY",
    titulo: "Cofundador · VoxTi Labs",
    detalle:
      "IAxTi, VoxIA y SentryCore en producción, infraestructura propia y Meta Tech Provider.",
    tag: "VoxTi Labs",
    hoy: true,
  },
];

// Libro mayor vertical: el año a la izquierda en mono, la historia al
// centro, la categoría en mono a la derecha. Sin arrastres ni scroll
// horizontal.
const Historia = () => (
  <section id="historia" className="cv-section">
    <div className="max-w-6xl mx-auto px-6">
      <RevealSection>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="cv-kicker">
              <span className="cv-num">03</span>
            </p>
            <h2 className="cv-titulo cv-display">Mi historia</h2>
          </div>
          <p className="flex gap-6">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-link"
            >
              GitHub →
            </a>
            {LINKEDIN && (
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="cv-link"
              >
                LinkedIn →
              </a>
            )}
          </p>
        </div>
      </RevealSection>

      <RevealSection className="mt-10">
        <ol className="cv-linea">
          {HITOS.map((h, i) => (
            <li key={i} className={`cv-hito-row ${h.hoy ? "cv-hito-hoy" : ""}`}>
              <p className={`cv-anio cv-mono ${h.hoy ? "cv-anio-hoy" : ""}`}>
                {h.anio}
              </p>
              <div>
                <h3 className="cv-hito-titulo">{h.titulo}</h3>
                <p className="cv-hito-detalle">{h.detalle}</p>
                {h.flyer && (
                  <a
                    href={FLYER}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cv-flyer"
                  >
                    <img
                      src={FLYER}
                      alt="Flyer del track de Automatización con n8n + IA"
                    />
                    <span className="cv-caption cv-mono">Flyer del track</span>
                  </a>
                )}
              </div>
              <p className="cv-hito-tag cv-mono">{h.tag}</p>
            </li>
          ))}
        </ol>
      </RevealSection>

      <RevealSection className="mt-10">
        <div className="cv-edu">
          <p>Ingeniería Informática · Duoc UC — 2º año en curso</p>
          <p>Desarrollo Web Full Stack · Coderhouse · 2022</p>
        </div>
      </RevealSection>
    </div>
  </section>
);

export default Historia;
