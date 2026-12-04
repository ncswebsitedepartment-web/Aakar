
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

import breastAugmentation from "../assets/BreastAugmentation.webp";
import TreatmentExtras from "./TreatmentExtras";

const BreastAugmentation: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const reasons = [
        {
            icon: Heart,
            title: "Fuller Breast Volume",
            text: "Increase breast volume and create fuller, more proportionate breasts relative to your body frame.",
        },
        {
            icon: Sparkles,
            title: "Restore Lost Volume",
            text: "Restore volume that may have changed after pregnancy, breastfeeding or significant weight loss.",
        },
        {
            icon: UserRound,
            title: "Improve Asymmetry",
            text: "Breast augmentation can help improve noticeable differences in breast size and shape.",
        },
        {
            icon: Activity,
            title: "Improve Proportion",
            text: "Implant selection and placement can be tailored to your body proportions and aesthetic goals.",
        },
    ];

    const candidatePoints = [
        "Physically healthy with no uncontrolled medical conditions",
        "Breast development is complete",
        "Have realistic expectations about size, shape and scars",
        "Want to address volume loss, underdevelopment or asymmetry",
        "Do not smoke or are willing to stop around surgery",
    ];

    const procedureSteps = [
        {
            number: "01",
            title: "Consultation & Assessment",
            text: "Your breast size, shape, tissue thickness, asymmetry, skin quality and individual goals are assessed. Your surgeon discusses implant size, type, placement and incision options.",
        },
        {
            number: "02",
            title: "Implant Selection",
            text: "Implant fill, size, shape and profile are selected according to your anatomy, existing breast tissue and desired result.",
        },
        {
            number: "03",
            title: "Anaesthesia",
            text: "Breast augmentation is commonly performed under general anaesthesia. The appropriate anaesthetic plan depends on your procedure and individual circumstances.",
        },
        {
            number: "04",
            title: "Creating the Implant Pocket",
            text: "The surgeon creates a carefully planned pocket either behind the breast tissue or behind the chest muscle depending on your anatomy and goals.",
        },
        {
            number: "05",
            title: "Implant Placement",
            text: "The selected implant is positioned and centred within the pocket. Saline implants may be filled after placement, while silicone implants are pre-filled.",
        },
        {
            number: "06",
            title: "Closure & Support",
            text: "The incision is closed with appropriate layered sutures or skin closure. A supportive garment or dressing may be used during early healing.",
        },
    ];

    const recoveryTimeline = [
        {
            title: "First Few Days",
            text: "A compression bandage or supportive bra is typically worn during initial healing.",
        },
        {
            title: "Around 1 Week",
            text: "Pain medication may be prescribed for the first few days.",
        },
        {
            title: "Weeks 2–4",
            text: "Most patients return to light work within about a week, with strenuous activity and exercise generally avoided for at least 2 weeks or longer, depending on individual healing (your surgeon will confirm your specific timeline).",
        },
        {
            title: "Following Months",
            text: "Swelling and tenderness in the initial period can make it difficult to judge final results until healing progresses.",
        },
        {
            title: "Following Months",
            text: "Follow-up visits allow monitoring of healing and, if used, removal of drains or sutures.",
        },
    ];

    const faqs = [
        {
            question: "What is breast augmentation surgery?",
            answer:
                "Breast augmentation increases breast size and can improve breast shape and symmetry, most commonly using implants placed behind the breast tissue or behind the chest muscle.",
        },
        {
            question: "What is the difference between saline and silicone implants?",
            answer:
                "Saline implants are filled with sterile salt water after placement and can allow a smaller insertion incision. Silicone implants are pre-filled with cohesive gel and are often described as having a feel closer to natural breast tissue. Your surgeon can help determine which option suits your anatomy and goals.",
        },
        {
            question: "Where are breast implants placed?",
            answer:
                "Implants can generally be placed behind the breast tissue in front of the chest muscle, known as subglandular placement, or behind the chest muscle, known as submuscular or subpectoral placement. The appropriate option depends on your anatomy and goals.",
        },
        {
            question: "How long does recovery take after breast augmentation?",
            answer:
                "Many patients return to light activity or work within about one week. Strenuous exercise and heavy lifting are generally restricted for at least two weeks or longer depending on individual healing. Your surgeon will provide your specific recovery plan.",
        },
        {
            question: "Do breast implants last forever?",
            answer:
                "No. Breast implants are not intended to be permanent, lifetime devices. Some patients eventually require revision or replacement surgery because of rupture, capsular contracture, changes in preference or other implant-related issues. Periodic monitoring may be recommended.",
        },
        {
            question: "Will breast augmentation correct sagging breasts?",
            answer:
                "Not significantly. Augmentation primarily adds volume and may improve shape, but it does not reposition significantly sagging breast tissue. If sagging is the main concern, a breast lift, sometimes combined with augmentation, may be more appropriate.",
        },
        {
            question: "Can breast augmentation be combined with a breast lift?",
            answer:
                "Yes. Patients who have both reduced breast volume and significant sagging may benefit from augmentation combined with a breast lift. Suitability depends on individual anatomy, tissue quality and desired outcome.",
        },
        {
            question: "What is the cost of breast augmentation surgery in Nashik?",
            answer:
                "Cost varies according to implant type, surgical technique, anaesthesia, facility requirements and individual treatment needs. A personalised estimate is provided during consultation rather than quoting a fixed price.",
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
        <SEO page="breastaugmentation" />
        <main className="min-h-screen bg-[#F9F8F3] text-gray-800">

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchema),
                }}
            />

            {/* HERO */}
            <section className="relative bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f] overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-5 lg:pb-10">

                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
                        <span>Home</span>
                        <span>/</span>
                        <span>Treatments</span>
                        <span>/</span>
                        <span className="text-[#456D30] font-medium">
                            Breast Augmentation
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-[1.20fr_0.85fr] gap-10 lg:gap-16 items-center">

                        <div>
                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                                Breast Aesthetic Surgery
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] text-white">
                                Breast Augmentation
                                <span className="block text-[#D4AF37] mt-1">
                                    Surgery in Nashik
                                </span>
                            </h1>

                            <p className="mt-1 text-xl font-serif italic text-[#D4AF37]">
                                Enhance. Restore. Feel Proportionate.
                            </p>


                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2 max-w-xl">

                                {/* Adds Volume */}
                                <div className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-white/[0.06] backdrop-blur-md p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-white/[0.09]">

                                    <div className="absolute -top-8 -right-8 w-20 h-20 rounded-full bg-[#D4AF37]/10 blur-2xl group-hover:bg-[#D4AF37]/20 transition-all duration-300" />

                                    <div className="relative">

                                        <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mb-3">
                                            <Heart className="w-4.5 h-4.5 text-[#D4AF37]" />
                                        </div>

                                        <p className="text-sm font-semibold text-white">
                                            Adds Volume
                                        </p>

                                        <p className="text-[10px] leading-4 text-white/50 mt-1.5">
                                            Fuller breast appearance
                                        </p>

                                    </div>
                                </div>


                                {/* Personalised */}
                                <div className="group relative overflow-hidden rounded-2xl border border-[#456D30]/30 bg-[#456D30]/10 backdrop-blur-md p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#456D30]/60 hover:bg-[#456D30]/15">

                                    <div className="absolute -top-8 -right-8 w-20 h-20 rounded-full bg-[#456D30]/20 blur-2xl group-hover:bg-[#456D30]/30 transition-all duration-300" />

                                    <div className="relative">

                                        <div className="w-9 h-9 rounded-xl bg-[#456D30]/20 border border-[#456D30]/30 flex items-center justify-center mb-3">
                                            <ShieldCheck className="w-4.5 h-4.5 text-[#8FBC72]" />
                                        </div>

                                        <p className="text-sm font-semibold text-white">
                                            Personalised
                                        </p>

                                        <p className="text-[10px] leading-4 text-white/50 mt-1.5">
                                            Implant selection
                                        </p>

                                    </div>
                                </div>


                                {/* Symmetry Focused */}
                                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-md p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.09]">

                                    <div className="absolute -top-3 -right-8 w-20 h-20 rounded-full bg-[#D4AF37]/10 blur-2xl group-hover:bg-[#D4AF37]/20 transition-all duration-300" />

                                    <div className="relative">

                                        <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center mb-3">
                                            <Activity className="w-4.5 h-4.5 text-[#D4AF37]" />
                                        </div>

                                        <p className="text-sm font-semibold text-white">
                                            Symmetry Focused
                                        </p>

                                        <p className="text-[10px] leading-4 text-white/50 mt-1.5">
                                            Shape & proportion
                                        </p>

                                    </div>
                                </div>

                            </div>


                            <div className="flex flex-col sm:flex-row gap-3 mt-4">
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
                                        src={breastAugmentation}
                                        alt="Breast Augmentation Surgery in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Personalised Breast Augmentation Care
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
                            Understanding Breast Augmentation
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Fuller Breasts, Balanced Proportion
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        Breasts are a major factor constituting a woman’s silhouette. Breast Augmentation is a purely Aeshetic procedure but in some cases, it can be used for a correctional purpose also. It helps women gaining a silhouette they desire raising their self-confidence and solving their body image issues.
                        </p>

                    </div>
                </div>
            </section>
            
