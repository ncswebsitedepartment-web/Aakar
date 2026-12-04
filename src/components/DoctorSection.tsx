
import React from "react";

import { doctorProfile, CLINIC_INFO } from "../data/siteData";

import {
  Award,
  CheckCircle2,
  GraduationCap,
  Calendar,
  ArrowRight,
} from "lucide-react";

interface DoctorSectionProps {
  onOpenAppointment: () => void;
}

export const DoctorSection: React.FC<DoctorSectionProps> = ({
  onOpenAppointment,
}) => {
  return (
    <section
      id="doctor-section"
      className="py-16 sm:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">

          <span className="text-xs uppercase tracking-widest text-[#7CA44C] font-semibold bg-[#456D30]/10 px-3 py-1 rounded-full">
            LEAD SURGEON & FOUNDER
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#161d1f]">
            Meet Dr. Kiran Nerkar
          </h2>

          <p className="text-gray-600 text-base">
            Plastic, Aesthetic & Reconstructive Surgical Care in Nashik
          </p>

        </div>

        {/* DOCTOR GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* DOCTOR PORTRAIT */}
          <div className="lg:col-span-5 relative">

            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-[#F9F8F3] group">

              <img
                src={doctorProfile.image}
                alt={doctorProfile.name}
                className="w-full h-auto object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              {/* DOCTOR IMAGE DETAILS */}
              <div className="absolute bottom-6 left-6 right-6 text-white">

                <span className="text-[#D4AF37] font-semibold text-xs uppercase tracking-wider block mb-1">
                  M.Ch. PLASTIC SURGERY
                </span>

                <h3 className="font-serif text-2xl font-bold">
                  {doctorProfile.name}
                </h3>

                <p className="text-xs text-white/90">
                  {doctorProfile.qualifications}
                </p>

              </div>

            </div>

          </div>

          {/* BIO & CREDENTIALS */}
          <div className="lg:col-span-7 space-y-6">

            {/* DOCTOR BIO */}
            <div className="space-y-4 text-gray-700 leading-relaxed text-base">

              {doctorProfile.bio.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}

            </div>

            {/* SPECIALTIES */}
            <div className="pt-2">

              <h4 className="font-serif text-lg font-bold text-[#161d1f] mb-3 flex items-center gap-2">

                <Award className="w-5 h-5 text-[#456D30]" />

                <span>Areas of Surgical Expertise</span>

              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">

                {doctorProfile.specialties.map((spec, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-sm text-gray-800 bg-[#F9F8F3] p-2.5 rounded-xl border border-gray-200/80"
                  >

                    <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />

                    <span className="font-medium">
                      {spec}
                    </span>

                  </div>
                ))}

              </div>

            </div>

            {/* PROFESSIONAL MEMBERSHIPS */}
            <div className="pt-2">

              <h4 className="font-serif text-lg font-bold text-[#161d1f] mb-3 flex items-center gap-2">

                <GraduationCap className="w-5 h-5 text-[#456D30]" />

                <span>Professional Memberships & Fellowships</span>

              </h4>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">

                {doctorProfile.memberships.map((membership, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-100 shadow-sm"
                  >

                    <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0" />

                    <span>{membership}</span>

                  </li>
                ))}

              </ul>

            </div>

            {/* CONSULTATION CTA */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">

              {/* BOOK CONSULTATION */}
              <button
                type="button"
                onClick={onOpenAppointment}
                aria-label="Schedule confidential consultation"
                className="
                  w-full
                  sm:w-auto
                  bg-[#456D30]
                  text-white
                  hover:bg-[#355822]
                  px-6
                  py-3.5
                  rounded-full
                  text-sm
                  font-semibold
                  transition-all
                  shadow-md
                  hover:shadow-lg
                  hover:-translate-y-0.5
                  flex
                  items-center
                  justify-center
                  gap-2
                  group
                  cursor-pointer
                "
              >

                <Calendar className="w-4 h-4 text-[#D4AF37]" />

                <span>
                  Schedule Confidential Consultation
                </span>

                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />

              </button>

              {/* CALL CLINIC */}
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="
                  w-full
                  sm:w-auto
                  bg-[#F9F8F3]
                  hover:bg-gray-100
                  text-gray-800
                  border
                  border-gray-300
                  px-5
                  py-3.5
                  rounded-full
                  text-sm
                  font-medium
                  text-center
                  transition-colors
                  flex
                  items-center
                  justify-center
                "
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

export default DoctorSection;
