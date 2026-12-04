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
  Wallet,
  UserRound,
  CircleDollarSign,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

import HERO_IMAGE from "../assets/Scar Revision Surgery.png";
import SEO from "./SEO";
import zplastyscar from "../assets/z-plasty-scar-revision.webp";
import hypertrophicscar from "../assets/hypertrophic-scar-vs-keloid-Bkntom3.webp";
/* =============================================================
   CONSTANTS
============================================================= */

const PHONE_HREF = "tel:+919890844400";
const WHATSAPP_HREF = "https://wa.me/919890844400";

// Update this URL if your actual route is different.
const PAGE_URL = "https://aakaraesthetics.com/scar-revision-in-nashik/";

type Props = {
  onOpenAppointment: () => void;
};

/* =============================================================
   CONTENT
============================================================= */

const heroStats: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}[] = [
  { icon: Activity, title: "Scars", subtitle: "& Keloids" },
  { icon: ShieldCheck, title: "Surgical", subtitle: "& Non-surgical" },
  { icon: Wallet, title: "0% EMI", subtitle: "Subject to approval" },
];

const quickFacts: {
  icon: LucideIcon;
  title: string;
  text: string;
}[] = [
  {
    icon: Activity,
    title: "Best time",
    text: "Many scars are assessed for revision after they mature, often around 12–18 months. Tight scars that restrict movement may need earlier treatment.",
  },
  {
    icon: ShieldCheck,
    title: "Anaesthesia",
    text: "Local anaesthesia may be suitable for small scars. Larger or complex procedures may require general anaesthesia.",
  },
  {
    icon: Heart,
    title: "Hospital stay",
    text: "Many scar revisions are day-care procedures. The plan depends on the size and technique.",
  },
  {
    icon: UserRound,
    title: "Stitches out",
    text: "Stitches may be removed within 7–14 days, depending on the location and type of closure.",
  },
  {
    icon: ShieldCheck,
    title: "Final result",
    text: "A scar continues to mature for 12 months or longer. Results vary from person to person.",
  },
];

const treatmentOptions = [
  {
    concern: "Hypertrophic scar",
    appearance: "Raised, red or itchy, but remains within the original wound",
    treatment:
      "Silicone, pressure therapy or steroid injections; revision may be considered in selected cases",
  },
  {
    concern: "Keloid",
    appearance:
      "Thick scar that grows beyond the original wound; often seen on ears, chest, shoulders or back",
    treatment:
      "Steroid injections, silicone or pressure therapy; surgery may need additional treatment to reduce recurrence",
  },
  {
    concern: "Wide or stretched scar",
    appearance: "Flat but wide, sometimes over joints or areas under tension",
    treatment: "Scar excision and layered closure in suitable cases",
  },
  {
    concern: "Contracture scar",
    appearance:
      "Tight scar that pulls the skin or restricts movement, often after burns",
    treatment: "Scar release, Z-plasty, skin grafts or local flaps",
  },
  {
    concern: "Tethered or puckered scar",
    appearance:
      "Scar appears pulled inward, uneven or attached to deeper tissue",
    treatment:
      "Scar release, revision or another technique selected after examination",
  },
  {
    concern: "Depressed or uneven scar",
    appearance:
      "Sunken, bumpy or irregular scar after acne, injury or surgery",
    treatment:
      "Options may include fat grafting, excision or resurfacing",
  },
];

const nonSurgicalTreatments = [
  {
    number: "01",
    title: "Silicone gel or sheets",
    description:
      "May help improve raised scars when used consistently after the wound has healed.",
  },
  {
    number: "02",
    title: "Steroid injections",
    description:
      "Often used for thick, raised scars and keloids under medical supervision.",
  },
  {
    number: "03",
    title: "Pressure garments",
    description:
      "May be recommended for selected burn scars as part of a treatment plan.",
  },
  {
    number: "04",
    title: "Scar massage and sun protection",
    description:
      "Massage may be advised after healing. Sun protection can help reduce scar darkening.",
  },
  {
    number: "05",
    title: "Laser or resurfacing",
    description:
      "May help with redness, uneven texture or selected acne scars.",
  },
];

