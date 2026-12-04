import React, { useState } from 'react';
import { PageView } from '../types';
import SEO from "../components/SEO";
import { CLINIC_INFO, doctorProfile } from '../data/siteData';
import hospital from "../assets/hospital.jpeg";
import {
  Award,
  ShieldCheck,
  Heart,
  Sparkles,
  CheckCircle2,
  Target,
  Eye,
  Phone,
  Calendar,
  ArrowRight,
  Lock,
  ChevronRight,
  UserRound,
  Stethoscope,
  BadgeCheck,
  ClipboardCheck,
  Activity,
  Building2,
  Clock,
  Gem,
  HandHeart
} from 'lucide-react';

interface AboutSectionProps {
  setActivePage: (page: PageView) => void;
  onOpenAppointment: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  setActivePage,
  onOpenAppointment
}) => {
  const [activeTab, setActiveTab] = useState<
    'specialties' | 'facilities'
  >('specialties');

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  /* =========================================================
     DATA
  ========================================================= */

  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Safety First Protocol',
      description:
        'Patient safety remains central to every consultation, treatment plan and surgical procedure.'
    },
    {
      icon: Sparkles,
      title: 'Natural Aesthetics',
      description:
        'Our approach focuses on balanced, proportionate and natural-looking aesthetic outcomes.'
    },
    {
      icon: Lock,
      title: 'Complete Confidentiality',
      description:
        'Your consultation, treatment information and personal concerns are handled with privacy and respect.'
    },
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description:
        'Every treatment plan is personalized according to your concerns, anatomy, health and expectations.'
    }
  ];

  const specialties = [
    {
      icon: UserRound,
      category: 'Facial Aesthetic Procedures',
      items: [
        'Rhinoplasty',
        'Dimple Creation',
        'Buccal Fat Reduction',
        'Facial Contouring',
        'Brow Lift'
      ]
    },
    {
      icon: Activity,
      category: 'Body Contouring & Fat Reduction',
      items: [
        'Liposuction',
        'Tummy Tuck',
        'Arm Lift',
        'Thigh Lift',
        'Buttock Lift'
      ]
    },
    {
      icon: Heart,
      category: 'Breast Procedures',
      items: [
        'Breast Augmentation',
        'Breast Reduction',
        'Breast Lift',
        'Breast Implant Surgery',
        'Breast Reconstruction'
      ]
    },
    {
      icon: HandHeart,
      category: 'Reconstructive & Specialized Surgery',
      items: [
        'Reconstructive Surgery',
        'Hand Surgery',
        'Scar Revision',
        'Microvascular Surgery',
        'Microneural Surgery'
      ]
    }
  ];

  const facilities = [
    {
      icon: Building2,
      title: 'Modern Surgical Environment',
      description:
        'A professionally planned clinical environment designed around patient comfort, privacy and surgical care.',
      tag: 'Clinical Care'
    },
    {
      icon: ShieldCheck,
      title: 'Safety-Focused Protocols',
      description:
        'Appropriate medical, surgical and hygiene protocols are followed throughout the treatment journey.',
      tag: 'Safety'
    },
    {
      icon: UserRound,
      title: 'Private Patient Care',
      description:
        'A comfortable and respectful setting for consultations, procedures and follow-up care.',
      tag: 'Privacy'
    },
    {
      icon: Stethoscope,
      title: 'Specialized Surgical Expertise',
      description:
        'Plastic, aesthetic and reconstructive surgical care guided by specialized clinical training.',
      tag: 'Expertise'
    }
  ];

  const journey = [
    {
      number: '01',
      icon: UserRound,
      title: 'Consultation',
      text:
        'We understand your concerns, medical history, goals and expectations.'
    },
    {
      number: '02',
      icon: ClipboardCheck,
      title: 'Personalized Plan',
      text:
        'Suitable treatment options are discussed and a plan is tailored to your needs.'
    },
    {
      number: '03',
      icon: Activity,
      title: 'The Procedure',
      text:
        'When surgery is appropriate, the planned procedure is performed with precision and care.'
    },
    {
      number: '04',
      icon: HandHeart,
      title: 'Recovery & Follow-Up',
      text:
        'Post-operative guidance and follow-up support you throughout your recovery.'
    }
  ];

  const faqs = [
    {
      q: 'Who is Dr. Kiran Nerkar?',
      a:
        'Dr. Kiran Nerkar is a Plastic, Aesthetic and Reconstructive Surgeon in Nashik. His qualifications and specialized training include plastic and reconstructive surgery.'
    },
    {
      q: 'What procedures are available at Aakar Aesthetics?',
      a:
        'Aakar Aesthetics provides facial aesthetic procedures, body contouring, breast procedures, gynecomastia surgery, reconstructive surgery and other specialized plastic surgery treatments.'
    },
    {
      q: 'How do I choose the right plastic surgery procedure?',
      a:
        'The appropriate treatment depends on your concerns, anatomy, medical history, expectations and desired outcome. A personal consultation helps determine suitable options.'
    },
    {
      q: 'Is plastic surgery safe?',
      a:
        'Every surgical procedure has potential risks. Your surgeon can explain procedure-specific benefits, risks, recovery and alternatives during consultation.'
    },
    {
      q: 'How long does recovery take?',
      a:
        'Recovery varies according to the procedure and individual healing. Procedure-specific recovery guidance is provided during consultation and follow-up.'
    },
    {
      q: 'Can I get a personalized treatment plan?',
      a:
        'Yes. Treatment recommendations are based on your individual concerns, anatomy, health, expectations and clinical requirements.'
    }
  ];

  /* =========================================================
     BOOK CONSULTATION HANDLER

     This calls the function received from App.tsx.
     App.tsx controls the actual modal.
  ========================================================= */

  const handleBookAppointment = () => {
    onOpenAppointment();
  };

  return (
    <>  
     <SEO page="about" />
    <main className="min-h-screen bg-[#F9F8F3] text-gray-800 overflow-hidden">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative pt-7 pb-20 sm:pt-10 sm:pb-24 px-4 sm:px-6 lg:px-8">

        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'radial-gradient(#D4AF37 1px, transparent 1px)',
            backgroundSize: '18px 18px'
          }}
        />

        <div className="relative max-w-7xl mx-auto">

          {/* BREADCRUMB */}

          <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#456D30] mb-7">

            <button
              type="button"
              onClick={() => {
                setActivePage('home');
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth'
                });
              }}
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Home
            </button>

            <ChevronRight className="w-3 h-3 text-gray-400" />

            <span className="text-gray-500">
              About Aakar Aesthetics
            </span>

          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* HERO CONTENT */}

            <div className="lg:col-span-7">

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#456D30]/10 border border-[#456D30]/20 text-[#456D30] text-[10px] sm:text-xs font-bold tracking-wide shadow-sm mb-5">

                <Award className="w-4 h-4 text-[#D4AF37]" />

                <span>
                  Plastic & Aesthetic Surgery Center • Nashik
                </span>

              </div>

              <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[58px] leading-[1.02] font-bold tracking-tight text-gray-950 max-w-3xl">

                Crafting Confidence Through{' '}

                <span className="text-[#D4AF37] italic">
                  Surgical Precision
                </span>{' '}

                & Compassion

              </h1>

              <p className="mt-6 text-sm sm:text-base lg:text-[17px] leading-7 text-gray-600 max-w-2xl">

                At <strong>Aakar Aesthetics, Nashik</strong>, Dr. Kiran
                Nerkar provides personalized plastic, aesthetic and
                reconstructive surgical care with a focus on safety,
                precision and natural-looking outcomes.

              </p>

              <p className="mt-3 text-sm leading-6 text-gray-500 max-w-2xl">

                Every treatment is planned around your individual
                anatomy, concerns, expectations and overall wellbeing.

              </p>

              {/* =================================================
                  BOOK CONSULTATION
              ================================================== */}

              <div className="flex flex-wrap gap-3 mt-7">

                <button
                  type="button"
                  onClick={handleBookAppointment}
                  aria-label="Book a consultation"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    bg-[#456D30]
                    hover:bg-[#355822]
                    active:scale-[0.98]
                    text-white
                    px-6
                    py-3
                    text-xs
                    sm:text-sm
                    font-semibold
                    shadow-lg
                    transition-all
                    duration-200
                    cursor-pointer
                  "
                >

                  <Calendar className="w-4 h-4 text-[#D4AF37]" />

                  <span>
                    Book a Consultation
                  </span>

                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />

                </button>

              </div>

            </div>

            {/* HERO IMAGE */}

            <div className="lg:col-span-5">

              <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/50 shadow-2xl bg-[#172023]">

                <img
                  src={hospital}
                  alt="Aakar Aesthetics modern clinic"
                  className="w-full h-[310px] sm:h-[380px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#10191b] via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">

                  <span className="inline-flex rounded-md bg-[#456D30] text-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest">
                    Nashik
                  </span>

                  <h3 className="font-serif text-xl font-bold text-white mt-2">
                    Modern Aesthetic & Surgical Care
                  </h3>

                  <p className="text-xs text-gray-300 mt-1 max-w-md">
                    Designed around comfort, privacy and a patient-first
                    treatment experience.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* =================================================
              STATS
          ================================================== */}

          {/* <div className="mt-12 bg-white rounded-2xl border border-[#D4AF37]/20 shadow-lg p-5 sm:p-7">

            <div className="grid grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#456D30]/10">

              {[
                ['16+', 'Years Experience', Award],
                ['5,200+', 'Surgeries Performed', Activity],
                ['99.4%', 'Patient Satisfaction', ShieldCheck],
                ['20+', 'Treatment Options', Stethoscope]
              ].map(([value, label, Icon], i) => {

                const StatIcon = Icon as React.ElementType;

                return (
                  <div
                    key={i}
                    className="flex items-center justify-center gap-3 py-3 sm:py-1 px-3"
                  >

                    <StatIcon className="w-7 h-7 text-[#456D30]" />

                    <div>

                      <div className="font-serif text-2xl font-bold text-[#D4AF37]">
                        {value as string}
                      </div>

                      <div className="text-[10px] sm:text-xs font-medium text-gray-500">
                        {label as string}
                      </div>

                    </div>

                  </div>
                );
              })}

            </div>

          </div> */}

        </div>

      </section>

      {/* =====================================================
          CORE PHILOSOPHY
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 relative z-10">

        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-[#456D30]/10 shadow-xl">

          <div className="text-center max-w-3xl mx-auto">

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#456D30]">
              Natural Beauty Enhancement
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900 mt-2">
              Revealing Your Best Self — Naturally
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-4">
              At Aakar Aesthetics, we believe aesthetic surgery should
              enhance your natural features, restore confidence and
              maintain harmony. Our approach combines specialized
              surgical expertise, modern techniques and compassionate
              patient care.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-9">

            {pillars.map((pillar, index) => {

              const Icon = pillar.icon;

              return (
                <div
                  key={index}
                  className="
                    group
                    p-5
                    rounded-xl
                    bg-[#F9F8F3]
                    border
                    border-[#456D30]/10
                    hover:-translate-y-1
                    hover:shadow-md
                    transition-all
                  "
                >

                  <div className="
                    w-11
                    h-11
                    rounded-xl
                    bg-[#456D30]/10
                    text-[#456D30]
                    group-hover:bg-[#456D30]
                    group-hover:text-white
                    flex
                    items-center
                    justify-center
                    transition-colors
                  ">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-serif font-bold text-gray-900 mt-4">
                    {pillar.title}
                  </h3>

                  <p className="text-xs leading-5 text-gray-600 mt-2">
                    {pillar.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================================
          MISSION + VISION
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">

          {/* MISSION */}

          <div className="bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#456D30] shadow-md">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-xl bg-[#456D30]/10 text-[#456D30] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>

              <div>

                <span className="text-[9px] uppercase font-bold tracking-widest text-[#456D30]">
                  Our Purpose
                </span>

                <h2 className="font-serif text-2xl font-bold">
                  Our Mission
                </h2>

              </div>

            </div>

            <p className="text-sm text-gray-600 leading-6 mt-5">
              To provide ethical, personalized and patient-focused
              plastic, aesthetic and reconstructive surgical care. We
              aim to help patients make informed decisions through clear
              communication, careful planning and responsible treatment.
            </p>

            <ul className="mt-5 space-y-2 text-xs text-gray-600">

              {[
                'Personalized treatment planning',
                'Patient safety and surgical excellence',
                'Transparent communication',
                'Natural-looking aesthetic outcomes',
                'Comprehensive follow-up support'
              ].map((item, i) => (

                <li
                  key={i}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0" />
                  {item}
                </li>

              ))}

            </ul>

          </div>

          {/* VISION */}

          <div className="bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#D4AF37] shadow-md">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>

              <div>

                <span className="text-[9px] uppercase font-bold tracking-widest text-[#D4AF37]">
                  Looking Ahead
                </span>

                <h2 className="font-serif text-2xl font-bold">
                  Our Vision
                </h2>

              </div>

            </div>

            <p className="text-sm text-gray-600 leading-6 mt-5">
              To build a trusted destination for plastic, aesthetic and
              reconstructive surgery in Nashik, bringing together
              specialized expertise, modern surgical practices, patient
              education and compassionate care.
            </p>

            <ul className="mt-5 space-y-2 text-xs text-gray-600">

              {[
                'Continuous learning and improved techniques',
                'Responsible and ethical medical practice',
                'Individualized patient care',
                'High standards of safety and hygiene',
                'Long-term patient trust'
              ].map((item, i) => (

                <li
                  key={i}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  {item}
                </li>

              ))}

            </ul>

          </div>

        </div>

      </section>

      {/* =====================================================
          DOCTOR
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#172023] to-[#263235] shadow-2xl">

          <div className="grid lg:grid-cols-12 items-center">

            <div className="lg:col-span-4 flex justify-center p-7 sm:p-10">

              <div className="relative">

                <div className="w-48 sm:w-60 h-60 sm:h-72 rounded-2xl overflow-hidden border-2 border-[#D4AF37] bg-gray-800 shadow-xl">

                  <img
                    src={doctorProfile.image}
                    alt={doctorProfile.name}
                    className="w-full h-full object-cover"
                  />

                </div>

                <div className="absolute -bottom-4 -right-4 rounded-xl bg-[#456D30] border border-[#D4AF37] px-4 py-2 text-center shadow-xl">

                  <div className="font-serif text-lg font-bold text-[#D4AF37]">
                    16+ Years
                  </div>

                  <div className="text-[9px] uppercase text-white">
                    Surgeon Experience
                  </div>

                </div>

              </div>

            </div>

            <div className="lg:col-span-8 p-7 sm:p-10 lg:pr-14">

              <span className="inline-flex px-3 py-1 rounded-full bg-[#456D30]/50 border border-[#D4AF37]/40 text-[#D4AF37] text-[9px] font-bold uppercase tracking-wider">
                Meet Your Surgeon
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-3">
                {doctorProfile.name}
              </h2>

              <p className="text-[#D4AF37] text-sm font-semibold mt-1">
                {doctorProfile.qualifications}
              </p>

              <p className="text-gray-300 text-sm leading-6 mt-4 max-w-3xl">
                Dr. Kiran Nerkar is a Plastic, Aesthetic and
                Reconstructive Surgeon in Nashik with specialized
                training in plastic and reconstructive surgery. His
                clinical interests include facial aesthetics, body
                contouring, breast procedures, hand surgery,
                microvascular surgery and microneural surgery.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mt-5 text-xs text-gray-300">

                <div className="flex gap-2 items-center">
                  <BadgeCheck className="w-4 h-4 text-[#D4AF37]" />
                  Specialized Plastic Surgery Training
                </div>

                <div className="flex gap-2 items-center">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  Aesthetic & Reconstructive Expertise
                </div>

                <div className="flex gap-2 items-center">
                  <Stethoscope className="w-4 h-4 text-[#D4AF37]" />
                  Patient-Focused Treatment Planning
                </div>

                <div className="flex gap-2 items-center">
                  <Heart className="w-4 h-4 text-[#D4AF37]" />
                  Natural-Looking Outcomes
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          CAPABILITIES
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div className="text-center mb-7">

          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#456D30]">
            Surgical Capabilities & Infrastructure
          </span>

          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900 mt-2">
            Comprehensive Surgical Expertise
          </h2>

          <p className="text-xs text-gray-500 mt-2">
            Specialized care across aesthetic, plastic and reconstructive
            surgery.
          </p>

        </div>

        {/* TABS */}

        <div className="flex justify-center border-b border-gray-200 mb-7 overflow-x-auto">

          <button
            type="button"
            onClick={() => setActiveTab('specialties')}
            className={`
              px-6
              py-3
              text-xs
              font-bold
              whitespace-nowrap
              border-b-2
              transition-colors
              ${activeTab === 'specialties'
                ? 'border-[#456D30] text-[#456D30]'
                : 'border-transparent text-gray-400'
              }
            `}
          >
            Surgical Specialties
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('facilities')}
            className={`
              px-6
              py-3
              text-xs
              font-bold
              whitespace-nowrap
              border-b-2
              transition-colors
              ${activeTab === 'facilities'
                ? 'border-[#456D30] text-[#456D30]'
                : 'border-transparent text-gray-400'
              }
            `}
          >
            Facility & Surgical Care
          </button>

        </div>

        {/* SPECIALTIES */}

        {activeTab === 'specialties' && (

          <div className="grid md:grid-cols-2 gap-5">

            {specialties.map((spec, index) => {

              const Icon = spec.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
                >

                  <div className="flex items-center gap-3 mb-4">

                    <div className="w-11 h-11 rounded-xl bg-[#456D30]/10 text-[#456D30] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#456D30]">
                      {spec.category}
                    </h3>

                  </div>

                  <div className="grid sm:grid-cols-2 gap-y-2">

                    {spec.items.map((item, i) => (

                      <div
                        key={i}
                        className="flex gap-2 items-center text-xs text-gray-600"
                      >

                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />

                        {item}

                      </div>

                    ))}

                  </div>

                </div>
              );
            })}

          </div>

        )}

        {/* FACILITIES */}

        {activeTab === 'facilities' && (

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {facilities.map((facility, index) => {

              const Icon = facility.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm"
                >

                  <span className="inline-flex px-2.5 py-1 rounded-md bg-[#456D30]/10 text-[#456D30] text-[9px] font-bold uppercase">
                    {facility.tag}
                  </span>

                  <div className="w-11 h-11 rounded-xl bg-[#F9F8F3] text-[#456D30] flex items-center justify-center mt-4">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-serif font-bold text-gray-900 mt-4">
                    {facility.title}
                  </h3>

                  <p className="text-xs text-gray-500 leading-5 mt-2">
                    {facility.description}
                  </p>

                </div>
              );
            })}

          </div>

        )}

      </section>

      {/* =====================================================
          WHY CHOOSE US
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">

        <div className="text-center mb-8">

          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#456D30]">
            Why Choose Aakar Aesthetics?
          </span>

          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900 mt-2">
            Expertise. Safety. Personalized Care.
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

          {[
            [
              Award,
              'Qualified Expertise',
              'Specialized training and surgical expertise.'
            ],
            [
              ShieldCheck,
              'Safety-Focused Care',
              'Careful planning and appropriate protocols.'
            ],
            [
              UserRound,
              'Personalized Treatment',
              'Plans tailored to your individual needs.'
            ],
            [
              Sparkles,
              'Modern Techniques',
              'Appropriate advances in aesthetic surgery.'
            ],
            [
              Gem,
              'Natural Results',
              'Balanced and proportionate outcomes.'
            ],
            [
              HandHeart,
              'Complete Support',
              'Guidance from consultation through recovery.'
            ]
          ].map(([Icon, title, text], index) => {

            const WhyIcon = Icon as React.ElementType;

            return (
              <div
                key={index}
                className="text-center p-4"
              >

                <div className="w-12 h-12 mx-auto rounded-full bg-white border border-[#456D30]/10 shadow-sm flex items-center justify-center text-[#456D30]">
                  <WhyIcon className="w-5 h-5" />
                </div>

                <h3 className="font-serif font-bold text-sm mt-4 text-gray-900">
                  {title as string}
                </h3>

                <p className="text-[10px] leading-4 text-gray-500 mt-2">
                  {text as string}
                </p>

              </div>
            );
          })}

        </div>

      </section>

      {/* =====================================================
          JOURNEY
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">

        <div className="text-center mb-8">

          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#456D30]">
            Our Treatment Approach
          </span>

          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900 mt-2">
            A Personalized Journey From Consultation to Recovery
          </h2>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {journey.map((item, index) => {

            const Icon = item.icon;

            return (
              <div
                key={index}
                className="relative bg-white rounded-2xl border border-[#D4AF37]/20 p-5 shadow-sm"
              >

                <div className="flex items-center justify-between">

                  <span className="font-serif text-2xl font-bold text-[#D4AF37]">
                    {item.number}
                  </span>

                  <div className="w-10 h-10 rounded-full bg-[#456D30]/10 text-[#456D30] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>

                </div>

                <h3 className="font-serif font-bold text-gray-900 mt-4">
                  {item.title}
                </h3>

                <p className="text-xs leading-5 text-gray-500 mt-2">
                  {item.text}
                </p>

              </div>
            );
          })}

        </div>

      </section>

      {/* =====================================================
          CREDENTIALS + FAQ
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">

        <div className="grid lg:grid-cols-2 gap-6">

          {/* CREDENTIALS */}

          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">

            <span className="text-[10px] font-bold uppercase tracking-widest text-[#456D30]">
              Professional Credentials
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              Training, Memberships & Recognition
            </h2>

            <div className="grid sm:grid-cols-2 gap-7 mt-7">

              <div>

                <h3 className="text-xs font-bold text-[#456D30] uppercase tracking-wider">
                  Qualifications
                </h3>

                <div className="space-y-3 mt-4 text-xs text-gray-600">

                  <div>
                    <strong className="block text-gray-900">
                      MBBS
                    </strong>
                    B. J. Medical College & Government Hospital, Pune
                  </div>

                  <div>
                    <strong className="block text-gray-900">
                      DNB – Plastic Surgery
                    </strong>
                    Specialized Plastic & Reconstructive Surgery Training
                  </div>

                  <div>
                    <strong className="block text-gray-900">
                      MNAMS
                    </strong>
                    National Academy of Medical Sciences
                  </div>

                </div>

              </div>

              <div>

                <h3 className="text-xs font-bold text-[#456D30] uppercase tracking-wider">
                  Professional Memberships
                </h3>

                <ul className="space-y-3 mt-4 text-xs text-gray-600">

                  {[
                    'All India Association of Plastic Surgeons',
                    'Indian Society for Surgery of the Hand',
                    'Maharashtra Association of Plastic Surgeons',
                    'Indian Medical Association'
                  ].map((item, index) => (

                    <li
                      key={index}
                      className="flex gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      {item}
                    </li>

                  ))}

                </ul>

              </div>

            </div>

          </div>

          {/* FAQ */}

          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">

            <span className="text-[10px] font-bold uppercase tracking-widest text-[#456D30]">
              Frequently Asked Questions
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              Answers to Common Questions
            </h2>

            <div className="mt-6 space-y-2">

              {faqs.map((faq, index) => (

                <div
                  key={index}
                  className="rounded-xl bg-[#F9F8F3] border border-gray-100 overflow-hidden"
                >

                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(
                        openFaq === index ? null : index
                      )
                    }
                    className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left cursor-pointer"
                  >

                    <span className="text-xs sm:text-sm font-semibold text-gray-800">
                      {faq.q}
                    </span>

                    <span className="w-6 h-6 shrink-0 rounded-full bg-white flex items-center justify-center text-[#456D30]">
                      {openFaq === index ? '−' : '+'}
                    </span>

                  </button>

                  {openFaq === index && (

                    <div className="px-4 pb-4 text-xs leading-5 text-gray-500">
                      {faq.a}
                    </div>

                  )}

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          FINAL CTA
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">

        <div className="relative overflow-hidden rounded-2xl bg-[#456D30] px-6 py-7 sm:px-10 sm:py-8 shadow-xl">

          <div className="absolute right-0 top-0 w-48 h-full opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">

            <div className="text-white text-center lg:text-left">

              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">
                Your Next Step
              </span>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                Your Confidence Starts With the Right Consultation
              </h2>

              <p className="text-xs sm:text-sm text-white/75 mt-2 max-w-2xl">
                Discuss your concerns, understand suitable options and
                receive a personalized treatment plan with Dr. Kiran Nerkar.
              </p>

            </div>

            <div className="flex flex-wrap justify-center gap-3 shrink-0">

              {/* =================================================
                  BOOK YOUR CONSULTATION
              ================================================== */}

              <button
                type="button"
                onClick={handleBookAppointment}
                aria-label="Book your consultation"
                className="
                  inline-flex
                  items-center
                  gap-2
                  bg-[#D4AF37]
                  hover:bg-[#c59f27]
                  active:scale-[0.98]
                  text-white
                  px-6
                  py-3
                  rounded-full
                  text-xs
                  font-bold
                  transition-all
                  duration-200
                  cursor-pointer
                  shadow-md
                "
              >

                <Calendar className="w-4 h-4" />

                <span>
                  Book Your Consultation
                </span>

                <ArrowRight className="w-4 h-4" />

              </button>

              {/* CALL CLINIC */}

              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="
                  inline-flex
                  items-center
                  gap-2
                  bg-white
                  text-gray-800
                  px-6
                  py-3
                  rounded-full
                  text-xs
                  font-bold
                  hover:bg-gray-100
                  transition-all
                "
              >

                <Phone className="w-4 h-4 text-[#456D30]" />

                Call Clinic

              </a>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          LOCATION
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">

        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-7 shadow-sm flex flex-col md:flex-row items-center justify-between gap-5">

          <div className="text-center md:text-left">

            <span className="text-[10px] font-bold uppercase tracking-widest text-[#456D30]">
              Visit Aakar Aesthetics
            </span>

            <h3 className="font-serif text-xl font-bold text-gray-900 mt-1">
              Plastic & Aesthetic Surgery in Nashik
            </h3>

            <p className="text-xs text-gray-500 mt-2 max-w-2xl">
              {CLINIC_INFO.address}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-3 text-[10px] text-gray-500">

              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#456D30]" />
                Mon – Sat • By Appointment
              </span>

              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#456D30]" />
                {CLINIC_INFO.phone}
              </span>

            </div>

          </div>

          {/* =================================================
              BOOK APPOINTMENT
          ================================================== */}

          <button
            type="button"
            onClick={handleBookAppointment}
            aria-label="Book appointment"
            className="
              shrink-0
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[#456D30]
              text-white
              px-6
              py-3
              text-xs
              font-semibold
              hover:bg-[#355822]
              active:scale-[0.98]
              transition-all
              duration-200
              cursor-pointer
              shadow-md
            "
          >

            <Calendar className="w-4 h-4 text-[#D4AF37]" />

            <span>
              Book Appointment
            </span>

            <ArrowRight className="w-4 h-4" />

          </button>

        </div>

      </section>

    </main>
    </>
  );
};

export default AboutSection;