import { sveTeme } from "@/lib/teme";
import { bojaKategorije } from "@/lib/kategorije";
import Pretraga from "@/components/Pretraga";

export default function Pocetna() {
  const teme = sveTeme().map((t) => ({
    slug: t.slug,
    pitanje: t.pitanje,
    sazetak: t.sazetak,
    kategorija: t.kategorija || "Ostalo",
    azurirano: String(t.azurirano ?? ""),
    boja: bojaKategorije(t.kategorija),
  }));

  const brojevi = {};
  for (const t of teme) brojevi[t.kategorija] = (brojevi[t.kategorija] || 0) + 1;
  const kategorije = Object.entries(brojevi)
    .sort((a, b) => b[1] - a[1])
    .map(([naziv, broj]) => ({ naziv, broj, boja: bojaKategorije(naziv) }));

  return (
    <>
      <section className="uvod">
        <p className="nadnaslov">Neutralna analiza</p>
        <h1>Pitanja bez gotovih odgovora</h1>
        <p>
          Za svako pitanje: šta je nesporno, koje su najjače pozicije i gde se
          zaista razilaze.
          <br />
          <b>Zaključak je vaš!</b>
        </p>
      </section>
      <Pretraga teme={teme} kategorije={kategorije} />
    </>
  );
}
