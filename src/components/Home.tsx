
import React from "react";
import SEO from "../components/SEO";

import HeroSection from "../components/HeroSection";
import ContactSection from "../components/ContactSection";
import TreatmentsSection from "../components/TreatmentsSection";
import PatientExperienceSection from "../components/PatientExperienceSection";
import DoctorSection from "../components/DoctorSection";
import BeforeAfterGallery from "../components/BeforeAfterGallery";
import FAQSection from "../components/FAQSection";

interface HomeProps {
    onOpenAppointment: () => void;
}

const Home: React.FC<HomeProps> = ({
    onOpenAppointment,
}) => {
    return (
        <>
            {/* SEO Metadata */}
            <SEO page="home" />

            <main>
                {/* 1. Hero */}
                <HeroSection
                    onOpenAppointment={onOpenAppointment}
                />

                {/* 2. About */}
                <DoctorSection
                      onOpenAppointment={onOpenAppointment}
                />

                {/* 3. Treatments */}
                <TreatmentsSection
                    onOpenAppointment={onOpenAppointment}
                />

                {/* 4. Why Choose Aakar */}
                <BeforeAfterGallery />

                {/* 5. Patient Experience */}
                {/* <PatientExperienceSection
                    onOpenAppointment={onOpenAppointment}
                /> */}

                {/* 6. FAQ */}
                <FAQSection />

                {/* 7. Contact */}
                <ContactSection />
            </main>
        </>
    );
};

export default Home;