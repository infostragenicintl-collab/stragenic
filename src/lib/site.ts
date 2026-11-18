import heroPhysio from "@/assets/hero-physio.jpg";
import heroGeriatric from "@/assets/hero-geriatric.jpg";
import heroBackpain from "@/assets/hero-backpain.jpg";
import svcPhysiotherapy from "@/assets/svc-physiotherapy.jpg";
import svcTrauma from "@/assets/svc-trauma.jpg";
import svcGeriatric from "@/assets/svc-geriatric.jpg";
import svcPalliative from "@/assets/svc-palliative.jpg";
import svcBackpain from "@/assets/svc-backpain.jpg";
import aboutClinic from "@/assets/about-clinic.jpg";
import conservativeImg from "@/assets/conservative.jpg";
import journeyImg from "@/assets/journey.jpg";
import story1 from "@/assets/story-1.jpg";
import story2 from "@/assets/story-2.jpg";  
import ogImage from "@/assets/ogg.png";

/**
 * Single source of truth for every brand, contact and NAP fact on the site.
 * Structured data, breadcrumbs, the sitemap and the visible UI all read from
 * here — never hard-code an address, phone or domain elsewhere.
 */

/** Canonical origin. Set VITE_SITE_URL per environment (preview vs production). */
export const siteUrl = (import.meta.env["VITE_SITE_URL"] ?? "https://stragenicclinic.com")
  .replace(/\/$/, "")
  .trim();

/** Absolute URL for a site path — used by canonical tags and sitemap entries. */
export const absoluteUrl = (path = "/") => `${siteUrl}${path === "/" ? "/" : path}`;

/** Year the clinic opened. Derived from the published "17 yrs" practice claim. */

export const site = {
  name: "Stragenic Clinic International",
  legalName: "Stragenic Clinic International",
  shortName: "SCI",
  tagline: "We Care for Life.",
  motto: "Restoring Hope, Enhancing Life, Preserving Dignity.",
  url: siteUrl,
  phone: "+256 703 153 972",
  phoneHref: "tel:+256703153972",
  /** Digits only — used by wa.me deep links and the schema telephone field. */
  phoneE164: "+256703153972",
  whatsapp: "https://wa.me/256703153972",
  email: "info.stragenicintl@gmail.com",
  address: "Haruna-Kalule Close, Buziga-Lukuli Road",
  addressLine2: "Kampala",
  city: "Kampala",
  country: "UG",
  countryName: "Uganda",
  region: "Kampala Metropolitan",
  hours: "Mon – Sun · 8:00 – 22:00",
  /** Same hours every day; expanded into schema.org's per-day list in json-ld-data. */
  openFrom: "08:00",
  openUntil: "22:00",
  /** Verified on Google Maps — powers the keyless map embed and location search. */
  mapsQuery: "Stragenic Clinic International, Haruna-Kalule Close, Buziga, Kampala, Uganda",
  /** Exact verified place listing — used by the "Get directions" / "Open in
   * Google Maps" actions so visitors land on the clinic's own Map entry. */
  mapsPlaceUrl:
    "https://www.google.com/maps/place/?q=place_id:ChIJke_FDMK9fRcRI9g1xiNf4h4",
  /** Public channels listed as schema.org `sameAs`. Empty = omitted from output. */
  sameAs: [] as string[],
  /** Social card + favicon artwork (absolutised in seoMeta — og:image must be a
   * full URL). */
  ogImage,
  twitterSite: "@stragenicclinic",
};

/** Site-wide "open in Google Maps" target — the clinic's verified Place listing. */
export const mapsDirectionsUrl = site.mapsPlaceUrl;

