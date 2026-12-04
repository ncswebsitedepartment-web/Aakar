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

  { icon: Sparkles, title: "Liposuction", subtitle: "or Excision" },
      { icon: Clock, title: "Day-care", subtitle: "Most Cases" },
      { icon: Wallet, title: "0% EMI", subtitle: "Up to ₹1.5 lakh" },

];

const quickFacts: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Activity,
    title: "How common",
    text: "Studies suggest up to about 6 in 100 people have some accessory breast tissue",
  },
  {
    icon: Activity,
    title: "Treatment",
    text: "Liposuction, excision through the armpit crease, or both",
  },
  {
    icon: Heart,
    title: "Anaesthesia",
    text: "Local with sedation, or general anaesthesia",
  },
  {
    icon: UserRound,
    title: "Hospital stay",
    text: "Usually a day-care procedure",
  },
  {
    icon: ShieldCheck,
    title: "Back to desk work",
    text: "Usually in about 5–7 days",
  },
];

const treatmentOptions = [
  {
    concern: "Feels like",
    appearance:"Soft, even fat",
    treatment:"Firmer, sometimes lumpy tissue under the fat",
  },
  {
    concern: "Changes with periods or pregnancy",
    appearance:"No",
    treatment:"Often swells and becomes tender",
  },
  {
    concern: "Usual treatment",
    appearance:"Liposuction alone",
    treatment:"Liposuction plus removal of the gland tissue (excision)",
  },
];

const candidate = [
  "You have a swelling in one or both armpits that bothers you",
  "It becomes sore or bigger before periods, in pregnancy or when breastfeeding",
  "It rubs against your arm or shows with sleeveless or fitted clothes",
  "You are healthy, at a stable weight and not pregnant or breastfeeding",
  "You do not smoke, or you can stop before and after surgery",
];

const procedureSteps = [
  {
    number: "01",
    title: "Day 1–3",
    text: "Mild pain, swelling and bruising. Keep the arm gently moving for daily tasks, but avoid lifting it high or carrying weight.",
  },
  {
    number: "02",
    title: "Day 5–7",
    text: "Most people return to desk work. Stitches, if not dissolving, are removed in about 1–2 weeks.",
  },
  {
    number: "03",
    title: "Week 2-3",
    text: "Normal arm movement returns. Avoid heavy lifting and upper-body exercise.",
  },
  {
    number: "04",
    title: "Week 4-6",
    text: "Wear the compression garment as advised. Most people return to exercise.",
  },
  {
    number: "05",
    title: "Month 3–6",
    text: "Swelling settles and the final shape is seen. The armpit scar fades into the crease.",
  },
];

const risks = [
  "Bruising, swelling or a fluid collection (seroma) that may need draining",
  "Numbness or tingling in the armpit or upper arm, usually temporary",
  "Uneven contour or some tissue left behind",
  "A thick or tight scar in the armpit",
  "Infection or bleeding, and risks linked to anaesthesia",
];
;
const costFactors = [
  "One side or both sides",
  "Liposuction only, excision only, or both ",
  "Type of anaesthesia and hospital charges",
  "Compression garment, medicines and follow-up visits",
];

const faqs = [
  {
    question: "Is axillary breast tissue dangerous?",
    answer:
      "It is usually harmless. Like normal breast tissue, it can very rarely develop lumps or other problems, so any new, hard or growing lump should be checked by a doctor.",
  },
  {
    question: "Will axillary breast tissue go away with exercise or weight loss?",
    answer:
      "Weight loss can reduce the fat part, but the breast tissue itself usually stays. Surgery is the only way to remove it.",
  },
  {
    question: "Is axillary breast removal permanent?",
    answer:
      "Removed tissue does not grow back. Weight gain can still add fat to the area, so a stable weight helps keep the result.",
  },
  {
    question: "Can I breastfeed after axillary breast removal?",
    answer:
      "Yes. Removing tissue from the armpit does not affect the main breasts. It is best to have surgery when you are not pregnant or breastfeeding.",
  },
  {
    question: "Will there be a scar?",
    answer:
      "Liposuction leaves tiny marks. If tissue is cut out, the scar is placed in the natural armpit crease, where it is usually hard to see once healed.",
  },
  {
    question: "What is the axillary breast removal cost in Nashik?",
    answer:
      "It depends on one or both sides, the technique and the hospital charges. You get an exact estimate after your consultation. 0% EMI up to ₹1.5 lakh with Bajaj Finance is available.",
  },
];

