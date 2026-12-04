
import React, { useState } from "react";
import SEO from "../components/SEO";
import {
  Award,
  ShieldCheck,
  Leaf,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react";
import Cerificate1 from "../assets/certificate/Cerificate1.webp";
import Cerificate2 from "../assets/certificate/Cerificate2.webp";
import Cerificate3 from "../assets/certificate/Cerificate3.webp";
import Cerificate4 from "../assets/certificate/Cerificate4.webp";
import Cerificate5 from "../assets/certificate/Cerificate5.webp";
import Cerificate6 from "../assets/certificate/Cerificate6.webp";
import Cerificate7 from "../assets/certificate/Cerificate7.webp";
import Cerificate8 from "../assets/certificate/Cerificate8.webp";
import Cerificate9 from "../assets/certificate/Cerificate9.webp";
import Cerificate10 from "../assets/certificate/Cerificate10.webp";

const certificates = [
  {
    title: "Plastic Surgery Qualification",
    subtitle: "Professional Qualification",
    image: Cerificate1,
    alt: "Plastic surgery professional qualification certificate",
  },
  {
    title: "Medical Degree",
    subtitle: "Medical Education",
    image: Cerificate2,
    alt: "Medical degree certificate",
  },
  {
    title: "Professional Training",
    subtitle: "Advanced Medical Training",
    image: Cerificate3,
    alt: "Professional medical training certificate",
  },
  {
    title: "Continuing Medical Education",
    subtitle: "Professional Development",
    image: Cerificate4,
    alt: "Continuing medical education certificate",
  },
  {
    title: "Workshop & Conference",
    subtitle: "Professional Learning",
    image: Cerificate5,
    alt: "Medical workshop or conference certificate",
  },
  {
    title: "Additional Certification",
    subtitle: "Professional Recognition",
    image: Cerificate6,
    alt: "Additional professional certificate",
  },
  {
    title: "Additional Certification",
    subtitle: "Professional Recognition",
    image: Cerificate7,
    alt: "Additional professional certificate",
  },
  {
    title: "Additional Certification",
    subtitle: "Professional Recognition",
    image: Cerificate8,
    alt: "Additional professional certificate",
  },
  {
    title: "Additional Certification",
    subtitle: "Professional Recognition",
    image: Cerificate9,
    alt: "Additional professional certificate",
  },
  {
    title: "Additional Certification",
    subtitle: "Professional Recognition",
    image: Cerificate10,
    alt: "Additional professional certificate",
  },
];

const Certification = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedCertificate =
    selectedIndex !== null ? certificates[selectedIndex] : null;

  const showPrevious = () => {
    setSelectedIndex(
      (current) =>
        (current - 1 + certificates.length) % certificates.length
    );
  };

  const showNext = () => {
    setSelectedIndex(
      (current) => (current + 1) % certificates.length
    );
  };

  return (
    <>
      <SEO page="certification" />

      <main className="min-h-screen bg-[#F7FBF3] text-gray-800">
        {/* HERO BANNER */}
        <section className="relative overflow-hidden bg-[#3F720F]">
          <div className="mx-auto grid min-h-[290px] max-w-7xl items-center px-5 py-12 sm:px-8 lg:min-h-[350px] lg:grid-cols-2 lg:px-12">
            <div className="relative z-10 text-center lg:py-10">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
                Aakar Aesthetics · Nashik
              </p>

              <h1 className="font-serif text-4xl font-medium text-white sm:text-5xl">
                Certifications
              </h1>

              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="h-px w-16 bg-white/80" />
                <Leaf className="h-5 w-5 -rotate-12 fill-white text-white" />
                <span className="h-px w-16 bg-white/80" />
              </div>

              <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/80">
                Explore the professional qualifications, training
                and credentials of our medical practitioner.
              </p>
            </div>

            <div className="mt-8 hidden items-center justify-center lg:flex">
              <div className="flex h-52 w-52 items-center justify-center rounded-full border border-white/25 bg-white/10">
                <Award
                  className="h-24 w-24 text-white"
                  strokeWidth={1.1}
                />
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        {/* <section className="bg-white px-5 py-12 sm:px-8 lg:py-16">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4F873D]/10">
              <ShieldCheck className="h-7 w-7 text-[#4F873D]" />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#4F873D]">
              Professional Credentials
            </p>

            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#253B20] sm:text-3xl">
              Qualifications & Certifications
            </h2>

            <div className="mx-auto mt-5 h-0.5 w-14 bg-[#D4AF37]" />

            <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-gray-600">
              Learn more about the medical qualifications,
              professional training and certifications held by
              Dr. Kiran Nerkar. This page provides an overview
              of credentials relevant to his medical practice.
            </p>
          </div>
        </section> */}

        {/* CERTIFICATE GRID */}
        <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F873D]">
                Certificate Collection
              </p>

              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#253B20] sm:text-3xl">
                Our Credentials
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500">
                Select a certificate to view a larger image.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((certificate, index) => (
                <article
                  key={certificate.image}
                  className="overflow-hidden rounded-2xl border border-[#456D30]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`View ${certificate.title}`}
                    className="group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#F0F2E9] p-4"
                  >
                    <img
                      src={certificate.image}
                      alt={certificate.alt}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                    />

                    <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-medium text-[#35572B] shadow">
                      <ZoomIn className="h-4 w-4" />
                      View certificate
                    </span>
                  </button>

                  <div className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4F873D]/10">
                        <Award className="h-5 w-5 text-[#4F873D]" />
                      </div>

                      <div>
                        <h3 className="font-serif text-lg font-semibold text-[#253B20]">
                          {certificate.title}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          {certificate.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CREDENTIALS NOTE */}
        <section className="px-4 pb-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-2xl border border-[#456D30]/10 bg-white p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#4F873D]" />

              <div>
                <h2 className="font-serif text-xl font-semibold text-[#253B20]">
                  About Professional Credentials
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Qualifications and certifications should be
                  presented accurately and in accordance with the
                  issuing institution's records. Please contact
                  Aakar Aesthetics if you need further information
                  about a specific credential.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATE LIGHTBOX */}
        {selectedCertificate && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.title}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedIndex(null);
              }
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close certificate viewer"
              className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous certificate"
              className="absolute left-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-6 sm:p-3"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="flex max-h-full max-w-5xl flex-col items-center">
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.alt}
                className="max-h-[78vh] max-w-full rounded-lg bg-white object-contain"
              />

              <h3 className="mt-4 text-center font-serif text-lg font-semibold text-white">
                {selectedCertificate.title}
              </h3>

              <p className="mt-1 text-sm text-white/60">
                {selectedIndex + 1} of {certificates.length}
              </p>
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next certificate"
              className="absolute right-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-6 sm:p-3"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </main>
    </>
  );
};

export default Certification;