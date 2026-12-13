import { RevealSection } from "./Reveal";

type Proyecto = { titulo: string; detalle: string; stack: string };

const PROYECTOS: Proyecto[] = [
  {
    titulo: "Flujos de leads · Inmobiliaria Segura",
    detalle:
      "Bot de WhatsApp con IA que atiende, califica y agenda; aviso al broker dentro de la ventana de 24 horas y estadística por broker, día por día.",
    stack: "WhatsApp Business API · Chatwoot · n8n · Pipedrive",
  },
  {
    titulo: "Automatizaciones de CRM · PortalTerreno.com",
    detalle:
      "Automatizaciones sobre Pipedrive y HubSpot que llevan el lead de la primera consulta al cierre, con chatbots que responden teniendo el contexto completo del cliente.",
    stack: "Pipedrive · HubSpot · n8n · WhatsApp Business API",
  },
  {
    titulo: "Landings SEO/AEO · Agencia Palena",
    detalle:
      "Páginas que captan tanto desde Google como desde ChatGPT y Perplexity: llms.txt, datos estructurados y contenido pensado para agentes.",
    stack: "Astro · Schema.org · Vercel",
  },
  {
    titulo: "Infraestructura y observabilidad",
    detalle:
      "Los servidores donde vive todo: VPS y dedicados, Docker, Dokploy, CI/CD y Cloudflare — con Sentry y Grafana vigilando cada despliegue.",
    stack: "Linux · Docker · Dokploy · Sentry · Grafana",
  },
];

const Proyectos = () => (
  <section id="proyectos" className="cv-section cv-band">
    <div className="max-w-6xl mx-auto px-6">
      <RevealSection>
        <p className="cv-kicker">
          <span className="cv-num">04</span>
        </p>
        <h2 className="cv-titulo cv-display">Proyectos</h2>
        <p className="cv-bajada">
          Cosas sueltas que también salieron de estas manos.
        </p>
      </RevealSection>

      {/* expediente de casos: filas con folio, no tarjetas iguales */}
      <div className="mt-10">
        {PROYECTOS.map((p, i) => (
          <RevealSection key={p.titulo} delay={i * 60}>
            <article className="cv-caso">
              <p className="cv-caso-num">C·0{i + 1}</p>
              <div className="min-w-0">
                <h3 className="cv-caso-titulo">{p.titulo}</h3>
                <p className="cv-texto mt-2">{p.detalle}</p>
                <p className="cv-caption cv-mono mt-3">{p.stack}</p>
              </div>
            </article>
          </RevealSection>
        ))}
      </div>
    </div>
  </section>
);

export default Proyectos;
