import React from 'react';
import { PageView } from '../types';
import { CLINIC_INFO, treatmentsData } from '../data/siteData';
import { Phone, Mail, MapPin, Award, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setActivePage: (page: PageView) => void;
  onOpenAppointment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage, onOpenAppointment }) => {
  return (
    <footer className="bg-[#161d1f] text-white pt-16 pb-8 border-t-4 border-[#456D30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 text-xs text-gray-300">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#456D30] text-[#D4AF37] flex items-center justify-center font-serif text-xl font-bold border border-[#D4AF37]/30">
                A
              </div>
              <div>
                <span className="block font-serif text-xl font-bold tracking-tight text-white">
                  AAKAR AESTHETICS
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-[#7CA44C] font-medium -mt-0.5">
                  Plastic & Cosmetic Surgery Center
                </span>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed">
              Premier aesthetic and reconstructive plastic surgery center in Nashik, Maharashtra. Directed by Dr. Kiran Nerkar (M.Ch. Plastic Surgery) specializing in body contouring, breast surgery, and facial rejuvenation.
            </p>

            <div className="pt-2 flex items-center gap-2 text-white/90 font-medium">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>Board Certified Plastic Surgeon • 16+ Years Experience</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2">
              {[
                { id: 'home', label: 'Home' },
                { id: 'treatments', label: 'All Surgeries' },
                { id: 'doctor', label: 'Dr. Kiran Nerkar' },
                { id: 'cases', label: 'Before & After' },
                { id: 'gallery', label: 'Patient Reviews' },
                { id: 'contact', label: 'Contact Clinic' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      setActivePage(link.id as PageView);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Procedures List */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Featured Procedures
            </h4>
            <ul className="space-y-2">
              {treatmentsData.slice(0, 6).map((t) => (
                <li key={t.id}>
                  <button
                    onClick={() => {
                      setActivePage('treatments');
                      window.scrollTo({ top: 600, behavior: 'smooth' });
                    }}
                    className="hover:text-[#D4AF37] transition-colors text-left"
                  >
                    {t.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Nashik Clinic
            </h4>
            <div className="space-y-2.5">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />
                <span className="text-gray-400">{CLINIC_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#456D30] shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="text-white hover:text-[#D4AF37]">
                  {CLINIC_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#456D30] shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="text-gray-400 hover:text-white">
                  {CLINIC_INFO.email}
                </a>
              </p>
              <div className="pt-2">
                <button
                  onClick={onOpenAppointment}
                  className="bg-[#456D30] hover:bg-[#36671c] text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 border-t border-white/10 text-[11px] text-gray-500 space-y-3">
          <p className="leading-relaxed">
            <strong className="text-gray-400">Medical Disclaimer:</strong> The information provided on this website is intended solely for educational purposes and should not be used as a substitute for professional medical advice, diagnosis, or treatment. Individual surgical outcomes may vary depending on patient anatomy and healing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-400 pt-2">
            <p>© {new Date().getFullYear()} Aakar Aesthetics Clinic. All Rights Reserved. Dr. Kiran Nerkar (M.Ch. Plastic Surgery).</p>
            <p className="flex items-center gap-1 text-[10px]">
              <span>Crafted with precision for</span>
              <Heart className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
              <span>Aesthetic Excellence in Nashik</span>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};
