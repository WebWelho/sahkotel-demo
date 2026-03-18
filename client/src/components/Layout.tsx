/**
 * Layout.tsx – Sähkö Yritys Oy
 * Design: Nordic Clarity – Syne (headings) + DM Sans (body)
 * Primary: oklch(0.22 0.07 250) | Accent: oklch(0.65 0.16 48)
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Mail, MapPin, ChevronRight } from "lucide-react";

const navItems = [
  { label: "Sähkö Yritys", href: "/" },
  { label: "Tuotteet", href: "/tuotteet" },
  { label: "Ilmalämpöpumput", href: "/ilmalampopumput" },
  { label: "Kumppanit", href: "/kumppanit" },
  { label: "Referenssit", href: "/referenssit" },
  { label: "Yhteys", href: "/yhteys" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const isHome = location === "/";
  const isTransparent = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  // iOS-safe scroll lock
  useEffect(() => {
    if (mobileOpen) {
      if (window.innerWidth < 1024) {
        document.body.style.position = "fixed";
        document.body.style.width = "100%";
      } else {
        document.body.style.overflow = "hidden";
      }
    } else {
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Navbar ── */}
      <div
        className="fixed top-0 left-0 right-0 z-[100] flex justify-center w-full px-0 sm:px-4 py-0 sm:py-3 transition-all duration-300 isolate"
        style={{ pointerEvents: "none" }}
      >
        <header
          className={`w-full pointer-events-auto transition-all duration-500 ${
            isTransparent
              ? "bg-transparent"
              : scrolled
                ? "sm:max-w-6xl sm:rounded-2xl glass-nav"
                : "bg-white border-b border-border"
          }`}
        >
          <div className="container flex items-center justify-between" style={{ height: "68px" }}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 no-underline">
              <div
                className="flex items-center justify-center rounded-lg font-bold text-white text-sm"
                style={{
                  width: "36px",
                  height: "36px",
                  background: "oklch(0.22 0.07 250)",
                  fontFamily: "'Syne', sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                ST
              </div>
              <span
                className="font-bold text-lg hidden sm:block"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  color: isTransparent ? "white" : "oklch(0.22 0.07 250)",
                  letterSpacing: "-0.02em",
                }}
              >
                Sähkö Yritys Oy
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 no-underline ${
                    location === item.href
                      ? "text-white"
                      : isTransparent
                        ? "text-white/90 hover:text-white hover:bg-white/15"
                        : "hover:bg-muted"
                  }`}
                  style={
                    location === item.href
                      ? { background: "oklch(0.65 0.16 48)", color: "white" }
                      : isTransparent
                        ? {}
                        : { color: "oklch(0.22 0.07 250)" }
                  }
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* CTA + hamburger */}
            <div className="flex items-center gap-2">
              <Link
                href="/tarjouspyynto"
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white no-underline transition-all duration-200 hover:opacity-90"
                style={{ background: "oklch(0.65 0.16 48)", fontFamily: "'Syne', sans-serif" }}
              >
                Tarjouspyyntö
                <ChevronRight size={14} />
              </Link>
              <button
                className="lg:hidden flex items-center justify-center rounded-lg"
                style={{
                  width: "44px",
                  height: "44px",
                  position: "relative",
                  zIndex: 101,
                  pointerEvents: "auto",
                  touchAction: "manipulation",
                  WebkitTapHighlightColor: "transparent",
                  color: isTransparent ? "white" : "oklch(0.22 0.07 250)",
                }}
                onClick={(e) => { e.stopPropagation(); setMobileOpen((prev) => !prev); }}
                type="button"
                aria-label="Valikko"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          <div
            className="lg:hidden"
            style={{
              position: "fixed",
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: "white",
              overflowY: "auto",
              zIndex: 98,
              paddingTop: "68px",
              transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
              transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              WebkitOverflowScrolling: "touch",
              pointerEvents: mobileOpen ? "auto" : "none",
            }}
            aria-hidden={!mobileOpen}
          >
            <div className="container py-6 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium no-underline transition-all"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    color: location === item.href ? "white" : "oklch(0.22 0.07 250)",
                    background: location === item.href ? "oklch(0.22 0.07 250)" : "transparent",
                  }}
                >
                  {item.label}
                  <ChevronRight size={16} className="opacity-40" />
                </Link>
              ))}
              <Link
                href="/tarjouspyynto"
                className="mt-4 flex items-center justify-center gap-2 px-4 py-4 rounded-xl text-base font-semibold text-white no-underline"
                style={{ background: "oklch(0.65 0.16 48)", fontFamily: "'Syne', sans-serif" }}
              >
                Pyydä tarjous
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </header>
      </div>

      {/* ── Main content ── */}
      <main
        className="flex-1 pb-16 md:pb-0"
        style={{ isolation: "isolate", paddingTop: isHome ? "0" : "68px" }}
      >
        {children}
      </main>

      {/* ── Footer ── */}
      <footer style={{ background: "oklch(0.15 0.05 250)", color: "white" }}>
        <div className="container py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="flex items-center justify-center rounded-lg font-bold text-sm"
                  style={{
                    width: "36px", height: "36px",
                    background: "oklch(0.65 0.16 48)",
                    fontFamily: "'Syne', sans-serif",
                    color: "white",
                  }}
                >
                  ST
                </div>
                <span className="font-bold text-lg" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Sähkö Yritys Oy
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                Sähköurakointia, sähkösuunnittelua ja ilmalämpöpumppujen asennusta Kuopion seudulla vuodesta 2011.
              </p>
              <div className="mt-4 flex gap-3">
                <div className="text-xs px-2 py-1 rounded" style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}>
                  Y-tunnus: 1887054-9
                </div>
                <div className="text-xs px-2 py-1 rounded" style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}>
                  Tukes: XXXXXXX-001
                </div>
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-semibold text-sm mb-4 uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Syne', sans-serif" }}>
                Sivut
              </h3>
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm no-underline transition-colors hover:text-white"
                    style={{ color: "rgba(255,255,255,0.65)" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-sm mb-4 uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Syne', sans-serif" }}>
                Yhteystiedot
              </h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-2 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                  <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: "oklch(0.65 0.16 48)" }} />
                  <div>
                    <div className="font-medium text-white">Kaupunki</div>
                    <div>Isoharjantie 4, Rakennus S3</div>
                    <div>71800 Kaupunki</div>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                  <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: "oklch(0.65 0.16 48)" }} />
                  <div>
                    <div className="font-medium text-white">Kaupunki</div>
                    <div>Vasaratie 2, 73300 Kaupunki</div>
                  </div>
                </div>
                <a
                  href="mailto:jouni.vaisanen@sahkoyritys.fi"
                  className="flex items-center gap-2 text-sm no-underline transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  <Mail size={14} style={{ color: "oklch(0.65 0.16 48)" }} />
                  etunimi.sukunimi@sahkoyritys.fi
                </a>
              </div>
            </div>
          </div>

          <div
            className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
            style={{ borderTop: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }}
          >
            <span>© {new Date().getFullYear()} Sähkö Yritys Oy. Kaikki oikeudet pidätetään.</span>
            <div className="flex gap-4">
              <span>Luotettava Kumppani – Tilaajavastuu.fi</span>
              <span>KNX Partner</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Mobile sticky bottom bar ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-[90] md:hidden flex border-t"
        style={{ background: "oklch(0.15 0.05 250)", borderColor: "rgba(255,255,255,0.1)" }}
      >
        <a
          href="mailto:jouni.vaisanen@sahkoyritys.fi"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 text-white font-semibold text-sm border-r no-underline"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <Mail size={16} />
          Sähköposti
        </a>
        <Link
          href="/tarjouspyynto"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 font-semibold text-sm text-white no-underline"
          style={{ background: "oklch(0.65 0.16 48)" }}
        >
          Pyydä tarjous
          <ChevronRight size={14} />
        </Link>
      </div>
    </div>
  );
}
