export const metadata = { title: "Metodologija" };

export default function Metodologija() {
  return (
    <article className="tema">
      <h1>Metodologija</h1>

      <h2>Šablon</h2>
      <p>Svaka tema ima istu strukturu:</p>
      <ol>
        <li><strong>Pitanje</strong>, postavljeno tako da ne sugeriše odgovor.</li>
        <li><strong>Činjenice</strong>: ono oko čega nema spora, sa izvorima.</li>
        <li><strong>Pozicije</strong>: najjača verzija svakog stava, onako kako bi je napisali njegovi zagovornici.</li>
        <li><strong>Poređenje</strong>: iste tačke za sve pozicije.</li>
        <li><strong>Gde je spor stvaran</strong>: razdvajamo pitanja činjenica od pitanja vrednosti.</li>
        <li><strong>Izvori</strong> i <strong>dnevnik ispravki</strong>.</li>
      </ol>

      <h2>Pravila</h2>
      <ul>
        <li>Nijedna pozicija ne dobija poslednju reč samo zato što je poslednja navedena.</li>
        <li>Svaka pozicija ima i prednosti i slabosti.</li>
        <li>Ispravke se ne brišu tiho, već se beleže uz datum.</li>
        <li>Ako je tekst pisan uz pomoć AI alata, to je naznačeno, a činjenice su proverene ručno.</li>
      </ul>

      <h2 id="prijava">Prijava pristrasnosti ili greške</h2>
      <p>
        Mislite da je neka pozicija loše ili nepošteno predstavljena? Pišite na{" "}
        <a href="mailto:office@ponitech.pro">office@ponitech.pro</a> uz naziv
        teme i konkretan deo teksta.
      </p>
    </article>
  );
}
