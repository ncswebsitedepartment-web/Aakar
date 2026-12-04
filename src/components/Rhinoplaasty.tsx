import React, { useState } from "react";
import SEO from "../components/SEO";
import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    Clock3,
    Eye,
    Heart,
    ShieldCheck,
    Sparkles,
    Stethoscope,
    UserRound,
    Calendar,
    Phone,
    Wind,
    Smile,
    Scissors,
    Activity,
} from "lucide-react";
import rhinoplasty from "../assets/Rhinoplastytreatment.png";
import RhinoplastyImage from "../assets/dimple-surgery1.webp";
import TreatmentExtras from "./TreatmentExtras";

const Rhinoplasty: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    /* =========================================================
       BENEFITS
    ========================================================== */

    const benefits = [
      {
        icon: Smile,
        title: 'Improved Facial Harmony',
      },
      {
        icon: Sparkles,
        title: 'Boosts Self-Confidence',
      },
      {
        icon: ShieldCheck,
        title: 'Corrects Breathing Problems',
      },
      {
        icon: Clock3,
        title: 'Repairs Injuries or Birth Defects',
      },
      {
        icon: UserRound,
        title: 'Long-Lasting Results',
      },
      {
        icon: UserRound,
        title: 'Customized to Individual Needs',
      }
    ];
    /* =========================================================
       PROCEDURE STEPS
    ========================================================== */

    const procedureSteps = [
        {
            number: "01",
            title: "Consultation & Assessment",
            text: "Facial and nasal assessment, photographs, and discussion of your goals — cosmetic, functional, or both. Your nasal structure, skin characteristics and facial proportions are carefully evaluated.",
        },
        {
            number: "02",
            title: "Anaesthesia",
            text: "Rhinoplasty may be performed under general anaesthesia or, in selected cases, local anaesthesia with sedation depending on the complexity and surgical plan.",
        },
        {
            number: "03",
            title: "Open Rhinoplasty",
            text: "A small incision across the columella, between the nostrils, provides maximum visibility for more complex reshaping and structural correction.",
        },
        {
            number: "04",
            title: "Closed Rhinoplasty",
            text: "All incisions are made inside the nostrils, leaving no external scar. This approach may be suitable for more limited corrections.",
        },
        {
            number: "05",
            title: "Bone & Cartilage Reshaping",
            text: "Bone and cartilage may be reshaped, trimmed or grafted according to the treatment plan. A deviated septum can also be straightened during the same procedure when required.",
        },
        {
            number: "06",
            title: "Splinting & Initial Healing",
            text: "A splint is placed to support the new nasal shape while it heals. Temporary internal packing may also be used when appropriate.",
        },
    ];

    /* =========================================================
       RECOVERY
    ========================================================== */

    const recoveryTimeline = [
        {
            title: "Week 1",
            text: "splint in place; swelling and bruising around the eyes peak in the first 2-3 days then improve.",
        },
        {
            title: "Week 1–2",
            text: "splint removed; most bruising resolved.",
        },
        {
            title: "Week 3–4",
            text: "back to normal social activity; residual swelling still present but not very noticeable.",
        },
        {
            title: "Month 6–12",
            text: "final refined shape emerges as the last, subtle swelling resolves — the nose tip in particular can take up to a year to fully settle.",
        },
    ];

    /* =========================================================
       FAQ
    ========================================================== */

    const faqs = [
        {
            question: "How long does rhinoplasty surgery take?",
            answer:
                "Most rhinoplasty procedures take between 1.5 and 3 hours, depending on whether it is a straightforward cosmetic reshaping or a more complex combined cosmetic-and-functional correction.",
        },
        {
            question: "Is rhinoplasty painful?",
            answer:
                "Discomfort is generally mild to moderate and well controlled with prescribed pain medication. Most patients describe pressure and congestion rather than sharp pain.",
        },
        {
            question: "Are rhinoplasty results permanent?",
            answer:
                "Yes. The reshaped bone and cartilage structure is generally permanent, although very subtle changes can occur over the decades as part of natural ageing.",
        },
        {
            question: "Can rhinoplasty fix breathing problems?",
            answer:
                "Yes. Functional rhinoplasty, often combined with septoplasty, can correct structural issues such as a deviated septum to improve nasal airflow in addition to cosmetic reshaping.",
        },
        {
            question: "What's the difference between open and closed rhinoplasty?",
            answer:
                "Open rhinoplasty uses a small external incision across the columella for full visibility during complex reshaping. Closed rhinoplasty is performed entirely through internal incisions, leaving no visible external scar, and may be suitable for more limited corrections.",
        },
    ];

    /* =========================================================
       FAQ SCHEMA
    ========================================================== */

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    };

    return (
        <>  
        <SEO page="rhinoplasty" />
        <main className="min-h-screen bg-[#F9F8F3] text-gray-800">

            {/* =========================================================
                FAQ SCHEMA
            ========================================================== */}

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchema),
                }}
            />

            {/* =========================================================
                HERO
            ========================================================== */}

            <section className="relative  bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f]  overflow-hidden">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-5 lg:pb-20">

                    {/* Breadcrumb */}

                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">

                        <span className="hover:text-[#456D30] cursor-pointer">
                            Home
                        </span>

                        <span>/</span>

                        <span className="hover:text-[#456D30] cursor-pointer">
                            Treatments
                        </span>

                        <span>/</span>

                        <span className="text-[#D4AF37] font-medium">
                            Rhinoplasty
                        </span>

                    </div>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">

                        {/* =================================================
                            HERO CONTENT
                        ================================================== */}

                        <div>

                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">

                                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />

                                Facial Aesthetic & Functional Surgery

                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-[#fff]">

                                Rhinoplasty
                                <span className="block text-[#456D30] mt-2">
                                    (Nose Reshaping) Surgery in Nashik
                                </span>

                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#9A7620]">
                                Refine. Balance. Breathe Better.
                            </p>

                            {/* <p className="mt-6 text-sm sm:text-base leading-7 text-gray-600 max-w-2xl">

                                Rhinoplasty — commonly called a "nose job" —
                                reshapes the bone and cartilage of the nose to
                                improve facial balance, correct a hump or wide
                                tip, or fix breathing problems such as a
                                deviated septum.

                            </p> */}

                            {/* Stats */}

                            <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl">

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">

                                    <Clock3 className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        1.5–3 Hrs
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Approx. procedure time
                                    </p>

                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Personalised
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Treatment planning
                                    </p>

                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">

                                    <Wind className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Functional
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Breathing correction
                                    </p>

                                </div>

                            </div>

                            {/* Buttons */}

                            <div className="flex flex-col sm:flex-row gap-3 mt-8">

                                <a
                                    href="#consultation"
                                    className="inline-flex items-center justify-center gap-2 bg-[#456D30] hover:bg-[#36671c] text-white px-6 py-3 rounded-full text-sm font-semibold shadow-md transition-all"
                                >

                                    <Calendar className="w-4 h-4 text-[#D4AF37]" />

                                    Book Consultation

                                    <ArrowRight className="w-4 h-4" />

                                </a>

                                <a
                                    href="tel:+919890844400"
                                    className="inline-flex items-center justify-center gap-2 bg-white border border-[#456D30]/20 text-[#456D30] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#456D30]/5 transition-all"
                                >

                                    <Phone className="w-4 h-4" />

                                    Talk to Us

                                </a>

                            </div>

                        </div>

                        {/* =================================================
                            HERO IMAGE
                        ================================================== */}

                        <div className="relative">

                            <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-[2rem] blur-2xl" />

                            <div className="relative bg-white rounded-[1.5rem] p-3 border border-[#456D30]/15 shadow-xl">

                                <div className="overflow-hidden rounded-[1.1rem] aspect-[4/3.5]">

                                    <img
                                        src={rhinoplasty}
                                    alt="Rhinoplasty Surgery in Nashik at Aakar Aesthetics"
                                    className="w-full h-full object-cover"
                                    />

                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">

                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Rhinoplasty Care
                                    </p>

                                    <p className="text-[10px] text-white/70 mt-1">
                                        Nashik, Maharashtra
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* =========================================================
                INTRODUCTION
            ========================================================== */}


