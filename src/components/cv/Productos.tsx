import { RevealSection } from "./Reveal";
import ChatDemo from "./ChatDemo";
import { Play } from "lucide-react";
import iaxtiIso from "@/assets/iaxti-isotipo.svg";
import voxtiIso from "@/assets/voxti-isotipo.svg";

const Productos = () => (
  <section id="productos" className="cv-section cv-band">
    <div className="max-w-6xl mx-auto px-6">
      <RevealSection>
        <p className="cv-kicker">
          <span className="cv-num">02</span>
        </p>
        <h2 className="cv-titulo cv-display">Productos</h2>
        <p className="cv-bajada">
          Lo que hicimos en VoxTi Labs y está operando hoy.
        </p>
      </RevealSection>

      {/* IAxTi: la joya. Full-width con la conversacion a la derecha. */}
      <RevealSection className="mt-10">
        <article className="cv-card cv-card-iaxti p-6 sm:p-8">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] gap-8 lg:gap-12 items-center">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src={iaxtiIso}
                  alt=""
                  aria-hidden="true"
                  className="cv-producto-logo"
                />
                <h3 className="cv-producto-titulo">IAxTi</h3>
              </div>
              <p className="cv-texto mt-4">
                Tu propia IA para el WhatsApp del negocio. Le cargas el
                catálogo y la agenda, y ella responde, agenda y te pasa la
                conversación cuando algo se le escapa. Adentro corre una IA de
                verdad — no un chatbot de respuestas fijas — con integración
                oficial de Meta. Un plan: $79.990 + IVA al mes, 500
                conversaciones, prueba de 14 días.
              </p>
              <a
                href="https://iaxti.cl"
                target="_blank"
                rel="noopener noreferrer"
                className="cv-link cv-mono mt-6 inline-block"
              >
                iaxti.cl →
              </a>
            </div>

            <div>
              <ChatDemo />
              <p className="cv-caption cv-mono mt-3 text-center">
                Demo — así atiende IAxTi el WhatsApp de una pyme
              </p>
            </div>
          </div>
        </article>
      </RevealSection>

      {/* VoxIA y SentryCore: compactas, con ritmo propio. */}
      <div className="grid md:grid-cols-2 gap-6 mt-6 items-start">
        <RevealSection delay={80}>
          <article className="cv-card p-6 h-full">
            <div className="flex items-center gap-3">
              <img
                src={voxtiIso}
                alt=""
                aria-hidden="true"
                className="cv-producto-logo"
              />
              <h3 className="cv-producto-titulo">VoxIA</h3>
            </div>
            {/* la voz, dibujada: ecualizador de llamada en curso */}
            <div className="cv-voz cv-print-hide" aria-hidden="true">
              <span className="cv-voz-rec" />
              llamada saliente · en curso
              <span className="cv-voz-barras">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
            <p className="cv-texto mt-4">
              Voz humana automatizada que llama al contacto apenas entra el
              lead. Opera hoy en el 800 100 650 de la Municipalidad de Temuco y
              en una inmobiliaria, con el seguimiento de cada llamada
              sincronizado a su CRM.
            </p>
            <a
              href="https://voxtilabs.cl"
              target="_blank"
              rel="noopener noreferrer"
              className="cv-link cv-mono mt-6 inline-block"
            >
              voxtilabs.cl →
            </a>
          </article>
        </RevealSection>

        <RevealSection delay={160}>
          <article className="cv-card p-6 h-full">
            <h3 className="cv-producto-titulo">SentryCore</h3>
            <p className="cv-texto mt-4">
              Rondas de guardias con NFC y GPS: el guardia acerca el teléfono a
              la etiqueta de cada punto, el recorrido queda registrado y el
              informe con mapa sale solo. App del guardia en Google Play, panel
              del supervisor en el navegador, aislamiento entre empresas en la
              base de datos y alineado con la Ley 21.719.
            </p>
            {/* la ronda, dibujada: el punto verde marcando puntos NFC */}
            <div className="cv-ruta cv-print-hide" aria-hidden="true">
              <span className="cv-ruta-linea" />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <span className="cv-ruta-dot" />
            </div>
            <p className="cv-caption cv-mono mt-2 cv-print-hide">
              ronda en curso · los puntos se marcan acercando el teléfono
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-6">
              <a
                href="https://play.google.com/store/apps/details?id=com.voxtilabs.sentrycore"
                target="_blank"
                rel="noopener noreferrer"
                className="cv-play-badge"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                App en Google Play
              </a>
              <a
                href="https://sentry.voxtilabs.cl"
                target="_blank"
                rel="noopener noreferrer"
                className="cv-link cv-mono inline-block"
              >
                sentry.voxtilabs.cl →
              </a>
            </div>
          </article>
        </RevealSection>
      </div>
    </div>
  </section>
);

export default Productos;