/* ------------------------------------------------------------------ */
/* Hero carousel slides                                                */
/* ------------------------------------------------------------------ */
export const heroSlides = [
  {
    eyebrow: "Physiotherapy & Rehabilitation",
    title: "Movement, rebuilt around your life.",
    accent: "rebuilt",
    copy: "Clinician-led physiotherapy and post-surgical rehabilitation that meets you where you are — and takes you further than you expected.",
    cta: { label: "Book a Consultation", href: "/book" },
    secondary: { label: "Explore Physiotherapy", href: "/services/physiotherapy" },
    image: heroPhysio,
    alt: "Physiotherapist guiding a patient through a shoulder mobility exercise",
  },
  {
    eyebrow: "Geriatric & Senior Care",
    title: "Growing older, cared for with dignity.",
    accent: "dignity",
    copy: "Specialist senior care that keeps your parent safe, mobile and respected — with family involved at every step.",
    cta: { label: "Speak with Our Care Team", href: "/book" },
    secondary: { label: "Explore Senior Care", href: "/services/geriatric-care" },
    image: heroGeriatric,
    alt: "Nurse walking outdoors with a smiling elderly patient using a walking frame",
  },
  {
    eyebrow: "The Back Pain Clinic",
    title: "Lasting answers for persistent back pain.",
    accent: "Lasting",
    copy: "A dedicated clinic for spinal pain — precise assessment, honest prognosis, and a plan that ends the cycle of temporary relief.",
    cta: { label: "Start Your Assessment", href: "/book" },
    secondary: { label: "Visit the Back Pain Clinic", href: "/services/back-pain-clinic" },
    image: heroBackpain,
    alt: "Clinician performing a careful spinal assessment in a calm treatment room",
  },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */
/** Geometric image masks used across the design system (see styles.css). */
export type MaskShape = "arch" | "arc" | "tile" | "pill" | "drop" | "blob" | "none";

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  navDescription: string;
  image: string;
  alt: string;
  mask: "arc" | "tile";
  sensitive: boolean;
  treats: string[];
  whoFor: string[];
  expect: { title: string; copy: string }[];
  faqs: { q: string; a: string }[];
  seo: { title: string; description: string };
}

