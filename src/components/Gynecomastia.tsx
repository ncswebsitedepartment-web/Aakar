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
import gynecomastia from "../assets/gynecomastia.png";
import Doctorimage from "../assets/DoctorImg.webp";
import gynecomastiaImage1 from "../assets/gynecomatiaimage1.webp";
import gynecomastiaImage2 from "../assets/gynecomatiaimage2.webp";
import gynecomastiaImage3 from "../assets/gynecomatiaimage3.webp";
import TreatmentExtras from "./TreatmentExtras";

const Gynecomastia = () => {
    const [openFaq, setOpenFaq] = useState(0);

    /* =========================================================
       BENEFITS
    ========================================================== */

    const benefits = [
        {
            icon: Scissors,
            title: "Removes Excess Chest Tissue",
            text: "Gynecomastia surgery removes excess fatty and/or glandular breast tissue responsible for male chest enlargement.",
        },
        {
            icon: Activity,
            title: "Improves Chest Contour",
            text: "The chest is reshaped to create a flatter, firmer and more masculine-looking contour.",
        },
        {
            icon: Heart,
            title: "Treats Fat & Glandular Tissue",
            text: "Depending on the cause, treatment may involve liposuction, surgical excision or a combination of both.",
        },
        {
            icon: Sparkles,
            title: "Improves Clothing Fit",
            text: "Reducing excess chest fullness can make shirts and fitted clothing sit more comfortably on the chest.",
        },
        {
            icon: ShieldCheck,
            title: "Discreet Incision Planning",
            text: "When excision is required, incisions are commonly positioned around the edge of the areola to minimise visible scarring.",
        },
        {
            icon: Stethoscope,
            title: "Personalised Treatment",
            text: "Dr. Kiran Nerkar evaluates the amount and type of tissue present before selecting the appropriate surgical technique.",
        },
    ];

    /* =========================================================
       GRADES
    ========================================================== */

    const grades = [
        {
            number: "01",
            title: "Grade 1",
            text: "Small enlargement, no excess skin: usually treated with liposuction alone.",
        },
        {
            number: "02",
            title: "Grade 2",
            text: "Moderate enlargement, no significant excess skin: liposuction, sometimes combined with limited excision of glandular tissue.",
        },
        {
            number: "03",
            title: "Grade 3",
            text: "Moderate-to-severe enlargement with mild excess skin: combination of liposuction and excision.",
        },
        {
            number: "04",
            title: "Grade 4",
            text: "Marked enlargement with significant excess skin, resembling a female breast shape: excision with skin removal, sometimes including nipple repositioning.",
        },
    ];

    /* =========================================================
       PROCEDURE STEPS
    ========================================================== */

    const procedureSteps = [
        {
            number: "01",
            title: "Anaesthesia",
            text: "IV sedation or general anaesthesia, based on extent of correction.",
        },
        {
            number: "02",
            title: "Liposuction technique",
            text: "Your medical history, medications and relevant factors are reviewed. Hormonal or endocrine testing may be recommended where clinically appropriate, particularly for unilateral enlargement.",
        },
        {
            number: "03",
            title: "Excision technique",
            text: "used where glandular tissue or excess skin needs to be removed, and if the nipple/areola needs repositioning or reduction; incisions are placed where the areola meets the chest skin to minimise visibility.",
        },
        {
            number: "04",
            title: "Combined approach",
            text: "liposuction and excision are frequently used together for the most natural chest contour.",
        },

    ];

    /* =========================================================
       CANDIDATE CRITERIA
    ========================================================== */

    const candidateCriteria = [
        "You have persistent enlargement of one or both breasts despite attempts at weight management where appropriate.",
        "You have realistic expectations about the improvement surgery can provide.",
        "You are in generally good health and medically fit for surgery.",
        "You do not smoke, or are willing to stop smoking before and after surgery as advised.",
        "You understand that glandular tissue and excess skin may require surgical excision rather than liposuction alone.",
        "You are willing to follow compression, activity and follow-up instructions during recovery.",
    ];

    /* =========================================================
       RECOVERY
    ========================================================== */

    const recoveryTimeline = [
        {
            title: "Day 1–3",
            text: "compression garment worn to support new chest contour and reduce swelling; drainage tube (if used) removed within days.",
        },
        {
            title: "Day 3–5",
            text: "most patients return to light activity/work.",
        },
        {
            title: "Week 3–4",
            text: "full recovery for most patients, with continued swelling resolution.",
        },
        {
            title: "Following Months",
            text: "●	Results are visible immediately, improving further as swelling resolves and incision lines fade.",
        },
    ];

    /* =========================================================
       FAQ
    ========================================================== */

    const faqs = [
        {
            question: "What causes gynecomastia?",
            answer:
                "Gynecomastia is most commonly associated with an imbalance between oestrogen and testosterone. Genetics, certain medications, hormonal conditions and changes in body weight can also contribute. Once glandular breast tissue has developed, it may not disappear with weight loss alone.",
        },
        {
            question: "Is gynecomastia surgery permanent?",
            answer:
                "The removal of excess glandular and fatty tissue provides long-lasting results in most patients. Maintaining a stable weight and addressing any underlying hormonal, medication-related or other contributing factors can help preserve the result.",
        },
        {
            question: "How long is recovery after gynecomastia surgery?",
            answer:
                "Many patients return to work and light activities within approximately 3–5 days. Full recovery, including a gradual return to exercise, typically takes around 3–4 weeks, although recovery varies according to the extent of surgery.",
        },
        {
            question: "Is gynecomastia surgery safe?",
            answer:
                "Gynecomastia surgery is a well-established procedure. As with any surgery, risks exist, including bleeding, infection, asymmetry, contour irregularities, changes in sensation and scarring. Your surgeon will discuss the individual risks and benefits during consultation.",
        },
        {
            question: "How do I know which grade of gynecomastia I have?",
            answer:
                "Gynecomastia grading is based on the amount of breast tissue, fat and excess skin present. Grades range from Grade 1, involving relatively small enlargement without excess skin, to Grade 4, involving marked enlargement and significant excess skin. Dr. Nerkar assesses your chest in person to determine the appropriate treatment.",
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
        <SEO page="gynecomastia" />
        <main className="min-h-screen bg-[#F9F8F3] text-gray-800">

            {/* FAQ SCHEMA */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchema),
                }}
            />

            {/* =========================================================
                HERO
            ========================================================== */}

            <section className="relative  bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f] overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-5 lg:pb-10">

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
                            Gynecomastia Surgery
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">

                        {/* HERO CONTENT */}

                        <div>

                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />

                                Male Chest Contouring
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-[#fff]">
                                Gynecomastia Surgery

                                <span className="block text-[#456D30] mt-2">
                                    in Nashik
                                </span>
                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#9A7620]">
                                Flatten. Define. Restore Confidence.
                            </p>

                            {/* <p className="mt-6 text-sm sm:text-base leading-7 text-gray-600 max-w-2xl">
                                Gynecomastia is enlargement of male breast
                                tissue and may involve excess fat, glandular
                                tissue or both. It can affect one or both sides
                                of the chest and may cause self-consciousness
                                around clothing, swimming, exercise and body
                                confidence.
                            </p>

                            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600 max-w-2xl">
                                At Aakar Aesthetics, Nashik, Dr. Kiran Nerkar
                                assesses the composition of the chest and may
                                use liposuction, surgical excision or a
                                combination of both to create a flatter and
                                more defined chest contour.
                            </p> */}

                            {/* Stats */}

                            <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl">

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Scissors className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Tissue
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Removal
                                    </p>
                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Activity className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Chest
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Contouring
                                    </p>
                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <ShieldCheck className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Personalised
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Treatment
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
                                        src={gynecomastia}
                                        alt="Gynecomastia Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />

                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">

                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Gynecomastia Care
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
                            Understanding Gynecomastia
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            What Causes Male Breast Enlargement?
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                            Gynecomastia — enlarged male breast tissue, often described as
                            'man boobs' — is a common and 100% treatable condition, most often
                            caused by a hormonal imbalance between oestrogen and testosterone,
                            though genetics, certain medications, and weight can also contribute.
                        </p>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                            It can affect one or both sides of the chest and is a common source of self-consciousness that limits clothing choices, swimming, exercise, and confidence more broadly. At Aakar Aesthetics, Nashik, Dr. Kiran Nerkar treats gynecomastia using liposuction, surgical excision, or a combination of both, depending on whether the enlargement is mainly fatty tissue, glandular tissue, or both.
                        </p>

                        {/* <p className="text-sm leading-7 text-gray-600 mt-4">
                            At Aakar Aesthetics, Dr. Kiran Nerkar evaluates the
                            composition of your chest before recommending
                            treatment. Where clinically appropriate, hormonal
                            or endocrine evaluation may also be recommended.
                        </p> */}

                    </div>
                    
                </div>
            </section>
            
            
{/* GYNECOMASTIA INTRODUCTION */}
<section className="py-14 lg:py-20 bg-white">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
          Understanding Your Condition
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3 leading-tight">
        We Specialize In 
          <span className="block text-[#456D30] mt-2">
          Gynecomastia Surgeries
          </span>
        </h2>

        <div className="w-14 h-0.5 bg-[#D4AF37] mt-5" />

        <p className="text-sm sm:text-base leading-7 text-gray-600 mt-6">
        “Gynecomastia is a medical condition characterized by the enlargement of male breast tissue, often due to hormonal imbalances. Treatment typically involves surgical removal of excess glandular tissue and fat through excision and liposuction procedures.”
        </p>
      </div>

      {/* CONDITION IMAGES */}
      <div className="grid grid-cols gap-4 items-center">

        <div className="rounded-2xl overflow-hidden bg-[#F9F8F3] border border-[#456D30]/10 p-2 shadow-sm">
          <img
            src={gynecomastiaImage1}
            alt="Illustration related to gynecomastia"
            className="w-full h-56 sm:h-72 object-contain"
            loading="lazy"
          />
        </div>

      </div>
    </div>
  </div>
</section>

{/* GYNECOMASTIA IMAGES SECTION */}
<section className="py-12 lg:py-16 bg-[#F9F8F3]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* TOP HEADING */}
    <div className="text-center max-w-4xl mx-auto">

      <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
        Aakar Aesthetics · Nashik
      </p>

      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
        Are You Suffering From Gynecomastia?
        <span className="block text-[#456D30] mt-2">
          Man Boobs?
        </span>
      </h2>

      <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-5" />
    </div>

    {/* TWO IMAGES BELOW HEADING */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10 mt-10 lg:mt-12 max-w-5xl mx-auto">

      {/* IMAGE ONE */}
      <div className="group bg-white rounded-2xl border border-[#456D30]/15 p-3 sm:p-4 shadow-sm hover:shadow-xl transition-all duration-300">
        <div className="overflow-hidden rounded-xl bg-white">
          <img
            src={gynecomastiaImage2}
            alt="Gynecomastia reference image"
            className="w-full h-[180px] sm:h-[320px] lg:h-[380px] object-contain group-hover:scale-[1.02] transition-transform duration-300"
            loading="lazy"
          />
        </div>
      </div>

      {/* IMAGE TWO */}
      <div className="group bg-white rounded-2xl border border-[#D4AF37]/30 p-3 sm:p-4 shadow-sm hover:shadow-xl transition-all duration-300">
        <div className="overflow-hidden rounded-xl bg-white">
          <img
            src={gynecomastiaImage3}
            alt="Gynecomastia treatment reference image"
            className="w-full h-[180px] sm:h-[320px] lg:h-[380px] object-contain group-hover:scale-[1.02] transition-transform duration-300"
            loading="lazy"
          />
        </div>
      </div>

    </div>

    {/* BOTTOM CTA */}
    <div className="text-center mt-9">
      <a
        href="#consultation"
        className="inline-flex items-center justify-center gap-2 bg-[#456D30] hover:bg-[#365724] text-white px-7 py-3.5 rounded-full text-sm font-semibold shadow-md transition-colors"
      >
        Book a Consultation
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>

  </div>
</section>
            {/* =========================================================
                BENEFITS
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        {/* <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Benefits
                        </p> */}

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Is It Really Gynecomastia?
                        </h2>

                        <p className="text-sm leading-6 text-gray-600 mt-4">
                            Not all chest fullness in men is true gynecomastia — some
                            cases are simply fat accumulation (sometimes called pseudogynecomastia)
                            that may respond to weight loss, while true gynecomastia involves
                            glandular breast tissue that will not resolve without treatment.
                            Before recommending surgery, Dr. Nerkar evaluates your chest tissue
                            composition and, where relevant, may recommend hormonal/endocrine
                            testing to rule out an underlying medical cause,
                            particularly for one-sided (unilateral) enlargement.
                        </p>

                    </div>

                    {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">

                        {benefits.map((benefit, index) => {

                            const Icon = benefit.icon;

                            return (
                                <div
                                    key={index}
                                    className="bg-white border border-[#456D30]/10 rounded-2xl p-6 shadow-sm"
                                >

                                    <div className="w-11 h-11 rounded-xl bg-[#456D30]/10 flex items-center justify-center">

                                        <Icon className="w-5 h-5 text-[#456D30]" />

                                    </div>

                                    <h3 className="font-serif text-lg font-bold text-gray-900 mt-5">
                                        {benefit.title}
                                    </h3>

                                    <p className="text-xs leading-6 text-gray-600 mt-2">
                                        {benefit.text}
                                    </p>

                                </div>
                            );
                        })}

                    </div> */}
                </div>
            </section>

            {/* =========================================================
                GRADES
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Understanding Severity
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Grades of Gynecomastia
                        </h2>

                        <p className="text-sm leading-6 text-gray-600 mt-4">
                            The amount of glandular tissue, fat and excess skin
                            influences which surgical technique may be most
                            appropriate.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-10">

                        {grades.map((grade) => (

                            <div
                                key={grade.number}
                                className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-6 flex gap-5"
                            >

                                <div className="w-11 h-11 rounded-full bg-[#456D30] text-white flex items-center justify-center shrink-0">

                                    <span className="text-xs font-bold">
                                        {grade.number}
                                    </span>

                                </div>

                                <div>

                                    <h3 className="font-serif text-xl font-bold text-gray-900">
                                        {grade.title}
                                    </h3>

                                    <p className="text-xs leading-6 text-gray-600 mt-2">
                                        {grade.text}
                                    </p>

                                </div>

                            </div>

                        ))}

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
                            How Gynecomastia Surgery Works
                        </h2>

                        <p className="text-sm leading-6 text-white/65 mt-4">
                            The surgical approach depends on whether the chest
                            enlargement is primarily fatty tissue, glandular
                            tissue, excess skin or a combination.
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
                                Gynecomastia Surgery Recovery
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Recovery varies depending on the amount of
                                tissue removed and whether liposuction,
                                excision or both techniques are used.
                            </p>

                            <div className="mt-7 bg-white border border-[#456D30]/10 rounded-2xl p-5">

                                <div className="flex gap-3">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                        Follow your surgeon's instructions for
                                        compression garments, wound care,
                                        medication, activity and return to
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

<section className="py-12 lg:py-16 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

      {/* LEFT SIDE - CONTENT */}
      <div className="lg:col-span-7">

        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
        Know Your Surgeon
        </p>

        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2925] mt-3">
        Dr. Kiran Nerkar, is a Board-Certified Plastic , Aesthetic & Reconstructive Surgeon
      MBBS, DNB (Plastic Surgery), MNAMS
        </h2>

        <div className="w-14 h-0.5 bg-[#D4AF37] mt-5" />

        <p className="text-sm leading-7 text-gray-600 mt-6">
        Dr. Kiran Nerkar is a board-certified plastic, Aesthetic Surgeon with Special Interest in Aesthetic surgeries, Including but not limited to Body & breast reshaping surgeries. He is a member of Indian Association of Aesthetic Plastic Surgeons. He also holds professional membership in many other National level medical institutions & has earned a country-wide recognition for his contribution to plastic surgery.
        </p>

      </div>

      {/* RIGHT SIDE - IMAGE */}
      <div className="lg:col-span-5">
        <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-lg">

          <img
            src={Doctorimage}
            alt="Aakar Aesthetics, Nashik"
            className="w-full h-[200px] sm:h-[360px] lg:h-[460px] object-cover"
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
            Dr. Kiran Nerkar
            </h3>

            <p className="text-xs text-white/80 mt-2 leading-5">
            MBBS, DNB (Plastic Surgery),MNAMS
            </p>
          </div>

        </div>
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
                            Gynecomastia Surgery FAQs
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-2xl mx-auto">
                            Answers to common questions about causes,
                            treatment techniques, recovery and results.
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
                        Begin Your Chest Contouring Journey
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                        Ready for a More Defined Chest?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss the cause of your chest enlargement,
                        treatment options, recovery and expected results.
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
            <TreatmentExtras id="gynecomastia" />
        </main>
            </> 
    );
};

export default Gynecomastia;