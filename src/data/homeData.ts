export type Locale = "en" | "ar";

export interface BilingualText {
  en: string;
  ar: string;
}

export interface NavDropdownItem {
  label: BilingualText;
  href: BilingualText;
}

export interface HeroSlide {
  id: number;
  image: string;
  title: BilingualText;
  subtitle?: BilingualText;
  buttonLabel?: BilingualText;
  buttonHref?: string;
}

export interface QuickLinkPill {
  label: string;
  href: string;
}

export interface DivisionItem {
  badge: string;
  title: BilingualText;
  description: BilingualText;
  image: BilingualText;
}

export interface PartnerLogo {
  name: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  avatar: string;
  quote: BilingualText;
}

export interface ContactInfoItem {
  id: string;
  icon: "phone" | "mapPin" | "clock" | "navigation" | "mail";
  label: BilingualText;
  value: BilingualText;
  href?: string;
  external?: boolean;
}

export interface FooterLink {
  label: BilingualText;
  href: BilingualText;
}

export const BRAND_ASSETS = {
  headerLogo: "https://pcbs.puiux.org/wp-content/uploads/2025/11/Logo.svg",
  footerLogo: "https://pcbs.puiux.org/wp-content/uploads/2025/11/footer-logo.svg",
  puiuxLogo: "https://puiux.com/wp-content/uploads/2021/09/Logo-Black-Copress.svg",
  calendarIcon: "https://pcbs.puiux.org/wp-content/uploads/2025/11/calender.png",
  careerBg: "https://pcbs.puiux.org/wp-content/uploads/2025/11/joinus-bg-scaled.jpg",
};

