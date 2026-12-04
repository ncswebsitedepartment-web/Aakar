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

import breastReduction from "../assets/BreastReduction.jpeg";
import TreatmentExtras from "./TreatmentExtras";

const BreastReduction: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const reasons = [
        {
            icon: Heart,
            title: "Relieve Back & Neck Pain",
            text: "Reduce the physical strain caused by excessively large or heavy breasts and improve everyday comfort.",
        },
        {
            icon: Activity,
            title: "Reduce Shoulder Strain",
            text: "Relieve painful bra-strap grooves and shoulder pressure associated with carrying excess breast weight.",
        },
        {
            icon: ShieldCheck,
            title: "Reduce Skin Irritation",
            text: "Address recurrent irritation, rash and chafing beneath the breast crease caused by excess breast tissue.",
        },
        {
            icon: UserRound,
            title: "Improve Proportion",
            text: "Create smaller, lighter and better-proportioned breasts suited to your body frame and personal goals.",
        },
    ];

    const candidatePoints = [
        "You have backaches, neck aches, or skin irritation under your breasts.",
        "You have difficulty breathing and notice grooves in your shoulders from your bra straps.",
        "You have poor posture or numbness in parts of your breasts and upper chest from excessive breast weight.",
        "You find it nearly impossible to buy dresses and blouses and difficult to find tops and bras that fit.",
        "You are very unhappy with your appearance because of your breast size.",
        "You are in good health with no active diseases or pre-existing medical conditions.",
        "You have realistic expectations of the outcome of your surgery. You must be able to discuss what you want with your plastic surgeon so that you can reach an understanding of what can realistically be achieved.",
        "Your skin has adequate elasticity, so it can resume its former tightness following surgery.",
        "You are mentally and emotionally stable. Breast reduction requires patience and stability to deal with the healing period.",
        "You are old enough so that your breast development has stopped.",
        "You have finished having children and breastfeeding, because this can have significant and unpredictable effects on the size and shape of your breasts. Nevertheless, many women decide to undergo breast reduction before having children and feel that they can address any subsequent changes later. If you plan to breastfeed in the future, you should discuss this with your plastic surgeon",
        "A history of irregular mammograms, undiagnosed lumps or other types of masses, severe obesity, diabetes, wound healing disorders, current breastfeeding, smoking, clotting disorders or a family history of them, and heart or circulatory disorders are all contraindications for breast reduction.",
        "If you are in good general health and have a positive attitude and realistic expectations, you are most likely a good candidate for this procedure.",
    ];

    const proceduralInfo = [
        "Dr Kiran Nerkar  will use a surgical marker on your skin to indicate where the incisions will be. These markings are especially important, because your breasts change shape once you are lying on your back on the operating table.",
        "Most surgeons prefer general anesthesia for this procedure. A few may perform breast reduction with intravenous sedation, also known as “twilight sedation.”",
        "Your incision pattern will depend on the size of your breasts, how much your breasts sag and where your nipple-areola complex is positioned. With each technique the areolas can be made smaller if they’re too large. An areolatome, more commonly known as a “cookie cutter,” is used as a circular template to make the new areola size. The cookie cutter diameter ranges from thirty-eight to forty-five millimeters. Here are some commonly used incision patterns:",
        "Micro incisions are used for breasts that are fatty (not fibrous) and not sagging. Liposuction is used to decrease breast size. Small incisions allow the liposuction cannula (tube) to enter the breast.",
        "A donut incision, or periareolar incision, is made solely around the border of the areolas.",
        "A keyhole incision, also known as a lollipop incision, is made around the border of the areolas and vertically down from the areolas to the breast crease.",
        "An anchor incision, the most common technique used by plastic surgeons, involves three distinct cuts. One incision is made around the border of the areolas; the second extends down vertically from the areolas to the breast crease and merges with a third incision along the breast crease.",
        "Dr Kiran Nerkar will remove excess breast skin and fat with a scalpel and/or cautery instrument based on the size breast you desire. If your breasts are asymmetrical (or uneven), the surgeon may remove more tissue from one breast than the other. He or she will then reshape the remaining skin and fat to create a more youthful breast shape and move the nipple-areola complex to a higher position.",
        "In most cases, drains will be placed in the breasts to collect excess fluid.",
        "The goal of your aesthetic plastic surgeon and the entire staff is to help you achieve the most beautiful and natural-looking results, as well as to make your surgical experience as easy and comfortable as possible."
    ]; 

    const procedure = [
        "A patient has to get admitted for a night and they can resume normal physical activities within two to four weeks after the procedure",
        "Women undergoing this procedure have reported an increase in self-image, confidence, self-esteem and are leading a better quality of life. Basic tasks like shopping, lifting stuff and exercising becomes much easier for these women.",
        "The goal of breast reduction surgery is to reduce the size of your breasts and reshape them so that they are proportionate to the rest of your body and are no longer a source of physical discomfort. This commonly requested, predictable procedure has the dual benefits of improving your appearance while relieving the physical and emotional burden of overly large breasts"
    ];

    const procedureSteps = [
        {
            number: "01",
            title: "Consultation & Assessment",
            text: "Your breast size, shape, asymmetry, skin quality, nipple position and the amount of tissue to be removed are assessed. Your surgeon also discusses your symptoms, goals and medical history.",
        },
        {
            number: "02",
            title: "Surgical Planning",
            text: "The appropriate reduction technique and incision pattern are selected according to breast size, degree of sagging, skin quality and nipple-areola position.",
        },
        {
            number: "03",
            title: "Anaesthesia",
            text: "Breast reduction is typically performed under general anaesthesia. The appropriate anaesthetic plan depends on your procedure and individual circumstances.",
        },
        {
            number: "04",
            title: "Removal of Excess Tissue",
            text: "Excess glandular breast tissue, fat and skin are carefully removed to reduce breast weight and volume while maintaining an appropriate breast shape.",
        },
        {
            number: "05",
            title: "Nipple Repositioning & Reshaping",
            text: "The nipple-areola complex is usually repositioned higher on the breast. The areola may also be reduced if it has become enlarged or stretched.",
        },
        {
            number: "06",
            title: "Closure & Support",
            text: "The remaining breast tissue is reshaped and the incisions are closed carefully. Temporary drains may be used in some cases, and a surgical or supportive bra may be provided during early healing.",
        },
    ];

    const recoveryTimeline = [
        {
            title: "First Few Days",
            text: "A support garment or surgical bra worn continuously in the first weeks.",
        },
        {
            title: "Around 1 Week",
            text: "Swelling and bruising that gradually subside over 2–4 weeks.",
        },
        {
            title: "Weeks 2–4",
            text: "Return to light daily activities within a few days to a week.",
        },
        {
            title: "Following Months",
            text: "Return to non-strenuous work typically within 2–4 weeks (individual variation applies — your surgeon will confirm your specific timeline).",
        },
        {
            title: "Following Months",
            text: "Avoidance of heavy lifting, strenuous exercise and underwire bras for several weeks.",
        },
        {
            title: "Following Months",
            text: "Follow-up visits to monitor healing and remove any drains or sutures.",
        },
    ];

    const incisionPatterns = [
        {
            title: "Liposuction-only / Minimal Incision",
            text: "May be considered for selected breasts with a higher proportion of fatty tissue and minimal skin sagging.",
        },
        {
            title: 'Periareolar ("Donut")',
            text: "An incision around the areola, generally suited to selected patients requiring smaller reductions.",
        },
        {
            title: 'Vertical ("Lollipop")',
            text: "An incision around the areola continuing vertically down toward the breast crease.",
        },
        {
            title: 'Inverted-T ("Anchor")',
            text: "An incision around the areola, vertically downward and along the breast crease. It is commonly used for larger reductions or significant sagging.",
        },
    ];

    const faqs = [
        {
            question: "What is breast reduction surgery?",
            answer:
                "Breast reduction surgery, also known as reduction mammoplasty, removes excess breast tissue, fat and skin to create smaller, lighter and better-proportioned breasts. The procedure can also help relieve physical discomfort caused by excessive breast weight.",
        },
        {
            question: "Who is a good candidate for breast reduction?",
            answer:
                "Women with disproportionately large breasts who experience back, neck or shoulder pain, bra-strap grooving, skin irritation or difficulty with physical activity may be suitable candidates. Good general health and realistic expectations are also important. A consultation is needed to confirm suitability.",
        },
        {
            question: "How is breast reduction surgery performed?",
            answer:
                "Breast reduction is usually performed under general anaesthesia. Excess breast tissue, fat and skin are removed, the nipple-areola complex is repositioned, and the remaining tissue is reshaped. The incision pattern depends on breast size, skin quality and the amount of reduction required.",
        },
        {
            question: "What type of scars can I expect after breast reduction?",
            answer:
                "Permanent scarring is expected because breast reduction involves tissue removal and reshaping. Depending on the technique, scars may be around the areola, vertically down toward the breast crease, and along the breast crease. Scars generally fade and soften over time but do not disappear completely.",
        },
        {
            question: "How long is recovery after breast reduction?",
            answer:
                "Many patients return to light daily activities within several days to a week and non-strenuous work within a few weeks. Heavy lifting and strenuous exercise are usually restricted for several weeks. Your surgeon will provide a personalised recovery timeline.",
        },
        {
            question: "Can I breastfeed after breast reduction surgery?",
            answer:
                "Many women are able to breastfeed after breast reduction, although milk supply may be reduced depending on the surgical technique and the amount of glandular tissue removed. If future breastfeeding is important to you, discuss this with your surgeon before surgery.",
        },
        {
            question: "Will my breasts become large again after reduction?",
            answer:
                "Breast size can change after surgery because of pregnancy, breastfeeding, significant weight changes and aging. Maintaining a stable weight can help preserve the results for longer, although natural changes to breast tissue can still occur over time.",
        },
        {
            question: "Is breast reduction the same as a breast lift?",
            answer:
                "No. Breast reduction primarily removes excess breast volume and weight while also reshaping and lifting the breasts. A breast lift primarily addresses sagging and repositions breast tissue without significantly reducing breast volume.",
        },
        {
            question: "Can breast reduction be combined with a breast lift?",
            answer:
                "Breast reduction naturally involves reshaping and lifting the remaining breast tissue as part of the procedure. The exact approach depends on your breast size, degree of sagging, skin quality and desired outcome.",
        },
        {
            question: "What is the cost of breast reduction surgery in Nashik?",
            answer:
                "Cost varies according to the amount of tissue to be removed, surgical technique, anaesthesia, facility requirements and individual treatment needs. A personalised estimate is provided during consultation rather than quoting a fixed package price.",
        },
    ];
    const grades = [
        {
            number: "01",
            text: "If your breasts are too large for your body frame and create back, shoulder or neck pain",
        },
        {
            number: "02",
            text: "If you have heavy breasts with nipples and areolas (pigmented skin surrounding the nipples) that point downward",
        },
        {
            number: "03",
            text: "If one breast is much larger than the other",
        },
        {
            number: "04",
            text: "If you are unhappy and self-conscious about the large appearance of your breasts.",
        },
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
        <SEO page="breastreduction" />
        <main className="min-h-screen bg-[#F9F8F3] text-gray-800">

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchema),
                }}
            />

            {/* HERO */}
            <section className="relative bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f] overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-5 lg:pb-20">

                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
                        <span>Home</span>
                        <span>/</span>
                        <span>Treatments</span>
                        <span>/</span>
                        <span className="text-[#456D30] font-medium">
                            Breast Reduction
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">

                        <div>
                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                                Breast Reduction Surgery
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
                                Breast Reduction Surgery
                                <span className="block text-[#D4AF37] mt-2">
                                    in Nashik
                                </span>
                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#D4AF37]">
                                Relieve. Reshape. Feel Comfortable.
                            </p>


                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 max-w-2xl">

                                {/* Less Weight */}
                                <div className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-white/[0.055] backdrop-blur-xl p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-white/[0.08]">

                                    <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#D4AF37]/10 blur-2xl group-hover:bg-[#D4AF37]/20 transition-all duration-300" />

                                    <div className="relative">

                                        <div className="flex items-center justify-between">
                                            <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
                                                <Heart className="w-4 h-4 text-[#D4AF37]" />
                                            </div>

                                            <span className="text-[9px] text-white/25">
                                                01
                                            </span>
                                        </div>

                                        <p className="text-sm font-semibold text-white mt-4">
                                            Less Weight
                                        </p>

                                        <p className="text-[10px] leading-4 text-white/45 mt-1.5">
                                            Reduce excess breast volume
                                        </p>

                                    </div>
                                </div>


                                {/* Personalised */}
                                <div className="group relative overflow-hidden rounded-2xl border border-[#456D30]/40 bg-[#456D30]/10 backdrop-blur-xl p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#456D30]/70 hover:bg-[#456D30]/15">

                                    <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#456D30]/20 blur-2xl group-hover:bg-[#456D30]/30 transition-all duration-300" />

                                    <div className="relative">

                                        <div className="flex items-center justify-between">
                                            <div className="w-9 h-9 rounded-xl bg-[#456D30]/20 border border-[#456D30]/30 flex items-center justify-center">
                                                <ShieldCheck className="w-4 h-4 text-[#9BC681]" />
                                            </div>

                                            <span className="text-[9px] text-white/25">
                                                02
                                            </span>
                                        </div>

                                        <p className="text-sm font-semibold text-white mt-4">
                                            Personalised
                                        </p>

                                        <p className="text-[10px] leading-4 text-white/45 mt-1.5">
                                            Technique selection
                                        </p>

                                    </div>
                                </div>


                                {/* Comfort Focused */}
                                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055] backdrop-blur-xl p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/30 hover:bg-white/[0.08]">

                                    <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#D4AF37]/10 blur-2xl group-hover:bg-[#D4AF37]/20 transition-all duration-300" />

                                    <div className="relative">

                                        <div className="flex items-center justify-between">
                                            <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                                                <Activity className="w-4 h-4 text-[#D4AF37]" />
                                            </div>

                                            <span className="text-[9px] text-white/25">
                                                03
                                            </span>
                                        </div>

                                        <p className="text-sm font-semibold text-white mt-4">
                                            Comfort Focused
                                        </p>

                                        <p className="text-[10px] leading-4 text-white/45 mt-1.5">
                                            Shape & proportion
                                        </p>

                                    </div>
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

                        <div className="relative">
                            <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-[2rem] blur-2xl" />

                            <div className="relative bg-white rounded-[1.5rem] p-3 border border-[#456D30]/15 shadow-xl">
                                <div className="overflow-hidden rounded-[1.1rem] aspect-[4/3.5]">
                                    <img
                                        src={breastReduction}
                                        alt="Breast Reduction Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Breast Reduction Care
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

            {/* INTRO */}
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-4xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Understanding Breast Reduction
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Smaller, Lighter, Better-Proportioned Breasts
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        Breast reduction surgery is carried out to reduce the size of breasts. A lot of women have the problem of heavy bust line. It can be hereditary or caused after childbirth or as a result of weight gain or hormonal imbalance. It causes a lot of problems such as back and shoulder pain. Such women are ideal candidates for breast reduction surgery. It leads to a better lifestyle and self-image.
                        </p>

                    </div>
                </div>
            </section>
            {/* <section className="bg-white border-y border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            
    
                <div className="max-w-3xl mx-auto text-center mb-8">
                  <span className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] font-bold text-[#456D30]">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Facial Contouring Gallery
                  </span>
            
                  <h2 className="font-serif text-xl sm:text-3xl font-bold text-gray-900 mt-2">
                    Buccal Fat Pad Reduction in Nashik
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
                  {[
                    {
                      image: BuccalImage1,
                    },
                    {
                      image: BuccalImage2,
                    },
                    {
                      image: BuccalImage3,
                    }
                  ].map((item) => (
                    <div
                      key={item.number}
                      className="group overflow-hidden rounded-xl border border-gray-200 bg-[#F7F6F1] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-md"
                    >
                   
                      <div className="relative overflow-hidden aspect-[4/3]">
                        <img
                          src={item.image}
                          alt={item.title + " at Aakar Aesthetics Nashik"}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
            
                    </div>
                  ))}
            
                </div>
              </div>
            </section> */}
            <section className="py-14 lg:py-20 bg-white">

