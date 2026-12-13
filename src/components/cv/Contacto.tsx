import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { RevealSection } from "./Reveal";
import { useSantiagoClock } from "@/hooks/useSantiagoClock";

// El correo NUNCA va en el HTML estatico (lo cosechan bots). Vive armado por
// piezas en JS y aparece recien con un clic. El PDF lo revela generar-pdf.mjs
// justo antes de imprimir.
const EMAIL = ["linitoo", "icloud.com"].join("@");
const WHATSAPP = ["https://wa.me/569", "3702", "9093"].join("");

const Contacto = () => {
  const hora = useSantiagoClock();
  const [copiado, setCopiado] = useState(false);
  const [revelado, setRevelado] = useState(false);
  const [waVisible, setWaVisible] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Contextos sin clipboard: el mailto de al lado sigue siendo el camino.
    }
    setCopiado(true);
    window.setTimeout(() => setCopiado(false), 1500);
  };

  return (
    <section id="contacto" className="cv-section">
      <div className="max-w-6xl mx-auto px-6">
        <RevealSection>
          <p className="cv-kicker">
            <span className="cv-num">06</span>
          </p>
          <h2 className="cv-titulo cv-display">Hablemos</h2>

          <p className="cv-lead mt-10 max-w-2xl">
            Para trabajo, proyectos o una conversación sobre automatizaciones,
            escribime:
          </p>

          {/* En pantalla el objetivo vive en la sección 01 («Hacia dónde
              voy»); el papel lo lee aquí, donde hay espacio. */}
          <p className="cv-objetivo cv-print-show">
            <span className="cv-objetivo-tag cv-mono">Hacia dónde voy</span>
            DevOps pro. Ya administro los servidores donde vive todo; el plan es
            llegar a sostener sistemas grandes — y que nada se caiga a las 3 de
            la mañana.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            {revelado ? (
              <a href={`mailto:${EMAIL}`} className="cv-email cv-mono">
                {EMAIL}
              </a>
            ) : (
              <button
                type="button"
                className="cv-btn cv-btn-ghost"
                onClick={() => setRevelado(true)}
              >
                Mostrar correo
              </button>
            )}
            <button
              type="button"
              onClick={copiar}
              className="cv-btn cv-btn-ghost cv-btn-sm cv-print-hide"
            >
              {copiado ? (
                <Check className="w-4 h-4 cv-ok" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              Copiar
            </button>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-8">
            {waVisible ? (
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="cv-link"
              >
                WhatsApp →
              </a>
            ) : (
              <button
                type="button"
                className="cv-link"
                onClick={() => setWaVisible(true)}
              >
                Mostrar WhatsApp
              </button>
            )}
            <a
              href="https://github.com/LiinooRF"
              target="_blank"
              rel="noopener noreferrer"
              className="cv-link"
            >
              GitHub →
            </a>
            <a
              href="https://www.linkedin.com/in/liinoo/"
              target="_blank"
              rel="noopener noreferrer"
              className="cv-link"
            >
              LinkedIn →
            </a>
          </div>

          <p className="cv-caption cv-mono mt-10">
            Santiago, Chile<span className="cv-print-hide"> · {hora}</span>
          </p>
        </RevealSection>
      </div>
    </section>
  );
};

export default Contacto;
