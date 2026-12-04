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
    ClipboardCheck ,
    Clock ,
    UserRound 
} from "lucide-react";
import tummytuck from "../assets/tummytruck.png";
import tummyImage1 from "../assets/tummyImage1.webp";
import tummyImage2 from "../assets/tummyImage2.webp";
import tummyImage3 from "../assets/tummyImage3.webp";
import TreatmentExtras from "./TreatmentExtras";

const TummyTuck = () => {
    const [openFaq, setOpenFaq] = useState(0);

    /* =========================================================
       BENEFITS
    ========================================================== */
    
    const procedureBenefits = [
      {
        icon: Scissors,
        title: "An advanced technique to remove excess fat and skin.l",
      },
      {
        icon: Activity,
        title: "Restores weakened and separated muscles for a firmer appearance.g",
      },
      {
        icon: Sparkles,
        title: "Removes stubborn midsection fat which does not go from diet or exercise.",
      },
    ];
    const benefits = [
        {
            icon: Scissors,
            title: "Removes Excess Skin",
            text: "A tummy tuck removes loose and excess abdominal skin that may remain after pregnancy, major weight loss or aging.",
        },
        {
            icon: Activity,
            title: "Tightens Abdominal Muscles",
            text: "Separated or weakened abdominal muscles can be repaired and tightened to create a firmer abdominal wall.",
        },
        {
            icon: Heart,
            title: "Flatter Abdominal Profile",
            text: "Abdominoplasty can improve the overall shape and contour of the abdomen when loose skin and muscle laxity are present.",
        },
        {
            icon: Sparkles,
            title: "Improved Body Contour",
            text: "The procedure can create a more balanced transition between the abdomen, waist and hips.",
        },
        {
            icon: ShieldCheck,
            title: "Personalised Surgical Planning",
            text: "Dr. Kiran Nerkar selects the appropriate technique based on your skin laxity, muscle separation, previous surgeries and aesthetic goals.",
        },
        {
            icon: Stethoscope,
            title: "Full or Mini Tummy Tuck",
            text: "Depending on your anatomy and concerns, treatment may involve a full tummy tuck or a more limited mini tummy tuck.",
        },
    ];

    /* =========================================================
       PROCEDURE STEPS
    ========================================================== */

    const procedureSteps = [
        {
            number: "01",
            title: "Consultation & Assessment",
            text: "Your abdominal skin, fat distribution, muscle laxity, previous abdominal surgeries and overall health are assessed. Your goals and the appropriate tummy-tuck technique are discussed.",
        },
        {
            number: "02",
            title: "Surgical Planning",
            text: "The incision position, amount of excess skin to be removed and whether abdominal muscle repair is required are carefully planned according to your anatomy.",
        },
        {
            number: "03",
            title: "Anaesthesia",
            text: "Abdominoplasty is generally performed under anaesthesia appropriate to the extent of surgery. Your surgeon and anaesthesia team will discuss the safest option for your procedure.",
        },
        {
            number: "04",
            title: "Excess Skin Removal & Muscle Repair",
            text: "The abdominal skin is lifted, excess skin is removed and separated or weakened abdominal muscles may be tightened to improve core support and abdominal contour.",
        },
        {
            number: "05",
            title: "Navel & Incision Closure",
            text: "For a full tummy tuck, the navel is repositioned as needed. The remaining skin is carefully redraped and the incision is closed to create a lower-abdominal scar that can generally be concealed beneath underwear or swimwear.",
        },
        {
            number: "06",
            title: "Recovery & Follow-Up",
            text: "Dressings, compression garments and temporary drains may be used depending on the procedure. Follow-up visits help monitor wound healing, swelling and the developing abdominal contour.",
        },
    ];

    /* =========================================================
       FULL VS MINI
    ========================================================== */

    const tummyTuckTypes = [
        {
            title: "Before the procedure",
            text: "There are a number of different procedures for a tummy tuck, depending on the extent of change you would like to see. During the typical tummy tuck, your plastic surgeon makes incisions to remove most of the skin and fat between your bellybutton and pubic hair in a horizontal oval or elliptical shape. Connective tissue (fascia) that lies over the abdominal muscles is then tightened with permanent sutures.Dr. Kiran Nerkar Sir will then reposition the skin around your bellybutton. Your bellybutton will be brought out through a small incision and sutured in its normal position. The incision from hip to hip above the pubic hair will be stitched together and will leave a scar that falls along the natural crease within the bikini line.During the procedure you might be given an antibiotic to prevent infection.The procedure typically takes about two to three hours.",
        },
        {
            title: "After the procedure",
            text: "Right after the surgery, your tummy and belly button will have dressings to help protect the areas and support healing. Sometimes, there might be small drainage tubes near the incision site to remove extra fluid from the body and reduce swelling; these are always removed within a few days.Our medical team at Aakar Aesthetics, headed by Dr. Kiran Nerkar, will assist in getting up and walking gently on the same day or the next morning for better blood circulation and to avoid blood clots.It is common to have mild to moderate pain and swelling for a few days, and this can easily be managed with prescribed pain relievers and appropriate rest. You may be advised to:Wear an abdominal binder for support for approximately 4-6 weeks to help in healing and preventing fluid buildup.Take prescribed antibiotics or blood-thinning medication to prevent infection and enhance healing.Avoid bending, heavy lifting, or any sudden movement that may pull on your incision line.Keep your drains clean, and empty them as your doctor instructs.Detailed post-operative instructions will be given and regular follow-ups are scheduled by Dr. Nerkar and his team after your surgery to check on your recovery and scar healing. Most patients can return to light activities within 2 weeks and enjoy a flatter, firmer abdomen as healing progresses over the next few months.Your tummy tuck results will continue to get better naturally with time and proper care, lasting for many years, thus helping you regain confidence in your body.",
        },
    ];

    /* =========================================================
       WHY IT IS DONE
    ========================================================== */

    const reasons = [
        "Plan to lose a significant amount of weight",
        "Might consider future pregnancy.",
        "Have a severe chronic condition, such as heart disease or diabetes",
        "Have a body mass index that’s greater than 30",
        "Are a smoker",
        "Had a previous abdominal surgery that caused significant scar tissue",
    ];

    /* =========================================================
       CANDIDATE CRITERIA
    ========================================================== */

    const candidateCriteria = [
        "You have loose or excess abdominal skin that does not improve sufficiently with diet and exercise.",
        "You have a stable body weight and are reasonably close to your target weight.",
        "You have realistic expectations about what abdominoplasty can achieve.",
        "You are not planning another pregnancy in the near future.",
        "You are medically fit for surgery and anaesthesia.",
        "You are willing to stop smoking before and after surgery as advised by your surgeon.",
    ];

    /* =========================================================
       WHO IT IS NOT FOR
    ========================================================== */

    const notSuitable = [
        "You plan to lose a significant amount of weight in the future.",
        "You may become pregnant again soon.",
        "You have a BMI greater than 30.",
        "You have a severe chronic condition such as uncontrolled diabetes or heart disease.",
        "You smoke and are unwilling to stop before/after surgery.",
    ];

    /* =========================================================
       PREPARATION
    ========================================================== */

    const preparationSteps = [
        {
            title: "Medical Evaluation",
            text: "Medical history and physical exam, including photos for planning.",
        },
        {
            title: "Stop Smoking",
            text: "Stop smoking well ahead of surgery — smoking slows healing and raises complication risk.",
        },
        {
            title: "Medication Review ",
            text: "Avoid aspirin, anti-inflammatory drugs, and certain herbal supplements that increase bleeding risk.",
        },
        {
            title: "Stable Weight",
            text: "Maintain a stable weight for at least 12 months before the procedure for the most durable results.",
        },
        {
            title: "Arrange Home Support",
            text: "Arrange help for the first night after discharge.",
        },
    ];

    /* =========================================================
       RECOVERY
    ========================================================== */

    const recoveryTimeline = [
        {
            title: "Day 1",
            text: "gentle walking encouraged same day/next morning to support circulation.",
        },
        {
            title: "Week 1–2",
            text: "abdominal binder worn; drains (if used) removed within a few days.",
        },
        {
            title: "Around Week 2",
            text: "return to light activities.",
        },
        {
            title: "Week 4–6",
            text: "return to normal activity and light exercise.",
        },
        {
            title: "Month 3–12",
            text: "scar continues to fade and final contour settles.",
        },
    ];

    /* =========================================================
       FAQ
    ========================================================== */

    const faqs = [
        {
            question: "Will a tummy tuck help me lose weight?",
            answer:
                "No. A tummy tuck is not a weight-loss procedure. It removes excess skin and may tighten abdominal muscles for patients who are already close to their target weight but have loose skin or muscle separation that diet and exercise cannot fully correct.",
        },
        {
            question: "What's the difference between a tummy tuck and liposuction?",
            answer:
                "Liposuction removes localised fat but does not address significant loose skin or abdominal muscle separation. A tummy tuck removes excess skin and can tighten separated abdominal muscles. The two procedures may sometimes be combined when clinically appropriate.",
        },
        {
            question: "How long does recovery take?",
            answer:
                "Recovery varies from person to person and depends on the extent of surgery. Many patients can return to light activities within around 2 weeks and progressively return to normal activity and exercise within approximately 4–6 weeks, subject to their surgeon's advice. The final contour continues to settle over several months.",
        },
        {
            question: "Will there be a visible scar?",
            answer:
                "Yes. A tummy tuck leaves a permanent horizontal scar across the lower abdomen, usually positioned so it can be concealed beneath underwear or swimwear. The scar typically becomes flatter and lighter over time, although the final appearance varies between individuals.",
        },
        {
            question: "Can a tummy tuck be combined with other procedures?",
            answer:
                "Yes. Abdominoplasty is commonly combined with liposuction of the flanks or hips when appropriate. It may also be combined with breast surgery as part of a broader post-pregnancy body restoration plan. The safety of combining procedures depends on your health and the overall surgical plan.",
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
      <SEO page="tummytucksurgery" />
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
                            Tummy Tuck
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">

                        {/* HERO CONTENT */}

                        <div>

                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />

                                Abdominoplasty & Body Contouring
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-[#fff]">
                                Tummy Tuck Surgery

                                <span className="block text-[#456D30] mt-2">
                                    (Abdominoplasty) in Nashik
                                </span>
                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#9A7620]">
                                Firm. Restore. Refine.
                            </p>

                            {/* Stats */}

                            <div className="grid grid-cols-3 gap-3 mt-3 max-w-xl">

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Scissors className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Excess
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Skin removal
                                    </p>
                                </div>

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <ShieldCheck className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Muscle
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Repair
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

                                <div className="overflow-hidden rounded-[1.1rem] aspect-[3/2.5]">

                                    <img
                                        src={tummytuck}
                                        alt="Tummy Tuck Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />

                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">

                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Abdominoplasty Care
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
                            Understanding Abdominoplasty
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                        Tummy Tuck Surgery in Nashik
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        Abdominoplasty, or tummy tuck surgery, is a popular cosmetic surgery intended for fat reduction, skin tightening, and reshaping of the abdomen. A great number of people have to live with stubborn fat and saggy skin in the midsection of their body, which can be caused by pregnancy and/or extreme weight loss, thereby affecting appearance and confidence.The procedure not only removes excess fat and sagging skin but also tightens the weakened abdominal muscles, restoring a firmer, flatter tummy. Sometimes, this helps improve the patient's posture and reduces back discomfort brought about by weak core muscles.
                        </p>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                        Dr. Kiran Nerkar performs abdominoplasty surgery at Aakar Aesthetics in Nashik using the latest, safest techniques to ensure natural contours of the body with long-lasting results. Whether you wish to regain your pre-pregnancy figure or want to enhance your body after massive weight loss, abdominoplasty can help you get back a smooth, flattened silhouette with renewed confidence.
                        </p>

                    </div>
                </div>
            </section>
            
            <section className="bg-white py-14 lg:py-10">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            
                {/* Section Heading */}
                <div className="mx-auto mb-10 max-w-3xl text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#456D30]">
                    Explore the Procedure
                  </p>
            
                  <h2 className="mt-3 font-serif text-3xl font-bold text-[#1F2925] sm:text-4xl">
                  What is the Tummy Tuck Surgery?
                  </h2>
            
                  <div className="mx-auto mt-5 h-0.5 w-14 bg-[#D4AF37]" />
                </div>
            
                {/* Three Images in One Row */}
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            
                {/* Image 1 */}
<div className="group overflow-hidden rounded-2xl border border-[#456D30]/10 bg-[#F9F8F3] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
  <div className="aspect-[4/3] w-full overflow-hidden">
    <img
      src={tummyImage1}
      alt="Liposuction treatment and body contouring"
      loading="lazy"
      className="block h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
    />
  </div>
</div>
                  {/* Image 2 */}
                  <div className="group overflow-hidden rounded-2xl border border-[#456D30]/10 bg-[#F9F8F3] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={tummyImage2}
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
                        src={tummyImage3}
                        alt="Body contouring and liposuction recovery"
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
            
                </div>
              </div>
            </section>



{/* ABOUT THE PROCEDURE */}
<section className="py-14 lg:py-20 bg-[#F9F8F3]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Section Heading */}
    <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12">
      <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
        Tummy Tuck Surgery
      </p>

      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
        About the Procedure
      </h2>

      <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />
    </div>

    {/* Three Benefits in One Row */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
      {procedureBenefits.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group bg-white border border-[#456D30]/10 rounded-2xl p-6 lg:p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center group-hover:bg-[#456D30] transition-colors duration-300">
                <Icon className="w-6 h-6 text-[#456D30] group-hover:text-white transition-colors duration-300" />
              </div>

              <span className="font-serif text-2xl font-bold text-[#D4AF37]/60">
                0{index + 1}
              </span>
            </div>

            <h3 className="font-serif text-xl font-bold text-[#1F2925]">
              {item.title}
            </h3>

            {/* <p className="text-sm leading-6 text-gray-600 mt-3">
              {item.text}
            </p> */}

            <div className="w-10 h-0.5 bg-[#D4AF37] mt-5 group-hover:w-16 transition-all duration-300" />
          </div>
        );
      })}
    </div>

  </div>
</section>
            {/* =========================================================
    HOW YOU PREPARE
========================================================== */}

<section className="py-14 lg:py-20 bg-[#F9F8F3]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* HEADER */}
    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-10">

      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
          Your Surgical Journey
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
          How You Prepare for a Tummy Tuck
        </h2>

        <div className="w-14 h-0.5 bg-[#D4AF37] mt-5" />
      </div>

      <p className="text-sm leading-7 text-gray-600 max-w-xl">
        Proper preparation helps you understand your treatment options,
        plan for recovery and prepare for surgery safely. Your surgeon
        will personalise these recommendations to your medical needs.
      </p>
    </div>

    {/* PREPARATION TIMELINE */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

      {[
        {
          number: "01",
          title: "Medical History",
          text: "Be prepared to answer questions about current and past medical conditions. Talk about any medications you’re taking or you have taken recently, as well as any surgeries you’ve had.",
          icon: Stethoscope,
        },
        {
          number: "02",
          title: "Personalised Plan",
          text: "Tell your doctor if you are allergic to any medications. If your desire for a tummy tuck is related to weight loss, your doctor will likely ask detailed questions about your weight gain and loss.",
          icon: Activity,
        },
        {
          number: "03",
          title: "Physical Examination",
          text: "To determine your treatment options, the doctor will examine your abdomen. The doctor might also take pictures of your abdomen for your medical record.",
          icon: Heart,
        },
        {
          number: "04",
          title: "Discuss Expectations",
          text: "Explain why you want a tummy tuck, and what you’re hoping for in terms of appearance after the procedure. Make sure you understand the benefits and risks, including scarring. Keep in mind that previous abdominal surgery might limit your results.",
          icon: ClipboardCheck,
        },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.number}
            className="relative bg-white rounded-2xl border border-[#456D30]/10 p-6 pt-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#456D30]" />
              </div>

              <span className="font-serif text-3xl font-bold text-[#456D30]/15">
                {item.number}
              </span>
            </div>

            <div className="w-10 h-0.5 bg-[#D4AF37] mt-6" />

            <h3 className="font-serif text-lg font-bold text-[#1F2925] mt-5">
              {item.title}
            </h3>

            <p className="text-xs sm:text-sm text-gray-600 leading-6 mt-3">
              {item.text}
            </p>
          </div>
        );
      })}

    </div>

    {/* BEFORE SURGERY */}
    <div className="mt-14">

      <div className="mb-7">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
          Before Your Procedure
        </p>

        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2925] mt-2">
          Preparing for Surgery
        </h3>

        <p className="text-sm text-gray-600 leading-7 mt-3 max-w-3xl">
          Your surgeon may recommend the following steps before your
          tummy tuck, depending on your health, medications and surgical plan.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {[
          {
            title: "Stop Smoking",
            text: "Smoking decreases blood flow in the skin and can slow the healing process. In addition, smoking increases the risk of tissue damage. If you smoke, your doctor will recommend that you stop smoking before surgery and during recovery.",
            icon: ShieldCheck,
          },
          {
            title: "Avoid certain medications",
            text: "You’ll likely need to avoid taking aspirin, anti-inflammatory drugs and herbal supplements, which can increase bleeding.",
            icon: ClipboardCheck,
          },
          {
            title: "Maintain a Stable Weight",
            text: "Ideally, you’ll maintain a stable weight for at least 12 months before having a tummy tuck. If you’re severely overweight, your doctor will recommend that you lose weight before the procedure. Significant weight loss after the procedure can diminish your results.",
            icon: Activity,
          },
          {
            title: "Prevent Complications",
            text: "Shortly before your tummy tuck, you’ll need to begin taking an anticoagulant to prevent blood clotting.",
            icon: Heart,
          },
          {
            title: "Arrange Recovery Support",
            text: "Make plans for someone to drive you home after you leave the hospital and stay with you for at least the first night of your recovery at home.",
            icon: Calendar,
          },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex gap-4 items-start bg-white border border-[#456D30]/10 rounded-2xl p-5 hover:border-[#D4AF37]/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#456D30]/10 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#456D30]" />
              </div>

              <div>
                <h4 className="font-serif text-base font-bold text-[#1F2925]">
                  {item.title}
                </h4>

                <p className="text-xs sm:text-sm text-gray-600 leading-6 mt-2">
                  {item.text}
                </p>
              </div>
            </div>
          );
        })}

      </div>
    </div>

    {/* BOTTOM NOTE */}
    <div className="mt-8 flex items-start gap-3 rounded-xl bg-[#1F2925] p-5 sm:p-6">
      <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />

      <p className="text-xs sm:text-sm text-white/75 leading-6">
        <span className="font-bold text-white">Important:</span>{" "}
        Follow your plastic surgeon's instructions regarding medication,
        smoking cessation, weight management and preoperative assessments.
        Blood-thinning medication should only be started if specifically
        prescribed. Your surgeon will determine when you are ready for surgery.
      </p>
    </div>

  </div>
