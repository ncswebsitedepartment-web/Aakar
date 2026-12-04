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
  Wallet,
  CircleDollarSign,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import HERO_IMAGE from "../assets/burn-surgery.jpeg";
import drkiran from "../assets/DoctorImg.webp";
import SEO from "./SEO";

/* =============================================================
   CONSTANTS
============================================================= */

const PHONE_HREF = "tel:+919890844400";
const WHATSAPP_HREF = "https://wa.me/919890844400";
const PAGE_URL = "https://aakaraesthetics.com/burn-surgery-in-nashik/";

// Hero image imported from the project assets.

type Props = {
  onOpenAppointment: () => void;
};

/* =============================================================
   CONTENT
============================================================= */

const heroStats: { icon: LucideIcon; title: string; subtitle: string }[] = [
    { icon: ShieldCheck, title: "Skin", subtitle: "Grafting" },
  { icon: Activity, title: "Contracture", subtitle: "Release" },
  { icon: Wallet, title: "0% EMI", subtitle: "Up to ₹1.5 lakh" },

];

const quickFacts: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Activity,
    title: "Treats",
    text: "Deep burns, burn scars, burn contractures over joints, neck, hands and face",
  },
  {
    icon: Activity,
    title: "Main methods",
    text: "Skin grafts, Z-plasty, local flaps, scar release",
  },
  {
    icon: Heart,
    title: "Anaesthesia",
    text: "Local or general, depending on the size of the area",
  },
  {
    icon: UserRound,
    title: "After surgery",
    text: "Splints, pressure garments and physiotherapy are often needed",
  },
  {
    icon: ShieldCheck,
    title: "Scar settling",
    text: "Burn scars keep changing for 12–24 months",
  },
];

const treatmentOptions = [
  {
    concern: "Deep burn wound	",
    appearance:"The burn has gone through the full skin and may heal slowly or not at all",
    treatment:"Removal of dead skin and skin grafting",
  },
  {
    concern: "Burn contracture",
    appearance:"A tight scar pulls the skin and limits movement of the neck, elbow, armpit, hand or fingers",
    treatment:"Contracture release with Z-plasty, skin grafts or flaps",
  },
  {
    concern: "Thick (hypertrophic) burn scar",
    appearance:"A raised, red, itchy scar",
    treatment:"Pressure garments, silicone, steroid injections; surgery if needed – see scar revision in Nashik",
  },
  {
    concern: "Hand and finger burns",
    appearance:"Stiff fingers, web-space scars or restricted hand movement",
    treatment:"Release, grafts and hand therapy – see hand surgery in Nashik",
  },
  {
    concern: "Face and neck burn scars",
    appearance:"Scars that pull the eyelids, lips or chin",
    treatment:"Staged release, grafts, local flaps or tissue expansion",
  },
];

const timingPoints = [
  "Deep burns that are unlikely to heal well with dressings alone",
  "Burn wounds that need removal of damaged tissue and skin grafting",
  "Burn scars that restrict movement of a joint, neck, hand or fingers",
  "Scars that pull or affect the function of the eyelids, lips or other areas",
  "A treatment plan has been assessed by a plastic and reconstructive surgeon",
];

const procedureSteps = [
  {
    number: "01",
    title: "Day 1–7",
    text: "The graft is kept still under a dressing and sometimes a splint so it can stick and take a blood supply. Keep the area raised.",
  },
  {
    number: "02",
    title: "Week 1–2",
    text: "The first dressing check. Stitches or staples are removed when healed.",
  },
  {
    number: "03",
    title: "Week 2–6",
    text: "Physiotherapy and stretching start to keep the joint moving. Moisturise the healed skin.",
  },
  {
    number: "04",
    title: "Month 1–12+",
    text: "Pressure garments are often worn for most of the day and night for a year or more, with silicone and scar massage.",
  },
  {
    number: "05",
    title: "Month 12–24",
    text: "Burn scars slowly soften and fade. Further surgery may be planned if tightness returns.",
  },
];

