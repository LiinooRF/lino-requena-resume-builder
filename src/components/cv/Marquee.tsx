import ITEMS from "./marquee-items";

// Cinta continua con lo que corre en produccion: productos y stack, en
// mono y con un pixel verde entre items. La animacion es CSS (una sola
// regla translateX), se pausa al pasar el cursor y con
// prefers-reduced-motion queda quieta y se puede arrastrar con el
// dedo. Fuera del PDF.
const Marquee = () => {
  const copia = (oculta: boolean) => (
    <div className="cv-marquee-copy" aria-hidden={oculta}>
      {ITEMS.map((it) => (
        <span key={it} className="cv-mono">
          {it}
          <i />
        </span>
      ))}
    </div>
  );

  return (
    <div className="cv-marquee cv-print-hide">
      <div className="cv-marquee-track">
        {copia(false)}
        {copia(true)}
      </div>
    </div>
  );
};

export default Marquee;