export const NAV_DATA = {
  home: {
    label: { en: "Home", ar: "الرئيسية" },
    href: { en: "https://pcbs.puiux.org/", ar: "https://pcbs.puiux.org/ar/" },
  },
  aboutLabel: { en: "About Us", ar: "من نحن" },
  aboutDropdown: [
    {
      label: { en: "Who We Are", ar: "من نحن" },
      href: {
        en: "https://pcbs.puiux.org/about/#who-we-are",
        ar: "https://pcbs.puiux.org/ar/about/#who-we-are",
      },
    },
    {
      label: { en: "Our Expertise", ar: "خبراتنا" },
      href: {
        en: "https://pcbs.puiux.org/about/#our-expertise",
        ar: "https://pcbs.puiux.org/ar/about/#our-expertise",
      },
    },
    {
      label: { en: "Vision & Mission", ar: "الرؤية والرسالة" },
      href: {
        en: "https://pcbs.puiux.org/about/#vision-mission",
        ar: "https://pcbs.puiux.org/ar/about/#vision-mission",
      },
    },
    {
      label: { en: "Founder Message", ar: "رسالة المؤسس" },
      href: {
        en: "https://pcbs.puiux.org/about/#founder-message",
        ar: "https://pcbs.puiux.org/ar/about/#founder-message",
      },
    },
    {
      label: { en: "CEO Message", ar: "رسالة الرئيس التنفيذي" },
      href: {
        en: "https://pcbs.puiux.org/about/#ceo-message",
        ar: "https://pcbs.puiux.org/ar/about/#ceo-message",
      },
    },
    {
      label: { en: "Statistics", ar: "الإحصائيات" },
      href: {
        en: "https://pcbs.puiux.org/about/#stats",
        ar: "https://pcbs.puiux.org/ar/about/#stats",
      },
    },
    {
      label: { en: "Our People", ar: "فريق عملنا" },
      href: {
        en: "https://pcbs.puiux.org/about/#our-people",
        ar: "https://pcbs.puiux.org/ar/about/#our-people",
      },
    },
    {
      label: { en: "Certificates", ar: "الشهادات" },
      href: {
        en: "https://pcbs.puiux.org/about/#ims",
        ar: "https://pcbs.puiux.org/ar/about/#ims",
      },
    },
    {
      label: { en: "Commitments", ar: "الالتزامات" },
      href: {
        en: "https://pcbs.puiux.org/about/#commitments",
        ar: "https://pcbs.puiux.org/ar/about/#commitments",
      },
    },
  ] as NavDropdownItem[],
  links: [
    {
      label: { en: "Divisions", ar: "الأقسام" },
      href: {
        en: "https://pcbs.puiux.org/services/",
        ar: "https://pcbs.puiux.org/ar/services/",
      },
    },
    {
      label: { en: "Products & Services", ar: "المنتجات والخدمات" },
      href: {
        en: "https://pcbs.puiux.org/products/",
        ar: "https://pcbs.puiux.org/ar/products/",
      },
    },
    {
      label: { en: "Projects", ar: "المشاريع" },
      href: {
        en: "https://pcbs.puiux.org/projects/",
        ar: "https://pcbs.puiux.org/ar/projects/",
      },
    },
    {
      label: { en: "Career", ar: "الوظائف" },
      href: {
        en: "https://pcbs.puiux.org/career-2/",
        ar: "https://pcbs.puiux.org/ar/career-2/",
      },
    },
    {
      label: { en: "Contact Us", ar: "تواصل معنا" },
      href: {
        en: "https://pcbs.puiux.org/contact/",
        ar: "https://pcbs.puiux.org/ar/contact/",
      },
    },
  ],
  profileCta: {
    label: { en: "Download Profile", ar: "تحميل الملف التعريفي" },
    href: {
      en: "https://pcbsksa-my.sharepoint.com/:b:/g/personal/s_jeelani_pcbs_com_sa/IQAIEYJBnDUJTapHDTb5zqmnAe0GNT6wuv9lQH9KQZZ4WZo?e=Y9vRlD",
      ar: "https://pcbsksa-my.sharepoint.com/:b:/g/personal/s_jeelani_pcbs_com_sa/IQBMQ2KV9JzrTKODMmpvYCwEAUEapiRWn3OR_-LNDQ84Qt8?e=SJXitD",
    },
  },
  langToggleLabel: {
    en: "عربي",
    ar: "EN",
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: "https://pcbs.puiux.org/wp-content/uploads/2026/03/JUBAIL-UNIVERSITY.jpg",
    title: { en: "Precast Cladding Panels", ar: "مصممة من أجل التميز" },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: { en: "JUBAIL University", ar: "" },
    buttonHref: "https://pcbs.puiux.org/project/laboratory-and-quality-control/",
  },
  {
    id: 2,
    image: "https://pcbs.puiux.org/wp-content/uploads/2026/07/unnamed-new.jpg",
    title: { en: "Car Parking Project", ar: "مصممة من أجل التميز" },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: {
      en: "Bahrain - King Abdullah Bin Abdul-Aziz Medical City",
      ar: "",
    },
    buttonHref:
      "https://pcbs.puiux.org/project/king-abdullah-bin-abdul-aziz-medical-city/",
  },
  {
    id: 3,
    image: "https://pcbs.puiux.org/wp-content/uploads/2026/07/new.jpg",
    title: { en: "Cogeneration Plant", ar: "مصممة من أجل التميز" },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: { en: "AMIRAL - Jubail", ar: "" },
    buttonHref:
      "https://pcbs.puiux.org/project/najim-cogeneration-company-ltd-sumsung/",
  },
  {
    id: 4,
    image: "https://pcbs.puiux.org/wp-content/uploads/2026/07/Updated-23.jpg",
    title: {
      en: "Cogeneration & Desalination Plant",
      ar: "مصممة من أجل التميز",
    },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: { en: "TANAJIB", ar: "" },
    buttonHref: "https://pcbs.puiux.org/project/samsung-mott-macdonald/",
  },
  {
    id: 5,
    image:
      "https://pcbs.puiux.org/wp-content/uploads/2026/06/AL-RUSHAID-_ADVANCED-POLYOLEFINS.jpg",
    title: { en: "APOC PDH UTOS", ar: "مصممة من أجل التميز" },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: { en: "AL RUSHAID", ar: "" },
    buttonHref:
      "https://pcbs.puiux.org/project/al-rushaid-advanced-polyolefins/",
  },
  {
    id: 6,
    image: "https://pcbs.puiux.org/wp-content/uploads/2026/05/eri.jpg",
    title: { en: "ALDANAH Community Dhahran", ar: "مصممة من أجل التميز" },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: { en: "ROSHN", ar: "" },
    buttonHref: "https://pcbs.puiux.org/project/roshn-bcc/",
  },
  {
    id: 7,
    image: "https://pcbs.puiux.org/wp-content/uploads/2026/05/ggggg.jpeg",
    title: { en: "280 Villas - SATORP", ar: "مصممة من أجل التميز" },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: { en: "Royal Commission Jubail", ar: "" },
    buttonHref:
      "https://pcbs.puiux.org/project/saudi-aramco-total-refining-petrochemical-co-satorp/",
  },
  {
    id: 8,
    image: "https://pcbs.puiux.org/wp-content/uploads/2026/03/DJI_0642-scaled.jpg",
    title: {
      en: "PC Accommodation EE Compound - ISKAN",
      ar: "مصممة من أجل التميز",
    },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: { en: "Riyadh", ar: "" },
    buttonHref: "https://pcbs.puiux.org/contact/",
  },
  {
    id: 9,
    image:
      "https://pcbs.puiux.org/wp-content/uploads/2026/03/WhatsApp-Image-2023-10-12-at-9.27.43-AM-14.jpeg",
    title: { en: "INDEX HOUSING", ar: "مصممة من أجل التميز" },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: { en: "Royal Commission Jubail", ar: "" },
    buttonHref: "https://pcbs.puiux.org/project/structural-precast/",
  },
  {
    id: 10,
    image: "https://pcbs.puiux.org/wp-content/uploads/2025/11/hero-bg-2.png",
    title: { en: "280 Villas - SATORP", ar: "مصممة من أجل التميز" },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: { en: "Royal Commission Jubail", ar: "" },
    buttonHref:
      "https://pcbs.puiux.org/project/saudi-aramco-total-refining-petrochemical-co-satorp/",
  },
  {
    id: 11,
    image: "https://pcbs.puiux.org/wp-content/uploads/2025/11/hero-bg-3.png",
    title: { en: "280 Villas - SATORP", ar: "مصممة من أجل التميز" },
    subtitle: {
      en: "",
      ar: "تحقيق التميّز من خلال حلول الخرسانة مسبقة الصب المبتكرة التي تحول الرؤى إلى واقع.",
    },
    buttonLabel: { en: "Royal Commission Jubail", ar: "" },
    buttonHref:
      "https://pcbs.puiux.org/project/saudi-aramco-total-refining-petrochemical-co-satorp/",
  },
];