const risks = [
  "Part of the skin graft may not take and may need more dressings or a second graft",
  "Infection or bleeding",
  "Colour difference between the graft and the nearby skin",
  "New thick scars or contracture coming back, especially without splints and pressure garments",
  "Itching, dryness and changed feeling in the grafted skin",
  "Risks linked to anaesthesia",
];

const costFactors = [
  "Size of the area and number of operations needed",
  "Skin graft, flap or tissue expander",
  "Local or general anaesthesia, and the hospital stay",
  "Dressings, splints, pressure garments and physiotherapy",
];

const faqs = [
  {
    question: "Can old burn scars be treated?",
    answer:
      "Yes. Burn scars can be made softer, flatter and less tight, even years later. Tight scars over joints can be released to improve movement. The scar cannot be removed completely.",
  },
  {
    question: "When should a burn contracture be operated?",
    answer:
      "Usually once the scar has matured, often 12 months or more after the burn. A contracture that stops a joint, eyelid or mouth from working, or one in a growing child, may be treated earlier.",
  },
  {
    question: "Is a skin graft painful?",
    answer:
      "The surgery is done under anaesthesia. Afterwards, the donor area (often the thigh) is usually more sore than the graft for the first week or two. Painkillers are given.",
  },
  {
    question: "Why do I need pressure garments?",
    answer:
      "Pressure garments help keep burn scars flatter and softer while they mature. They usually need to be worn for most of the day and night for a year or longer.",
  },
  {
    question: "Does insurance cover burn surgery?",
    answer:
      "Burn treatment and reconstruction are often covered, unlike cosmetic surgery. Check with your insurer before surgery.",
  },
  {
    question: "Will my results last?",
    answer:
      "Results and scar appearance can change over time. Follow-up care, scar management and physiotherapy may be important for maintaining function and supporting healing.",
  },
  {
    question: "What is the burn surgery cost in Nashik?",
    answer:
      "It depends on the size of the area, the type of surgery and the number of operations. You get an estimate after your consultation. 0% EMI up to ₹1.5 lakh with Bajaj Finance is available.",
  },
];