<section className="py-12 lg:py-16 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

      {/* LEFT SIDE - IMAGE */}
      <div className="lg:col-span-5">

        <div className="group relative overflow-hidden rounded-xl border border-[#D4AF37]/50 bg-[#F7F6F1] p-2 shadow-md">

          <div className="overflow-hidden rounded-lg">
            <img
              src={RhinoplastyImage}
              alt="Rhinoplasty and nasal contour assessment at Aakar Aesthetics, Nashik"
              loading="lazy"
              className="w-full h-[300px] sm:h-[380px] lg:h-[440px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Image Caption */}
          <div className="absolute bottom-2 left-2 right-2 rounded-b-lg bg-gradient-to-t from-[#182124]/90 to-transparent px-5 pb-5 pt-12">
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#D4AF37]">
              Aakar Aesthetics • Nashik
            </span>

            <h3 className="font-serif text-lg sm:text-xl font-bold text-white mt-1">
              Personalised Rhinoplasty Planning
            </h3>
          </div>

        </div>

      </div>

      {/* RIGHT SIDE - CONTENT */}
      <div className="lg:col-span-7">

        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
          Understanding Rhinoplasty
        </p>

        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2925] mt-3">
          Reshaping the Nose, Restoring Balance
        </h2>

        <div className="w-14 h-0.5 bg-[#D4AF37] mt-5" />

        <p className="text-sm leading-7 text-gray-600 mt-6">
        Rhinoplasty, or nose reshaping or plastic surgery of the nose, is
        a surgical procedure aimed at enhancing the shape, size, and proportion
        of one's nose. It serves to correct structural defects and restore balance 
        to the face, thus improving one's look.Whether it is refining the nasal tip, reducing a hump, or 
        improving symmetry, a nose job will make any person feel more confident and attractive in Nashik.
        </p>

        <p className="text-sm leading-7 text-gray-600 mt-4">
        Based on the necessities, the operation can be performed as open or closed rhinoplasty, allowing for accurate and natural-looking modifications.Aakara Aesthetics provides highly advanced nose lift surgery in Nashik with safe techniques and personalized care to give your profile a beautifully balanced look.
        </p>

      </div>

    </div>
  </div>