</section>

{/* =========================================================
    WHY IT'S DONE
========================================================== */}

<section className="py-14 lg:py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* HEADER */}
    <div className="text-center max-w-3xl mx-auto">
      <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
        Understanding Your Concerns
      </p>

      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
        Why Is a Tummy Tuck Done?
      </h2>

      <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

      <p className="text-sm leading-7 text-gray-600 mt-6">
        Weight changes, pregnancy and ageing can leave excess abdominal
        skin, stubborn fat and weakened connective tissue. A tummy tuck,
        also known as abdominoplasty, may help improve abdominal contour
        when these changes cannot be addressed through exercise alone.
      </p>
    </div>

    {/* COMMON CAUSES */}
    <div className="mt-12">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#456D30] font-bold">
            Common Causes
          </p>

          <h3 className="font-serif text-2xl font-bold text-[#1F2925] mt-2">
            What Leads to Excess Abdominal Skin?
          </h3>
        </div>

        <p className="text-xs text-gray-500 leading-5 max-w-sm">
          Several factors can affect the appearance and firmness of
          your abdomen.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          {
            icon: Activity,
            title: "Weight Changes",
            text: "Significant weight gain or loss."
          },
          {
            icon: Heart,
            title: "Pregnancy",
            text: "Skin stretching and abdominal muscle changes."
          },
          {
            icon: Scissors,
            title: "Previous Surgery",
            text: "Abdominal procedures, including a C-section."
          },
          {
            icon: Clock,
            title: "Ageing",
            text: "Gradual loss of skin elasticity."
          },
          {
            icon: UserRound,
            title: "Natural Body Type",
            text: "Genetic and individual body characteristics."
          },
          {
            icon: ShieldCheck,
            title: "Weakened Tissue",
            text: "Reduced firmness of abdominal connective tissue."
          }
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-4 sm:p-5 hover:border-[#D4AF37]/50 hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#456D30]" />
              </div>

              <h4 className="font-serif text-base font-bold text-[#1F2925] mt-4">
                {item.title}
              </h4>

              <p className="text-xs text-gray-600 leading-5 mt-2">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>

    {/* BENEFITS AND EXPLANATION */}
    <div className="grid lg:grid-cols-2 gap-6 mt-12">

      <div className="bg-[#1F2925] rounded-2xl p-6 sm:p-8 text-white">
        <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-[#D4AF37]" />
        </div>

        <h3 className="font-serif text-2xl font-bold mt-5">
          What Can a Tummy Tuck Improve?
        </h3>

        <p className="text-sm text-white/65 leading-7 mt-3">
          A tummy tuck removes selected excess skin and fat and may
          tighten weakened abdominal fascia when appropriate.
        </p>

        <div className="space-y-4 mt-6">
          {[
            "Removes loose, hanging skin from the abdomen.",
            "Improves abdominal contour by removing selected excess fat and skin.",
            "May tighten separated or weakened abdominal muscles and fascia when indicated.",
            "Can remove some stretch marks located on the skin that is excised, often below the bellybutton.",
            "An existing C-section scar may sometimes be incorporated into the new incision."
          ].map((item, index) => (
            <div key={index} className="flex gap-3 items-start">
              <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />

              <p className="text-sm text-white/80 leading-6">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ADDITIONAL INFORMATION */}
      <div className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-6 sm:p-8">
        <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
          <Stethoscope className="w-6 h-6 text-[#456D30]" />
        </div>

        <h3 className="font-serif text-2xl font-bold text-[#1F2925] mt-5">
        Who is a good candidate for Tummy Tuck Surgery?
        </h3>

        <p className="text-sm text-gray-600 leading-7 mt-4">
        Abdominoplasty is performed in a hospital or an accredited surgical facility under general anesthesia. It is an advanced fat reduction surgery intended to get rid of excess fat and tighten the loosened muscles of the abdomen for a flatter and firmer look. Aakar Aesthetics, Nashik, ensures safety and precision in performing abdominoplasty with modern techniques that will lead to long-lasting body contouring results.
        </p>
      </div>
    </div>

  </div>
</section>
            
            {/* =========================================================
                WHY IT IS DONE
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Why It's Done
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                When Is a Tummy Tuck Considered?
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                            A tummy tuck isn’t for everyone. Your doctor might caution against a tummy tuck if you:
                            </p>

                        </div>

                        <div className="grid sm:grid-cols-2 gap-3">

                            {reasons.map((reason, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-3 bg-[#F9F8F3] border border-[#456D30]/10 rounded-xl p-4"
                                >

                                    <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                                    <span className="text-xs leading-5 text-gray-600">
                                        {reason}
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>
                </div>
            </section>


            {/* =========================================================
                PREPARATION
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Before Surgery
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Preparing for Your Tummy Tuck
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                            There are a number of different procedures for a tummy tuck, depending on the extent of change you would like to see. During the typical tummy tuck, your plastic surgeon makes incisions to remove most of the skin and fat between your bellybutton and pubic hair in a horizontal oval or elliptical shape. Connective tissue (fascia) that lies over the abdominal muscles is then tightened with permanent sutures.Dr. Kiran Nerkar Sir will then reposition the skin around your bellybutton. Your bellybutton will be brought out through a small incision and sutured in its normal position. The incision from hip to hip above the pubic hair will be stitched together and will leave a scar that falls along the natural crease within the bikini line.During the procedure you might be given an antibiotic to prevent infection.The procedure typically takes about two to three hours.
                            </p>

                        </div>

                        <div className="space-y-3">

                            {preparationSteps.map((item, index) => (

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
                RECOVERY
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid  gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                After Your Procedure
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Tummy Tuck Recovery Timeline
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                            Right after the surgery, your tummy and belly button will have dressings to help protect the areas and support healing. Sometimes, there might be small drainage tubes near the incision site to remove extra fluid from the body and reduce swelling; these are always removed within a few days.Our medical team at Aakar Aesthetics, headed by Dr. Kiran Nerkar, will assist in getting up and walking gently on the same day or the next morning for better blood circulation and to avoid blood clots.It is common to have mild to moderate pain and swelling for a few days, and this can easily be managed with prescribed pain relievers and appropriate rest. You may be advised to:Wear an abdominal binder for support for approximately 4-6 weeks to help in healing and preventing fluid buildup.Take prescribed antibiotics or blood-thinning medication to prevent infection and enhance healing.Avoid bending, heavy lifting, or any sudden movement that may pull on your incision line.Keep your drains clean, and empty them as your doctor instructs.Detailed post-operative instructions will be given and regular follow-ups are scheduled by Dr. Nerkar and his team after your surgery to check on your recovery and scar healing. Most patients can return to light activities within 2 weeks and enjoy a flatter, firmer abdomen as healing progresses over the next few months.Your tummy tuck results will continue to get better naturally with time and proper care, lasting for many years, thus helping you regain confidence in your body.
                            </p>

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
                            Tummy Tuck Surgery FAQs
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-2xl mx-auto">
                            Answers to common questions about abdominoplasty,
                            muscle tightening, recovery, scars and combining
                            tummy tuck surgery with other procedures.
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
                        Begin Your Transformation Journey
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                        Ready for a Firmer, Flatter Abdomen?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss your abdominal concerns, suitability,
                        tummy-tuck technique, expected recovery and treatment
                        options.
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
            
          <TreatmentExtras id="tummytuck" />
        </main>
        </>  
    );
};

export default TummyTuck;