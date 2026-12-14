// Komponente dostupne u svakom .mdx fajlu teme.
import Link from "next/link";
import Pitanja from "./Pitanja";

export function Cinjenice({ children }) {
  return (
    <section className="blok cinjenice">
      <h2>Činjenice</h2>
      <p className="podnaslov">Ono oko čega nema spora.</p>
      {children}
    </section>
  );
}

export function Pozicija({ naziv, children }) {
  return (
    <section className="blok pozicija">
      <h3>{naziv}</h3>
      {children}
    </section>
  );
}

export function Spor({ children }) {
  return (
    <section className="blok spor">
      <h2>Gde je spor stvaran</h2>
      {children}
    </section>
  );
}

// Za oznaku: "činjenica" vs "vrednost"
export function Tip({ v }) {
  return <span className={`tip tip-${v}`}>{v}</span>;
}

// Unutrašnji linkovi (/teme/...) idu kroz Next Link: prelaz bez ponovnog
// učitavanja stranice. Spoljni linkovi se otvaraju u novom tabu.
export function A({ href = "", children, ...ostalo }) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return <Link href={href} {...ostalo}>{children}</Link>;
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...ostalo}>
      {children}
    </a>
  );
}

export const mdxKomponente = { Cinjenice, Pozicija, Spor, Tip, Pitanja, a: A };
