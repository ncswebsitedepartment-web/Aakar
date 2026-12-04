import React, { useState } from 'react';
import { PageView } from '../types';
import SEO from "../components/SEO";
import { CLINIC_INFO, doctorProfile } from '../data/siteData';
import {
  Sparkles,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Calendar,
  Phone,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Scissors,
  Check,
  X,
  UserRound,
  Utensils,
  CalendarDays,
  Smile,
  CircleHelp
} from 'lucide-react';
import Buccalfat from "../assets/buccal fat.png";
import BuccalImage1 from "../assets/buccalfatimage1.webp";
import BuccalImage2 from "../assets/buccalfatimage2.webp";
import BuccalImage3 from "../assets/buccalfatimage3.webp";
import TreatmentExtras from './TreatmentExtras';
interface BuccalFatPageProps {
  setActivePage: (page: PageView) => void;
  onOpenAppointment: () => void;
}

export const BuccalFatPage: React.FC<BuccalFatPageProps> = ({
  setActivePage,
  onOpenAppointment
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const highlights = [
    {
      value: '30–45',
      unit: 'MIN',
      label: 'When performed alone',
      icon: Clock3
    },
    {
      value: 'Local',
      unit: 'ANESTHESIA',
      label: 'Typically used alone',
      icon: ShieldCheck
    },
    {
      value: 'Inside',
      unit: 'THE MOUTH',
      label: 'No external facial scar',
      icon: Scissors
    },
    {
      value: '2–6',
      unit: 'MONTHS',
      label: 'Final contour settles',
      icon: Smile
    }
  ];

  const goodCandidates = [
    'You are in good general health and at a stable weight.',
    'You have naturally full or round cheeks that do not change significantly with weight loss.',
    'You have realistic expectations about a subtle, natural contour change.',
    'You do not smoke.',
    'You are not already very thin in the face.'
  ];

  const notIdeal = [
    'Naturally narrow or thin facial structure.',
    'Active facial nerve conditions such as Parry-Romberg syndrome.',
    'Already experiencing significant age-related facial fat loss.',
    'Situations where removing cheek volume could create a gaunt appearance.'
  ];

  const steps = [
    {
      no: '01',
      title: 'Facial Assessment',
      icon: UserRound,
      text: 'Dr. Nerkar assesses your facial structure, buccal fat distribution, overall health and aesthetic goals before recommending treatment.'
    },
    {
      no: '02',
      title: 'Anaesthesia',
      icon: ShieldCheck,
      text: 'When performed on its own, buccal fat removal is typically performed under local anaesthesia. It may be combined with other procedures under general anaesthesia when appropriate.'
    },
    {
      no: '03',
      title: 'Intra-Oral Incision',
      icon: Scissors,
      text: 'A small 2–3 cm incision is made inside the cheek between the gum and inner cheek lining, so there is no visible facial scar.'
    },
    {
      no: '04',
      title: 'Measured Fat Removal',
      icon: Sparkles,
      text: 'Only the amount of buccal fat required for balanced facial proportions is carefully removed. Over-removal is avoided to reduce the risk of a gaunt or prematurely aged appearance.'
    },
    {
      no: '05',
      title: 'Dissolvable Sutures',
      icon: CheckCircle2,
      text: 'The internal incision is closed with dissolvable sutures and you receive instructions for mouth care, diet and recovery.'
    }
  ];

  const recovery = [
    {
      label: 'DAY 1–3',
      title: 'Swelling & Soft Diet',
      icon: Utensils,
      text: 'Swelling and mild bruising are normal. A liquid or soft diet is recommended during the initial healing period.'
    },
    {
      label: 'WEEK 1',
      title: 'Oral Care',
      icon: ShieldCheck,
      text: 'Use the recommended antiseptic mouthwash rinses and gradually progress to soft foods as advised.'
    },
    {
      label: 'WEEK 2–3',
      title: 'Return to Normal',
      icon: CalendarDays,
      text: 'Most visible swelling resolves and you can generally return to your normal diet and activities as advised by your surgeon.'
    },
    {
      label: 'MONTH 2–6',
      title: 'Final Contour',
      icon: Smile,
      text: 'Deep swelling continues to settle and the final facial contour becomes progressively more visible.'
    }
  ];

  const faqs = [
    {
      question: 'What is Buccal Fat Pad Reduction?',
      answer:
        'Buccal fat pad reduction, also called buccal fat removal, is a facial contouring procedure that removes a carefully measured amount of fat from the deep lower cheek to reduce persistent cheek fullness and create a more defined facial profile.'
    },
    {
      question: 'Who may be a good candidate for buccal fat removal?',
      answer:
        'People with naturally full or round cheeks that remain prominent despite weight loss may be candidates. Good candidates should generally be in good health, at a stable weight, have realistic expectations and not be excessively thin in the face.'
    },
    {
      question: 'How long does buccal fat removal take?',
      answer:
        'When performed on its own, the procedure typically takes around 30–45 minutes. The duration can vary depending on the individual treatment plan and whether it is combined with another facial procedure.'
    },
    {
      question: 'Is buccal fat removal performed under local anaesthesia?',
      answer:
        'Yes. When performed alone, buccal fat removal is typically performed under local anaesthesia. If it is combined with other facial procedures, general anaesthesia may be considered when appropriate.'
    },
    {
      question: 'Will there be a visible scar?',
      answer:
        'No external facial scar is expected because the incision is made entirely inside the cheek. The internal incision is closed using dissolvable sutures.'
    },
    {
      question: 'How long does it take to recover?',
      answer:
        'Swelling and mild bruising are common during the first few days. A liquid or soft diet is generally recommended initially. Most visible swelling improves over approximately 2–3 weeks, while the final facial contour can continue to settle over 2–6 months.'
    },
    {
      question: 'Are the results permanent?',
      answer:
        'The buccal fat that is surgically removed does not grow back. However, facial appearance can naturally change over time due to ageing, weight changes and other factors.'
    },
    {
      question: 'Can buccal fat removal be combined with another procedure?',
      answer:
        'Yes. Buccal fat removal can sometimes be combined with other facial procedures when clinically appropriate. The treatment combination should be decided after an individual facial assessment.'
    },
    {
      question: 'How much does buccal fat removal cost in Nashik?',
      answer:
        'The cost is generally personalized according to facial anatomy, the amount of fat that needs to be removed, anaesthesia and whether another procedure is performed at the same time. An indicative range when performed alone in Maharashtra is approximately ₹25,000–₹60,000, but the current clinic price should be confirmed during consultation.'
    }
  ];
  
const benefits = [
  {
    icon: Smile,
    title: 'Safe and effective',
  },
  {
    icon: Sparkles,
    title: 'Can be performed under local anesthesia',
  },
  {
    icon: ShieldCheck,
    title: 'Permanent results',
  },
  {
    icon: Clock3,
    title: 'Enhance contours of upper and lower cheeks',
  },
  {
    icon: UserRound,
    title: 'No visible marks',
  }
];

  return (
    <>  
    <SEO page="buccalFat" />
        <main className="min-h-screen bg-[#F7F6F1] text-gray-800 overflow-hidden">

      {/* HERO */}
      <section className="relative bg-[#182124] text-white">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-14 sm:pt-10 sm:pb-18">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] mb-8 text-gray-400">
            <button
              onClick={() => setActivePage('home')}
              className="hover:text-[#D4AF37]"
            >
              Home
            </button>

            <ChevronRight className="w-3 h-3" />

            <button
              onClick={() => setActivePage('treatments')}
              className="hover:text-[#D4AF37]"
            >
              Facial Procedures
            </button>

            <ChevronRight className="w-3 h-3" />

            <span className="text-[#D4AF37]">
              Buccal Fat Pad Reduction
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* Hero Content */}
            <div className="lg:col-span-7">

              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#456D30]/25 px-4 py-2 text-[10px] sm:text-xs font-semibold text-[#E7C95E]">
                <Sparkles className="w-4 h-4" />
                Facial Contouring • Nashik
              </span>

              <h1 className="font-serif text-[38px] sm:text-5xl lg:text-[60px] leading-[1.03] font-bold mt-5">
                Buccal Fat Pad Reduction
                <span className="block text-[#D4AF37] italic">
                  in Nashik
                </span>
              </h1>

              {/* <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-7 max-w-2xl mt-6">
                Naturally round or fuller cheeks can sometimes remain unchanged
                despite diet and exercise. Buccal fat pad reduction removes a
                carefully measured amount of deep cheek fat to create a more
                defined and balanced facial contour.
              </p>

              <p className="text-gray-300 text-sm sm:text-base leading-7 max-w-2xl mt-3">
                At Aakar Aesthetics, Nashik, the procedure is performed by
                <strong> Dr. Kiran Nerkar</strong> through an incision inside
                the mouth, leaving no visible external facial scar.
              </p> */}

              <div className="flex flex-wrap gap-3 mt-7">

                <button
                  onClick={onOpenAppointment}
                  className="inline-flex items-center gap-2 rounded-full bg-[#456D30] hover:bg-[#355822] px-6 py-3 text-xs sm:text-sm font-semibold shadow-lg"
                >
                  <Calendar className="w-4 h-4 text-[#D4AF37]" />
                  Book Facial Assessment
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/15 px-6 py-3 text-xs sm:text-sm font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  Call Clinic
                </a>

              </div>

              {/* Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-9">

                {highlights.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      className="rounded-xl border border-white/10 bg-white/[0.05] p-3"
                    >
                      <Icon className="w-4 h-4 text-[#D4AF37]" />

                      <div className="font-serif text-lg font-bold mt-2">
                        {item.value}
                      </div>

                      <div className="text-[8px] tracking-wider text-[#D4AF37] font-bold">
                        {item.unit}
                      </div>

                      <div className="text-[9px] text-gray-400 mt-1">
                        {item.label}
                      </div>
                    </div>
                  );
                })}

              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-5">

              <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/40 shadow-2xl">

                <img
                  src={Buccalfat}
                  alt="Facial aesthetic consultation at Aakar Aesthetics"
                  className="w-full h-[360px] sm:h-[430px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#11191b] via-transparent to-transparent" />

                <div className="absolute left-0 right-0 bottom-0 p-6">

                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#D4AF37]">
                    Aakar Aesthetics • Nashik
                  </span>

                  <h3 className="font-serif text-xl font-bold mt-1">
                    Defined Cheeks. Balanced Contours.
                  </h3>

                  <p className="text-xs text-gray-300 mt-1">
                    Carefully measured buccal fat reduction based on your
                    facial anatomy.
                  </p>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
{/* 
        <div className="grid lg:grid-cols-12 gap-8"> */}

          <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-9">

            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#456D30]">
              Introduction
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900 mt-2">
              What Is Buccal Fat Pad Reduction?
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-5">
            Buccal fat pad reduction in Nashik is an excellent solution for individuals who have naturally fuller cheeks due to excess fat pads under the skin. Commonly referred to as “chubby cheeks” or “chipmunk cheeks,” these can be hereditary, and quite often, diet and exercise cannot reduce them. Many desiring a leaner, well-contoured facial look can consider this as one of the popular procedures provided at facilities known for the plastic surgeon in Nashik.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-4">
            Buccal fat surgery in Nashik is a quick, safe, and effective cosmetic procedure aimed at refining facial contours through the removal of excess cheek fat. This procedure helps to achieve a slimmer appearance of the face and improves its overall harmony. Being one of the popular options for facial contouring provided by clinics known for the plastic surgery in Nashik, it is great for those willing to look more sculpted.This is commonly done under local anesthesia and takes less than an hour. It may be combined with other facial contouring procedures where general anesthesia is used for comfort.
            </p>
            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-4">
            A small incision is made inside the mouth between the gums and cheeks, thus no visible scarring will be noticed. Only the needed amount of buccal fat is delicately removed to ensure natural and well-proportioned results.Every procedure at Aakar Aesthetics is performed with precision, care, and artistry by Dr. Kiran Nerkar, who is among the plastic surgeons in Nashik. His highly advanced techniques retain just adequate facial volume to keep you looking natural and younger as time passes. This makes buccal fat removal one of the most popular choices for a refined and V-shaped face with long-lasting results.
            </p>

          </div>

      
          {/* <aside className="lg:col-span-4 bg-[#456D30] rounded-2xl p-6 sm:p-8 text-white shadow-xl">

            <div className="flex items-center gap-4">

              <img
                src={doctorProfile.image}
                alt={doctorProfile.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#D4AF37]"
              />

              <div>

                <span className="text-[9px] uppercase tracking-widest text-[#D4AF37]">
                  Your Surgeon
                </span>

                <h3 className="font-serif font-bold text-lg">
                  {doctorProfile.name}
                </h3>

                <p className="text-[10px] text-white/75">
                  {doctorProfile.title}
                </p>

              </div>
            </div>

            <div className="mt-6 border-l-2 border-[#D4AF37] pl-4">

              <p className="text-xs sm:text-sm leading-6 text-white/85 italic">
                “The goal is to reduce excess cheek fullness while preserving
                balanced, natural facial proportions.”
              </p>

            </div>

            <button
              onClick={onOpenAppointment}
              className="w-full mt-6 rounded-xl bg-white text-[#456D30] py-3 text-xs font-bold hover:bg-gray-100"
            >
              Schedule Facial Evaluation
            </button>

          </aside> */}

        {/* </div> */}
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

{/* BUCCAL FAT GALLERY */}
<section className="bg-white border-y border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

    {/* Section Heading */}
    <div className="max-w-3xl mx-auto text-center mb-8">
      <span className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] font-bold text-[#456D30]">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
        Facial Contouring Gallery
      </span>

      <h2 className="font-serif text-xl sm:text-3xl font-bold text-gray-900 mt-2">
        Buccal Fat Pad Reduction in Nashik
      </h2>
    </div>

    {/* Image Cards */}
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
          {/* Image */}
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
</section>
      {/* PROCEDURE */}
      <section className="bg-white border-y border-gray-200">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

          <div className="max-w-7xl">

            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#456D30]">
              The Procedure
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900 mt-2">
              What Happens During the Procedure?
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-5">
              Buccal fat removal is typically done under local anaesthesia and
              takes approximately 30–45 minutes when performed on its own. It
              can be combined with other facial procedures under general
              anaesthesia if needed.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-4">
              Dr. Nerkar makes a small 2–3 cm incision inside the cheek, between
              the gum and the inner cheek lining. The buccal fat pad is gently
              exposed and only the amount required for a balanced result is
              removed.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-4">
              Over-removal is avoided because excessive removal can contribute
              to a gaunt or aged appearance later in life. The incision is
              closed with dissolvable sutures, leaving no external scar.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-10">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.no}
                  className="rounded-2xl bg-[#F7F6F1] border border-gray-200 p-5"
                >

                  <div className="flex items-center justify-between">

                    <span className="font-serif text-3xl font-bold text-[#D4AF37]">
                      {step.no}
                    </span>

                    <div className="w-10 h-10 rounded-full bg-[#456D30] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                  </div>

                  <h3 className="font-serif font-bold text-sm text-gray-900 mt-5">
                    {step.title}
                  </h3>

                  <p className="text-[11px] text-gray-600 leading-5 mt-2">
                    {step.text}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* CANDIDATES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div className="text-center mb-9">

          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#456D30]">
            Patient Suitability
          </span>

          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900 mt-2">
            Who Is a Good Candidate?
          </h2>

          <p className="text-xs sm:text-sm text-gray-500 mt-2 max-w-2xl mx-auto">
            Suitability depends on your facial anatomy, health, expectations
            and natural distribution of facial fat.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Good Candidate */}
          <div className="bg-white rounded-2xl border-t-4 border-[#456D30] shadow-sm p-6 sm:p-8">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-[#456D30]/10 text-[#456D30] flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>

              <h3 className="font-serif text-xl font-bold text-gray-900">
                You May Be a Good Candidate If
              </h3>

            </div>

            <ul className="mt-6 space-y-4">

              {goodCandidates.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-xs sm:text-sm text-gray-600"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}

            </ul>

          </div>

          {/* Not Ideal */}
          <div className="bg-white rounded-2xl border-t-4 border-[#D4AF37] shadow-sm p-6 sm:p-8">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 text-[#9B7A00] flex items-center justify-center">
                <X className="w-5 h-5" />
              </div>

              <h3 className="font-serif text-xl font-bold text-gray-900">
                When It May Not Be Recommended
              </h3>

            </div>

            <ul className="mt-6 space-y-4">

              {notIdeal.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-xs sm:text-sm text-gray-600"
                >
                  <X className="w-4 h-4 text-[#9B7A00] shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}

            </ul>

            <p className="text-xs text-gray-500 leading-5 mt-6">
              Dr. Nerkar will assess your facial fat distribution during the
              consultation before recommending the procedure.
            </p>

          </div>

        </div>
      </section>

      {/* RECOVERY */}
      <section className="bg-[#182124] text-white py-14 sm:py-18">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-10">

            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#D4AF37]">
              Recovery Timeline
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold mt-2">
              Recovery & Healing
            </h2>

            <p className="text-xs sm:text-sm text-gray-400 mt-2 max-w-2xl mx-auto">
              Recovery varies between patients. Follow your surgeon's specific
              instructions throughout the healing period.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {recovery.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-6"
                >

                  <span className="inline-flex rounded-md bg-[#456D30] px-3 py-1 text-[10px] font-bold text-white">
                    {item.label}
                  </span>

                  <div className="w-11 h-11 rounded-xl bg-white/10 text-[#D4AF37] flex items-center justify-center mt-5">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-serif font-bold text-lg mt-4">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-400 leading-5 mt-2">
                    {item.text}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* COST */}
      {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div className="grid lg:grid-cols-12 gap-8">

          <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-9">

            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#456D30]">
              Treatment Cost
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900 mt-2">
              Cost of Buccal Fat Removal in Nashik
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-5">
              Buccal fat pad reduction in India is generally priced by facial
              assessment rather than a flat rate, because the amount of fat
              removed and whether it is combined with another procedure can
              change the overall cost.
            </p>

            <div className="mt-7 rounded-2xl bg-[#456D30]/10 border border-[#456D30]/20 p-6">

              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#456D30]">
                Indicative Range
              </span>

              <div className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
                ₹25,000 – ₹60,000
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Approximate range when performed alone in Maharashtra.
              </p>

            </div>

            <p className="text-sm text-gray-600 leading-6 mt-6">
              Aakar Aesthetics provides a personalised quote after an
              in-person facial evaluation with Dr. Nerkar. Confirm the
              clinic's current figures before publishing or relying on a
              specific price.
            </p>

          </div>

          <div className="lg:col-span-4 bg-[#456D30] rounded-2xl p-6 sm:p-8 text-white">

            <CircleHelp className="w-8 h-8 text-[#D4AF37]" />

            <h3 className="font-serif text-xl font-bold mt-5">
              Why Is Pricing Personalized?
            </h3>

            <p className="text-xs sm:text-sm text-white/80 leading-6 mt-3">
              The final cost can depend on the amount of buccal fat that needs
              to be removed, your facial anatomy, the anaesthesia used and
              whether another facial procedure is performed at the same time.
            </p>

            <button
              onClick={onOpenAppointment}
              className="w-full mt-7 rounded-xl bg-white text-[#456D30] py-3 text-xs font-bold hover:bg-gray-100"
            >
              Request Current Pricing
            </button>

          </div>

        </div>
      </section> */}

      {/* FAQ */}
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

      {/* FINAL CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">

        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#456D30] to-[#365A28] text-white p-7 sm:p-10">

          <div
            className="absolute right-0 top-0 w-56 h-full opacity-10"
            style={{
              backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
              backgroundSize: '12px 12px'
            }}
          />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">

            <div className="text-center lg:text-left">

              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#D4AF37]">
                Aakar Aesthetics • Nashik
              </span>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-2">
                Explore Whether Buccal Fat Reduction Is Right for You
              </h2>

              <p className="text-xs sm:text-sm text-white/75 mt-2 max-w-2xl">
                Book an in-person facial assessment with Dr. Kiran Nerkar to
                discuss your facial structure, expectations and treatment
                options.
              </p>

            </div>

            <div className="flex flex-wrap justify-center gap-3 shrink-0">

              <button
                onClick={onOpenAppointment}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#C29F27] px-6 py-3 text-xs font-bold text-white"
              >
                <Calendar className="w-4 h-4" />
                Book Consultation
              </button>

              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="inline-flex items-center gap-2 rounded-full bg-white text-gray-800 px-6 py-3 text-xs font-bold"
              >
                <Phone className="w-4 h-4 text-[#456D30]" />
                Call Clinic
              </a>

            </div>

          </div>

        </div>
      </section>
      <TreatmentExtras id="buccal" />
    </main>
    
    </> 
  );
};
