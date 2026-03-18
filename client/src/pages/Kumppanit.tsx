import Layout from "@/components/Layout";
import { ExternalLink } from "lucide-react";

const partners = [
  { name: "Lite Designs" },
  { name: "Gasthaus Lastulahti", url: "https://www.lastulahti.fi" },
  { name: "Kaupunkin Sora Oy" },
  { name: "LVI-Tahko" },
  { name: "Innocum", url: "https://www.innocum.fi" },
  { name: "Talonrakennus M. Taskinen Ky" },
  { name: "Kaupunkin Hirsituote" },
  { name: "Ritmos" },
  { name: "Rakennustyö Salminen Oy" },
  { name: "Rakennusliike Koponen Oy" },
  { name: "Rakennusliike Konttinen Oy" },
];

export default function Kumppanit() {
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
            Kumppanit
          </h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(255,255,255,0.75)" }}>
            Teemme tiivistä yhteistyötä alueen luotettavien yritysten kanssa.
          </p>
        </div>
      </section>

      {/* Partners grid */}
      <section className="py-12 md:py-16">
        <div className="container">
          <h2
            className="text-2xl font-bold mb-8"
            style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}
          >
            Yhteistyökumppaneitamme
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {partners.map((p) => (
              <div
                key={p.name}
                className="rounded-xl p-5 flex items-center justify-between"
                style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
              >
                <span className="font-medium text-sm" style={{ color: "oklch(0.22 0.07 250)" }}>
                  {p.name}
                </span>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline transition-opacity hover:opacity-70"
                    style={{ color: "oklch(0.65 0.16 48)" }}
                    aria-label={`Avaa ${p.name} verkkosivusto`}
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