const relatedTreatments = [
  { title: "Liposuction in Nashik", to: "/liposuction-surgery-in-nashik/" },
  { title: "Breast reduction in Nashik", to: "/breast-reduction-surgery-2/" },
  { title: "Arm lift surgery in Nashik", to: "/arm-lift-surgery/" },
  { title: "Gynecomastia surgery in Nashik", to: "/gynecomastia-surgery-in-nashik/" },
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

const AxillaryBreastRemoval: React.FC<Props> = ({ onOpenAppointment }) => {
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
              Axillary Breast Removal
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
                Axillary Breast Removal
                  <span className="block text-[#8DBF5F] mt-2">in Nashik</span>
                </h1>

                <p className="mt-5 text-xl font-serif italic text-[#D4AF37]">
                A fresher, more rested look around the eyes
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
      Personalised Armpit Contouring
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
            eyebrow="Understanding Axillary Breast Removal"
            title="What Is Axillary Breast Tissue?"
            className=""
          />

          <div className="text-center text-sm leading-7 text-gray-600 mt-6">
            <p>
            Some women have a soft swelling in one or both armpits. It may be axillary (accessory) breast tissue – extra breast tissue that formed in the armpit before birth – or it may be a pocket of fat. It is usually harmless, but it can be uncomfortable, rub against the arm and show in sleeveless or fitted clothes.
            </p>

            <p className="mt-4">
            Axillary breast tissue often becomes bigger and sore before periods, during pregnancy and while breastfeeding. Axillary breast removal in Nashik at Aakar Aesthetics removes this extra tissue and fat with liposuction, a small cut in the armpit crease, or both.
            </p>
          </div>
        </Section>

        {/* ================= QUICK FACTS ================= */}
        <Section bg="bg-[#F9F8F3]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Quick Facts"
            title="Axillary Breast Removal at a Glance"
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
                    eyebrow="Axillary Breast Removal"
                    title="Armpit Fat or Axillary Breast? Getting the Diagnosis Right"
                    className="mb-8"
                  />
        
                  <p className="mb-6 text-center text-sm leading-7 text-gray-600">
                  Dr. Nerkar examines the armpit at your consultation. An ultrasound may be advised to confirm what the swelling is. Any new, hard or growing lump in the armpit should always be checked by a doctor, as armpit lumps can have other causes.
                  </p>
        
                  <div className="overflow-hidden rounded-xl border border-[#456D30]/20 shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[720px] border-collapse text-left">
                        <thead>
                          <tr className="bg-[#1F2925] text-white">
                            <th scope="col" className="w-1/3 px-5 py-4 text-sm font-semibold">
                           
                            </th>
                            <th scope="col" className="w-1/3 px-5 py-4 text-sm font-semibold">
                            Armpit fat	
                            </th>
                            <th scope="col" className="w-1/3 px-5 py-4 text-sm font-semibold">
                            Axillary breast tissue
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
                <Section>
          <SectionHeading eyebrow="Is It Right for You?" title="Who Is a Good Candidate? " className="mb-7" />

          <div className="rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-5">
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {candidate.map((risk) => (
                <CheckItem key={risk} text={risk} />
              ))}
            </div>
          </div>

        
        </Section>
        {/* ================= BURN RECONSTRUCTION ================= */}
        <Section bg="bg-[#F8F7F2]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Axillary Breast Removal"
            title="How Axillary Breast Removal Is Done"
            className="mb-10"
          />

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">Liposuction</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              Through tiny cuts, fat is removed with a thin tube; best when the swelling is mostly fat. See liposuction in Nashik
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">
              Excision</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              The firm breast tissue is cut out through an incision hidden in the natural armpit crease
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">Combined approach</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              Liposuction to smooth the area plus excision of the gland; the most common plan for true axillary breast
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7DF] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#26352D]">Skin tightening</h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
              If there is loose skin, a little skin may be removed; for loose upper-arm skin, see arm lift surgery
              </p>
            </div>
          </div>
        </Section>
        

        {/* ================= HOW IT WORKS ================= */}
        <Section bg="bg-[#1F2925]" width="max-w-6xl" className="text-white">
          <SectionHeading
            dark
            eyebrow="Your Recovery"
            title="Recovery After Axillary Breast Removal"            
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
          <SectionHeading eyebrow="Safety First" title="Risks of Axillary Breast Removal" className="mb-7" />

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
            title="Axillary Breast Removal Cost in Nashik"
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
              The axillary breast removal cost in Nashik depends on what is needed. You get a written estimate after your consultation. It usually depends on:             </p>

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
                    this is usually treated as cosmetic and not covered. Check with your insurer if the tissue causes pain or other medical problems.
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
              Why Choose Aakar Aesthetics for Axillary Breast Removal?
              </h2>

              <div className="w-12 h-0.5 bg-[#D4AF37] mt-5" />

              <p className="text-sm leading-7 text-gray-600 mt-5">
              Looking for the best axillary breast removal in Nashik? Dr. Kiran Nerkar – MBBS (B. J. Government Medical College, Pune), DNB (Plastic Surgery), MNAMS – checks whether the swelling is fat or breast tissue and chooses liposuction, excision or both, with the scar hidden in the armpit crease. Read about Dr. Kiran Nerkar.
              </p>

              <p className="text-sm leading-7 text-gray-600 mt-3">
              Patients searching for axillary breast removal near me come to our Mumbai Naka clinic, near Suyash Hospital, from Nashik Road, CIDCO, Indira Nagar, Gangapur Road, Sinnar and Igatpuri, and from Ahilyanagar and Dhule.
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
            Book an armpit consultation with Dr. Kiran Nerkar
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

export default AxillaryBreastRemoval;