export const ABOUT_QUICK_LINKS: Record<Locale, QuickLinkPill[]> = {
  en: [
    { label: "WHO WE ARE", href: "https://pcbs.puiux.org/about/#who-we-are" },
    {
      label: "OUR EXPERTISE",
      href: "https://pcbs.puiux.org/about/#our-expertise",
    },
    {
      label: "VISION & MISSION",
      href: "https://pcbs.puiux.org/about/#vision-mission",
    },
    {
      label: "FOUNDER MESSAGE",
      href: "https://pcbs.puiux.org/about/#founder-message",
    },
    { label: "CEO MESSAGE", href: "https://pcbs.puiux.org/about/#ceo-message" },
    {
      label: "STACS, PEOPLE & CERITIFICATES",
      href: "https://pcbs.puiux.org/about/#stats",
    },
    {
      label: "OUR COMMITMENT",
      href: "https://pcbs.puiux.org/about/#commitments",
    },
  ],
  ar: [
    { label: "من نحن", href: "https://pcbs.puiux.org/ar/about/#who-we-are" },
    {
      label: "خبراتنا",
      href: "https://pcbs.puiux.org/ar/about/#%25d8%25ae%25d8%25a8%25d8%25b1%25d8%25a7%25d8%25aa%25d9%2586%25d8%25a7",
    },
    {
      label: "الرؤية والرسالة",
      href: "https://pcbs.puiux.org/ar/about/#vision-mission",
    },
  ],
};

