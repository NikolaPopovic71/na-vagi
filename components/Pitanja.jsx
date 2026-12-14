"use client";

// Formular za pitanja i nedoumice ispod teme.
// Šalje podatke Netlify Forms-u preko statičkog fajla public/__forms.html
// (Netlify tako otkriva formular kada sajt koristi Next.js runtime).
import { useState } from "react";

const OBLASTI = [
  "Kosovo i Metohija",
  "Rat u Ukrajini",
  "Izvoz naoružanja",
  "Rudarstvo",
  "Birokratija",
  "Unutrašnje reforme",
  "Veštačka inteligencija",
  "Opšte / drugo",
];

export default function Pitanja({ tema = "" }) {
  const [stanje, setStanje] = useState("spremno"); // spremno | salje | poslato | greska

  async function posalji(e) {
    e.preventDefault();
    setStanje("salje");
    const podaci = new FormData(e.currentTarget);
    try {
      const odgovor = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(podaci).toString(),
      });
      if (!odgovor.ok) throw new Error(String(odgovor.status));
      setStanje("poslato");
      e.target.reset();
    } catch {
      setStanje("greska");
    }
  }

  if (stanje === "poslato") {
    return (
      <section className="blok pitanja">
        <p><strong>Hvala, pitanje je primljeno.</strong> Odgovor će biti objavljen na ovoj stranici.</p>
        <button type="button" onClick={() => setStanje("spremno")}>Pošalji još jedno pitanje</button>
      </section>
    );
  }

  return (
    <form className="blok pitanja" name="pitanja" onSubmit={posalji}>
      <input type="hidden" name="form-name" value="pitanja" />
      <input type="hidden" name="tema" value={tema} />
      <p hidden>
        <label>Ne popunjavati: <input name="bot-field" /></label>
      </p>

      <label>
        Oblast
        <select name="oblast" defaultValue="Opšte / drugo">
          {OBLASTI.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>

      <label>
        Pitanje ili nedoumica *
        <textarea name="pitanje" rows={5} required maxLength={3000} />
      </label>

      <label>
        Ime ili nadimak (neobavezno)
        <input name="ime" maxLength={80} />
      </label>

      <label>
        E-pošta (neobavezno, samo ako želite da vas obavestimo o odgovoru)
        <input type="email" name="email" maxLength={120} />
      </label>

      <button type="submit" disabled={stanje === "salje"}>
        {stanje === "salje" ? "Šaljem…" : "Pošalji pitanje"}
      </button>
      {stanje === "greska" && (
        <p className="greska">Slanje nije uspelo. Pokušajte ponovo za nekoliko trenutaka.</p>
      )}
    </form>
  );
}