const scarRevisionTechniques = [
  {
    number: "01",
    title: "Excision and layered closure",
    description:
      "The scar is removed and the wound is closed in layers to help reduce tension on the skin.",
  },
  {
    number: "02",
    title: "Z-plasty",
    description:
      "Z-shaped incisions rearrange skin to change scar direction and may release tightness.",
  },
  {
    number: "03",
    title: "W-plasty",
    description:
      "A straight scar is converted into a broken zig-zag line in selected cases.",
  },
  {
    number: "04",
    title: "Skin grafts",
    description:
      "Skin from another area may cover a defect when local skin is not sufficient.",
  },
  {
    number: "05",
    title: "Local flaps",
    description:
      "Nearby tissue is moved to cover an area while maintaining its blood supply.",
  },
  {
    number: "06",
    title: "Tissue expansion",
    description:
      "A device gradually expands nearby skin to provide additional tissue for reconstruction.",
  },
  {
    number: "07",
    title: "Fat grafting",
    description:
      "Your own fat may be used to improve selected depressed or tethered scars.",
  },
];

const timingPoints = [
  "The scar has matured, often around 12–18 months after injury or surgery",
  "You are in suitable general health and any medical conditions are managed",
  "You do not smoke, or can stop around the procedure as advised",
  "You understand that a scar can be improved, but not completely erased",
  "Scars that restrict movement may sometimes be treated earlier",
];

const procedureSteps = [
  {
    number: "01",
    title: "Day 1–2",
    text: "Mild pain or swelling may occur. Keep the dressing clean and dry. Many small scar revisions are day-care procedures.",
  },
  {
    number: "02",
    title: "Day 7–14",
    text: "Stitches may be removed during this period, depending on the location and closure. Avoid stretching the treated area.",
  },
  {
    number: "03",
    title: "Week 2–6",
    text: "Gradually return to normal activities. Avoid heavy exercise or strain until your surgeon advises.",
  },
  {
    number: "04",
    title: "Week 6 onwards",
    text: "Silicone gel or sheets and sun protection may be recommended as part of scar care.",
  },
  {
    number: "05",
    title: "Month 3–12+",
    text: "The scar continues to mature and may gradually become softer, flatter or paler.",
  },
];

const risks = [
  "The scar may return, widen or become raised again, especially with keloids",
  "Infection, bleeding or delayed wound healing",
  "Darker or lighter skin colour, or altered sensation",
  "Skin thinning or colour changes after steroid injections",
  "Risks related to anaesthesia, when required",
];

const costFactors = [
  "Size, location and number of scars being treated",
  "Technique required, such as excision, Z-plasty, graft or flap",
  "Local or general anaesthesia and day-care or hospital requirements",
  "Additional injection, laser or follow-up treatment sessions",
];

const faqs = [
  {
    question: "Can scar revision remove a scar completely?",
    answer:
      "No. Every cut in the skin leaves a scar. Revision aims to make it flatter, thinner, softer, less tight or less noticeable.",
  },
  {
    question: "How long should I wait before scar revision?",
    answer:
      "Many scars are assessed for revision after they mature, often around 12–18 months. Scars that restrict movement may need earlier treatment.",
  },
  {
    question: "Can a keloid come back after treatment?",
    answer:
      "Yes. Keloids can recur. Treatment may combine surgery with injections, silicone or other measures to reduce the chance of recurrence.",
  },
  {
    question: "Can my C-section scar be improved?",
    answer:
      "Some C-section scars can be revised. The suitable option depends on the scar, surrounding skin and whether there is loose skin or tethering.",
  },
  {
    question: "What is the scar revision cost in Nashik?",
    answer:
      "Cost depends on the scar and treatment plan. An individual estimate is provided after examination and consultation.",
  },
  {
    question: "When can I return to work?",
    answer:
      "Some people return to desk work within a few days after a small revision. Work that stretches or strains the area may need to be avoided for longer.",
  },
];

