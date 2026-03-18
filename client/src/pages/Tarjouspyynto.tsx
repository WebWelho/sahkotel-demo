import Layout from "@/components/Layout";
import { Mail, MapPin, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Tarjouspyynto() {
  const [form, setForm] = useState({ nimi: "", email: "", puhelin: "", viesti: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Tarjouspyyntö – " + form.nimi);
    const body = encodeURIComponent(
      `Nimi: ${form.nimi}\nSähköposti: ${form.email}\nPuhelin: ${form.puhelin}\n\nViesti:\n${form.viesti}`
    );
    window.location.href = `mailto:jouni.vaisanen@sahkoyritys.fi?subject=${subject}&body=${body}`;
    setSent(true);
  };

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
            Tarjouspyyntö
          </h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(255,255,255,0.75)" }}>
            Ota yhteyttä – lähetä sähköpostia, niin räätälöimme juuri Teille sopivan tarjouksen. Palaamme asiaan mahdollisimman pian.
          </p>
        </div>
      </section>

      {/* Form + contact */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2
                className="text-2xl font-bold mb-6"
                style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}
              >
                Lähetä viesti
              </h2>
              {sent ? (
                <div
                  className="rounded-xl p-6 text-center"
                  style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
                >
                  <div className="text-2xl mb-2">✓</div>
                  <div className="font-semibold mb-1" style={{ color: "oklch(0.22 0.07 250)" }}>
                    Kiitos viestistäsi!
                  </div>
                  <div className="text-sm" style={{ color: "oklch(0.45 0.03 250)" }}>
                    Sähköpostiohjelma avautuu – lähetä viesti sieltä.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "oklch(0.22 0.07 250)" }}>
                      Nimi *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.nimi}
                      onChange={(e) => setForm({ ...form, nimi: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        border: "1.5px solid oklch(0.90 0.008 240)",
                        background: "white",
                        color: "oklch(0.22 0.07 250)",
                      }}
                      placeholder="Etunimi Sukunimi"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "oklch(0.22 0.07 250)" }}>
                      Sähköposti *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        border: "1.5px solid oklch(0.90 0.008 240)",
                        background: "white",
                        color: "oklch(0.22 0.07 250)",
                      }}
                      placeholder="nimi@esimerkki.fi"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "oklch(0.22 0.07 250)" }}>
                      Puhelinnumero
                    </label>
                    <input
                      type="tel"
                      value={form.puhelin}
                      onChange={(e) => setForm({ ...form, puhelin: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        border: "1.5px solid oklch(0.90 0.008 240)",
                        background: "white",
                        color: "oklch(0.22 0.07 250)",
                      }}
                      placeholder="+358 40 123 4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "oklch(0.22 0.07 250)" }}>
                      Viesti *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.viesti}
                      onChange={(e) => setForm({ ...form, viesti: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                      style={{
                        border: "1.5px solid oklch(0.90 0.008 240)",
                        background: "white",
                        color: "oklch(0.22 0.07 250)",
                      }}
                      placeholder="Kerro tarjouspyynnöstäsi..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white transition-all hover:opacity-90"
                    style={{ background: "oklch(0.65 0.16 48)", fontFamily: "'Syne', sans-serif" }}
                  >
                    Lähetä tarjouspyyntö
                    <ChevronRight size={16} />
                  </button>
                </form>
              )}
            </div>

            {/* Contact info */}
            <div>
              <h2
                className="text-2xl font-bold mb-6"
                style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}
              >
                Yhteystiedot
              </h2>
              <div className="flex flex-col gap-4">
                <div
                  className="rounded-xl p-5"
                  style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
                >
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.16 48)" }} />
                    <div>
                      <div className="font-semibold mb-1" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                        Kaupunki (pääkonttori)
                      </div>
                      <div className="text-sm" style={{ color: "oklch(0.45 0.03 250)" }}>
                        Isoharjantie 4, Rakennus S3, 2. krs<br />
                        71800 Kaupunki<br />
                        Innocum yrityskeskus, Harjamäki
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="rounded-xl p-5"
                  style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
                >
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.16 48)" }} />
                    <div>
                      <div className="font-semibold mb-1" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                        Kaupunki
                      </div>
                      <div className="text-sm" style={{ color: "oklch(0.45 0.03 250)" }}>
                        Vasaratie 2<br />
                        73300 Kaupunki
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="rounded-xl p-5"
                  style={{ background: "oklch(0.97 0.003 240)", border: "1px solid oklch(0.90 0.008 240)" }}
                >
                  <div className="flex items-start gap-3">
                    <Mail size={18} className="shrink-0 mt-0.5" style={{ color: "oklch(0.65 0.16 48)" }} />
                    <div>
                      <div className="font-semibold mb-1" style={{ color: "oklch(0.22 0.07 250)", fontFamily: "'Syne', sans-serif" }}>
                        Sähköposti
                      </div>
                      <div className="text-sm" style={{ color: "oklch(0.45 0.03 250)" }}>
                        Sähköpostiosoitteet ovat muotoa:<br />
                        <strong>etunimi.sukunimi@sahkoyritys.fi</strong>
                      </div>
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
