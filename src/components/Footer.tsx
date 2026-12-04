import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Award,
  Heart,
  Clock,
  ExternalLink,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";

import { CLINIC_INFO } from '../data/siteData';
import logo from '../assets/Aakar-Clinik.webp';

export const Footer: React.FC = () => {
  // Google Maps
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CLINIC_INFO.address
  )}`;

  return (
    <footer className="bg-[#161d1f] text-white pt-16 pb-8 border-t-4 border-[#456D30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 text-xs text-gray-300">

          {/* =====================================================
              BRAND
          ====================================================== */}
          <div className="lg:col-span-4 space-y-4">

            {/* Logo */}
            <a
              href="/"
              aria-label="Aakar Aesthetics Home"
              className="inline-flex items-center rounded-lg"
            >
              <img
                src={logo}
                alt="Aakar Aesthetics & Plastic Surgery"
                className="h-26 w-auto object-contain"
              />
            </a>

            {/* Description */}
            <a
              href="/about"
              className="block text-gray-400 leading-relaxed hover:text-white transition-colors"
            >
              Aakar Aesthetics provides plastic, aesthetic and reconstructive
              surgical care in Nashik with individualized treatment planning
              and patient-focused care.
            </a>

            {/* Doctor */}
            <a
              href="/doctor"
              className="pt-2 flex items-center gap-2 text-white/90 font-medium hover:text-[#D4AF37] transition-colors"
            >
              <Award className="w-4 h-4 text-[#D4AF37] shrink-0" />

              <span>
                Board Certified Plastic Surgeon
              </span>
            </a>
          </div>

          {/* =====================================================
              NAVIGATION
          ====================================================== */}
          <div className="lg:col-span-2 space-y-3">

            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Navigation
            </h4>

            <ul className="space-y-2">

              <li>
                <a
                  href="/"
                  className="group flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>Home</span>
                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37]">
                    →
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="group flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>About Us</span>
                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37]">
                    →
                  </span>
                </a>
              </li>

              {/* Before & After */}
              <li>
                <a
                  href="/photo-gallery"
                  className="group flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>Photo Gallery</span>
                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37]">
                    →
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="/video-gallery"
                  className="group flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>Video Gallery</span>
                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37]">
                    →
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="/blogs"
                  className="group flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>Blog</span>
                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37]">
                    →
                  </span>
                </a>
              </li>
              {/* Contact */}
              <li>
                <a
                  href="/contact"
                  className="group flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>Contact Clinic</span>
                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37]">
                    →
                  </span>
                </a>
              </li>

            </ul>
            <div className="pt-4 border-t border-white/10">
  <p className="text-xs text-gray-400 mb-3">
    Follow Us
  </p>

  <div className="flex items-center gap-3">
    <a
      href="https://www.instagram.com/aakaraesthetics/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
      className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#D4AF37] hover:text-[#161d1f] transition-all duration-300"
    >
      <Instagram size={17} />
    </a>

    <a
      href="https://www.facebook.com/aakaraesthetics/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Facebook"
      className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#D4AF37] hover:text-[#161d1f] transition-all duration-300"
    >
      <Facebook size={17} />
    </a>

    <a
      href="https://www.youtube.com/channel/UCPoJHPEUiDBhofWxiEn6ZUA"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="YouTube"
      className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#D4AF37] hover:text-[#161d1f] transition-all duration-300"
    >
      <Youtube size={18} />
    </a>
  </div>
</div>
          </div>

          {/* =====================================================
              STATIC TREATMENTS
          ====================================================== */}
          <div className="lg:col-span-3 space-y-3">

            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Featured Procedures
            </h4>

            <ul className="space-y-2">

              {/* 1. TUMMY TUCK */}
              <li>
                <a
                  href="/tummy-tuck-surgery-in-nashik/"
                  className="group flex items-start gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>
                    Abdominoplasty (Tummy Tuck)
                  </span>

                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37] shrink-0">
                    →
                  </span>
                </a>
              </li>

              {/* 2. BREAST AUGMENTATION */}
              <li>
                <a
                  href="/breast-augmentation-surgery/"
                  className="group flex items-start gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>
                    Breast Augmentation & Reshaping
                  </span>

                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37] shrink-0">
                    →
                  </span>
                </a>
              </li>

              {/* 3. BUCCAL FAT */}
              <li>
                <a
                  href="/buccal-fat-pad-reduction-2/"
                  className="group flex items-start gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>
                    Buccal Fat Pad Reduction & Facelift
                  </span>

                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37] shrink-0">
                    →
                  </span>
                </a>
              </li>

              {/* 4. HD LIPOSUCTION */}
              <li>
                <a
                  href="/liposuction-surgery-in-nashik/"
                  className="group flex items-start gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>
                    360° HD Liposuction & Contouring
                  </span>

                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37] shrink-0">
                    →
                  </span>
                </a>
              </li>

              {/* 5. RHINOPLASTY */}
              <li>
                <a
                  href="/rhinoplasty-surgery-in-nashik/"
                  className="group flex items-start gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>
                    Aesthetic & Functional Rhinoplasty
                  </span>

                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37] shrink-0">
                    →
                  </span>
                </a>
              </li>

              {/* 6. GYNECOMASTIA */}
              <li>
                <a
                  href="/gynecomastia-surgery-in-nashik/"
                  className="group flex items-start gap-1 hover:text-[#D4AF37] transition-colors"
                >
                  <span>
                    Gynecomastia (Male Chest Reduction)
                  </span>

                  <span className="opacity-0 group-hover:opacity-100 text-[#D4AF37] shrink-0">
                    →
                  </span>
                </a>
              </li>

            </ul>

            {/* ALL TREATMENTS */}
            <a
              href="/treatments"
              className="inline-block pt-1 text-[#D4AF37] hover:text-white transition-colors font-semibold"
            >
              View All Surgeries →
            </a>
          </div>

          {/* =====================================================
              CONTACT
          ====================================================== */}
          <div className="lg:col-span-3 space-y-3">

            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Nashik Clinic
            </h4>

            <div className="space-y-3">

              {/* ADDRESS */}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 group"
              >
                <MapPin className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5 group-hover:text-[#D4AF37] transition-colors" />

                <span className="text-gray-400 group-hover:text-white transition-colors">
                  {CLINIC_INFO.address}
                </span>

                <ExternalLink className="w-3 h-3 mt-1 text-[#D4AF37] opacity-0 group-hover:opacity-100 shrink-0" />
              </a>

              {/* PHONE */}
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="flex items-center gap-2 group"
              >
                <Phone className="w-4 h-4 text-[#456D30] shrink-0 group-hover:text-[#D4AF37] transition-colors" />

                <span className="text-white group-hover:text-[#D4AF37] transition-colors">
                  {CLINIC_INFO.phone}
                </span>
              </a>

              {/* EMAIL */}
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="flex items-center gap-2 group"
              >
                <Mail className="w-4 h-4 text-[#456D30] shrink-0 group-hover:text-[#D4AF37] transition-colors" />

                <span className="text-gray-400 group-hover:text-white transition-colors">
                  {CLINIC_INFO.email}
                </span>
              </a>

              {/* HOURS */}
              <a
                href="/contact"
                className="flex items-start gap-2 group"
              >
                <Clock className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5 group-hover:text-[#D4AF37] transition-colors" />

                <span className="text-gray-400 group-hover:text-white transition-colors">
                  {CLINIC_INFO.hours}
                </span>
              </a>
             <a
                          href="https://maps.google.com/?q=Aakar+Aesthetics+Sai+Square+Mumbai+Naka+Nashik"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#456D30] text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-[#36671c] transition-all inline-flex items-center gap-2"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>Open in Google Maps</span>
                        </a>
            </div>
          </div>
        </div>

        {/* =====================================================
            COPYRIGHT
        ====================================================== */}
        <div className="pt-8 border-t border-white/10">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-400">

            {/* PUVSOFT */}
            <a
              href="https://puvsoft.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[10px] hover:text-white transition-colors"
            >
              <span>Created by</span>
              <span className="hover:text-[#D4AF37] transition-colors">
                PUVSOFT PVT LTD
              </span>

              <ExternalLink className="w-2.5 h-2.5 text-[#D4AF37]" />
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
};