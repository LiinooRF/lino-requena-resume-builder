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

    // Tinte de los bordes de iOS: Safari 26 pinta su barra y la zona de la
    // home indicator con el fondo del documento (la meta theme-color ya no
    // le alcanza). Funde ese fondo hacia el verde de la losa en el ultimo
    // viewport de scroll, para que el pie del CV llegue limpio al borde.
    const metaTema = document.querySelector('meta[name="theme-color"]');
    const BASE: Record<string, string> = { dark: "#151310", light: "#f4f1e9" };
    const VERDE = "#25d366";
    const canal = (h: string, i: number) => parseInt(h.slice(i, i + 2), 16);
    const mezcla = (a: string, b: string, t: number) =>
      "#" +
      [1, 3, 5]
        .map((i) =>
          Math.round(canal(a, i) + (canal(b, i) - canal(a, i)) * t)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("");
    let rafTinte = 0;
    const aplicaTinte = (color: string) => {
      document.documentElement.style.backgroundColor = color;
      document.body.style.backgroundColor = color;
      metaTema?.setAttribute("content", color);
    };
    const colorBase = () =>
      BASE[document.documentElement.dataset.theme === "light" ? "light" : "dark"];
    const alScrollTinte = () => {
      if (rafTinte) return;
      rafTinte = requestAnimationFrame(() => {
        rafTinte = 0;
        const resta =
          document.documentElement.scrollHeight -
          window.innerHeight -
          window.scrollY;
        const t = Math.min(1, Math.max(0, 1 - resta / window.innerHeight));
        aplicaTinte(mezcla(colorBase(), VERDE, t));
      });
    };
    window.addEventListener("scroll", alScrollTinte, { passive: true });
    alScrollTinte();

    return () => {
      document.removeEventListener("click", alClic);
      document.removeEventListener("scroll", alScrollTinte);
      if (rafTinte) cancelAnimationFrame(rafTinte);
      aplicaTinte(colorBase());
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
