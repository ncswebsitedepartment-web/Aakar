import React, { useState } from 'react';
import { PageView } from '../types';
import { CLINIC_INFO } from '../data/siteData';
import { Phone, Calendar, Menu, X, Award, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  activePage: PageView;
  setActivePage: (page: PageView) => void;
  onOpenAppointment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  onOpenAppointment
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageView; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'treatments', label: 'Surgeries & Treatments' },
    { id: 'doctor', label: 'About Dr. Nerkar' },
    { id: 'cases', label: 'Before & After' },
    { id: 'gallery', label: 'Patient Reviews' },
    { id: 'contact', label: 'Contact & Location' }
  ];

  const handleNavClick = (page: PageView) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F8F3]/90 backdrop-blur-md border-b border-[#456D30]/10 transition-all duration-300">
      {/* Top Banner with Qualifications & Emergency Helpline */}
      <div className="bg-[#456D30] text-white text-xs py-1.5 px-4 sm:px-8 flex justify-between items-center font-medium">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[#D4AF37]">
            <Award className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Board Certified Plastic Surgeon</span>
            <span className="sm:hidden">M.Ch. Plastic Surgery</span>
          </span>
          <span className="hidden md:inline text-white/40">|</span>
          <span className="hidden md:inline text-white/90">
            {CLINIC_INFO.doctorName} ({CLINIC_INFO.degrees})
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
          >
            <Phone className="w-3 h-3 text-[#D4AF37]" />
            <span>{CLINIC_INFO.phone}</span>
          </a>
          <span className="hidden lg:inline text-white/40">|</span>
          <span className="hidden lg:inline text-white/80">Nashik, MH</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <div className="w-10 h-10 rounded-full bg-[#456D30] text-[#D4AF37] flex items-center justify-center font-serif text-xl font-bold border border-[#D4AF37]/30 shadow-sm group-hover:bg-[#36671c] transition-colors">
            A
          </div>
          <div>
            <span className="block font-serif text-2xl font-bold tracking-tight text-[#456D30] group-hover:text-[#36671c] transition-colors">
              AAKAR
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-[#7CA44C] font-medium -mt-1">
              Aesthetics & Plastic Surgery
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm font-medium transition-all duration-200 relative py-1 ${
                activePage === item.id
                  ? 'text-[#456D30] font-semibold'
                  : 'text-gray-700 hover:text-[#456D30]'
              }`}
            >
              {item.label}
              {activePage === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#456D30] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenAppointment}
            className="inline-flex items-center gap-2 bg-[#456D30] text-white hover:bg-[#36671c] px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm hover:shadow-md transform active:scale-95"
          >
            <Calendar className="w-4 h-4 text-[#D4AF37]" />
            <span>Book Consultation</span>
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onOpenAppointment}
            className="sm:hidden bg-[#456D30] text-white p-2 rounded-full text-xs"
            aria-label="Book"
          >
            <Calendar className="w-4 h-4 text-[#D4AF37]" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gray-700 hover:bg-[#456D30]/10 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F9F8F3] border-b border-[#456D30]/20 px-4 pt-2 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                activePage === item.id
                  ? 'bg-[#456D30] text-white'
                  : 'text-gray-800 hover:bg-[#456D30]/10'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAppointment();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#456D30] text-white py-3 rounded-xl font-medium shadow-md"
            >
              <Calendar className="w-5 h-5 text-[#D4AF37]" />
              <span>Book Appointment with Dr. Nerkar</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