export const DIVISIONS_CONTENT = {
  headingPrefix: {
    en: "Operational Excellence Across",
    ar: "تميّز تشغيلي عبر",
  },
  headingHighlight: {
    en: "Divisions",
    ar: "جميع الأقسام",
  },
  subtitle: {
    en: "We go beyond production and installation",
    ar: "نحن نتجاوز الإنتاج والتركيب",
  },
  defaultPreview: {
    image: {
      en: "https://pcbs.puiux.org/wp-content/uploads/2026/03/Screenshot-2026-03-31-091452.png",
      ar: "https://pcbs.puiux.org/wp-content/uploads/2026/04/Screenshot-2026-03-31-095444.jpg",
    },
    title: {
      en: "Integrated Project Delivery",
      ar: "تنفيذ متكامل للمشاريع",
    },
    description: {
      en: "Integrated functions ensuring efficiency, accuracy, and timely execution.",
      ar: "وظائف متكاملة تضمن الكفاءة والدقة والتنفيذ في الوقت المحدد.",
    },
  },
  items: [
    {
      badge: "[01]",
      title: {
        en: "Design & Technical Support",
        ar: "التصميم والدعم الفني",
      },
      description: {
        en: "Providing design, engineering and technical support for every project.",
        ar: "تقديم الدعم في مجالات التصميم والهندسة والتقنية لكل مشروع.",
      },
      image: {
        en: "https://pcbs.puiux.org/wp-content/uploads/2026/04/Screenshot-2026-03-31-095444.jpg",
        ar: "https://pcbs.puiux.org/wp-content/uploads/2026/04/Sales-Persona-Challenger-Sale-Blog-1.webp",
      },
    },
    {
      badge: "[02]",
      title: {
        en: "Precast Manufacturing",
        ar: "تصنيع الخرسانة مسبقة الصب",
      },
      description: {
        en: "Accurate sales and estimation to keep projects on time and budget.",
        ar: "تصنيع دقيق يضمن تنفيذ المشاريع في الوقت المحدد وضمن الميزانية.",
      },
      image: {
        en: "https://pcbs.puiux.org/wp-content/uploads/2026/08/HA_1085_Fig.10_EGI_Vollert_013-6f82e306a102a0ad.jpeg",
        ar: "https://pcbs.puiux.org/wp-content/uploads/2026/04/Screenshot-2026-03-31-095444.jpg",
      },
    },
    {
      badge: "[03]",
      title: {
        en: "Installation & Project Management",
        ar: "التركيب وإدارة المشاريع",
      },
      description: {
        en: "Professional installation teams to ensure flawless execution.",
        ar: "فرق تركيب وإدارة محترفة لضمان تنفيذ متقن وسلس.",
      },
      image: {
        en: "https://pcbs.puiux.org/wp-content/uploads/2026/05/eri.jpg",
        ar: "https://pcbs.puiux.org/wp-content/uploads/2025/11/division-3.png",
      },
    },
    {
      badge: "[05]",
      title: {
        en: "Logistics & Equipment",
        ar: "اللوجستيات والمعدات",
      },
      description: {
        en: "Reliable logistics and equipment management across projects.",
        ar: "إدارة موثوقة للخدمات اللوجستية والمعدات عبر جميع المشاريع.",
      },
      image: {
        en: "https://pcbs.puiux.org/wp-content/uploads/2026/06/AL-RUSHAID-_ADVANCED-POLYOLEFINS.jpg",
        ar: "https://pcbs.puiux.org/wp-content/uploads/2025/11/division-2.png",
      },
    },
  ] as DivisionItem[],
  cta: {
    label: {
      en: "Discover Organization Divisions",
      ar: "اكتشف أقسام المنظمة",
    },
    href: {
      en: "https://pcbs.puiux.org/services/",
      ar: "https://pcbs.puiux.org/ar/services/",
    },
  },
  extraArButton: {
    label: "من نحن",
    href: "https://pcbs.puiux.org/ar/about/#who-we-are",
  },
};