{/* REASONS FOR BREAST AUGMENTATION */}
<section className="py-14 lg:py-20 bg-[#F9F8F3]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid  gap-10 items-center">
            <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                    Treatment Benefits
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                    Why Women Consider Breast Augmentation
                </h2>
                <div className="w-14 h-0.5 bg-[#D4AF37] mt-5" />
                <p className="text-sm leading-7 text-gray-600 mt-6">
                Implants are placed under breast tissues to give them a fuller look. It is generally a low-risk procedure. There are saline and silicone implants.Dr Nerkar will decide everything about the surgery keeping in mind your requirements and the final outcome. It is performed under general anesthesia on an outpatient basis. A patient can get back to non-strenuous work within a week of the surgery.


                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
    {[
        {
            title: "Balancing Breast Size",
        },
        {
            title: "Restoring Lost Volume",
        },
        {
            title: "Addressing Selected Abnormalities",
        },
    ].map((item, index) => (
        <div
            key={index}
            className="flex flex-col items-start gap-3 bg-white p-4 rounded-xl border border-[#456D30]/10"
        >
            <div className="w-9 h-9 rounded-full bg-[#456D30]/10 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-[#456D30]" />
            </div>

            <h3 className="font-semibold text-[#1F2925] text-sm leading-5">
                {item.title}
            </h3>
        </div>
    ))}
