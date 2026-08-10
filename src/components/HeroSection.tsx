import React from 'react';
import { HERO_IMAGE, doctorProfile, CLINIC_INFO } from '../data/siteData';
import { PageView } from '../types';
import { Award, ShieldCheck, Sparkles, Star, Calendar, ArrowRight, CheckCircle } from 'lucide-react';

interface HeroSectionProps {
  onOpenAppointment: () => void;
  setActivePage: (page: PageView) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAppointment,
  setActivePage
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-gradient-to-b from-[#F9F8F3] via-[#eef5f7]/40 to-[#F9F8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Text Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Credential Badge */}
            <div className="inline-flex items-center gap-2 bg-[#456D30]/10 border border-[#456D30]/20 text-[#456D30] text-xs font-semibold px-4 py-2 rounded-full shadow-sm">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>Dr. Kiran Nerkar — M.Ch., MS, DNB Plastic & Cosmetic Surgeon</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#161d1f] tracking-tight leading-[1.15]">
              Crafting <span className="italic font-normal text-[#456D30]">Natural Elegance</span> Through Surgical Precision
            </h1>

            {/* Subtitle */}
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              Nashik's foremost destination for bespoke plastic and aesthetic surgery. Specialized in high-definition body sculpting, breast enhancement, facial contouring, and reconstructive care tailored to your unique anatomical harmony.
            </p>

            {/* Key Value Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm font-medium text-gray-800">
                <CheckCircle className="w-4 h-4 text-[#456D30] shrink-0" />
                <span>US FDA-Approved Technologies</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-gray-800">
                <CheckCircle className="w-4 h-4 text-[#456D30] shrink-0" />
                <span>Day-Care Surgical Suite in Nashik</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-gray-800">
                <CheckCircle className="w-4 h-4 text-[#456D30] shrink-0" />
                <span>Discreet & Personalized Care</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-gray-800">
                <CheckCircle className="w-4 h-4 text-[#456D30] shrink-0" />
                <span>Natural, Un-Operated Aesthetics</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenAppointment}
                className="bg-[#456D30] text-white hover:bg-[#36671c] px-7 py-4 rounded-full text-base font-medium transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
              >
                <Calendar className="w-5 h-5 text-[#D4AF37]" />
                <span>Book Personal Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  setActivePage('treatments');
                  window.scrollTo({ top: 600, behavior: 'smooth' });
                }}
                className="bg-white hover:bg-gray-50 text-[#161d1f] border border-gray-300 px-6 py-4 rounded-full text-base font-medium transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <span>View All Surgeries</span>
              </button>
            </div>

            {/* Social Trust Bar */}
            <div className="pt-6 border-t border-gray-200/80 flex items-center gap-6">
              <div className="flex items-center gap-1.5">
                <div className="flex text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-900">{CLINIC_INFO.googleRating} / 5.0</span>
              </div>
              <span className="text-gray-300">|</span>
              <p className="text-xs text-gray-600">
                Over <strong className="text-gray-900">{CLINIC_INFO.reviewsCount}</strong> Verified Patient Reviews on Google & Practo
              </p>
            </div>
          </div>

          {/* Right Column - Visual Showcase & Doctor Overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Background Image Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] group">
                <img
                  src={HERO_IMAGE}
                  alt="Aakar Aesthetics Cosmetic Surgery Suite"
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Text overlay on hero image bottom */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                    STATE-OF-THE-ART CLINIC
                  </span>
                  <h3 className="font-serif text-xl font-bold">Aakar Aesthetics Nashik</h3>
                  <p className="text-xs text-white/80">
                    Designed for maximum patient comfort, safety & privacy
                  </p>
                </div>
              </div>

              {/* Doctor Card Overlay */}
              <div className="absolute -bottom-8 -left-4 sm:-left-8 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-gray-200 max-w-xs flex items-center gap-4">
                <img
                  src={doctorProfile.image}
                  alt={doctorProfile.name}
                  className="w-16 h-16 rounded-xl object-cover border-2 border-[#456D30]"
                />
                <div>
                  <h4 className="font-serif text-base font-bold text-[#161d1f] leading-tight">
                    {doctorProfile.name}
                  </h4>
                  <p className="text-xs text-[#456D30] font-medium">M.Ch. Plastic Surgeon</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">16+ Yrs Experience • 5200+ Surgeries</p>
                </div>
              </div>

              {/* Floating Badge top right */}
              <div className="absolute -top-4 -right-4 bg-[#456D30] text-white p-3 rounded-2xl shadow-lg border-2 border-white text-center">
                <Sparkles className="w-5 h-5 text-[#D4AF37] mx-auto mb-1" />
                <span className="text-xs font-bold block">100%</span>
                <span className="text-[10px] text-white/80 block uppercase tracking-wider">Natural Results</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80">
          <div className="text-center p-3 border-r last:border-r-0 border-gray-100">
            <span className="block font-serif text-3xl font-bold text-[#456D30]">16+</span>
            <span className="text-xs text-gray-600 font-medium">Years Surgical Mastery</span>
          </div>
          <div className="text-center p-3 border-r last:border-r-0 border-gray-100">
            <span className="block font-serif text-3xl font-bold text-[#456D30]">5,200+</span>
            <span className="text-xs text-gray-600 font-medium">Successful Operations</span>
          </div>
          <div className="text-center p-3 border-r last:border-r-0 border-gray-100">
            <span className="block font-serif text-3xl font-bold text-[#456D30]">100%</span>
            <span className="text-xs text-gray-600 font-medium">Board Certified Expertise</span>
          </div>
          <div className="text-center p-3">
            <span className="block font-serif text-3xl font-bold text-[#456D30]">4.9★</span>
            <span className="text-xs text-gray-600 font-medium">Patient Satisfaction Score</span>
          </div>
        </div>

      </div>
    </section>
  );
};
