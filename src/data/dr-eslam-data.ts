export type Lang = "ar" | "en";

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: LocalizedText;
  sublabel: LocalizedText;
}

export interface VerificationBadge {
  id: string;
  authority: LocalizedText;
  rank: LocalizedText;
  specialty: LocalizedText;
  status: LocalizedText;
  code?: string;
  tone: "emerald" | "navy" | "gold";
}

export interface ServiceCategory {
  id: string;
  iconName:
    | "Wind"
    | "Ear"
    | "Activity"
    | "Moon"
    | "Scan"
    | "Sparkles"
    | "ShieldPlus"
    | "Brain";
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlightTag: LocalizedText;
  procedures: {
    name: LocalizedText;
    medicalTerm: string;
  }[];
}

export interface TimelineMilestone {
  period: LocalizedText;
  isCurrent?: boolean;
  role: LocalizedText;
  institution: LocalizedText;
  badge: LocalizedText;
  details: LocalizedText;
}

export interface DigitalChannel {
  id: string;
  platform: "telegram" | "youtube" | "facebook";
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  badge: LocalizedText;
  url: string;
  handle: string;
}

export interface TestimonialItem {
  id: string;
  name: LocalizedText;
  procedure: LocalizedText;
  rating: number;
  quote: LocalizedText;
  date: LocalizedText;
  verifiedLabel: LocalizedText;
}

