import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  Phone,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Activity,
  Heart,
  UserRound,
  Clock,
  Wallet,
  CircleDollarSign,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import HERO_IMAGE from "../assets/dr-img.png";
import drkiran from "../assets/DoctorImg.webp";
import SEO from "./SEO";

/* =============================================================
   CONSTANTS
============================================================= */

const PHONE_HREF = "tel:+919890844400";
const WHATSAPP_HREF = "https://wa.me/919890844400";
const PAGE_URL = "https://aakaraesthetics.com/axillary-breast-removal-in-nashik/";

// Hero image imported from the project assets.

type Props = {
  onOpenAppointment: () => void;
};

/* =============================================================
   CONTENT
============================================================= */

const heroStats: { icon: LucideIcon; title: string; subtitle: string }[] = [

  { icon: Sparkles, title: "DNB", subtitle: "Plastic Surgeon" },
      { icon: Clock, title: "Mumbai Naka", subtitle: "Nashik" },
      { icon: Wallet, title: "0% EMI", subtitle: "Up to ₹1.5 lakh" },

];

const quickFacts: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Activity,
    title: "Clinic",
    text: "406/B Sai Square, near Suyash Hospital, Mumbai Naka, Nashik",
  },
  {
    icon: Activity,
    title: "Travel from Ahilyanagar",
    text: "About 3–4 hours by road from Ahilyanagar via Sangamner and Sinnar, and about 2 hours from Shirdi or Sangamner",
  },
  {
    icon: Heart,
    title: "Surgeon",
    text: "Dr. Kiran Nerkar – MBBS, DNB (Plastic Surgery), MNAMS",
  },
  {
    icon: UserRound,
    title: "Payment",
    text: "0% EMI up to ₹1.5 lakh with Bajaj Finance for all surgeries",
  },
  {
    icon: ShieldCheck,
    title: "Booking",
    text: "Call or WhatsApp +91 98908 44400",
  },
];

const treatmentOptions = [
  {
    concern: "Tummy tuck for Dhule patients",
    appearance: "Loose tummy skin and separated muscles after pregnancy or weight loss",
    link: "https://aakaraesthetics.com/tummy-tuck-surgery-in-nashik/",
  },
  {
    concern: "Liposuction and body contouring for Dhule patients",
    appearance: "Stubborn fat on the tummy, waist, back, arms or thighs",
    link: "https://aakaraesthetics.com/liposuction-surgery-in-nashik/",
  },
  {
    concern: "Mommy makeover for Dhule patients",
    appearance: "Tummy and breast changes after pregnancy, often planned together",
    link: "https://aakaraesthetics.com/mommy-makeover-in-nashik/",
  },
  {
    concern: "Gynecomastia surgery for Dhule patients",
    appearance: "Enlarged male chest (male breast reduction)",
    link: "https://aakaraesthetics.com/gynecomastia-surgery-in-nashik/",
  },
  {
    concern: "Breast augmentation for Dhule patients",
    appearance: "Small or uneven breasts, or volume loss after breastfeeding",
    link: "https://aakaraesthetics.com/breast-augmentation-surgery/",
  },
  {
    concern: "Breast reduction for Dhule patients",
    appearance: "Heavy breasts that cause back, neck or shoulder pain",
    link: "https://aakaraesthetics.com/breast-reduction-surgery-2/",
  },
  {
    concern: "Breast lift for Dhule patients",
    appearance: "Sagging breasts after pregnancy, breastfeeding or weight loss",
    link: "https://aakaraesthetics.com/breast-lift-surgery/",
  },
  {
    concern: "Rhinoplasty (nose job) for Dhule patients",
    appearance: "Nose shape, size or a hump; breathing problems",
    link: "https://aakaraesthetics.com/rhinoplasty-surgery-in-nashik/",
  },
   {
    concern: "Brow lift surgery for Dhule patients",
    appearance: "Low, heavy eyebrows and forehead lines",
    link: "https://aakaraesthetics.com/brow-lift-surgery/",
  },
  {
    concern: "Eyelid surgery (blepharoplasty) for Dhule patients",
    appearance: "Droopy upper eyelids and under-eye bags",
    link: "https://aakaraesthetics.com/eyelid-surgery-blepharoplasty-in-nashik/",
  },
  {
    concern: "Buccal fat removal for Dhule patients",
    appearance: "Full, round cheeks",
    link: "https://aakaraesthetics.com/buccal-fat-pad-reduction-2/",
  },
    {
    concern: "Dimple creation for Dhule patients",
    appearance: "Adding natural-looking cheek dimples",
    link: "https://aakaraesthetics.com/dimple-creation/",
  },
  {
    concern: "Arm lift surgery for Dhule patients",
    appearance: "Loose, hanging upper-arm skin",
    link: "https://aakaraesthetics.com/arm-lift-surgery/",
  },
  {
    concern: "Thigh lift surgery for Dhule patients",
    appearance: "Loose inner or outer thigh skin",
    link: "https://aakaraesthetics.com/thigh-lift-surgery-nashik/",
  },
   {
    concern: "Buttock lift surgery for Dhule patients",
    appearance: "Sagging buttocks after weight loss",
    link: "https://aakaraesthetics.com/buttock-lift-surgery/",
  },
    {
    concern: "Varicose veins treatment for Dhule patients",
    appearance: "Swollen, painful veins in the legs",
    link: "https://aakaraesthetics.com/varicose-veins-surgery-in-nashik/",
  },
  {
    concern: "Scar revision and burn surgery for Dhule patients",
    appearance: "Thick, wide, tight or burn scars",
    link: "https://aakaraesthetics.com/scar-revision-in-nashik/",
  },
  {
    concern: "Hand surgery for Dhule patients",
    appearance: "Hand injuries, tendon and nerve repair, carpal tunnel, trigger finger",
    link: "https://aakaraesthetics.com/hand-surgery-in-nashik/",
  },
];



