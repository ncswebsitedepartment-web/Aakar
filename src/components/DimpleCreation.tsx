import React, { useState } from "react";
import SEO from "../components/SEO";
import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    Clock3,
    Heart,
    ShieldCheck,
    Sparkles,
    Stethoscope,
    UserRound,
    Calendar,
    Phone,
    Smile,
    CircleDollarSign,
} from "lucide-react";
import dimplecreation from "../assets/Dimple Creation Surgery.jpg (3).jpeg";
import DimpleImage from "../assets/dimplecreationside.webp";
import BenefitsImage1 from "../assets/buccalfatimage1.webp";
import BenefitsImage2 from "../assets/Dimple-Creation-Surgery1.webp"
import TreatmentExtras from "./TreatmentExtras";
const DimpleCreation: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    /* =========================================================
       BENEFITS
    ========================================================== */

    const benefits = [
        {
            icon: Smile,
            title: "Natural-Looking Dimples",
            text: "Creates a subtle cheek dimple that is designed to appear naturally when you smile or talk.",
        },
        {
            icon: UserRound,
            title: "Personalised Placement",
            text: "Dimple position is planned according to your facial landmarks, proportions and preferred appearance.",
        },
        {
            icon: Heart,
            title: "One or Both Cheeks",
            text: "Dimpleplasty can be performed on one cheek or both cheeks depending on your aesthetic goals.",
        },
        {
            icon: ShieldCheck,
            title: "No External Scar",
            text: "The procedure uses a small incision inside the mouth, so there is no visible external cheek incision.",
        },
        {
            icon: Sparkles,
            title: "Day-Care Procedure",
            text: "The procedure is generally performed under local anaesthesia and you can return home the same day.",
        },
        {
            icon: Stethoscope,
            title: "Personalised Surgical Care",
            text: "Dr. Kiran Nerkar plans the procedure according to your facial anatomy and desired dimple position.",
        },
    ];

    /* =========================================================
       PROCEDURE STEPS
    ========================================================== */

    const procedureSteps = [
        {
            number: "01",
            title: "Consultation & Dimple Planning",
            text: "Performed as a day-care procedure under local anaesthesia; you go home within about an hour.",
        },
        {
            number: "02",
            title: "Position Marking",
            text: "The dimple position is marked with you in front of a mirror, or by Dr. Nerkar using facial landmarks if you're undecided.",
        },
        {
            number: "03",
            title: "Local Anaesthesia",
            text: "A tiny internal incision is made inside the mouth — no marks on the outer cheek skin.",
        },
        {
            number: "04",
            title: "Internal Incision",
            text: "A dissolvable suture creates a small tether between the inner cheek muscle and the skin, forming the dimple.",
        },
        {
            number: "05",
            title: "Dimple Creation",
            text: "Internal sutures are removed after about a week.",
        },
        // {
        //     number: "06",
        //     title: "Follow-Up",
        //     text: "Internal sutures are typically reviewed and removed at follow-up after approximately one week, depending on the healing process.",
        // },
    ];

    /* =========================================================
       RECOVERY TIMELINE
    ========================================================== */

    const recoveryTimeline = [
        {
            title: "Same Day",
            text: "Return home after roughly an hour. Mild cheek swelling is expected.",
        },
        {
            title: "Day 1–3",
            text: "A soft diet and mouthwash rinses are generally recommended. Cold packs can help reduce swelling.",
        },
        {
            title: "Day 2–3",
            text: "Most patients can resume work or school, depending on their comfort and swelling.",
        },
        {
            title: "Week 1",
            text: "Internal sutures are reviewed and removed at the follow-up appointment when appropriate.",
        },
        {
            title: "Week 2–4",
            text: "The dimple gradually settles into a more natural animation-only appearance, becoming less visible at rest.",
        },
    ];

    /* =========================================================
       RISKS
    ========================================================== */

    const risks = [
        "Temporary swelling or soreness",
        "Mild internal scarring",
        "Possible asymmetry between the cheeks",
        "A dimple that looks more prominent at rest during early healing",
        "An unsatisfactory final appearance, although uncommon",
        "Reversal can be difficult if you later change your mind",
    ];

    /* =========================================================
       FAQS
    ========================================================== */

    const faqs = [
        {
            question: "Is dimple creation surgery permanent?",
            answer:
                "Yes, in most cases the dimple effect is permanent, though reversal is difficult and is not always fully successful. The decision and dimple placement should therefore be considered carefully before surgery.",
        },
        {
            question: "Does dimpleplasty hurt?",
            answer:
                "The procedure is performed under local anaesthesia, so you should not feel pain during surgery. Mild soreness for a few days afterward is normal and can generally be managed with routine pain relief.",
        },
        {
            question: "Will the dimple look natural?",
            answer:
                "Yes. With appropriate placement and healing, the dimple is designed to appear mainly during smiling or talking rather than being deeply visible at rest. This natural-looking effect is the goal of the procedure.",
        },
        {
            question: "How long is the recovery?",
            answer:
                "Most people can return to normal activities within about 2 days. The dimple may initially be visible even when the face is at rest, but it generally settles into a more natural appearance over approximately 2–4 weeks.",
        },
        {
            question: "Can I choose where my dimple appears?",
            answer:
                "Yes. You can mark your preferred position in front of a mirror, or Dr. Kiran Nerkar can suggest a flattering and symmetric position based on your facial landmarks and proportions.",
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
        <SEO page="dimpleCreation" />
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

            <section className="relative   bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f] overflow-hidden">

                <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl" />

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
                            Dimple Creation
                        </span>

                    </div>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">

                        {/* HERO CONTENT */}

                        <div>

                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">

                                <Smile className="w-3.5 h-3.5 text-[#D4AF37]" />

                                Facial Aesthetics

                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-[#fff]">

                                Dimple Creation Surgery

                                <span className="block text-[#456D30] mt-1">
                                    (Dimpleplasty) in Nashik
                                </span>

                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#9A7620]">
                                Smile. Define. Personalise.
                            </p>

                            {/* <p className="mt-6 text-sm sm:text-base leading-7 text-gray-600 max-w-2xl">

                                Dimple creation surgery, also called
                                dimpleplasty, recreates the natural tethering
                                effect that forms cheek dimples, creating
                                natural-looking dimples on one or both cheeks.

                            </p> */}

                            {/* Hero Stats */}

                            <div className="grid grid-cols-3 gap-3 mt-3 max-w-xl">

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">

                                    <Clock3 className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        ~1 Hour
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Day-care procedure
                                    </p>

                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        No External Scar
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Internal incision
                                    </p>

                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">

                                    <Smile className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Natural
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Smile-activated result
                                    </p>

                                </div>

                            </div>

                            {/* CTA */}

                            <div className="flex flex-col sm:flex-row gap-3 mt-3">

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

                        {/* HERO IMAGE */}

                        <div className="relative">

                            <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-[2rem] blur-2xl" />

                            <div className="relative bg-white rounded-[1.5rem] p-3 border border-[#456D30]/15 shadow-xl">

                                <div className="overflow-hidden rounded-[1.1rem] aspect-[4/3.5]">

                                    <img
                                        src={dimplecreation}
                                        alt="Dimple Creation Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />

                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">

                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Dimple Creation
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

    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

      {/* LEFT SIDE - CONTENT */}
      <div className="lg:col-span-7">

        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
          Understanding Dimpleplasty
        </p>

        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2925] mt-3">
          What Is Dimple Creation Surgery?
        </h2>

        <div className="w-14 h-0.5 bg-[#D4AF37] mt-5" />

        <p className="text-sm leading-7 text-gray-600 mt-6">
          Cheek dimples are often regarded as a sign of charm and
          attractiveness, enhancing facial beauty and expressions.
          While some people are born with dimples, others can explore
          cosmetic procedures to create them. Dimples may appear on
          one or both cheeks and can be desired by people of any gender.
          Their natural formation is associated with variations in
          facial muscle anatomy, particularly the zygomaticus major.
        </p>

        <p className="text-sm leading-7 text-gray-600 mt-4">
          These anatomical variations can create a tethering effect
          between the skin and underlying tissue, producing a dimple
          when smiling. Dimple creation surgery, also known as
          dimpleplasty, uses a small internal incision to create this
          effect. The procedure is generally performed under local
          anaesthesia and often takes less than an hour. At Aakar
          Aesthetics, Nashik, Dr. Kiran Nerkar assesses facial anatomy
          and aesthetic goals to plan an individualised treatment.
          Results and recovery vary from person to person.
        </p>

      </div>

      {/* RIGHT SIDE - IMAGE */}
      <div className="lg:col-span-5">
        <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-lg">

          <img
            src={DimpleImage}
            alt="Dimple creation surgery and cheek dimple aesthetics at Aakar Aesthetics, Nashik"
            className="w-full h-[280px] sm:h-[360px] lg:h-[460px] object-cover"
            loading="lazy"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#182124]/60 via-transparent to-transparent" />

          {/* Image Caption */}
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#D4AF37]">
              Aakar Aesthetics • Nashik
            </span>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-2">
              A Natural-Looking Smile
            </h3>

            <p className="text-xs text-white/80 mt-2 leading-5">
              Personalised dimple creation based on individual facial anatomy.
            </p>
          </div>

        </div>
      </div>

    </div>

  </div>
</section>


<section className="relative overflow-hidden border-y border-gray-200 bg-[#F7FFF3]">

  {/* Decorative Background */}
  <div
    className="absolute inset-0 pointer-events-none opacity-40"
    style={{
      backgroundImage: `
        linear-gradient(60deg, transparent 48%, #DDF3D4 49%, #DDF3D4 50%, transparent 51%),
        linear-gradient(-60deg, transparent 48%, #DDF3D4 49%, #DDF3D4 50%, transparent 51%)
      `,
      backgroundSize: "180px 180px"
    }}
  />

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

    {/* Section Heading */}
    <div className="max-w-3xl mx-auto text-center mb-10">
      <span className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] font-bold text-[#456D30]">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
        Facial Contouring Gallery
      </span>

      <h2 className="font-serif text-xl sm:text-3xl font-bold text-gray-900 mt-2">
        Buccal Fat Pad Reduction in Nashik
      </h2>
    </div>

    {/* Asymmetric Image Layout */}
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 lg:gap-10 items-center max-w-6xl mx-auto">

      {/* Large Image - Left */}
      <div className="md:col-span-5">
        <div className="group rounded-lg overflow-hidden border border-[#8BD45E] bg-white p-2 shadow-sm transition-shadow duration-300 hover:shadow-lg">
          <div className="aspect-[4/3] overflow-hidden rounded-md">
            <img
              src={BenefitsImage1}
              alt="Buccal fat pad reduction illustration"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>

      {/* Small Image - Right */}
      <div className="md:col-span-7 md:pl-2 lg:pl-6">
        <div className="group max-w-xl mx-auto rounded-lg overflow-hidden border border-[#8BD45E] bg-white p-1.5 shadow-sm transition-shadow duration-300 hover:shadow-lg">
          <div className="aspect-[4/2] overflow-hidden rounded-md">
            <img
              src={BenefitsImage2}
              alt="Facial contouring reference illustration"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>

    </div>
  </div>
</section>


            {/* =========================================================
                PROCEDURE
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#1F2925] text-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                            Your Treatment Journey
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3">
                            How Dimple Creation Surgery Works
                        </h2>

                        <p className="text-sm leading-6 text-white/65 mt-4">
                            Dimpleplasty is a relatively small day-care
                            procedure planned according to your facial anatomy
                            and desired dimple position.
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

                                    {/* <h3 className="font-serif text-xl font-bold">
                                        {step.title}
                                    </h3> */}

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
                WHAT TO EXPECT
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-3xl p-8 sm:p-10">

                        <div className="flex flex-col sm:flex-row gap-6">

                            <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#456D30]/10 flex items-center justify-center">

                                <Smile className="w-7 h-7 text-[#456D30]" />

                            </div>

                            <div>

                                <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                    After Surgery
                                </p>

                                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-2">
                                    What to Expect After Dimpleplasty
                                </h2>

                                <p className="text-sm leading-7 text-gray-600 mt-5">

                                    Initially, the dimple may be visible even
                                    at rest ("static"), which can look slightly
                                    unnatural during the first couple of weeks.

                                </p>

                                <p className="text-sm leading-7 text-gray-600 mt-4">

                                    As healing progresses, the tethering settles
                                    so the dimple becomes less noticeable at
                                    rest and appears more naturally when you
                                    smile or talk — the appearance most patients
                                    want.

                                </p>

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
                                Dimpleplasty Recovery Timeline
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">

                                Recovery is generally short because dimpleplasty
                                is a relatively small procedure. Some swelling
                                and soreness are expected during the first few
                                days.

                            </p>

                            <div className="mt-7 bg-white border border-[#456D30]/10 rounded-2xl p-5">

                                <div className="flex gap-3">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">

                                        Follow your surgeon's instructions about
                                        oral hygiene, diet, medication,
                                        activity and follow-up care.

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
                RISKS & LIMITATIONS
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-3xl mx-auto mb-10">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Important Considerations
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Risks & Limitations
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-5">

                            Dimpleplasty is generally considered a low-risk
                            cosmetic procedure, but as with any surgery, there
                            are potential limitations and complications.

                        </p>

                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">

                        {risks.map((risk, index) => (

                            <div
                                key={index}
                                className="flex gap-3 bg-[#F9F8F3] border border-[#456D30]/10 rounded-xl p-4"
                            >

                                <CheckCircle2 className="w-5 h-5 text-[#456D30] shrink-0 mt-0.5" />

                                <p className="text-xs sm:text-sm leading-6 text-gray-600">
                                    {risk}
                                </p>

                            </div>

                        ))}

                    </div>

                    <div className="mt-7 bg-[#1F2925] rounded-2xl p-6 text-center">

                        <p className="text-xs sm:text-sm leading-6 text-white/70">

                            Because reversal can be difficult, it is important
                            to be certain about wanting dimples and their chosen
                            position before proceeding. Dr. Kiran Nerkar will
                            discuss the expected result and placement during
                            your consultation.

                        </p>

                    </div>

                </div>

            </section>


            {/* =========================================================
                COST
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="bg-white border border-[#456D30]/10 rounded-3xl p-8 sm:p-10 text-center shadow-sm">

                        <div className="w-12 h-12 mx-auto rounded-full bg-[#456D30]/10 flex items-center justify-center">

                            <CircleDollarSign className="w-6 h-6 text-[#456D30]" />

                        </div>

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                            Dimpleplasty in Nashik
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Cost of Dimple Creation Surgery
                        </h2>

                        <div className="mt-6">

                            <span className="font-serif text-4xl sm:text-5xl font-bold text-[#456D30]">
                                ₹25,000 – ₹35,000
                            </span>

                        </div>

                        <p className="text-sm leading-7 text-gray-600 max-w-3xl mx-auto mt-5">

                            Dimpleplasty typically costs between ₹25,000 and
                            ₹35,000 in Nashik, depending on whether one or both
                            cheeks are treated and other treatment-related
                            factors.

                        </p>

                        <p className="text-xs leading-6 text-gray-500 max-w-2xl mx-auto mt-3">

                            As a cosmetic procedure, it is generally not covered
                            by medical insurance. Please confirm current pricing
                            with the clinic before publishing or booking.

                        </p>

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
                            Dimple Creation FAQs
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-2xl mx-auto">

                            Answers to common questions about dimpleplasty,
                            recovery, dimple placement and results.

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

                        <Smile className="w-6 h-6 text-[#D4AF37]" />

                    </div>

                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold mt-6">
                        Create Your Signature Smile
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                        Ready for Natural-Looking Dimples?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">

                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss your preferred dimple position,
                        facial proportions and suitable treatment approach.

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
            
          <TreatmentExtras id="dimple" />
        </main>
            </> 
    );
};

export default DimpleCreation;