export interface ClinicLocation {
  id: string;
  type: "private" | "hospital";
  name: LocalizedText;
  role: LocalizedText;
  address: LocalizedText;
  schedule: LocalizedText;
  badge: LocalizedText;
  mapQuery: string;
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export const DR_ESLAM_CONTACT = {
  phoneDisplay: "+20 101 414 5056",
  phoneRaw: "+201014145056",
  whatsappNumber: "201014145056",
  email: "eslamabdallah163@gmail.com",
  city: {
    ar: "كفر الشيخ، جمهورية مصر العربية",
    en: "Kafr El-Sheikh, Egypt",
  },
  dob: "30 / 08 / 1987",
  nationality: {
    ar: "مصري",
    en: "Egyptian",
  },
  maritalStatus: {
    ar: "متزوج",
    en: "Married",
  },
  languages: {
    ar: "العربية (اللغة الأم) • الإنجليزية (جيد جداً)",
    en: "Arabic (Native) • English (Very Good)",
  },
  dataflowId: "28708301501216",
  mohLicense: "234549",
  syndicateMembership: "231549",
  consultantRegNo: "170918",
  fellowshipTrainerNo: "7410",
};

export const HERO_CONTENT = {
  topPill: {
    ar: "استشاري معتمد بمصر والهيئة السعودية للتخصصات الصحية",
    en: "Board-Certified ENT Consultant • Egypt & SCFHS Accredited",
  },
  name: {
    ar: "د. إسلام عبد الله محمد كريمة",
    en: "Dr. Eslam Abdallah Mohammed Karima",
  },
  shortName: {
    ar: "د. إسلام عبد الله كريمة",
    en: "Dr. Eslam Karima",
  },
  title: {
    ar: "استشاري جراحة الأنف والأذن والحنجرة وجراحات الرأس والرقبة",
    en: "Consultant Otolaryngologist (ENT) & Head & Neck Surgeon",
  },
  pillars: [
    { ar: "قائد إكلينيكي", en: "Clinical Leader" },
    { ar: "خبير جراحي", en: "Surgical Expert" },
    { ar: "مُدرب زمالة معتمد", en: "Educator & Trainer" },
    { ar: "رئيس البحث الإكلينيكي", en: "Research Leader" },
  ],
  bioSummary: {
    ar: "أكثر من 13 عاماً من الخبرة الإكلينيكية والجراحية والأكاديمية المتكاملة في جراحات مناظير الجيوب الأنفية، جراحات الأذن الميكروسكوبية والمنظارية، جراحات الشخير وانقطاع التنفس أثناء النوم بتقنية الكوبليشن، وجراحات الرأس والرقبة — برعاية طبية دقيقة تضع راحة المريض وسلامته في المقام الأول.",
    en: "ENT Consultant with over 13 years of comprehensive clinical, surgical, academic, and leadership experience in Otolaryngology and Head & Neck Surgery. Expert in Endoscopic Sinus Surgery, Microscopic & Endoscopic Ear Surgery, Rhinology, Coblation Sleep Surgery, and Head & Neck procedures.",
  },
  primaryCta: {
    ar: "احجز موعدك الآن",
    en: "Book Appointment",
  },
  whatsappCta: {
    ar: "تواصل عبر واتساب",
    en: "WhatsApp Quick Contact",
  },
  callCta: {
    ar: "اتصال مباشر",
    en: "Direct Call",
  },
};

export const VERIFICATION_BADGES: VerificationBadge[] = [
  {
    id: "scfhs",
    authority: {
      ar: "الهيئة السعودية للتخصصات الصحية (SCFHS)",
      en: "Saudi Commission for Health Specialties",
    },
    rank: {
      ar: "درجة استشاري — CONSULTANT",
      en: "CONSULTANT — Otolaryngology (ENT)",
    },
    specialty: {
      ar: "جراحة الأنف والأذن والحنجرة",
      en: "Otolaryngology – Head & Neck Surgery",
    },
    status: {
      ar: "ساري ونشط • VALID & ACTIVE",
      en: "VALID & ACTIVE",
    },
    tone: "emerald",
  },
  {
    id: "dataflow",
    authority: {
      ar: "توثيق داتافلو من المصدر الأصلي (DataFlow PSV)",
      en: "DataFlow Primary Source Verification",
    },
    rank: {
      ar: "موثق إيجابياً — VERIFIED POSITIVE",
      en: "VERIFIED • POSITIVE",
    },
    specialty: {
      ar: "التحقق الدولي من الشهادات والخبرات",
      en: "Primary Source Verification Report",
    },
    status: {
      ar: "مُعتمد وموثق دولياً",
      en: "Verified Authentic",
    },
    code: "ID: 28708301501216",
    tone: "navy",
  },
  {
    id: "egypt-consultant",
    authority: {
      ar: "وزارة الصحة ونقابة أطباء مصر والزمالة المصرية",
      en: "Egyptian MOH, Medical Syndicate & Fellowship",
    },
    rank: {
      ar: "استشاري ومدرب زمالة معتمد",
      en: "Consultant & Official Fellowship Trainer",
    },
    specialty: {
      ar: "قيد استشاري رقم 170918 • مدرب رقم 7410",
      en: "Consultant Reg. #170918 • Trainer #7410",
    },
    status: {
      ar: "ترخيص مزاولة رقم 234549",
      en: "MOH License #234549 • Syndicate #231549",
    },
    tone: "gold",
  },
];

export const TRUST_STATS: StatItem[] = [
  {
    value: 13,
    suffix: "+",
    label: {
      ar: "عاماً من الخبرة الجراحية",
      en: "Years Surgical Experience",
    },
    sublabel: {
      ar: "رعاية إكلينيكية وجراحية متخصصة",
      en: "Dedicated ENT & Head-Neck Care",
    },
  },
  {
    value: 5300,
    suffix: "+",
    label: {
      ar: "طبيب متدرب رقمياً",
      en: "ENT Doctors Reached",
    },
    sublabel: {
      ar: "عبر منصات الزمالة والمهارات الجراحية",
      en: "Across Fellowship & Surgical Channels",
    },
  },
  {
    value: 28,
    suffix: "+",
    label: {
      ar: "إجراءً جراحياً ومنظارياً دقيقاً",
      en: "Advanced Procedures",
    },
    sublabel: {
      ar: "مناظير، ميكروسكوب، كوبليشن، ورأس ورقبة",
      en: "Endoscopic, Microscopic & Coblation",
    },
  },
  {
    value: 4,
    suffix: "",
    label: {
      ar: "مناصب قيادية واستشارية حالية",
      en: "Current Leadership Roles",
    },
    sublabel: {
      ar: "نائب رئيس القسم ورئيس البحث الإكلينيكي",
      en: "Clinical, Research & Fellowship Training",
    },
  },
];

export const EDUCATION_AND_LICENSES = {
  education: [
    {
      degree: {
        ar: "الزمالة المصرية في طب وجراحة الأنف والأذن والحنجرة وجراحات الرأس والرقبة",
        en: "Egyptian Fellowship of Otorhinolaryngology, Head & Neck Surgery",
      },
      institution: {
        ar: "اللجنة العليا للتخصصات الطبية – وزارة الصحة المصرية",
        en: "Egyptian Board / Ministry of Health",
      },
      date: {
        ar: "ديسمبر 2020",
        en: "December 2020",
      },
      honor: {
        ar: "درجة الزمالة الإكلينيكية والجراحية المتقدمة",
        en: "Board Fellowship Certification",
      },
    },
    {
      degree: {
        ar: "بكالوريوس الطب والجراحة (M.B.B.Ch)",
        en: "M.B.B.Ch – Bachelor of Medicine and Surgery",
      },
      institution: {
        ar: "كلية الطب قصر العيني – جامعة القاهرة",
        en: "Faculty of Medicine, Cairo University",
      },
      date: {
        ar: "نوفمبر 2010",
        en: "November 2010",
      },
      honor: {
        ar: "تقدير جيد جداً مع مرتبة الشرف",
        en: "Very Good with Honors",
      },
    },
  ],
  licenses: [
    {
      label: {
        ar: "ترخيص مزاولة المهنة – وزارة الصحة المصرية",
        en: "Egyptian Ministry of Health License",
      },
      number: "No. 234549",
    },
    {
      label: {
        ar: "عضوية نقابة أطباء مصر",
        en: "Egyptian Medical Syndicate Membership",
      },
      number: "No. 231549",
    },
    {
      label: {
        ar: "سجل الاستشاريين بنقابة الأطباء",
        en: "Consultant Registration Number",
      },
      number: "No. 170918",
    },
    {
      label: {
        ar: "مدرب معتمد بالزمالة المصرية للأنف والأذن والحنجرة",
        en: "Egyptian Fellowship Official Trainer",
      },
      number: "Trainer No. 7410",
    },
    {
      label: {
        ar: "تصنيف الهيئة السعودية للتخصصات الصحية (استشاري)",
        en: "Saudi Commission (SCFHS) Consultant Classification",
      },
      number: "VALID & ACTIVE",
    },
    {
      label: {
        ar: "التحقق من المصدر الأصلي (DataFlow PSV)",
        en: "DataFlow Primary Source Verification",
      },
      number: "ID: 28708301501216",
    },
  ],
  memberships: [
    {
      ar: "عضو الجمعية المصرية للأنف والأذن والحنجرة (Egyptian Society of Otolaryngology)",
      en: "Member of Egyptian Society of Otolaryngology",
    },
    {
      ar: "عضو نقابة أطباء مصر (Egyptian Medical Syndicate)",
      en: "Member of Egyptian Medical Syndicate",
    },
  ],
  currentPositions: [
    {
      role: {
        ar: "نائب رئيس قسم الأنف والأذن والحنجرة",
        en: "Deputy Head of ENT Department",
      },
      place: {
        ar: "مستشفى كفر الشيخ العام",
        en: "Kafr El-Sheikh General Hospital",
      },
    },
    {
      role: {
        ar: "رئيس قسم الأبحاث الإكلينيكية",
        en: "Head of Clinical Research Department",
      },
      place: {
        ar: "مستشفى كفر الشيخ العام",
        en: "Kafr El-Sheikh General Hospital",
      },
    },
    {
      role: {
        ar: "استشاري جراحة الأنف والأذن والحنجرة",
        en: "ENT Consultant",
      },
      place: {
        ar: "مستشفى كفر الشيخ العام ومستشفى العبور للتأمين الصحي",
        en: "Kafr El-Sheikh General Hospital & Al-Obour Health Insurance Hospital",
      },
    },
    {
      role: {
        ar: "مدرب رسمي بالزمالة المصرية للأنف والأذن والحنجرة",
        en: "Official Fellowship Trainer",
      },
      place: {
        ar: "وزارة الصحة المصرية – الزمالة المصرية",
        en: "Egyptian Ministry of Health (Egyptian Fellowship of Otolaryngology)",
      },
    },
  ],
  keyStrengths: [
    {
      ar: "خبرة جراحية موسعة في الحالات المعقدة والدقيقة",
      en: "Extensive Surgical Experience",
    },
    {
      ar: "احترافية عالية في الجراحات المنظارية والميكروسكوبية",
      en: "Endoscopic & Microsurgical Expertise",
    },
    {
      ar: "قيادة الأبحاث الإكلينيكية ومشروعات تحسين الجودة الطبية",
      en: "Clinical Research & Quality Improvement",
    },
    {
      ar: "ريادة أكاديمية وتدريس إكلينيكي مستمر",
      en: "Academic Leadership & Teaching",
    },
    {
      ar: "تدريب وإشراف أطباء الزمالة المصرية والنواب",
      en: "Fellowship Training & Mentorship",
    },
    {
      ar: "تواصل فعال مع المرضى وعمل جماعي متكامل",
      en: "Strong Communication & Teamwork",
    },
    {
      ar: "رعاية طبية إنسانية تتمحور حول المريض",
      en: "Patient-Centered Care",
    },
  ],
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "rhinology",
    iconName: "Wind",
    title: {
      ar: "جراحات ومناظير الأنف والجيوب الأنفية",
      en: "Rhinology & Endoscopic Sinus Surgery",
    },
    subtitle: {
      ar: "بدون شقوق خارجية وبتعافٍ سريع",
      en: "Minimally Invasive Endoscopic Precision",
    },
    description: {
      ar: "تشخيص وعلاج التهابات الجيوب الأنفية المزمنة، اللحميات، انسداد التنفس، ونزيف الأنف بأحدث المناظير الضوئية وتقنية الكوبليشن للحفاظ على الأنسجة السليمة.",
      en: "Advanced functional endoscopic management of chronic sinusitis, nasal polyps, septal deviation, tear duct obstruction, and refractory epistaxis.",
    },
    highlightTag: {
      ar: "7 إجراءات تخصصية",
      en: "7 Specialized Procedures",
    },
    procedures: [
      {
        name: {
          ar: "جراحة الجيوب الأنفية الوظيفية بالمنظار",
          en: "Functional Endoscopic Sinus Surgery",
        },
        medicalTerm: "FESS",
      },
      {
        name: {
          ar: "استعدال انحراف الحاجز الأنفي",
          en: "Nasal Septal Correction",
        },
        medicalTerm: "Septoplasty",
      },
      {
        name: {
          ar: "تجميل وتصغير غضاريف الأنف المتضخمة",
          en: "Inferior Turbinate Reduction",
        },
        medicalTerm: "Turbinoplasty",
      },
      {
        name: {
          ar: "استئصال لحميات الأنف المتكررة بالمنظار",
          en: "Endoscopic Nasal Polyps Removal",
        },
        medicalTerm: "Nasal Polyposis Surgery",
      },
      {
        name: {
          ar: "تسليك مجرى القناة الدمعية بالمنظار بدون جرح خارجي",
          en: "Endoscopic Tear Duct Surgery",
        },
        medicalTerm: "Endoscopic DCR",
      },
      {
        name: {
          ar: "السيطرة الجراحية على نزيف الأنف المتكرر بالمنظار",
          en: "Endoscopic Sphenopalatine / Epistaxis Control",
        },
        medicalTerm: "Epistaxis Surgery",
      },
      {
        name: {
          ar: "جراحات الأنف الدقيقة بمساعدة الكوبليشن",
          en: "Plasma Coblation Nasal Procedures",
        },
        medicalTerm: "Coblation-Assisted Nasal Procedures",
      },
    ],
  },
  {
    id: "otology",
    iconName: "Ear",
    title: {
      ar: "جراحات الأذن الميكروسكوبية والمنظارية",
      en: "Otology: Microscopic & Endoscopic Ear Surgery",
    },
    subtitle: {
      ar: "استعادة السمع وعلاج ثقوب الطبلة",
      en: "Hearing Restoration & Tympanic Reconstruction",
    },
    description: {
      ar: "جراحات بالغة الدقة باستخدام الميكروسكوب الجراحي ومناظير الأذن الحديثة لترقيع طبلة الأذن، إصلاح عظيمات السمع، واستئصال تسوس عظام الأذن الوسطى.",
      en: "High-magnification microscopic and transcanal endoscopic ear procedures focused on tympanic membrane repair, ossicular chain reconstruction, and cholesteatoma clearance.",
    },
    highlightTag: {
      ar: "ميكروسكوب + منظار أذن",
      en: "Microscopic & Endoscopic",
    },
    procedures: [
      {
        name: {
          ar: "ترقيع طبلة الأذن واستعادة سلامتها",
          en: "Eardrum Perforation Repair",
        },
        medicalTerm: "Tympanoplasty",
      },
      {
        name: {
          ar: "استئصال تسوس والتهابات النتوء الحلمي المزمنة",
          en: "Chronic Ear & Cholesteatoma Clearance",
        },
        medicalTerm: "Mastoidectomy",
      },
      {
        name: {
          ar: "إعادة بناء وتجميل عظيمات السمع الدقيقة",
          en: "Ossicular Chain Hearing Reconstruction",
        },
        medicalTerm: "Ossiculoplasty",
      },
      {
        name: {
          ar: "جراحات الأذن الميكروسكوبية المتقدمة",
          en: "High-Precision Microsurgical Otology",
        },
        medicalTerm: "Microscopic Ear Surgery",
      },
      {
        name: {
          ar: "جراحات الأذن بالمنظار عبر القناة السمعية بدون شق خلف الأذن",
          en: "Minimally Invasive Transcanal Endoscopic Otology",
        },
        medicalTerm: "Endoscopic Ear Surgery",
      },
    ],
  },
  {
    id: "sleep-coblation",
    iconName: "Moon",
    title: {
      ar: "جراحات الشخير وانقطاع التنفس النومي والكوبليشن",
      en: "Sleep Surgery (Snoring & OSA) & Coblation",
    },
    subtitle: {
      ar: "تقنية البلازما الباردة لألم أقل وتعافٍ أسرع",
      en: "Low-Temperature Coblation & Airway Remodeling",
    },
    description: {
      ar: "علاج جذري للشخير واختناق النوم الانسدادي وتضخم اللوزتين واللحمية عند الأطفال والكبار بتقنية الكوبليشن (التردد الحراري البارد) بأقل ألم وبدون نزيف.",
      en: "Targeted surgical solutions for snoring, Obstructive Sleep Apnea (OSA), and pediatric/adult tonsillar & adenoid hypertrophy utilizing bloodless Coblation technology.",
    },
    highlightTag: {
      ar: "تقنية Coblation الحديثة",
      en: "Coblation Technology",
    },
    procedures: [
      {
        name: {
          ar: "جراحات الكوبليشن (التردد الحراري البارد بالبلازما)",
          en: "Controlled Plasma Ablation Surgery",
        },
        medicalTerm: "Coblation Surgery",
      },
      {
        name: {
          ar: "استئصال اللوزتين بأمان تام للأطفال والبالغين",
          en: "Safe Adult & Pediatric Tonsil Removal",
        },
        medicalTerm: "Tonsillectomy",
      },
      {
        name: {
          ar: "استئصال لحمية خلف الأنف بالمنظار والكوبليشن",
          en: "Endoscopic / Coblation Adenoid Removal",
        },
        medicalTerm: "Adenoidectomy",
      },
      {
        name: {
          ar: "تجميل سقف الحلق واللهاة والبلعوم لعلاج الشخير",
          en: "Palatal & Pharyngeal Airway Reconstruction",
        },
        medicalTerm: "UPPP",
      },
      {
        name: {
          ar: "جراحات اضطرابات التنفس الانسدادي أثناء النوم",
          en: "Multi-level Sleep Apnea Airway Procedures",
        },
        medicalTerm: "Sleep-Disordered Breathing Procedures",
      },
    ],
  },
  {
    id: "head-neck",
    iconName: "ShieldPlus",
    title: {
      ar: "جراحات الرأس والرقبة وقاع الجمجمة",
      en: "Head & Neck Surgery & Skull Base Procedures",
    },
    subtitle: {
      ar: "استئصال دقيق للأورام والأكياس والغدد اللعابية",
      en: "Oncologic, Congenital & Salivary Surgery",
    },
    description: {
      ar: "التعامل الجراحي المتخصص مع كتل وأورام الرقبة، الغدد اللعابية، الأكياس الخلقية، الشق الحنجري، والمشاركة ضمن الفريق الجراحي المتخصص لجراحات قاع الجمجمة.",
      en: "Comprehensive surgical care for neck masses, congenital cysts, salivary gland disorders, airway emergencies, and multidisciplinary skull base procedures.",
    },
    highlightTag: {
      ar: "جراحات دقيقة ومتقدمة",
      en: "Complex Head & Neck",
    },
    procedures: [
      {
        name: {
          ar: "استئصال أورام وكتل الرقبة التشخيصية والعلاجية",
          en: "Cervical Mass Excision & Dissection",
        },
        medicalTerm: "Neck Mass Surgery",
      },
      {
        name: {
          ar: "استئصال كيس القناة الدرقية اللسانية الخلقي (عملية سيسترانك)",
        en: "Congenital Midline Neck Cyst Excision",
        },
        medicalTerm: "Thyroglossal Duct Cyst",
      },
      {
        name: {
          ar: "جراحات الغدد اللعابية وحصواتها وأورامها",
          en: "Parotid & Submandibular Gland Surgery",
        },
        medicalTerm: "Salivary Gland Procedures",
      },
      {
        name: {
          ar: "جراحات أورام الرأس والرقبة",
          en: "Benign & Malignant Head-Neck Tumor Surgery",
        },
        medicalTerm: "Head & Neck Tumors",
      },
      {
        name: {
          ar: "تأمين مجرى الهواء والشق الحنجري الجراحي",
          en: "Surgical Airway Management",
        },
        medicalTerm: "Tracheostomy",
      },
      {
        name: {
          ar: "جراحات قاع الجمجمة بالمنظار (عضو فريق جراحي متخصص)",
          en: "Multidisciplinary Endoscopic Skull Base Team",
        },
        medicalTerm: "Skull Base Surgery (Team Member)",
      },
    ],
  },
  {
    id: "endoscopy",
    iconName: "Scan",
    title: {
      ar: "وحدة المناظير التشخيصية والعلاجية المتقدمة",
      en: "Diagnostic & Therapeutic ENT Endoscopy",
    },
    subtitle: {
      ar: "تشخيص فوري عالي الوضوح لمجرى الصوت والتنفس والبلع",
      en: "HD Visualization of Voice, Airway & Swallowing",
    },
    description: {
      ar: "فحص دقيق ومباشر للأنف والبلعوم والحنجرة والأحبال الصوتية والشعب الهوائية والمريء باستخدام المناظير المرنة والصلبة عالية الدقة لتشخيص وعلاج أدق الحالات.",
      en: "High-definition rigid and flexible endoscopic evaluation and intervention across nasal passages, vocal cords, trachea/bronchi, and esophagus.",
    },
    highlightTag: {
      ar: "مناظير مرنة وصلبة HD",
      en: "Rigid & Flexible Endoscopy",
    },
    procedures: [
      {
        name: {
          ar: "منظار الأنف والجيوب الأنفية الضوئي",
          en: "Diagnostic & Office Sinus Endoscopy",
        },
        medicalTerm: "Nasal Endoscopy",
      },
      {
        name: {
          ar: "المنظار الأنفي الحنجري المرن لفحص الأحبال الصوتية والبلعوم",
          en: "Awake Vocal Cord & Airway Evaluation",
        },
        medicalTerm: "Flexible Nasolaryngoscopy",
      },
      {
        name: {
          ar: "المنظار الحنجري الصلب المجهري لجراحات الصوت والحنجرة",
          en: "Micro-Laryngeal Diagnostic & Operative Endoscopy",
        },
        medicalTerm: "Rigid Laryngoscopy",
      },
      {
        name: {
          ar: "منظار القصبة والشعب الهوائية واستخراج الأجسام الغريبة",
          en: "Airway Inspection & Foreign Body Extraction",
        },
        medicalTerm: "Bronchoscopy",
      },
      {
        name: {
          ar: "منظار المريء التشخيصي والعلاجي",
          en: "Upper Esophageal Evaluation & Foreign Body Removal",
        },
        medicalTerm: "Esophagoscopy",
      },
    ],
  },
];

