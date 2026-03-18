import Layout from "@/components/Layout";

const categories = [
  {
    title: "Linjasaneeraukset",
    items: [
      "As.Oy Kanervapossu saunaremontit, 2005",
      "Kerrostalo Jormankulman peruskorjaus, 2010",
      "Mainiovire Oy asumispalveluasuntolan saneeraus Juontotie 7C, 2010",
      "As. Oy Hallikatu 15, LVIS sähkösaneeraus 2015",
      "Kiint. Oy Kalevanpuisto, LVIS sähkösaneeraus IV konehuone 2015",
      "As Oy Minna Canthinkatu 60, LVIS sähkösaneeraus 2016",
      "Kuopion tukitalo 2017",
      "As Oy Kotkankallionkatu 1, LVIS sähkösaneeraus 2017",
      "As Oy Haapaniemenkatu 42, LVIS sähkösaneeraus 2018",
      "As Oy Raviradantie 1, LVIS sähkösaneeraus 2018",
      "As Oy Hallituskatu 8, LVIS sähkösaneeraus 2018",
      "As Oy Huuhankatu 5, LVIS sähkösaneeraus 2018",
      "As Oy Haapaniemenkatu 1, LVIS sähkösaneeraus 2019",
      "As Oy Puijonkatu 41, LVIS sähkösaneeraus 2019",
      "As Oy Kuopion Mäkisato, LVIS sähkösaneeraus 2020",
      "As Oy Tasavallankatu 4, LVIS sähkösaneeraus 2021",
      "As Oy Rajalansato, osittainen LVIS sähkösaneeraus 2021",
      "As Oy Rinnepankko, 72 huoneistoa, LVIS sähkösaneeraus 2021",
    ],
  },
  {
    title: "Liiketilat – uudet ja saneeraukset",
    items: [
      "Oikeusministeriön tilat saneeraus, 2006",
      "Säästöpankki Optia Kuopion konttori, muutostyö, 2008",
      "Sokos Hotelli Tahkovuori saneeraus, 2009",
      "Mehiläinen Oy, saneeraus, 2013",
      "RAY pelaamo, saneeraus, 2013",
      "Ykkösrasti kuntosali, saneeraus, 2013",
      "Pikkumetsän kiinteistöt, Sale Neulamäki, sähkösaneeraus 2014",
      "Pikkumetsän kiinteistöt, Sale Neulamäki, liikekiinteistö sähkösaneeraus 2015",
      "Lassila & Tikanoja toimitilamuutos, Telkkistentie 1, Kuopio 2015",
      "Mc Donalds Kuopio, Tehdaskatu, saneeraus 2015",
      "Liikekeskus Isocee kattoparkki, saneeraus 2016",
      "Hotelli Puijonsarvi, vanha osa 1967, LVIS sähkösaneeraus 2016",
      "Mc Donalds Kempele, saneeraus 2016",
      "Mc Donalds Hämeenlinna Hämeensaari, saneeraus 2017",
      "Sokos Kuopio, S-pankki, muutostyö 2017",
      "Mc Donalds Mikkeli, saneeraus 2017",
      "Mc Donalds Turku, saneeraus 2018",
      "Mc Donalds Porvoo, saneeraus 2018",
      "Alko, prisman kiinteistö, Kuopio 2018",
      "Mc Donalds Hämeenlinna, Tiiriö, saneeraus 2018",
      "Mc Donalds Tampere, Lielahti, saneeraus 2018",
      "Mc Donalds Kokkola, saneeraus 2018",
      "Mc Donalds Vantaa, varisto, saneeraus 2018",
      "Mc Donalds Jyväskylä, Tourula saneeraus 2018",
      "Mc Donalds Kouvola, saneeraus 2018",
      "Mc Donalds Lahti, Laune saneeraus 2018",
      "Mc Donalds Helsinki, Forum, saneeraus 2018",
      "Mc Donalds Joensuu, Niittykumpu, saneeraus 2019",
      "Mc Donalds Helsinki, Kamppi, saneeraus 2019",
      "Mc Donalds Järvenpää, saneeraus 2019",
      "Mc Donalds Lappeenranta, saneeraus 2019",
      "Bittium Biosignals 2019",
      "Hotelli Puijonsarvi, ravintola Ehta 2019",
      "Hotelli Puijonsarvi, keittiö Frans and Sophie 2019",
      "Säästöpankki Optia Kuopion konttori, valaistussaneeraus, 2019",
      "Apteekkarin kattoterassi 2019",
      "S-Market Vuorela, laajennus 2020",
      "Mc Donalds Turku, uudiskohde 2020",
      "Mc Donalds Pirkkala, uudiskohde 2020",
      "HopHaus Kuopio, saneeraus 2020",
      "SALE Jynkkä, uudiskohde 2020",
      "Salmen metalli, uudiskohde, 2021",
      "Mc Donalds saneerauksia, 2021",
      "Lääkärikeskus mehiläinen, saneeraus 2021",
      "S-Market Pitkälahti, saneeraus 2021",
      "Aamupalaravintola Sokos Hotelli, saneeraus 2021",
      "Myllymäki, pysäköintialueen sähkötyöt 2021",
      "Sale Särkiniemi, uudiskohde 2021",
      "Autopesula, CarWash, Prisma, uudiskohde 2021",
      "Prisma neuvottelutila, saneeraus 2021",
      "KOy Kaivotie 36, laajennus 2023",
      "Cityvarasto ja Bilia autokauppa, saneeraustilat 2023",
      "Puijonsarvi hotelli, saneeraus 2023",
      "Taidemuseon kokoelmatilat, uudiskohde 2023",
      "Maaningan osuuspankki, saneeraus 2023",
    ],
  },
  {
    title: "Tahkovuori",
    items: [
      "Useita loma-asuntoja, pääosin paritaloja",
      "Pizzeria Väinö toimitila saneeraus, 2004",
      "Rivitalo Karitahko",
      "Liiketalo Tahko Centro, 2007",
      "Tahko-Tours Ravintola ja Kirkko, 2013",
      "Tahkon Keskustan virkistys- ja lähiliikunta-alue 2014",
      "HopHaus Tahkovuori, saneeraus 2020",
    ],
  },
  {
    title: "Kaupunki",
    items: [
      "Useita omakotitaloja ja loma-asuntoja",
      "Korpiahon Hunaja toimitila saneeraus",
      "Gasthaus Lastulahti toimitila saneeraus",
      "Matkailukeskus Taitoloma, 2005",
      "Kaupunkin Lähivakuutuksen toimitilojen saneeraus, 2010",
      "Savon Tarviketalo / SavonPysäkin saneeraus",
      "Katuvalaistus Golftie ja Tammikuja",
      "Pajulahden koulu ja päiväkoti, 2010",
      "LVI-Liiketalo LVI Tahko",
      "Kaupunkin kaupunki virastotalo, eläinlääkäri tilat, 2012",
      "Leipomo Liepuska, laajennus, 2012",
      "Esikoulutilojen muutostyö, 2013",
      "Kaupunkin OP uusi konttori-tilamuutos 2019",
    ],
  },
  {
    title: "Kaupunki",
    items: [
      "Omakotitaloja",
      "Siilinkeskus Pizzeria Siilimaxi saneeraus, 2005",
      "Rivitalo As. Oy Kotikoivikko, 2005",
      "Päiväkoti Pilvilinnan laajennus, 2005",
      "Rivitalo As. Oy Siilinjärven Paratiisi, 2007",
      "Rivitalo As. Oy Siilinjärven Rauhala, 2007",
      "Siilinjärven kunnan teknisen toimen tilojen peruskunnostus, Innocum S1, 2010",
      "Kotipalvelun tilojen peruskunnostus Innocum S1, 2010",
      "Lastensuojelun tilojen peruskunnostus, Innocum S1, 2011",
      "Innocum S1 pysäköintialueen laajennus",
      "Elisan tilojen laajennus ja peruskunnostus Innocum S1",
      "Hyvinvointineuvolan laajennus Innocum S1",
      "Sakupe pysäköintialueen laajennus, Innocum, 2012",
      "KR-Engineering halli, 2012",
      "Lähivakuutus Lapinlahti konttori saneeraus, 2012",
      "Ruokoniemen leirikeskus, saneeraus, 2013",
      "Kihmulan palvelukoti, 2014",
      "Siilinjärven Osuuspankki, 3 krs. sähkösaneeraus 2015",
      "Siilinjärven vedenpuhdistamo, valvomorakennus 2017",
      "ABC Kaupunki, valaistusmuutos 2021",
      "Huoltohalli, Toukolantie, uudiskohde 2021",
      "Pelastusasema Kaupunki, uudiskohde 2023",
      "Autosuoja Karjalainen, uudiskohde 2023",
    ],
  },
  {
    title: "Kuopio / Saaristokaupunki",
    items: [
      "Useita omakotitaloja saaristokaupungin alueella",
      "Jynkänvuoren päiväkodin aluevalaistus, 2006",
      "Ratsastustalli, Sorsasalo",
      "Inkilänmäen Seurakuntasali saneeraus, 2007",
      "Maljalahden vierasvenesatama, valaistus, 2007",
      "Ratsastusmaneesi, Sorsasalo, 2008",
      "Rivitalo As. Oy Savolanpellonkuja 2, 2008",
      "SCA Packaging Finland toimitilat, 2008",
      "Muotoiluakatemia saneeraus, 2008",
      "OAJ toimitilojen saneeraus, 2009",
      "Niuvanniemen sairaala ulkopihojen valaistus, 2009",
      "OAJ Kuopion konttori, valaistussaneeraus, 2009",
      "Finnlamelli Esittelytalon sähkötyöt, 2009",
      "Messutalo Villa Valo Helminauha 18, 2010",
      "Suomen teollisuuskiinteistöt laajennus, 2011",
      "As. Oy Kanavaharjunkatu 18, rivitalo ja kerrostalo, 2014",
      "Kuopion Pursiseura, Toimintakeskus Luotsi, 2014",
    ],
  },
  {
    title: "Kuopion Oikeus- ja Poliisitalo",
    items: [
      "Teatterin puoleinen siipi 2. ja 3. krs saneeraus, 2009",
      "Kellarikerros, 2010",
      "Lupakanslia, 2010",
      "Käräjäoikeuden tilat, 2010",
    ],
  },
  {
    title: "Kuopion Yliopisto",
    items: [
      "Snellmania – Biotieteen laitoksen korjaus Vaihe I 4. kerros, 2007",
      "Snellmania – Suuri luentosali ajanmukaistaminen, 2007",
      "Snellmania – Lääketieteellisen biokemian ja välineh. korjaus, 2008",
      "Snellmania – Biotieteen laitoksen korjaus vaihe II 3. kerros, 2008",
      "Snellmania – Biotieteen laitoksen korjaus vaihe III 2. kerros, 2009",
      "Snellmania – Hallinnon käytävä 2. kerros, 2009",
      "Snellmania – Kirjasto, saneeraus 2020",
      "Yliopisto, huoltotie, aluevalaistus, 2021",
      "Canthia – Kliininen tutkimusyksikkö 4. krs, 2008",
      "Canthia – Ravitsemustieteen korjaus vaihe I 4.kerros, 2009",
      "Canthia – Patologian laitoksen korjaus vaihe I 5. kerros, 2009",
      "Canthia – Opetusmikroluokat, 2011",
      "Canthia – Tiedekunnan tilat, 2011",
      "Canthia – Bioteknia tilamuutokset, 2011",
      "Bioteknia – Logistiikkakeskuksen saneeraus 1. krs 2017",
    ],
  },
  {
    title: "Muut alueet",
    items: [
      "Toivala, Haaparinne – useita omakotitaloja",
      "Kaupunki – omakotitalojen saneerauksia",
      "Juicen Tori, valaistussaneeraus 2019",
      "S-market Kaupunki, saneeraus 2023",
      "Riistavesi – omakotitaloja",
      "Palvelukoti Veeruska, 2011",
      "Vehmersalmi – omakotitaloja",
    ],
  },
];

export default function Referenssit() {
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
            Referenssejämme
          </h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(255,255,255,0.75)" }}>
            Vuosien varrella olemme toteuttaneet satoja kohteita Kuopion seudulla ja ympäri Suomea.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((cat) => (
              <div key={cat.title}>
                <h2
                  className="text-xl font-bold mb-4 pb-2"
                  style={{
                    color: "oklch(0.22 0.07 250)",
                    fontFamily: "'Syne', sans-serif",
                    borderBottom: "2px solid oklch(0.65 0.16 48)",
                  }}
                >
                  {cat.title}
                </h2>
                <ul className="flex flex-col gap-1.5">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm pl-3"
                      style={{
                        color: "oklch(0.35 0.03 250)",
                        borderLeft: "2px solid oklch(0.90 0.008 240)",
                      }}
                    >
                      {item}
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
