import { useEffect, useRef, useState } from "react";

type Msg = { de: "user" | "iaxti"; texto: string };

// Copy aprobado: transcripcion exacta de la demo de IAxTi.
const MENSAJES: Msg[] = [
  { de: "user", texto: "Hola, hacen revisión técnica? Tengo una e-bike" },
  {
    de: "iaxti",
    texto:
      "Sí. Revisión técnica e-bike: $34.990, incluye lavado y ajuste de frenos. Esta semana tengo jueves 10:15 o viernes 16:00",
  },
  { de: "user", texto: "Jueves mejor" },
  {
    de: "iaxti",
    texto:
      "Listo, agendada para el jueves a las 10:15. Te llega la confirmación por acá y un recordatorio la mañana anterior",
  },
];

const TYPING_MS = 700; // "escribiendo..." antes de cada burbuja
const RESPIRO_MS = 420; // pausa tras asentar cada burbuja

// Las burbujas viven SIEMPRE en el DOM: la clase `on` solo enciende la
// transicion al entrar al viewport. Asi, al imprimir (el PDF se genera
// imprimiendo esta pagina sin scroll) el CSS de print las muestra todas
// como transcripcion estatica.
const ChatDemo = () => {
  const marcoRef = useRef<HTMLDivElement>(null);
  const [visibles, setVisibles] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = marcoRef.current;
    if (!el) return;
    const timers: number[] = [];

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // En movil (todo apilado, scroll rapido) la demo se muestra completa
        // de una vez: la secuencia larga deja el marco vacio y parece bug.
        if (window.matchMedia("(max-width: 767px)").matches) {
          setVisibles(MENSAJES.length);
          return;
        }
        let t = 0;
        MENSAJES.forEach((_, i) => {
          timers.push(window.setTimeout(() => setTyping(true), t));
          t += TYPING_MS;
          timers.push(
            window.setTimeout(() => {
              setTyping(false);
              setVisibles(i + 1);
            }, t)
          );
          t += RESPIRO_MS;
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -5% 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <div ref={marcoRef} className="cv-chat">
      <div className="cv-chat-header">
        <span className="cv-mono">IAxTi · Demo</span>
        <span className="cv-dot" aria-hidden="true" />
      </div>

      <div className="cv-chat-body">
        {MENSAJES.map((m, i) => (
          <div
            key={i}
            className={`cv-bubble ${
              m.de === "user" ? "cv-bubble-in" : "cv-bubble-ia"
            } ${i < visibles ? "on" : ""}`}
          >
            {m.texto}
          </div>
        ))}
        {typing && (
          <div className="cv-typing" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatDemo;