export const CAREER_TIMELINE: TimelineMilestone[] = [
  {
    period: { ar: "2025 – حتى الآن", en: "2025 – Present" },
    isCurrent: true,
    role: {
      ar: "نائب رئيس قسم الأنف والأذن والحنجرة",
      en: "Deputy Head of ENT Department",
    },
    institution: {
      ar: "مستشفى كفر الشيخ العام",
      en: "Kafr El-Sheikh General Hospital",
    },
    badge: { ar: "قيادة طبية وإدارية", en: "Department Leadership" },
    details: {
      ar: "الإشراف الإكلينيكي والجراحي على العيادات الخارجية، القسم الداخلي، طوارئ الأنف والأذن والحنجرة، وقوائم العمليات الكبرى.",
      en: "Leading clinical operations, surgical schedules, emergency ENT coverage, and multidisciplinary patient care standards.",
    },
  },
  {
    period: { ar: "2020 – حتى الآن", en: "2020 – Present" },
    isCurrent: true,
    role: {
      ar: "استشاري جراحة الأنف والأذن والحنجرة",
      en: "ENT Consultant",
    },
    institution: {
      ar: "مستشفى كفر الشيخ العام ومستشفى العبور للتأمين الصحي",
      en: "Kafr El-Sheikh General Hospital & Al-Obour Health Insurance Hospital",
    },
    badge: { ar: "استشاري جراحات دقيقة", en: "Consultant Surgeon" },
    details: {
      ar: "إجراء طيف واسع من جراحات مناظير الجيوب الأنفية، جراحات الأذن الميكروسكوبية والمنظارية، جراحات الكوبليشن والشخير، وجراحات الرأس والرقبة.",
      en: "Performing advanced endoscopic sinus, microscopic/endoscopic ear, sleep/Coblation, and head & neck surgical procedures.",
    },
  },
  {
    period: { ar: "2020 – حتى الآن", en: "2020 – Present" },
    isCurrent: true,
    role: {
      ar: "مدرب معتمد بالزمالة المصرية للأنف والأذن والحنجرة",
      en: "Official Fellowship Trainer",
    },
    institution: {
      ar: "الزمالة المصرية – وزارة الصحة المصرية (مدرب رقم 7410)",
      en: "Egyptian Fellowship of Otolaryngology – MOH (Trainer No. 7410)",
    },
    badge: { ar: "تدريب وتعليم طبي", en: "Fellowship Mentorship" },
    details: {
      ar: "تدريب والإشراف المباشر على أطباء الزمالة المصرية والأطباء المقيمين في مهارات الفحص الإكلينيكي، المناظير، والتقنيات الجراحية الحديثة.",
      en: "Training and supervising ENT fellows and residents in clinical diagnostics, endoscopic techniques, and operative surgery.",
    },
  },
  {
    period: { ar: "2020 – حتى الآن", en: "2020 – Present" },
    isCurrent: true,
    role: {
      ar: "رئيس قسم الأبحاث الإكلينيكية",
      en: "Head of Clinical Research Department",
    },
    institution: {
      ar: "مستشفى كفر الشيخ العام",
      en: "Kafr El-Sheikh General Hospital",
    },
    badge: { ar: "بحث علمي وجودة", en: "Clinical Research" },
    details: {
      ar: "قيادة المشروعات البحثية الإكلينيكية، برامج تحسين الجودة الطبية، واجتماعات المراضة والوفيات والمراجعات العلمية الدورية.",
      en: "Directing clinical research initiatives, quality improvement projects, academic rounds, and morbidity & mortality reviews.",
    },
  },
  {
    period: { ar: "2016 – 2020", en: "2016 – 2020" },
    role: {
      ar: "متدرب الزمالة المصرية لجراحة الأنف والأذن والحنجرة",
      en: "Fellowship Trainee (Otorhinolaryngology – Head & Neck)",
    },
    institution: {
      ar: "معهد دمنهور الطبي القومي • مستشفى كفر الشيخ العام • مستشفيات جامعة طنطا",
      en: "Damnhour Medical National Institute, Kafr El-Sheikh General Hospital & Tanta University Hospitals",
    },
    badge: { ar: "تدريب جراحي موسع", en: "Multi-Center Fellowship" },
    details: {
      ar: "تدريب جراحي وإكلينيكي مكثف عبر كبرى المستشفيات الجامعية والتعليمية وصولاً لنيل درجة الزمالة المصرية في ديسمبر 2020.",
      en: "Comprehensive multi-center surgical residency and fellowship rotation culminating in the Egyptian Fellowship certification.",
    },
  },
  {
    period: { ar: "2013 – 2016", en: "2013 – 2016" },
    role: {
      ar: "طبيب مقيم أنف وأذن وحنجرة",
      en: "ENT Resident",
    },
    institution: {
      ar: "مستشفى كفر الشيخ العام",
      en: "Kafr El-Sheikh General Hospital",
    },
    badge: { ar: "نيابة تخصصية", en: "Specialty Residency" },
    details: {
      ar: "إدارة عيادات وطوارئ الأنف والأذن والحنجرة والرعاية الداخلية والتدريب الجراحي التأسيسي والمتوسط.",
      en: "Managing ENT outpatient clinics, inpatient wards, acute ENT emergencies, and foundational surgical procedures.",
    },
  },
  {
    period: { ar: "2011 – 2013", en: "2011 – 2013" },
    role: {
      ar: "طبيب امتياز وممارس عام",
      en: "General Practitioner & House Officer",
    },
    institution: {
      ar: "مستشفيات جامعة القاهرة (قصر العيني) ووحدات الرعاية الأساسية",
      en: "Cairo University Hospitals & Primary Health Care Hospitals",
    },
    badge: { ar: "قصر العيني – جامعة القاهرة", en: "Cairo University" },
    details: {
      ar: "تأسيس إكلينيكي رصين بمستشفيات جامعة القاهرة عقب التخرج بتقدير جيد جداً مع مرتبة الشرف.",
      en: "Foundational clinical and surgical rotations at Cairo University Hospitals after graduating Very Good with Honors.",
    },
  },
];