export const PARTNER_STATEMENT = {
  brand: "PCBS",
  headline: {
    en: "Your Trusted Partner for Innovative Precast solutions for sustainable Construction",
    ar: "شريكك الموثوق لحلول الخرسانة مسبقة الصب المبتكرة والبناء المستدام",
  },
  ctaLabel: {
    en: "Discover More",
    ar: "اكتشف المزيد",
  },
  ctaHref: {
    en: "https://pcbs.puiux.org/products/",
    ar: "https://pcbs.puiux.org/ar/products/",
  },
};

export const PARTNERS_CONTENT = {
  heading: {
    en: "Partners in Success",
    ar: "شركاؤنا في النجاح",
  },
  items: [
    {
      name: "Partner 1",
      image: "https://pcbs.puiux.org/wp-content/uploads/2025/11/partener1.png",
    },
    {
      name: "Partner 2",
      image: "https://pcbs.puiux.org/wp-content/uploads/2025/11/partener2.png",
    },
    {
      name: "Partner 3",
      image: "https://pcbs.puiux.org/wp-content/uploads/2025/11/partener3.png",
    },
    {
      name: "Partner 4",
      image: "https://pcbs.puiux.org/wp-content/uploads/2025/11/partener4.png",
    },
    {
      name: "Partner 5",
      image: "https://pcbs.puiux.org/wp-content/uploads/2025/11/partener5.png",
    },
    {
      name: "Partner 6",
      image: "https://pcbs.puiux.org/wp-content/uploads/2025/11/partener6.png",
    },
  ] as PartnerLogo[],
};

export const CAREER_BANNER = {
  eyebrow: {
    en: "Be Part of Our Vision",
    ar: "كن جزءًا من رؤيتنا",
  },
  heading: {
    en: "Join our team of innovators and builders shaping",
    ar: "انضم لفريقنا من المبتكرين ومهندسو التشييد",
  },
  ctaLabel: {
    en: "Join Our Team",
    ar: "انضم إلى الفريق",
  },
  ctaHref: {
    en: "https://pcbs.puiux.org/",
    ar: "https://pcbs.puiux.org/ar/",
  },
};

export const TESTIMONIALS_CONTENT = {
  heading: {
    en: "What Our Customers Say",
    ar: "ماذا يقول عملاؤنا؟",
  },
  subtitle: {
    en: "We take pride in building lasting relationships. Here's what our partners and clients say about working with us.",
    ar: "نفخر ببناء علاقات مستدامة. إليكم آراء شركائنا وعملائنا حول تجربتهم معنا.",
  },
  items: [
    {
      id: "t1",
      name: "Client A",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      quote: {
        en: "PCBS delivered exceptional quality and professionalism throughout our project. Their attention to detail and commitment to deadlines made them an invaluable partner.",
        ar: "قدمت منظومة المباني (PCBS) جودة استثنائية واحترافية عالية طوال مشروعنا. إن اهتمامهم بالتفاصيل والتزامهم بالمواعيد جعلهم شريكًا لا يقدر بثمن.",
      },
    },
    {
      id: "t2",
      name: "Client B",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
      quote: {
        en: "From planning to execution, PCBS impressed us with excellent communication and technical expertise. The result was on time and on budget.",
        ar: "من مرحلة التخطيط وحتى التنفيذ، أبهرتنا منظومة المباني (PCBS) بتواصلها الممتاز وخبرتها الفنية العالية. وكانت النتيجة في الوقت المحدد وضمن الميزانية.",
      },
    },
    {
      id: "t3",
      name: "Client C",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
      quote: {
        en: "We appreciated PCBS's proactive approach — they solved unforeseen issues quickly and kept the project moving smoothly.",
        ar: "قدرنا النهج الاستباقي لمنظومة المباني  — فقد تعاملوا بسرعة مع المشكلات غير المتوقعة وحافظوا على سير المشروع بسلاسة.",
      },
    },
    {
      id: "t4",
      name: "Client D",
      avatar: "https://randomuser.me/api/portraits/men/4.jpg",
      quote: {
        en: "High standards and great craftsmanship. The PCBS team worked safely and respectfully on site, and the final delivery exceeded expectations.",
        ar: "معايير عالية وحرفية ممتازة. عمل فريق منظومة المباني بأمان واحترام في الموقع، وكانت النتيجة النهائية تفوق التوقعات.",
      },
    },
    {
      id: "t5",
      name: "Client E",
      avatar: "https://randomuser.me/api/portraits/men/5.jpg",
      quote: {
        en: "Reliable, responsive and skilled. PCBS became a trusted extension of our team and delivered measurable value.",
        ar: "موثوقون وسريعو الاستجابة وماهرون. أصبح فريق منظومة المباني امتدادًا موثوقًا لفريقنا وقدم قيمة ملموسة.",
      },
    },
    {
      id: "t6",
      name: "Client F",
      avatar: "https://randomuser.me/api/portraits/men/6.jpg",
      quote: {
        en: "That fantastic.",
        ar: "هذا رائع.",
      },
    },
    {
      id: "t7",
      name: "Client G",
      avatar: "https://randomuser.me/api/portraits/men/7.jpg",
      quote: {
        en: "",
        ar: "جيد جدًا.",
      },
    },
  ] as TestimonialItem[],
};

