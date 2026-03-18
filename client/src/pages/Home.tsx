/**
 * Home.tsx – Sähkö Yritys Oy etusivu
 * Design: Nordic Clarity
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import { ChevronRight, Zap, FileText, Thermometer, MapPin, Shield, Award, CheckCircle } from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/HdXQpmKNS9NGempDQQyVvb/sahkoyritys-hero-oSVNgzbXaybtVmfkAa3QzZ.webp";
const HEATPUMP_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/HdXQpmKNS9NGempDQQyVvb/sahkoyritys-heatpump-HNNDUwQXcpW6tKoD2zG2hr.webp";
const BLUEPRINT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/HdXQpmKNS9NGempDQQyVvb/sahkoyritys-services-Dg4tBZkCZ7gMeBnfH8yCHs.webp";

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); observer.disconnect(); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function AnimatedSection({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useScrollAnimation();
  return <div ref={ref} className={`fade-up flex flex-col ${className}`} style={style}>{children}</div>;
}

const services = [
  {
    icon: Zap,
    title: "Sähköurakointi",
    short: "Ammattitaitoista sähköurakointia uudis- ja saneerauskohteisiin.",
    detail: "Suoritamme sähköurakointia uudiskohteisiin ja saneerauksiin. Teemme myös LVIS linjasaneerauskohteiden sähköurakointitöitä. Toimialueemme on Kuopio, Kaupunki, Kaupunki/Tahkovuori ja Kaupunki.",
    color: "oklch(0.22 0.07 250)",
  },
  {
    icon: FileText,
    title: "Sähkösuunnittelu",
    short: "Kattava sähkösuunnittelu Sähkö-JCAD -ohjelmalla.",
    detail: "Sähkösuunnitelma on ensimmäinen askel rakennuksen sähköistämiseen. Kuulemme asiakasta ja autamme valitsemaan juuri oikeat tuotteet ja järjestelmät. Suunnitelmat toimitetaan pdf-muodossa.",
    color: "oklch(0.30 0.10 250)",
  },
  {
    icon: Thermometer,
    title: "Ilmalämpöpumput",
    short: "Mitsubishi, Gree ja Panasonic – myynti ja asennus.",
    detail: "Asennamme ja myymme Mitsubishi, Gree ja Panasonic ilmalämpöpumput. Tarjoamme asennustyötä myös jo hankittuihin laitteisiin. Olemme valtuutettu asennusliike (Tukes XXXXX/XX/XXXX).",
    color: "oklch(0.65 0.16 48)",
  },
];

const trustItems = [
  { icon: Shield, text: "Luotettava Kumppani", sub: "Tilaajavastuu.fi" },
  { icon: Award, text: "KNX Partner", sub: "Sertifioitu" },
  { icon: CheckCircle, text: "Tukes-valtuutettu", sub: "XXXXXXX-001" },
  { icon: MapPin, text: "Toimialue", sub: "Toimialue (kysy tarjous)" },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const heroOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const hero = heroRef.current;
      const img = heroImgRef.current;
      const overlay = heroOverlayRef.current;
      if (!hero || !img) return;
      const progress = Math.min(window.scrollY / hero.offsetHeight, 1);
      img.style.transform = `scale(${1 + progress * 0.07}) translateY(${progress * -3}%)`;
      if (overlay) overlay.style.opacity = String(progress * 0.6);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Layout>
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="hero flex items-center -mt-0"
        style={{ minHeight: "clamp(600px, 92vh, 780px)" }}
      >
        {/* Background image */}
        <div
          ref={heroImgRef}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${HERO_IMG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0,
            willChange: "transform",
          }}
        />
        {/* Dark gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, rgba(0,15,45,0.72) 0%, rgba(0,15,45,0.35) 60%, transparent 100%)",
            zIndex: 2,
          }}
        />
        {/* Mobile bottom gradient */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background: "linear-gradient(to top, rgba(0,15,45,0.65) 0%, transparent 60%)",
            zIndex: 2,
          }}
        />
        {/* Scroll overlay */}
        <div
          ref={heroOverlayRef}
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundColor: "rgba(0,10,35,1)", opacity: 0, zIndex: 3 }}
        />

        {/* Content */}
        <div className="relative w-full" style={{ zIndex: 5 }}>
          <div className="container pt-24 sm:pt-32 pb-16 md:pb-24">
            <div className="max-w-2xl">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
                style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)" }}
              >
                <MapPin size={12} />
                Kuopio · Kaupunki · Kaupunki · Kaupunki
              </div>
              <h1
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
                style={{ fontFamily: "'Syne', sans-serif", letterSpacing: "-0.03em" }}
              >
                Luotettavaa<br />
                <span style={{ color: "oklch(0.65 0.16 48)" }}>sähköurakointia</span><br />
                Savon seudulla
              </h1>
              <p className="text-base sm:text-lg mb-8 leading-relaxed" style={{ color: "rgba(255,255,255,0.82)" }}>
                Sähkö Yritys Oy tarjoaa ammattitaitoista sähköurakointia, sähkösuunnittelua ja ilmalämpöpumppujen asennusta. Yli 26 vuoden kokemus rakennusalalta.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/tarjouspyynto"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white no-underline transition-all hover:opacity-90"
                  style={{ background: "oklch(0.65 0.16 48)", fontFamily: "'Syne', sans-serif" }}
                >
                  Pyydä tarjous
                  <ChevronRight size={16} />
                </Link>
                <Link
                  href="/referenssit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold no-underline transition-all"
                  style={{ background: "rgba(255,255,255,0.15)", color: "white", backdropFilter: "blur(8px)" }}
                >
                  Referenssit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <section style={{ background: "oklch(0.22 0.07 250)" }}>
        <div className="container py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustItems.map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <item.icon size={20} style={{ color: "oklch(0.65 0.16 48)" }} className="shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>{item.text}</div>
                  <div className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-16 md:py-24" style={{ background: "oklch(0.97 0.003 240)" }}>
        <div className="container">
          <AnimatedSection className="mb-12">
            <div className="section-divider" />
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
              Palvelumme
            </h2>
            <p className="text-base max-w-xl" style={{ color: "oklch(0.45 0.03 250)" }}>
              Tarjoamme kattavat sähköalan palvelut niin uudiskohteisiin kuin saneerauksiin.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div
                key={svc.title}
                className={`service-card rounded-2xl overflow-hidden`}
                style={{ minHeight: "280px" }}
              >
                {/* Front */}
                <div
                  className="service-card-front p-8 flex flex-col justify-between rounded-2xl"
                  style={{ background: "white", border: "1px solid oklch(0.90 0.008 240)", minHeight: "280px" }}
                >
                  <div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                      style={{ background: `${svc.color}15` }}
                    >
                      <svc.icon size={22} style={{ color: svc.color }} />
                    </div>
                    <h3 className="text-xl font-bold mb-3" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                      {svc.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "oklch(0.45 0.03 250)" }}>
                      {svc.short}
                    </p>
                  </div>
                  <div className="mt-4 text-xs font-semibold flex items-center gap-1" style={{ color: svc.color }}>
                    Lue lisää <ChevronRight size={12} />
                  </div>
                </div>
                {/* Back */}
                <div
                  className="service-card-back p-8 flex flex-col justify-between rounded-2xl"
                  style={{ background: svc.color }}
                >
                  <div>
                    <svc.icon size={22} className="mb-4" style={{ color: "rgba(255,255,255,0.7)" }} />
                    <h3 className="text-xl font-bold mb-3 text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                      {svc.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
                      {svc.detail}
                    </p>
                  </div>
                  <Link
                    href={svc.title === "Ilmalämpöpumput" ? "/ilmalampopumput" : "/tarjouspyynto"}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white no-underline"
                  >
                    Ota yhteyttä <ChevronRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About / Ilmalämpöpumput ── */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="section-divider" />
              <h2 className="text-3xl md:text-4xl font-extrabold mb-5" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                Ilmalämpöpumppu­asennus
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "oklch(0.35 0.03 250)" }}>
                Asennamme ja myymme <strong>Mitsubishi, Gree ja Panasonic</strong> ilmalämpöpumput. Tarjoamme asennustyötä myös jo hankittuihin laitteisiin.
              </p>
              <p className="text-base leading-relaxed mb-6" style={{ color: "oklch(0.35 0.03 250)" }}>
                Olemme <strong>valtuutettu asennusliike</strong> (Tukes XXXXX/XX/XXXX), joten voit luottaa asennuksen turvallisuuteen ja laadun.
              </p>
              <Link
                href="/ilmalampopumput"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white no-underline transition-all hover:opacity-90"
                style={{ background: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}
              >
                Lue lisää
                <ChevronRight size={16} />
              </Link>
            </AnimatedSection>
            <AnimatedSection className="fade-up-delay-2">
              <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img
                  src={HEATPUMP_IMG}
                  alt="Ilmalämpöpumppu asennus"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── Sähkösuunnittelu ── */}
      <section className="py-16 md:py-24" style={{ background: "oklch(0.97 0.003 240)" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection className="order-2 md:order-1">
              <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img
                  src={BLUEPRINT_IMG}
                  alt="Sähkösuunnitelma"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection className="order-1 md:order-2 fade-up-delay-2">
              <div className="section-divider" />
              <h2 className="text-3xl md:text-4xl font-extrabold mb-5" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                Sähkösuunnittelu
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "oklch(0.35 0.03 250)" }}>
                Sähkösuunnitelma on ensimmäinen askel rakennuksen sähköistämiseen. Suunnittelun tavoitteena on saattaa asiakkaan toiveet sähkösuunnitelman muotoon.
              </p>
              <p className="text-base leading-relaxed mb-4" style={{ color: "oklch(0.35 0.03 250)" }}>
                Myös urakkatarjouslaskenta tehdään sähkösuunnitelman pohjalta. Sähkösuunnittelussa käytämme <strong>Sähkö-JCAD -ohjelmaa</strong>.
              </p>
              <p className="text-base leading-relaxed mb-6" style={{ color: "oklch(0.35 0.03 250)" }}>
                Suunnittelun alkuun pääsemiseksi tarvitsemme rakennuksestasi <strong>dwg-muodossa</strong> olevat rakennussuunnitelmapiirustukset, jotka voi lähettää sähköpostilla.
              </p>
              <Link
                href="/tarjouspyynto"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white no-underline transition-all hover:opacity-90"
                style={{ background: "oklch(0.65 0.16 48)", fontFamily: "'Syne', sans-serif" }}
              >
                Pyydä tarjous
                <ChevronRight size={16} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 md:py-20" style={{ background: "oklch(0.22 0.07 250)" }}>
        <div className="container text-center">
          <AnimatedSection className="items-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
              Ota yhteyttä – sovitaan tapaaminen
            </h2>
            <p className="text-base mb-8 max-w-xl" style={{ color: "rgba(255,255,255,0.75)" }}>
              Olemme valmiita palvelemaan teitä Kuopion seudulla. Lähetä meille viesti tai pyydä tarjous, niin palaamme asiaan mahdollisimman pian.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/tarjouspyynto"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white no-underline transition-all hover:opacity-90"
                style={{ background: "oklch(0.65 0.16 48)", fontFamily: "'Syne', sans-serif" }}
              >
                Pyydä tarjous
                <ChevronRight size={16} />
              </Link>
              <Link
                href="/yhteys"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold no-underline transition-all"
                style={{ background: "rgba(255,255,255,0.12)", color: "white" }}
              >
                Yhteystiedot
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    
      {/* Portfolio footer */}
      <div style={{textAlign:"center",padding:"14px",fontSize:"12px",color:"#999",borderTop:"1px solid rgba(0,0,0,0.1)"}}>
        Toteutettu{" "}<a href="https://webwelho.com" style={{color:"#666",textDecoration:"none"}}>WebWelho</a>{" "}Perus-paketilla · webwelho.com
      </div>
    </Layout>
  );
}
