import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";

const LINKS = [
  { href: "#que-hago", label: "Qué hago" },
  { href: "#productos", label: "Productos" },
  { href: "#historia", label: "Historia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#stack", label: "Stack" },
  { href: "#contacto", label: "Contacto" },
];

const PDF_URL = "/cv-lino-requena.pdf";

const CVNav = () => {
  const [abierto, setAbierto] = useState(false);
  // Modo claro/oscuro. index.html ya aplicó el tema guardado antes del
  // primer paint; aquí solo se lee y se alterna.
  const [claro, setClaro] = useState(
    () => document.documentElement.dataset.theme === "light",
  );

  const alternarTema = () => {
    const nuevo = !claro;
    setClaro(nuevo);
    if (nuevo) document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    // iOS tiñe su barra con esta meta: mantenerla al dia con el tema
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", nuevo ? "#f4f1e9" : "#151310");
    try {
      localStorage.setItem("cv-tema", nuevo ? "light" : "dark");
    } catch {
      /* navegación privada: el tema no queda guardado y no pasa nada */
    }
  };

  const botonTema = (
    <button
      type="button"
      className="cv-nav-tema"
      onClick={alternarTema}
      aria-label={claro ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
      title={claro ? "Modo oscuro" : "Modo claro"}
    >
      {claro ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
    </button>
  );

  return (
    <>
      <nav className="cv-nav fixed inset-x-0 top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="cv-nav-brand"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            <span className="cv-nav-marca" aria-hidden="true" />
            Lino Requena
          </Link>

          <div className="hidden md:flex items-center gap-3">
            <div className="cv-nav-pill">
              {LINKS.map((l) => (
                <a key={l.href} href={l.href} className="cv-nav-link">
                  {l.label}
                </a>
              ))}
            </div>
            {botonTema}
            <a href={PDF_URL} download className="cv-btn cv-btn-primary cv-btn-sm">
              Descargar PDF
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2">
            {botonTema}
            <button
              type="button"
              className="cv-nav-burger"
              aria-label="Abrir menú"
              onClick={() => setAbierto(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Drawer móvil */}
      <AnimatePresence>
        {abierto && (
          <motion.div
            className="cv-drawer fixed inset-0 z-[60] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <div
              className="cv-drawer-overlay absolute inset-0"
              onClick={() => setAbierto(false)}
            />
            <motion.div
              className="cv-drawer-panel absolute top-0 right-0 bottom-0 w-72 max-w-[82%] p-6 flex flex-col"
              initial={{ x: 48 }}
              animate={{ x: 0 }}
              exit={{ x: 48 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex justify-end -mr-2 -mt-2 mb-2">
                <button
                  type="button"
                  className="cv-nav-burger"
                  aria-label="Cerrar menú"
                  onClick={() => setAbierto(false)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col gap-1 mt-2">
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="cv-drawer-link"
                    onClick={() => setAbierto(false)}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
              <a
                href={PDF_URL}
                download
                className="cv-btn cv-btn-primary cv-btn-sm mt-6 self-start"
              >
                Descargar PDF
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CVNav;