export const EXPERIENCE_HIGHLIGHTS: LocalizedText[] = [
  {
    ar: "إدارة عيادات الأنف والأذن والحنجرة الخارجية، الرعاية الداخلية، وحالات الطوارئ الحرجة.",
    en: "Managing ENT outpatient clinics, in-patient care and emergency cases.",
  },
  {
    ar: "إجراء نطاق واسع من جراحات الأنف والأذن والحنجرة وجراحات الرأس والرقبة المتقدمة.",
    en: "Performing a wide range of ENT and Head & Neck surgeries.",
  },
  {
    ar: "تدريب والإشراف الإكلينيكي والجراحي على أطباء الزمالة والأطباء المقيمين والطاقم الطبي.",
    en: "Training and supervising ENT fellows, residents and medical staff.",
  },
  {
    ar: "المشاركة الفعالة وقيادة الأبحاث الإكلينيكية ومشروعات تحسين جودة الرعاية الصحية.",
    en: "Participating in clinical research and quality improvement projects.",
  },
  {
    ar: "مشاركة نشطة ومنتظمة في اجتماعات المراضة والوفيات (Morbidity & Mortality) لرفع معايير الأمان الجراحي.",
    en: "Active participation in morbidity & mortality meetings.",
  },
  {
    ar: "عقد اللقاءات العلمية الدورية، المرور التعليمي، ومناقشة الحالات الإكلينيكية المعقدة.",
    en: "Regular academic meetings, teaching rounds and case discussions.",
  },
  {
    ar: "إلقاء المحاضرات وتقديم الدورات التدريبية وورش العمل الجراحية محلياً ودولياً.",
    en: "Delivering lectures, courses and workshops nationally and internationally.",
  },
];

