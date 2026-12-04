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
} from "lucide-react";
import armlift from "../assets/Arm Lift.webp"
import { TreatmentSeo } from "../data/treatmentSeo";
import TreatmentExtras from "./TreatmentExtras";
const ArmLift = () => {
    const [openFaq, setOpenFaq] = useState(0);

    /* =========================================================
       BENEFITS
    ========================================================== */

    const benefits = [
        {
            icon: Scissors,
            title: "Removes Excess Skin",
            text: "Arm lift surgery removes loose, sagging skin from the upper arms that may not improve with exercise or weight management alone.",
        },
        {
            icon: Activity,
            title: "Improves Arm Contour",
            text: "Brachioplasty reshapes and firms the upper arms to create a smoother and more proportionate arm contour.",
        },
        {
            icon: Heart,
            title: "Addresses Skin Laxity",
            text: "Unlike liposuction alone, an arm lift specifically removes excess skin when skin laxity is the primary concern.",
        },
        {
            icon: Sparkles,
            title: "Can Be Combined With Liposuction",
            text: "Liposuction may be used when appropriate to remove excess fat and further refine the shape of the upper arm.",
        },
        {
            icon: ShieldCheck,
            title: "Careful Surgical Planning",
            text: "Dr. Kiran Nerkar plans the incision and surgical approach according to the amount of excess skin and individual arm anatomy.",
        },
        {
            icon: Stethoscope,
            title: "Personalised Treatment",
            text: "Your treatment plan is tailored to your skin quality, fat distribution, health, anatomy and aesthetic goals.",
        },
    ];

    /* =========================================================
       ARM LIFT VS LIPOSUCTION
    ========================================================== */

    const comparison = [
        {
            title: "Arm Liposuction",
            points: [
                "Removes excess fat",
                "Best when skin has good elasticity",
                "Skin is expected to retract naturally",
                "Does not remove significant loose skin",
            ],
        },
        {
            title: "Arm Lift / Brachioplasty",
            points: [
                "Removes excess loose skin",
                "Appropriate when skin is sagging or hanging",
                "May be combined with liposuction",
                "Creates a firmer, more defined upper-arm contour",
            ],
        },
    ];

    /* =========================================================
       PROCEDURE STEPS
    ========================================================== */

    const procedureSteps = [
        {
            number: "01",
            title: "Consultation & Assessment",
            text: "Performed under sedation with local anaesthesia, or general anaesthesia, depending on the extent of correction needed.",
        },
        {
            number: "02",
            title: "Anaesthesia",
            text: "Incisions are placed on the inner or back side of the upper arm, with length depending on how much skin needs removal.",
        },
        {
            number: "03",
            title: "Liposuction When Required",
            text: "Underlying tissue is tightened and secured; liposuction may be used to refine contour.",
        },
        {
            number: "04",
            title: "Skin & Tissue Tightening",
            text: "Excess skin is trimmed away and incisions closed with sutures or surgical tape.",
        },
        
    ];

    /* =========================================================
       PREPARING FOR SURGERY
    ========================================================== */

    const preparationSteps = [
        "Medical history review and physical exam, with photos for planning.",
        "Stop smoking before surgery and during recovery.",
        "Avoid aspirin, anti-inflammatory drugs, and herbal supplements that increase bleeding risk.",
        "Arrange for someone to drive you home and stay with you as recovery begins.",
    ];

    /* =========================================================
       RECOVERY
    ========================================================== */

    const recoveryTimeline = [
        {
            title: "Day 1–2",
            text: "arms wrapped in elastic bandages; drainage tubes (if used) checked by the care team.",
        },
        {
            title: "Week 1",
            text: "light activity resumes; avoid lifting arms above shoulder level.",
        },
        {
            title: "Week 4-8",
            text: "gradually resume physical/athletic activity that could stretch the incision.",
        },
    
        {
            title: "Compression",
            text: "Compression sleeve typically worn for a few weeks to manage swelling.",
        },
    ];

    /* =========================================================
       FAQ
    ========================================================== */

    const faqs = [
        {
            question:
                "What's the difference between an arm lift and arm liposuction?",
            answer:
                "Liposuction removes excess fat and works best when the skin still has enough elasticity to retract afterward. An arm lift surgically removes excess loose skin and is more appropriate when sagging skin, rather than fat alone, is the main concern.",
        },
        {
            question: "Will there be visible scarring after an arm lift?",
            answer:
                "Yes. A scar along the inner or back side of the upper arm is a permanent part of an arm lift. Dr. Kiran Nerkar plans the incision to minimise its visibility where possible. Post-surgical scar treatments may also help improve the appearance of a mature scar.",
        },
        {
            question: "How long is recovery after an arm lift?",
            answer:
                "Most patients can resume light activities within approximately one week. Full recovery, including a gradual return to exercise and more strenuous activity, typically takes around 4–6 weeks, although recovery varies between individuals.",
        },
        {
            question: "Are arm lift results permanent?",
            answer:
                "Arm lift results are long-lasting when body weight remains relatively stable. However, natural aging and significant future weight changes can gradually affect skin firmness and arm contour.",
        },
        {
            question: "What does arm lift surgery cost in Nashik?",
            answer:
                "Arm lift surgery in Nashik may typically range from approximately ₹70,000 to ₹1,20,000 depending on the extent of skin removal, surgical requirements and whether liposuction is combined. Dr. Kiran Nerkar provides a personalised estimate after consultation.",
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
     <SEO page="armlift" />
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

                        <span className="text-[#456D30] font-medium">
                            Arm Lift
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">

                        {/* HERO CONTENT */}

                        <div>
                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />

                                Body Contouring & Aesthetic Surgery
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-[#D4AF37]">
                                Arm Lift Surgery

                                <span className="block text-[#fff] mt-2">
                                    (Brachioplasty) in Nashik
                                </span>
                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#9A7620]">
                                Firm. Reshape. Refine.
                            </p>

                            {/* Stats */}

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
                                        Arm
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Contouring
                                    </p>
                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Activity className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Firm
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Upper Arms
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
                                        src={armlift}
                                        alt="Arm Lift Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />

                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">

                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Arm Lift Care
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

            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-4xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Understanding Arm Lift Surgery
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                        Arm Lift Surgery in Nashik
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        A lot of people have got excess and stubborn fat deposits on their arms. This can be a result of rapid weight loss, aging or hereditary. It often leads to low self-esteem and negative body image issues in people. These fat deposits are stubborn and cannot be gotten rid of by exercising and dieting An arm lift plastic surgery is suited for such people. It is also known as brachioplasty and removes excess fat from the arms.
                        </p>

                        {/* <p className="text-sm leading-7 text-gray-600 mt-4">
                            Arm lift surgery, also known as brachioplasty,
                            removes excess skin and tightens the remaining
                            tissues to create a smoother and firmer upper-arm
                            contour. Liposuction may be added when excess fat is
                            also contributing to the shape of the arms.
                        </p> */}

                        {/* <p className="text-sm leading-7 text-gray-600 mt-4">
                            Dr. Kiran Nerkar assesses skin quality and arm
                            anatomy during consultation to determine whether
                            liposuction, an arm lift or a combination of both is
                            appropriate.
                        </p> */}

                    </div>
                </div>
            </section>

            {/* =========================================================
                ARM LIFT VS LIPOSUCTION
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-3xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Choosing The Right Approach
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Arm Lift vs Arm Liposuction
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                            The right procedure depends primarily on whether
                            the main concern is excess fat, loose skin or a
                            combination of both.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-5 mt-10">

                        {comparison.map((item, index) => (

                            <div
                                key={index}
                                className="bg-white border border-[#456D30]/10 rounded-2xl p-7 shadow-sm"
                            >

                                <div className="w-11 h-11 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                                    {index === 0 ? (
                                        <Activity className="w-5 h-5 text-[#456D30]" />
                                    ) : (
                                        <Scissors className="w-5 h-5 text-[#456D30]" />
                                    )}
                                </div>

                                <h3 className="font-serif text-xl font-bold text-gray-900 mt-5">
                                    {item.title}
                                </h3>

                                <div className="space-y-3 mt-5">

                                    {item.points.map((point, pointIndex) => (

                                        <div
                                            key={pointIndex}
                                            className="flex items-start gap-3"
                                        >

                                            <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                                            <span className="text-xs leading-5 text-gray-600">
                                                {point}
                                            </span>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="max-w-4xl mx-auto mt-6 bg-white border border-[#456D30]/10 rounded-2xl p-5">

                        <div className="flex gap-3">

                            <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                            <p className="text-xs sm:text-sm leading-6 text-gray-600">
                                When skin is already loose or hanging,
                                liposuction alone can sometimes make the
                                appearance of sagging more noticeable. Dr.
                                Nerkar assesses your skin elasticity during
                                consultation before recommending the
                                appropriate approach.
                            </p>

                        </div>

                    </div>

                </div>
            </section>
            {/* =========================================================
    ARM LIFT PROCEDURE & WHY IT'S DONE
========================================================== */}

<section className="py-14 lg:py-20 bg-white">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* SECTION HEADER */}
    <div className="text-center max-w-3xl mx-auto">
      <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
        Upper Arm Contouring
      </p>

      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
        Arm Lift Procedure
      </h2>

      <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

      <p className="text-sm leading-7 text-gray-600 mt-6">
      Excess fat is removed from the area of arms. Liposuction is used if the skin is of good quality to tone and contour the arms. It eliminates the heavy and bulky appearance of the arms. This procedure depends upon the ability of the skin to reabsorb and shrink. However, in the case of loose hanging skin, liposuction will only make it worse. If the skin has good elasticity, liposuction gives great results.
      </p>
      <p className="text-sm leading-7 text-gray-600 mt-6">Hanging skin or excess sagging is removed by an open operation in arms reduction. Advanced techniques are used by the surgeon so as not to interfere in nerves, veins and lymphatic vessels. This procedure is much better than traditional arm lift surgery.</p>
    </div>


  </div>
</section>

{/* =========================================================
    WHY IT'S DONE
========================================================== */}

<section className="py-14 lg:py-20 bg-[#F9F8F3]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="grid gap-10 lg:gap-16 items-center">

      {/* LEFT CONTENT */}
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
          Understanding Your Concerns
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
          Why Is an Arm Lift Done?
        </h2>

        <div className="w-14 h-0.5 bg-[#D4AF37] mt-5" />

        <p className="text-sm leading-7 text-gray-600 mt-6">
        As you get older, the skin on your upper arms changes — sagging and becoming loose. Significant weight loss also can cause the undersides of your upper arms to droop.While exercise can strengthen and improve muscle tone in the upper arm, it can’t address excess skin that has lost elasticity.
        </p>

        <p className="text-sm leading-7 text-gray-600 mt-4">
        You might choose to have an arm lift if the undersides of your upper arms are sagging. An arm lift might also boost your body image.
        </p>
      </div>
     
    </div>
  </div>
</section>
            {/* =========================================================
                BENEFITS
            ========================================================== */}

           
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
                            How Arm Lift Surgery Works
                        </h2>

                        <p className="text-sm leading-6 text-white/65 mt-4">
                            The surgical plan is customised according to the
                            amount of loose skin, fat distribution and desired
                            arm contour.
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
                PREPARING FOR SURGERY
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Before Surgery
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Preparing for an Arm Lift
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Careful preparation can help support a smoother
                                surgical experience and recovery. Your surgeon
                                will provide personalised instructions based on
                                your health and procedure.
                            </p>

                        </div>

                        <div className="space-y-3">

                            {preparationSteps.map((item, index) => (

                                <div
                                    key={index}
                                    className="flex gap-4 items-start bg-white border border-[#456D30]/10 rounded-2xl p-5"
                                >

                                    <div className="w-9 h-9 rounded-full bg-[#456D30] text-white flex items-center justify-center shrink-0">

                                        <CheckCircle2 className="w-4 h-4" />

                                    </div>

                                    <p className="text-xs sm:text-sm text-gray-600 leading-6">
                                        {item}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </section>

            {/* =========================================================
                RECOVERY
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                After Your Procedure
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Arm Lift Recovery Timeline
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Recovery varies depending on the extent of skin
                                removal, whether liposuction was performed and
                                individual healing. Swelling and bruising
                                generally improve gradually during the first
                                several weeks.
                            </p>

                            <div className="mt-7 bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-5">

                                <div className="flex gap-3">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                        Follow your surgeon's instructions for
                                        wound care, compression sleeves,
                                        medication, arm movement and return to
                                        exercise.
                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="space-y-3">

                            {recoveryTimeline.map((item, index) => (

                                <div
                                    key={index}
                                    className="flex gap-5 items-start bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-5"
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
    AFTER THE PROCEDURE
========================================================== */}

<section className="py-14 lg:py-20 bg-[#F9F8F3]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* SECTION HEADER */}
    <div className="text-center max-w-3xl mx-auto">
      <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
        Post-Surgery Care
      </p>

      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
        After the Procedure
      </h2>

      <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

      <p className="text-sm leading-7 text-gray-600 mt-6">
      After an arm lift, your incisions will be covered in bandages. Your arms will be loosely wrapped in elastic bandages to minimize swelling. Small tubes might be placed in your arms to drain any excess blood or fluid.You’ll likely see someone from your plastic surgery team within a day or two after your arm lift. He or she may remove your bandages and drainage tube if used. Some plastic surgeons may have you wear a compression sleeve for a few weeks to keep swelling down.In the first few days after an arm lift:
      </p>

      
    </div>

    {/* RECOVERY INSTRUCTIONS */}
    <div className="grid lg:grid-cols-2 gap-6 mt-12">

      {/* LEFT CARD */}
      <div className="bg-white border border-[#456D30]/10 rounded-2xl p-6 sm:p-8 shadow-sm">

        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-[#456D30]" />
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold text-[#1F2925]">
              Recovery Guidelines
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Important steps during the first few weeks
            </p>
          </div>
        </div>

        <div className="space-y-5">

          {[
            "Avoid lifting your arms above shoulder level for three to four weeks.",
            "Avoid physical and athletic activities with your arms that might stretch the incisions for four to eight weeks after surgery.",
            "Take pain medication as needed and use topical or oral antibiotics as directed to prevent wound infections.",
            "Talk to your doctor about when — or if — your stitches will be removed. Some stitches dissolve on their own.",
            "Others must be removed in the doctor’s office in the weeks after the procedure."
          ].map((item, index) => (
            <div key={index} className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-[#456D30]/10 flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4 text-[#456D30]" />
              </div>

              <p className="text-sm text-gray-600 leading-6">
                {item}
              </p>
            </div>
          ))}

        </div>
      </div>

      {/* RIGHT CARD */}
      <div className="bg-[#1F2925] rounded-2xl p-6 sm:p-8 text-white shadow-sm">

        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
            <Activity className="w-5 h-5 text-[#D4AF37]" />
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold">
              When to Contact Your Doctor
            </h3>
            <p className="text-xs text-white/60 mt-1">
              Recognise symptoms that need urgent attention
            </p>
          </div>
        </div>

        <p className="text-sm leading-6 text-white/70 mb-6">
          Contact your doctor immediately if you experience any of the
          following symptoms after surgery:
        </p>

        <div className="space-y-4">

          {[
            "Shortness of breath",
            "Chest pain",
            "An irregular heartbeat",
            "Skin redness accompanied by a fever"
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                <span className="text-sm font-bold text-[#D4AF37]">
                  !
                </span>
              </div>

              <p className="text-sm text-white/85 leading-5">
                {item}
              </p>
            </div>
          ))}

        </div>

        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="text-xs leading-6 text-white/60">
            Severe shortness of breath, chest pain or an irregular
            heartbeat can indicate an emergency. Seek emergency medical
            care immediately.
          </p>
        </div>

      </div>
    </div>

    {/* BOTTOM NOTE */}
    <div className="mt-8 flex gap-3 items-start bg-white border border-[#D4AF37]/30 rounded-xl p-5">
      <Stethoscope className="w-5 h-5 text-[#456D30] shrink-0 mt-0.5" />

      <p className="text-xs sm:text-sm leading-6 text-gray-600">
        <span className="font-bold text-[#1F2925]">
          Please note:
        </span>{" "}
        Recovery times vary from person to person. Follow your
        surgeon's instructions regarding wound care, compression,
        medications and activity restrictions. Do not resume strenuous
        activities until your surgeon confirms it is safe.
      </p>
    </div>

  </div>
</section>
            {/* =========================================================
                COST
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-3xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Treatment Results
                        </p>

                        

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-7 mt-8 shadow-sm">

                            <p className="font-serif text-3xl sm:text-4xl font-bold text-[#456D30]">
                            Results
                            </p>

                            <p className="text-sm leading-7 text-gray-600 mt-4">
                            By removing loose skin, an arm lift can give your upper arms a more toned appearance.Arm lift results are typically long lasting. Remember, however, your skin will naturally lose some firmness as you age and some sagging might occur. Maintaining a stable, healthy weight can help you retain your results
                            </p>

                        </div>

                    </div>

                </div>

            </section>

           
            {/* =========================================================
                FAQ
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center mb-10">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Frequently Asked Questions
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Arm Lift Surgery FAQs
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-2xl mx-auto">
                            Answers to common questions about brachioplasty,
                            liposuction, scarring, recovery, results and cost.
                        </p>

                    </div>

                    <div className="space-y-3">

                        {faqs.map((faq, index) => {

                            const isOpen = openFaq === index;

                            return (

                                <div
                                    key={index}
                                    className={`border rounded-2xl overflow-hidden transition-all ${isOpen
                                            ? "border-[#456D30]/30 bg-white"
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
                        Begin Your Body Contouring Journey
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                        Ready for Firmer, More Defined Arms?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss your upper-arm skin laxity,
                        treatment options, incision placement, recovery and
                        whether brachioplasty is right for you.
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
            <TreatmentExtras id="armlift" />
        </main>
        </> 
    );
};

export default ArmLift;