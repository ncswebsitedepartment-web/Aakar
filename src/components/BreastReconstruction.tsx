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
  Shield,
  Wallet,
  Clock,
  CircleDollarSign,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import HERO_IMAGE from "../assets/Breast Reconstruction Surgery.jpeg";
import drkiran from "../assets/DoctorImg.webp";
import mastectomy from "../assets/breast-reconstruction-after-mastectomy-timeline.webp";
import implant from "../assets/implant-vs-flap-breast-reconstruction.webp";
import SEO from "./SEO";

/* =============================================================
   CONSTANTS
============================================================= */

const PHONE_HREF = "tel:+919890844400";
const WHATSAPP_HREF = "https://wa.me/919890844400";
const PAGE_URL = "https://aakaraesthetics.com/breast-reconstruction-in-nashik/";

// Hero image imported from the project assets.

type Props = {
  onOpenAppointment: () => void;
};

/* =============================================================
   CONTENT
============================================================= */

const heroStats: { icon: LucideIcon; title: string; subtitle: string }[] = [
      { icon: Shield, title: "After", subtitle: "Mastectomy" },
      { icon: Activity, title: "Implant", subtitle: "or Flap" },
      { icon: Wallet, title: "0% EMI", subtitle: "Up to ₹1.5 lakh" },
];

const quickFacts: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Clock,
    title: "When",
    text: "At the same time as mastectomy (immediate) or later (delayed)",
  },
  {
    icon: Activity,
    title: "Options",
    text: "Implants, your own tissue (flap), or both",
  },
  {
    icon: Heart,
    title: "Stages",
    text: "Most reconstructions need 2 or more operations",
  },
  {
    icon: UserRound,
    title: "Hospital stay",
    text: "About 1 night for implants with mastectomy; about 2–5 days for flap surgery",
  },
  {
    icon: ShieldCheck,
    title: "Recovery",
    text: "About 4–6 weeks for implants; about 3–6 months to full activity after flap surgery",
  },

];

const treatmentOptions = [
  {
    concern: "Main benefit",
    appearance:"You wake up with a breast shape; fewer operations; your own breast skin can often be kept",
    treatment:"More time to decide; cancer treatment finished first",
  },
  {
    concern: "Things to consider",
    appearance:"Less time to decide; longer recovery than mastectomy alone; radiotherapy may change the result",
    treatment:"A period without a breast (a prosthesis can be worn); scar may be larger",
  },
  {
    concern: "Usually good for",
    appearance:"Women unlikely to need radiotherapy, or planned with a temporary expander",
    treatment:"Women who need radiotherapy or want to finish treatment first",
  },
];

const treatmentptions = [
  "Two-stage with a tissue expander – a temporary expander is filled over weeks to stretch the skin, then replaced with a permanent silicone implant in a shorter second operation",
  "Direct-to-implant – the permanent implant is placed at the time of mastectomy when enough healthy skin remains",
  "Implants may need replacement or adjustment in future, and radiotherapy raises the risk of implant problems",
];

const procedureSteps = [
  {
    number: "01",
    title: "First days",
    text: "Drains may stay for a few days. Pain is controlled with medicines. Short walks help prevent blood clots.",
  },
  {
    number: "02",
    title: "Week 1–2",
    text: "Stitches and drains removed. Wear the support bra as advised.",
  },
  {
    number: "03",
    title: "Week 4–6",
    text: "Most daily activities resume after implant reconstruction.",
  },
  {
    number: "04",
    title: "Month 3–6",
    text: "Full activity after flap surgery; swelling settles.",
  },
  {
    number: "05",
    title: "Month 3–12",
    text: "Second-stage surgery, fat grafting or nipple reconstruction if planned.",
  },
];