const procedureSteps = [
  {
    number: "01",
    title: "Step 1 – Call or WhatsApp",
    text: "Book a consultation date and share your concern. Send recent reports if you have them.",
  },
  {
    number: "02",
    title: "Step 2 – Travel to Nashik",
    text: "From Ahilyanagar, Sangamner or Shirdi, drive or take a bus via Sinnar to Nashik. The clinic is at Mumbai Naka, near Suyash Hospital.",
  },
  {
    number: "03",
    title: "Step 3 – Consultation",
    text: "Dr. Nerkar examines you, explains the options, risks and recovery, and gives you a written cost estimate.",
  },
  {
    number: "04",
    title: "Step 4 – Surgery and stay",
    text: "Ask how many days you need to stay in Nashik. Day-care procedures need a short stay; larger surgeries need longer.",
  },
  {
    number: "05",
    title: "Step 5 – Follow-up",
    text: "Plan your follow-up and stitch-removal visits before you travel back. Some check-ups can be done by phone or WhatsApp photos.",
  },
];

const risks = [
  "Check that the surgeon has a recognised plastic surgery qualification (MCh or DNB Plastic Surgery)",
"Ask where the surgery will be done and who gives the anaesthesia",
"Ask about the total cost, including hospital stay, garments and follow-up",
"Plan how many days you need to stay and how you will travel home",
];
;


const faqs = [
  {
    question: "How far is Aakar Aesthetics from Ahilyanagar ?",
    answer:
      "The clinic is at Mumbai Naka, Nashik – about 3–4 hours by road from Dhule on the Mumbai–Agra highway via Malegaon.",
  },
  {
    question: "Do I need to stay in Nashik after surgery?",
    answer:
      "It depends on the procedure. Many day-care procedures need only a short stay; larger surgeries such as a tummy tuck or mommy makeover need longer. The clinic will tell you before you book.",
  },
  {
    question: "Can I do my follow-up from Ahilyanagar ?",
    answer:
      "Some follow-up can be done by phone or WhatsApp photos. Important check-ups and stitch removal may need a visit to Nashik.",
  },
  {
    question: "Which treatments do patients from Ahilyanagar  choose?",
    answer:
      "Common choices include tummy tuck, liposuction, gynecomastia surgery, breast reduction, breast lift and breast augmentation, rhinoplasty, eyelid surgery, scar revision and hand surgery.",
  },
  {
    question: "Is EMI available? ",
    answer:
      "Yes. 0% interest EMI of up to ₹1.5 lakh through Bajaj Finance is available for all surgeries at Aakar Aesthetics, subject to approval.",
  },
 
];

