"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

// Pretraga bez obzira na kvačice: "cinjenice" nalazi "činjenice", "dj" nalazi "đ".
function normalizuj(s = "") {
  return s
    .toLowerCase()
    .replace(/đ/g, "dj")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export default function Pretraga({ teme, kategorije }) {
  const [upit, setUpit] = useState("");
  const [kat, setKat] = useState("");

  // Početno stanje iz URL-a (?q=...&k=...), da se filter može podeliti linkom.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setUpit(p.get("q") || "");
    setKat(p.get("k") || "");
  }, []);

  useEffect(() => {
    const p = new URLSearchParams();
    if (upit) p.set("q", upit);
    if (kat) p.set("k", kat);
    const qs = p.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [upit, kat]);

  const rezultati = useMemo(() => {
    const reci = normalizuj(upit).split(/\s+/).filter(Boolean);
    return teme.filter((t) => {
      if (kat && t.kategorija !== kat) return false;
      if (!reci.length) return true;
      const tekst = normalizuj(`${t.pitanje} ${t.sazetak} ${t.kategorija}`);
      return reci.every((r) => tekst.includes(r));
    });
  }, [teme, upit, kat]);

  return (
    <>
      <div className="pretraga">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="lupa">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          placeholder="Pretraži teme…"
          value={upit}
          onChange={(e) => setUpit(e.target.value)}
          aria-label="Pretraži teme"
        />
      </div>

      <div className="cipovi" role="group" aria-label="Kategorije">
        <button className={`cip sve ${!kat ? "aktivan" : ""}`} onClick={() => setKat("")}>
          Sve <span className="broj">{teme.length}</span>
        </button>
        {kategorije.map((k) => (
          <button
            key={k.naziv}
            className={`cip ${kat === k.naziv ? "aktivan" : ""}`}
            style={{ "--kat": k.boja }}
            onClick={() => setKat(kat === k.naziv ? "" : k.naziv)}
          >
            <span className="tacka" />
            {k.naziv} <span className="broj">{k.broj}</span>
          </button>
        ))}
      </div>

      {rezultati.length === 0 ? (
        <p className="prazno">
          Nema tema za „{upit}“{kat && ` u kategoriji ${kat}`}.
        </p>
      ) : (
        <ul className="kartice">
          {rezultati.map((t) => (
            <li key={t.slug}>
              <Link href={`/teme/${t.slug}`} className="kartica" style={{ "--kat": t.boja }}>
                <span className="kartica-kat">{t.kategorija}</span>
                <strong>{t.pitanje}</strong>
                <span className="kartica-sazetak">{t.sazetak}</span>
                <span className="kartica-datum">Ažurirano {t.azurirano}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
