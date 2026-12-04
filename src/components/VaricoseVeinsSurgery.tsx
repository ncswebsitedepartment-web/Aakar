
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
    UserRound,
    Calendar,
    Phone,
    Activity,
    AlertCircle,
    Syringe,
    ScanLine,
} from "lucide-react";
import drimg from "../assets/dr-img.png";
import varicoseveins from "../assets/varicoseveins.webp"
import TreatmentExtras from "./TreatmentExtras";

const VaricoseVeins: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const benefits = [
        {
            icon: Activity,
            text: "No surgical incision is needed—only a small nick in the skin that does not have to be stitched.",
        },
        {
            icon: Heart,
            text: "When compared with traditional vein stripping techniques, endovenous ablation is more effective, has fewer complications, and is associated with much less pain during recovery.",
        },
        {
            icon: Sparkles,
            text: "Endovenous ablation is generally complication-free and safe..",
        },
    ];

    const riskFactors = [
        "menopause",
        "pregnancy",
        "being aged over 50",
        "standing for long periods",
        "family history of varicose veins",
        "obesity",
    ];

    const symptoms = [
        "swollen ankles ",
        "veins are blue or dark purple",
        "legs feel heavy, especially after exercise or at night",
        "a minor injury to the affected area may result in longer bleeding than normal",
        "telangiectasia in the affected leg (spider veins) ",
        "swollen ankles veins look twisted, swollen, and lumpy (bulging)",
        "lipodermatosclerosis – fat under the skin just above the ankle can become hard, resulting in the skin shrinking",
        "there may be a shiny skin discoloration near the varicose veins, usually brownish or blue in color",
        "venous eczema (stasis dermatitis) – skin in the affected area is red, dry, and itchy",
        "when suddenly standing up, some individuals experience leg cramps",
        "a high percentage of people with varicose veins also have restless legs syndrome",
        "atrophie blanche – irregular whitish patches that look like scars appear at the ankles"
    ];

    const complications = [
        "Bleeding from a vein close to the skin surface",
        "Thrombophlebitis: Blood clots in the vein of the leg cause inflammation of the vein.",
        "Chronic venous insufficiency – the skin does not exchange oxygen, nutrients, and waste products with the blood properly because the blood flow is weak. Chronic venous insufficiency is not caused by varicose veins, but the two entities are closely related.",
       
    ];

    const treatmentOptions = [
        {
            title: "Sclerotherapy",
            tag: "Small To Medium Veins",
            anesthesia: "None / topical",
            text: "A chemical is injected into small and medium-sized varicose veins, which scars and closes them. A few weeks later, they should fade. A vein may need to be injected more than once.",
        },
        {
            title: "Radiofrequency Ablation",
            tag: "Minimally Invasive",
            anesthesia: "Local",
            text: "A small incision is made either above or below the knee, and with the help of an ultrasound scan; a narrow tube (catheter) is threaded into the vein.The doctor inserts a probe into the catheter, which emits radiofrequency energy. The radiofrequency energy heats up the vein, causing its walls to collapse, effectively closing it and sealing it shut. This procedure is preferred for larger varicose veins. Radiofrequency ablation is usually done with a local anesthetic.",
        },
        {
            title: "Endovenous Laser Treatment",
            tag: "Minimally Invasive",
            anesthesia: "Local",
            text: "A catheter is inserted into the patient’s vein. A small laser is threaded through the catheter and positioned at the top of the target vein; it delivers short energy bursts that heat up the vein, sealing it shut.With the aid of an ultrasound scan, the doctor threads the laser all the way up the vein, gradually burning and sealing all of it. This procedure is done under local anesthetic. There may be some nerve injury, which is usually brief.",
        },
        {
            title: "Ligation & Stripping",
            tag: "Traditional Surgery",
            anesthesia: "General",
            text: "It requires two incisions, with the first one done near the patient’s groin at the top of the target vein, and the next farther down the leg, either at the ankle or knee. The top of the vein is then tied and sealed. A thin, flexible wire is inserted through the lower incision and is pulled out gently, completely removing the damaged vein. This is the traditional technique often performed for patients with severe or symptomatic varicose veins as part of Varicose Vein Surgery in Nashik.This procedure does not normally require a stay in the hospital. Ligation and stripping sometimes result in bruising, bleeding, or pain. In rare instances, deep vein thrombosis may occur.Most patients take about 1–3 weeks to recover before returning to work and normal activities. Compression stockings are recommended during the recovery period to help support proper healing and blood flow.",
        },
        {

            title: "Phlebectomy",
            tag: "Surface Vein Clusters",
            anesthesia: "Local or general",
            text: "An endoscopic transilluminator (special light) is threaded through an incision under the skin so that the doctor can see which veins need to be taken out. The target veins are cut and removed with a suction device through the incision.A general or local anesthetic may be used for this procedure. There may be some bleeding and bruising after the operation.",
        },
    ];

    const recovery = [
        {
            title: "Minimally invasive procedures (sclerotherapy, radiofrequency, laser): ",
            text: "most patients resume normal activity within a day or two; compression stockings are typically recommended for a period afterward to support healing and blood flow",
        },
        {
            title: "Ligation and stripping / phlebectomy",
            text: "recovery is generally longer, with most patients returning to work and normal activity within roughly 1–3 weeks, depending on the extent of surgery.",
        },
        {
            title: "Bruising, mild swelling or tenderness ",
            text: "along the treated vein is common in the first days to weeks after any of these procedures.",
        },
        {
            title: "Follow-up ",
            text: "visits allow your surgeon to check healing and vein closure.",
        },
    ];

    const facts = [
        "Pregnant women are more susceptible to varicose veins.",
        "Symptoms can include aching legs, swollen ankles, and spider veins.",
        "People who are overweight have an increased risk of varicose veins.",
        
    ];

    const faqs = [
        {
            question: "What is varicose veins surgery?",
            answer:
                "Varicose veins surgery refers to a range of procedures used to treat enlarged, twisted veins in the legs, from minimally invasive options like sclerotherapy, radiofrequency ablation and laser treatment to traditional surgical vein stripping for more severe cases..",
        },
        {
            question: "What causes varicose veins?",
            answer:
                "Varicose veins develop when vein valves weaken and allow blood to pool instead of flowing efficiently back to the heart. Pregnancy, prolonged standing, family history, age, and excess body weight are common contributing factors.",
        },
        {
            question: "Do I need surgery for varicose veins, or is treatment optional?",
            answer:
                "Treatment is not always necessary. If your varicose veins cause no symptoms and don't bother you visually, monitoring may be reasonable. Treatment becomes more relevant with pain, swelling, skin changes, or if you'd like the veins addressed for appearance.",
        },
        {
            question: "Are varicose vein treatments painful or risky?",
            answer:
                "Most modern treatments are minimally invasive and performed under local anesthesia, with generally mild discomfort. As with any procedure, some risk exists — your surgeon will review this for the specific technique recommended for you.",
        },
        {
            question: "What is the difference between sclerotherapy and laser treatment?",
            answer:
                "Sclerotherapy involves injecting a solution into the vein to close it, typically used for smaller veins. Endovenous laser treatment uses heat delivered through a catheter to seal larger veins shut, guided by ultrasound.",
        },
        {
            question: "How long is recovery after varicose vein treatment?",
            answer:
                "Recovery depends on the technique. Minimally invasive treatments generally allow a return to normal activity within a day or two, while traditional vein stripping surgery typically requires about 1–3 weeks before returning to work and full activity.",
        },
        {
            question: "Can varicose veins come back after treatment?",
            answer:
                "The treated vein itself is closed or removed, but new varicose veins can develop in other veins over time, since treatment doesn't change the underlying tendency toward vein disease. Compression stockings and healthy lifestyle habits may help manage this risk.",
        },
        {
            question: "What symptoms suggest I should see a surgeon about varicose veins?",
            answer:
                "Aching or heavy legs, ankle swelling, skin discoloration, itching near the veins, or visible bulging veins that bother you are all reasons to schedule an evaluation, especially if symptoms are persistent or worsening.",
        },
        {
            question: "How much does varicose vein treatment cost in Nashik?",
            answer:
                "Cost depends on the technique used, the number and size of veins treated, and individual requirements. Aakar Aesthetics provides a personalized treatment plan and cost estimate during consultation.",
        },
    ];

    return (
        <>  
        <SEO page="varicoseveins" />
        <main className="min-h-screen bg-[#F9F8F3] text-gray-800">

            {/* =========================================================
                HERO
            ========================================================== */}
            <section className="relative bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f] overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-14 lg:pt-2 lg:pb-2">

                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-7">
                        <span className="hover:text-[#D4AF37] cursor-pointer">
                            Home
                        </span>
                        <span>/</span>
                        <span className="hover:text-[#D4AF37] cursor-pointer">
                            Treatments
                        </span>
                        <span>/</span>
                        <span className="text-[#D4AF37] font-medium">
                            Varicose Veins Treatment in Nashik
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">

                        <div>

                            <div className="inline-flex items-center gap-2 bg-white border border-[#456D30]/15 rounded-full px-4 py-1 text-xs font-semibold text-[#456D30] shadow-sm mb-5">
                                <Activity className="w-3.5 h-3.5 text-[#D4AF37]" />
                                Venous & Vascular Care
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
                                Varicose Veins Treatment
                                <span className="block text-[#D4AF37] mt-2">
                                    in Nashik
                                </span>
                            </h1>

                            <p className="mt-5 text-xl font-serif italic text-[#D4AF37]">
                                Relief. Recovery. Better Leg Health.
                            </p>

                            <div className="grid grid-cols-3 gap-3 mt-8 max-w-xl">

                                <div className="bg-white/95 border border-white/10 rounded-xl p-4 shadow-sm">
                                    <Clock3 className="w-5 h-5 text-[#456D30] mb-2" />
                                    <p className="text-sm font-bold text-gray-900">
                                        Minimally
                                    </p>
                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Invasive options
                                    </p>
                                </div>

                                <div className="bg-white/95 border border-white/10 rounded-xl p-4 shadow-sm">
                                    <ShieldCheck className="w-5 h-5 text-[#456D30] mb-2" />
                                    <p className="text-sm font-bold text-gray-900">
                                        Personalised
                                    </p>
                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Treatment planning
                                    </p>
                                </div>

                                <div className="bg-white/95 border border-white/10 rounded-xl p-4 shadow-sm">
                                    <Activity className="w-5 h-5 text-[#456D30] mb-2" />
                                    <p className="text-sm font-bold text-gray-900">
                                        Faster
                                    </p>
                                    <p className="text-[10px] text-gray-500 mt-1">
                                        Return to activity*
                                    </p>
                                </div>

                            </div>

                            <p className="text-[9px] text-white/40 mt-3">
                                *Recovery varies by treatment type and individual healing.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 mt-7">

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

                        <div className="relative">

                            <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-[2rem] blur-2xl" />

                            <div className="relative bg-white rounded-[1.5rem] p-3 border border-[#456D30]/15 shadow-xl">

                                <div className="overflow-hidden rounded-[1.1rem] aspect-[4/3.2]">
                                    <img
                                        src={varicoseveins}
                                        alt="Varicose Veins Treatment in Nashik at Aakar Aesthetics"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="absolute left-7 bottom-7 right-7 bg-[#1F2925]/95 backdrop-blur-md rounded-xl p-4 text-white">

                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                        Aakar Aesthetics
                                    </p>

                                    <p className="text-sm font-semibold mt-1">
                                        Varicose Veins Treatment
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
            <section className="py-14 lg:py-10 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-4xl mx-auto">

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Varicose Veins Treatment in Nashik
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        Varicose vein treatment, also known as endovenous ablation, uses radiofrequency or laser energy to cauterize and close varicose veins in the legs. It may be used for Aesthetic surgeon purposes, but it is most commonly used to help ease varicose vein-related symptoms such as aching, swelling, skin irritation, discolouration or inflammation. Endovenous ablation is safe, less invasive than conventional surgery, and leaves virtually no scars.
                        </p>

                    </div>

                </div>
            </section>
            <section className="py-14 lg:py-10 bg-white">

<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

<div className="grid grid-cols-1 gap-12 items-center">

{/* First div centered */}
<div className="max-w-3xl mx-auto text-center">

    <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
        Benefits
    </p>

    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
        Benefits After Varicose Veins Treatment
    </h2>

</div>

{/* Benefits list */}
<div className="space-y-3 max-w-4xl mx-auto w-full">

    {benefits.map((item, index) => (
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
                QUICK ANSWER / INTRO
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-4xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Understanding Varicose Veins
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            What Are Varicose Veins?
                        </h2>

                        <div className="w-14 h-0.5 bg-[#D4AF37] mx-auto mt-5" />

                        <p className="text-sm leading-7 text-gray-600 mt-6">
                        Varicose veins are large, swollen veins that often appear on the legs and feet. They happen when the valves in the veins do not work properly, so the blood does not flow effectively.
The veins rarely need treatment for health reasons, but if swelling, aching, and painful legs result, and if there is considerable discomfort, treatment is available.
                        </p>

                        <p className="text-sm leading-7 text-gray-600 mt-4">
                        There are various options, including some home remedies.
In severe cases, a varicose vein may rupture, or develop into varicose ulcers on the skin. These will require treatment.
                        </p>

                    </div>

                </div>
            </section>

            {/* =========================================================
                SELF CARE
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto mb-10">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                        Facts
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                        Fast facts on varicose veins
                        </h2>

                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

                        {facts.map((item, index) => (

                            <div
                                key={index}
                                className="bg-white border border-[#456D30]/10 rounded-2xl p-5"
                            >

                                <div className="w-9 h-9 rounded-full bg-[#456D30] text-white flex items-center justify-center">
                                    <span className="text-xs font-bold">
                                        {index + 1}
                                    </span>
                                </div>

                                <p className="text-xs leading-6 text-gray-700 mt-4">
                                    {item}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* =========================================================
                WHAT CAUSES / RISK
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-2 gap-10 items-center">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Causes & Risk Factors
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                What Causes Varicose Veins?
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                The exact reason vein walls weaken or valves become faulty
                                is not always clear. However, several factors are consistently
                                associated with varicose veins.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-3 mt-7">

                                {riskFactors.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-2 bg-[#F9F8F3] border border-[#456D30]/10 rounded-xl p-3"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                                        <span className="text-xs text-gray-700 leading-5">
                                            {item}
                                        </span>
                                    </div>
                                ))}

                            </div>

                        </div>

                        <div className="rounded-3xl bg-[#1F2925] p-8 sm:p-10 text-white">

                            <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center">
                                <UserRound className="w-6 h-6 text-[#D4AF37]" />
                            </div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold mt-6">
                                Who Is At Higher Risk?
                            </p>

                            <h3 className="font-serif text-2xl font-bold mt-3">
                                Understanding Your Individual Risk
                            </h3>

                            <p className="text-sm text-white/65 leading-7 mt-5">
                                Varicose veins are more common in women than men, possibly
                                related to hormonal effects on vein walls. Risk may also
                                increase with hormonal contraception or hormone therapy in
                                some individuals.
                            </p>

                            <p className="text-sm text-white/65 leading-7 mt-4">
                                Age, family history, obesity and occupations involving long
                                periods of standing can also increase the likelihood of
                                developing varicose veins.
                            </p>

                        </div>

                    </div>

                </div>
            </section>

            {/* =========================================================
                SYMPTOMS
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid  gap-12 items-start">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Signs To Watch For
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Symptoms of Varicose Veins
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Many people have no symptoms beyond the visible appearance
                                of the veins. When symptoms do occur, they can range from
                                heaviness and aching to skin changes around the affected veins.
                            </p>

                        </div>

                        <div className="grid sm:grid-cols-3 gap-3">

                            {symptoms.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex gap-3 bg-white border border-[#456D30]/10 rounded-2xl p-5"
                                >
                                    <div className="w-8 h-8 rounded-full bg-[#456D30]/10 flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="w-4 h-4 text-[#456D30]" />
                                    </div>

                                    <p className="text-x leading-6 text-gray-700">
                                        {item}
                                    </p>
                                </div>
                            ))}

                        </div>

                    </div>
                </div>
            </section>

            {/* =========================================================
                WHEN TREATMENT IS NEEDED
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="bg-[#F9F8F3] border border-[#456D30]/10 rounded-3xl p-7 sm:p-10">

                        <div className="flex flex-col sm:flex-row gap-5">

                            <div className="w-12 h-12 rounded-xl bg-[#456D30] flex items-center justify-center shrink-0">
                                <Stethoscope className="w-6 h-6 text-white" />
                            </div>

                            <div>

                                <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                    Treatment Decision
                                </p>

                                <h2 className="font-serif text-3xl font-bold text-[#1F2925] mt-2">
                                    When Is Treatment Necessary?
                                </h2>

                                <p className="text-sm leading-7 text-gray-600 mt-4">
                                    If varicose veins cause no discomfort and you are not
                                    bothered by their appearance, treatment is often not
                                    medically necessary. Monitoring and self-care may be
                                    reasonable in mild cases.
                                </p>

                                <p className="text-sm leading-7 text-gray-600 mt-4">
                                    Treatment becomes more relevant when there is pain,
                                    swelling, skin changes or complications, or when a patient
                                    wants the veins addressed for appearance reasons. Your
                                    surgeon can help determine where your case falls on this
                                    spectrum during consultation.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>
            </section>

            {/* =========================================================
                COMPLICATIONS
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto mb-10">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Know The Risks
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Possible Complications
                        </h2>

                        <p className="text-sm text-gray-600 mt-4">
                        Any condition in which proper blood flow is undermined has a risk of complications. However, in the majority of cases, varicose veins have no complications.
If complications do occur, they may include:

                        </p>

                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

                        {complications.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white border border-[#456D30]/10 rounded-2xl p-6"
                            >

                                <ShieldCheck className="w-5 h-5 text-[#456D30] shrink-0" />

                                <p className="font-serif font-bold text-gray-900 mt-5">
                                    {item}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* =========================================================
                DIAGNOSIS
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-2 gap-10 items-center">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                                Diagnosis & Consultation
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                                Your Evaluation Starts With Assessment
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                                Evaluation typically begins with a physical examination of
                                the legs, both standing and seated, along with a discussion
                                of your symptoms, medical history and any previous treatment.
                            </p>

                            <p className="text-sm leading-7 text-gray-600 mt-4">
                                Further assessment may be recommended when required to
                                understand the veins involved and guide treatment planning.
                            </p>

                        </div>

                        <div className="bg-[#1F2925] rounded-3xl p-8 sm:p-10 text-white">

                            <ScanLine className="w-8 h-8 text-[#D4AF37]" />

                            <h3 className="font-serif text-2xl font-bold mt-5">
                                Duplex Ultrasound Assessment
                            </h3>

                            <p className="text-sm text-white/65 leading-7 mt-4">
                                Ultrasound vein mapping is commonly used in modern evaluation
                                of varicose veins to understand venous blood flow and help
                                determine the appropriate treatment approach.
                            </p>

                            <p className="text-[10px] text-white/35 leading-5 mt-5">
                                The availability of on-site duplex ultrasound at Aakar
                                Aesthetics should be confirmed with the clinic before treatment
                                planning.
                            </p>

                        </div>

                    </div>

                </div>
            </section>

            {/* =========================================================
                TREATMENT OPTIONS
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-3xl mx-auto mb-10">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Treatment Options
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Varicose Veins Treatment Options
                        </h2>

                        <p className="text-sm text-gray-600 mt-4">
                            Several approaches are available. The right treatment depends
                            on the size, location and severity of the affected veins, along
                            with your overall health and individual goals.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

                        {treatmentOptions.map((item, index) => {

                            return (
                                <div
                                    key={index}
                                    className="bg-white border border-[#456D30]/10 rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all"
                                >

                                    <div className="flex items-center justify-between gap-3">

                                        <span className="text-[10px] uppercase tracking-wider font-bold text-[#456D30] bg-[#456D30]/8 rounded-full px-3 py-1.5">
                                            {item.tag}
                                        </span>

                                        <span className="text-3xl font-serif font-bold text-[#D4AF37]/50">
                                            0{index + 1}
                                        </span>

                                    </div>

                                   
                                    <h3 className="font-serif text-xl font-bold text-gray-900 mt-5">
                                        {item.title}
                                    </h3>

                                    <p className="text-xs text-gray-600 leading-6 mt-3">
                                        {item.text}
                                    </p>

                                </div>
                            );
                        })}

                    </div>
                </div>
            </section>

            {/* =========================================================
                PROCEDURE JOURNEY
            ========================================================== */}

            {/* =========================================================
                RECOVERY
            ========================================================== */}


            {/* =========================================================
                RISKS
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-[#F9F8F3]">

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-2xl mx-auto">

                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Treatment Safety
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Risks & Possible Complications
                        </h2>

                        <p className="text-sm leading-7 text-gray-600 mt-5">
                            As with any medical procedure, vein treatments carry some risk. Depending on the technique, these can include bruising, temporary skin discoloration, minor nerve irritation (usually temporary), infection, or, rarely, deep vein thrombosis. Traditional ligation and stripping carries a somewhat higher likelihood of bruising and post-procedure discomfort than minimally invasive options. Your surgeon will review the risk profile specific to the technique recommended for you.
                        </p>

                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-9">

                        {[
                            "Bruising and temporary swelling",
                            "Temporary skin discoloration",
                            "Minor nerve irritation, usually temporary",
                            "Infection",
                            "Deep vein thrombosis — rarely",
                            "Traditional surgery may involve more bruising and discomfort",
                        ].map((item, index) => (

                            <div
                                key={index}
                                className="bg-white border border-[#456D30]/10 rounded-2xl p-5"
                            >

                                <CheckCircle2 className="w-4 h-4 text-[#456D30]" />

                                <p className="text-xs text-gray-700 leading-5 mt-3">
                                    {item}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* =========================================================
                RESULTS
            ========================================================== */}
            <section className="py-14 lg:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-1 gap-10 items-center">

                        <div>

                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#456D30] font-bold">
                            Causes
                            </p>

                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2925] mt-3">
                            Causes
                            </h2>

                            <p className="text-sm leading-7 text-gray-600 mt-5">
                            These veins have one-way valves that make sure blood flows only in one direction. The weakening of these valves might happen if the walls of the veins stretch out and become less elastic. A weakened valve permits blood to leak backward and flow in the opposite direction. When this occurs, blood starts to pool in the vein, causing it to enlarge and swell; this is one of the reasons why so many eventually resort to Varicose Veins Surgery in Nashik for proper treatment.Figure A shows a normal vein with a valve that works correctly. The varicose vein in Figure B has a faulty valve; the walls of the vein are thin and stretched.Image credit: National Heart Lung and Blood Institute. Because gravity makes it more difficult for blood to return upward, the veins farthest from the heart are most commonly affected, including those in the legs. Any condition that increases pressure in the abdomen can contribute to varicose veins-including pregnancy, constipation, and, in rare cases, tumors.
                            </p>


                        </div>

                    </div>

                </div>

            </section>


            {/* =========================================================
                DOCTOR
            ========================================================== */}
            <section className="py-14 lg:py-20">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="bg-[#1F2925] rounded-3xl overflow-hidden">

                        <div className="grid lg:grid-cols-[0.75fr_1.25fr] items-center">

                            <div className="h-full min-h-[150px]">

                                <img
                                    src={drimg}
                                    alt="Dr. Kiran Nerkar - Plastic Surgeon in Nashik"
                                    className="w-full h-full object-cover"
                                />

                            </div>

                            <div className="p-8 sm:p-10 lg:p-14 text-white">

                                <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                                    Your Doctor
                                </p>

                                <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3">
                                    Dr. Kiran Nerkar
                                </h2>

                                <p className="text-sm text-[#D4AF37] font-medium mt-2">
                                    Plastic, Aesthetic & Reconstructive Surgeon
                                </p>

                                <p className="text-sm text-white/65 leading-7 mt-5">
                                    Dr. Kiran Nerkar underwent Superspeciality training in Plastic,
                                    Aesthetic and Reconstructive Surgery and practices at Aakar Aesthetics
                                    in Nashik, Maharashtra. Choosing the right vein treatment depends on an
                                    individualized assessment of vein size, location
                                    and your symptoms — best determined through an in-person evaluation.
                                </p>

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
                        <Activity className="w-6 h-6 text-[#D4AF37]" />
                    </div>

                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold mt-6">
                        Take The Next Step
                    </p>

                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                        Concerned About Varicose Veins?
                    </h2>

                    <p className="text-sm sm:text-base leading-7 text-white/60 max-w-2xl mx-auto mt-5">
                        Book a consultation with Dr. Kiran Nerkar to discuss your symptoms,
                        vein concerns and which treatment approach may be appropriate for you.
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
                        Individual results vary. Consultation and clinical assessment are
                        required before treatment.
                    </p>

                </div>

            </section>
            
          <TreatmentExtras id="varicose" />
        </main>
        </>  
    );
};

export default VaricoseVeins;