const relatedTreatments = [
  { title: "Tummy tuck in Nashik", to: "/tummy-tuck-surgery-in-nashik/" },
  { title: "Liposuction in Nashik", to: "/liposuction-surgery-in-nashik/" },
  { title: "Gynecomastia surgery in Nashik", to: "/gynecomastia-surgery-in-nashik/" },
  { title: "Mommy makeover in Nashik", to: "/mommy-makeover-in-nashik/" },
  { title: "Rhinoplasty in Nashik", to: "/rhinoplasty-surgery-in-nashik/" },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  name: "Burn Surgery in Nashik",
  procedureType: "Surgical",
  bodyLocation: "Skin and soft tissues affected by burns",
  description:
    "Burn surgery may involve treatment of deep burn wounds, skin grafting and reconstruction of scars or contractures to support healing and function.",
  url: PAGE_URL,
  provider: {
    "@type": "MedicalClinic",
    name: "Aakar Aesthetics",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nashik",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },
};

/* =============================================================
   SMALL SHARED COMPONENTS
============================================================= */

type SectionProps = {
  bg?: string;
  width?: string;
  className?: string;
  children: React.ReactNode;
};

const Section: React.FC<SectionProps> = ({
  bg = "bg-white",
  width = "max-w-5xl",
  className = "",
  children,
}) => (
  <section className={`${bg} py-14 sm:py-16 lg:py-20 ${className}`}>
    <div className={`${width} mx-auto px-4 sm:px-6 lg:px-8`}>{children}</div>
  </section>
);

type HeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
  className?: string;
};

const SectionHeading: React.FC<HeadingProps> = ({
  eyebrow,
  title,
  intro,
  dark = false,
  className = "mb-9",
}) => (
  <div className={`text-center max-w-3xl mx-auto ${className}`}>
    <p
      className={`text-xs uppercase tracking-[0.25em] font-semibold ${
        dark ? "text-[#D4AF37]" : "text-[#456D30]"
      }`}
    >
      {eyebrow}
    </p>

    <h2
      className={`font-serif text-2xl sm:text-3xl lg:text-4xl font-bold mt-3 ${
        dark ? "text-white" : "text-[#1F2925]"
      }`}
    >
      {title}
    </h2>

    <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

    {intro && (
      <p
        className={`text-sm leading-7 mt-5 ${
          dark ? "text-white/70" : "text-gray-600"
        }`}
      >
        {intro}
      </p>
    )}
  </div>
);

const CheckItem: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-start gap-3">
    <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-1" />
    <p className="text-sm leading-6 text-gray-600">{text}</p>
  </div>
);

/* =============================================================
   PAGE
============================================================= */

