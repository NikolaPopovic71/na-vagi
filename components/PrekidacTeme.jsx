"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Sačuvan izbor ima prednost; bez njega prati se podešavanje sistema.
function zeljenaTema() {
  try {
    const t = localStorage.getItem("tema");
    if (t === "tamna" || t === "svetla") return t;
  } catch {}
  return matchMedia("(prefers-color-scheme: dark)").matches ? "tamna" : "svetla";
}

function primeni(t) {
  if (document.documentElement.dataset.tema !== t) {
    document.documentElement.dataset.tema = t;
  }
}

export default function PrekidacTeme() {
  const [tema, setTema] = useState(null);
  const putanja = usePathname();

  // Posle svake navigacije ponovo primeni sačuvanu temu, za slučaj da je
  // ponovno iscrtavanje stranice izbrisalo atribut sa <html>.
  useEffect(() => {
    const t = zeljenaTema();
    primeni(t);
    setTema(t);
  }, [putanja]);

  useEffect(() => {
    // Ako bilo šta drugo ukloni ili promeni atribut, odmah ga vrati.
    const posmatrac = new MutationObserver(() => primeni(zeljenaTema()));
    posmatrac.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-tema"],
    });

    // Promena u drugom tabu.
    const naStorage = (e) => {
      if (e.key === "tema") setTema(zeljenaTema()), primeni(zeljenaTema());
    };
    window.addEventListener("storage", naStorage);

    return () => {
      posmatrac.disconnect();
      window.removeEventListener("storage", naStorage);
    };
  }, []);

  function promeni() {
    const nova = tema === "tamna" ? "svetla" : "tamna";
    try { localStorage.setItem("tema", nova); } catch {}
    primeni(nova);
    setTema(nova);
  }

  return (
    <button
      className="prekidac"
      onClick={promeni}
      aria-label={tema === "tamna" ? "Uključi svetlu temu" : "Uključi tamnu temu"}
      title={tema === "tamna" ? "Svetla tema" : "Tamna tema"}
    >
      {tema === "tamna" ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </g>
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor" />
        </svg>
      )}
    </button>
  );
}
