
import React from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Calendar,
  CheckCircle2,
  HeartPulse,
  Hand,
  ShieldCheck,
  Wallet,
  Phone,
  Stethoscope,
  Sparkles,
  AlertTriangle,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

import EmiNote from "./EmiNote";
import HERO_IMAGE from "../assets/Hand Surgery.png";
import FIRST_AID_IMAGE from "../assets/cut-finger-first-aid.webp";
import TENDON_IMAGE from  "../assets/tendon-repair-surgery.webp";
import DOCTOR_IMAGE from  "../assets/DoctorImg.webp";
import SEO from "./SEO";

type HandSurgeryProps = {
  onOpenAppointment: () => void;
};

const PHONE_HREF = "tel:+919890844400";
const WHATSAPP_HREF = "https://wa.me/919890844400";

// const HERO_IMAGE = "/static/images/hand-tendon-repair.webp";
// const FIRST_AID_IMAGE = "/static/images/cut-finger-first-aid.webp";
// const TENDON_IMAGE = "/static/images/tendon-repair-surgery.webp";
// const DOCTOR_IMAGE = "/static/images/dr-kiran-nerkar.webp";

const EMI_FAQ_TEXT =
  "EMI options may be available for eligible patients, subject to finance provider approval and applicable terms.";

const heroStats: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}[] = [
  {
    icon: Hand,
    title: "Injuries",
    subtitle: "& Trauma",
  },
  {
    icon: HeartPulse,
    title: "Tendon",
    subtitle: "& Nerve Repair",
  },
  {
    icon: Wallet,
    title: "EMI Options",
    subtitle: "Subject to eligibility",
  },
];

const quickFacts = [
  [
    "Fresh injury",
    "Get treatment early. Tendon and nerve repairs often benefit from timely assessment.",
  ],
  [
    "Anaesthesia",
    "Local, arm block or general anaesthesia, depending on the surgery.",
  ],
  [
    "Hospital stay",
    "Many hand operations are day-care procedures.",
  ],
  [
    "Hand therapy",
    "Most patients need a splint and guided exercises for several weeks.",
  ],
];

const treatmentRows = [
  [
    "Tendon injury",
    "Finger cannot bend or straighten after a cut",
    "Tendon repair surgery, followed by splinting and hand therapy",
  ],
  [
    "Nerve injury",
    "Numbness, tingling or weakness after a cut",
    "Nerve repair or graft, sometimes using microsurgery",
  ],
  [
    "Crush and machine injuries",
    "Damage to skin, tendons, bones or blood vessels",
    "Cleaning, repair, skin grafts or flaps; staged reconstruction if needed",
  ],
  [
    "Fingertip and nail-bed injuries",
    "Lost skin or nail damage at the fingertip",
    "Dressings, nail-bed repair or local flaps",
  ],
  [
    "Burns and burn contractures",
    "Tight scars that restrict hand movement",
    "Scar release, Z-plasty or skin grafts",
  ],
  [
    "Carpal tunnel syndrome",
    "Numbness in the thumb, index and middle fingers, often worse at night",
    "Splinting, injection or carpal tunnel release when indicated",
  ],
  [
    "Trigger finger",
    "Finger clicks, catches or locks when bending",
    "Splinting, injection or minor release surgery",
  ],
  [
    "Ganglion and other lumps",
    "Smooth swelling near the wrist or finger joints",
    "Observation, aspiration or removal when appropriate",
  ],
];

const procedureSteps = [
  {
    number: "01",
    time: "Week 0–2",
    text: "Splint day and night. Keep the dressing dry. Stitches out at 10–14 days.",
  },
  {
    number: "02",
    time: "Week 0–6",
    text: "Gentle guided finger exercises several times a day in the splint. No gripping or lifting.",
  },
  {
    number: "03",
    time: "Week 6–8",
    text: "Splint gradually reduced. New exercises start. Scar massage once healed.",
  },
  {
    number: "04",
    time: "Week 8",
    text: "Light use of the hand. Driving usually not before 8 weeks.",
  },
  {
    number: "05",
    time: "Week 12–16",
    text: "Tendon close to full strength. Heavy work and sports can usually restart.",
  },
];

const riskList = [
  "Stiffness of the fingers or wrist. Hand therapy can help reduce this risk.",
  "Re-rupture of a repaired tendon or adhesions that limit tendon movement.",
  "Incomplete return of feeling after a nerve injury.",
  "Infection, bleeding or a tender scar.",
  "Further surgery after severe injuries.",
  "Risks associated with anaesthesia.",
];