const relatedTreatments = [
  {
    title: "Keloid vs hypertrophic scar",
    to: "/keloid-vs-hypertrophic-scar/",
  },
  {
    title: "Burn surgery in Nashik",
    to: "/burn-surgery-in-nashik/",
  },
  {
    title: "Hand surgery in Nashik",
    to: "/hand-surgery-in-nashik/",
  },
  {
    title: "Tummy tuck surgery in Nashik",
    to: "/tummy-tuck-surgery-in-nashik/",
  },
  {
    title: "Breast reconstruction in Nashik",
    to: "/breast-reconstruction-in-nashik/",
  },
  {
    title: "Mommy makeover in Nashik",
    to: "/mommy-makeover-in-nashik/",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  name: "Scar Revision Surgery in Nashik",
  procedureType: "Surgical",
  bodyLocation: "Skin and scar tissue",
  description:
    "Scar revision and non-surgical scar treatments aim to improve the appearance, texture, thickness or tightness of scars caused by injury, surgery or burns.",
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
   SHARED COMPONENTS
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
    <div className={`${width} mx-auto px-4 sm:px-6 lg:px-8`}>
      {children}
    </div>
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
  <div className={`mx-auto max-w-3xl text-center ${className}`}>
    <p
      className={`text-xs font-semibold uppercase tracking-[0.25em] ${
        dark ? "text-[#D4AF37]" : "text-[#456D30]"
      }`}
    >
      {eyebrow}
    </p>

    <h2
      className={`mt-3 font-serif text-2xl font-bold sm:text-3xl lg:text-4xl ${
        dark ? "text-white" : "text-[#1F2925]"
      }`}
    >
      {title}
    </h2>

    <div className="mx-auto mt-5 h-0.5 w-12 bg-[#D4AF37]" />

    {intro && (
      <p
        className={`mt-5 text-sm leading-7 ${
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
    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#456D30]" />
    <p className="text-sm leading-6 text-gray-600">{text}</p>
  </div>
);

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

/* =============================================================
   Z-PLASTY DIAGRAM
============================================================= */

const ZPlastyDiagram: React.FC = () => (
  <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-[#E7E4DC] bg-[#FBFAF7] p-4 sm:p-5">
    <h3 className="font-serif text-lg font-bold text-[#26352A]">
      Z-Plasty Scar Revision
    </h3>

    <p className="mt-1 text-xs leading-5 text-gray-500">
      Z-plasty rearranges skin to change the direction of a scar and may help
      release tightness.
    </p>

    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {[
        {
          title: "1. Mark the Z",
          caption: "A straight scar with angled lines",
          path: "M80 20 L80 130 M30 35 L80 75 L130 115",
        },
        {
          title: "2. Rearrange flaps",
          caption: "Triangular skin flaps are moved",
          path: "M30 75 L80 20 L130 75 L80 130 Z",
        },
        {
          title: "3. Change direction",
          caption: "The scar follows a new direction",
          path: "M30 75 L80 20 L130 75 L80 130 Z",
        },
      ].map((step) => (
        <div
          key={step.title}
          className="rounded-xl border border-[#E8E5DC] bg-white p-3"
        >
          <p className="text-xs font-semibold text-[#26352A]">
            {step.title}
          </p>

          <div className="mt-3 flex h-32 items-center justify-center rounded-lg bg-[#F5D7B5]">
            <svg
              viewBox="0 0 160 150"
              className="h-full w-full"
              role="img"
              aria-label={step.title}
            >
              <path
                d="M20 75 C20 35 55 20 80 20 C105 20 140 35 140 75 C140 115 105 130 80 130 C55 130 20 115 20 75Z"
                fill="#EAC7A5"
              />
              <path
                d={step.path}
                stroke="#456D30"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M80 20 L80 130"
                stroke="#D86F78"
                strokeWidth="3"
                strokeDasharray="5 5"
              />
            </svg>
          </div>

          <p className="mt-3 text-center text-[10px] leading-relaxed text-gray-600">
            {step.caption}
          </p>
        </div>
      ))}
    </div>

    <p className="mt-4 text-center text-[10px] text-gray-500">
      Illustration only. The incision design and technique vary by patient.
    </p>
  </div>
);

/* =============================================================
   PAGE
============================================================= */

const ScarRevision: React.FC<Props> = ({ onOpenAppointment }) => {
  return (
    <>
      <SEO page="scarrevision" />

      <main className="min-h-screen bg-[#F9F8F3] text-[#1F2925]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f]">
          <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-5">
            <nav
              aria-label="Breadcrumb"
              className="mb-1 flex items-center gap-2 text-xs text-gray-400"
            >
              <Link to="/" className="transition-colors hover:text-[#8DBF5F]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Treatments</span>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#D4AF37]" aria-current="page">
                Scar Revision
              </span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#456D30]/15 bg-white px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Reconstructive &amp; Aesthetic Surgery
                </div>

                <h1 className="font-serif text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                  Scar Revision Surgery
                  <span className="mt-2 block text-[#8DBF5F]">
                    in Nashik
                  </span>
                </h1>

                <p className="mt-5 font-serif text-xl italic text-[#D4AF37]">
                  Flatter, softer, less noticeable scars
                </p>

                <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
                  {heroStats.map(({ icon: Icon, title, subtitle }) => (
                    <div
                      key={title}
                      className="rounded-xl border border-[#456D30]/10 bg-white p-3 shadow-sm sm:p-4"
                    >
                      <Icon className="mb-2 h-5 w-5 text-[#456D30]" />
                      <p className="text-sm font-bold text-gray-900">
                        {title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {subtitle}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={onOpenAppointment}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#456D30] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#36671c]"
                  >
                    <Calendar className="h-4 w-4 text-[#D4AF37]" />
                    Book Consultation
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#456D30]/20 bg-white px-6 py-3 text-sm font-semibold text-[#456D30] transition-all hover:bg-[#456D30]/5"
                  >
                    <Phone className="h-4 w-4" />
                    Talk to Us
                  </a>
                </div>
              </div>

              {/* HERO IMAGE */}
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-[#D4AF37]/10 blur-2xl" />

                <div className="relative rounded-[1.5rem] border border-[#456D30]/15 bg-white p-3 shadow-xl">
                  <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-[1.1rem] bg-gray-100 sm:h-[400px] lg:h-[500px]">
                    <img
                      src={HERO_IMAGE}
                      alt="Scar revision consultation at Aakar Aesthetics in Nashik"
                      className="h-full w-full object-contain object-center"
                    />
                  </div>

                  <div className="absolute bottom-7 left-7 right-7 rounded-xl bg-[#1F2925]/95 p-4 text-white backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                      Aakar Aesthetics
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      Personalised Scar Care
                    </p>
                    <p className="mt-1 text-xs text-white/70">
                      Nashik, Maharashtra
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <Section width="max-w-4xl">
          <SectionHeading
            eyebrow="Understanding Scar Revision"
            title="What Is Scar Revision?"
            className="mb-0"
          />

          <div className="mt-6 space-y-4 text-center text-sm leading-7 text-gray-600">
            <p>
              A scar is the body's natural way of healing a wound. Some scars
              heal flat and pale. Others become thick, raised, wide, dark,
              itchy or so tight that they limit movement. Scar revision at
              Aakar Aesthetics includes surgical and non-surgical treatments
              that aim to make a scar less noticeable and more comfortable.
            </p>

            <p>
              No treatment can remove a scar completely. The aim is to make it
              flatter, thinner, softer, closer to your skin colour or less
              tight. Dr. Kiran Nerkar examines the scar and discusses
              appropriate treatment options based on its type, location and
              your goals.
            </p>
          </div>
        </Section>

        {/* QUICK FACTS */}
        <Section bg="bg-[#F9F8F3]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Quick Facts"
            title="Scar Revision at a Glance"
            className="mb-8"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {quickFacts.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group rounded-2xl border border-[#456D30]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#456D30]/30 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#456D30]/10 transition-colors group-hover:bg-[#456D30]">
                  <Icon className="h-6 w-6 text-[#456D30] transition-colors group-hover:text-white" />
                </div>

                <h3 className="mt-5 font-serif text-xl font-bold text-[#1F2925]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* TYPES OF SCARS */}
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

          
            <div className="mt-8 flex w-full justify-center">
  <img
    src={hypertrophicscar}
    alt="Medical illustration of a raised hypertrophic scar"
    className="block h-auto max-h-[500px] w-full max-w-3xl rounded-2xl object-contain"
    loading="lazy"
  />
</div>
     
        </Section>

        {/* KELOID TREATMENT */}
        <Section bg="bg-[#F8F7F2]" width="max-w-6xl">
          <SectionHeading
            eyebrow="Treatment Options"
            title="Keloid Treatment in Nashik"
            intro="Keloids need a careful treatment plan because they can recur."
            className="mb-8"
          />

          <div className="rounded-2xl border border-[#456D30]/15 bg-white p-6 text-sm leading-7 text-gray-600">
            <p>
              Treatment may include steroid injections, silicone gel or
              pressure therapy. If removal is recommended, surgery may be
              combined with injections or other aftercare to reduce the chance
              of the keloid returning. The recommended plan depends on the
              size, location and previous treatment of the keloid.
            </p>
          </div>
        </Section>

        {/* NON-SURGICAL TREATMENT */}
        <Section width="max-w-5xl">
          <SectionHeading
            eyebrow="Treatment Options"
            title="Non-Surgical Scar Treatment"
            intro="Many scars can be managed without an operation. Some of these treatments may also be recommended after scar revision."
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

        {/* SURGICAL TECHNIQUES */}
<Section bg="bg-[#F8F7F2]" width="max-w-5xl">
<SectionHeading
  eyebrow="Surgical Options"
  title="Scar Revision Surgery Techniques"
  intro="The right technique depends on the scar type, location, surrounding skin and whether it restricts movement."
  className="mb-8"
/>

{/* Techniques */}
<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
  {scarRevisionTechniques.map((technique) => (
    <div
      key={technique.number}
      className="flex items-start gap-3 rounded-xl border border-[#E5E7DF] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#456D30]/40 hover:shadow-md"
    >
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#456D30] text-xs font-bold text-white">
        {technique.number}
      </div>

      <div className="min-w-0">
        <h3 className="font-serif text-sm font-bold leading-snug text-[#17251C]">
          {technique.title}
        </h3>

        <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
          {technique.description}
        </p>
      </div>
    </div>
  ))}
</div>

{/* Image below the content */}
<div className="mt-8 flex w-full justify-center">
  <img
    src={zplastyscar}
    alt="Medical illustration of a raised hypertrophic scar"
    className="block h-auto max-h-[500px] w-full max-w-3xl rounded-2xl object-contain"
    loading="lazy"
  />
</div>
</Section>

        {/* CANDIDATES */}
        <Section>
          <SectionHeading
            eyebrow="Is It Right for You?"
            title="Who Is a Good Candidate?"
            className="mb-8"
          />

          <div className="rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-5 sm:p-7">
            <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {timingPoints.map((point) => (
                <CheckItem key={point} text={point} />
              ))}
            </div>
          </div>
        </Section>

        {/* RECOVERY */}
        <Section bg="bg-[#1F2925]" width="max-w-6xl" className="text-white">
          <SectionHeading
            dark
            eyebrow="Your Recovery"
            title="Recovery After Scar Revision"
            intro="Healing time varies depending on the scar location, procedure and your health."
            className="mb-12 max-w-2xl"
          />

          <ol className="mx-auto max-w-3xl">
            {procedureSteps.map((step, index) => (
              <li
                key={step.number}
                className="relative flex gap-5 pb-9 last:pb-0 md:gap-8"
              >
                {index !== procedureSteps.length - 1 && (
                  <div className="absolute bottom-0 left-5 top-10 w-px -translate-x-1/2 bg-white/15" />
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

        {/* RISKS */}
        <Section>
          <SectionHeading
            eyebrow="Safety First"
            title="Risks of Scar Revision"
            className="mb-7"
          />

          <div className="rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-5">
            <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {risks.map((risk) => (
                <CheckItem key={risk} text={risk} />
              ))}
            </div>
          </div>
        </Section>

        {/* COST */}
        <Section bg="bg-[#F8F7F2]" width="max-w-4xl">
          <SectionHeading
            eyebrow="Cost Guide"
            title="Scar Revision Cost in Nashik"
            className="mb-8"
          />

          <div className="grid items-start gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[#456D30]/15 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#456D30]/10">
                  <CircleDollarSign className="h-5 w-5 text-[#456D30]" />
                </div>

                <h3 className="font-serif text-base font-bold text-[#26352D]">
                  What affects the cost?
                </h3>
              </div>

              <p className="text-sm leading-6 text-gray-600">
                Scar revision cost depends on the size, number and type of
                scars and the technique required. An individual estimate is
                provided after consultation.
              </p>

              <div className="mt-4 space-y-3">
                {costFactors.map((factor) => (
                  <CheckItem key={factor} text={factor} />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-[#D4AF37]/50 bg-[#FFF9E9] p-4">
                <div className="flex items-start gap-3">
                  <CircleDollarSign className="mt-0.5 h-5 w-5 shrink-0 text-[#A47B18]" />
                  <div>
                    <h3 className="text-sm font-bold text-[#725617]">
                      EMI options
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-gray-600">
                      Financing may be available for eligible patients.
                      Please confirm current terms, eligibility and approval
                      requirements with the clinic.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#456D30]/15 bg-white p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#456D30]" />
                  <div>
                    <h3 className="text-sm font-bold text-[#26352D]">
                      Insurance
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-gray-600">
                      Cosmetic scar revision is often not covered. Coverage
                      depends on the medical indication and your policy.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenAppointment}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#456D30] px-5 py-3 text-xs font-semibold text-white transition-all hover:bg-[#365725]"
              >
                Get a Personal Cost Estimate
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </Section>

        {/* WHY AAKAR */}
        <Section>
          <div className="grid items-center gap-8 md:grid-cols-[1.5fr_0.8fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#456D30]">
                Know Your Surgeon
              </p>

              <h2 className="mt-3 font-serif text-2xl font-bold leading-tight text-[#1F2925] sm:text-3xl">
                Why Choose Aakar Aesthetics for Scar Revision?
              </h2>

              <div className="mt-5 h-0.5 w-12 bg-[#D4AF37]" />

              <p className="mt-5 text-sm leading-7 text-gray-600">
                Dr. Kiran Nerkar – MBBS, DNB (Plastic Surgery), MNAMS –
                evaluates scars and discusses suitable plastic and
                reconstructive surgery options based on the scar and your
                treatment goals.
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Patients visit our Mumbai Naka clinic, near Suyash Hospital,
                from Nashik Road, CIDCO, Indira Nagar, Dwarka, Gangapur Road,
                Sinnar, Igatpuri, Ahilyanagar and Dhule.
              </p>

              <Link
                to="/about/"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#456D30] transition-all hover:gap-3"
              >
                About Dr. Kiran Nerkar
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mx-auto w-full max-w-xs">
              <div className="relative overflow-hidden rounded-xl border border-[#D4AF37]/50 shadow-md">
                <img
                  src="/static/images/dr-kiran-nerkar.webp"
                  alt="Dr. Kiran Nerkar at Aakar Aesthetics, Nashik"
                  className="h-[300px] w-full object-cover object-top sm:h-[340px]"
                  loading="lazy"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F2925] via-[#1F2925]/70 to-transparent p-4 pt-12 text-white">
                  <h3 className="font-serif text-base font-bold">
                    Dr. Kiran Nerkar
                  </h3>
                  <p className="mt-1 text-xs leading-4 text-white/80">
                    MBBS, DNB (Plastic Surgery), MNAMS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* FAQ */}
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
                    className="text-xl leading-none text-[#456D30] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Section>

        {/* RELATED TREATMENTS */}
        <section className="bg-[#F8F7F2] py-10 sm:py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#456D30]">
                Explore More
              </p>

              <h2 className="mt-2 font-serif text-xl font-bold text-[#1F2925] sm:text-2xl">
                Related Treatments
              </h2>

              <div className="mx-auto mt-3 h-0.5 w-10 bg-[#D4AF37]" />
            </div>

            <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
              {relatedTreatments.map((treatment) => (
                <Link
                  key={treatment.to}
                  to={treatment.to}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#456D30]/20 bg-white px-4 py-2 text-xs font-medium text-[#26352D] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:bg-[#456D30] hover:text-white sm:text-sm"
                >
                  {treatment.title}
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          id="consultation"
          className="relative overflow-hidden bg-[#1F2925] py-14 sm:py-16 lg:py-20"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#456D30]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />

          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10">
              <Sparkles className="h-5 w-5 text-[#D4AF37]" />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
              Aakar Aesthetics · Mumbai Naka, Nashik
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl font-serif text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Plan your scar revision with Dr.
              <span className="block text-[#D4AF37]">Kiran Nerkar</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/70">
              Discuss your scar type, suitable treatment options, expected
              recovery and personalised treatment cost during a consultation.
            </p>

            <p className="mt-3 text-xs text-white/60">
              Treatment suitability and outcomes vary. Consultation is required
              for an individual treatment plan.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onOpenAppointment}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#456D30] px-5 py-3 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5B873D]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                Book Your Consultation
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:border-[#D4AF37] hover:bg-white/5"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                Call Aakar Aesthetics
              </a>

              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:border-[#D4AF37] hover:bg-white/5"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ScarRevision;