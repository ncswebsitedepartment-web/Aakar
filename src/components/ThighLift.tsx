import React, { useState } from "react";
import SEO from "../components/SEO";
import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    Heart,
    ShieldCheck,
    Sparkles,
    Stethoscope,
    Calendar,
    Phone,
    Activity,
    Scissors,
    Syringe ,
    Hospital ,
    HeartPulse ,
    Clock 
} from "lucide-react";
import thighlift from "../assets/thigh-lift.png";
import TreatmentExtras from "./TreatmentExtras";
const ThighLift = () => {
    const [openFaq, setOpenFaq] = useState(0);

    /* =========================================================
       PROCEDURE BENEFITS
    ========================================================== */
    const thighLiftDetails = [
        {
          number: "01",
          title: "Type of Anesthesia",
          icon: Syringe,
          description:
            "Thigh lift surgery is typically performed under general anesthesia to ensure patient comfort throughout the procedure.",
          points: [
            "General anesthesia is commonly used.",
            "The anesthesia plan is tailored to your health and surgical needs.",
          ],
        },
        {
          number: "02",
          title: "Where Will the Surgery Be Performed?",
          icon: Hospital,
          description:
            "A thigh lift usually is done in a hospital as outpatient surgery. You must be driven to and from the hospital by a friend or family member. If you are combining a thighlift with another body contouring procedure, you probably will stay one or two nights in the hospital.",
          points: [
            "Arrange for a friend or family member to drive you home.",
          ],
        },
        {
          number: "03",
          title: "Immediate Postoperative Recovery",
          icon: HeartPulse,
          description:
            "In most cases, patients may experience pain in the thighs for the first 24 to 48 hours, and compressive wraps are placed on the thighs",
          points: [
            "Follow your surgeon's pain-management instructions.",
            "Wear compression garments as directed.",
          ],
        },
        {
          number: "04",
          title: "Short-term Recovery",
          icon: Clock,
          description:
            "In most cases, patients will be able to go out in public in four to five days. You should keep your legs elevated as much as possible for the first week after surgery. Showering is permitted within the first several days. Vigorous physical activity is limited for four weeks following surgery. As you become more active, you may notice some swelling in your ankles.",
          points: [
            "Elevate your legs when advised, especially during the first week.",
            "Showering depends on your wound-care instructions.",
            "Avoid vigorous exercise until your surgeon clears you.",
          ],
        },
        {
          number: "05",
          title: "Risks and Safety",
          icon: ShieldCheck,
          description:
            "A thigh lift is an advanced fat reduction surgical procedure that reshapes and tightens the upper thighs through the removal of loose skin, improving firmness. It is considered a major cosmetic surgery that may potentially leave a permanent scar, but results in smoother and firmer skin.Although it does not deal with loose skin in the calves, it greatly improves the general contour and proportion of the legs. Some temporary swelling or mild discomfort may be experienced after the surgery but generally resolves with good post-operative care.At Aakar Aesthetics, Nashik, every thigh lift is done with precision and safety by Dr. Kiran Nerkar, who provides personalized results and explains all the possible risks and guidelines of recovery during your consultation.",
          points: [
            "Possible risks include bleeding, infection, fluid accumulation, poor wound healing and changes in sensation.",
            "Swelling and discomfort generally improve during recovery.",
            "Dr. Kiran Nerkar will discuss individual risks and aftercare during your consultation.",
          ],
        },
        {
          number: "06",
          title: "Anticipated Results",
          icon: Sparkles,
          description:
            "Thigh lift usually produces a tightened and more youthful and attractive appearance to the inner thigh. The permanent scar may stay thick and red, but tends to fade over time and reaches its final appearance over 12 to 18 months.",
          points: [
            "Scars are permanent but often fade gradually over time.",
            "Scar maturation may take 12–18 months or longer.",
            "Final results depend on healing, skin quality and the surgical technique used.",
          ],
        },
      ];
      const benefits = [
        {
          icon: ShieldCheck,
          title: "Discreet Incisions",
        },
        {
          icon: Sparkles,
          title: "A Younger-Looking Appearance",
        },
      ];
    /* =========================================================
       PROCEDURE STEPS
    ========================================================== */

    const procedureSteps = [
        {
            number: "01",
            title: "Consultation & Assessment",
            text: "Generally takes 2 hours.",
        },
        {
            number: "02",
            title: "Anaesthesia",
            text: "Performed under general anesthesia.",
        },
        {
            number: "03",
            title: "Liposuction When Required",
            text: "Begins with liposuction then followed by removal of excess skin.",
        },

    ];

    /* =========================================================
       COMMON TREATMENT AREAS
    ========================================================== */

    const treatmentAreas = [
        "Smoking cessation",
        "Medications to avoid",
        "When to take your prescribed medications",
        "Proper washing techniques",
        "Restrictions regarding eating and drinking the night before surgery",
    ];

    /* =========================================================
       CANDIDATE CRITERIA
    ========================================================== */

    const candidateCriteria = [
        "Your blood pressure",
        "Bleeding tendencies",
        "History of adverse scar formation after previous surgeries",
    ];

    /* =========================================================
       RECOVERY
    ========================================================== */

    const recoveryTimeline = [
        {
            title: "Day 1–2",
            text: "pain and swelling are typical; compression wraps applied.",
        },
        {
            title: "Day 4–5",
            text: "most patients can go out in public.",
        },
        {
            title: "Week 1",
            text: "legs kept elevated as much as possible; showering usually permitted within a few days.",
        },
        {
            title: "Week 4",
            text: "vigorous activity restrictions lifted.",
        },
        {
            title: "Month 12–18",
            text: "scar reaches its final, faded appearance.",
        },
    ];

    /* =========================================================
       FAQ
    ========================================================== */

    const faqs = [
        {
            question: "Will there be visible scarring after a thigh lift?",
            answer:
                "Yes. A thigh lift leaves a permanent scar. Dr. Kiran Nerkar positions the incisions to be as discreet as possible, commonly along the groin crease or inner thigh. The scar generally fades significantly as it matures over approximately 12–18 months.",
        },
        {
            question: "How long is the recovery after a thigh lift?",
            answer:
                "Many patients can go out in public within approximately 4–5 days and return to routine activities within around 10–14 days. Full recovery, including a gradual return to exercise, typically takes around 4–6 weeks, although individual recovery varies.",
        },
        {
            question: "Is a thigh lift the same as liposuction?",
            answer:
                "No. Liposuction removes excess fat but does not remove loose skin. A thigh lift removes excess skin and tightens the remaining tissue. Liposuction may be combined with a thigh lift when excess fat is also contributing to the thigh contour.",
        },
        {
            question: "Who is a good candidate for a thigh lift?",
            answer:
                "A good candidate is generally at a stable, healthy weight and has loose or sagging thigh skin, commonly following significant weight loss or aging. Candidates should be in good general health, have realistic expectations and understand that the procedure leaves a permanent but strategically positioned scar.",
        },
        {
            question: "Can a thigh lift be combined with other body-contouring procedures?",
            answer:
                "Yes. A thigh lift can be combined with liposuction and may form part of a broader body-contouring plan. Depending on your health and treatment goals, procedures such as a tummy tuck or arm lift may also be considered as part of a staged or combined treatment plan.",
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
        <SEO page="thighliftsurgery" />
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

                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                        <span className="hover:text-[#456D30] cursor-pointer">
                            Home
                        </span>

                        <span>/</span>

                        <span className="hover:text-[#456D30] cursor-pointer">
                            Treatments
                        </span>

                        <span>/</span>

                        <span className="text-[#D4AF37] font-medium">
                            Thigh Lift
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">

                        {/* HERO CONTENT */}

                        <div>
                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />

                                Body Contouring & Aesthetic Surgery
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-[#fff]">
                                Thigh Lift Surgery

                                <span className="block text-[#456D30] mt-2">
                                    (Thighplasty) in Nashik
                                </span>
                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#9A7620]">
                                Firm. Reshape. Refine.
                            </p>

                            <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl">
                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Scissors className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Skin
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Removal
                                    </p>
                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <ShieldCheck className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Contour
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Refinement
                                    </p>
                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Activity className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Firm
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Thighs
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

                        {/* HERO IMAGE */}

                        <div className="relative">
                            <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-[2rem] blur-2xl" />

                            <div className="relative bg-white rounded-[1.5rem] p-3 border border-[#456D30]/15 shadow-xl">
                                <div className="overflow-hidden rounded-[1.1rem] aspect-[3/2.5]">
                                    <img
                                        src={thighlift}
                                        alt="Thigh Lift Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Thigh Lift Care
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
    BENEFITS
========================================================== */}

            {/* =========================================================
                INTRODUCTION
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Understanding Thigh Lift Surgery
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                        Thigh Lift Surgery in Nashik
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        With age and the action of gravity, the skin of the thighs starts to sag and lose its firmness and elasticity. In most cases, when people exercise regularly and lose weight, the skin of the thighs does not get toned automatically and instead remains loose. Thigh lift surgery, also called thighplasty, is a fat reduction treatment that effectively reshapes and firms the thighs by removing excessive skin and enhancing contours.The result is smoother, firmer, and more youthful-looking thighs. At Aakar Aesthetics, we offer advanced thigh lift surgery in Nashik that combines precision with safety and personalization to help you achieve well-defined legs and enhanced body proportions that are long-lasting.
                        </p>

                    </div>
                </div>
            </section>

            
<section className="bg-[#F9F8F3] py-14 sm:py-16 lg:py-20">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

    {/* Section Heading */}
    <div className="mx-auto max-w-3xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#456D30]/15 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#456D30]">
        <Sparkles className="h-4 w-4 text-[#D4AF37]" />
        Benefits of Thigh Lift Surgery
      </span>

      <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-[#1F2925] sm:text-4xl lg:text-3xl">
        Benefits of a Thigh Lift
      </h2>

      <div className="mx-auto mt-5 h-0.5 w-16 bg-[#D4AF37]" />
    </div>

    {/* Benefit Cards */}
    <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
      {benefits.map((benefit, index) => {
        const Icon = benefit.icon;

        return (
          <article
            key={benefit.title}
            className="group relative overflow-hidden rounded-2xl border border-[#456D30]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-xl sm:p-9"
          >
            {/* Decorative Number */}
            <span className="absolute right-6 top-4 font-serif text-5xl font-bold text-[#456D30]/[0.07]">
              0{index + 1}
            </span>

            {/* Icon */}
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#456D30]/10 transition-colors duration-300 group-hover:bg-[#456D30]">
              <Icon className="h-6 w-6 text-[#456D30] transition-colors duration-300 group-hover:text-white" />
            </div>

{/* Content */}
<h3 className="mt-6 font-serif text-lg font-bold text-[#1F2925] sm:text-xl">
  {benefit.title}
</h3>
            {/* Bottom Accent */}
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
          </article>
        );
      })}
    </div>

  </div>
</section>
            {/* =========================================================
                HOW PROCEDURE WORKS
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#1F2925] text-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                            Your Treatment Journey
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3">
                            How a Thigh Lift Works
                        </h2>

                        <p className="text-sm leading-6 text-white/65 mt-4">
                            Every thigh lift is planned according to the amount
                            of excess skin, fat distribution, skin quality and
                            your desired contour.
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
                    <div className="mt-7 bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-5">
                                <div className="flex gap-3">
                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                    Patients of any age with loose skin on the thighs may be candidates for this procedure.
                                    </p>
                                </div>
                            </div>
                </div>
                
            </section>

            {/* =========================================================
                TREATMENT AREAS
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-center">

                        <div>
                            <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                                <Activity className="w-6 h-6 text-[#456D30]" />
                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                            Before the Procedure
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Before the Procedure
                            </h2>
                        </div>

                        <div>
                            <p className="text-sm leading-7 text-gray-600">
                            Dr. Kiran Nerkar Sir will perform a comprehensive evaluation of your thighs, including any limitations in range of motion or previous injuries or surgeries. You will receive specific guidelines about preparing for surgery including:
                            </p>

                            <div className="grid sm:grid-cols-2 gap-3 mt-6">
                                {treatmentAreas.map((area, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 bg-[#F9F8F3] border border-[#456D30]/10 rounded-xl p-4"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                                        <span className="text-xs leading-5 text-gray-600">
                                            {area}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================
                CANDIDATE
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

                        <div>
                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Procedure
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Procedure Details
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                            During your consultation, Dr. Kiran Nerkar will listen to your concerns about excess thigh skin and discuss your desired results. As part of a personalized fat reduction treatment plan, he will explain the thigh lift surgery process, show possible scar placements on your body using a medical skin marker, and recommend the most suitable technique for your body type to achieve smooth, contoured thighs.
                            </p>
                        </div>

                        <div className="space-y-3">
                            {candidateCriteria.map((criterion, index) => (
                                <div
                                    key={index}
                                    className="flex gap-4 items-start bg-white border border-[#456D30]/10 rounded-2xl p-5"
                                >
                                    <div className="w-9 h-9 rounded-full bg-[#456D30] text-white flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>

                                    <p className="text-xs sm:text-sm text-gray-600 leading-6">
                                        {criterion}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[#F9F8F3] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#456D30]/15 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#456D30]">
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            Your Treatment Journey
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-[#1F2925] sm:text-4xl lg:text-5xl">
            Thigh Lift Surgery
            <span className="mt-2 block text-[#456D30]">
              Recovery, Safety & Results
            </span>
          </h2>

          <div className="mx-auto mt-5 h-0.5 w-16 bg-[#D4AF37]" />

          <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
            Understand what to expect before, during and after thigh lift
            surgery at Aakar Aesthetics, Nashik, with personalised care
            from Dr. Kiran Nerkar.
          </p>
        </div>

        {/* Information Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {thighLiftDetails.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group relative overflow-hidden rounded-2xl border border-[#456D30]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-xl sm:p-7"
              >
                {/* Decorative Number */}
                <span className="absolute right-5 top-4 font-serif text-4xl font-bold text-[#456D30]/[0.07]">
                  {item.number}
                </span>

                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#456D30]/10 transition-colors duration-300 group-hover:bg-[#456D30]">
                  <Icon className="h-5 w-5 text-[#456D30] transition-colors group-hover:text-white" />
                </div>

                {/* Card Content */}
                <h3 className="mt-5 font-serif text-xl font-bold leading-snug text-[#1F2925]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>

                {/* Key Points */}
                <ul className="mt-5 space-y-3 border-t border-gray-100 pt-5">
                  {item.points.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#456D30]" />

                      <span className="text-xs leading-6 text-gray-600 sm:text-sm">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </article>
            );
          })}
        </div>

        {/* Consultation CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#1F2925] p-6 sm:flex-row sm:p-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Personalised Surgical Care
            </p>

            <h3 className="mt-2 font-serif text-xl font-bold text-white sm:text-2xl">
              Considering a Thigh Lift?
            </h3>

            <p className="mt-2 max-w-xl text-sm leading-6 text-white/65">
              Discuss your goals, surgical options, recovery and expected
              results with Dr. Kiran Nerkar.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#456D30] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#365725]"
          >
            Book Consultation
            <CheckCircle2 className="h-4 w-4 text-[#D4AF37]" />
          </a>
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
                            Thigh Lift Surgery FAQs
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-2xl mx-auto">
                            Answers to common questions about thighplasty,
                            scarring, recovery, candidacy and combining
                            procedures.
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
                                            className={`w-5 h-5 text-[#456D30] shrink-0 transition-transform ${isOpen ? "rotate-180" : ""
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
                        Begin Your Body Contouring Journey
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                        Ready for Firmer, More Defined Thighs?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss your thigh skin laxity, incision
                        options, recovery and whether thigh lift surgery is
                        right for you.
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
            <TreatmentExtras id="thighlift" />
        </main>
        
    </> 
    );
};

export default ThighLift;