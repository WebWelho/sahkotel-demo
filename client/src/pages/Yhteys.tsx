import Layout from "@/components/Layout";
import { Mail, MapPin, Building2, FileText } from "lucide-react";

const staff = [
  { name: "Jouni Väisänen", email: "jouni.vaisanen@sahkoyritys.fi" },
  { name: "Hannu Hartikainen", email: "hannu.hartikainen@sahkoyritys.fi" },
  { name: "Timo Kari", email: "timo.kari@sahkoyritys.fi" },
];

export default function Yhteys() {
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
            Yhteystiedot
          </h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(255,255,255,0.75)" }}>
            Ota yhteyttä – sovitaan tapaaminen. Palaamme asiaan mahdollisimman pian.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Toimipisteet */}
            <div>
              <h2
                className="text-2xl font-bold mb-6"
                style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}
              >
                Toimipisteet
              </h2>
              <div className="flex flex-col gap-4">
                <div
                  className="rounded-xl p-6"
                  style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
                >
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.16 48)" }} />
                    <div>
                      <div className="font-bold mb-2" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                        Kaupunki (pääkonttori)
                      </div>
                      <div className="text-sm leading-relaxed" style={{ color: "oklch(0.35 0.03 250)" }}>
                        Isoharjantie 4<br />
                        Rakennus S3, 2. krs<br />
                        71800 Kaupunki<br />
                        <span className="text-xs mt-1 block" style={{ color: "oklch(0.55 0.03 250)" }}>
                          Innocum yrityskeskus, Harjamäki
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="rounded-xl p-6"
                  style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
                >
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.16 48)" }} />
                    <div>
                      <div className="font-bold mb-2" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                        Kaupunki
                      </div>
                      <div className="text-sm leading-relaxed" style={{ color: "oklch(0.35 0.03 250)" }}>
                        Vasaratie 2<br />
                        73300 Kaupunki
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Yritystiedot */}
              <div
                className="rounded-xl p-6 mt-4"
                style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
              >
                <div className="flex items-start gap-3">
                  <Building2 size={20} className="shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.16 48)" }} />
                  <div>
                    <div className="font-bold mb-2" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                      Yritystiedot
                    </div>
                    <div className="text-sm" style={{ color: "oklch(0.35 0.03 250)" }}>
                      <div>Y-tunnus: <strong>1887054-9</strong></div>
                      <div>Tukes-tunnus: <strong>XXXXXXX-001</strong></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Henkilöstö */}
            <div>
              <h2
                className="text-2xl font-bold mb-6"
                style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}
              >
                Henkilöstö
              </h2>
              <div className="flex flex-col gap-4">
                {staff.map((person) => (
                  <div
                    key={person.name}
                    className="rounded-xl p-5 flex items-center justify-between"
                    style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
                  >
                    <div>
                      <div className="font-semibold" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                        {person.name}
                      </div>
                      <a
                        href={`mailto:${person.email}`}
                        className="text-sm no-underline flex items-center gap-1.5 mt-1 transition-opacity hover:opacity-70"
                        style={{ color: "oklch(0.30 0.10 250)" }}
                      >
                        <Mail size={13} />
                        {person.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="rounded-xl p-5 mt-4"
                style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
              >
                <div className="text-sm" style={{ color: "oklch(0.45 0.03 250)" }}>
                  Sähköpostiosoitteet ovat muotoa: <strong style={{ color: "oklch(0.22 0.07 250)" }}>etunimi.sukunimi@sahkoyritys.fi</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Laskutustiedot */}
          <div className="mt-12">
            <h2
              className="text-2xl font-bold mb-6"
              style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}
            >
              Laskutustiedot
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                className="rounded-xl p-6"
                style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
              >
                <div className="flex items-start gap-3">
                  <FileText size={20} className="shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.16 48)" }} />
                  <div>
                    <div className="font-bold mb-3" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                      Verkkolasku
                    </div>
                    <div className="text-sm leading-relaxed" style={{ color: "oklch(0.35 0.03 250)" }}>
                      <div>Sähkö Yritys Oy</div>
                      <div>OVT: <strong>003718870549</strong></div>
                      <div>Operaattori: Pagero Oy</div>
                      <div>Välittäjätunnus: <strong>003723609900</strong></div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="rounded-xl p-6"
                style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
              >
                <div className="flex items-start gap-3">
                  <Mail size={20} className="shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.16 48)" }} />
                  <div>
                    <div className="font-bold mb-3" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                      Sähköpostilasku
                    </div>
                    <div className="text-sm leading-relaxed" style={{ color: "oklch(0.35 0.03 250)" }}>
                      <div>admicom(at)xbs-salo.com</div>
                      <div className="mt-2 text-xs" style={{ color: "oklch(0.55 0.03 250)" }}>
                        Vain PDF-muodossa. Yksi lasku per sähköposti.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="rounded-xl p-6 md:col-span-2"
                style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
              >
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.16 48)" }} />
                  <div>
                    <div className="font-bold mb-2" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                      Paperilasku
                    </div>
                    <div className="text-sm" style={{ color: "oklch(0.35 0.03 250)" }}>
                      Sähkö Yritys Oy · OVT 003718870549 · PL 908 · 02066 DOCUSCAN
                    </div>
                    <div className="text-sm mt-1" style={{ color: "oklch(0.35 0.03 250)" }}>
                      Postiosoite: Isoharjantie 4, 71800 Kaupunki
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
