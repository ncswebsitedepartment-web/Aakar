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
import buttocklift from "../assets/Buttock-Lift.png";
import TreatmentExtras from "./TreatmentExtras";
const ButtockLift = () => {
    const [openFaq, setOpenFaq] = useState(0);

    /* =========================================================
       BENEFITS
    ========================================================== */

    const benefits = [
        {
            icon: Scissors,
            title: "Addresses Sagging Skin",
            text: "A traditional buttock lift removes excess skin and tightens surrounding tissues when sagging is the main concern.",
        },
        {
            icon: Activity,
            title: "Improves Buttock Contour",
            text: "Treatment can create a smoother, firmer and more proportionate buttock contour.",
        },
        {
            icon: Heart,
            title: "Natural Fat Enhancement",
            text: "A Brazilian Butt Lift uses your own body fat to add volume and improve the shape and roundness of the buttocks.",
        },
        {
            icon: Sparkles,
            title: "Combines Contouring & Enhancement",
            text: "Liposuction can harvest fat from areas such as the abdomen, hips or thighs while helping refine those donor areas.",
        },
        {
            icon: ShieldCheck,
            title: "Personalised Treatment Planning",
            text: "Dr. Kiran Nerkar assesses your body proportions, skin laxity, fat availability and aesthetic goals before recommending an approach.",
        },
        {
            icon: Stethoscope,
            title: "Individualised Surgical Approach",
            text: "The treatment plan is tailored according to whether your primary concern is loose skin, loss of volume or a combination of both.",
        },
    ];

    /* =========================================================
       TRADITIONAL BUTTOCK LIFT
    ========================================================== */

    const traditionalLiftPoints = [
        "Removes excess, sagging skin from the buttock region.",
        "Tightens and repositions surrounding tissues.",
        "Particularly useful when loose skin is the primary concern.",
        "May be considered after significant weight loss or age-related skin laxity.",
        "Does not primarily add significant buttock volume.",
        "Leaves a surgical scar, with incision placement planned as discreetly as possible.",
    ];

    /* =========================================================
       BBL STEPS
    ========================================================== */

    const bblSteps = [
        {
            number: "01",
            title: "Fat is removed by liposuction from areas such as the hips, stomach, or thighs",
            text: "Your body proportions, skin quality, fat distribution, overall health and desired degree of enhancement are assessed.",
        },
        {
            number: "02",
            title: "The harvested fat is purified and prepared for injection",
            text: "Liposuction is used to remove fat from suitable donor areas such as the abdomen, hips or thighs.",
        },
        {
            number: "03",
            title: "Purified fat is injected into targeted areas of the buttocks through 3-5 small incisions to build natural roundness and fullness",
            text: "The harvested fat is processed and prepared for transfer according to the surgical plan.",
        },
        {
            number: "04",
            title: "A compression garment is worn afterward over both the liposuction and injection sites",
            text: "Prepared fat is strategically transferred to selected areas of the buttocks to improve volume, contour and proportion.",
        },
        
    ];

    /* =========================================================
       WHY FAT TRANSFER
    ========================================================== */

    const fatTransferBenefits = [
        "Uses your own body fat rather than a synthetic implant.",
        "Can create a more natural-looking contour when appropriately planned.",
        "Allows simultaneous contouring of selected donor areas through liposuction.",
        "Avoids implant-specific complications such as implant displacement.",
        "Some transferred fat is naturally reabsorbed during the months after surgery.",
        "A touch-up procedure may sometimes be considered after the result has stabilised.",
    ];

    /* =========================================================
       CANDIDATE CRITERIA
    ========================================================== */

    const candidateCriteria = [
        "You are at a healthy, stable weight.",
        "You don't smoke.",
        "You lead a generally healthy, active lifestyle.",
        "You have realistic expectations about natural-looking, proportionate enhancement.",
        "You have no recent infections or surgery-related complications.",
    ];

    /* =========================================================
       RECOVERY
    ========================================================== */

    const recoveryTimeline = [
        {
            title: "Avoid sitting directly on the buttocks for about 2 weeks; sleep on your side or stomach during this period",
            text: "Swelling, bruising, soreness and tightness are common after surgery. Follow your surgeon's instructions for wound care, medication and movement.",
        },
        {
            title: "Swelling can persist for several weeks",
            text: "Direct pressure and prolonged sitting on the buttocks may need to be avoided after fat transfer. Your surgeon will provide specific positioning instructions.",
        },
        {
            title: "Full, settled results are typically visible within about 6 months",
            text: "Daily activities can usually be increased gradually according to healing and your surgeon's advice.",
        },
        {
            title: "Maintaining a stable weight helps preserve long-term results",
            text: "Swelling continues to settle and the treated areas gradually take on a more natural appearance.",
        },
    ];

    /* =========================================================
       FAQ
    ========================================================== */

    const faqs = [
        {
            question:
                "What's the difference between a Buttock Lift and a Brazilian Butt Lift (BBL)?",
            answer:
                "A traditional buttock lift removes excess skin and tightens tissue to address sagging. A Brazilian Butt Lift uses fat transferred from another area of your body to add volume and improve buttock shape. The appropriate approach depends on whether your main concern is loose skin, loss of volume or both.",
        },
        {
            question: "Are Brazilian Butt Lift results permanent?",
            answer:
                "Some of the transferred fat can survive permanently, while another portion is naturally reabsorbed by the body during the months following surgery. The final result is assessed after the transferred fat has stabilised, and some patients may consider a touch-up procedure if additional enhancement is appropriate.",
        },
        {
            question: "How long is BBL recovery?",
            answer:
                "Recovery varies between patients. Direct sitting and pressure on the buttocks may need to be restricted for approximately 2 weeks or according to your surgeon's instructions. Many patients gradually resume normal daily activities over 2–4 weeks, while swelling and final contour continue to settle for several months.",
        },
        {
            question: "Does Aakar Aesthetics use buttock implants?",
            answer:
                "The treatment approach described here focuses on traditional skin tightening and fat-transfer techniques rather than synthetic buttock implants. Current procedure availability should be confirmed directly with Aakar Aesthetics during consultation.",
        },
        {
            question: "Is a Brazilian Butt Lift safe?",
            answer:
                "BBL is a specialised fat-grafting procedure with important potential risks, including serious complications if fat is inadvertently introduced into deeper blood vessels. It should only be considered after an appropriate medical assessment and performed by a properly qualified plastic surgeon using established safety practices.",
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
        <SEO page="buttocklift" />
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
                            Buttock Lift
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
                                Buttock Lift Surgery

                                <span className="block text-[#456D30] mt-2">
                                    in Nashik
                                </span>
                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#9A7620]">
                                Lift. Shape. Enhance.
                            </p>

                            {/* <p className="mt-6 text-sm sm:text-base leading-7 text-gray-600 max-w-2xl">
                                Buttock contouring can address either loose,
                                sagging skin or loss of volume. A traditional
                                buttock lift removes excess skin and tightens
                                tissues, while a Brazilian Butt Lift (BBL)
                                uses your own fat to add volume and improve
                                shape.
                            </p>

                            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600 max-w-2xl">
                                At Aakar Aesthetics, Nashik, Dr. Kiran Nerkar
                                assesses your body type, skin laxity, fat
                                availability and aesthetic goals to determine
                                the most appropriate approach.
                            </p> */}

                            <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl">

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Scissors className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Lift
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Loose Skin
                                    </p>
                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Activity className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Shape
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Body Contour
                                    </p>
                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Heart className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Enhance
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Natural Volume
                                    </p>
                                </div>

                            </div>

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

                                <div className="overflow-hidden rounded-[1.1rem] aspect-[3/3]">

                                    <img
                                        src={buttocklift}
                                        alt="Buttock Lift Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />

                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">

                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Buttock Contouring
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
                            Understanding Buttock Lift Surgery
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                             Buttock Lift Surgery In Nashik
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        Buttock lift surgery is also known as buttock augmentation or Brazilian butt lift. In this procedure, fat is injected in the buttocks to make it rounder and firmer. It helps in achieving a better figure among people leading to a better self-image. Implants are not used but a person’s own body fat is used in this procedure giving the whole thing a very natural look. Fat is harvested from other body parts, fortified and then injected into areas requiring any kind of lift.
                        </p>

                    </div>
                </div>
            </section>

            {/* =========================================================
                BENEFITS
            ========================================================== */}

            {/* <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                       

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Traditional Buttock Lift
                        </h2>

                        <p className="text-sm leading-6 text-gray-600 mt-4">
                            A traditional buttock lift focuses on removing excess, sagging skin and tightening the surrounding tissue — typically the better option after major weight loss or age-related 
                            sagging where the main issue is loose skin rather than lack of volume.
                        </p>

                    </div>

                </div>
            </section> */}

            {/* =========================================================
                TRADITIONAL BUTTOCK LIFT
            ========================================================== */}

            {/* <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Traditional Buttock Lift
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                When Loose Skin Is the Main Concern
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                A traditional buttock lift focuses on removing
                                excess, sagging skin and tightening the
                                surrounding tissue. It may be considered after
                                major weight loss or when age-related skin
                                laxity has changed the buttock contour.
                            </p>

                            <div className="mt-7 bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-5">

                                <div className="flex gap-3">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                        A traditional lift primarily addresses
                                        excess skin and sagging rather than
                                        adding significant volume.
                                    </p>

                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">

                            {traditionalLiftPoints.map((point, index) => (

                                <div
                                    key={index}
                                    className="flex gap-4 items-start bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-5"
                                >

                                    <CheckCircle2 className="w-5 h-5 text-[#456D30] shrink-0 mt-0.5" />

                                    <p className="text-xs sm:text-sm text-gray-600 leading-6">
                                        {point}
                                    </p>

                                </div>

                            ))}

                        </div>
                    </div>
                </div>
            </section> */}

            {/* =========================================================
                BBL
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#1F2925] text-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                            Brazilian Butt Lift
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3">
                            Brazilian Butt Lift (BBL) — Fat Transfer
                        </h2>

                        

                    </div>

                    <div className="mt-12">

                        {bblSteps.map((step, index) => (

                            <div
                                key={index}
                                className="relative  flex gap-5 md:gap-8 pb-9 last:pb-0"
                            >

                                {index !== bblSteps.length - 1 && (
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
{/* 
                                    <p className="text-xs sm:text-sm text-white/65 leading-6 mt-2 max-w-2xl">
                                        {step.text}
                                    </p> */}

                                </div>

                            </div>

                        ))}

                    </div>
                </div>
            </section>

            {/* =========================================================
                FAT TRANSFER VS IMPLANTS
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Fat Transfer
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Why Consider Fat Transfer Instead of Implants?
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                A BBL uses your own fat rather than a synthetic
                                implant. When suitable, this can provide a
                                natural-looking approach to improving buttock
                                volume while also allowing contouring of donor
                                areas.
                            </p>

                        </div>

                        <div className="space-y-3">

                            {fatTransferBenefits.map((point, index) => (

                                <div
                                    key={index}
                                    className="flex gap-4 items-start bg-white border border-[#456D30]/10 rounded-2xl p-5"
                                >

                                    <CheckCircle2 className="w-5 h-5 text-[#456D30] shrink-0 mt-0.5" />

                                    <p className="text-xs sm:text-sm text-gray-600 leading-6">
                                        {point}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </div>
                </div>
            </section>

            {/* =========================================================
                CANDIDATE
            ========================================================== */}
{/* 
            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Patient Suitability
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Who Is a Good Candidate?
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Buttock lift or fat-transfer surgery is
                                considered only after an appropriate medical
                                assessment. Your surgeon will evaluate your
                                health, body composition, skin quality and
                                expectations before recommending treatment.
                            </p>

                            <div className="mt-7 bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-5">

                                <div className="flex gap-3">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                        Stable weight, good general health,
                                        realistic expectations and willingness
                                        to follow recovery instructions are
                                        important considerations.
                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="space-y-3">

                            {candidateCriteria.map((criterion, index) => (

                                <div
                                    key={index}
                                    className="flex gap-4 items-start bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-5"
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
            </section> */}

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
                                Recovery & Outlook
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Recovery varies depending on whether a
                                traditional lift, fat transfer or combined
                                contouring procedure is performed.
                            </p>

                            <div className="mt-7 bg-white border border-[#456D30]/10 rounded-2xl p-5">

                                <div className="flex gap-3">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                        Follow your surgeon's specific
                                        instructions regarding sitting,
                                        sleeping position, compression,
                                        medication, wound care and return to
                                        exercise.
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

                                        {/* <p className="text-xs text-gray-600 leading-5 mt-1">
                                            {item.text}
                                        </p> */}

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
                            Buttock Lift & BBL FAQs
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-2xl mx-auto">
                            Answers to common questions about traditional
                            buttock lifts, BBL, fat transfer, implants and
                            recovery.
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
                        Ready to Improve Your Buttock Contour?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss loose skin, volume loss, fat-transfer
                        options, recovery and the most appropriate approach for
                        your goals.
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
            <TreatmentExtras id="buttocklift" />
        </main>
        
        </> 
    );
};

export default ButtockLift;