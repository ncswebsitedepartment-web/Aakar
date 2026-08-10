import React, { useState } from 'react';
import { PageView } from './types';
import { CLINIC_INFO } from './data/siteData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DoctorSection } from './components/DoctorSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { PatientExperienceSection } from './components/PatientExperienceSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { MessageCircle, Phone, Calendar } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [selectedTreatmentForAppointment, setSelectedTreatmentForAppointment] = useState<string>('');

  const handleOpenAppointment = (treatmentTitle: string = '') => {
    setSelectedTreatmentForAppointment(treatmentTitle);
    setIsAppointmentOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F3] text-[#161d1f] font-sans">
      {/* Top Sticky Header Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenAppointment={() => handleOpenAppointment()}
      />

      {/* Dynamic View Page Body */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <>
            <HeroSection
              onOpenAppointment={() => handleOpenAppointment()}
              setActivePage={setActivePage}
            />
            <DoctorSection
              onOpenAppointment={() => handleOpenAppointment()}
            />
            <TreatmentsSection
              onOpenAppointmentWithTreatment={handleOpenAppointment}
            />
            <BeforeAfterGallery
              onOpenAppointmentWithTreatment={handleOpenAppointment}
            />
            <PatientExperienceSection
              onOpenAppointment={() => handleOpenAppointment()}
            />
            <FAQSection
              onOpenAppointment={() => handleOpenAppointment()}
            />
            <ContactSection />
          </>
        )}

        {activePage === 'treatments' && (
          <div className="pt-4">
            <TreatmentsSection
              onOpenAppointmentWithTreatment={handleOpenAppointment}
            />
            <FAQSection
              onOpenAppointment={() => handleOpenAppointment()}
            />
          </div>
        )}

        {activePage === 'doctor' && (
          <div className="pt-4">
            <DoctorSection
              onOpenAppointment={() => handleOpenAppointment()}
            />
            <PatientExperienceSection
              onOpenAppointment={() => handleOpenAppointment()}
            />
          </div>
        )}

        {activePage === 'cases' && (
          <div className="pt-4">
            <BeforeAfterGallery
              onOpenAppointmentWithTreatment={handleOpenAppointment}
            />
            <TreatmentsSection
              onOpenAppointmentWithTreatment={handleOpenAppointment}
            />
          </div>
        )}

        {activePage === 'gallery' && (
          <div className="pt-4">
            <PatientExperienceSection
              onOpenAppointment={() => handleOpenAppointment()}
            />
            <FAQSection
              onOpenAppointment={() => handleOpenAppointment()}
            />
          </div>
        )}

        {activePage === 'contact' && (
          <div className="pt-4">
            <ContactSection />
            <FAQSection
              onOpenAppointment={() => handleOpenAppointment()}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        setActivePage={setActivePage}
        onOpenAppointment={() => handleOpenAppointment()}
      />

      {/* Floating Action Buttons (Fixed Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* WhatsApp Floating Button */}
        <a
          href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hello%20Aakar%20Aesthetics,%20I%20would%20like%20to%20book%20a%20consultation.`}
          target="_blank"
          rel="noreferrer"
          className="w-13 h-13 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-200 border-2 border-white group"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold pl-0 group-hover:pl-2 pr-0 group-hover:pr-3">
            WhatsApp Us
          </span>
        </a>

        {/* Quick Phone Call Button */}
        <a
          href={`tel:${CLINIC_INFO.phone}`}
          className="w-13 h-13 rounded-full bg-[#456D30] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-200 border-2 border-white"
          title="Call Clinic Helpline"
        >
          <Phone className="w-5 h-5 text-[#D4AF37]" />
        </a>
      </div>

      {/* Appointment Consultation Modal */}
      <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
        selectedTreatmentTitle={selectedTreatmentForAppointment}
      />
    </div>
  );
}
