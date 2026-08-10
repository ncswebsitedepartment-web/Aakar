import React from 'react';
import { testimonials, CLINIC_INFO } from '../data/siteData';
import { Star, ShieldCheck, HeartHandshake, Sparkles, UserCheck, CheckCircle2, MessageSquare, Quote } from 'lucide-react';

interface PatientExperienceSectionProps {
  onOpenAppointment: () => void;
}

export const PatientExperienceSection: React.FC<PatientExperienceSectionProps> = ({
  onOpenAppointment
}) => {
  const journeySteps = [
    {
      num: '01',
      title: '1-on-1 Confidential Consultation',
      desc: 'In-depth anatomical examination with Dr. Kiran Nerkar, listening to your exact aesthetic goals with complete privacy.'
    },
    {
      num: '02',
      title: 'Precision Surgical Blueprint',
      desc: 'Tailored surgical plan utilizing 3D previewing, choosing optimal implants or incision placements for minimal scarring.'
    },
    {
      num: '03',
      title: 'Aseptic Day-Care Surgery',
      desc: 'Performed in state-of-the-art laminar-flow operating theaters with experienced certified anesthesiologists.'
    },
    {
      num: '04',
      title: 'Attentive Post-Op Care',
      desc: 'Dedicated recovery monitoring, specialized compression fitting, scar management protocols, and direct doctor access.'
    }
  ];

  return (
    <section id="gallery-section" className="py-16 sm:py-24 bg-[#eef5f7]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#7CA44C] font-semibold bg-[#456D30]/10 px-3 py-1 rounded-full">
            PATIENT JOURNEY & REVIEWS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#161d1f]">
            The Aakar Patient Experience
          </h2>
          <p className="text-gray-600 text-base">
            From your very first inquiry through your full recovery, experience compassionate, world-class plastic surgery care in Nashik.
          </p>
        </div>

        {/* 4-Step Journey Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {journeySteps.map((step) => (
            <div key={step.num} className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-xs relative space-y-3">
              <span className="font-serif text-4xl font-bold text-[#456D30]/20 block">
                {step.num}
              </span>
              <h3 className="font-serif text-lg font-bold text-[#161d1f]">{step.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 text-[#D4AF37] bg-amber-50 px-4 py-1.5 rounded-full border border-amber-200 text-xs font-semibold mb-2">
            <Star className="w-4 h-4 fill-[#D4AF37]" />
            <span>4.9 / 5.0 Star Rated Clinic on Google & Practo ({CLINIC_INFO.reviewsCount} Reviews)</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#161d1f]">
            Real Stories From Our Patients
          </h3>
        </div>

        {/* Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-4 relative"
            >
              <Quote className="w-8 h-8 text-[#456D30]/15 absolute top-6 right-6" />

              <div className="space-y-3">
                {/* Stars */}
                <div className="flex text-[#D4AF37]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                  ))}
                </div>

                <p className="text-xs text-gray-700 leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-gray-900 block">{t.patientName}</span>
                  <span className="text-[11px] text-[#456D30] font-medium">{t.procedure}</span>
                </div>
                <span className="text-[10px] text-gray-400">{t.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Banner CTA */}
        <div className="mt-16 bg-[#456D30] text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
              YOUR AESTHETIC GOALS MATTER
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              Ready to Discuss Your Custom Transformation?
            </h3>
            <p className="text-xs sm:text-sm text-white/80 max-w-xl">
              Book a private, zero-pressure consultation with Dr. Kiran Nerkar at Aakar Aesthetics Clinic in Nashik.
            </p>
          </div>

          <button
            onClick={onOpenAppointment}
            className="bg-white text-[#456D30] hover:bg-[#F9F8F3] px-8 py-4 rounded-full font-semibold text-sm transition-all shadow-md shrink-0 transform active:scale-95"
          >
            Book Consultation Today
          </button>
        </div>

      </div>
    </section>
  );
};
