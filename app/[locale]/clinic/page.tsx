const translations = {
  fr: {
    announcement: "PARIS · MAISON LUMIÈRE · MÉDECINE ESTHÉTIQUE",
    nav: ["Accueil", "La clinique", "Traitements", "Contact"],
    booking: "PRENDRE RENDEZ-VOUS ↗",
    eyebrow: "MAISON LUMIÈRE · PARIS",
    title: "La clinique",
    subtitle: "Un écrin dédié à la beauté naturelle.",
    intro: "Au cœur de Paris, Maison Lumière vous accueille dans un espace raffiné, pensé pour votre confort et votre sérénité.",
    discover: "DÉCOUVRIR",
    aboutLabel: "NOTRE MAISON",
    aboutTitle: "L'élégance au service de votre beauté.",
    aboutText: "Maison Lumière est née d'une conviction : la beauté se révèle avec délicatesse. Notre clinique allie expertise médicale, écoute attentive et atmosphère apaisante.",
    aboutText2: "Chaque détail, de l'accueil au suivi, est pensé pour vous offrir une expérience unique et personnalisée.",
    valuesLabel: "NOS VALEURS",
    valuesTitle: "Ce qui nous guide, chaque jour.",
    values: [
      ["01", "L'écoute", "Comprendre vos attentes avant tout traitement."],
      ["02", "La précision", "Des gestes mesurés, adaptés à votre visage."],
      ["03", "Le naturel", "Préserver votre identité et vos expressions."]
    ],
    philosophyLabel: "NOTRE PHILOSOPHIE",
    philosophyTitle: "La beauté, sans jamais la figer.",
    philosophyText: "Nous croyons en une médecine esthétique subtile, qui respecte l'harmonie de chaque visage et révèle votre éclat naturel.",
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
    eyebrow: "MAISON LUMIÈRE · PARIS",
    title: "Our Clinic",
    subtitle: "A haven dedicated to natural beauty.",
    intro: "In the heart of Paris, Maison Lumière welcomes you to a refined space designed for your comfort and serenity.",
    discover: "DISCOVER",
    aboutLabel: "OUR MAISON",
    aboutTitle: "Elegance in the service of your beauty.",
    aboutText: "Maison Lumière was born from a conviction: beauty is revealed with delicacy. Our clinic combines medical expertise, attentive listening and a soothing atmosphere.",
    aboutText2: "Every detail, from welcome to follow-up, is designed to offer you a unique and personalized experience.",
    valuesLabel: "OUR VALUES",
    valuesTitle: "What guides us, every day.",
    values: [
      ["01", "Listening", "Understanding your expectations before any treatment."],
      ["02", "Precision", "Measured gestures, tailored to your face."],
      ["03", "Natural beauty", "Preserving your identity and expressions."]
    ],
    philosophyLabel: "OUR PHILOSOPHY",
    philosophyTitle: "Beauty, never frozen.",
    philosophyText: "We believe in subtle aesthetic medicine that respects the harmony of every face and reveals your natural radiance.",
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
    eyebrow: "ميزون لوميير · باريس",
    title: "العيادة",
    subtitle: "فضاء راقٍ مخصص للجمال الطبيعي.",
    intro: "في قلب باريس، تستقبلك ميزون لوميير في فضاء أنيق صمم لراحتك وطمأنينتك.",
    discover: "اكتشفي",
    aboutLabel: "دارنا",
    aboutTitle: "الأناقة في خدمة جمالك.",
    aboutText: "ولدت ميزون لوميير من قناعة راسخة: الجمال يبرز بالرقي والدقة. تجمع عيادتنا بين الخبرة الطبية والإصغاء الدقيق والأجواء الهادئة.",
    aboutText2: "كل تفصيل، من الاستقبال إلى المتابعة، مصمم ليمنحك تجربة فريدة وشخصية.",
    valuesLabel: "قيمنا",
    valuesTitle: "ما يوجهنا كل يوم.",
    values: [
      ["01", "الإصغاء", "فهم تطلعاتك قبل أي علاج."],
      ["02", "الدقة", "لمسات مدروسة تناسب ملامح وجهك."],
      ["03", "الطبيعية", "الحفاظ على هويتك وتعابيرك."]
    ],
    philosophyLabel: "فلسفتنا",
    philosophyTitle: "جمال لا يتجمد أبداً.",
    philosophyText: "نؤمن بطب تجميلي رقيق يحترم تناسق كل وجه ويبرز إشراقتك الطبيعية.",
    contactLabel: "ميزون لوميير · باريس",
    contactTitle: "جمالك يستحق عناية خاصة.",
    contactText: "لنخصص الوقت للحديث عن تطلعاتك.",
    contactButton: "تواصلي معنا ↗",
    footer: "فن الجمال"
  }
} as const;

const valueImages = [
  "https://images.pexels.com/photos/3985294/pexels-photo-3985294.jpeg",
  "https://images.pexels.com/photos/3985307/pexels-photo-3985307.jpeg",
  "https://images.pexels.com/photos/3764172/pexels-photo-3764172.jpeg"
];

export default async function ClinicPage({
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
          <a href="/fr/clinic">FR</a>
          <a href="/en/clinic">EN</a>
          <a href="/ar/clinic">AR</a>
        </div>
        <a href="https://wa.me/212600000000" className="botox-booking">{t.booking}</a>
      </header>

      <section className="botox-hero">
        <img src="https://images.pexels.com/photos/3985294/pexels-photo-3985294.jpeg" alt="Maison Lumière clinic" />
        <div className="botox-hero-overlay" />
        <div className="botox-hero-content">
          <p>{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <h2>{t.subtitle}</h2>
          <span>{t.intro}</span>
          <a href="#maison">{t.discover} ↗</a>
        </div>
        <div className="botox-hero-signature">MAISON LUMIÈRE · PARIS</div>
      </section>

      <section className="botox-about" id="maison">
        <div className="botox-about-image">
          <img src={valueImages[0]} alt="Clinic consultation" loading="lazy" />
        </div>
        <div className="botox-about-content">
          <p className="botox-eyebrow">{t.aboutLabel}</p>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
          <p>{t.aboutText2}</p>
        </div>
      </section>

      <section className="botox-benefits">
        <p className="botox-eyebrow">{t.valuesLabel}</p>
        <h2>{t.valuesTitle}</h2>
        <div className="botox-benefits-grid">
          {t.values.map((value, index) => (
            <article className="botox-benefit-card" key={value[0]}>
              <div className="botox-benefit-image">
                <img src={valueImages[index]} alt={value[1]} loading="lazy" />
              </div>
              <span>{value[0]}</span>
              <h3>{value[1]}</h3>
              <p>{value[2]}</p>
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