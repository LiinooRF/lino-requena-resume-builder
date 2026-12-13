import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import CVNav from "@/components/cv/CVNav";
import Hero from "@/components/cv/Hero";
import QueHago from "@/components/cv/QueHago";
import Productos from "@/components/cv/Productos";
import Historia from "@/components/cv/Historia";
import Proyectos from "@/components/cv/Proyectos";
import Stack from "@/components/cv/Stack";
import Contacto from "@/components/cv/Contacto";
import Footer from "@/components/cv/Footer";
import Marquee from "@/components/cv/Marquee";
import Fantasmita from "@/components/cv/Fantasmita";
import { setLenis, scrollSuave } from "@/lib/scroll-suave";

const InteractiveCV = () => {
  // Scroll con inercia (Lenis) y anclas enrutadas por el mismo motor.
  // Con prefers-reduced-motion no se instancia nada: scroll nativo.
  useEffect(() => {
    const html = document.documentElement;
    html.style.scrollBehavior = "smooth";

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const lenis = new Lenis({ duration: 1.05, autoRaf: true });
      setLenis(lenis);
    }

    // Todos los enlaces internos (#ancla) pasan por scrollSuave, con el
    // offset de la navbar fija.
    const alClic = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const destino = document.querySelector(href);
      if (!destino) return;
      e.preventDefault();
      scrollSuave(href);
    };
    document.addEventListener("click", alClic);

    return () => {
      document.removeEventListener("click", alClic);
      setLenis(null);
      html.style.scrollBehavior = "";
    };
  }, []);

  return (
    <div className="cv-interactive">
      <CVNav />
      <main>
        <Hero />
        <Marquee />
        <QueHago />
        <Productos />
        <Historia />
        <Proyectos />
        <Stack />
        <Contacto />
      </main>
      <Footer />
      <Fantasmita />
    </div>
  );
};

export default InteractiveCV;