export const CONTACT_CONTENT = {
  heading: {
    en: "Get in Touch –We're Here to Help!",
    ar: "اتصل بنا فنحن هنا لمساعدتك",
  },
  subtitle: {
    en: "Have a question or need assistance? We're here to help. Reach out to us anytime.",
    ar: "هل تملك سؤالا أو تحتاج إلى مساعدة؟ نحن هنا لمساعدتك.. أرسل لنا ما تريد",
  },
  infoItems: [
    {
      id: "phone",
      icon: "phone",
      label: { en: "Contact Number", ar: "خدمة العملاء" },
      value: { en: "+966138207470", ar: "+966138207470" },
      href: "tel:+966138207470",
    },
    {
      id: "address",
      icon: "mapPin",
      label: { en: "Address", ar: "أين تجدنا" },
      value: {
        en: "Dammam - 2nd Industrial - KSA",
        ar: "الدمام - المنطقة الصناعية الثانية - المملكة العربية السعودية",
      },
      href: "https://www.google.com/maps/place//@26.2768345,49.9065628,1011m/data=!3m1!1e3?entry=tts&g_ep=EgoyMDI2MDIwNC4wIPu8ASoASAFQAw%3D%3D&skid=c230fc7a-a799-42e4-bfc7-4b87b73dea99",
      external: true,
    },
    {
      id: "hours",
      icon: "clock",
      label: { en: "Working Hours", ar: "ساعات العمل" },
      value: {
        en: "Sunday – Thursday, 7:30 AM – 4:30 PM",
        ar: "من الأحد إلى الخميس، من الساعة 7:30 صباحاً إلى 4:30 مساءً",
      },
    },
    {
      id: "location",
      icon: "navigation",
      label: { en: "Our Location", ar: "موقعنا" },
      value: { en: "Company HQ Address", ar: "عنوان المقر الرئيسي للشركة" },
      href: "https://www.google.com/maps/place//@26.2768345,49.9065628,1011m/data=!3m1!1e3?entry=tts&g_ep=EgoyMDI2MDIwNC4wIPu8ASoASAFQAw%3D%3D&skid=c230fc7a-a799-42e4-bfc7-4b87b73dea99",
      external: true,
    },
    {
      id: "email",
      icon: "mail",
      label: { en: "Email", ar: "البريد الإلكتروني" },
      value: { en: "info@pcbs.com.sa", ar: "info@pcbs.com.sa" },
      href: "mailto:info@pcbs.com.sa",
    },
  ] as ContactInfoItem[],
  socialLinks: [
    {
      name: "X",
      href: "https://x.com/yourhandle",
      icon: "https://pcbs.puiux.org/wp-content/uploads/2025/11/x-twitter.png",
    },
    {
      name: "Instagram",
      href: "https://instagram.com/yourhandle",
      icon: "https://pcbs.puiux.org/wp-content/uploads/2025/11/instagram.png",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/company/yourcompany",
      icon: "https://pcbs.puiux.org/wp-content/uploads/2025/11/linkedin.png",
    },
    {
      name: "Facebook",
      href: "https://facebook.com/yourpage",
      icon: "https://pcbs.puiux.org/wp-content/uploads/2025/11/facebook.png",
    },
  ],
  form: {
    title: { en: "Send Us a Message", ar: "أرسل لنا رسالة" },
    description: {
      en: "Have questions or need assistance? Our team is always ready to guide you on your journey.",
      ar: "هل لديك أسئلة أو تحتاج إلى مساعدة؟ فريقنا جاهز دائمًا لإرشادك في رحلتك.",
    },
    fields: {
      fullName: {
        label: { en: "full Name", ar: "الاسم الكامل" },
        placeholder: { en: "e.g., John Doe", ar: "مثال: جون دو" },
      },
      email: {
        label: { en: "Email Address", ar: "عنوان البريد الإلكتروني" },
        placeholder: { en: "e.g., john@example.com", ar: "مثال: john@example.com" },
      },
      phone: {
        label: { en: "Phone Number", ar: "رقم الهاتف" },
        placeholder: { en: "e.g., +966 50 123 4567", ar: "مثال: +966 50 123 4567" },
      },
      message: {
        label: { en: "Message", ar: "الرسالة" },
        placeholder: { en: "Describe your needs...", ar: "صف ما تحتاج إليه" },
      },
    },
    submitLabel: { en: "Send message", ar: "إرسال رسالتك" },
    submittedFeedback: {
      en: "Thank you. Your message has been prepared.",
      ar: "شكرًا لتواصلك معنا.",
    },
  },
};

