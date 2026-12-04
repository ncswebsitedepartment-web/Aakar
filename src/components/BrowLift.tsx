import React, { useState } from "react";
import SEO from "../components/SEO";
import {
    ArrowRight,
    ChevronDown,
    ChevronRight,
    Clock3,
    Eye,
    Heart,
    ShieldCheck,
    Sparkles,
    Stethoscope,
    UserRound,
    Calendar,
    Phone,
    Smile,
    Scissors,
    CalendarDays,
  } from "lucide-react";
import browliftsurgery from "../assets/brow-lift-surgery.png";
import TreatmentExtras from "./TreatmentExtras";
interface BrowLiftPageProps {
    setActivePage: (page: PageView) => void;
    onOpenAppointment: () => void;
}

const BrowLift: React.FC<BrowLiftPageProps> = ({
    setActivePage,
    onOpenAppointment,
}) => {
// const BrowLift: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    
    const benefits = [
        {
          icon: Smile,
          title: 'Reduces furrows in the forehead',
        },
        {
          icon: Sparkles,
          title: 'Removes existing frown lines',
        },
        {
          icon: ShieldCheck,
          title: 'Removes existing frown lines',
        },
        {
          icon: Clock3,
          title: 'Opens up the area around eyes',
        }
      ];
    const candidates = [
        "Visibly drooping eyebrows",
        "Deep horizontal forehead lines",
        "Deep-set forehead furrows",
        "A tired, angry or aged resting expression",
        "Significant changes in brow position due to ageing",
        "Realistic expectations about the outcome",
    ];

    const procedureSteps = [
        {
            number: "01",
            title: "Consultation & Surgical Planning",
            text: "Dr. Kiran Nerkar assesses your brow position, forehead height, skin elasticity and aesthetic goals before selecting the appropriate surgical approach.",
        },
        {
            number: "02",
            title: "Anaesthesia",
            text: "Brow lift surgery may be performed under general anaesthesia or IV sedation with local anaesthesia, depending on the surgical plan.",
        },
        {
            number: "03",
            title: "Endoscopic technique",
            text: "a few small scalp incisions and a camera-guided lift — less invasive, shorter recovery.",
        },
        {
            number: "04",
            title: "Traditional (coronal) technique",
            text: "a longer incision across/behind the hairline — used for more significant sagging.",
        },
        {
            number: "05",
            title: "Excess tissue",
            text: "●	Excess tissue is repositioned, muscles causing frown lines may be adjusted, and incisions are closed with sutures or staples (removed at about 1 week).",
        },
    ];


    const recoveryTimeline = [
        {
            title: "Day of Surgery",
            text: "Gentle walking is encouraged. Keep your head elevated.",
        },
        {
            title: "Day 1–2",
            text: "showering permitted, gentle around incisions.",
        },
        {
            title: "Day 10-14",
            text: "most swelling and bruising resolved.",
        },
        {
            title: "Week 1",
            text: "return to a desk job (many patients manage sooner).",
        },
        {
            title: "Day 1–2",
            text: "driving resumes once off prescription pain medication and mobility is normal",
        },
    ];

    const faqs = [
        {
            question: 'Who should consider a brow lift?',
            answer:
                "Anyone with visibly drooping eyebrows, deep horizontal forehead lines, or a tired/angry resting expression that doesn't reflect how they feel may be a good candidate. Dr. Nerkar evaluates forehead height, skin laxity, and brow position before recommending surgery."
        },
        {
            question: 'How painful is recovery?',
            answer:
                'Most patients report a sensation of tightness and mild discomfort rather than sharp pain, well controlled with prescribed medication.'
        },
        {
            question: "What's the difference between endoscopic and traditional brow lift?",
            answer:
                'Endoscopic brow lift uses small, camera-guided incisions and suits mild-to-moderate sagging with a quicker recovery. Traditional brow lift uses a longer incision and is better suited to more significant sagging or when combined with other facial procedures.'
        },
        {
            question: 'Can a brow lift be combined with other procedures?',
            answer:
                'Yes. When performed alone, buccal fat removal is typically performed under local anaesthesia. If it is combined with other facial procedures, general anaesthesia may be considered when appropriate.'
        },
        {
            question: 'What does a brow lift cost in Nashik?',
            answer:
                'Cost depends on the technique used (endoscopic vs traditional), anaesthesia, and whether it is combined with another procedure. Dr. Nerkar provides a personalised estimate after assessing your forehead and brow anatomy.'
        }
      ];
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
        <SEO page="browLift" />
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

                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                        <span className="hover:text-[#456D30] cursor-pointer">
                            Home
                        </span>

                        <span>/</span>

                        <span className="hover:text-[#456D30] cursor-pointer">
                            Treatments
                        </span>

                        <span>/</span>

                        <span className="text-[#D4AF37] font-medium">
                            Brow Lift Surgery
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">

                        {/* Hero Content */}
                        <div>

                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                                Facial Rejuvenation
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-[#fff]">
                                Brow Lift Surgery
                                <span className="block text-[#456D30] mt-2">
                                    (Forehead Lift) in Nashik
                                </span>
                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#9A7620]">
                                Lift. Rejuvenate. Look Refreshed.
                            </p>

                            {/* <p className="mt-6 text-sm sm:text-base leading-7 text-gray-600 max-w-2xl">
                                A drooping brow line is one of the earliest and most
                                noticeable signs of facial aging — it can make even a
                                well-rested person look tired, angry, or older than they
                                feel. Brow lift surgery, also called a forehead lift,
                                repositions the eyebrows, softens forehead furrows, and
                                opens up the eye area for a naturally refreshed look.
                                At Aakar Aesthetics, Nashik, Dr. Kiran Nerkar customises
                                the surgical approach — endoscopic or traditional — to
                                each patient's skin elasticity, forehead height, and
                                aesthetic goals.
                            </p> */}

                            <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl">

                                <div className="bg-white border border-[#456D30]/10 rounded-xl p-4 shadow-sm">
                                    <Clock3 className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        1–1.5 Hrs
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
                                    <Sparkles className="w-5 h-5 text-[#456D30] mb-2" />

                                    <p className="text-sm font-bold text-gray-900">
                                        Long-Lasting
                                    </p>

                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Natural-looking results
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
                                    href="tel:+919822000000"
                                    className="inline-flex items-center justify-center gap-2 bg-white border border-[#456D30]/20 text-[#456D30] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#456D30]/5 transition-all"
                                >
                                    <Phone className="w-4 h-4" />
                                    Talk to Us
                                </a>

                            </div>

                        </div>

                        {/* Hero Image */}
                        <div className="relative">

                            <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-[2rem] blur-2xl" />

                            <div className="relative bg-white rounded-[1.5rem] p-3 border border-[#456D30]/15 shadow-xl">

                                <div className="overflow-hidden rounded-[1.1rem] aspect-[4/3.5]">
                                    <img
                                        src={browliftsurgery}
                                        alt="Brow Lift Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">

                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Facial Rejuvenation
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
                            Understanding The Procedure
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            What Is Brow Lift Surgery?
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        A brow lift surgery is also known as a forehead lift surgery. It opens up the eye area of a person’s face. A drooping brow line makes a person look older and unhappy. Forehead lift erases all these problems and gives a young and fresh look. There are endoscopic and traditional procedures, and at Aakar Aesthetics, these are performed with expertise by the cosmetic surgeon in Nashik.

                        </p>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                            Brow lift surgery, also called a forehead lift,
                            repositions the eyebrows, softens forehead furrows,
                            and opens up the eye area for a naturally refreshed
                            appearance. At Aakar Aesthetics, Nashik, Dr. Kiran
                            Nerkar customises the surgical approach according to
                            your skin elasticity, forehead height, brow position,
                            and aesthetic goals.
                        </p>

                    </div>

                </div>
            </section>
            {/* BENEFITS */}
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
            
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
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
                SURGICAL VS NON-SURGICAL
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-3xl mx-auto mb-10">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Choosing The Right Approach
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Surgical vs Non-Surgical Brow Lift
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-5">
                            Botox and thread lifts can offer a temporary, subtle brow lift lasting 3-4 months,
                            and are a reasonable first step for early sagging. Surgical brow lift is the appropriate 
                            choice when forehead furrows are deep-set, eyebrow position has dropped significantly, 
                            or results need to last for years rather than months. 
                            Dr. Nerkar will advise which route suits your degree of sagging during consultation.
                        </p>

                    </div>

                    {/* <div className="grid md:grid-cols-2 gap-5">

                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-7 shadow-sm">

                            <div className="w-11 h-11 rounded-xl bg-[#456D30]/8 flex items-center justify-center mb-5">
                                <Sparkles className="w-5 h-5 text-[#456D30]" />
                            </div>

                            <h3 className="font-serif text-xl font-bold text-gray-900">
                                Non-Surgical Brow Lift
                            </h3>

                            <p className="text-xs leading-6 text-gray-600 mt-3">
                                Botox and thread lifts may provide a subtle
                                temporary improvement in brow position and can
                                be considered for early or mild sagging.
                            </p>

                            <div className="mt-5 flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                                <span className="text-xs text-gray-600 leading-5">
                                    Temporary results, typically around 3–4
                                    months depending on the treatment.
                                </span>
                            </div>

                        </div>

                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-7 shadow-sm">

                            <div className="w-11 h-11 rounded-xl bg-[#456D30]/8 flex items-center justify-center mb-5">
                                <Stethoscope className="w-5 h-5 text-[#456D30]" />
                            </div>

                            <h3 className="font-serif text-xl font-bold text-gray-900">
                                Surgical Brow Lift
                            </h3>

                            <p className="text-xs leading-6 text-gray-600 mt-3">
                                Surgical brow lift may be appropriate when
                                forehead furrows are deep-set, the eyebrows
                                have dropped significantly, or longer-lasting
                                correction is desired.
                            </p>

                            <div className="mt-5 flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                                <span className="text-xs text-gray-600 leading-5">
                                    Provides longer-lasting correction than
                                    temporary non-surgical treatments.
                                </span>
                            </div>

                        </div>

                    </div> */}
{/* 
                    <p className="text-center text-xs text-gray-500 mt-6">
                        Dr. Nerkar will advise which treatment route is most
                        suitable for your degree of brow and forehead sagging
                        during consultation.
                    </p> */}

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
                            What Happens During Brow Lift Surgery?
                        </h2>

                        <p className="text-sm leading-6 text-white/65 mt-4">
                            Every procedure is planned according to your facial
                            anatomy and individual aesthetic goals.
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
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                After Your Procedure
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Brow Lift Recovery Timeline
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Recovery varies from patient to patient.
                                Gentle walking is encouraged on the day of
                                surgery, while keeping the head elevated can
                                help minimise swelling. Most swelling and
                                bruising gradually improves over the first
                                10–14 days.
                            </p>

                            <div className="mt-7 bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-5">

                                <div className="flex gap-3">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                        Your surgeon will provide personalised
                                        instructions about wound care, activity,
                                        medication, follow-up visits and
                                        returning to normal activities.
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
                RESULTS DURATION
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="bg-white border border-[#456D30]/10 rounded-3xl p-8 sm:p-10 text-center shadow-sm">

                        <div className="w-12 h-12 mx-auto rounded-full bg-[#456D30]/10 flex items-center justify-center">
                            <Clock3 className="w-5 h-5 text-[#456D30]" />
                        </div>

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                            Long-Lasting Facial Rejuvenation
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            How Long Do Brow Lift Results Last?
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 max-w-3xl mx-auto mt-5">
                            When performed by a board-certified surgeon, brow lift results typically last many years. Natural aging continues afterward, so maintaining results is helped by daily sunscreen, a nutrient-rich diet, and not smoking.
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
                          Buccal Fat Removal FAQs
                        </h2>
            
                        <p className="text-xs sm:text-sm text-gray-500 mt-3 max-w-2xl mx-auto">
                          Answers to common questions about buccal fat pad reduction,
                          candidacy, recovery and pricing.
                        </p>
            
                      </div>
            
                      <div className="space-y-3">
            
                        {faqs.map((faq, index) => {
                          const isOpen = openFaq === index;
            
                          return (
                            <div
                              key={index}
                              className={`border rounded-2xl overflow-hidden transition-all ${isOpen
                                  ? 'border-[#456D30]/30 bg-[#F9F8F3]'
                                  : 'border-gray-200 bg-white'
                                }`}
                            >
            
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenFaq(isOpen ? null : index)
                                }
                                className="w-full flex items-center justify-between gap-4 text-left px-5 py-5"
                                aria-expanded={isOpen}
                              >
            
                                <span className="font-serif font-bold text-sm sm:text-base text-gray-900">
                                  {faq.question}
                                </span>
            
                                <ChevronDown
                                  className={`w-5 h-5 text-[#456D30] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''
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
                        Begin Your Transformation
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                        Ready for a More Refreshed Look?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss your brow position, facial concerns
                        and suitable treatment options.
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
                            href="tel:+919822000000"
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
            <TreatmentExtras id="browlift" />
        </main>
            </> 
    );
};

export default BrowLift;