export const ACADEMIC_COURSES: LocalizedText[] = [
  { ar: "جراحات مناظير الجيوب الأنفية (Endoscopic Sinus Surgery)", en: "Endoscopic Sinus Surgery" },
  { ar: "جراحات الأذن بالمنظار (Endoscopic Ear Surgery)", en: "Endoscopic Ear Surgery" },
  { ar: "جراحات قاع الجمجمة (Skull Base Surgery)", en: "Skull Base Surgery" },
  { ar: "تقنية الكوبليشن في جراحات الأنف والأذن (Coblation in ENT Surgery)", en: "Coblation in ENT Surgery" },
  { ar: "تجميل الأنف الوظيفي والترميمي (Rhinoplasty)", en: "Rhinoplasty" },
  { ar: "المناظير المتقدمة (Advanced Endoscopy)", en: "Advanced Endoscopy" },
  { ar: "جراحات الشخير وانقطاع التنفس النومي (Sleep Surgery)", en: "Sleep Surgery" },
  { ar: "تشريح العظم الصدغي الميكروسكوبي (Temporal Bone Dissection)", en: "Temporal Bone Dissection" },
  { ar: "دورات الإنعاش ودعم الحياة المتقدم (Life Support Courses)", en: "Life Support Courses" },
];

export const TEACHING_ACTIVITIES: LocalizedText[] = [
  {
    ar: "مدرب معتمد رسمياً بالزمالة المصرية للأنف والأذن والحنجرة – وزارة الصحة المصرية.",
    en: "Official Fellowship Trainer – Egyptian Ministry of Health.",
  },
  {
    ar: "مدرب ومحاضر في العديد من الدورات وورش العمل الجراحية والبث الجراحي الحي محلياً ودولياً.",
    en: "Trainer and instructor in numerous national and international courses, workshops and live surgeries.",
  },
  {
    ar: "متحدث علمي ومُستعرض جراحات حية (Live Surgery Demonstrator) في المؤتمرات التخصصية.",
    en: "Speaker and live surgery demonstrator in many conferences.",
  },
  {
    ar: "تدريب الزملاء والأطباء على مهارات الفحص الدقيق والإجراءات الجراحية للأنف والأذن والرأس والرقبة.",
    en: "Training colleagues on ENT-HN examination skills and surgical procedures.",
  },
  {
    ar: "تنظيم وحضور المؤتمرات الدولية وورش التدريب العملي في مصر وخارجها.",
    en: "Attended and organized numerous conferences, workshops and hands-on courses in Egypt and internationally.",
  },
];