export const services: Service[] = [
  {
    slug: "physiotherapy",
    name: "Physiotherapy",
    shortName: "Physiotherapy",
    tagline: "Restore movement. Rebuild confidence.",
    description:
      "Evidence-based physiotherapy for injury, post-surgical recovery and chronic conditions — built on precise assessment, honest goals and measurable progress.",
    navDescription: "Injury, post-surgical and chronic-condition rehabilitation.",
    image: svcPhysiotherapy,
    alt: "Physiotherapist guiding a patient through a resistance band exercise",
    mask: "arc",
    sensitive: false,
    treats: [
      "Post-surgical rehabilitation (orthopaedic & neurological)",
      "Sports and soft-tissue injuries",
      "Stroke and neurological recovery",
      "Joint pain, arthritis and mobility loss",
      "Balance, strength and fall prevention",
    ],
    whoFor: [
      "Patients recovering from surgery or hospital discharge",
      "Athletes and active adults returning to sport",
      "Adults living with chronic pain or stiffness",
      "Anyone whose movement no longer feels reliable",
    ],
    expect: [
      {
        title: "Comprehensive assessment",
        copy: "A 60-minute evaluation of movement, strength, history and goals — you leave with a clear diagnosis in plain language.",
      },
      {
        title: "A personal treatment plan",
        copy: "Hands-on therapy, targeted exercise and education, sequenced into weekly milestones you can actually follow.",
      },
      {
        title: "Guided progression",
        copy: "Regular reviews with objective measures, so you always know what is improving and what comes next.",
      },
      {
        title: "Independent for good",
        copy: "A home programme and prevention strategy that keeps you well long after your final session.",
      },
    ],
    faqs: [
      {
        q: "Do I need a doctor's referral?",
        a: "No. You can book directly with our physiotherapy team. If you already have imaging or a specialist's letter, bring it along — it helps us plan faster.",
      },
      {
        q: "How many sessions will I need?",
        a: "It depends on your condition and goals. Most patients see meaningful change within 4–8 sessions; your therapist will give you an honest estimate at the first visit and review it as you progress.",
      },
      {
        q: "Can I continue exercises at home?",
        a: "Yes — every plan includes a simple home programme with clear instructions, so progress continues between visits.",
      },
      {
        q: "Do you treat children?",
        a: "Our physiotherapy service focuses on adults and adolescents (12+). For younger children we will gladly recommend a trusted paediatric specialist.",
      },
    ],
    seo: {
      title: "Physiotherapy in Kampala | Stragenic Clinic International",
      description:
        "Specialist physiotherapy for post-surgical recovery, sports injuries and chronic pain in Kampala. Precise assessment, personal plans, measurable progress.",
    },
  },
  {
    slug: "trauma-management",
    name: "Trauma Management",
    shortName: "Trauma Care",
    tagline: "Structured recovery after serious injury.",
    description:
      "Coordinated rehabilitation after fractures, road traffic accidents and major surgery — one team managing your recovery from hospital discharge to full function.",
    navDescription: "Coordinated recovery after fractures, accidents and surgery.",
    image: svcTrauma,
    alt: "Rehabilitation specialist supporting a patient during gait training",
    mask: "tile",
    sensitive: false,
    treats: [
      "Fracture and post-immobilisation rehabilitation",
      "Road traffic accident recovery",
      "Post-orthopaedic surgery rehabilitation",
      "Spinal injury and mobility retraining",
      "Chronic complications after old injuries",
    ],
    whoFor: [
      "Patients recently discharged after trauma or surgery",
      "People struggling with an injury that never fully healed",
      "Families coordinating complex recovery for a relative",
      "Clinicians referring patients for specialist rehabilitation",
    ],
    expect: [
      {
        title: "Case review & coordination",
        copy: "We review your surgical notes and imaging, and liaise directly with your referring doctor so nothing is lost in handover.",
      },
      {
        title: "Staged rehabilitation plan",
        copy: "Recovery mapped in phases — protection, mobility, strength, function — with clear criteria for moving forward safely.",
      },
      {
        title: "Multidisciplinary care",
        copy: "Physiotherapists, rehabilitation physicians and nurses working from one shared plan, reviewed weekly.",
      },
      {
        title: "Return to life",
        copy: "Work, driving and daily-activity retraining, with a final functional assessment before discharge.",
      },
    ],
    faqs: [
      {
        q: "How soon after surgery can I start?",
        a: "Often within days. Early, appropriately-dosed rehabilitation improves outcomes — we coordinate timing directly with your surgeon.",
      },
      {
        q: "Do you work with my insurance?",
        a: "Yes. We work with major insurers operating in Uganda and can provide the clinical documentation your claim requires.",
      },
      {
        q: "My accident was years ago. Can you still help?",
        a: "Frequently, yes. Old injuries often leave treatable stiffness, weakness and pain patterns. An assessment will tell you honestly what can improve.",
      },
      {
        q: "Can you take over my care from another facility?",
        a: "Absolutely. We regularly receive referrals and transfers — send us your records and we will handle the rest of the handover.",
      },
    ],
    seo: {
      title: "Trauma & Post-Surgical Rehabilitation | Stragenic Clinic",
      description:
        "Coordinated trauma rehabilitation in Kampala — fracture recovery, accident rehabilitation and post-surgical care managed by one specialist team.",
    },
  },
  {
    slug: "geriatric-care",
    name: "Geriatric & Senior Care",
    shortName: "Senior Care",
    tagline: "Skilled care that honours a lifetime.",
    description:
      "Specialist care for older adults — mobility, memory, medication and daily living support that keeps your parent safe, respected and as independent as possible.",
    navDescription: "Mobility, memory and daily-living support for older adults.",
    image: svcGeriatric,
    alt: "Nurse gently guiding a smiling senior woman through a seated exercise",
    mask: "arc",
    sensitive: true,
    treats: [
      "Age-related mobility loss and fall risk",
      "Post-stroke and post-fracture recovery in older adults",
      "Dementia and memory-care support",
      "Parkinson's and movement disorders",
      "Strength, balance and confidence rebuilding",
    ],
    whoFor: [
      "Adult children arranging care for an aging parent",
      "Seniors who wish to remain safely at home",
      "Older adults recovering from illness or hospitalisation",
      "Families needing respite and professional guidance",
    ],
    expect: [
      {
        title: "A gentle, unhurried intake",
        copy: "We meet your parent where they are — at our clinic or at home — and take time to understand routines, preferences and worries.",
      },
      {
        title: "Whole-person assessment",
        copy: "Mobility, cognition, medication, nutrition and home safety, reviewed together and explained to the family in plain language.",
      },
      {
        title: "A care plan the family can trust",
        copy: "Clear goals, a named care lead, and scheduled family updates — you will never wonder what is happening.",
      },
      {
        title: "Ongoing review & adaptation",
        copy: "Needs change; the plan changes with them. Formal reviews every month, or sooner whenever something shifts.",
      },
    ],
    faqs: [
      {
        q: "Can you care for my parent at home?",
        a: "Yes. We offer home visits across greater Kampala, and we assess the home environment for safety as part of every plan.",
      },
      {
        q: "How will we know how our parent is doing?",
        a: "Your named care lead provides scheduled updates by phone or WhatsApp, and you can reach the care team at any time. Families are partners here, not spectators.",
      },
      {
        q: "Do you support people living with dementia?",
        a: "Yes. Our team is trained in dementia-aware care — routine, familiarity and patience shape everything we do.",
      },
      {
        q: "Is everything kept confidential?",
        a: "Completely. Your family's information is handled under our Patient Rights & Confidentiality notice, shared only with those you authorise.",
      },
    ],
    seo: {
      title: "Geriatric & Senior Care in Kampala | Stragenic Clinic",
      description:
        "Specialist senior care in Kampala — mobility, dementia-aware support and home visits, with families kept close at every step. Dignified, unhurried, professional.",
    },
  },
  {
    slug: "palliative-care",
    name: "Palliative Care",
    shortName: "Palliative Care",
    tagline: "Comfort, dignity and presence — at every stage.",
    description:
      "Specialist palliative care focused on comfort, symptom control and what matters most to your loved one — supporting the whole family, at our clinic or at home.",
    navDescription: "Comfort-focused care supporting patients and families.",
    image: svcPalliative,
    alt: "Nurse gently holding the hands of an elderly patient resting comfortably",
    mask: "tile",
    sensitive: true,
    treats: [
      "Pain and symptom management for serious illness",
      "End-of-life comfort care",
      "Breathlessness, nausea and fatigue relief",
      "Emotional and spiritual support for patients",
      "Family guidance and bereavement support",
    ],
    whoFor: [
      "Families seeking comfort-focused care for a loved one",
      "Patients living with advanced or life-limiting illness",
      "Anyone who wants honest, gentle guidance on what lies ahead",
      "Clinicians seeking a trusted palliative partner for their patients",
    ],
    expect: [
      {
        title: "A quiet first conversation",
        copy: "No forms first — a conversation. We listen to what your loved one wants, and what your family needs to know.",
      },
      {
        title: "Comfort assessment",
        copy: "A physician-led review of pain, symptoms and medication, focused on relief — not intervention for its own sake.",
      },
      {
        title: "A plan built around wishes",
        copy: "Care at home or at our clinic, shaped around what matters most to your loved one, reviewed as often as needed.",
      },
      {
        title: "Never alone",
        copy: "A 24/7 palliative line, scheduled family check-ins, and bereavement support that continues after loss.",
      },
    ],
    faqs: [
      {
        q: "Does palliative care mean giving up?",
        a: "No. Palliative care is about adding comfort and quality to life at any stage of serious illness — it can run alongside treatment, and many patients live better and longer with good symptom control.",
      },
      {
        q: "Can care happen at home?",
        a: "Yes, and for many families home is the right place. Our team provides home-based palliative care across greater Kampala, with 24/7 phone support.",
      },
      {
        q: "How quickly can care begin?",
        a: "Call us and we will arrange a first conversation within 24 hours — sooner when the need is urgent.",
      },
      {
        q: "Will our privacy be respected?",
        a: "Always. Palliative enquiries are handled by a small, named team under strict confidentiality. We never share your information, and we never contact you in ways you haven't chosen.",
      },
    ],
    seo: {
      title: "Palliative Care in Kampala | Stragenic Clinic International",
      description:
        "Compassionate palliative care in Kampala — pain and symptom relief, home-based comfort care and family support. Speak with our care team, confidentially.",
    },
  },
  {
    slug: "back-pain-clinic",
    name: "Back Pain Clinic",
    shortName: "Back Pain Clinic",
    tagline: "End the cycle of temporary relief.",
    description:
      "Uganda's dedicated clinic for spinal pain — precise diagnosis, honest prognosis and structured treatment for back and neck pain that keeps coming back.",
    navDescription: "A dedicated clinic for persistent back and neck pain.",
    image: svcBackpain,
    alt: "Clinician discussing a posture assessment with a patient in the Back Pain Clinic",
    mask: "arc",
    sensitive: false,
    treats: [
      "Chronic lower back and neck pain",
      "Sciatica and nerve-related pain",
      "Disc-related conditions",
      "Postural and work-related strain",
      "Recurrent pain after previous treatment",
    ],
    whoFor: [
      "Anyone whose back pain has lasted more than six weeks",
      "People told to 'just live with it' or rely on painkillers",
      "Desk workers, drivers and manual workers with recurring strain",
      "Patients wanting a second opinion before considering surgery",
    ],
    expect: [
      {
        title: "Root-cause assessment",
        copy: "A 75-minute spinal assessment — movement, nerves, strength, history and imaging review — to find the actual driver of your pain.",
      },
      {
        title: "An honest prognosis",
        copy: "What is causing your pain, what will help, what won't, and how long recovery realistically takes. No vague promises.",
      },
      {
        title: "Structured treatment",
        copy: "Manual therapy, targeted strength work and movement retraining — phased, measured and adjusted to your response.",
      },
      {
        title: "Staying well",
        copy: "A prevention programme for your work and life, plus periodic check-ins so small flare-ups never become big ones.",
      },
    ],
    faqs: [
      {
        q: "I've had back pain for years. Is it too late?",
        a: "Rarely. Long-standing pain usually reflects habits, movement patterns and deconditioning — all of which respond to the right programme. The assessment will tell you honestly what to expect.",
      },
      {
        q: "Will I need a scan first?",
        a: "Usually not. Most back pain is diagnosed clinically. If your presentation suggests imaging would change management, we will tell you exactly why and help arrange it.",
      },
      {
        q: "Do you offer pain injections or surgery?",
        a: "We are a rehabilitation clinic — our focus is non-surgical recovery. Where injection or surgery is genuinely the better path, we say so and refer you to trusted specialists.",
      },
      {
        q: "How is this different from general physiotherapy?",
        a: "The Back Pain Clinic concentrates spinal expertise in one pathway: deeper assessment, clinicians who treat backs all day, and outcome tracking specific to spinal conditions.",
      },
    ],
    seo: {
      title: "Back Pain Clinic in Kampala | Stragenic Clinic International",
      description:
        "A dedicated clinic for chronic back and neck pain in Kampala. Root-cause assessment, honest prognosis and structured non-surgical treatment.",
    },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** Other specialties, for cross-sell / next-step links on a service page. */
export const relatedServices = (slug: string, limit = 3) =>
  services.filter((s) => s.slug !== slug).slice(0, limit);

/* ------------------------------------------------------------------ */
/* Patient journey                                                     */
/* ------------------------------------------------------------------ */
export const journeySteps = [
  {
    step: "01",
    title: "Reach out",
    copy: "Call, WhatsApp or send the enquiry form. A care coordinator — not a call centre — responds within one working day.",
  },
  {
    step: "02",
    title: "Intake conversation",
    copy: "We listen first. Your history, your goals, your worries — and we explain honestly whether Stragenic is the right fit.",
  },
  {
    step: "03",
    title: "Specialist assessment",
    copy: "A thorough, unhurried evaluation at our clinic or your home, led by the clinician who will manage your care.",
  },
  {
    step: "04",
    title: "Personal care plan",
    copy: "Clear goals, a transparent schedule of costs, and a named care lead you can always reach.",
  },
  {
    step: "05",
    title: "Care, reviewed",
    copy: "Progress reviews at set milestones, family updates as standard, and a plan that adapts as needs change.",
  },
];

export const journeyImage = journeyImg;
export const aboutImage = aboutClinic;
export const conservativeImage = conservativeImg;


/* ------------------------------------------------------------------ */
/* Stories / testimonials (published with recorded consent)            */
/* ------------------------------------------------------------------ */
export const stories = [
  {
    quote:
      "Eight weeks after my knee replacement, I walked my daughter down the aisle. The team measured everything — I could see myself getting stronger every single week.",
    name: "Margaret K.",
    context: "Physiotherapy patient, post-surgical rehabilitation",
    image: story1,
    service: "physiotherapy",
  },
  {
    quote:
      "They treated my father with such dignity in his last months. Someone always answered the phone, day or night. As a family, we were never alone.",
    name: "The Okwir Family",
    context: "Palliative home care, eight months",
    image: story2,
    service: "palliative-care",
  },
  {
    quote:
      "Ten years of back pain. Three months at the Back Pain Clinic. I sleep through the night now, and I finally understand my own back.",
    name: "Daniel O.",
    context: "Back Pain Clinic patient, chronic lower back pain",
    image: null,
    service: "back-pain-clinic",
  },
  {
    quote:
      "After the accident, the hospital fixed the fracture — Stragenic gave me my life back. Every step of my recovery was planned, explained and reviewed.",
    name: "Amina N.",
    context: "Trauma rehabilitation patient, road traffic accident",
    image: null,
    service: "trauma-management",
  },
];

/* ------------------------------------------------------------------ */
/* FAQs (general)                                                      */
/* ------------------------------------------------------------------ */
export const generalFaqs = [
  {
    q: "Do I need a referral to book?",
    a: "No referral is needed for any of our services — you can contact us directly. If you have referral letters, imaging or discharge summaries, bring them; they help us plan your care faster.",
  },
  {
    q: "Do you offer home visits?",
    a: "Yes. Geriatric, palliative and selected physiotherapy care is available at home across greater Kampala. Home safety assessment is included in every home-based care plan.",
  },
  {
    q: "What will treatment cost?",
    a: "Your first assessment has a fixed, published fee. After it, you receive a written plan with a transparent schedule of costs before any treatment begins — no surprises, ever.",
  },
  {
    q: "Do you work with medical insurance?",
    a: "Yes, we work with major insurers operating in Uganda and provide the clinical documentation claims require. Our coordinators can confirm your cover before your first visit.",
  },
  {
    q: "How is my information handled?",
    a: "Every enquiry is treated as confidential medical information. We collect the minimum necessary, never share it with third parties for marketing, and only contact you in ways you have chosen. See our Patient Rights & Confidentiality notice.",
  },
  {
    q: "How quickly can we be seen?",
    a: "Routine appointments are usually available within 2–3 working days. Palliative enquiries are answered within 24 hours, and urgent situations are prioritised — call us directly.",
  },
];

/* ------------------------------------------------------------------ */
/* Insights / resources                                                */
/* ------------------------------------------------------------------ */
/**
 * Reading list for families. `service` links each piece to the specialty page
 * that currently carries the substantive guidance — until the full articles
 * exist, no card is a dead end.
 */
export const insights = [
  {
    title: "The first 72 hours after a fracture: what families should do",
    category: "Trauma Recovery",
    date: "Aug 2026",
    excerpt:
      "The decisions made in the first three days after a fracture shape the next three months. A practical checklist for families navigating discharge.",
    service: "trauma-management",
  },
  {
    title: "Palliative care is not giving up — it's adding life to days",
    category: "Palliative Care",
    date: "Jul 2026",
    excerpt:
      "The most persistent myth in serious-illness care, and what palliative support actually looks like when it starts early.",
    service: "palliative-care",
  },
  {
    title: "Why your back pain keeps coming back (and what actually ends it)",
    category: "Back Pain",
    date: "Jul 2026",
    excerpt:
      "Temporary relief is a cycle, not a treatment. How root-cause assessment breaks it — and the red flags that mean you should seek help today.",
    service: "back-pain-clinic",
  },
  {
    title: "Keeping Mum safe at home: a room-by-room falls checklist",
    category: "Senior Care",
    date: "Jun 2026",
    excerpt:
      "Most falls happen in familiar places. Our geriatric team's practical guide to making a Ugandan home safer for an aging parent.",
    service: "geriatric-care",
  },
];

/* ------------------------------------------------------------------ */
/* Trust stats                                                         */
/* ------------------------------------------------------------------ */
/**
 * NOTE FOR THE CLINIC: only the years-of-practice figure is derived here. The
 * patient volume, recommendation rate and 24/7 line are published claims and
 * must be verifiable before go-live — see the audit. Keep them sourced from a
 * date-stated internal review rather than editing them in three places.
 */
export const yearsInPractice = new Date().getFullYear() - site.founded;

const YEAR_WORDS: Record<number, string> = {
  15: "Fifteen",
  16: "Sixteen",
  17: "Seventeen",
  18: "Eighteen",
  19: "Nineteen",
  20: "Twenty",
  21: "Twenty-one",
  22: "Twenty-two",
  23: "Twenty-three",
  24: "Twenty-four",
  25: "Twenty-five",
};

// export const stats = [
//   { value: String(yearsInPractice), suffix: "yrs", label: "Of specialist rehabilitation practice" },
//   { value: "9,400", suffix: "+", label: "Patients and families cared for" },
//   { value: "24", suffix: "/7", label: "Palliative & urgent care line" },
//   { value: "96", suffix: "%", label: "Of families would recommend Stragenic" },
// ];

/* ------------------------------------------------------------------ */
/* Legal pages                                                         */
/* ------------------------------------------------------------------ */
export const legalPages: Record<
  string,
  { title: string; intro: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: "Privacy Policy",
    intro:
      "How Stragenic Clinic International collects, uses and protects your personal information — written in plain language.",
    sections: [
      {
        heading: "What we collect",
        body: "Only the minimum necessary to respond to your enquiry and provide care: your name, contact details, the specialty you are enquiring about, and anything you choose to tell us about your situation. Our public forms never ask for detailed medical history.",
      },
      {
        heading: "How it is used",
        body: "Your information is used solely to respond to your enquiry, arrange care, and meet our clinical record-keeping obligations. It is routed to a secured internal channel — never to marketing lists or third-party advertising tools.",
      },
      {
        heading: "How it is protected",
        body: "All data is encrypted in transit and at rest, access is limited to the clinicians involved in your care, and retention is kept to the minimum period required by Ugandan medical-record regulations.",
      },
      {
        heading: "Your choices",
        body:
          "You may request a copy of your information, ask for corrections, or request deletion at any time by writing to " +
          "the clinic email shown on our Contact page. We respond within seven working days.",
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    intro: "The terms governing your use of the Stragenic Clinic International website.",
    sections: [
      {
        heading: "Information, not medical advice",
        body: "Content on this website is general information about our services. It is not medical advice, and reading it does not create a clinician–patient relationship. Personal advice begins with an assessment.",
      },
      {
        heading: "Appointments & cancellations",
        body: "Booked appointments can be rescheduled free of charge up to 24 hours in advance by phone or WhatsApp. Written cost estimates are provided before treatment begins and are honoured for 90 days.",
      },
      {
        heading: "Accuracy",
        body: "We work to keep service descriptions, team credentials and fees current. Where anything on the site conflicts with information given to you in writing by the clinic, the written information prevails.",
      },
    ],
  },
  "patient-rights": {
    title: "Patient Rights & Confidentiality",
    intro:
      "The commitments every Stragenic patient and family can hold us to — confidentiality, consent, dignity and access to your own information.",
    sections: [
      {
        heading: "Confidentiality, always",
        body: "Everything you tell us is treated as confidential medical information. It is shared only with the clinicians directly involved in your care, and with anyone else only when you authorise it in writing. No patient-identifying information ever appears in our URLs, analytics or marketing.",
      },
      {
        heading: "Consent & stories",
        body: "We publish patient stories only with explicit, recorded consent, which may be withdrawn at any time — withdrawal takes effect immediately and requires no explanation.",
      },
      {
        heading: "Dignity & respect",
        body: "Every patient has the right to unhurried, respectful care; to have a family member present; to receive information in plain language; and to decline any part of a proposed plan without pressure.",
      },
      {
        heading: "Access to your records",
        body: "You may access your clinical records at any time, request corrections, and receive a plain-language explanation of anything in them. Requests are answered within seven working days.",
      },
    ],
  },
};
