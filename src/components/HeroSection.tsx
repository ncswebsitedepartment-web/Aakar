import React from 'react';
import { useNavigate } from 'react-router-dom';

import {
  HERO_IMAGE,
  doctorProfile,
  CLINIC_INFO
} from '../data/siteData';

import {
  Award,
  Sparkles,
  Calendar,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

interface HeroSectionProps {
  onOpenAppointment: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAppointment
}) => {
  const navigate = useNavigate();

  const handleViewAllSurgeries = () => {
    navigate('/buccal-fat-pad-reduction-2');

    // Scroll to top after navigation
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <section className="relative overflow-hidden pb-16 lg:py-5 bg-gradient-to-b from-[#F9F8F3] via-[#eef5f7]/40 to-[#F9F8F3]">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-6">

            {/* Credential Badge */}
            <div className="inline-flex items-center gap-2 bg-[#456D30]/10 border border-[#456D30]/20 text-[#456D30] text-xs font-semibold px-4 py-2 rounded-full shadow-sm">

              <Award className="w-4 h-4 text-[#D4AF37]" />

              <span>
                Aakar Aesthetics, Nashik
              </span>

            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#161d1f] tracking-tight leading-[1.15]">

              <span className="italic font-normal text-[#456D30]">
                Plastic & Reconstructive
              </span>{' '}
              Surgery in Nashik

            </h1>

            {/* Subtitle */}
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              Supporting text: Personalized surgical care by Dr. Kiran Nerkar,
              with a focus on safety, natural-looking results and individualized
              treatment planning.
            </p>

            {/* Key Value Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 pt-2">

              <div className="flex items-center gap-2 text-sm font-medium text-gray-800">
                <CheckCircle className="w-4 h-4 text-[#456D30] shrink-0" />
                <span>Plastic Surgery</span>
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-gray-800">
                <CheckCircle className="w-4 h-4 text-[#456D30] shrink-0" />
                <span>Aesthetic Surgery</span>
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-gray-800">
                <CheckCircle className="w-4 h-4 text-[#456D30] shrink-0" />
                <span>Reconstructive Surgery</span>
              </div>

            </div>

            {/* ACTION BUTTONS */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">

              {/* BOOK PERSONAL CONSULTATION */}
              <button
                type="button"
                onClick={onOpenAppointment}
                className="
                  bg-[#456D30]
                  text-white
                  hover:bg-[#36671c]
                  px-7
                  py-4
                  rounded-full
                  text-base
                  font-medium
                  transition-all
                  shadow-md
                  hover:shadow-lg
                  flex
                  items-center
                  justify-center
                  gap-2
                  group
                "
              >

                <Calendar className="w-5 h-5 text-[#D4AF37]" />

                <span>
                  Book Personal Consultation
                </span>

                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />

              </button>


              {/* VIEW ALL SURGERIES */}
              <button
                type="button"
                onClick={handleViewAllSurgeries}
                className="
                  bg-white
                  hover:bg-gray-50
                  text-[#161d1f]
                  border
                  border-gray-300
                  px-6
                  py-4
                  rounded-full
                  text-base
                  font-medium
                  transition-all
                  shadow-sm
                  flex
                  items-center
                  justify-center
                  gap-2
                  cursor-pointer
                "
              >

                <span>
                  View All Surgeries
                </span>

                <ArrowRight className="w-4 h-4" />

              </button>

            </div>

          </div>


          {/* RIGHT COLUMN */}
          <div className="lg:col-span-5 relative">

            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* MAIN IMAGE */}
              <div className="
                relative
                rounded-3xl
                overflow-hidden
                shadow-2xl
                border-4
                border-white
                aspect-[4/4]
                group
              ">

                <img
                  src={HERO_IMAGE}
                  alt="Aakar Aesthetics Cosmetic Surgery Suite"
                  className="
                    w-full
                    h-full
                    object-cover
                    object-center
                    transform
                    group-hover:scale-105
                    transition-transform
                    duration-700
                  "
                   fetchPriority="high"
                    loading="eager"
                    decoding="async"
                />

                <div className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/80
                  via-black/20
                  to-transparent
                " />

                {/* IMAGE TEXT */}
                <div className="
                  absolute
                  bottom-6
                  left-6
                  right-6
                  text-white
                  space-y-1
                ">

                  <span className="
                    text-[10px]
                    uppercase
                    tracking-widest
                    text-[#D4AF37]
                    font-semibold
                  ">
                    STATE-OF-THE-ART CLINIC
                  </span>

                  <h3 className="font-serif text-xl font-bold">
                    Aakar Aesthetics Nashik
                  </h3>

                  <p className="text-xs text-white/80">
                    Designed for maximum patient comfort, safety & privacy
                  </p>

                </div>

              </div>


              {/* DOCTOR CARD */}
              <div className="
                absolute
                -bottom-8
                -left-4
                sm:-left-8
                bg-white/95
                backdrop-blur-md
                p-2
                rounded-2xl
                shadow-xl
                border
                border-gray-200
                max-w-xs
                flex
                items-center
                gap-4
              ">

                <div>

                  <h4 className="
                    font-serif
                    text-base
                    font-bold
                    text-[#161d1f]
                    leading-tight
                  ">
                    {doctorProfile.name}
                  </h4>

                  <p className="
                    text-xs
                    text-[#456D30]
                    font-medium
                  ">
                    MBBS,DNB (Plastic Surgery)
                  </p>

                  <p className="
                    text-[11px]
                    text-gray-500
                    mt-0.5
                  ">
                    15+ Yrs Experience • 1500+ Surgeries
                  </p>

                </div>

              </div>


              {/* FLOATING BADGE */}
              <div className="
                absolute
                -top-4
                -right-4
                bg-[#456D30]
                text-white
                p-3
                rounded-2xl
                shadow-lg
                border-2
                border-white
                text-center
              ">

                <Sparkles className="
                  w-5
                  h-5
                  text-[#D4AF37]
                  mx-auto
                  mb-1
                " />

                <span className="
                  text-[10px]
                  text-white/80
                  block
                  uppercase
                  tracking-wider
                ">
                  Natural Results
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* BOTTOM METRICS */}
        {/* <div className="
          mt-16
          grid
          grid-cols-2
          md:grid-cols-4
          gap-4
          bg-white
          p-6
          rounded-2xl
          shadow-sm
          border
          border-gray-200/80
        "> */}

          {/* <div className="
            text-center
            p-3
            border-r
            last:border-r-0
            border-gray-100
          ">
            <span className="
              block
              font-serif
              text-3xl
              font-bold
              text-[#456D30]
            ">
              15+
            </span>

            <span className="
              text-xs
              text-gray-600
              font-medium
            ">
              Years Surgical Mastery
            </span>
          </div>


          <div className="
            text-center
            p-3
            border-r
            last:border-r-0
            border-gray-100
          ">
            <span className="
              block
              font-serif
              text-3xl
              font-bold
              text-[#456D30]
            ">
              1,500+
            </span>

            <span className="
              text-xs
              text-gray-600
              font-medium
            ">
              Successful Operations
            </span>
          </div> */}


          {/* <div className="
            text-center
            p-3
            border-r
            last:border-r-0
            border-gray-100
          ">
            <span className="
              block
              font-serif
              text-3xl
              font-bold
              text-[#456D30]
            ">
              25+
            </span>

            <span className="
              text-xs
              text-gray-600
              font-medium
            ">
              Treatments Offered
            </span>
          </div> */}

{/* 
          <div className="text-center p-3">

            <span className="
              block
              font-serif
              text-3xl
              font-bold
              text-[#456D30]
            ">
              4.9★
            </span>

            <span className="
              text-xs
              text-gray-600
              font-medium
            ">
              Patient Satisfaction Score
            </span>

          </div> */}

        {/* </div> */}

      </div>

    </section>
  );
};

export default HeroSection;