export const FOOTER_CONTENT = {
  tagline: {
    en: "Building the future with innovative construction solutions.",
    ar: "بناء المستقبل بحلول مبتكرة.",
  },
  companyHeading: { en: "COMPANY", ar: "شركة" },
  companyLinks: [
    {
      label: { en: "Home Page", ar: "الرئيسية" },
      href: { en: "https://pcbs.puiux.org/", ar: "https://pcbs.puiux.org/ar/" },
    },
    {
      label: { en: "Divisions", ar: "الخدمات" },
      href: {
        en: "https://pcbs.puiux.org/services/",
        ar: "https://pcbs.puiux.org/ar/services/",
      },
    },
    {
      label: { en: "Products", ar: "المنتجات" },
      href: {
        en: "https://pcbs.puiux.org/products/",
        ar: "https://pcbs.puiux.org/ar/products/",
      },
    },
    {
      label: { en: "Projects", ar: "المشاريع" },
      href: {
        en: "https://pcbs.puiux.org/projects/",
        ar: "https://pcbs.puiux.org/ar/projects/",
      },
    },
  ] as FooterLink[],
  aboutHeading: { en: "ABOUT", ar: "عن الشركة" },
  aboutLinks: [
    {
      label: { en: "About us", ar: "من نحن" },
      href: {
        en: "https://pcbs.puiux.org/about/",
        ar: "https://pcbs.puiux.org/ar/about/",
      },
    },
    {
      label: { en: "Blog", ar: "المدونة" },
      href: {
        en: "https://pcbs.puiux.org/blogs/",
        ar: "https://pcbs.puiux.org/ar/blogs/",
      },
    },
    {
      label: { en: "Careers", ar: "الوظائف" },
      href: {
        en: "https://pcbs.puiux.org/career-2/",
        ar: "https://pcbs.puiux.org/ar/career-2/",
      },
    },
    {
      label: { en: "Contact us", ar: "تواصل معنا" },
      href: {
        en: "https://pcbs.puiux.org/contact/",
        ar: "https://pcbs.puiux.org/ar/contact/",
      },
    },
  ] as FooterLink[],
  backToTop: {
    en: "Back on top",
    ar: "العمودة لأعلى",
  },
  copyright: {
    en: "© 2026 PCBS. All rights reserved.",
    ar: "جميع الحقوق محفوظة لشركة منظومة المباني ٢٠٢٦.",
  },
  siteBy: {
    en: "Site by",
    ar: "نفذ بواسطة:",
  },
};
