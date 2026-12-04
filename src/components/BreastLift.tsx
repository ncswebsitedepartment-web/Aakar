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
    Calendar,
    Phone,
    Scissors,
    Activity,
    UserRound,
} from "lucide-react";
import breastLift from "../assets/BreastLift.webp";
import breastliftimage1 from "../assets/breastliftimage1.webp";
import TreatmentExtras from "./TreatmentExtras";

const BreastLift: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    /* =========================================================
       BENEFITS
    ========================================================== */

    const benefits = [
        {
            icon: Heart,
            title: "Restored Breast Position",
            text: "A breast lift raises sagging breasts and repositions the breast tissue and nipple-areola complex to a more youthful position.",
        },
        {
            icon: Sparkles,
            title: "Improved Breast Shape",
            text: "Mastopexy reshapes flattened, elongated or sagging breasts to create a more balanced and natural contour.",
        },
        {
            icon: UserRound,
            title: "Nipple Repositioning",
            text: "The nipple and areola can be repositioned higher on the breast, while enlarged areolas may also be reduced when appropriate.",
        },
        {
            icon: Scissors,
            title: "Excess Skin Removal",
            text: "Stretched and excess skin is removed to tighten the breast envelope and improve overall breast contour.",
        },
        {
            icon: ShieldCheck,
            title: "Personalised Technique",
            text: "The incision pattern and degree of lift are selected according to your breast size, shape, skin elasticity and degree of sagging.",
        },
        {
            icon: Activity,
            title: "Combination Options",
            text: "A breast lift can sometimes be combined with augmentation or reduction depending on your goals, anatomy and overall health.",
        },
    ];

    /* =========================================================
       PROCEDURE STEPS
    ========================================================== */

    const procedureSteps = [
        {
            number: "01",
            title: "Anesthesia ",
            text: "Medications are administered for your comfort during the surgical procedure. The choices include intravenous sedation and general anesthesia. Your doctor will recommend the best choice for you.",
        },
        {
            number: "02",
            title: "Incisions",
            text: "There are three common incision patterns: Around the areola , Around the areola and vertically down from the areola to the breast crease , Around the areola, vertically down from the breast crease and horizontally along the breast crease",
        },
        {
            number: "03",
            title: "Reshaping",
            text: "underlying breast tissue is lifted and reshaped, the nipple-areola complex is repositioned higher, enlarged areolas are reduced if needed, and excess skin is removed.",
        },
        {
            number: "04",
            title: "Closing",
            text: "remaining skin is tightened and incisions closed with layered internal sutures and skin closure (sutures, adhesive strips or surgical tape, depending on your surgeon's approach).",
        },

    ];

    /* =========================================================
       RECOVERY
    ========================================================== */

    const recoveryTimeline = [
        {
            title: "First Few Days",
            text: "An elastic bandage or surgical support bra is typically worn to reduce swelling and support healing tissue.",
        },
        {
            title: "Around 1 Week",
            text: "A temporary drain may be used in some cases to remove excess fluid.",
        },
        {
            title: "Weeks 4–6+",
            text: "Most patients resume light normal activity within about 1 week, with fuller recovery — including a return to exercise and heavy lifting — generally taking 4–6 weeks (individual variation applies).",
        },
        {
            title: "Follow-up",
            text: "Visits allow your surgeon to monitor healing and remove sutures or drains if used.",
        },
    ];

    /* =========================================================
       FAQ
    ========================================================== */

    const faqs = [
        {
            question: "What is breast lift surgery?",
            answer:
                "Breast lift surgery, or mastopexy, raises and reshapes sagging breasts by removing excess skin and repositioning the nipple-areola complex. It primarily changes breast position and shape rather than significantly increasing breast volume.",
        },
        {
            question: "Who is a good candidate for a breast lift?",
            answer:
                "Women who are physically healthy, at a stable weight, do not smoke, and are bothered by breast sagging, flattening, loss of shape or downward-pointing nipples may be suitable candidates. A physical examination is needed to confirm suitability and determine the appropriate technique.",
        },
        {
            question: "Will a breast lift make my breasts bigger?",
            answer:
                "No. A breast lift primarily changes breast shape and position rather than volume. If you also want increased fullness, a lift can sometimes be combined with breast augmentation using implants.",
        },
        {
            question: "How long does breast lift recovery take?",
            answer:
                "Many patients resume light normal activity within about one week. A fuller recovery, including returning to exercise and heavy lifting, generally takes around 4–6 weeks, although individual healing varies.",
        },
        {
            question: "Will I have visible scars after a breast lift?",
            answer:
                "Yes. Because mastopexy involves removing and repositioning skin, some permanent scarring is expected. The pattern depends on your anatomy and the amount of correction required. Scars generally fade and soften over time but do not disappear completely.",
        },
        {
            question: "Can I get a breast lift before having children?",
            answer:
                "A breast lift is generally recommended after childbearing is complete because pregnancy can change breast shape and potentially reduce or reverse the results. If you are planning future pregnancies, discuss the timing with your surgeon.",
        },
        {
            question: "Is a breast lift the same as breast augmentation?",
            answer:
                "No. A breast lift repositions and reshapes sagging breast tissue, while breast augmentation increases breast volume, usually with implants. The two procedures solve different problems and can sometimes be performed together.",
        },
        {
            question: "Can a breast lift be combined with implants or reduction?",
            answer:
                "Yes, in many cases. A lift can be combined with augmentation for patients who want both elevation and fullness, or with reduction for patients who want their breasts to be both smaller and lifted. Suitability is assessed individually.",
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
     <SEO page="breastlift" />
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

            <section className="relative bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f] overflow-hidden">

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

                        <span className="text-[#456D30] font-medium">
                            Breast Lift
                        </span>

                    </div>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">

                        {/* =================================================
                            HERO CONTENT
                        ================================================== */}

                        <div>

                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">

                                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />

                                Breast & Body Aesthetic Surgery

                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-[#fff]">

                                Breast Lift Surgery

                                <span className="block text-[#D4AF37] mt-2">
                                    (Mastopexy) in Nashik
                                </span>

                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#9A7620]">
                                Lift. Reshape. Restore Confidence.
                            </p>


                            {/* Stats */}

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 max-w-xl">

                                {/* Card 1 */}
                                <div className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-white/[0.06] backdrop-blur-md p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-white/[0.09]">

                                    {/* Glow */}
                                    <div className="absolute -top-8 -right-8 w-20 h-20 bg-[#D4AF37]/10 rounded-full blur-2xl group-hover:bg-[#D4AF37]/20 transition-all" />

                                    <div className="relative">

                                        <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mb-3">
                                            <Heart className="w-4.5 h-4.5 text-[#D4AF37]" />
                                        </div>

                                        <p className="text-sm font-semibold text-white">
                                            Lift & Reshape
                                        </p>

                                        <p className="text-[10px] leading-4 text-white/50 mt-1.5">
                                            Corrects breast position
                                        </p>

                                    </div>
                                </div>


                                {/* Card 2 */}
                                <div className="group relative overflow-hidden rounded-2xl border border-[#456D30]/30 bg-[#456D30]/10 backdrop-blur-md p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#456D30]/60 hover:bg-[#456D30]/15">

                                    <div className="absolute -top-8 -right-8 w-20 h-20 bg-[#456D30]/20 rounded-full blur-2xl group-hover:bg-[#456D30]/30 transition-all" />

                                    <div className="relative">

                                        <div className="w-9 h-9 rounded-xl bg-[#456D30]/20 border border-[#456D30]/30 flex items-center justify-center mb-3">
                                            <ShieldCheck className="w-4.5 h-4.5 text-[#8FBC72]" />
                                        </div>

                                        <p className="text-sm font-semibold text-white">
                                            Personalised
                                        </p>

                                        <p className="text-[10px] leading-4 text-white/50 mt-1.5">
                                            Technique selection
                                        </p>

                                    </div>
                                </div>


                                {/* Card 3 */}
                                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-md p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.09]">

                                    <div className="absolute -top-8 -right-8 w-20 h-20 bg-[#D4AF37]/10 rounded-full blur-2xl group-hover:bg-[#D4AF37]/20 transition-all" />

                                    <div className="relative">

                                        <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center mb-3">
                                            <Scissors className="w-4.5 h-4.5 text-[#D4AF37]" />
                                        </div>

                                        <p className="text-sm font-semibold text-white">
                                            Shape Focused
                                        </p>

                                        <p className="text-[10px] leading-4 text-white/50 mt-1.5">
                                            Excess skin removal
                                        </p>

                                    </div>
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
                                        src={breastLift}
                                        alt="Breast Lift Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />

                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">

                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Breast Lift Care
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
                            Understanding Mastopexy
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Lifting The Breasts, Restoring Shape
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                            Breast lift surgery is also known as mastopexy. This surgery is useful to raise the breasts by removing excess skin and 
                            tightening the surrounding tissue in order to reshape and support the new breast contour. A breast lift will reduce the 
                            size of the enlarged areola as well. A woman’s breasts lose their youthful shape and firmness over time due to the reason 
                            of Pregnancy, Breastfeeding, Weight fluctuations, Aging, Gravity or Heredity. Breast lift surgery can restore your figure
                            with a breast profile that is more youthful and uplifted. It does not change the size of your breasts or rounds out the 
                            upper part of your breast
                        </p>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                        It can also be done in combination with breast augmentation or breast reduction depending on the requirement. You can go for 
                        breast lift and breast augmentation with implant surgery if you want your breasts
                        to look fuller. And if you want your breasts to look smaller, you can go for breast lift and breast reduction surgery.
                        </p>
                        
                    </div>

                </div>

            </section>

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-4xl mx-auto">

                        {/* <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Understanding Mastopexy
                        </p> */}

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            What Is a Breast Lift (Mastopexy)?
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        Mastopexy, also called a breast lift, is an operation where a surgeon repositions your nipple higher on your chest wall. They also remove any excess skin and tighten the surrounding tissue.If you’re considering a surgical breast lift, one way to see if it might help you is to put a pencil under your breast and see if it stays there. If it does, a breast lift might be an option.You may choose to have this procedure if you are bothered by the appearance or feel of breasts that are droopy, flat, or have an areola that’s gotten larger.

                        </p>

                    </div>

                </div>

            </section>
            
{/* BREAST AUGMENTATION OVERVIEW */}
<section className="py-14 lg:py-10 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* LEFT SIDE - IMAGES */}
            <div className=" gap-4">
                <div className="relative overflow-hidden rounded-2xl shadow-md">
                    <img
                        src={breastliftimage1}
                        alt="Breast augmentation treatment overview"
                        className="w-full h-64 sm:h-80 object-cover"
                        loading="lazy"
                    />
                </div>
            </div>

            {/* RIGHT SIDE - CONTENT */}
            <div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3 leading-tight">
                The Procedure: 
                    <span className="block text-[#456D30] mt-1">
                    What does it involve?
                    </span>
                </h2>

                <div className="w-14 h-0.5 bg-[#D4AF37] mt-5" />

                <p className="text-sm leading-7 text-gray-600 mt-6">
                The procedure involves the three types of technique depending upon the form of gynecomastia. In most of the cases the
                 incision is made where the areola and chest skin meet. The incision is small and unnoticeable once faded.
                 Some cases involve a repositioning of the nipple to a higher level. Liposuction may also be used to contour the chest.
                </p>
            </div>

        </div>
    </div>
</section>
            {/* =========================================================
                WHAT CAUSES SAGGING / CANDIDACY
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Understanding Breast Ptosis
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                What Causes Breasts to Sag?
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Breast ptosis develops through a combination of
                                natural and life-related changes. Pregnancy,
                                breastfeeding, weight fluctuations, aging,
                                gravity, genetics and skin quality can all
                                contribute to changes in breast position.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-3 mt-6">

                                {[
                                    "Pregnancy",
                                    "Breastfeeding",
                                    "Weight fluctuation",
                                    "Natural aging",
                                    "Gravity over time",
                                    "Genetics & skin quality",
                                ].map((item, index) => (

                                    <div
                                        key={index}
                                        className="flex items-start gap-3 bg-white border border-[#456D30]/10 rounded-xl p-4"
                                    >

                                        <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                                        <span className="text-xs leading-5 text-gray-600">
                                            {item}
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>

                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-6 lg:p-8">

                            <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">

                                <UserRound className="w-6 h-6 text-[#456D30]" />

                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                                Candidate Assessment
                            </p>

                            <h3 className="font-serif text-2xl font-bold text-[#1F2925] mt-3">
                                Am I a Good Candidate?
                            </h3>

                            <p className="text-sm leading-7 text-gray-600 mt-4">
                                You may be a suitable candidate if:
                            </p>

                            <div className="space-y-3 mt-5">

                                {[
                                    "You are physically healthy, at a stable weight, and do not smoke",
                                    "You are bothered by the feeling that your breasts sag, feel flattened, or have lost shape",
                                    "Your nipples sit at or below the breast crease when unsupported",
                                    "Your nipples and areolas point downward",
                                    "You have stretched skin, loss of elasticity, or enlarged areolas",
                                    "One breast is positioned lower than the other",
                                ].map((item, index) => (

                                    <div
                                        key={index}
                                        className="flex items-start gap-3"
                                    >

                                        <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-1" />

                                        <span className="text-xs leading-5 text-gray-600">
                                            {item}
                                        </span>

                                    </div>

                                ))}

                            </div>

                            <p className="text-[11px] text-gray-500 leading-5 mt-6">
                                A commonly cited informal indicator is whether a pencil placed under the breast (in the crease) stays in place — if it does, some degree of ptosis is present. This is a general reference point, not a diagnostic test; your surgeon will assess the actual degree of sagging and appropriate technique during a physical examination.
                                This is a highly personal decision. A breast lift should be something you want for yourself — not a response to comparison with others or unrealistic image standards.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* =========================================================
                WHAT BREAST LIFT DOES / DOES NOT DO
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Lift vs Volume
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            What a Breast Lift Does — and Doesn't Do
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                    </div>

                    <div className="grid md:grid-cols-2 gap-5 mt-10">

                        <div className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-6">

                            <div className="flex items-center gap-3">

                                <CheckCircle2 className="w-5 h-5 text-[#456D30]" />

                                <h3 className="font-serif text-xl font-bold text-[#1F2925]">
                                You’ll be able to retain your new look longer if you:
                                </h3>

                            </div>

                            <ul className="space-y-3 mt-5">

                                {[
                                    "Maintain your weight.",
                                    "Keep a healthy lifestyle.",
                             
                                ].map((item, index) => (

                                    <li
                                        key={index}
                                        className="flex gap-3 text-sm text-gray-600"
                                    >

                                        <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                                        {item}

                                    </li>

                                ))}

                            </ul>
                            <p className="text-sm leading-7 text-black/65 mt-5">
                            Following your physician’s instructions is essential to the success of your surgery. It’s important that the surgical incisions are not subjected to excessive force, swelling, abrasion or motion during the time of healing. Your doctor will give you specific instructions on how to care for yourself.
                            </p>

                        </div>

                        <div className="bg-[#1F2925] rounded-2xl p-6 text-white">

                            <div className="flex items-center gap-3">

                                <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />

                                <h3 className="font-serif text-xl font-bold">
                                    Important to Know
                                </h3>

                            </div>

                            <p className="text-sm leading-7 text-white/65 mt-5">
                            The results of your breast lift surgery are immediately visible. Over time, post-surgical swelling will resolve and incision lines will fade.
                            </p>
                            <p className="text-sm leading-7 text-white/65 mt-5">
       The final results of your breast lift will appear over the next few months as breast shape and position continue to settle.Incision lines are permanent but will continue to fade over time. The results of your breast lift surgery will be long-lasting. Over time, your breasts can continue to change due to aging and gravity.
                            </p>


                        </div>

                    </div>

                </div>

            </section>

            {/* =========================================================
                HOW BREAST LIFT WORKS
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#1F2925] text-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                            Your Treatment Journey
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3">
                            How Breast Lift Surgery Works
                        </h2>

                        <p className="text-sm leading-6 text-white/65 mt-4">
                            The surgical approach is selected according to your
                            breast anatomy, skin elasticity, nipple position,
                            degree of sagging and desired outcome.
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
                INCISION PATTERNS
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Surgical Planning
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Common Breast Lift Incision Patterns
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                            The incision pattern depends on the degree of
                            sagging, amount of excess skin, breast shape,
                            nipple position and skin elasticity.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-3 gap-5 mt-10">

                        {[
                            {
                                number: "01",
                                title: "Around the Areola",
                                text: "for milder degrees of sagging.",
                            },
                            {
                                number: "02",
                                title: "Lollipop",
                                text: "An incision around the areola with a vertical line down to the breast crease may be used for moderate sagging.",
                            },
                            {
                                number: "03",
                                title: "Anchor",
                                text: "An incision around the areola, vertically down and along the breast crease may be appropriate for more significant sagging or excess skin.",
                            },
                        ].map((item, index) => (

                            <div
                                key={index}
                                className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-6"
                            >

                                <div className="w-10 h-10 rounded-full bg-[#456D30] text-white flex items-center justify-center">

                                    <span className="text-xs font-bold">
                                        {item.number}
                                    </span>

                                </div>

                                <h3 className="font-serif text-xl font-bold text-gray-900 mt-5">
                                    {item.title}
                                </h3>

                                <p className="text-xs leading-6 text-gray-600 mt-3">
                                    {item.text}
                                </p>

                            </div>

                        ))}

                    </div>

                    <div className="max-w-3xl mx-auto mt-8 bg-white border border-[#456D30]/10 rounded-2xl p-5">

                        <div className="flex gap-3">

                            <Scissors className="w-5 h-5 text-[#456D30] shrink-0" />

                            <p className="text-xs leading-6 text-gray-600">
                                All breast lift incision lines are permanent,
                                although they typically fade and soften
                                considerably over time. The safest and most
                                effective incision pattern is determined by your
                                anatomy and the correction required, rather
                                than by scar length alone.
                            </p>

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
                                Breast Lift Recovery Timeline
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">

                                Recovery varies from patient to patient.
                                Swelling, bruising, tightness and temporary
                                changes in breast sensation can occur during
                                the early healing period.

                            </p>

                            <div className="mt-7 bg-white border border-[#456D30]/10 rounded-2xl p-5">

                                <div className="flex gap-3">

                                    <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">

                                        A support bra or elastic bandage may be
                                        recommended. A temporary drain may also
                                        be used in some cases. Your surgeon will
                                        provide personalised instructions for
                                        wound care, medication, follow-up and
                                        activity restrictions.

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
                RISKS & SCARRING
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid md:grid-cols-2 gap-6">

                        <div className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-6">

                            <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">

                                <ShieldCheck className="w-6 h-6 text-[#456D30]" />

                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                                Safety & Expectations
                            </p>

                            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2925] mt-3">
                                Risks & Possible Complications
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-4">
                                Complications after breast lift surgery are relatively uncommon but can include bleeding, infection, unfavorable or wider scarring, changes in nipple or breast sensation, asymmetry, and, in rare cases, issues with nipple/areola blood supply. Smoking and certain medical conditions increase risk. Following your surgeon's pre- and post-operative instructions — including avoiding smoking and unnecessary strain on incisions during healing — meaningfully reduces these risks.
                            </p>

                            <p className="text-xs leading-6 text-gray-500 mt-4">
                                Smoking and certain medical conditions can
                                increase surgical risk. Following your
                                surgeon's pre- and post-operative instructions
                                helps support safe healing.
                            </p>

                        </div>

                        <div className="bg-[#1F2925] rounded-2xl p-6 text-white">

                            <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">

                                <Scissors className="w-6 h-6 text-[#D4AF37]" />

                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold mt-5">
                                Understanding Scars
                            </p>

                            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-3">
                                What to Expect From Scarring
                            </h2>

                            <p className="text-sm leading-7 text-white/65 mt-4">
                                Because a lift involves skin removal and repositioning, some permanent scarring is expected. Scar visibility depends on the incision pattern used, your skin type, and individual healing. Many patients want the smallest possible scar, but the safest and most effective incision pattern is determined by your anatomy — not by scar size alone. Your surgeon will explain the trade-offs for your specific case.
                            </p>



                        </div>

                    </div>

                </div>

            </section>

            {/* =========================================================
                RESULTS & PREGNANCY
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

                        <div>
                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            How to Prepare for Mastopexy
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                            The first step is to consult with a plastic surgeon. When you do, tell the surgeon what your goals are. If you’re also getting breast implants, bring photos showing the size and shape of the breasts you’d like.The surgeon will consider your health and describe your options. The surgeon should also explain the procedure in detail and go over the risks and what the recovery will be like.Complications after breast lifts are relatively rare. The main three are bleeding, infection, and scarring.
                            </p>

                            <p className="text-sm leading-7 text-gray-600 mt-4">
                            Your surgeon will give you instructions for preparing that will help lower your risk of complications. Those instructions will include such things as not smoking, making sure you are off medications that may make bleeding more likely, and taking antibiotics if necessary.You should also start planning for the recovery period. For instance, you will have to avoid heavy lifting for at least 4 to 6 weeks after your breast lift. If you have young children, you may need to line up help.
                            </p>

                        </div>

                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-6">

                            <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">

                                <Heart className="w-6 h-6 text-[#456D30]" />

                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                                Future Pregnancy
                            </p>

                            <h3 className="font-serif text-2xl font-bold text-[#1F2925] mt-3">
                                Breast Lift & Pregnancy
                            </h3>

                            <p className="text-sm leading-7 text-gray-600 mt-4">
                            Breast surgery should be entertained after child bearing is completed.Changes that occur in the breasts during pregnancy can minimize or reverse the improvement a breast lift provides.Likewise, significant weight loss after breast surgery can negatively impact breast appearance.
                            </p>

                            {/* <p className="text-xs leading-6 text-gray-500 mt-4">
                                If you are planning future pregnancies, discuss
                                the timing of surgery with your surgeon.
                            </p> */}

                        </div>

                    </div>

                </div>

            </section>

            {/* =========================================================
                COMPARISON
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Choosing the Right Procedure
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Lift vs Augmentation vs Reduction
                        </h2>

                    </div>

                    <div className="mt-10 overflow-x-auto rounded-2xl border border-[#456D30]/10">

                        <table className="w-full min-w-[700px] text-left border-collapse">

                            <thead>

                                <tr className="bg-[#1F2925] text-white">

                                    <th className="p-4 text-sm font-serif">
                                        Procedure
                                    </th>

                                    <th className="p-4 text-sm font-serif">
                                        Primary Goal
                                    </th>

                                    <th className="p-4 text-sm font-serif">
                                        Changes Volume?
                                    </th>

                                    <th className="p-4 text-sm font-serif">
                                        Changes Position / Shape?
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                <tr className="border-b border-gray-100">

                                    <td className="p-4 text-sm font-bold text-gray-900">
                                        Breast Lift
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Correct sagging and restore a more
                                        youthful position
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        No significant change
                                    </td>

                                    <td className="p-4 text-xs text-[#456D30] font-semibold">
                                        Yes
                                    </td>

                                </tr>

                                <tr className="border-b border-gray-100">

                                    <td className="p-4 text-sm font-bold text-gray-900">
                                        Breast Augmentation
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Increase volume and fullness
                                    </td>

                                    <td className="p-4 text-xs text-[#456D30] font-semibold">
                                        Increases
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Can improve shape as a secondary effect
                                    </td>

                                </tr>

                                <tr>

                                    <td className="p-4 text-sm font-bold text-gray-900">
                                        Breast Reduction
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Reduce excess breast weight and volume
                                    </td>

                                    <td className="p-4 text-xs text-[#456D30] font-semibold">
                                        Decreases
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Yes, as a result of tissue removal
                                    </td>

                                </tr>

                            </tbody>

                        </table>

                    </div>

                </div>

            </section>

            {/* =========================================================
                COMBINATION PROCEDURES
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Personalised Options
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Combining a Breast Lift with Other Procedures
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                            A breast lift is frequently combined with another procedure depending on the patient's goals:
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-5 mt-10">

                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-6">

                            <div className="w-10 h-10 rounded-full bg-[#456D30] text-white flex items-center justify-center">

                                <span className="text-xs font-bold">
                                    01
                                </span>

                            </div>

                            <h3 className="font-serif text-xl font-bold text-gray-900 mt-5">
                                Lift + Augmentation
                            </h3>

                            <p className="text-xs leading-6 text-gray-600 mt-3">
                                for patients who want breasts that are both lifted and fuller.
                            </p>

                        </div>

                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-6">

                            <div className="w-10 h-10 rounded-full bg-[#456D30] text-white flex items-center justify-center">

                                <span className="text-xs font-bold">
                                    02
                                </span>

                            </div>

                            <h3 className="font-serif text-xl font-bold text-gray-900 mt-5">
                                Lift + Reduction
                            </h3>

                            <p className="text-xs leading-6 text-gray-600 mt-3">
                                for patients who want breasts that are both lifted and smaller
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* =========================================================
                WHY AAKAR
            ========================================================== */}

            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-3xl mx-auto">

                        <div className="w-12 h-12 mx-auto rounded-xl bg-[#456D30]/10 flex items-center justify-center">

                            <Stethoscope className="w-6 h-6 text-[#456D30]" />

                        </div>

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                            Personalised Surgical Planning
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Why Consult Dr. Kiran Nerkar at Aakar Aesthetics?
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                            Dr. Kiran Nerkar underwent Superspeciality training in Plastic, Aesthetic and Reconstructive Surgery and practices at Aakar Aesthetics in Nashik, Maharashtra. Implant selection, placement and incision choice are individualized decisions that depend on a physical examination and a detailed conversation about your goals.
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
                            Brow Lift Surgery FAQs
                        </h2>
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
                                        onClick={() =>
                                            setOpenFaq(isOpen ? null : index)
                                        }
                                        className="w-full flex items-center justify-between gap-4 text-left px-5 py-5"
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
                        Begin Your Breast Lift Journey
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                        Ready to Restore Your Breast Shape?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss breast sagging, your desired shape,
                        suitable lift techniques and whether a combination
                        procedure may be appropriate for you.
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
            <TreatmentExtras id="breastlift" />
        </main>
        </> 
    );
};

export default BreastLift;

