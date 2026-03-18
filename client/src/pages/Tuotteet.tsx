import Layout from "@/components/Layout";
import { ExternalLink } from "lucide-react";

const categories = [
  {
    title: "Sähkötukut",
    items: [
      { name: "SLO (Sonepar)", url: "https://www.slo.fi" },
      { name: "Onninen", url: "https://www.onninen.fi" },
      { name: "Rexel", url: "https://www.rexel.fi" },
    ],
  },
  {
    title: "Valaisimet",
    items: [
      { name: "Fagerhult", url: "https://www.fagerhult.fi" },
      { name: "Artisan Rinaldo" },
      { name: "Ensto", url: "https://www.ensto.com/fi" },
      { name: "Osram", url: "https://www.osram.fi" },
      { name: "I-Valo" },
      { name: "Saas" },
      { name: "Savled" },
      { name: "Sylvania" },
      { name: "Innojok" },
      { name: "iGuzzini" },
      { name: "Exactor" },
      { name: "Airam", url: "https://www.airam.fi" },
      { name: "Ketonen" },
    ],
  },
  {
    title: "Liiketunnistintuotteet",
    items: [
      { name: "BEG Luxomat" },
      { name: "ABB Jussi ja Impressivo sarja" },
      { name: "Schneider-electric", url: "https://www.se.com/fi" },
    ],
  },
  {
    title: "Asennuskalusteet",
    items: [
      { name: "ABB", url: "https://www.abb.com/fi" },
      { name: "Elko" },
      { name: "Schneider-electric", url: "https://www.se.com/fi" },
      { name: "Ensto", url: "https://www.ensto.com/fi" },
    ],
  },
  {
    title: "KNX-tuotteet",
    items: [
      { name: "ABB", url: "https://www.abb.com/fi" },
      { name: "Schneider-electric", url: "https://www.se.com/fi" },
    ],
  },
  {
    title: "Kuitutuotteet",
    items: [
      { name: "Cariitti" },
      { name: "Roblon" },
    ],
  },
  {
    title: "Vakiokeskukset",
    items: [
      { name: "Ensto", url: "https://www.ensto.com/fi" },
      { name: "ABB", url: "https://www.abb.com/fi" },
      { name: "UTU" },
    ],
  },
];

export default function Tuotteet() {
  return (
    <Layout>
      {/* Header */}
      <section className="py-16 md:py-20" style={{ background: "oklch(0.22 0.07 250)" }}>
        <div className="container">
          <div className="section-divider" style={{ background: "oklch(0.65 0.16 48)" }} />
          <h1
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Tuotteet
          </h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(255,255,255,0.75)" }}>
            Käyttämämme tuotteet ovat Suomen suurimpien sähkötukkuliikkeiden — Sonepar, Onninen, Rexel ja Ahlsell — toimittamia. Suuret toimittajat takaavat tuotteiden laadun, turvallisuuden sekä toimitusvarmuuden. Toimitamme tuotteet lähialueille vaikka suoraan työmaalle sopimuksen mukaan.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl p-6"
                style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
              >
                <h2
                  className="text-lg font-bold mb-4"
                  style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}
                >
                  {cat.title}
                </h2>
                <ul className="flex flex-col gap-2">
                  {cat.items.map((item) => (
                    <li key={item.name}>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-sm no-underline transition-colors hover:opacity-80"
                          style={{ color: "oklch(0.30 0.10 250)" }}
                        >
                          {item.name}
                          <ExternalLink size={11} className="opacity-50" />
                        </a>
                      ) : (
                        <span className="text-sm" style={{ color: "oklch(0.35 0.03 250)" }}>
                          {item.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