<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="text-center max-w-2xl mx-auto">

        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
            Understanding Severity
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
        When to Consider Breast Reduction
        </h2>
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
<section className="py-14 lg:py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-7 lg:p-9">

                        <div className="flex gap-4">

                            <div className="w-11 h-11 rounded-xl bg-[#456D30]/10 flex items-center justify-center shrink-0">
                                <UserRound className="w-5 h-5 text-[#456D30]" />
                            </div>

                            <div>

                                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2925] mt-3">
                                About the procedure
                                </h2>
                                <div className="space-y-3 mt-6">
                                {procedure.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-1" />
                                        <span className="text-sm leading-6 text-gray-600">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            </div>

                        </div>

                    </div>

                </div>
            </section>


            {/* WHY WOMEN CHOOSE */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Common Reasons
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Why Women Choose Breast Reduction
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
                        {reasons.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={index}
                                    className="bg-white border border-[#456D30]/10 rounded-2xl p-6"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                                        <Icon className="w-5 h-5 text-[#456D30]" />
                                    </div>

                                    <h3 className="font-serif text-xl font-bold text-[#1F2925] mt-5">
                                        {item.title}
                                    </h3>

                                    <p className="text-xs leading-6 text-gray-600 mt-3">
                                        {item.text}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CANDIDATE */}
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

                        <div>
                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Candidate Assessment
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Am I a Good Candidate?
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                You may be a reasonable candidate for breast reduction surgery if:
                            </p>

                            <div className="space-y-3 mt-6">
                                {candidatePoints.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-1" />
                                        <span className="text-sm leading-6 text-gray-600">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-6 lg:p-3">
{/* 
                            <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                                <UserRound className="w-6 h-6 text-[#456D30]" />
                            </div> */}

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-2">
                                Personalised Planning
                            </p>

                            <h3 className="font-serif text-2xl font-bold text-[#1F2925] mt-3">
                                Your Anatomy Matters
                            </h3>

        
                            <div className="space-y-3 mt-6">
                                {proceduralInfo.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-1" />
                                        <span className="text-sm leading-6 text-gray-600">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                        </div>

                    </div>
                </div>
            </section>

            {/* INCISION PATTERNS */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Surgical Planning
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Common Breast Reduction Techniques
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                            The incision pattern depends on breast size, degree
                            of sagging, skin quality and the amount of tissue
                            that needs to be removed.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5 mt-10">
                        {incisionPatterns.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white border border-[#456D30]/10 rounded-2xl p-6"
                            >
                                <div className="w-10 h-10 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                                    <Scissors className="w-5 h-5 text-[#456D30]" />
                                </div>

                                <h3 className="font-serif text-xl font-bold text-[#1F2925] mt-5">
                                    {item.title}
                                </h3>

                                <p className="text-xs leading-6 text-gray-600 mt-3">
                                    {item.text}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-3xl mx-auto mt-7 bg-white border border-[#456D30]/10 rounded-2xl p-5">
                        <div className="flex gap-3">
                            <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                            <p className="text-xs leading-6 text-gray-600">
                                A smaller scar is not always the safest or most
                                suitable option. Your surgeon will recommend
                                the technique that best balances breast
                                reduction, shape, nipple position, skin quality
                                and long-term stability.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            {/* PROCEDURE */}
            <section className="py-14 lg:py-20 bg-[#1F2925] text-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                            Your Treatment Journey
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3">
                            How Breast Reduction Is Performed
                        </h2>

                        <p className="text-sm leading-6 text-white/65 mt-4">
                            The procedure is planned around your breast size,
                            tissue quality, nipple position and desired
                            reduction.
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

                                <div>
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

            {/* RECOVERY */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12">

                        <div>
                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                After Your Procedure
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Breast Reduction Recovery
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Recovery varies by individual, but a general pattern most patients experience includes:
                            </p>

                            <div className="mt-7 bg-white border border-[#456D30]/10 rounded-2xl p-5">
                                <div className="flex gap-3">
                                    <Clock3 className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                        Most women report that physical symptoms — back and shoulder pain in particular — improve noticeably once initial post-surgical swelling resolves.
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
                                        {/* <h3 className="font-serif font-bold text-base text-gray-900">
                                            {item.title}
                                        </h3> */}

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

            {/* RISKS + SCARRING */}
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
                                As with any surgical procedure, breast reduction carries risks. These can include bleeding, infection, changes in nipple or breast sensation, asymmetry, delayed wound healing, unfavorable scarring, and, in some cases, difficulty with breastfeeding afterward. Smoking, diabetes and certain medical conditions can increase these risks. Your surgeon will discuss your individual risk profile in detail before you decide to proceed.
                            </p>

                            <p className="text-xs leading-6 text-gray-500 mt-4">
                                Smoking, diabetes and certain medical conditions
                                can increase the risk of wound-healing and
                                other complications.
                            </p>

                        </div>

                        <div className="bg-[#1F2925] rounded-2xl p-6 text-white">

                            <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
                                <Scissors className="w-6 h-6 text-[#D4AF37]" />
                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold mt-5">
                                Scarring
                            </p>

                            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-3">
                                What About Breast Reduction Scars?
                            </h2>

                            <p className="text-sm leading-7 text-white/65 mt-4">
                                Because breast reduction involves tissue removal and reshaping, some permanent scarring is expected. Scar length and pattern depend on the technique used and the amount of tissue removed. Scars typically fade and soften significantly over the first one to two years, though they do not disappear completely. Your surgeon will explain which
                                incision pattern is appropriate for your anatomy — and why a smaller scar isn't always the safer or more suitable choice.
                            </p>

                        </div>

                    </div>
                </div>
            </section>

            {/* RESULTS */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-1 gap-10 lg:gap-16">

                        <div>
                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Results
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Results — What to Expect
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                The reduction in breast size and weight is apparent immediately, though initial swelling can obscure the final shape. Breasts continue to settle into their
                                final position and contour over the following weeks to months as swelling resolves and scars mature.
                            </p>

                            <p className="text-sm leading-7 text-gray-600 mt-4">
                                Many women describe improved posture, less pain, and easier participation in physical activity once healing is complete. Results are generally long-lasting, though significant weight changes, pregnancy or aging can alter breast shape over time — this is true of any breast surgery, not specific to reduction.

                            </p>
                        </div>



                    </div>
                </div>
            </section>

            {/* BREASTFEEDING */}
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-7 lg:p-9">

                        <div className="flex gap-4">

                            <div className="w-11 h-11 rounded-xl bg-[#456D30]/10 flex items-center justify-center shrink-0">
                                <UserRound className="w-5 h-5 text-[#456D30]" />
                            </div>

                            <div>

                                <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                    Future Pregnancy & Breastfeeding
                                </p>

                                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2925] mt-3">
                                    Can I Breastfeed After Reduction?
                                </h2>

                                <p className="text-sm leading-7 text-gray-600 mt-4">
                                    Many women are able to breastfeed after
                                    breast reduction, although milk supply may
                                    be reduced depending on the technique used
                                    and how much glandular tissue is removed.
                                </p>

                                <p className="text-sm leading-7 text-gray-600 mt-3">
                                    If breastfeeding in the future is important
                                    to you, discuss your plans directly with
                                    your surgeon before surgery. Technique
                                    choices may sometimes be adjusted with this
                                    goal in mind, although successful
                                    breastfeeding cannot always be guaranteed.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>
            </section>

            {/* COMPARISON */}
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Choosing the Right Procedure
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Reduction vs Lift vs Augmentation
                        </h2>
                    </div>

                    <div className="mt-10 overflow-x-auto rounded-2xl border border-[#456D30]/10">

                        <table className="w-full min-w-[750px] text-left border-collapse">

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
                                        Breast Reduction
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Relieve discomfort from excess breast weight
                                    </td>

                                    <td className="p-4 text-xs text-[#456D30] font-semibold">
                                        Decreases
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Yes, through tissue removal and reshaping
                                    </td>
                                </tr>

                                <tr className="border-b border-gray-100">
                                    <td className="p-4 text-sm font-bold text-gray-900">
                                        Breast Lift
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Correct sagging and restore position
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        No significant change
                                    </td>

                                    <td className="p-4 text-xs text-[#456D30] font-semibold">
                                        Yes
                                    </td>
                                </tr>

                                <tr>
                                    <td className="p-4 text-sm font-bold text-gray-900">
                                        Breast Augmentation
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Increase breast volume and fullness
                                    </td>

                                    <td className="p-4 text-xs text-[#456D30] font-semibold">
                                        Increases
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Can improve shape as a secondary effect
                                    </td>
                                </tr>

                            </tbody>

                        </table>
                    </div>

                </div>
            </section>

            {/* WHY AAKAR */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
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
                            Dr. Kiran Nerkar underwent Superspeciality training in Plastic, Aesthetic and Reconstructive Surgery and practices at Aakar Aesthetics in Nashik, Maharashtra. Breast reduction requires careful surgical planning around tissue volume, nipple viability and scarring pattern —
                            decisions best made in person, after a physical examination and a detailed discussion of your goals and medical history.
                        </p>

                    </div>
                </div>
            </section>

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
            {/* FINAL CTA */}
            <section
                id="consultation"
                className="py-16 lg:py-20 bg-[#1F2925]"
            >
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                    <div className="w-14 h-14 mx-auto rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-[#D4AF37]" />
                    </div>

                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold mt-6">
                        Begin Your Breast Reduction Journey
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                        Ready for Smaller, More Comfortable Breasts?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss breast size, physical discomfort,
                        surgical technique, scarring, recovery and what approach
                        best suits your anatomy and goals.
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
            <TreatmentExtras id="breastreduction" />
        </main>
        </> 
    );
};

export default BreastReduction;