const PlasticSurgeonAhilyanagar: React.FC<Props> = ({ onOpenAppointment }) => {
  return (
    <>
      {/* <SEO page="burn-surgery" /> */}

      <main className="min-h-screen bg-[#F9F8F3] text-[#1F2925]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-5 lg:pb-20">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-gray-400 mb-1"
            >
              <Link to="/" className="hover:text-[#8DBF5F] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Treatments</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#D4AF37] font-medium" aria-current="page">
              Patients from Ahilyanagar
              </span>
            </nav>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
              {/* Hero content */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
               For Patients from Ahilyanagar
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
            Plastic Surgeon

                  <span className="block text-[#8DBF5F] mt-2">for Patients from Ahilyanagar (Ahmednagar)</span>
                </h1>

                <p className="mt-5 text-xl font-serif italic text-[#D4AF37]">
              Expert plastic surgery, a short drive away
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl">
                  {heroStats.map(({ icon: Icon, title, subtitle }) => (
                    <div
                      key={title}
                      className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm"
                    >
                      <Icon className="w-5 h-5 text-[#456D30] mb-2" />
                      <p className="text-sm font-bold text-gray-900">{title}</p>
                      <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <button
                    type="button"
                    onClick={onOpenAppointment}
                    className="inline-flex items-center justify-center gap-2 bg-[#456D30] hover:bg-[#36671c] text-white px-6 py-3 rounded-full text-sm font-semibold shadow-md transition-all"
                  >
                    <Calendar className="w-4 h-4 text-[#D4AF37]" />
                    Book Consultation
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center justify-center gap-2 bg-white border border-[#456D30]/20 text-[#456D30] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#456D30]/5 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    Talk to Us
                  </a>
                </div>
              </div>

      
<div className="relative">
  <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-[2rem] blur-2xl" />

  <div className="relative bg-white rounded-[1.5rem] p-3 border border-[#456D30]/15 shadow-xl">
    <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-[1.1rem] bg-gray-100">
      <img
        src={HERO_IMAGE}
        alt="Burn surgery and burn scar care at Aakar Aesthetics, Nashik"
        className="w-full h-full object-contain object-center"
      />
    </div>

    <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">
      <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
        Aakar Aesthetics
      </p>
      <p className="text-sm font-semibold mt-1">
      Care for Patients from  Ahilyanagar
      </p>
      <p className="text-xs text-white/70 mt-1">
        Nashik, Maharashtra
      </p>
    </div>
  </div>
</div>
            </div>
          </div>
        </section>

        {/* ================= INTRODUCTION ================= */}
        <Section width="max-w-4xl">
          <SectionHeading
            eyebrow="Understanding Patients from  Ahilyanagar"
            title="Plastic and Cosmetic Surgery for  Ahilyanagar Patients"
            className=""
          />

          <div className="text-center text-sm leading-7 text-gray-600 mt-6">
            <p>
          Patients from Ahilyanagar (Ahmednagar), Sangamner, Shirdi, Kopargaon, Rahata and Shrirampur travel to Nashik for plastic and cosmetic surgery. Aakar Aesthetics is at 406/B Sai Square, near Suyash Hospital, Mumbai Naka, Nashik – about 3–4 hours by road from Ahilyanagar via Sangamner and Sinnar, and about 2 hours from Shirdi or Sangamner.
           </p>

            <p className="mt-4">
      Plastic surgeon Dr. Kiran Nerkar (MBBS, DNB Plastic Surgery, MNAMS) offers cosmetic, body contouring, breast and reconstructive surgery. Whether you are looking for a cosmetic surgeon or a plastic surgery hospital near Ahilyanagar, you can plan your consultation, surgery and follow-up with our team before you travel.
            </p>
          </div>
        </Section>

        {/* ================= QUICK FACTS ================= */}
        <Section bg="bg-[#F9F8F3]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Quick Facts"
            title="Patients from Ahilyanagar  at a Glance"
            className="mb-8"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {quickFacts.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group bg-white border border-[#456D30]/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#456D30]/30"
              >
                <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center group-hover:bg-[#456D30] transition-colors">
                  <Icon className="w-6 h-6 text-[#456D30] group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1F2925] mt-5">
                  {title}
                </h3>

                <p className="text-sm leading-7 text-gray-600 mt-3">{text}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* <Section bg="bg-white" width="max-w-5xl">
          <SectionHeading
            eyebrow="Treatment Options"
            title="Burn Surgery"
            intro="First Aid for Burns: What to Do Right Away"
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {nonSurgicalTreatments.map((treatment) => (
              <TreatmentCard
                key={treatment.number}
                {...treatment}
              />
            ))}
          </div>
        </Section> */}

           <Section>
  <SectionHeading
    eyebrow="Treatment Options"
    title="Plastic Surgery Treatments for Ahilyanagar  Patients"
    className="mb-8"
  />

  <p className="mb-6 text-center text-sm leading-7 text-gray-600">
  These are the treatments patients from Ahilyanagar most often ask about. Each link opens the full treatment page with recovery, risks and cost details.
  </p>

  <div className="overflow-hidden rounded-xl border border-[#456D30]/20 shadow-sm">
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left">

        <thead>
          <tr className="bg-[#1F2925] text-white">
            <th className="w-5/12 px-5 py-4 text-sm font-semibold">
              Treatment
            </th>

            <th className="w-7/12 px-5 py-4 text-sm font-semibold">
              What it treats
            </th>
          </tr>
        </thead>

        <tbody>
          {treatmentOptions.map((item, index) => (
            <tr
              key={`${item.concern}-${index}`}
              className={`border-t border-[#E7E5DC] ${
                index % 2 === 0 ? "bg-white" : "bg-[#F8F7F2]"
              }`}
            >
              <td className="px-5 py-3.5 text-sm leading-6 text-[#26312C]">
                <a
                  href={item.link}
                  className="font-medium text-[#456D30] underline decoration-[#456D30]/40 underline-offset-4 transition-colors duration-200 hover:text-[#D4AF37] hover:decoration-[#D4AF37]"
                >
                  {item.concern}
                </a>
              </td>

              <td className="px-5 py-3.5 text-sm leading-6 text-[#26312C]">
                {item.appearance}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  </div>
</Section>
           

        {/* ================= HOW IT WORKS ================= */}
        <Section bg="bg-[#1F2925]" width="max-w-6xl" className="text-white">
          <SectionHeading
            dark
            eyebrow="Plan Your Visit"
            title="How to Plan Your Visit from Ahilyanagar"            
            className="mb-12 max-w-2xl"
          />

          <ol className="max-w-3xl mx-auto">
            {procedureSteps.map((step, index) => (
              <li
                key={step.number}
                className="relative flex gap-5 pb-9 last:pb-0 md:gap-8"
              >
                {index !== procedureSteps.length - 1 && (
                  <div className="absolute left-5 top-10 bottom-0 w-px -translate-x-1/2 bg-white/15" />
                )}

                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#1F2925]">
                  <span className="text-xs font-bold text-[#D4AF37]">
                    {step.number}
                  </span>
                </div>

                <div className="min-w-0 flex-1 pb-2">
                  <h3 className="font-serif text-lg font-bold text-white sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* ================= RISKS ================= */}
        <Section>
          <SectionHeading eyebrow="Is It Right for You?" title="Choosing a Plastic Surgeon: Ahilyanagar  Patients" className="mb-7" />

          <div className="rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-5">
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {risks.map((risk) => (
                <CheckItem key={risk} text={risk} />
              ))}
            </div>
          </div>

        
        </Section>

        {/* ================= COST ================= */}
      <Section bg="bg-[#F8F7F2]" width="max-w-xl">
  <div className="space-y-4">
    <div className="rounded-xl border border-[#D4AF37]/50 bg-[#FFF9E9] p-5">
      <div className="flex items-start gap-3">
        <CircleDollarSign className="w-6 h-6 text-[#A47B18] shrink-0 mt-1" />

        <div>
          <h3 className="text-base font-bold text-[#725617]">
            Easy EMI: 0% Interest with Bajaj Finance
          </h3>

          <p className="text-sm leading-6 text-gray-700 mt-2">
            EMI of up to ₹1.5 lakh at 0% interest through Bajaj Finance
            is available for all surgeries at Aakar Aesthetics.
            Ask our team at your consultation.
          </p>
        </div>
      </div>
    </div>
  </div>
</Section>

        {/* ================= WHY AAKAR ================= */}
        <Section>
          <div className="grid md:grid-cols-[1.5fr_0.8fr] gap-8  items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#456D30]">
                Know Your Surgeon
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2925] mt-3 leading-tight">
           Your Surgeon: Dr. Kiran Nerkar
              </h2>

              <div className="w-12 h-0.5 bg-[#D4AF37] mt-5" />

              <p className="text-sm leading-7 text-gray-600 mt-5">
           MBBS (B. J. Government Medical College, Pune), DNB (Plastic Surgery), MNAMS. Plastic, aesthetic and reconstructive surgeon at Aakar Aesthetics, 406/B Sai Square, near Suyash Hospital, Mumbai Naka, Nashik.
              </p>

              <Link
                to="/about/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#456D30] mt-5 hover:gap-3 transition-all"
              >
                About Dr. Kiran Nerkar
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="max-w-xs mx-auto w-full">
              <div className="relative overflow-hidden rounded-xl border border-[#D4AF37]/50 shadow-md">
                <img
                  src={drkiran}
                  alt="Dr. Kiran Nerkar at Aakar Aesthetics, Nashik"
                  className="w-full h-[300px] sm:h-[340px] object-cover object-top"
                  loading="lazy"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F2925] via-[#1F2925]/70 to-transparent p-4 pt-12 text-white">
                  <h3 className="font-serif text-base font-bold">
                    Dr. Kiran Nerkar
                  </h3>
                  <p className="text-xs leading-4 text-white/80 mt-1">
                    MBBS, DNB (Plastic Surgery), MNAMS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ================= FAQ ================= */}
        <Section bg="bg-white" width="max-w-4xl" className="!pt-0">
          <SectionHeading
            eyebrow="Questions & Answers"
            title="Frequently Asked Questions"
            className="mb-8"
          />

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#26352D]">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-[#456D30] text-xl leading-none transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="text-sm leading-6 text-gray-600 mt-3">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Section>

        {/* ================= RELATED TREATMENTS ================= */}
        <section className="bg-[#F8F7F2] py-10 sm:py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#456D30]">
                Explore More
              </p>

              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F2925] mt-2">
                Related Treatments
              </h2>

              <div className="w-10 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
            </div>

            <div className="flex flex-wrap justify-center gap-2 mt-6 max-w-4xl mx-auto">
              {relatedTreatments.map((treatment) => (
                <Link
                  key={treatment.to}
                  to={treatment.to}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#456D30]/20 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#26352D] shadow-sm transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#456D30] hover:text-white hover:-translate-y-0.5"
                >
                  {treatment.title}
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section
          id="consultation"
          className="relative overflow-hidden bg-[#1F2925] py-14 sm:py-16 lg:py-20"
        >
          <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#456D30]/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 mb-5">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            </div>

            <p className="text-xs uppercase tracking-[0.3em] font-semibold text-[#D4AF37]">
              Aakar Aesthetics · Mumbai Naka, Nashik
            </p>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-4 leading-tight max-w-3xl mx-auto">
          Plan your visit from Ahilyanagar  with Dr. Kiran Nerkar
            </h2>

            <p className="text-sm leading-6 text-white/70 max-w-2xl mx-auto mt-5">
            0% interest EMI up to ₹1.5 lakh with Bajaj Finance is available for all surgeries.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7">
              <button
                type="button"
                onClick={onOpenAppointment}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#456D30] hover:bg-[#5B873D] text-white px-5 py-3 text-xs font-semibold shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                Book Your Consultation
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-[#D4AF37] hover:bg-white/5 text-white px-5 py-3 text-xs font-semibold transition-all duration-300"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                Call Aakar Aesthetics
              </a>

              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-[#D4AF37] hover:bg-white/5 text-white px-5 py-3 text-xs font-semibold transition-all duration-300"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                WhatsApp
              </a>
            </div>

            <p className="text-xs leading-5 text-white/50 mt-7">
            Last updated: November 2026. This page gives general information and is not a substitute for a medical consultation. Individual results vary.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default PlasticSurgeonAhilyanagar;