export const DIGITAL_CHANNELS: DigitalChannel[] = [
  {
    id: "fellowship-telegram",
    platform: "telegram",
    title: {
      ar: "منهج الزمالة المصرية للأنف والأذن والحنجرة",
      en: "ENT Fellowship Curriculum",
    },
    subtitle: {
      ar: "قناة تليجرام التعليمية للأطباء",
      en: "Telegram Medical Education Channel",
    },
    description: {
      ar: "محاضرات علمية شاملة تغطي كافة موضوعات طب وجراحة الأنف والأذن والحنجرة وجراحات الرأس والرقبة.",
      en: "Comprehensive academic lectures covering all ENT–Head & Neck curriculum topics.",
    },
    badge: {
      ar: "+2,800 طبيب أنف وأذن",
      en: "2,800+ ENT Doctors",
    },
    url: "https://t.me/+VBWzAxcfs0JIMjE0",
    handle: "t.me/+VBWzAxcfs0JIMjE0",
  },
  {
    id: "skills-telegram",
    platform: "telegram",
    title: {
      ar: "كورس المهارات الجراحية بالمناظير والميكروسكوب",
      en: "Endoscopic & Microscopic Skills Course",
    },
    subtitle: {
      ar: "تليجرام – تدريب جراحي متخصص",
      en: "Telegram Surgical Skills Course",
    },
    description: {
      ar: "منصة تدريبية مُركزة لتطوير المهارات الجراحية الدقيقة في مناظير الأنف والأذن والجراحات الميكروسكوبية.",
      en: "Focused practical course dedicated to mastering endoscopic and microscopic ENT surgical skills.",
    },
    badge: {
      ar: "+2,500 طبيب وجراح",
      en: "2,500+ ENT Doctors",
    },
    url: "https://t.me/+V5AvlmN7mnE5YmZk",
    handle: "t.me/+V5AvlmN7mnE5YmZk",
  },
  {
    id: "youtube-surgery",
    platform: "youtube",
    title: {
      ar: "القناة الجراحية الرسمية على يوتيوب",
      en: "YouTube Channel (Surgical Demonstrations)",
    },
    subtitle: {
      ar: "عروض جراحية حية وتقنيات العمليات",
      en: "Live Surgeries & Operative Techniques",
    },
    description: {
      ar: "تسجيلات جراحية كاملة غير ممنتجة توضح الخطوات التشريحية والتقنيات الجراحية الواقعية بدقة عالية.",
      en: "Unedited live surgeries and step-by-step operative techniques for continuous surgical education.",
    },
    badge: {
      ar: "محتوى جراحي تعليمي",
      en: "Educational Surgical Content",
    },
    url: "https://youtube.com/@eslamabdallah163",
    handle: "youtube.com/@eslamabdallah163",
  },
  {
    id: "facebook-awareness",
    platform: "facebook",
    title: {
      ar: "صفحة التوعية الصحية للمرضى والمجتمع",
      en: "Facebook Health Education Page",
    },
    subtitle: {
      ar: "تثقيف طبي مبسط وموثوق",
      en: "Community Medical Awareness",
    },
    description: {
      ar: "فيديوهات ونصائح طبية مبسطة للتوعية بصحة الأنف والأذن والحنجرة والوقاية والعلاج الصحيح للمجتمع.",
      en: "Accessible health awareness & patient education videos answering common ENT health concerns.",
    },
    badge: {
      ar: "توعية صحية عامة",
      en: "Public Health Awareness",
    },
    url: "https://facebook.com/share/1MZBRxNTiq",
    handle: "facebook.com/share/1MZBRxNTiq",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    name: { ar: "أ. محمود عبد الرحمن", en: "Mr. Mahmoud Abdelrahman" },
    procedure: {
      ar: "منظار الجيوب الأنفية الوظيفي واستعدال الحاجز الأنفي",
      en: "Endoscopic Sinus Surgery (FESS) & Septoplasty",
    },
    rating: 5,
    quote: {
      ar: "كنت أعاني من صداع مزمن وانسداد تنفس لسنوات طويلة. دكتور إسلام شرح لي الأشعة المقطعية بكل هدوء وأمانة، وبعد العملية بالمنظار رجع التنفس طبيعي تماماً وبدون أي جرح خارجي. قمة في العلم والأخلاق.",
      en: "After years of chronic sinus headaches and blocked breathing, Dr. Eslam explained my CT scan clearly and performed endoscopic sinus surgery. My breathing is completely restored with smooth recovery and exceptional follow-up.",
    },
    date: { ar: "كفر الشيخ", en: "Kafr El-Sheikh" },
    verifiedLabel: { ar: "حالة جراحية موثقة", en: "Verified Surgical Patient" },
  },
  {
    id: "rev-2",
    name: { ar: "والدة الطفل عمر خالد", en: "Mother of Omar Khaled" },
    procedure: {
      ar: "استئصال اللوزتين واللحمية بتقنية الكوبليشن",
      en: "Coblation Tonsillectomy & Adenoidectomy",
    },
    rating: 5,
    quote: {
      ar: "ابني كان بيعاني من شخير وانقطاع نفس أثناء النوم والتهابات متكررة. بفضل الله ثم استخدام د. إسلام لتقنية الكوبليشن، الألم بعد العملية كان بسيط جداً والطفل نام بهدوء من أول أسبوع.",
      en: "My son struggled with severe snoring and sleep apnea. Thanks to Dr. Eslam using Coblation technology, recovery was remarkably gentle with minimal pain, and he sleeps peacefully now.",
    },
    date: { ar: "كفر الشيخ", en: "Kafr El-Sheikh" },
    verifiedLabel: { ar: "رعاية أطفال وكوبليشن", en: "Pediatric Coblation Care" },
  },
  {
    id: "rev-3",
    name: { ar: "م. سارة الشناوي", en: "Eng. Sara El-Shenawy" },
    procedure: {
      ar: "ترقيع طبلة الأذن بالمنظار بدون شق خارجي",
      en: "Endoscopic Tympanoplasty (Ear Surgery)",
    },
    rating: 5,
    quote: {
      ar: "أجريت عملية ترقيع طبلة الأذن مع دكتور إسلام بالمنظار بدون أي فتح خلف الأذن. مستوى السمع تحسن بشكل مذهل والمتابعة بعد الجراحة كانت في منتهى الدقة والاهتمام.",
      en: "I underwent endoscopic eardrum repair with Dr. Eslam with zero external incision behind the ear. My hearing improved dramatically and the post-op care was world-class.",
    },
    date: { ar: "طنطا / كفر الشيخ", en: "Delta Region" },
    verifiedLabel: { ar: "جراحة أذن بالمنظار", en: "Endoscopic Ear Patient" },
  },
  {
    id: "rev-4",
    name: { ar: "أ. طارق الجندي", en: "Mr. Tarek El-Gendy" },
    procedure: {
      ar: "جراحة علاج الشخير وانقطاع التنفس أثناء النوم",
      en: "Sleep Apnea & Snoring Airway Surgery",
    },
    rating: 5,
    quote: {
      ar: "تشخيص دقيق بالمنظار المرن في العيادة لتحديد سبب الشخير بدقة قبل اتخاذ قرار العملية. دكتور إسلام استشاري أمين جداً ولا يرشح الجراحة إلا عند الضرورة الفعلية وبأعلى كفاءة.",
      en: "Thorough flexible endoscopy evaluation pinpointed the exact cause of my sleep apnea before deciding on treatment. Dr. Eslam is deeply ethical, honest, and surgically gifted.",
    },
    date: { ar: "كفر الشيخ", en: "Kafr El-Sheikh" },
    verifiedLabel: { ar: "مناظير وجراحات النوم", en: "Sleep Surgery Patient" },
  },
];

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: "private-consultation",
    type: "private",
    name: {
      ar: "العيادة التخصصية – د. إسلام عبد الله كريمة",
      en: "Dr. Eslam Karima Private ENT & Endoscopy Consultation",
    },
    role: {
      ar: "فحص بالمناظير الضوئية والمرنة • استشارات الجراحة والمتابعة",
      en: "HD Endoscopic Examination • Surgical Consultations & Follow-up",
    },
    address: {
      ar: "كفر الشيخ، جمهورية مصر العربية (يتم إرسال الموقع الدقيق وتأكيد الموعد فور الحجز عبر واتساب أو الهاتف)",
      en: "Kafr El-Sheikh, Egypt (Exact clinic pin & confirmed slot shared immediately via WhatsApp/Phone)",
    },
    schedule: {
      ar: "الحجز المسبق متاح يومياً عبر الهاتف أو واتساب لتنسيق الموعد الأنسب بدون انتظار",
      en: "Daily advance booking via Phone or WhatsApp for zero-wait scheduled consultations",
    },
    badge: {
      ar: "الحجز الخاص والاستشارات",
      en: "Private Booking",
    },
    mapQuery: "Kafr+El-Sheikh+Egypt",
  },
  {
    id: "kfs-general",
    type: "hospital",
    name: {
      ar: "مستشفى كفر الشيخ العام",
      en: "Kafr El-Sheikh General Hospital",
    },
    role: {
      ar: "نائب رئيس قسم الأنف والأذن والحنجرة • رئيس قسم الأبحاث الإكلينيكية • استشاري الجراحة",
      en: "Deputy Head of ENT Dept. • Head of Clinical Research • Consultant Surgeon",
    },
    address: {
      ar: "مدينة كفر الشيخ، محافظة كفر الشيخ، مصر",
      en: "Kafr El-Sheikh City, Kafr El-Sheikh Governorate, Egypt",
    },
    schedule: {
      ar: "العمليات الجراحية الكبرى • التدريب الإكلينيكي للزمالة • الإشراف الاستشاري",
      en: "Major ENT-HN Operations • Fellowship Training • Departmental Leadership",
    },
    badge: {
      ar: "مقر قيادي وجراحي رسمي",
      en: "Hospital Affiliation",
    },
    mapQuery: "Kafr+El+Sheikh+General+Hospital",
  },
  {
    id: "al-obour-hospital",
    type: "hospital",
    name: {
      ar: "مستشفى العبور للتأمين الصحي بكفر الشيخ",
      en: "Al-Obour Health Insurance Hospital",
    },
    role: {
      ar: "استشاري جراحة الأنف والأذن والحنجرة وجراحات الرأس والرقبة",
      en: "Consultant Otolaryngologist (ENT) & Head & Neck Surgeon",
    },
    address: {
      ar: "كفر الشيخ، محافظة كفر الشيخ، مصر",
      en: "Kafr El-Sheikh, Egypt",
    },
    schedule: {
      ar: "مناظرات الحالات الاستشارية والتدخلات الجراحية التخصصية بالتأمين الصحي",
      en: "Consultant ENT Clinics & Specialized Health Insurance Surgeries",
    },
    badge: {
      ar: "تأمين صحي واستشارات",
      en: "Health Insurance Affiliation",
    },
    mapQuery: "Al+Obour+Hospital+Kafr+El+Sheikh",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: {
      ar: "متى أحتاج إلى جراحة الجيوب الأنفية بالمنظار (FESS) بدلاً من العلاج الدوائي؟",
      en: "When is Functional Endoscopic Sinus Surgery (FESS) recommended over medication?",
    },
    answer: {
      ar: "يتم اللجوء لمنظار الجيوب الأنفية الوظيفي فقط بعد استنفاد خطة العلاج الدوائي التحفظي المتكاملة، أو في حال وجود لحميات أنفية متكررة، انسداد تشريحي واضح بالأشعة المقطعية، أو مضاعفات تؤثر على التنفس والشم وجودة النوم. تتم العملية بالكامل عبر فتحات الأنف الطبيعية بدون أي جروح خارجية.",
      en: "FESS is recommended only when optimal medical therapy fails to resolve chronic sinusitis, or when CT imaging confirms obstructive nasal polyps, anatomical blockage, or recurrent infections. The procedure is performed entirely through the nostrils with zero external incisions.",
    },
  },
  {
    question: {
      ar: "ما مميزات تقنية الكوبليشن (Coblation) في عمليات اللوزتين واللحمية والشخير؟",
      en: "What are the advantages of Coblation technology in tonsil, adenoid, and snoring surgery?",
    },
    answer: {
      ar: "تعتمد تقنية الكوبليشن على طاقة البلازما الباردة (حرارة منخفضة 40–70 درجة مئوية مقارنة بالكي الحراري التقليدي الذي يتجاوز 400 درجة)، مما يقلل بشكل كبير من تلف الأنسجة المحيطة، ويمنع النزيف أثناء الجراحة، ويخفف الألم بعد العملية ويسرّع عودة الطفل أو البالغ للأكل والحياة الطبيعية.",
      en: "Coblation uses low-temperature plasma energy (40–70°C vs. 400°C+ in conventional electrocautery), preserving surrounding healthy tissue, minimizing intraoperative bleeding, significantly reducing post-operative pain, and accelerating recovery for both children and adults.",
    },
  },
  {
    question: {
      ar: "هل يمكن إجراء ترقيع طبلة الأذن بالمنظار بدون شق جراحي خلف الأذن؟",
      en: "Can eardrum repair (Tympanoplasty) be performed endoscopically without an incision behind the ear?",
    },
    answer: {
      ar: "نعم، في نسبة كبيرة جداً من الحالات يتم إجراء جراحات الأذن وترقيع الطبلة باستخدام مناظير الأذن الدقيقة عبر قناة الأذن الخارجية مباشرة بدون أي جرح خارجي أو ضمادات كبيرة، مع رؤية بانورامية عالية الدقة للأذن الوسطى وعظيمات السمع.",
      en: "Yes. Using transcanal endoscopic ear surgery (TEES) alongside microscopic techniques, many tympanoplasty and middle-ear procedures are completed directly through the ear canal without external post-auricular incisions, offering panoramic HD visualization and faster healing.",
    },
  },
  {
    question: {
      ar: "ما الفحوصات التي يُفضل إحضارها عند زيارة العيادة لأول مرة؟",
      en: "What records or scans should I bring to my first consultation?",
    },
    answer: {
      ar: "يُفضل إحضار أي أشعة مقطعية سابقة على الجيوب الأنفية أو الأذن (CT)، أو مقياس سمع وضغط أذن (Audiogram / Tympanometry)، بالإضافة إلى قائمة الأدوية الحالية أو الأمراض المزمنة. وفي حال عدم توفرها، يقوم د. إسلام بالفحص الإكلينيكي والمنظاري أولاً وتحديد الفحص الضروري فقط.",
      en: "Please bring any prior CT scans (sinuses or temporal bone), hearing tests (audiogram/tympanometry), previous prescriptions, and a list of current medications. If you don't have prior imaging, Dr. Eslam performs an initial clinical/endoscopic exam first and orders only necessary tests.",
    },
  },
  {
    question: {
      ar: "كيف يمكنني حجز موعد أو إرسال استفسار عاجل لدكتور إسلام؟",
      en: "How can I book an appointment or send a medical inquiry?",
    },
    answer: {
      ar: "يمكنك تعبئة نموذج الحجز السريع في الصفحة لإرسال بياناتك ونوع الشكوى مباشرة عبر واتساب العيادة الرسمية (+20 101 414 5056)، أو الاتصال الهاتفي المباشر لتحديد أقرب موعد متاح وتأكيد تفاصيل الزيارة.",
      en: "Simply fill out the streamlined booking form on this page to send your details directly via WhatsApp (+20 101 414 5056), or tap the direct call button to confirm your preferred appointment slot.",
    },
  },
];
