const translations = {
  fr: {
    announcement: "PARIS · MAISON LUMIÈRE · MÉDECINE ESTHÉTIQUE",
    nav: ["Accueil", "La clinique", "Traitements", "Contact"],
    booking: "PRENDRE RENDEZ-VOUS ↗",
    eyebrow: "L'ART DE LA BEAUTÉ NATURELLE",
    title: "Révélez votre beauté naturelle.",
    subtitle: "Une médecine esthétique délicate, précise et personnalisée, au cœur de Paris.",
    discover: "DÉCOUVRIR NOS SOINS",
    treatmentsLabel: "NOS TRAITEMENTS",
    treatmentsTitle: "Des soins pensés pour votre harmonie.",
    treatments: [
      ["Botox", "Atténuer les rides d'expression tout en préservant votre naturel.", "/traitements/botox"],
      ["Acide hyaluronique", "Restaurer les volumes et l'éclat, en toute subtilité.", "/traitements/acide-hyaluronique"],
      ["La clinique", "Découvrez notre espace dédié à la beauté et au bien-être.", "/clinic"]
    ],
    discoverMore: "DÉCOUVRIR ↗",
    philosophyLabel: "NOTRE PHILOSOPHIE",
    philosophyTitle: "La beauté, sans jamais la figer.",
    philosophyText: "Chez Maison Lumière, chaque visage est unique. Notre approche repose sur l'écoute, la mesure et le respect de votre identité, pour un résultat harmonieux et naturel.",
    contactLabel: "MAISON LUMIÈRE · PARIS",
    contactTitle: "Votre beauté mérite une attention unique.",
    contactText: "Prenons le temps d'échanger sur vos attentes.",
    contactButton: "NOUS CONTACTER ↗",
    footer: "L'ART DE LA BEAUTÉ"
  },
  en: {
    announcement: "PARIS · MAISON LUMIÈRE · AESTHETIC MEDICINE",
    nav: ["Home", "Our Clinic", "Treatments", "Contact"],
    booking: "BOOK AN APPOINTMENT ↗",
    eyebrow: "THE ART OF NATURAL BEAUTY",
    title: "Reveal your natural beauty.",
    subtitle: "Delicate, precise and personalized aesthetic medicine in the heart of Paris.",
    discover: "DISCOVER OUR TREATMENTS",
    treatmentsLabel: "OUR TREATMENTS",
    treatmentsTitle: "Care designed for your harmony.",
    treatments: [
      ["Botox", "Soften expression lines while preserving your natural look.", "/traitements/botox"],
      ["Hyaluronic acid", "Restore volume and radiance, with subtlety.", "/traitements/acide-hyaluronique"],
      ["Our Clinic", "Discover our space dedicated to beauty and well-being.", "/clinic"]
    ],
    discoverMore: "DISCOVER ↗",
    philosophyLabel: "OUR PHILOSOPHY",
    philosophyTitle: "Beauty, never frozen.",
    philosophyText: "At Maison Lumière, every face is unique. Our approach is based on listening, moderation and respect for your identity, for a harmonious and natural result.",
    contactLabel: "MAISON LUMIÈRE · PARIS",
    contactTitle: "Your beauty deserves individual attention.",
    contactText: "Let's take the time to discuss your expectations.",
    contactButton: "CONTACT US ↗",
    footer: "THE ART OF BEAUTY"
  },
  ar: {
    announcement: "باريس · ميزون لوميير · الطب التجميلي",
    nav: ["الرئيسية", "العيادة", "العلاجات", "اتصل بنا"],
    booking: "احجزي موعدك ↗",
    eyebrow: "فن الجمال الطبيعي",
    title: "أبرزي جمالك الطبيعي.",
    subtitle: "طب تجميلي دقيق وشخصي في قلب باريس.",
    discover: "اكتشفي علاجاتنا",
    treatmentsLabel: "علاجاتنا",
    treatmentsTitle: "عناية مصممة لتناسق ملامحك.",
    treatments: [
      ["البوتوكس", "التخفيف من التجاعيد التعبيرية مع الحفاظ على مظهرك الطبيعي.", "/traitements/botox"],
      ["حمض الهيالورونيك", "استعادة الحجم والإشراقة بكل رقي.", "/traitements/acide-hyaluronique"],
      ["العيادة", "اكتشفي فضاءنا المخصص للجمال والرفاهية.", "/clinic"]
    ],
    discoverMore: "اكتشفي ↗",
    philosophyLabel: "فلسفتنا",
    philosophyTitle: "جمال لا يتجمد أبداً.",
    philosophyText: "في ميزون لوميير، كل وجه فريد. تعتمد مقاربتنا على الإصغاء والاعتدال واحترام هويتك، من أجل نتيجة متناسقة وطبيعية.",
    contactLabel: "ميزون لوميير · باريس",
    contactTitle: "جمالك يستحق عناية خاصة.",
    contactText: "لنخصص الوقت للحديث عن تطلعاتك.",
    contactButton: "تواصلي معنا ↗",
    footer: "فن الجمال"
  }
} as const;