const costFactors = [
  "Number of tendons, nerves or fingers involved",
  "Need for microsurgery, skin grafts or flaps",
  "Type of anaesthesia and day-care or hospital stay",
  "Splints and number of hand therapy sessions",
];

const faqs = [
  {
    q: "How soon should a cut tendon be repaired?",
    a: "As early as possible. If you cannot bend or straighten a finger after a cut, see a hand surgeon urgently.",
  },
  {
    q: "Can a cut-off finger be reattached?",
    a: "Sometimes. It depends on the injury and how quickly you reach a specialist centre. Keep the part in a damp cloth, in a sealed bag, in ice water, and go to the nearest emergency department at once.",
  },
  {
    q: "Will I need physiotherapy after hand surgery?",
    a: "Most hand surgeries need a splint and hand exercises. After tendon repair this usually continues for about 12 weeks.",
  },
  {
    q: "Is carpal tunnel surgery a big operation?",
    a: "No. It is usually a short day-care procedure under local anaesthesia.",
  },
  {
    q: "What is the hand surgery cost in Nashik?",
    a: `It depends on the injury and the repair. You get an exact cost after examination.  ${EMI_FAQ_TEXT}`,
  },
  {
    q: "When can I return to work?",
    a: "Desk work may be possible within days after minor surgery. Manual or heavy work after tendon repair usually needs 12 weeks or more.",
  },
];

const relatedTreatments = [
  {
    label: "Burn Surgery in Nashik",
    to: "/burn-surgery-in-nashik/",
  },
  {
    label: "Scar Revision in Nashik",
    to: "/scar-revision-in-nashik/",
  },
  {
    label: "Breast Reconstruction in Nashik",
    to: "/breast-reconstruction-in-nashik/",
  },
  {
    label: "Book a Consultation",
    to: "/contact/",
  },
];

const SectionHeading: React.FC<{
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
}> = ({ eyebrow, title, description, dark = false }) => (
  <div className="mx-auto mb-10 max-w-3xl text-center">
    <p
      className={`text-xs font-bold uppercase tracking-[0.22em] ${
        dark ? "text-[#D4AF37]" : "text-[#456D30]"
      }`}
    >
      {eyebrow}
    </p>

    <h2
      className={`mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl ${
        dark ? "text-white" : "text-[#1F2925]"
      }`}
    >
      {title}
    </h2>

    <div className="mx-auto mt-5 h-0.5 w-14 bg-[#D4AF37]" />

    {description && (
      <p
        className={`mt-5 text-sm leading-7 ${
          dark ? "text-white/65" : "text-gray-600"
        }`}
      >
        {description}
      </p>
    )}
  </div>
);

