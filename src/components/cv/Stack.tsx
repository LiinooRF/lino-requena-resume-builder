import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { RevealSection } from "./Reveal";

const GRUPOS: { label: string; clase: string; items: string[] }[] = [
  {
    label: "Infraestructura",
    clase: "cv-stack-inf",
    items: [
      "VPS",
      "Docker",
      "Dokploy",
      "CI/CD",
      "Nginx",
      "Traefik",
      "Cloudflare",
      "Vercel",
      "AWS",
      "Linux",
    ],
  },
  {
    label: "IA y agentes",
    clase: "cv-stack-ia",
    items: [
      "Vercel AI SDK",
      "Gemini ADK",
      "OpenRouter",
      "n8n",
      "Agentes LLM",
      "Voz automatizada",
      "Prompting aplicado",
    ],
  },
  {
    label: "Observabilidad",
    clase: "cv-stack-obs",
    items: ["Sentry", "Grafana", "Monitoreo y alertas", "Healthchecks"],
  },
  {
    label: "Bases de datos",
    clase: "cv-stack-db",
    items: ["PostgreSQL", "Oracle", "SQL Server", "Redis", "Supabase"],
  },
  {
    label: "Lenguajes",
    clase: "cv-stack-lang",
    items: [
      "TypeScript",
      "Node.js",
      "React",
      "Python",
      "Java",
      "Tailwind CSS",
    ],
  },
  {
    label: "Integraciones",
    clase: "cv-stack-int",
    items: [
      "WhatsApp Business API",
      "APIs de Meta",
      "Telegram",
      "Chatwoot",
      "Pipedrive",
      "Mailgun",
      "Resend",
      "Brevo",
    ],
  },
  {
    label: "Web y ads",
    clase: "cv-stack-web",
    items: ["SEO", "AEO", "Meta Ads (Instagram/Facebook)", "WordPress", "HTML/CSS"],
  },
];

// Caida calma, sin rebote: tween con ease de asentamiento y offset alto y
// distinto por chip. Al entrar la seccion al viewport, todo cae y queda
// quieto. Cada pieza es arrastrable SOLO con puntero fino: en movil el
// drag de touch se peleaba con el scroll y la seccion se trababa.
const ARRASTRE =
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches;

const Chip = ({
  label,
  index,
  enVista,
  constraints,
}: {
  label: string;
  index: number;
  enVista: boolean;
  constraints: React.RefObject<HTMLDivElement>;
}) => {
  const [grab, setGrab] = useState(false);
  const caida = 34 + ((index * 37) % 5) * 18; // entre 34 y 106 px, distinto por chip

  return (
    <motion.div
      className={`cv-chip ${grab ? "dragging" : ""}`}
      initial={{ y: -caida, opacity: 0 }}
      animate={enVista ? { y: 0, opacity: 1 } : undefined}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.035 }}
      drag={ARRASTRE}
      dragConstraints={constraints}
      dragElastic={0.08}
      dragMomentum={false}
      onDragStart={() => setGrab(true)}
      onDragEnd={() => setGrab(false)}
    >
      {label}
    </motion.div>
  );
};

const Stack = () => {
  const seccionRef = useRef<HTMLDivElement>(null);
  const enVista = useInView(seccionRef, { once: true, margin: "-15% 0px" });

  return (
    <section id="stack" className="cv-section">
      <div className="max-w-6xl mx-auto px-6">
        <RevealSection>
          <p className="cv-kicker">
            <span className="cv-num">05</span>
          </p>
          <h2 className="cv-titulo cv-display">Stack</h2>
          <p className="cv-bajada-mono cv-mono">
            <span className="cv-print-hide">Cae al entrar. Arrastrá las piezas.</span>
            <span className="cv-print-show">Lo que uso todos los días.</span>
          </p>
        </RevealSection>

        <div
          ref={seccionRef}
          className="grid md:grid-cols-2 gap-x-12 gap-y-10 mt-10"
        >
          {GRUPOS.map((g, gi) => {
            const base = GRUPOS.slice(0, gi).reduce(
              (n, gg) => n + gg.items.length,
              0
            );
            return (
              <div key={g.label} className={g.clase}>
                <p className="cv-stack-label">{g.label}</p>
                <div className="cv-stack-chips">
                  {g.items.map((item, ii) => (
                    <Chip
                      key={item}
                      label={item}
                      index={base + ii}
                      enVista={enVista}
                      constraints={seccionRef}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stack;