const relatedTreatments = [
  { title: "Scar Revision in Nashik", to: "/scar-revision-in-nashik/" },
  { title: "Hand Surgery in Nashik", to: "/hand-surgery-in-nashik/" },
  { title: "Plastic Surgery in Nashik", to: "/plastic-surgery-in-nashik/" },
  { title: "Keloid and Hypertrophic Scar Guide", to: "/keloid-vs-hypertrophic-scar/" },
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

const BurnSurgery: React.FC<Props> = ({ onOpenAppointment }) => {
  return (
    <>
      <SEO page="burnsurgery" />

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
              Burn Surgery
              </span>
            </nav>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
              {/* Hero content */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Reconstructive Surgery
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
                Burn Surgery
                  <span className="block text-[#8DBF5F] mt-2">in Nashik</span>
                </h1>

                <p className="mt-5 text-xl font-serif italic text-[#D4AF37]">
                Healing burns and freeing tight burn scars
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
      Burn & Burn Scar Reconstruction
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
            eyebrow="Understanding Burn Surgery"
            title="What Is Burn Surgery?"
            className=""
          />

          <div className="text-center text-sm leading-7 text-gray-600 mt-6">
            <p>
            Burns from hot liquids, fire, electricity or chemicals are common at home and at work. Small, shallow burns often heal with dressings. Deep burns may not heal well on their own and can leave thick scars that pull the skin tight and stop a joint from moving.
            </p>

            <p className="mt-4">
            Burn surgery is done by plastic surgeons at two stages: soon after a deep burn, to help it heal with skin grafts, and months or years later, to treat tight, painful or unsightly burn scars. Burn surgery in Nashik at Aakar Aesthetics is planned by plastic and reconstructive surgeon Dr. Kiran Nerkar.
            </p>
          </div>
        </Section>

        {/* ================= QUICK FACTS ================= */}
        <Section bg="bg-[#F9F8F3]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Quick Facts"
            title="Burn Surgery at a Glance"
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

        <Section bg="bg-white" width="max-w-5xl">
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
        </Section>

             <Section>
                  <SectionHeading
                    eyebrow="Treatment Options"
                    title="Types of Scars We Treat"
                    className="mb-8"
                  />
        
                  <p className="mb-6 text-center text-sm leading-7 text-gray-600">
                    People commonly seek treatment for C-section scars, scars after
                    accidents or surgery, burn scars, keloids after piercing or acne,
                    and facial scars after cuts or other injuries.
                  </p>
        
                  <div className="overflow-hidden rounded-xl border border-[#456D30]/20 shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[720px] border-collapse text-left">
                        <thead>
                          <tr className="bg-[#1F2925] text-white">
                            <th scope="col" className="w-1/3 px-5 py-4 text-sm font-semibold">
                            Type of scar
                            </th>
                            <th scope="col" className="w-1/3 px-5 py-4 text-sm font-semibold">
                            What it looks like
                            </th>
                            <th scope="col" className="w-1/3 px-5 py-4 text-sm font-semibold">
                              Usual treatment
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
             
                </Section>
        {/* ================= BURN RECONSTRUCTION ================= */}
        <Section bg="bg-[#F8F7F2]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Burn Reconstruction"
            title="Restoring Skin and Movement After Burns"
            intro="Burn reconstruction is planned around wound healing, scar tightness, affected body areas and the function that needs to be restored."
            className="mb-10"
          />

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">Split-thickness skin graft</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              A thin layer of healthy skin, often from the thigh, is placed on the burn; the donor area heals like a graze
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">
                 Full-thickness skin graft</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              A deeper piece of skin, used on the face, hands and joints because it shrinks less
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">Local flaps</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              Z-shaped cuts lengthen a tight scar band and turn it in a better direction
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">Local flaps</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              Nearby healthy skin with its own blood supply is moved into the released area
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">Tissue expansion</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              A balloon under nearby skin slowly grows extra skin over weeks, for large scars
              </p>
            </div>
          </div>
        </Section>
        

        {/* ================= HOW IT WORKS ================= */}
        <Section bg="bg-[#1F2925]" width="max-w-6xl" className="text-white">
          <SectionHeading
            dark
            eyebrow="Your Recovery"
            title="Recovery After Burn Surgery"
            intro="Recovery depends on the size of the burn and the type of surgery. A typical plan after a skin graft or contracture release:            "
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
          <SectionHeading eyebrow="Safety First" title="Risks of a Burn Surgery " className="mb-7" />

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
            title="Burn Surgery Cost in Nashik"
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
                  {/* <p className="text-xs text-gray-500 mt-0.5">
                    Personalised treatment estimate
                  </p> */}
                </div>
              </div>

              <p className="text-sm leading-6 text-gray-600">
              The burn surgery cost in Nashik depends on the size and place of the burn or scar and on the treatment needed. You get an estimate after your consultation. It usually depends on:
              </p>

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
                    burn treatment and reconstructive surgery after burns are often covered by health insurance, unlike cosmetic surgery. Check your policy and ask our team for help with the paperwork.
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
              Why Choose Aakar Aesthetics for Burn Surgery?
              </h2>

              <div className="w-12 h-0.5 bg-[#D4AF37] mt-5" />

              <p className="text-sm leading-7 text-gray-600 mt-5">
              Looking for the best burn surgery in Nashik? Burn reconstruction needs a plastic surgeon who can plan grafts, flaps and scar release in the right order. Dr. Kiran Nerkar – MBBS (B. J. Government Medical College, Pune), DNB (Plastic Surgery), MNAMS – treats burn scars and contractures and works with physiotherapy and pressure garment support. Read about Dr. Kiran Nerkar.
              </p>

              <p className="text-sm leading-7 text-gray-600 mt-3">
              Patients searching for burn surgery near me come to our Mumbai Naka clinic, near Suyash Hospital, from across Nashik, Sinnar, Igatpuri and Malegaon, and from Ahilyanagar and Dhule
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
            Talk to Dr. Kiran Nerkar about a burn or burn scar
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
              Treatment suitability and outcomes vary from patient to patient.
              Consultation is required for an individual treatment plan.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default BurnSurgery;