</section>

<section className="bg-white border-y border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

    <div className="max-w-3xl mx-auto text-center mb-8">
      <span className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] font-bold text-[#456D30]">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
        Benefits of Treatment
      </span>

      <h2 className="font-serif text-xl sm:text-3xl font-bold text-gray-900 mt-2">
        Benefits of Buccal Fat Pad Reduction in Nashik
      </h2>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
      {benefits.map((benefit, index) => {
        const Icon = benefit.icon;

        return (
          <div
            key={benefit.title}
            className="group rounded-xl border border-gray-200 bg-[#F7F6F1] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-md"
          >
            {/* Number and Icon */}
            <div className="flex items-center gap-2">
              <span className="font-serif text-base font-bold text-[#D4AF37]">
                {String(index + 1).padStart(2, '0')}
              </span>

            </div>

            {/* Benefit Name */}
            <h3 className="font-serif text-sm sm:text-base font-bold text-gray-900 mt-4 leading-snug">
              {benefit.title}
            </h3>

            {/* Benefit Description */}
            <p className="text-[11px] sm:text-xs text-gray-600 leading-[1.6] mt-2">
              {benefit.description}
            </p>
          </div>
        );
      })}
    </div>

  </div>
</section>
            {/* =========================================================
                HOW RHINOPLASTY WORKS
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#1F2925] text-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                            Your Treatment Journey
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3">
                            How Rhinoplasty Works
                        </h2>

                        <p className="text-sm leading-6 text-white/65 mt-4">
                            Every procedure is planned according to your nasal
                            anatomy, facial proportions and individual goals.
                        </p>

                    </div>

                    <div className="mt-12">

                        {procedureSteps.map((step, index) => (

                            <div
                                key={index}
                                className="relative flex gap-5 md:gap-8 pb-9 last:pb-0"
                            >

                                {index !== procedureSteps.length - 1 && (

                                    <div className="absolute left-[19px] top-11 bottom-0 w-px bg-white/15" />

                                )}

                                <div className="relative z-10 w-10 h-10 shrink-0 rounded-full border border-[#D4AF37]/50 bg-[#1F2925] flex items-center justify-center">

                                    <span className="text-xs font-bold text-[#D4AF37]">
                                        {step.number}
                                    </span>

                                </div>

                                <div className="pb-2">

                                    <h3 className="font-serif text-xl font-bold">
                                        {step.title}
                                    </h3>

                                    <p className="text-xs sm:text-sm text-white/65 leading-6 mt-2 max-w-2xl">
                                        {step.text}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* =========================================================
                FUNCTIONAL RHINOPLASTY
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-center">

                        <div>

                            <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">

                                <Wind className="w-6 h-6 text-[#456D30]" />

                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                                Breathing & Function
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Functional Rhinoplasty & Septoplasty
                            </h2>

                        </div>

                        <div>

                            <p className="text-sm leading-7 text-gray-600">

                                If a deviated septum or narrow nasal valve is
                                affecting your breathing, this can be corrected
                                in the same procedure as the cosmetic
                                reshaping.

                            </p>

                            <p className="text-sm leading-7 text-gray-600 mt-4">

                                Functional correction focuses on airflow, so
                                the internal nasal structure is straightened
                                even while the external appearance is refined.
                                Many patients notice easier breathing within a
                                few weeks of healing.

                            </p>

                            <div className="grid sm:grid-cols-2 gap-3 mt-6">

                                <div className="flex items-start gap-3 bg-[#F9F8F3] border border-[#456D30]/10 rounded-xl p-4">

                                    <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                                    <span className="text-xs leading-5 text-gray-600">
                                        Deviated septum correction
                                    </span>

                                </div>

                                <div className="flex items-start gap-3 bg-[#F9F8F3] border border-[#456D30]/10 rounded-xl p-4">

                                    <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                                    <span className="text-xs leading-5 text-gray-600">
                                        Improved nasal airflow
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* =========================================================
                RECOVERY
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                After Your Procedure
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Rhinoplasty Recovery Timeline
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">

                                Recovery varies from patient to patient.
                                Swelling and bruising are generally most
                                noticeable during the first several days and
                                gradually improve. The final nasal shape takes
                                considerably longer to settle.

                            </p>

                            <div className="mt-7 bg-white border border-[#456D30]/10 rounded-2xl p-5">

                                <div className="flex gap-3">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">

                                        Your surgeon will provide personalised
                                        instructions regarding wound care,
                                        medication, activity restrictions,
                                        follow-up visits and returning to
                                        normal activities.

                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="space-y-3">

                            {recoveryTimeline.map((item, index) => (

                                <div
                                    key={index}
                                    className="flex gap-5 items-start bg-white border border-[#456D30]/10 rounded-2xl p-5"
                                >

                                    <div className="w-9 h-9 rounded-full bg-[#456D30] text-white flex items-center justify-center shrink-0">

                                        <span className="text-xs font-bold">
                                            {index + 1}
                                        </span>

                                    </div>

                                    <div>

                                        <h3 className="font-serif font-bold text-base text-gray-900">
                                            {item.title}
                                        </h3>

                                        <p className="text-xs text-gray-600 leading-5 mt-1">
                                            {item.text}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </section>



            {/* =========================================================
                FAQ
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center mb-10">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Frequently Asked Questions
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Rhinoplasty Surgery FAQs
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-2xl mx-auto">

                            Answers to common questions about rhinoplasty,
                            recovery, breathing correction and surgical
                            techniques.

                        </p>

                    </div>

                    <div className="space-y-3">

                        {faqs.map((faq, index) => {

                            const isOpen = openFaq === index;

                            return (

                                <div
                                    key={index}
                                    className={`border rounded-2xl overflow-hidden transition-all ${isOpen
                                        ? "border-[#456D30]/30 bg-[#F9F8F3]"
                                        : "border-gray-200 bg-white"
                                        }`}
                                >

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenFaq(
                                                isOpen ? null : index
                                            )
                                        }
                                        className="w-full flex items-center justify-between gap-4 text-left px-5 py-5"
                                        aria-expanded={isOpen}
                                    >

                                        <span className="font-serif font-bold text-sm sm:text-base text-gray-900">

                                            {faq.question}

                                        </span>

                                        <ChevronDown
                                            className={`w-5 h-5 text-[#456D30] shrink-0 transition-transform ${isOpen
                                                ? "rotate-180"
                                                : ""
                                                }`}
                                        />

                                    </button>

                                    {isOpen && (

                                        <div className="px-5 pb-5">

                                            <p className="text-xs sm:text-sm leading-6 text-gray-600">

                                                {faq.answer}

                                            </p>

                                        </div>

                                    )}

                                </div>

                            );

                        })}

                    </div>

                </div>

            </section>

            {/* =========================================================
                FINAL CTA
            ========================================================== */}

            <section
                id="consultation"
                className="py-16 lg:py-20 bg-[#1F2925]"
            >

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                    <div className="w-14 h-14 mx-auto rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">

                        <Sparkles className="w-6 h-6 text-[#D4AF37]" />

                    </div>

                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold mt-6">
                        Begin Your Rhinoplasty Journey
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">

                        Ready for a More Balanced Profile?

                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">

                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss your nasal shape, breathing concerns
                        and suitable rhinoplasty options.

                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">

                        <a
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 bg-[#456D30] hover:bg-[#36671c] text-white px-7 py-3.5 rounded-full text-sm font-semibold transition-all shadow-lg"
                        >

                            <Calendar className="w-4 h-4 text-[#D4AF37]" />

                            Book Your Consultation

                            <ArrowRight className="w-4 h-4" />

                        </a>

                        <a
                            href="tel:+919890844400"
                            className="inline-flex items-center justify-center gap-2 border border-white/20 hover:bg-white/10 text-white px-7 py-3.5 rounded-full text-sm font-semibold transition-all"
                        >

                            <Phone className="w-4 h-4 text-[#D4AF37]" />

                            Call Aakar Aesthetics

                        </a>

                    </div>

                    <p className="text-[10px] text-white/35 mt-7">

                        Individual results vary. Consultation and clinical
                        assessment are required before treatment.

                    </p>

                </div>

            </section>
            <TreatmentExtras id="rhinoplasty" />
        </main>
        </> 
    );
};

export default Rhinoplasty;