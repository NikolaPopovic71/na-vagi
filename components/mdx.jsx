// Komponente dostupne u svakom .mdx fajlu teme.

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

export const mdxKomponente = { Cinjenice, Pozicija, Spor, Tip };
