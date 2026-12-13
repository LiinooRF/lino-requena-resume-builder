import metaTechProvider from "@/assets/meta-tech-provider.png";
import metaTechProviderBlanco from "@/assets/meta-tech-provider-blanco.png";
import { RevealSection } from "./Reveal";

const QueHago = () => (
  <section id="que-hago" className="cv-section">
    <div className="max-w-6xl mx-auto px-6">
      <RevealSection>
        <p className="cv-kicker">
          <span className="cv-num">01</span>
        </p>
        <h2 className="cv-titulo cv-display">Qué hago</h2>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-10 lg:gap-16 items-start mt-10">
          <div>
            <p className="cv-lead">
              Desarrollo productos completos: del problema del cliente al
              sistema funcionando y al servidor donde corre. En VoxTi Labs
              hicimos IAxTi, VoxIA y SentryCore, tres productos hoy en
              producción con clientes reales. Además de escribir el código,
              levanto la infraestructura: VPS y servidores dedicados, Docker,
              CI/CD, Cloudflare y monitoreo. Meta Tech Provider verificado.
            </p>

            <p className="cv-objetivo cv-print-hide">
              <span className="cv-objetivo-tag cv-mono">Hacia dónde voy</span>
              DevOps pro. Ya administro los servidores donde vive todo; el plan
              es llegar a sostener sistemas grandes — y que nada se caiga a las
              3 de la mañana.
            </p>
          </div>

          <figure className="cv-card p-6">
            {/* El sello tiene dos versiones: la de texto oscuro para el modo
                claro y el PDF; la blanca con el badge azul para el modo
                oscuro. CSS decide cuál se ve según el tema. */}
            <img
              src={metaTechProviderBlanco}
              alt="Meta Tech Provider verificado"
              className="cv-meta-img cv-meta-img-dark w-full h-auto"
            />
            <img
              src={metaTechProvider}
              alt="Meta Tech Provider verificado"
              className="cv-meta-img cv-meta-img-light w-full h-auto"
            />
            <figcaption className="cv-caption cv-mono mt-4">
              Proveedor tecnológico acreditado por Meta para integrar WhatsApp
              Business API de forma oficial
            </figcaption>
          </figure>
        </div>
      </RevealSection>
    </div>
  </section>
);

export default QueHago;
