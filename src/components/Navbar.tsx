
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  Phone,
  Calendar,
  Menu,
  X,
  Award,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import { CLINIC_INFO } from "../data/siteData";
import logo from "../assets/Aakar-Clinik.webp";

interface NavbarProps {
  onOpenAppointment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAppointment,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [treatmentOpen, setTreatmentOpen] =
    useState(false);

  const [mobileTreatmentOpen, setMobileTreatmentOpen] =
    useState(false);

  const [galleryOpen, setGalleryOpen] =
    useState(false);

  const [mobileGalleryOpen, setMobileGalleryOpen] =
    useState(false);

  /* =========================================================
     CLOSE MOBILE MENU
  ========================================================= */

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileTreatmentOpen(false);
    setMobileGalleryOpen(false);
  };

  /* =========================================================
     APPOINTMENT
  ========================================================= */

  const handleAppointment = () => {
    closeMobileMenu();
    onOpenAppointment();
  };

  /* =========================================================
     DESKTOP NAV LINK
  ========================================================= */

  const navLinkClass = ({
    isActive,
  }: {
    isActive: boolean;
  }) =>
    `
      relative
      text-sm
      font-medium
      whitespace-nowrap
      transition-colors
      duration-200
      ${
        isActive
          ? "text-[#456D30] font-semibold"
          : "text-gray-700 hover:text-[#456D30]"
      }
    `;

  /* =========================================================
     DROPDOWN LINK
  ========================================================= */

  const dropdownLinkClass = `
    block
    px-3
    py-2.5
    rounded-lg
    text-sm
    text-gray-700
    transition-colors
    duration-200
    hover:bg-[#456D30]/8
    hover:text-[#456D30]
  `;

  /* =========================================================
     MOBILE LINK
  ========================================================= */

  const mobileLinkClass = `
    flex
    items-center
    gap-2
    w-full
    px-3
    py-2.5
    rounded-lg
    text-sm
    text-gray-700
    transition-colors
    duration-200
    hover:bg-[#456D30]/8
    hover:text-[#456D30]
  `;

  return (
    <header
      className="
        sticky
        top-0
        z-50
        w-full
        bg-[#F9F8F3]/95
        backdrop-blur-md
        border-b
        border-[#456D30]/10
      "
    >
      {/* =====================================================
          TOP BAR
      ====================================================== */}

      <div
        className="
          bg-[#456D30]
          text-white
          text-xs
          min-h-[32px]
          px-3
          sm:px-5
          lg:px-8
          py-1.5
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            flex
            items-center
            justify-between
            gap-3
          "
        >
          {/* LEFT */}

          <div className="flex items-center min-w-0">
            <span
              className="
                flex
                items-center
                gap-1.5
                text-[#D4AF37]
                whitespace-nowrap
              "
            >
              <Award className="w-3.5 h-3.5 shrink-0" />

              <span className="hidden sm:inline">
                Board Certified Plastic Surgeon
              </span>

              <span className="sm:hidden">
                M.Ch. Plastic Surgery
              </span>
            </span>

            <span className="hidden md:inline text-white/40 mx-3">
              |
            </span>

            <span className="hidden md:block text-white/90 truncate">
              {CLINIC_INFO.doctorName} (
              {CLINIC_INFO.degrees})
            </span>
          </div>

          {/* RIGHT */}

          <div
            className="
              flex
              items-center
              gap-2
              sm:gap-4
              shrink-0
            "
          >
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="
                flex
                items-center
                gap-1
                whitespace-nowrap
                hover:text-[#D4AF37]
                transition-colors
              "
            >
              <Phone className="w-3 h-3 text-[#D4AF37]" />

              <span className="hidden sm:inline">
                {CLINIC_INFO.phone}
              </span>

              <span className="sm:hidden">
                Call
              </span>
            </a>

            <span className="hidden lg:inline text-white/40">
              |
            </span>

            <span className="hidden lg:inline text-white/80 whitespace-nowrap">
              Nashik, MH
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================
          MAIN NAVBAR
      ====================================================== */}

      <div
        className="
          max-w-7xl
          mx-auto
          px-3
          sm:px-5
          lg:px-6
          xl:px-8
          h-[72px]
          sm:h-[78px]
          lg:h-[82px]
          flex
          items-center
          justify-between
          gap-3
        "
      >
        {/* ===================================================
            LOGO
        ==================================================== */}

        <Link
          to="/"
          onClick={closeMobileMenu}
          className="
            flex
            items-center
            shrink-0
          "
        >
          <img
            src={logo}
            alt="Aakar Aesthetics & Plastic Surgery"
            className="
              h-12
              sm:h-14
              lg:h-16
              xl:h-[68px]
              w-auto
              max-w-[190px]
              sm:max-w-[220px]
              object-contain
            "
          />
        </Link>

        {/* ===================================================
            DESKTOP NAVIGATION
        ==================================================== */}

        <nav
          className="
            hidden
            xl:flex
            items-center
            justify-center
            gap-4
            2xl:gap-7
            flex-1
            min-w-0
          "
        >
          {/* HOME */}

          <NavLink
            to="/"
            end
            className={navLinkClass}
          >
            Home
          </NavLink>

          {/* ABOUT */}

          <NavLink
            to="/about/"
            className={navLinkClass}
          >
            About
          </NavLink>

          {/* =================================================
              TREATMENTS
          ================================================== */}

          <div
            className="relative"
            onMouseEnter={() =>
              setTreatmentOpen(true)
            }
            onMouseLeave={() =>
              setTreatmentOpen(false)
            }
          >
            <button
              type="button"
              aria-expanded={treatmentOpen}
              aria-haspopup="true"
              className="
                flex
                items-center
                gap-1
                text-sm
                font-medium
                text-gray-700
                hover:text-[#456D30]
                transition-colors
                py-7
                whitespace-nowrap
              "
            >
              Treatments

              <ChevronDown
                className={`
                  w-4
                  h-4
                  transition-transform
                  duration-200
                  ${
                    treatmentOpen
                      ? "rotate-180"
                      : ""
                  }
                `}
              />
            </button>

            {treatmentOpen && (
              <div
                className="
                  absolute
                  top-[calc(100%-1px)]
                  left-1/2
                  -translate-x-1/2
                  w-[calc(100vw-32px)]
                  max-w-[850px]
                  bg-white
                  rounded-2xl
                  shadow-2xl
                  border
                  border-[#456D30]/10
                  p-4
                  sm:p-5
                  lg:p-6
                  z-50
                "
              >
                <div
                  className="
                    grid
                    grid-cols-2
                    lg:grid-cols-4
                    gap-4
                    lg:gap-6
                  "
                >
                  {/* FACIAL AESTHETICS */}

                  <div>
                    <div className="mb-3">
                      <h3
                        className="
                          font-serif
                          font-bold
                          text-[#456D30]
                          text-sm
                          lg:text-base
                        "
                      >
                        Facial Aesthetics
                      </h3>

                      <div className="w-8 h-0.5 bg-[#D4AF37] mt-2" />
                    </div>

                    <div className="space-y-1">
                      <Link
                        to="/buccal-fat-pad-reduction-2/"
                        className={dropdownLinkClass}
                      >
                        Buccal Fat Removal
                      </Link>

                      <Link
                        to="/brow-lift-surgery/"
                        className={dropdownLinkClass}
                      >
                        Brow Lift
                      </Link>
                      
                      <Link
                        to="/eyelid-surgery-blepharoplasty-in-nashik/"
                        className={dropdownLinkClass}
                      >
                       Eyelid Surgery
                      </Link>
                      <Link
                        to="/dimple-creation/"
                        className={dropdownLinkClass}
                      >
                        Dimple Creation
                      </Link>

                      <Link
                        to="/rhinoplasty-surgery-in-nashik/"
                        className={dropdownLinkClass}
                      >
                        Rhinoplasty
                      </Link>
                    </div>
                  </div>

                  {/* BODY CONTOURING */}

                  <div>
                    <div className="mb-3">
                      <h3
                        className="
                          font-serif
                          font-bold
                          text-[#456D30]
                          text-sm
                          lg:text-base
                        "
                      >
                        Body Contouring
                      </h3>

                      <div className="w-8 h-0.5 bg-[#D4AF37] mt-2" />
                    </div>

                    <div className="space-y-1">
                      <Link
                        to="/liposuction-surgery-in-nashik/"
                        className={dropdownLinkClass}
                      >
                        Liposuction
                      </Link>

                      <Link
                        to="/gynecomastia-surgery-in-nashik/"
                        className={dropdownLinkClass}
                      >
                        Gynecomastia
                      </Link>

                      <Link
                        to="/thigh-lift-surgery-nashik/"
                        className={dropdownLinkClass}
                      >
                        Thigh Lift Surgery
                      </Link>

                      <Link
                        to="/tummy-tuck-surgery-in-nashik/"
                        className={dropdownLinkClass}
                      >
                        Tummy Tuck
                      </Link>

                      <Link
                        to="/buttock-lift-surgery/"
                        className={dropdownLinkClass}
                      >
                        Buttock Lift Surgery
                      </Link>

                      <Link
                        to="/arm-lift-surgery/"
                        className={dropdownLinkClass}
                      >
                        Arm Lift Surgery
                      </Link>
                      <Link
                        to="/mommy-makeover-in-nashik/"
                        className={dropdownLinkClass}
                      >
                        Mommy makeover
                      </Link>
                    </div>
                  </div>

                  {/* BREAST SURGERY */}

                  <div>
                    <div className="mb-3">
                      <h3
                        className="
                          font-serif
                          font-bold
                          text-[#456D30]
                          text-sm
                          lg:text-base
                        "
                      >
                        Breast Surgery
                      </h3>

                      <div className="w-8 h-0.5 bg-[#D4AF37] mt-2" />
                    </div>

                    <div className="space-y-1">
                      <Link
                        to="/breast-lift-surgery/"
                        className={dropdownLinkClass}
                      >
                        Breast Lift
                      </Link>

                      <Link
                        to="/breast-augmentation-surgery/"
                        className={dropdownLinkClass}
                      >
                        Breast Augmentation
                      </Link>

                      <Link
                        to="/breast-reduction-surgery-2/"
                        className={dropdownLinkClass}
                      >
                        Breast Reduction
                      </Link>
                      <Link
                        to="/breast-reconstruction-in-nashik/"
                        className={dropdownLinkClass}
                      >
                      Breast Reconstruction
                      </Link>
                      <Link
                        to="/axillary-breast-removal-in-nashik/"
                        className={dropdownLinkClass}
                      >
                      Axillary Breast Removal
                      </Link>
                    </div>
                  </div>

                  {/* VARICOSE VEINS */}

                  <div>
                    <div className="mb-3">
                      <h3
                        className="
                          font-serif
                          font-bold
                          text-[#456D30]
                          text-sm
                          lg:text-base
                        "
                      >
                        Varicose Veins
                      </h3>

                      <div className="w-8 h-0.5 bg-[#D4AF37] mt-2" />
                    </div>

                    <Link
                      to="/varicose-veins-surgery-in-nashik/"
                      className={dropdownLinkClass}
                    >
                      Varicose Veins Surgery
                    </Link>
                    <Link
                        to="/scar-revision-in-nashik/"
                        className={dropdownLinkClass}
                      >
                        Scar Revision
                      </Link>
                    <Link
                        to="/hand-surgery-in-nashik/"
                        className={dropdownLinkClass}
                      >
                        Hand Surgery
                      </Link>
                      <Link
                        to="/burn-surgery-in-nashik/"
                        className={dropdownLinkClass}
                      >
                         Burn Surgery
                      </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* =================================================
              GALLERY
          ================================================== */}

          <div
            className="relative"
            onMouseEnter={() =>
              setGalleryOpen(true)
            }
            onMouseLeave={() =>
              setGalleryOpen(false)
            }
          >
            <button
              type="button"
              aria-expanded={galleryOpen}
              aria-haspopup="true"
              className="
                flex
                items-center
                gap-1
                text-sm
                font-medium
                text-gray-700
                hover:text-[#456D30]
                transition-colors
                py-7
                whitespace-nowrap
              "
            >
              Gallery

              <ChevronDown
                className={`
                  w-4
                  h-4
                  transition-transform
                  duration-200
                  ${
                    galleryOpen
                      ? "rotate-180"
                      : ""
                  }
                `}
              />
            </button>

            {galleryOpen && (
              <div
                className="
                  absolute
                  top-[calc(100%-1px)]
                  left-1/2
                  -translate-x-1/2
                  w-52
                  bg-white
                  rounded-2xl
                  shadow-2xl
                  border
                  border-[#456D30]/10
                  p-3
                  z-50
                "
              >
                <NavLink
                  to="/photo-gallery/"
                  className={dropdownLinkClass}
                >
                  Photo Gallery
                </NavLink>

                <NavLink
                  to="/video-gallery/"
                  className={dropdownLinkClass}
                >
                  Video Gallery
                </NavLink>

                <NavLink
                  to="/press-acknowledgement/"
                  className={dropdownLinkClass}
                >
                  Press Acknowledgement
                </NavLink>

                <NavLink
                  to="/accreditation/"
                  className={dropdownLinkClass}
                >
                  Accreditation
                </NavLink>

                {/* FIXED: /blogs → /blog */}

                <NavLink
                  to="/blogs/"
                  className={dropdownLinkClass}
                >
                  Blog
                </NavLink>
              </div>
            )}
          </div>

          {/* CONTACT */}

          <NavLink
            to="/contact/"
            className={navLinkClass}
          >
            Contact
          </NavLink>
        </nav>

        {/* ===================================================
            DESKTOP APPOINTMENT
        ==================================================== */}

        <button
          type="button"
          onClick={onOpenAppointment}
          className="
            hidden
            xl:inline-flex
            shrink-0
            items-center
            justify-center
            gap-2
            bg-[#456D30]
            hover:bg-[#36671c]
            text-white
            px-4
            2xl:px-5
            py-2.5
            rounded-full
            text-sm
            font-medium
            whitespace-nowrap
            transition
            shadow-sm
          "
        >
          <Calendar className="w-4 h-4 text-[#D4AF37]" />

          <span>
            Book Consultation
          </span>
        </button>

        {/* ===================================================
            TABLET / MOBILE BUTTONS
        ==================================================== */}

        <div
          className="
            xl:hidden
            flex
            items-center
            gap-1.5
            sm:gap-2
            shrink-0
          "
        >
          <button
            type="button"
            onClick={handleAppointment}
            aria-label="Book consultation"
            className="
              flex
              items-center
              justify-center
              bg-[#456D30]
              hover:bg-[#36671c]
              text-white
              w-10
              h-10
              sm:w-auto
              sm:h-auto
              sm:px-4
              sm:py-2.5
              rounded-full
              transition
              shadow-sm
            "
          >
            <Calendar
              className="
                w-4
                h-4
                text-[#D4AF37]
              "
            />

            <span className="hidden sm:inline ml-2 text-sm">
              Book Consultation
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen(
                !mobileMenuOpen
              )
            }
            aria-label={
              mobileMenuOpen
                ? "Close menu"
                : "Open menu"
            }
            aria-expanded={mobileMenuOpen}
            className="
              flex
              items-center
              justify-center
              w-10
              h-10
              rounded-lg
              text-gray-700
              hover:bg-[#456D30]/10
              transition
            "
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* =====================================================
          MOBILE / TABLET MENU
      ====================================================== */}

      {mobileMenuOpen && (
        <div
          className="
            xl:hidden
            border-t
            border-[#456D30]/10
            bg-[#F9F8F3]
            shadow-xl
          "
        >
          <div
            className="
              max-w-7xl
              mx-auto
              px-3
              sm:px-5
              lg:px-6
              py-3
              max-h-[calc(100vh-105px)]
              overflow-y-auto
              overscroll-contain
            "
          >
            {/* HOME */}

            <NavLink
              to="/"
              end
              onClick={closeMobileMenu}
              className={({ isActive }) => `
                block
                px-4
                py-3
                rounded-xl
                text-sm
                font-medium
                transition
                ${
                  isActive
                    ? "bg-[#456D30]/10 text-[#456D30]"
                    : "text-gray-800 hover:bg-[#456D30]/10"
                }
              `}
            >
              Home
            </NavLink>

            {/* ABOUT */}

            <NavLink
              to="/about/"
              onClick={closeMobileMenu}
              className={({ isActive }) => `
                block
                px-4
                py-3
                rounded-xl
                text-sm
                font-medium
                transition
                ${
                  isActive
                    ? "bg-[#456D30]/10 text-[#456D30]"
                    : "text-gray-800 hover:bg-[#456D30]/10"
                }
              `}
            >
              About
            </NavLink>

            {/* =================================================
                MOBILE TREATMENTS
            ================================================== */}

            <button
              type="button"
              onClick={() =>
                setMobileTreatmentOpen(
                  !mobileTreatmentOpen
                )
              }
              aria-expanded={
                mobileTreatmentOpen
              }
              className="
                w-full
                flex
                justify-between
                items-center
                px-4
                py-3
                rounded-xl
                text-sm
                font-medium
                text-gray-800
                hover:bg-[#456D30]/10
                transition
              "
            >
              <span>
                Treatments
              </span>

              <ChevronDown
                className={`
                  w-4
                  h-4
                  transition-transform
                  duration-200
                  ${
                    mobileTreatmentOpen
                      ? "rotate-180"
                      : ""
                  }
                `}
              />
            </button>

            {mobileTreatmentOpen && (
              <div
                className="
                  mt-1
                  ml-2
                  sm:ml-4
                  pl-3
                  border-l
                  border-[#456D30]/15
                "
              >
                {/* FACIAL */}

                <p
                  className="
                    px-3
                    pt-3
                    pb-2
                    text-xs
                    font-bold
                    uppercase
                    tracking-wider
                    text-[#456D30]
                  "
                >
                  Facial Aesthetics
                </p>

                <NavLink
                  to="/buccal-fat-pad-reduction-2/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Buccal Fat Removal
                </NavLink>

                {/* FIXED */}

                <NavLink
                  to="/brow-lift-surgery/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Brow Lift
                </NavLink>

                <NavLink
                  to="/dimple-creation/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Dimple Creation
                </NavLink>

                {/* FIXED */}

                <NavLink
                  to="/rhinoplasty-surgery-in-nashik/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Rhinoplasty
                </NavLink>

                {/* BODY */}

                <p
                  className="
                    px-3
                    pt-5
                    pb-2
                    text-xs
                    font-bold
                    uppercase
                    tracking-wider
                    text-[#456D30]
                  "
                >
                  Body Contouring
                </p>

                <NavLink
                  to="/liposuction-surgery-in-nashik/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Liposuction
                </NavLink>

                <NavLink
                  to="/gynecomastia-surgery-in-nashik/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Gynecomastia
                </NavLink>

                <NavLink
                  to="/thigh-lift-surgery-nashik/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Thigh Lift Surgery
                </NavLink>

                {/* FIXED */}

                <NavLink
                  to="/tummy-tuck-surgery-in-nashik/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Tummy Tuck
                </NavLink>

                <NavLink
                  to="/buttock-lift-surgery/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Buttock Lift Surgery
                </NavLink>

                <NavLink
                  to="/arm-lift-surgery/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Arm Lift Surgery
                </NavLink>

                {/* BREAST */}

                <p
                  className="
                    px-3
                    pt-5
                    pb-2
                    text-xs
                    font-bold
                    uppercase
                    tracking-wider
                    text-[#456D30]
                  "
                >
                  Breast Surgery
                </p>

                <NavLink
                  to="/breast-lift-surgery/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Breast Lift
                </NavLink>

                <NavLink
                  to="/breast-augmentation-surgery/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Breast Augmentation
                </NavLink>

                <NavLink
                  to="/breast-reduction-surgery-2/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Breast Reduction
                </NavLink>

                <NavLink
                  to="/mommy-makeover-in-nashik/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Mommy Makeover
                </NavLink>

                {/* VARICOSE VEINS */}

                <p
                  className="
                    px-3
                    pt-5
                    pb-2
                    text-xs
                    font-bold
                    uppercase
                    tracking-wider
                    text-[#456D30]
                  "
                >
                  Vein Treatment
                </p>

                <NavLink
                  to="/varicose-veins-surgery-in-nashik/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Varicose Veins Surgery
                </NavLink>
              </div>
            )}

            {/* =================================================
                MOBILE GALLERY
            ================================================== */}

            <button
              type="button"
              onClick={() =>
                setMobileGalleryOpen(
                  !mobileGalleryOpen
                )
              }
              aria-expanded={
                mobileGalleryOpen
              }
              className="
                w-full
                flex
                justify-between
                items-center
                px-4
                py-3
                mt-1
                rounded-xl
                text-sm
                font-medium
                text-gray-800
                hover:bg-[#456D30]/10
                transition
              "
            >
              <span>
                Gallery
              </span>

              <ChevronDown
                className={`
                  w-4
                  h-4
                  transition-transform
                  duration-200
                  ${
                    mobileGalleryOpen
                      ? "rotate-180"
                      : ""
                  }
                `}
              />
            </button>

            {mobileGalleryOpen && (
              <div
                className="
                  mt-1
                  ml-2
                  sm:ml-4
                  pl-3
                  border-l
                  border-[#456D30]/15
                "
              >
                {/* FIXED: /gallery → /photo-gallery */}

                <NavLink
                  to="/photo-gallery/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Photo Gallery
                </NavLink>

                <NavLink
                  to="/video-gallery/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Video Gallery
                </NavLink>

                <NavLink
                  to="/press-acknowledgement/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Press Acknowledgement
                </NavLink>

                <NavLink
                  to="/accreditation/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Accreditation
                </NavLink>

                {/* FIXED: /blogs → /blog */}

                <NavLink
                  to="/blogs/"
                  onClick={closeMobileMenu}
                  className={mobileLinkClass}
                >
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  Blog
                </NavLink>
              </div>
            )}

            {/* CONTACT */}

            <NavLink
              to="/contact/"
              onClick={closeMobileMenu}
              className={({ isActive }) => `
                block
                px-4
                py-3
                rounded-xl
                text-sm
                font-medium
                transition
                ${
                  isActive
                    ? "bg-[#456D30]/10 text-[#456D30]"
                    : "text-gray-800 hover:bg-[#456D30]/10"
                }
              `}
            >
              Contact
            </NavLink>

            {/* MOBILE APPOINTMENT */}

            <button
              type="button"
              onClick={handleAppointment}
              className="
                w-full
                mt-3
                flex
                items-center
                justify-center
                gap-2
                bg-[#456D30]
                hover:bg-[#36671c]
                text-white
                py-3
                rounded-xl
                font-medium
                transition
                shadow-sm
              "
            >
              <Calendar className="w-4 h-4 text-[#D4AF37]" />
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