const HandSurgery: React.FC<HandSurgeryProps> = ({
  onOpenAppointment,
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: "Hand Surgery in Nashik",
    procedureType: "Surgical",
    bodyLocation: "Hand, fingers and wrist",
    description:
      "Hand surgery in Nashik for hand injuries, tendon and nerve repair, burns, carpal tunnel syndrome and trigger finger.",
    url: "https://aakaraesthetics.com/hand-surgery-in-nashik/",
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
        <SEO page="handsurgery" />
      <main className="min-h-screen bg-[#F9F8F3] text-[#1F2925]">
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f]">
          <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-5">
            <nav
              aria-label="Breadcrumb"
              className="mb-1 flex items-center gap-2 text-xs text-gray-400"
            >
              <Link
                to="/"
                className="transition-colors hover:text-[#8DBF5F]"
              >
                Home
              </Link>

              <span aria-hidden="true">/</span>
              <span>Treatments</span>

              <span aria-hidden="true">/</span>

              <span
                className="font-medium text-[#D4AF37]"
                aria-current="page"
              >
                Hand Surgery
              </span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              {/* Hero Content */}
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#456D30]/15 bg-white px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Reconstructive Surgery
                </div>

                <h1 className="font-serif text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                  Hand Surgery
                  <span className="mt-2 block text-[#8DBF5F]">
                    in Nashik
                  </span>
                </h1>

                <p className="mt-5 font-serif text-xl italic text-[#D4AF37]">
                  Restoring movement, feeling and strength
                </p>

                {/* Hero Stats */}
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

                {/* Hero Buttons */}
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

              {/* Hero Image */}
              <div className="relative">
                <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-[2rem] blur-2xl" />
              
                <div className="relative bg-white rounded-[1.5rem] p-3 border border-[#456D30]/15 shadow-xl">
                  <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-[1.1rem] bg-gray-100">
                    <img
                      src={HERO_IMAGE}
                      alt="Mommy makeover in Nashik at Aakar Aesthetics"
                      className="w-full h-full object-contain object-center"
                    />
                  </div>
              
                  <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                      Aakar Aesthetics
                    </p>
                    <p className="text-sm font-semibold mt-1">
                    Hand Injury & Hand Surgery Care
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

        {/* INTRODUCTION */}
        <section className="bg-white py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Understanding Hand Surgery"
              title="What Is Hand Surgery?"
            />

            <div className="mx-auto max-w-4xl space-y-5 text-sm leading-7 text-gray-600">
              <p>
              Your hands let you work, eat, write and care for your family. Even a small cut to a tendon or nerve can stop a finger from bending or leave it numb.
               Hand surgery in Nashik at Aakar Aesthetics aims to restore movement, feeling, strength and appearance after an injury, or when a condition such as carpal tunnel syndrome causes pain and weakness.
              </p>

              <p>
              Plastic surgeons are trained in hand surgery, microsurgery and soft-tissue reconstruction. As a hand surgeon in Nashik, Dr. Kiran Nerkar assesses your hand, explains the options and plans treatment together with hand exercises (hand therapy) for the best possible function.
              </p>
            </div>
          </div>
        </section>

        {/* QUICK FACTS */}
        <section className="bg-[#F9F8F3] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Quick Facts"
              title="Hand Surgery at a Glance"
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {quickFacts.map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-[#456D30]/10 bg-white p-5 shadow-sm"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#456D30]">
                    {title}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-gray-700">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HAND INJURY AND FIRST AID */}
        <section className="bg-white py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Hand Surgery"
              title="Hand Injury and Hand Trauma Surgery: Act Fast"
            />

            <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="space-y-5 text-sm leading-7 text-gray-600">
                <p>
                Hand injuries often happen at work – with machines, grinders, presses and sharp tools – as well as in road accidents, in the kitchen and in farm work. Quick first aid and early hand trauma surgery make a big difference to how well the hand works later.
                </p>

                <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

                    <div>
                      <h3 className="font-semibold text-red-800">
                        First Aid for a Hand Injury
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-red-900/80">
                      press firmly on the wound with a clean cloth, raise the hand above heart level and go to the nearest emergency department straight away. For a cut-off finger, keep the part clean, wrap it in a damp clean cloth, seal it in a plastic bag and put the bag in ice water – never directly on ice or in water. Without cooling, a cut-off part may survive only about 4–6 hours.
                      </p>
                    </div>
                  </div>
                </div>

                {/* <p className="text-xs leading-6 text-gray-500">
                  A cut-off part requires urgent specialist assessment.
                  Reattachment depends on the injury, storage and time to
                  treatment.
                </p> */}
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E8E3D8] bg-[#F8F7F2] p-4 sm:p-5">
                <img
                  src={FIRST_AID_IMAGE}
                  alt="First aid steps for a cut-off finger before hand surgery"
                  className="h-auto w-full rounded-xl object-contain"
                  loading="lazy"
                />

                <p className="mt-4 text-center text-sm font-semibold leading-6 text-[#456D30]">
                  Damp cloth → sealed bag → ice water. Never put the part
                  directly on ice.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONDITIONS TABLE */}
        <section className="bg-[#F9F8F3] py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Treatment Options"
              title="Hand Conditions and Injuries We Treat"
              description="Treatment depends on the type of injury, its severity and how it affects your hand function."
            />

            <div className="overflow-hidden rounded-2xl border border-[#456D30]/15 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#1F2925] text-white">
                      <th className="px-5 py-4 text-sm font-semibold">
                        Problem
                      </th>

                      <th className="px-5 py-4 text-sm font-semibold">
                        Typical Signs
                      </th>

                      <th className="px-5 py-4 text-sm font-semibold">
                        Treatment
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {treatmentRows.map((row, index) => (
                      <tr
                        key={row[0]}
                        className={`border-t border-[#E7E5DC] ${
                          index % 2 === 0 ? "bg-white" : "bg-[#F8F7F2]"
                        }`}
                      >
                        <td className="px-5 py-4 text-sm font-semibold text-[#26312C]">
                          {row[0]}
                        </td>

                        <td className="px-5 py-4 text-sm leading-6 text-gray-600">
                          {row[1]}
                        </td>

                        <td className="px-5 py-4 text-sm leading-6 text-gray-600">
                          {row[2]}

                          {row[0] === "Burns and burn contractures" && (
                            <>
                              {" "}
                              <Link
                                to="/scar-revision-in-nashik/"
                                className="font-semibold text-[#456D30] hover:text-[#D4AF37]"
                              >
                                Scar revision
                              </Link>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* TENDON AND NERVE REPAIR */}
        <section className="bg-white py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Hand Surgery"
              title="Tendon and Nerve Repair"
            />

            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="space-y-5 text-sm leading-7 text-gray-600">
                <p>
                  Tendons connect muscles to bones and move your fingers.
                  When a tendon is cut, the ends may pull apart and the
                  finger can stop working. In tendon repair surgery, the
                  tendon ends are stitched together and protected in a splint
                  while they heal.
                </p>

                <p>
                  Nerves carry feeling and help control small hand muscles.
                  A cut nerve may be repaired under magnification. Nerves
                  grow back slowly, so feeling may return over many months
                  and may not return completely.
                </p>

                <div className="rounded-xl border border-[#456D30]/15 bg-[#F9F8F3] p-5">
                  <div className="flex items-start gap-3">
                    <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-[#456D30]" />

                    <p className="text-sm leading-6 text-gray-600">
                      If you cannot bend or straighten a finger after a cut,
                      or have numbness following an injury, seek medical
                      assessment urgently.
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E8E3D8] bg-[#F8F7F2] p-4 sm:p-5">
                <img
                  src={TENDON_IMAGE}
                  alt="Tendon repair surgery illustration for a cut finger tendon"
                  className="h-auto w-full rounded-xl object-contain"
                  loading="lazy"
                />

                <p className="mt-4 text-center text-sm font-semibold leading-6 text-[#456D30]">
                  A cut flexor tendon may pull apart. Repair brings the ends
                  together so they can heal.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TENDON RECOVERY */}
        
{/* TENDON RECOVERY / PROCEDURE STEPS */}
<section className="relative overflow-hidden bg-[#1F2925] py-14 sm:py-16 lg:py-20">

  {/* Background Decorative Effects */}
  <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#456D30]/20 blur-3xl" />

  <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />

  <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

    <SectionHeading
      dark
      eyebrow="Your Recovery"
      title="Recovery After Tendon Repair (Typical Plan)"
      description="Your own plan may differ. Follow your surgeon and hand therapist exactly – doing too much or too little can make the repair break or stiffen."
    />

    <div className="mx-auto max-w-4xl">

      <ol className="relative space-y-5">

        {procedureSteps.map((step, index) => (
          <li
            key={step.number}
            className="relative flex gap-4 sm:gap-6"
          >

            {/* Timeline Line */}
            {index !== procedureSteps.length - 1 && (
              <div className="absolute left-6 top-14 bottom-[-20px] w-px bg-[#D4AF37]/30 sm:left-7" />
            )}

            {/* Step Number */}
            <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#1F2925] shadow-lg sm:h-14 sm:w-14">
              <span className="font-serif text-sm font-bold text-[#D4AF37] sm:text-base">
                {step.number}
              </span>
            </div>

            {/* Step Content */}
            <div className="mb-1 min-w-0 flex-1 rounded-2xl  p-5 transition-all duration-300  sm:p-6">


              {/* Title */}
              <h3 className="font-serif text-lg font-bold text-white sm:text-xl">
                {step.time}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-7 text-white/70">
                {step.text}
              </p>

            </div>
          </li>
        ))}

      </ol>

    </div>

    {/* Recovery Note */}
    {/* <div className="mx-auto mt-10 max-w-4xl rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 p-5">

      <div className="flex items-start gap-3">

        <HeartPulse className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />

        <p className="text-sm leading-7 text-white/70">
          Recovery timelines are approximate. Tendon repairs require
          carefully guided rehabilitation. Follow your surgeon's
          instructions and do not begin strengthening exercises
          without medical approval.
        </p>

      </div>

    </div> */}

  </div>
</section>


        {/* CARPAL TUNNEL AND TRIGGER FINGER */}
        <section className="bg-white py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Treatment Options"
              title="Carpal Tunnel Surgery and Trigger Finger Treatment"
            />
            <div className="grid gap-5 ">
              <div className="rounded-2xl border border-[#456D30]/15 bg-[#F9F8F3] p-6 sm:p-7">
      
                <p className="mt-4 text-sm leading-7 text-gray-600">
                Carpal tunnel surgery (release) is a short operation, usually under local anaesthesia, that relieves pressure on the nerve at the wrist. Most people go home the same day, wear a bandage for 1–2 weeks and have stitches removed at 10–14 days. Numbness present for a long time may take longer to improve.
                </p>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                Trigger finger treatment usually starts with a splint or injection. If the finger keeps locking, a minor day-care release frees the tendon, with recovery in about 1–2 weeks.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RISKS */}
        <section className="bg-[#F9F8F3] py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Safety First"
              title="Risks of Hand Surgery"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {riskList.map((risk) => (
                <div
                  key={risk}
                  className="flex items-start gap-3 rounded-xl border border-[#456D30]/10 bg-white p-5"
                >
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#456D30]" />

                  <p className="text-sm leading-6 text-gray-700">
                    {risk}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COST */}
        <section className="bg-white py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Cost Guide"
              title="Hand Surgery Cost in Nashik"
            />

            <div className="grid items-start gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[#456D30]/15 bg-[#F9F8F3] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#456D30]/10">
                    <Wallet className="h-6 w-6 text-[#456D30]" />
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-bold">
                    What affects the cost
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                    The hand surgery cost in Nashik depends on the injury or condition and the repair needed. You get the exact cost after examination. It usually depends on:
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {costFactors.map((factor) => (
                    <div key={factor} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#456D30]" />

                      <p className="text-sm leading-6 text-gray-600">
                        {factor}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
              
                  
                  <div className="mt-4">
                    <EmiNote />
                  </div>

                <div className="rounded-2xl border border-[#456D30]/15 bg-[#F9F8F3] p-6">
                  <h3 className="font-serif text-xl font-bold">
                    Health Insurance
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    Surgery after an accident or for a medical condition
                    such as carpal tunnel syndrome may be covered by health
                    insurance, depending on your policy. Check with your
                    insurer or employer before planned surgery.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenAppointment}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#456D30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#365725]"
                >
                  Get a Personal Cost Estimate
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE AAKAR */}
        <section className="bg-[#F9F8F3] py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 md:grid-cols-[1.5fr_0.8fr] lg:gap-14">
              {/* Surgeon Information */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#456D30]">
                  Know Your Surgeon
                </p>

                <h2 className="mt-3 font-serif text-2xl font-bold leading-tight text-[#1F2925] sm:text-3xl">
                  Why Choose Aakar Aesthetics for Hand Surgery?
                </h2>

                <div className="mt-5 h-0.5 w-12 bg-[#D4AF37]" />

                <p className="mt-5 text-sm leading-7 text-gray-600">
                For the best hand surgery in Nashik, choose a surgeon trained in plastic and reconstructive surgery. Dr. Kiran Nerkar – MBBS, DNB (Plastic Surgery), MNAMS – combines tendon, nerve and skin repair with scar care. Read about Dr. Kiran Nerkar.
                </p>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                Patients searching for hand surgery near me reach our Mumbai Naka clinic from Satpur, Ambad, Nashik Road, CIDCO, Sinnar and Igatpuri, and from  
                 <a href="/hand-surgery-ahilyanagar"   className="text-[#456D30] font-semibold hover:underline">Ahilyanagar</a> and{" "}
  <a
  href="/hand-surgery-dhule"
  className="text-[#456D30] font-semibold hover:underline"
>
  Dhule
</a>.
                </p>

                <Link
                  to="/about/"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#456D30] transition-all hover:gap-3"
                >
                  About Dr. Kiran Nerkar
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Surgeon Image */}
              <div className="mx-auto w-full max-w-xs">
                <div className="relative overflow-hidden rounded-xl border border-[#D4AF37]/50 shadow-md">
                  <img
                    src={DOCTOR_IMAGE}
                    alt="Dr. Kiran Nerkar, plastic and reconstructive surgeon at Aakar Aesthetics, Nashik"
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
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Questions & Answers"
              title="Frequently Asked Questions"
            />

            <div className="space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-xl border border-[#456D30]/15 bg-[#F8F7F2] p-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#26352D]">
                    {faq.q}

                    <span
                      aria-hidden="true"
                      className="text-xl leading-none text-[#456D30] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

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
                  {treatment.label}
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
              Get Expert Care for Your
              <span className="block text-[#D4AF37]">
                Hand Injury or Hand Condition
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/70">
              Discuss your hand injury or condition, suitable treatment
              options, recovery timeline and personalised treatment cost
              during a consultation with Dr. Kiran Nerkar.
            </p>

            <p className="mt-3 text-xs text-white/60">
              Treatment suitability, recovery and outcomes vary from
              patient to patient.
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

            <p className="mt-7 text-xs leading-5 text-white/50">
              For severe bleeding, a cut-off finger or a serious hand injury,
              seek emergency medical care immediately.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default HandSurgery;
