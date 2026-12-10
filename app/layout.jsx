import Link from "next/link";
import PrekidacTeme from "@/components/PrekidacTeme";
import Logo from "@/components/Logo";
import "./globals.css";

export const metadata = {
  title: { default: "Na vagi", template: "%s · Na vagi" },
  description:
    "Neutralna analiza društvenih i političkih pitanja: činjenice, pozicije, poređenja.",
};

// Postavlja temu pre prvog iscrtavanja, da ne bi "bljesnula" svetla tema.
const skriptaTeme = `
try {
  var t = localStorage.getItem("tema");
  if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "tamna" : "svetla";
  document.documentElement.dataset.tema = t;
} catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="sr-Latn" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: skriptaTeme }} />
      </head>
      <body suppressHydrationWarning>
        <header className="zaglavlje">
          <div className="zaglavlje-unutra">
            <Link href="/" className="logo">
              <span className="logo-znak"><Logo /></span> Na vagi
            </Link>
            <nav>
              <Link href="/">Teme</Link>
              <Link href="/metodologija">Metodologija</Link>
              <PrekidacTeme />
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="podnozje">
          Svaka tema prolazi kroz isti šablon. Primetili ste pristrasnost ili
          grešku? <Link href="/metodologija#prijava">Prijavite je.</Link>
        </footer>
      </body>
    </html>
  );
}
