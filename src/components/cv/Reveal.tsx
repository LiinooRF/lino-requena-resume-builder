import { useEffect, useRef } from "react";

// Mismo patron que useScrollReveal/RevealSection de CurriculumPage:
// IntersectionObserver que enciende una clase la primera vez que el bloque
// entra al viewport. Aqui la clase es `on` y los estilos viven en index.css
// bajo `.cv-interactive .cv-reveal` (fade + rise). En print el CSS fuerza
// el estado final, asi que el reveal nunca depende del scroll.
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("on");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export const RevealSection = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`cv-reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};