const risks = [
  "Infection, bleeding or fluid collection (seroma)",
  "Implant problems such as hardening (capsular contracture), rippling or rupture, sometimes needing another operation",
  "Partial or complete flap loss if its blood supply fails",
  "Weakness or bulge of the tummy wall after abdominal flaps",
  "Differences between the two breasts and reduced breast feeling",
  "Risks linked to anaesthesia",
];
const candidate = [
  "Women having, or who have had, a mastectomy or lumpectomy and want a breast shape",
  "Women with breasts that did not develop normally or are very uneven",
  "Good general health, with diabetes and blood pressure under control",
  "Non-smokers – smoking slows healing and raises infection and flap problems",
];
const costFactors = [
  "Implant or flap reconstruction, and the type of implant",
  "One breast or both, and immediate or delayed timing ",
  "Hospital stay and number of stages",
  "Surgery on the other breast for symmetry",
];

const tissue = [
    "Latissimus dorsi (LD) flap – skin and muscle from the back, often with an implant",
    "Abdominal flaps (TRAM or DIEP) – skin and fat from the lower tummy, like a tummy tuck; DIEP flaps use microsurgery and spare most of the tummy muscle",
    "Other flaps from the thigh or buttock in selected patients",
    "Flaps feel softer and more natural and change with your weight, but the operation and recovery are longer and there is a second scar",
];
const faqs = [
  {
    question: "Can reconstruction be done at the same time as mastectomy?",
    answer:
      "Often yes – this is immediate reconstruction. It depends on your cancer plan, especially whether you need radiotherapy.",
  },
  {
    question: "Does breast reconstruction affect cancer treatment or follow-up?",
    answer:
      "It is planned with your cancer team so that treatment and check-ups are not delayed.",
  },
  {
    question: "Which is better – implant or flap?",
    answer:
      "Neither is best for everyone. Implants mean a shorter operation and recovery. Flaps use your own tissue and feel more natural, but the operation is longer.",
  },
  {
    question: "How many operations will I need?",
    answer:
      "Most women need two or more stages, such as expander exchange, fat grafting, nipple reconstruction or symmetry surgery.",
  },
  {
    question: "What is the breast reconstruction cost in Nashik?",
    answer:
      "It depends on the method and stages. You get an exact cost after consultation, and insurance may cover it. 0% EMI up to ₹1.5 lakh through Bajaj Finance is available for all surgeries (subject to approval).",
  },
  {
    question: "Can I have reconstruction years after my mastectomy?",
    answer:
      "Yes. Delayed reconstruction can be done months or many years later.",
  },
];

const relatedTreatments = [
  { title: "Breast augmentation in Nashik", to: "/breast-augmentation-surgery/" },
  { title: "Brow lift surgery in Nashik", to: "/brow-lift-surgery/" },
  { title: "Breast reduction in Nashik", to: "/breast-reduction-surgery-2/" },
  { title: "Scar revision in Nashik", to: "/scar-revision-in-nashik/" },
];

const nonSurgicalTreatments = [
  {
    number: "01",
    title: "Cool the burn",
    description:
      "Hold it under cool running tap water for 20 minutes",
  },
  {
    number: "02",
    title: "Remove",
    description:
      "Take off rings, watches and clothing near the burn, unless stuck to the skin",
  },
  {
    number: "03",
    title: "Cover",
    description:
      "Use cling film or a clean, non-fluffy cloth",
  },
  {
    number: "04",
    title: "Do not apply",
    description:
      "Ice, butter, toothpaste, oil or home remedies",
  },
  {
    number: "05",
    title: "Go to hospital",
    description:
      "For large burns, burns on the face, hands, feet, genitals or joints, electrical or chemical burns, and burns in children or older people",
  },
];


