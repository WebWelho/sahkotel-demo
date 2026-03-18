import Layout from "@/components/Layout";
import { Link } from "wouter";
import { CheckCircle, ChevronRight, Thermometer, Shield, Wrench } from "lucide-react";

const HEATPUMP_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/HdXQpmKNS9NGempDQQyVvb/sahkoyritys-heatpump-HNNDUwQXcpW6tKoD2zG2hr.webp";

const brands = [
  { name: "Mitsubishi", desc: "Maailman johtava lämpöpumppuvalmistaja, erinomainen energiatehokkuus ja luotettavuus." },
  { name: "Gree", desc: "Laadukas ja kustannustehokas vaihtoehto, laaja mallisto eri tarpeisiin." },
  { name: "Panasonic", desc: "Japanilainen laatu, hiljainen käyntiääni ja pitkäikäisyys." },
];

const features = [
  "Myynti ja asennus uusiin kohteisiin",
  "Asennustyö myös jo hankittuihin laitteisiin",
  "Valtuutettu asennusliike (Tukes XXXXX/XX/XXXX)",
  "Ammattitaitoinen ja siisti asennustyö",
  "Takuuasiat hoidetaan",
];

export default function Ilmalampopumput() {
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
            Ilmalämpöpumput
          </h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(255,255,255,0.75)" }}>
            Asennamme ja myymme Mitsubishi, Gree ja Panasonic ilmalämpöpumput. Olemme valtuutettu asennusliike.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div>
              <div className="rounded-2xl overflow-hidden mb-8" style={{ aspectRatio: "4/3" }}>
                <img
                  src={HEATPUMP_IMG}
                  alt="Ilmalämpöpumppu asennus"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Trust badge */}
              <div
                className="rounded-xl p-5 flex items-start gap-4"
                style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
              >
                <Shield size={24} style={{ color: "oklch(0.65 0.16 48)" }} className="shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold mb-1" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                    Valtuutettu asennusliike
                  </div>
                  <div className="text-sm" style={{ color: "oklch(0.45 0.03 250)" }}>
                    Tukes-tunnus 5226/91/2011. Kylmäainetöitä saa tehdä vain Tukesin rekisteröimä yritys.
                  </div>
                </div>
              </div>
            </div>

            {/* Right */}
            <div>
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <Thermometer size={24} style={{ color: "oklch(0.65 0.16 48)" }} />
                  <h2 className="text-2xl font-bold" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                    Palvelumme
                  </h2>
                </div>
                <ul className="flex flex-col gap-3">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle size={18} className="shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.16 48)" }} />
                      <span className="text-sm" style={{ color: "oklch(0.35 0.03 250)" }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Brands */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <Wrench size={24} style={{ color: "oklch(0.65 0.16 48)" }} />
                  <h2 className="text-2xl font-bold" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                    Merkit
                  </h2>
                </div>
                <div className="flex flex-col gap-3">
                  {brands.map((brand) => (
                    <div
                      key={brand.name}
                      className="rounded-xl p-4"
                      style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
                    >
                      <div className="font-semibold mb-1" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                        {brand.name}
                      </div>
                      <div className="text-sm" style={{ color: "oklch(0.45 0.03 250)" }}>{brand.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/tarjouspyynto"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white no-underline transition-all hover:opacity-90"
                style={{ background: "oklch(0.65 0.16 48)", fontFamily: "'Syne', sans-serif" }}
              >
                Pyydä tarjous
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