const cardImages = [
  "https://images.pexels.com/photos/7581578/pexels-photo-7581578.jpeg",
  "https://images.pexels.com/photos/34775443/pexels-photo-34775443.jpeg",
  "https://images.pexels.com/photos/3985294/pexels-photo-3985294.jpeg"
];

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale =
    (["fr", "en", "ar"].includes(locale) ? locale : "fr") as keyof typeof translations;
  const t = translations[activeLocale];
  const isArabic = activeLocale === "ar";

  return (
    <main className="botox-page" dir={isArabic ? "rtl" : "ltr"} lang={activeLocale}>
      <div className="botox-announcement">{t.announcement}</div>
      <header className="botox-header">
        <a href={`/${activeLocale}`} className="botox-logo">
          MAISON <span>LUMIÈRE</span>
          <small>PARIS · BEAUTY & AESTHETICS</small>
        </a>
        <nav className="botox-nav">
          <a href={`/${activeLocale}`}>{t.nav[0]}</a>
          <a href={`/${activeLocale}/clinic`}>{t.nav[1]}</a>
          <a href={`/${activeLocale}/traitements/botox`}>{t.nav[2]}</a>
          <a href={`/${activeLocale}#contact`}>{t.nav[3]}</a>
        </nav>
        <div className="botox-languages">
          <a href="/fr">FR</a>
          <a href="/en">EN</a>
          <a href="/ar">AR</a>
        </div>
        <a href="https://wa.me/212600000000" className="botox-booking">{t.booking}</a>
      </header>

      <section className="botox-hero">
        <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=2000&q=90" alt="Luxury aesthetic skincare treatment" />
        <div className="botox-hero-overlay" />
        <div className="botox-hero-content">
          <p>{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <h2>{t.subtitle}</h2>
          <a href="#traitements">{t.discover} ↗</a>
        </div>
        <div className="botox-hero-signature">MAISON LUMIÈRE · PARIS</div>
      </section>

      <section className="botox-benefits" id="traitements">
        <p className="botox-eyebrow">{t.treatmentsLabel}</p>
        <h2>{t.treatmentsTitle}</h2>
        <div className="botox-benefits-grid">
          {t.treatments.map((item, index) => (
            <article className="botox-benefit-card" key={item[0]}>
              <div className="botox-benefit-image">
                <img src={cardImages[index]} alt={item[0]} loading="lazy" />
              </div>
              <h3>{item[0]}</h3>
              <p>{item[1]}</p>
              <a href={`/${activeLocale}${item[2]}`}>{t.discoverMore}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="botox-philosophy">
        <div className="botox-philosophy-inner">
          <p className="botox-eyebrow">{t.philosophyLabel}</p>
          <h2>{t.philosophyTitle}</h2>
          <p>{t.philosophyText}</p>
        </div>
      </section>

      <section className="botox-contact" id="contact">
        <p className="botox-eyebrow">{t.contactLabel}</p>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactText}</p>
        <a href="https://wa.me/212600000000">{t.contactButton}</a>
      </section>

      <footer className="botox-footer">
        <a href={`/${activeLocale}`} className="botox-logo">
          MAISON <span>LUMIÈRE</span>
          <small>PARIS</small>
        </a>
        <p>MAISON LUMIÈRE PARIS · {t.footer}</p>
      </footer>
    </main>
  );
}