const TreatmentCard: React.FC<{
  number: string;
  title: string;
  description: string;
}> = ({ number, title, description }) => (
  <div className="flex items-start gap-4 rounded-2xl border border-[#E4E6DC] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#456D30]/40 hover:shadow-lg sm:p-6">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#456D30] text-xs font-bold text-white">
      {number}
    </div>

    <div className="min-w-0">
      <h3 className="font-serif text-base font-bold leading-snug text-[#17251C] sm:text-lg">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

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

const BreastReconstruction: React.FC<Props> = ({ onOpenAppointment }) => {
  return (
    <>
      <SEO page="breastreconstruction" />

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
              Breast Reconstruction
              </span>
            </nav>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
              {/* Hero content */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Breast Surgery
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
                Breast Reconstruction Surgery
                  <span className="block text-[#8DBF5F] mt-2">in Nashik</span>
                </h1>

                <p className="mt-5 text-xl font-serif italic text-[#D4AF37]">
                Rebuilding shape and confidence after cancer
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
      Breast Reconstruction Care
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
            eyebrow="Understanding Breast Reconstructiony"
            title="What Is Breast Reconstruction?"
            className=""
          />

          <div className="text-center text-sm leading-7 text-gray-600 mt-6">
            <p>
            Breast reconstruction in Nashik rebuilds the shape of the breast after a mastectomy (removal of the breast) for breast cancer, or after a lumpectomy that leaves a dent. Breast reconstruction surgery can also correct a breast that did not develop normally.
            </p>

            <p className="mt-4">
            Breast cancer is the most common cancer in Indian women. Yet fewer than 1 in 100 women who have a mastectomy in India have breast reconstruction – even though most say they would choose it if it were offered. Reconstruction is a personal choice. Dr. Kiran Nerkar explains every option so you can decide, together with your cancer team, what is right for you.
            </p>
          </div>
        </Section>

        {/* ================= QUICK FACTS ================= */}
        <Section bg="bg-[#F9F8F3]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Quick Facts"
            title="Breast Reconstruction at a Glance"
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
                    eyebrow="Breast Reconstruction"
                    title="Breast Reconstruction After Mastectomy: Immediate or Delayed?"
                    className="mb-8"
                  />
        
                  <p className="mb-6 text-center text-sm leading-7 text-gray-600">
                  Cancer treatment always comes first. Reconstruction is planned so that chemotherapy or radiotherapy is not delayed.
                  </p>
        
                  <div className="overflow-hidden rounded-xl border border-[#456D30]/20 shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[720px] border-collapse text-left">
                        <thead>
                          <tr className="bg-[#1F2925] text-white">
                            <th scope="col" className="w-1/3 px-5 py-4 text-sm font-semibold">
                            
                            </th>
                            <th scope="col" className="w-1/3 px-5 py-4 text-sm font-semibold">
                            Immediate (same operation as mastectomy)
                            </th>
                            <th scope="col" className="w-1/3 px-5 py-4 text-sm font-semibold">
                            Delayed (months or years later)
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
                                {item.concern}
                              </td>
                              <td className="px-5 py-3.5 text-sm leading-6 text-[#26312C]">
                                {item.appearance}
                              </td>
                              <td className="px-5 py-3.5 text-sm leading-6 text-[#26312C]">
                                {item.treatment}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="mt-8 overflow-hidden rounded-2xl border border-[#456D30]/15 bg-white">
            <img
              src={mastectomy}
              alt="Illustration explaining the timing of breast reconstruction after mastectomy"
              className="block w-full h-auto object-contain"
              loading="lazy"
            />
          </div>
                </Section>
                <Section>
          <SectionHeading eyebrow="Treatment Options" title="Types of Breast Reconstruction Surgery
 " className="mb-7" />

          <div className="rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-5">
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {treatmentptions.map((risk) => (
                <CheckItem key={risk} text={risk} />
              ))}
            </div>
          </div>

        
        </Section>
        <Section>
          <SectionHeading eyebrow="Breast Reconstruction" title="Flap Breast Reconstruction (Using Your Own Tissue)" className="mb-7" />

          <div className="rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-5">
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {tissue.map((risk) => (
                <CheckItem key={risk} text={risk} />
              ))}
            </div>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#456D30]/15 bg-white">
            <img
              src={implant}
              alt="Comparison of implant-based and flap-based breast reconstruction"
              className="block w-full h-auto object-contain"
              loading="lazy"
            />
          </div>
       
        </Section>
        {/* ================= BURN RECONSTRUCTION ================= */}
        <Section bg="bg-[#F8F7F2]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Breast Reconstruction"
            title="Finishing Touches"
            className="mb-10"
          />

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">
Fat grafting</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              Your own fat smooths dents and improves shape
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">
              Nipple reconstruction and areola tattooing Anaesthesia</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              A few months after the shape settles
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">
              Surgery on the other breast</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              A breast lift, breast reduction or breast augmentation to improve symmetry
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">
                Partial reconstruction after lumpectomy</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              Small local flaps fill the dent
              </p>
            </div>
          </div>
        </Section>
        
        <Section>
          <SectionHeading eyebrow="Is It Right for You?" title="Who Is a Good Candidate?
 " className="mb-7" />

          <div className="rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-5">
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {candidate.map((risk) => (
                <CheckItem key={risk} text={risk} />
              ))}
            </div>
          </div>

        
        </Section>
        {/* ================= HOW IT WORKS ================= */}
        <Section bg="bg-[#1F2925]" width="max-w-6xl" className="text-white">
          <SectionHeading
            dark
            eyebrow="Your Recovery"
            title="Recovery After Breast Reconstruction"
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
          <SectionHeading eyebrow="Safety First" title="Risks of Breast Reconstruction " className="mb-7" />

          <div className="rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-5">
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {risks.map((risk) => (
                <CheckItem key={risk} text={risk} />
              ))}
            </div>
          </div>

        
        </Section>

        {/* ================= COST ================= */}
        <Section bg="bg-[#F8F7F2]" width="max-w-4xl">
          <SectionHeading
            eyebrow="Cost Guide"
            title="Breast Reconstruction Cost in Nashik"
            className="mb-8"
          />

          <div className="grid md:grid-cols-2 gap-5 items-start">
            {/* Cost factors */}
            <div className="bg-white rounded-xl border border-[#456D30]/15 p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-[#456D30]/10 flex items-center justify-center">
                  <CircleDollarSign className="w-5 h-5 text-[#456D30]" />
                </div>

                <div>
                  <h3 className="font-serif text-base font-bold text-[#26352D]">
                  What affects the cost
                  </h3>
        
                </div>
              </div>

              <p className="text-sm leading-6 text-gray-600">
              The breast reconstruction cost in Nashik depends on the method and number of stages. You get the exact cost after consultation. It usually depends on:         </p>

              <div className="space-y-3 mt-4">
                {costFactors.map((factor) => (
                  <CheckItem key={factor} text={factor} />
                ))}
              </div>
            </div>

            {/* EMI and insurance */}
            <div className="space-y-4">
              <div className="rounded-xl border border-[#D4AF37]/50 bg-[#FFF9E9] p-4">
                <div className="flex items-start gap-3">
                  <CircleDollarSign className="w-5 h-5 text-[#A47B18] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-[#725617]">
                      Easy EMI: 0% Interest with Bajaj Finance
                    </h3>
                    <p className="text-xs leading-5 text-gray-600 mt-2">
                    EMI of up to ₹1.5 lakh at 0% interest through Bajaj Finance is available for all surgeries at Aakar Aesthetics. Ask our team at your consultation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#456D30]/15 bg-white p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-[#26352D]">
                      Insurance
                    </h3>
                    <p className="text-xs leading-5 text-gray-600 mt-2">
                    many health insurance policies in India may cover breast reconstruction after breast cancer surgery when it is medically necessary. Ask your insurer before surgery.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenAppointment}
                className="inline-flex items-center justify-center gap-2 bg-[#456D30] hover:bg-[#365725] text-white px-5 py-3 rounded-full text-xs font-semibold transition-all"
              >
                Get a Personal Cost Estimate
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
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
              Why Choose Aakar Aesthetics for Breast Reconstruction?
              </h2>

              <div className="w-12 h-0.5 bg-[#D4AF37] mt-5" />

              <p className="text-sm leading-7 text-gray-600 mt-5">
              For the best breast reconstruction in Nashik, choose a plastic surgeon who offers both implant and own-tissue options and plans with your cancer team. Dr. Kiran Nerkar – MBBS, DNB (Plastic Surgery), MNAMS – is trained in aesthetic and reconstructive breast surgery. Read about Dr. Kiran Nerkar.              </p>

              <p className="text-sm leading-7 text-gray-600 mt-3">
              Women looking for breast reconstruction near me visit our Mumbai Naka clinic from across Nashik, Malegaon and Sinnar, and from Ahilyanagar and Dhule.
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
            Talk privately with Dr. Nerkar about breast reconstruction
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

export default BreastReconstruction;