</div>
            </div>

            
        </div>
    </div>
</section>



{/* ANAESTHESIA AND INCISION OPTIONS */}
<section className="py-14 lg:py-20 bg-[#F9F8F3]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                Surgical Planning
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                Anaesthesia and Implant Placement
            </h2>
            <p className="text-sm leading-7 text-gray-600 mt-4">
                Breast augmentation is commonly performed under general
                anaesthesia in an appropriately equipped surgical facility.
                The anaesthetic plan and surgical approach depend on your
                health, procedure and surgeon's assessment.
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-10">
            {[
                {
                    title: "General Anaesthesia",
                    text: "You are unconscious during the operation. Your anaesthesia team monitors you throughout the procedure."
                },
                {
                    title: "Local Anaesthesia",
                    text: "Local anaesthesia numbs a specific area. Whether it is appropriate depends on the planned procedure and clinical circumstances."
                },
                {
                    title: "Outpatient Surgery",
                    text: "Many patients return home on the day of surgery once they have recovered sufficiently and discharge criteria are met."
                }
            ].map((item, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 border border-[#456D30]/10">
                    <div className="w-11 h-11 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5 text-[#456D30]" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#1F2925] mt-5">
                        {item.title}
                    </h3>
                    <p className="text-sm leading-7 text-gray-600 mt-3">
                        {item.text}
                    </p>
                </div>
            ))}
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-8 items-center">
            <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2925]">
                    Common Breast Implant Incisions
                </h3>
                <p className="text-sm leading-7 text-gray-600 mt-4">
                    The surgeon chooses an incision based on implant type,
                    anatomy, scar preferences and other clinical considerations.
                </p>

                <div className="space-y-4 mt-6">
                    {[
                        {
                            title: "Inframammary",
                            text: "An incision in the natural crease beneath the breast."
                        },
                        {
                            title: "Axillary",
                            text: "An incision in the underarm, sometimes using an endoscope. A scar may remain in the underarm."
                        },
                        {
                            title: "Periareolar",
                            text: "An incision around the edge of the areola. Potential effects on nipple sensation and breastfeeding should be discussed."
                        }
                    ].map((item, index) => (
                        <div key={index} className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-[#456D30] text-white flex items-center justify-center shrink-0 text-xs font-bold">
                                0{index + 1}
                            </div>
                            <div>
                                <h4 className="font-semibold text-[#1F2925] text-sm">
                                    {item.title}
                                </h4>
                                <p className="text-sm leading-6 text-gray-600 mt-1">
                                    {item.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-[#1F2925] rounded-2xl p-6 lg:p-8 text-white">
                <Scissors className="w-8 h-8 text-[#D4AF37]" />
                <h3 className="font-serif text-2xl font-bold mt-5">
                    How the Incision Is Closed
                </h3>
                <p className="text-sm leading-7 text-white/70 mt-4">
                In breast augmentation, an implant or fat from your body is surgically inserted behind each of your breasts. The implants sit either behind the muscles in your chest or behind the tissue of your natural breasts. This can raise your breast size by a cup or more.You can choose a contoured or round breast implant. The implant material works to boost the size of your breasts as well as provide shape in areas that may have previously felt “empty.”Keep in mind breast augmentation isn’t the same procedure as a breast lift. 
                </p>
                <p className="text-xs leading-6 text-white/50 mt-4">
                A lift works to correct sagging breasts.Implants are generally soft, flexible shells made of silicone that are filled with either saline or silicone. While there’s been some controversy surrounding the use of silicone implants, they’re still widely popular among people who choose breast augmentation surgery.
                </p>
            </div>
        </div>
    </div>
</section>

{/* BREAST AUGMENTATION PROCEDURE */}
<section className="py-14 lg:py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-10 items-center">
            <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                    Your Treatment Journey
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                    Procedure for Breast Augmentation
                </h2>
                <p className="text-sm leading-7 text-gray-600 mt-5">
                If you elect to have breast augmentation surgery, you’re most likely to have it done in an outpatient surgical center or similar facility. Most of the time, people are able to go home the same day as the procedure.The procedure will most likely be performed under general anesthesia so you don’t feel any pain. Follow your surgeon’s instructions to prepare in the 24 hours before your procedure.Your surgeon will place your breast implants using one of three types of incisions:
                </p>

                <div className="space-y-5 mt-7">
                    {[
                        {
                            title: "inframammary (beneath your breast)",
                        },
                        {
                            title: "axillary (in the underarm)",
                        },
                        {
                            title: "periareolar (in the tissue surrounding your nipples)",
                        }
                    ].map((item, index) => (
                        <div key={index} className="flex gap-4">
                            <div className="w-9 h-4 rounded-full bg-[#456D30] text-white flex items-center justify-center shrink-0 font-bold text-xs">
                                {String(index + 1).padStart(2, "0")}
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm text-[#1F2925]">
                                    {item.title}
                                </h3>
                                
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <div className="bg-[#F9F8F3] rounded-xl p-5 mt-5 border border-[#456D30]/10">
                    <p className="text-sm leading-7 text-gray-600">
                    Dr Kiran Nerkar will then create a pocket by separating the tissue of your breast from your chest muscles and tissue. Your implants will be placed inside these pockets and centered inside your breasts.If you’ve opted for saline implants, your surgeon will fill them with sterile saline solution once the shell has been placed successfully. If you choose silicone, they’ll already be filled.After your surgeon has placed your implants successfully, they’ll close your incisions with stitches, and then bandage them securely with surgical tape and surgical glue. You’ll be monitored in recovery, and then released to go home once the anesthesia wears off enough.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>

{/* RECOVERY AND RESULTS */}
<section className="py-14 lg:py-10 bg-[#F9F8F3]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-10 items-center">
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#456D30]/10">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                    After Surgery
                </p>
                <h2 className="font-serif text-3xl font-bold text-[#1F2925] mt-3">
                    What to Expect During Recovery
                </h2>
                <div className="space-y-5 mt-7">
                    {[
                        {
                            title: "First Few Days",
                            text: "Swelling, tenderness and tightness are common. Follow your prescribed pain-management and wound-care instructions."
                        },
                        {
                            title: "First Week",
                            text: "Some patients can return to non-strenuous work within several days to about a week, depending on recovery and job demands."
                        },
                        {
                            title: "Two Weeks and Beyond",
                            text: "Avoid strenuous exercise, heavy lifting and activities restricted by your surgeon until you are cleared to resume them."
                        },
                        {
                            title: "Follow-up Visits",
                            text: "Your surgeon checks healing and advises whether any sutures or drains need removal."
                        }
                    ].map((item, index) => (
                        <div key={index} className="border-l-2 border-[#D4AF37] pl-4">
                            <h3 className="font-semibold text-sm text-[#1F2925]">
                                {item.title}
                            </h3>
                            <p className="text-sm leading-6 text-gray-600 mt-1">
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <p className="text-sm leading-7 text-gray-600 mt-4">
                After your breast augmentation procedure, your surgeon will probably advise you to wear a bandage that compresses your breasts or a sports bra for the support you need during recovery. They may prescribe medication for pain, too.Dr Kiran Nerkar will also make recommendations regarding when to return to regular work and recreational activities. Most people may go back to work in a few days, but you might need up to a week off for recovery. If your job is more physical, you might require longer time off work to heal.When it comes to exercise and physical activity, you’ll need to avoid anything strenuous for two weeks at minimum. Following invasive surgery, you’ll want to avoid raising your blood pressure or pulse. Aside from that, too much movement will be very painful for your breasts.It’s possible that you may need to have your stitches removed at a follow-up appointment with your surgeon. In some cases, surgeons may opt to put drainage tubes near the surgical sites. If you have those, they’ll need to be removed, too.You’ll see results from your procedure immediately. Swelling and tenderness may make it difficult to assess final results until after you’ve had a chance to begin healing.While results should be long-lasting, breast implants aren’t guaranteed to last forever. You may need follow-up surgeries to replace implants in the future. Some people also opt to reverse the surgery at a later time.After surgery, maintain a healthy lifestyle. If you smoke cigarettes, quit. Smoking can delay healing.
                </p>
            </div>
        </div>
    </div>
</section>

{/* PREPARING FOR BREAST AUGMENTATION */}
<section className="py-14 lg:py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid  gap-10 lg:gap-16 items-center">
            {/* <div>
                {/* <img
                    src="https://aakaraesthetics.com/wp-content/uploads/2025/06/25190975.jpg"
                    alt="Breast augmentation consultation and preparation"
                    loading="lazy"
                    className="w-full h-[320px] lg:h-[450px] object-cover rounded-2xl shadow-lg"
                /> 
            </div> */}

            <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                    Before Your Procedure
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                    Preparing for Breast Augmentation
                </h2>
                <p className="text-sm leading-7 text-gray-600 mt-5">
                To prepare for your procedure, you’ll need to follow preoperative instructions from Dr Kiran Nerkar. You’ll probably be advised not to eat or drink starting at midnight the night before your procedure.In the weeks before breast augmentation, your surgeon will advise you to stop smoking. Smoking raises your risk of complications and restricts blood flow in the body. This can prolong recovery after surgery. It’s also possible that smoking lowers your immunity, which raises your risk of developing an infection.
                </p>


           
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
                            Why Women Choose Breast Augmentation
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
                                You may be a reasonable candidate if you are
                                physically healthy, have completed breast
                                development and have realistic expectations
                                about implant surgery, size, shape and scars.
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

                        <div className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-6 lg:p-8">

                            <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                                <UserRound className="w-6 h-6 text-[#456D30]" />
                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                                Personalised Planning
                            </p>

                            <h3 className="font-serif text-2xl font-bold text-[#1F2925] mt-3">
                                Your Anatomy Matters
                            </h3>

                            <p className="text-sm leading-7 text-gray-600 mt-4">
                                Your surgeon will review your personal and
                                family medical history, previous breast
                                procedures, breast tissue, skin quality,
                                asymmetry and aesthetic goals.
                            </p>

                            <p className="text-xs leading-6 text-gray-500 mt-5">
                                Where relevant, your surgeon can also discuss
                                mammography, breast self-examination and how
                                implants may affect future breast imaging.
                            </p>

                        </div>

                    </div>
                </div>
            </section>

            {/* IMPLANT OPTIONS */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Implant Selection
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Saline vs Silicone Implants
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                            Implant fill type, shape and profile influence
                            appearance, feel and long-term considerations.
                            Selection is individualised during consultation.
                        </p>
                    </div>

                    <div className="mt-10 overflow-x-auto rounded-2xl border border-[#456D30]/10 bg-white">
                        <table className="w-full min-w-[700px] text-left border-collapse">

                            <thead>
                                <tr className="bg-[#1F2925] text-white">
                                    <th className="p-4 text-sm font-serif">
                                        Implant Type
                                    </th>

                                    <th className="p-4 text-sm font-serif">
                                        Fill Material
                                    </th>

                                    <th className="p-4 text-sm font-serif">
                                        General Consideration
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr className="border-b border-gray-100">
                                    <td className="p-4 text-sm font-bold text-gray-900">
                                        Saline
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Sterile salt water
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Filled after placement; may allow a
                                        smaller insertion incision and may feel
                                        less natural in some patients.
                                    </td>
                                </tr>

                                <tr>
                                    <td className="p-4 text-sm font-bold text-gray-900">
                                        Silicone
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Cohesive silicone gel
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Pre-filled and often described as
                                        feeling closer to natural breast
                                        tissue; periodic monitoring may be
                                        advised.
                                    </td>
                                </tr>
                            </tbody>

                        </table>
                    </div>

                    <div className="max-w-3xl mx-auto mt-7 bg-white border border-[#456D30]/10 rounded-2xl p-5">
                        <div className="flex gap-3">
                            <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                            <p className="text-xs leading-6 text-gray-600">
                                Implant shape can be round or anatomically
                                contoured, while profile also affects the final
                                appearance. Specific implant brands, product
                                lines and warranty terms should be confirmed
                                directly with your surgeon.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            {/* PLACEMENT + INCISION */}
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-2 gap-6">

                        <div className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-2xl p-6 lg:p-8">

                            <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                                <Activity className="w-6 h-6 text-[#456D30]" />
                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                                Implant Placement
                            </p>

                            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2925] mt-3">
                                Where Are Implants Placed?
                            </h2>

                            <div className="space-y-4 mt-6">

                                <div className="flex gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-1" />
                                    <div>
                                        <p className="text-sm font-bold text-gray-900">
                                            Behind the Breast Tissue
                                        </p>
                                        <p className="text-xs leading-5 text-gray-600 mt-1">
                                            Subglandular placement in front of
                                            the chest muscle.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-1" />
                                    <div>
                                        <p className="text-sm font-bold text-gray-900">
                                            Behind the Chest Muscle
                                        </p>
                                        <p className="text-xs leading-5 text-gray-600 mt-1">
                                            Submuscular or subpectoral placement
                                            beneath the chest muscle.
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <p className="text-xs leading-6 text-gray-500 mt-6">
                                Placement is selected according to existing
                                breast tissue, body type and aesthetic goals.
                            </p>

                        </div>

                        <div className="bg-[#1F2925] rounded-2xl p-6 lg:p-8 text-white">

                            <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
                                <Scissors className="w-6 h-6 text-[#D4AF37]" />
                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold mt-5">
                                Surgical Access
                            </p>

                            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-3">
                                Common Incision Options
                            </h2>

                            <div className="space-y-4 mt-6">

                                {[
                                    ["Inframammary", "In the natural crease beneath the breast."],
                                    ["Periareolar", "Around the edge of the areola."],
                                    ["Axillary", "Through the underarm, sometimes using an endoscope."],
                                ].map(([title, text], index) => (
                                    <div key={index} className="flex gap-3">
                                        <div className="w-7 h-7 rounded-full bg-white/10 text-[#D4AF37] flex items-center justify-center shrink-0">
                                            <span className="text-[10px] font-bold">
                                                0{index + 1}
                                            </span>
                                        </div>

                                        <div>
                                            <p className="text-sm font-bold">
                                                {title}
                                            </p>
                                            <p className="text-xs leading-5 text-white/55 mt-1">
                                                {text}
                                            </p>
                                        </div>
                                    </div>
                                ))}

                            </div>

                            <p className="text-xs leading-6 text-white/45 mt-6">
                                Each incision has different considerations
                                relating to scar visibility, sensation and,
                                for periareolar approaches, potential effects
                                on breastfeeding.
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
                            How Breast Augmentation Is Performed
                        </h2>

                        <p className="text-sm leading-6 text-white/65 mt-4">
                            The procedure is planned around your anatomy,
                            implant selection and desired outcome.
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
                                Breast Augmentation Recovery
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Early recovery commonly involves swelling,
                                tenderness and tightness. Healing varies from
                                patient to patient.
                            </p>

                            <div className="mt-7 bg-white border border-[#456D30]/10 rounded-2xl p-5">
                                <div className="flex gap-3">
                                    <Clock3 className="w-5 h-5 text-[#456D30] shrink-0" />

                                    <p className="text-xs text-gray-600 leading-6">
                                        Many patients return to light work
                                        within approximately one week.
                                        Strenuous exercise and heavy lifting
                                        are generally restricted for at least
                                        two weeks or longer depending on
                                        individual healing and surgeon
                                        clearance.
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

            {/* RISKS */}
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
                                Breast augmentation carries the general surgical risks of bleeding, infection, and changes in nipple or breast sensation, along with implant-specific considerations such as capsular contracture (firming of scar tissue around the implant), implant rippling or malposition, and the possibility of implant rupture or leakage over time.
                            </p>

                        </div>

                        <div className="bg-[#1F2925] rounded-2xl p-6 text-white">

                            <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
                                <Activity className="w-6 h-6 text-[#D4AF37]" />
                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold mt-5">
                                Long-Term Implant Care
                            </p>

                            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-3">
                                Implants Are Not Lifetime Devices
                            </h2>

                            <p className="text-sm leading-7 text-white/65 mt-4">
                                Implants are not intended to be permanent, lifetime devices — many patients eventually undergo revision or replacement surgery, and periodic monitoring is generally recommended regardless of implant type. Your surgeon will discuss your individual risk profile and any recommended monitoring schedule.

                            </p>

                            <p className="text-xs leading-6 text-white/45 mt-4">
                                Your surgeon can discuss appropriate long-term
                                monitoring and whether periodic imaging may be
                                advisable for your implant type.
                            </p>

                        </div>

                    </div>
                </div>
            </section>

            {/* RESULTS */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

                        <div>
                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Results
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Results — What to Expect
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Increased breast volume is visible immediately, though initial swelling and tenderness may obscure the final shape and size for several weeks. Results generally stabilize as swelling resolves over the following weeks to months. While results are intended to be long-lasting, breast appearance can continue to change over time due to aging, weight fluctuation, pregnancy, and the implants themselves
                                — this is a normal part of having implants, not a sign that something has gone wrong.
                            </p>

                            {/* <p className="text-sm leading-7 text-gray-600 mt-4">
                                As swelling settles over the following weeks and
                                months, the breasts gradually develop their more
                                stable appearance.
                            </p> */}
                        </div>

                        <div className="bg-white border border-[#456D30]/10 rounded-2xl p-6">

                            <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 flex items-center justify-center">
                                <Heart className="w-6 h-6 text-[#456D30]" />
                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold mt-5">
                                Future Changes
                            </p>

                            <h3 className="font-serif text-2xl font-bold text-[#1F2925] mt-3">
                                Your Breasts Continue to Change
                            </h3>

                            <p className="text-sm leading-7 text-gray-600 mt-4">
                                Aging, weight fluctuations, pregnancy and the
                                natural changes of breast tissue can affect
                                breast appearance over time. These changes are
                                a normal part of having implants.
                            </p>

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
                            Augmentation vs Lift vs Reduction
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
                                        Breast Reduction
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Reduce excess breast weight and volume
                                    </td>

                                    <td className="p-4 text-xs text-[#456D30] font-semibold">
                                        Decreases
                                    </td>

                                    <td className="p-4 text-xs text-gray-600">
                                        Yes, through tissue removal and reshaping
                                    </td>
                                </tr>

                            </tbody>

                        </table>
                    </div>

                </div>
            </section>

            {/* COMBINATION */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Combination Surgery
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Combining Augmentation with a Breast Lift
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                            Some patients have both reduced volume and breast
                            sagging, particularly after pregnancy and
                            breastfeeding.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto mt-10 bg-white border border-[#456D30]/10 rounded-2xl p-7">

                        <div className="flex gap-4">
                            <div className="w-11 h-11 rounded-xl bg-[#456D30]/10 flex items-center justify-center shrink-0">
                                <Sparkles className="w-5 h-5 text-[#456D30]" />
                            </div>

                            <div>
                                <h3 className="font-serif text-xl font-bold text-gray-900">
                                    Volume + Position
                                </h3>

                                <p className="text-sm leading-7 text-gray-600 mt-3">
                                    Augmentation adds volume while a breast lift
                                    repositions sagging tissue and the
                                    nipple-areola complex. Whether both
                                    procedures should be performed together
                                    depends on your anatomy, tissue quality and
                                    desired outcome.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* WHY AAKAR */}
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

            {/* FAQ */}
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
                        Begin Your Breast Augmentation Journey
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                        Ready for a Fuller, More Proportionate Shape?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Schedule a personalised consultation with Dr. Kiran
                        Nerkar to discuss implant options, breast volume,
                        asymmetry, placement and what approach best suits your
                        anatomy and goals.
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
            <TreatmentExtras id="breastaugmentation" />
        </main>
           </> 
    );
};

export default BreastAugmentation;

