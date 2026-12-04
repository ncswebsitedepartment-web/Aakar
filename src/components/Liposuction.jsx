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
    UserRound ,
    MapPin,
    CalendarCheck,
     Camera,
    Activity,
    Scissors,
} from "lucide-react";
import liposuction from "../assets/liposuction.png";
import lipoImage1  from "../assets/liposuction1.webp";
import lipoImage2  from "../assets/liposuction2.webp";
import lipoImage3  from "../assets/liposuction3.webp";
import TreatmentExtras from "./TreatmentExtras";
const Liposuction = () => {
    const [openFaq, setOpenFaq] = useState(0);

    /* =========================================================
       PROCEDURE STEPS
    ========================================================== */

    const procedureSteps = [
        {
            number: "01",
            title: "Anaesthesia",
            text: "Medications are administered for your comfort during the surgical procedure. The choices include local anesthesia, intravenous sedation and general anesthesia. Your doctor will recommend the best choice for you.",
        },
        {
            number: "02",
            title: "Incision",
            text: "Liposuction involves tiny incisions where a thin tube (cannula) is inserted to break up and suction out fat. Local anesthesia is used to minimize pain, bleeding, and trauma during the procedure.",
        },
        {
            number: "03",
            title: "Result",
            text: "Your improved body contour will be apparent once the swelling and fluid retention commonly experienced following liposuction subside. Get more information about liposuction results",
        },
    ];
    
    const expectations = [
      {
        number: "01",
        icon: MapPin,
        title: "Choose the Right Facility",
        description:
          "You’ll go home the day of the procedure. Make sure to have someone drive you home afterward. (If you’re having a lot of fat removed, you should get the surgery done in a hospital, where you might stay overnight).",
      },
      {
        number: "02",
        icon: CalendarCheck,
        title: "Plan Your Recovery",
        description:
          "Before your liposuction starts, your doctor might mark the areas of your body that will be treated. They may also take photos to use later for before-and-after comparisons",
      },
    ];

    /* =========================================================
       TREATED AREAS
    ========================================================== */

    const treatedAreas = [
        "The operation is normally carried out under general anesthesia.",
        "Risks include infection and scarring",
        "Liposuction is not a weight-loss tool but a Aesthetic surgeon procedure with subtle effects.",
        "Liposuction can be used to treat some medical conditions.",
    ];

    /* =========================================================
       CANDIDATE CRITERIA
    ========================================================== */

    const candidateCriteria = [
    
        "Be within 30% of your ideal weight",
        "Have firm, elastic skin",
        "Not smoke"
    ];

    /* =========================================================
       RECOVERY
    ========================================================== */

    const recoveryTimeline = [
        {
            title: "Anesthetic:",
            text: "Those who have a general anesthetic usually spend the night in hospital. Those who had a local anesthetic may be able to leave hospital on the same day.",
        },
        {
            title: "Support bandages:",
            text: "Either an elasticated support corset or bandages will be fitted for the targeted area.",
        },
        {
            title: "Antibiotics:",
            text: "These may be given immediately after the operation.",
        },
        {
            title: "Painkillers:",
            text: "Analgesics can help relieve pain and inflammation.",
        },
        {
            title: "Stitches:",
            text: "The surgeon will remove the stitches in a follow-up appointment.",
        },
        {
            title: "Bruising:",
            text: "Significant bruising may occur in the targeted area.",
        },
        {
            title: "Numbness:",
            text: "There may be numbness in the area where fat was removed. This should improve in 6 to 8 weeks.",
        },
        
    ];

    /* =========================================================
       FAQ
    ========================================================== */

    const faqs = [
        {
            question: "Is liposuction a weight-loss procedure?",
            answer:
                "No. Liposuction is a body-contouring procedure for people who are already near their target weight but have localised fat pockets that do not respond adequately to diet and exercise. It is not a substitute for weight loss.",
        },
        {
            question: "Is liposuction done under general or local anaesthesia?",
            answer:
                "It depends on the amount of fat being removed and the number of areas treated. Smaller, single-area procedures are often performed under local tumescent anaesthesia with sedation, while larger or multi-area procedures typically require general anaesthesia.",
        },
        {
            question: "Are liposuction results permanent?",
            answer:
                "The fat cells that are removed during liposuction do not grow back. However, significant weight gain after surgery can enlarge the remaining fat cells elsewhere in the body and change your overall body shape.",
        },
        {
            question: "How much downtime does liposuction require?",
            answer:
                "Many patients can resume light activities within approximately 3–5 days and return to normal exercise in around 4–6 weeks. Recovery varies according to the treatment area, amount of fat removed and individual healing.",
        },
        {
            question: "Does liposuction remove cellulite?",
            answer:
                "No. Liposuction removes deeper fat deposits but does not treat the fibrous bands responsible for cellulite and its dimpled skin appearance. Realistic expectations are important before treatment.",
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
        <SEO page="liposuction" />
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
                            Liposuction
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
                                Liposuction Surgery

                                <span className="block text-[#456D30] mt-2">
                                    in Nashik
                                </span>
                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#9A7620]">
                                Refine. Contour. Proportion.
                            </p>

                            {/* <p className="mt-6 text-sm sm:text-base leading-7 text-gray-600 max-w-2xl">
                                Liposuction removes stubborn,
                                diet-and-exercise-resistant fat from specific
                                body areas to create a more balanced and
                                proportionate body contour. It is a
                                body-contouring procedure, not a weight-loss
                                treatment.
                            </p>

                            <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600 max-w-2xl">
                                At Aakar Aesthetics, Nashik, Dr. Kiran Nerkar
                                uses modern tumescent and power-assisted
                                liposuction techniques based on the treatment
                                area, fat distribution and individual goals.
                            </p> */}

                            {/* Stats */}

                            <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl">
                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Scissors className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Targeted
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Fat reduction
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
                                    <Activity className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Body
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Contouring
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
                                <div className="overflow-hidden rounded-[1.1rem] aspect-[3/3]">
                                    <img
                                        src={liposuction}
                                        alt="Liposuction Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Liposuction Care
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
                            Understanding Liposuction
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                        Liposuction Surgery in Nashik
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        Liposuction surgery is a popular aesthetic procedure in which subcutaneous fat deposits are removed from various body regions, thereby improving shape and contour. It is done using a thin tube, called a cannula attached to a suction device, which gently sucks out excess fat beneath the skin.The abdomen, thighs, arms, neck, and buttocks are common sites for contouring surgery, with special emphasis on areas where the fat does not respond to diet and exercise. The aim is to sculpt and highlight your natural body shape for a more balanced and pleasing look.At Aakar Aesthetics, Dr. Kiran Nerkar, a plastic surgeon at Aakar Aesthetics in Nashik -performs Liposuction surgery following individual clinical assessment to provide Body contouring outcomes and recovery vary between patients. The procedure aims to remove selected fat deposits with the maintenance of harmony and proportion across the body.
                        </p>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                        
Liposuction Surgery is also referred to as body contouring and can be done on cheeks, necks, ankles, and breasts. Liposuction was performed for the first time in the early 1980’s and under general anesthesia. At that time, these surgeries were not very safe and led to life-threatening complications. New techniques and treatment revolutionized liposuction making them immensely popular and very safe.
                        </p>
                    </div>
                </div>
            </section>
            
{/* =========================================================
    LIPOSUCTION IMAGE GALLERY
========================================================== */}

<section className="bg-white py-14 lg:py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    {/* Section Heading */}
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#456D30]">
        Explore the Procedure
      </p>

      <h2 className="mt-3 font-serif text-3xl font-bold text-[#1F2925] sm:text-4xl">
        Understanding Liposuction
      </h2>

      <div className="mx-auto mt-5 h-0.5 w-14 bg-[#D4AF37]" />

      <p className="mt-5 text-sm leading-7 text-gray-600">
This surgery is performed under local anesthesia and takes less than an hour. If more than one procedure is performed, general anesthesia may be used. An intraoral incision is made between cheeks and gums which is hidden. Only necessary fat is removed because as people age they lose fat from their faces.
      </p>
    </div>

    {/* Three Images in One Row */}
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

      {/* Image 1 */}
      <div className="group overflow-hidden rounded-2xl border border-[#456D30]/10 bg-[#F9F8F3] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={lipoImage1}
            alt="Liposuction treatment and body contouring"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Image 2 */}
      <div className="group overflow-hidden rounded-2xl border border-[#456D30]/10 bg-[#F9F8F3] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={lipoImage2}
            alt="Liposuction surgical procedure"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Image 3 */}
      <div className="group overflow-hidden rounded-2xl border border-[#456D30]/10 bg-[#F9F8F3] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={lipoImage3}
            alt="Body contouring and liposuction recovery"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

    </div>
  </div>
</section>

{/* =========================================================
    LIPOSUCTION PROCEDURE
========================================================== */}

<section className="bg-white py-14 sm:py-16 lg:py-20">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

      {/* Procedure Image */}
      <div className="relative">
        <div className="absolute -inset-3 rounded-[2rem] bg-[#D4AF37]/10 blur-2xl" />

        <div className="relative overflow-hidden rounded-3xl border border-[#456D30]/10 bg-[#F9F8F3] p-3 shadow-lg">
          <img
            src="https://aakaraesthetics.com/wp-content/uploads/2026/07/GYNECOMASTIA-1-1-scaled-3.webp"
            alt="Liposuction procedure at Aakar Aesthetics"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
            loading="lazy"
          />

          <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-[#1F2925]/95 p-4 text-white backdrop-blur-md">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Aakar Aesthetics
            </p>
            <p className="mt-1 text-sm font-semibold">
              Personalised Liposuction Care
            </p>
            <p className="mt-1 text-xs text-white/65">
              Nashik, Maharashtra
            </p>
          </div>
        </div>
      </div>

      {/* Procedure Content */}
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#456D30]/15 bg-[#F9F8F3] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#456D30]">
          <Sparkles className="h-4 w-4 text-[#D4AF37]" />
          Treatment Overview
        </span>

        <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-[#1F2925] sm:text-4xl">
          Liposuction Procedure
        
        </h2>

        <div className="mt-5 h-0.5 w-16 bg-[#D4AF37]" />
        {/* Procedure Highlights */}
        <div className="mt-3 space-y-3">
          {[
            "Can be performed as an outpatient procedure or in a hospital.",
            "Liposuction of smaller volumes is done as outpatient.",
            "Larger volumes require hospitalization.",
            "Surgery time is 1-4 hours depending on areas to be treated.",
          ].map((point, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-xl border border-[#456D30]/10 bg-[#F9F8F3] p-4 transition-colors hover:border-[#D4AF37]/50"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#456D30]" />

              <p className="text-sm leading-6 text-gray-600">
                {point}
              </p>
            </div>
          ))}
        </div>

        {/* Surgical Preparation */}
        <div className="mt-6 rounded-2xl border border-[#D4AF37]/30 bg-[#F9F8F3] p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#456D30]/10">
              <Stethoscope className="h-5 w-5 text-[#456D30]" />
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-[#1F2925]">
                Before the Procedure
              </h3>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                The surgeon marks the treatment areas on the skin.
                Anaesthesia is then administered according to the
                technique selected, the extent of treatment and your
                individual medical needs.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>
</section>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
{/* 
        <div className="grid lg:grid-cols-12 gap-8"> */}

          <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-9">

            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#456D30]">
              Introduction
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900 mt-2">
            Tumescent technique
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-5">
            A fluid which consists of salt solution or local anesthesia along with epinephrine is administered to the area which requires treatment. Small incisions are made and a cannula is inserted. The cannula is then attached to a vacuum pump which is used to suction out the fat cells when the surgeon moves it to and fro. Once the fat is removed, small drainage tubes are inserted to remove accumulated body fluid. Blood transfusion of IV fluid replacement may be needed if a lot of blood is lost.Fat which is removed should not exceed 5 liters particularly in patients with comorbidities. Larger the volume of fat removed, higher the chances of complications. It arises from the fact that general anesthesia is used in large removal as compared to local anesthesia for small volume removal.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-4">
            Bandages are applied to keep bleeding in check. They are left for two weeks. A patient stays in the hospital for a night depending on the volume of fat removed.
      Dr Kiran Nerkar Sir will take a full history of the patient before going ahead with the procedure including prior surgeries and allergy from the medicines.
            </p>
          </div>
      </section>
      

            {/* =========================================================
                HOW LIPOSUCTION WORKS
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#1F2925] text-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                            Your Treatment Journey
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3">
                            How Liposuction Works
                        </h2>

                        <p className="text-sm leading-6 text-white/65 mt-4">
                            Every procedure is planned according to the
                            treatment area, amount of fat, skin quality and
                            your individual body-contouring goals.
                        </p>
                    </div>

                    <div className="mt-12">
  {procedureSteps.map((step, index) => (
    <div
      key={step.number ?? index}
      className="relative flex gap-5 pb-9 last:pb-0 md:gap-8"
    >
      {/* Vertical Timeline Line */}
      {index !== procedureSteps.length - 1 && (
        <div className="absolute left-5 top-10 bottom-0 w-px -translate-x-1/2 bg-white/15" />
      )}

      {/* Step Number */}
      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#1F2925]">
        <span className="text-xs font-bold text-[#D4AF37]">
          {step.number}
        </span>
      </div>

      {/* Step Content */}
      <div className="min-w-0 flex-1 pb-2">
        <h3 className="font-serif text-lg font-bold text-white sm:text-xl">
          {step.title}
        </h3>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
          {step.text}
        </p>
      </div>
    </div>
  ))}
</div>
                </div>
            </section>

            {/* =========================================================
                AREAS COMMONLY TREATED
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-center">
                        <div>
                            <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                                <Activity className="w-6 h-6 text-[#456D30]" />
                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                                Treatment 
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Fast facts on liposuction
                            </h2>
                        </div>

                        <div>
                            <p className="text-sm leading-7 text-gray-600">
                                Liposuction can be used on several areas where
                                localised fat deposits affect body proportions.
                                The exact treatment plan depends on your
                                anatomy, skin quality and overall health.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-3 mt-6">
                                {treatedAreas.map((area, index) => (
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
                GOOD CANDIDATE
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Patient Suitability
                            </p>

                            <h2 className="font-serif text-3xl sm:text-2.5xl font-bold text-[#1F2925] mt-3">
                                Am I a Good Candidate?
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                            You’ll want to have realistic expectations. Liposuction won’t get rid of cellulite, so if you hoped you’d come out of surgery without any, you’re out of luck.Liposuction is a surgical procedure, and with it comes risks. So you need to be in good health before you get it. That means you must at least:
                            </p>

                            <div className="mt-7 bg-white border border-[#456D30]/10 rounded-2xl p-5">
                                <div className="flex gap-3">
                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                    Doctors don’t recommend the procedure if you have health problems with blood flow or have heart disease, diabetes, or a weak immune system.
                                    </p>
                                </div>
                            </div>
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
            <section className="py-14 lg:py-10 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-3xl mx-auto mb-10">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Choosing The Right Approach
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                        What Should I Know Beforehand?
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-5">
                        The initial move toward a successful liposuction surgery is to consult in detail with Dr. Kiran Nerkar, the best liposuction surgeon in Nashik. In this session, you can clearly discuss your body goals, treatment options, potential risks, benefits, and overall costs. This helps you make an informed decision with complete clarity.If you decide to proceed with surgery, Dr. Nerkar will give you specific pre-surgery instructions, which may include temporary diet, alcohol, and medication restrictions to ensure a safe and smooth procedure.It is always necessary to discuss with the surgeon about any form of allergy, medications taken regularly, or the use of any nutritional supplements. You may be asked to stop some medications, particularly blood thinners or painkillers, a few weeks before the surgery, to minimize complications and ensure the best results.
                        </p>

                    </div>

                </div>
            </section>

            <section className="bg-[#F7F9F5] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#456D30]/10 px-4 py-2 text-sm font-semibold text-[#456D30]">
            Your Treatment Journey
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#1F2925] md:text-5xl">
            What Should I Expect?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            Understanding what happens before, during, and after liposuction
            can help you feel more prepared for your treatment journey.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#456D30]" />
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
          {expectations.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="group relative overflow-hidden rounded-2xl border border-[#456D30]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl md:p-8"
              >
                {/* Decorative Number */}
                <span className="absolute right-5 top-3 text-5xl font-bold text-[#456D30]/[0.07]">
                  {item.number}
                </span>

                {/* Icon */}
                <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#456D30]/10 transition-colors duration-300 group-hover:bg-[#456D30]">
                  <Icon className="h-7 w-7 text-[#456D30] transition-colors duration-300 group-hover:text-white" />
                </div>

                {/* Card Content */}
                <h3 className="mb-4 text-xl font-bold text-[#1F2925]">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-gray-600 md:text-base">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-6 h-1 w-12 rounded-full bg-[#456D30]/30 transition-all duration-300 group-hover:w-20 group-hover:bg-[#456D30]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
{/* LIPOSUCTION BENEFITS */}
<section className="py-14 lg:py-10 bg-[#F9F8F3]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                Benefits of Liposuction
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                When Can Liposuction Be Helpful?
            </h2>

            <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

            <p className="text-sm leading-7 text-gray-600 mt-5">
                Liposuction is primarily used for body contouring and aesthetic
                purposes. In selected cases, fat removal procedures may also
                help manage certain medical conditions. Suitability depends
                on the condition and an individual clinical assessment.
            </p>
        </div>

        {/* BENEFIT CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">

            {/* LYMPHEDEMA */}
            <div className="group bg-white border border-[#456D30]/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#456D30]/30">
                <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center group-hover:bg-[#456D30] transition-colors">
                    <Activity className="w-6 h-6 text-[#456D30] group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1F2925] mt-5">
                    Lymphedema
                </h3>

                <p className="text-sm leading-7 text-gray-600 mt-3">
                A chronic, or long-term, condition in which excess fluid known as lymph collects in tissues, causing edema, or swelling. The edema commonly occurs in the arms or legs. Liposuction is sometimes used to reduce swelling, discomfort, and pain.
                </p>
            </div>

            {/* LIPODYSTROPHY */}
            <div className="group bg-white border border-[#456D30]/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#456D30]/30">
                <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center group-hover:bg-[#456D30] transition-colors">
                    <Activity className="w-6 h-6 text-[#456D30] group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1F2925] mt-5">
                    Lipodystrophy Syndrome
                </h3>

                <p className="text-sm leading-7 text-gray-600 mt-3">
                Fat accumulates in one part of the body and is lost in another. Liposuction can improve the patient’s appearance by providing a more natural looking body fat distribution.
                </p>
            </div>

            {/* AFTER MAJOR WEIGHT LOSS */}
            <div className="group bg-white border border-[#456D30]/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#456D30]/30">
                <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center group-hover:bg-[#456D30] transition-colors">
                    <Heart className="w-6 h-6 text-[#456D30] group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1F2925] mt-5">
                Extreme weight loss after obesity:
                </h3>

                <p className="text-sm leading-7 text-gray-600 mt-3">
                A person with morbid obesity who loses at least 40 percent of their BMI may need treatment to remove excess skin and other abnormalities.
                </p>
            </div>
            
            {/* GYNECOMASTIA */}
            <div className="group bg-white border border-[#456D30]/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#456D30]/30">
                <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center group-hover:bg-[#456D30] transition-colors">
                    <UserRound className="w-6 h-6 text-[#456D30] group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1F2925] mt-5">
                    Gynecomastia
                </h3>

                <p className="text-sm leading-7 text-gray-600 mt-3">
                Sometimes fat accumulates under a man’s breasts.
                </p>
            </div>

            {/* LIPOMAS */}
            <div className="group bg-white border border-[#456D30]/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#456D30]/30">
                <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center group-hover:bg-[#456D30] transition-colors">
                    <ShieldCheck className="w-6 h-6 text-[#456D30] group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1F2925] mt-5">
                    Lipomas
                </h3>

                <p className="text-sm leading-7 text-gray-600 mt-3">
                These are benign, fatty tumors.
                </p>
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
                              After the liposuction operation
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                            Share on PinteresAfter the operation, the patient might experience numbness in some areas.
                            </p>

                            <div className="mt-7 bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-5">
                                <div className="flex gap-3">
                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                        Your surgeon will provide personalised
                                        instructions regarding compression
                                        garments, wound care, medication,
                                        activity restrictions and follow-up
                                        appointments.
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
                COST
            ========================================================== */}

            {/* <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Treatment Cost
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Indicative Cost of Liposuction in Nashik
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 max-w-3xl mx-auto mt-6">
                            Liposuction pricing depends on the number of areas
                            treated, the volume of fat removed, the technique
                            used and the anaesthesia and hospital requirements.
                            The following figures are indicative only and
                            should not be treated as a final quotation.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mt-10">
                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-6 text-center shadow-sm">
                            <p className="text-xs uppercase tracking-wider text-[#456D30] font-bold">
                                Small Area
                            </p>

                            <h3 className="font-serif text-2xl font-bold text-gray-900 mt-3">
                                ₹30,000+
                            </h3>

                            <p className="text-xs text-gray-500 mt-2">
                                Chin / neck
                            </p>
                        </div>

                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-6 text-center shadow-sm">
                            <p className="text-xs uppercase tracking-wider text-[#456D30] font-bold">
                                Abdomen
                            </p>

                            <h3 className="font-serif text-2xl font-bold text-gray-900 mt-3">
                                ₹80,000–₹1,50,000
                            </h3>

                            <p className="text-xs text-gray-500 mt-2">
                                Indicative range
                            </p>
                        </div>

                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-6 text-center shadow-sm">
                            <p className="text-xs uppercase tracking-wider text-[#456D30] font-bold">
                                Multiple Areas
                            </p>

                            <h3 className="font-serif text-2xl font-bold text-gray-900 mt-3">
                                Up to ₹2,50,000+
                            </h3>

                            <p className="text-xs text-gray-500 mt-2">
                                Depending on treatment plan
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 bg-white border border-[#D4AF37]/30 rounded-2xl p-5">
                        <p className="text-xs leading-6 text-gray-600 text-center">
                            These are indicative Nashik/Maharashtra market
                            ranges. Exact current pricing should be confirmed
                            directly with the clinic after consultation and
                            assessment.
                        </p>
                    </div>
                </div>
            </section> */}
                        <section className="py-14 lg:py-10 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-3xl mx-auto mb-10">

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                        Results
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-5">
                        The results of liposuction will not be clear until the inflammation goes down. In some cases, this may take several months. Most of the swelling settles after about 4 weeks, and the area where fat was removed should appear less bulky.
People who maintain their weight can usually expect permanent results. Those who gain weight after the procedure may find that their fat distribution alters. Those who previously had fat accumulating in their hips might find that their buttocks become the new problem area.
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
                            Liposuction Surgery FAQs
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-2xl mx-auto">
                            Answers to common questions about liposuction,
                            anaesthesia, recovery, results and cellulite.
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
                        Ready to Refine Your Body Contour?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss your treatment areas, suitability,
                        expected results and liposuction options.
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
            <TreatmentExtras id="liposuction" />
        </main>
    </> 
    );
};

export default Liposuction;