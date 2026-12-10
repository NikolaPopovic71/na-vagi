# Na vagi

Neutralna analiza društvenih i političkih pitanja. Next.js 15 (App Router) + MDX, bez baze.

## Pokretanje

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # statički build, spreman za Vercel
```

## Nova tema

1. Kopiraj `content/teme/_sablon.mdx` u `content/teme/naziv-teme.mdx`
2. Popuni frontmatter i sekcije
3. Tema se automatski pojavljuje na početnoj, grupisana po `kategorija`

Fajlovi koji počinju sa `_` se ne objavljuju.

## MDX komponente

| Komponenta | Namena |
| --- | --- |
| `<Cinjenice>` | Nesporne činjenice |
| `<Pozicija naziv="...">` | Najjača verzija jednog stava, sa slabostima |
| `<Spor>` | Gde se pozicije stvarno razilaze |
| `<Tip v="činjenica" />` / `<Tip v="vrednost" />` | Oznaka vrste spora |

Izvori i dnevnik ispravki idu u frontmatter (`izvori`, `ispravke`) i prikazuju se automatski.

## Struktura

```
app/
  page.jsx               početna, teme po kategorijama
  teme/[slug]/page.jsx   stranica teme
  metodologija/page.jsx  pravila i prijava pristrasnosti
components/mdx.jsx       MDX komponente
content/teme/*.mdx       sadržaj
lib/teme.js              čitanje sadržaja
```
