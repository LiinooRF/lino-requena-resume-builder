import { useEffect, useState } from "react";

// Hora viva de Santiago de Chile (es-CL), actualizada cada 30 segundos.
// hourCycle h23: formato 24 h ("18:59"), sin el "p. m." de es-CL.
const formato = new Intl.DateTimeFormat("es-CL", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "America/Santiago",
});

export function useSantiagoClock(): string {
  const [hora, setHora] = useState<string>(() => formato.format(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setHora(formato.format(new Date()));
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return hora;
}
