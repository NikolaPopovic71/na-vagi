import Link from "next/link";
import { notFound } from "next/navigation";
import { bojaKategorije } from "@/lib/kategorije";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { sveTeme, tema } from "@/lib/teme";
import { mdxKomponente } from "@/components/mdx";

export function generateStaticParams() {
  return sveTeme().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const t = tema(slug);
  return t ? { title: t.meta.pitanje, description: t.meta.sazetak } : {};
}

export default async function TemaStrana({ params }) {
  const { slug } = await params;
  const t = tema(slug);
  if (!t) notFound();
  const { meta } = t;

  return (
    <article className="tema">
      <Link
        href={`/?k=${encodeURIComponent(meta.kategorija)}`}
        className="kat"
        style={{ "--kat": bojaKategorije(meta.kategorija) }}
      >
        {meta.kategorija}
      </Link>
      <h1>{meta.pitanje}</h1>
      <p className="sazetak">{meta.sazetak}</p>
      <p className="meta">
        Ažurirano: {meta.azurirano}
        {meta.ai_pomoc && " · Pisano uz pomoć AI alata, činjenice proverene ručno"}
      </p>

      <MDXRemote
        source={t.content}
        components={mdxKomponente}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      />

      {meta.izvori?.length > 0 && (
        <section className="blok izvori">
          <h2>Izvori i dalje čitanje</h2>
          <ol>
            {meta.izvori.map((i) => (
              <li key={i.naslov}>
                {i.url ? <a href={i.url}>{i.naslov}</a> : i.naslov}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="blok ispravke">
        <h2>Dnevnik ispravki</h2>
        {meta.ispravke?.length ? (
          <ul>
            {meta.ispravke.map((i) => (
              <li key={i.datum + i.opis}>
                <strong>{i.datum}</strong>: {i.opis}
              </li>
            ))}
          </ul>
        ) : (
          <p>Nema ispravki.</p>
        )}
      </section>
    </article>
  );
}
