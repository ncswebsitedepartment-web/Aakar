import React from 'react';
import { doctorProfile, CLINIC_INFO } from '../data/siteData';
import { Award, CheckCircle2, ShieldCheck, GraduationCap, Building2, UserCheck, Calendar } from 'lucide-react';

interface DoctorSectionProps {
  onOpenAppointment: () => void;
}

export const DoctorSection: React.FC<DoctorSectionProps> = ({ onOpenAppointment }) => {
  return (
    <section id="doctor-section" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#7CA44C] font-semibold bg-[#456D30]/10 px-3 py-1 rounded-full">
            LEAD SURGEON & FOUNDER
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#161d1f]">
            Meet Dr. Kiran Nerkar
          </h2>
          <p className="text-gray-600 text-base">
            Consultant Plastic, Reconstructive & Aesthetic Surgeon with 16+ Years of Clinical Excellence
          </p>
        </div>

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Doctor Portrait Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-[#F9F8F3] group">
              <img
                src={doctorProfile.image}
                alt={doctorProfile.name}
                className="w-full h-auto object-cover rounded-2xl transform group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[#D4AF37] font-semibold text-xs uppercase tracking-wider block mb-1">
                  M.Ch. PLASTIC SURGERY
                </span>
                <h3 className="font-serif text-2xl font-bold">{doctorProfile.name}</h3>
                <p className="text-xs text-white/90">{doctorProfile.qualifications}</p>
              </div>
            </div>

            {/* Sub image / Consultation shot */}
            <div className="mt-4 rounded-2xl overflow-hidden shadow-md border border-gray-200 hidden sm:block">
              <img
                src={doctorProfile.consultationImage}
                alt="Dr Kiran Nerkar Consultation"
                className="w-full h-44 object-cover"
              />
            </div>
          </div>

          {/* Bio & Credentials Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-gray-700 leading-relaxed text-base">
              {doctorProfile.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Specialties Grid */}
            <div className="pt-2">
              <h4 className="font-serif text-lg font-bold text-[#161d1f] mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#456D30]" />
                <span>Areas of Surgical Expertise</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {doctorProfile.specialties.map((spec, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-gray-800 bg-[#F9F8F3] p-2.5 rounded-xl border border-gray-200/80">
                    <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />
                    <span className="font-medium">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Memberships */}
            <div className="pt-2">
              <h4 className="font-serif text-lg font-bold text-[#161d1f] mb-3 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#456D30]" />
                <span>Professional Memberships & Fellowships</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                {doctorProfile.memberships.map((m, idx) => (
                  <li key={idx} className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-100 shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hospital Affiliations */}
            <div className="pt-2">
              <h4 className="font-serif text-lg font-bold text-[#161d1f] mb-2 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#456D30]" />
                <span>Primary Clinical Centers</span>
              </h4>
              <div className="text-xs text-gray-600 space-y-1">
                {doctorProfile.hospitalAffiliations.map((h, idx) => (
                  <p key={idx} className="font-medium text-gray-800">• {h}</p>
                ))}
              </div>
            </div>

            {/* Consultation CTA */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={onOpenAppointment}
                className="w-full sm:w-auto bg-[#456D30] text-white hover:bg-[#36671c] px-6 py-3.5 rounded-full text-sm font-medium transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <span>Schedule Confidential Consultation</span>
              </button>
              
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="w-full sm:w-auto bg-[#F9F8F3] hover:bg-gray-100 text-gray-800 border border-gray-300 px-5 py-3.5 rounded-full text-sm font-medium text-center transition-colors"
              >
                Call Clinic: {CLINIC_INFO.phone}
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
