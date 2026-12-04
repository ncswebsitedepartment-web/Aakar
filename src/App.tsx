
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import {
  Calendar,
  ArrowRight,
  X,
  CheckCircle2,
} from "lucide-react";

import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import ExitEnquiryPopup from "./components/EnquiryPopup";

const App: React.FC = () => {
  // APPOINTMENT MODAL
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  // FORM STATE
  const [appointmentName, setAppointmentName] = useState("");
  const [appointmentPhone, setAppointmentPhone] = useState("");
  const [appointmentEmail, setAppointmentEmail] = useState("");
  const [appointmentTreatment, setAppointmentTreatment] = useState("");
  const [appointmentMessage, setAppointmentMessage] = useState("");

  // SUBMISSION STATE
  const [appointmentSending, setAppointmentSending] = useState(false);
  const [appointmentSuccess, setAppointmentSuccess] = useState(false);
  const [appointmentError, setAppointmentError] = useState("");

  // API CONFIGURATION
  const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
  const appointmentEndpoint = `${API_URL}/api/appointment`;

  // OPEN APPOINTMENT
  const openAppointment = () => {
    setAppointmentOpen(true);
    setAppointmentError("");
    setAppointmentSuccess(false);
  };
  

  // CLOSE APPOINTMENT
  const closeAppointment = () => {
    if (appointmentSending) return;

    setAppointmentOpen(false);
    setAppointmentError("");
  };

  // RESET FORM
  const resetAppointmentForm = () => {
    setAppointmentName("");
    setAppointmentPhone("");
    setAppointmentEmail("");
    setAppointmentTreatment("");
    setAppointmentMessage("");
    setAppointmentError("");
    setAppointmentSuccess(false);
  };

  // SUBMIT APPOINTMENT
  const handleAppointmentSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (appointmentSending) return;

    setAppointmentError("");

    const cleanName = appointmentName.trim();
    const cleanPhone = appointmentPhone.trim();
    const cleanEmail = appointmentEmail.trim();
    const cleanTreatment = appointmentTreatment.trim();
    const cleanMessage = appointmentMessage.trim();

    // VALIDATION
    if (!cleanName) {
      setAppointmentError("Please enter your name.");
      return;
    }

    if (!cleanPhone) {
      setAppointmentError("Please enter your phone number.");
      return;
    }

    if (!cleanTreatment) {
      setAppointmentError("Please select a treatment.");
      return;
    }

    const phoneDigits = cleanPhone.replace(/\D/g, "");

    if (phoneDigits.length < 7) {
      setAppointmentError("Please enter a valid phone number.");
      return;
    }

    setAppointmentSending(true);

    try {
      const requestBody = {
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        treatment: cleanTreatment,
        message: cleanMessage,
      };

      const response = await fetch(appointmentEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const contentType =
        response.headers.get("content-type") || "";

      let data: {
        success?: boolean;
        message?: string;
      } = {};

      if (
        contentType.toLowerCase().includes("application/json")
      ) {
        try {
          data = await response.json();
        } catch {
          throw new Error(
            `Server returned invalid JSON (${response.status}).`
          );
        }
      } else {
        const responseText = await response.text();

        throw new Error(
          responseText ||
            `Server returned an unexpected response (${response.status}).`
        );
      }

      if (!response.ok || data.success !== true) {
        throw new Error(
          data.message ||
            `Unable to submit appointment request. Server returned ${response.status}.`
        );
      }

      setAppointmentSuccess(true);
      setAppointmentName("");
      setAppointmentPhone("");
      setAppointmentEmail("");
      setAppointmentTreatment("");
      setAppointmentMessage("");
    } catch (error) {
      console.error("Appointment submission error:", error);

      if (
        error instanceof TypeError &&
        error.message === "Failed to fetch"
      ) {
        setAppointmentError(
          "Unable to connect to the appointment server. Please check the API server and CORS configuration."
        );
      } else if (error instanceof Error) {
        setAppointmentError(error.message);
      } else {
        setAppointmentError(
          "Unable to submit appointment request. Please try again."
        );
      }
    } finally {
      setAppointmentSending(false);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <Navbar onOpenAppointment={openAppointment} />
      
      <ExitEnquiryPopup />
      {/* CURRENT PAGE FROM routes.tsx */}
      <Outlet
        context={{
          onOpenAppointment: openAppointment,
        }}
      />

      {/* FLOATING CONSULTATION BUTTON */}
      <button
        type="button"
        onClick={openAppointment}
        aria-label="Book Personal Consultation"
        className="
          fixed bottom-5 right-5 z-[90] group
          flex items-center gap-2
          bg-[#456D30] hover:bg-[#355822]
          text-white px-5 py-3 rounded-full
          shadow-2xl border border-[#D4AF37]/50
          transition-all duration-300 hover:scale-105
        "
      >
        <Calendar className="w-5 h-5 text-[#D4AF37]" />

        <span className="text-xs sm:text-sm font-semibold">
          Book Personal Consultation
        </span>

        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>

      {/* APPOINTMENT MODAL */}
      {appointmentOpen && (
        <div
          className="
            fixed inset-0 z-[100] bg-black/60
            backdrop-blur-sm flex items-center
            justify-center p-4
          "
          onClick={closeAppointment}
        >
          <div
            className="
              relative bg-white rounded-2xl w-full
              max-w-lg p-6 sm:p-8 shadow-2xl
              max-h-[90vh] overflow-y-auto
            "
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <div className="flex justify-between items-start mb-5">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#456D30]">
                  Aakar Aesthetics
                </span>

                <h2 className="font-serif text-2xl font-bold text-gray-800 mt-1">
                  Book Personal Consultation
                </h2>
              </div>

              <button
                type="button"
                onClick={closeAppointment}
                disabled={appointmentSending}
                aria-label="Close appointment form"
                className="
                  w-9 h-9 rounded-full bg-gray-100
                  hover:bg-gray-200 flex items-center
                  justify-center text-gray-600
                  hover:text-gray-900 transition
                  disabled:opacity-50
                "
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* SUCCESS MESSAGE */}
            {appointmentSuccess ? (
              <div className="p-8 text-center bg-[#456D30]/10 rounded-2xl border border-[#456D30]/20">
                <CheckCircle2 className="w-14 h-14 text-[#456D30] mx-auto mb-4" />

                <h3 className="font-serif text-xl font-bold text-[#456D30]">
                  Consultation Request Sent
                </h3>

                <p className="text-sm text-gray-600 mt-2">
                  Thank you. Our clinic team will contact you
                  shortly to confirm your consultation.
                </p>

                <button
                  type="button"
                  onClick={resetAppointmentForm}
                  className="mt-5 text-sm font-semibold text-[#456D30] underline"
                >
                  Book Another Consultation
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleAppointmentSubmit}
                className="space-y-4"
              >
                {/* ERROR */}
                {appointmentError && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs"
                  >
                    {appointmentError}
                  </div>
                )}

                {/* NAME */}
                <div>
                  <label
                    htmlFor="appointment-name"
                    className="block text-xs font-semibold text-gray-700 mb-1.5"
                  >
                    Your Name
                  </label>

                  <input
                    id="appointment-name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    required
                    autoComplete="name"
                    value={appointmentName}
                    onChange={(e) => setAppointmentName(e.target.value)}
                    disabled={appointmentSending}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#456D30] focus:ring-2 focus:ring-[#456D30]/10 transition disabled:opacity-60"
                  />
                </div>

                {/* PHONE */}
                <div>
                  <label
                    htmlFor="appointment-phone"
                    className="block text-xs font-semibold text-gray-700 mb-1.5"
                  >
                    Phone Number
                  </label>

                  <input
                    id="appointment-phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter phone number"
                    required
                    autoComplete="tel"
                    value={appointmentPhone}
                    onChange={(e) => setAppointmentPhone(e.target.value)}
                    disabled={appointmentSending}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#456D30] focus:ring-2 focus:ring-[#456D30]/10 transition disabled:opacity-60"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="appointment-email"
                    className="block text-xs font-semibold text-gray-700 mb-1.5"
                  >
                    Email Address
                  </label>

                  <input
                    id="appointment-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    value={appointmentEmail}
                    onChange={(e) => setAppointmentEmail(e.target.value)}
                    disabled={appointmentSending}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#456D30] focus:ring-2 focus:ring-[#456D30]/10 transition disabled:opacity-60"
                  />
                </div>

                {/* TREATMENT */}
                <div>
                  <label
                    htmlFor="appointment-treatment"
                    className="block text-xs font-semibold text-gray-700 mb-1.5"
                  >
                    Select Treatment
                  </label>

                  <select
                    id="appointment-treatment"
                    name="treatment"
                    required
                    value={appointmentTreatment}
                    onChange={(e) => setAppointmentTreatment(e.target.value)}
                    disabled={appointmentSending}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#456D30] focus:ring-2 focus:ring-[#456D30]/10 transition bg-white disabled:opacity-60"
                  >
                    <option value="" disabled>
                      Select Treatment
                    </option>

                    <optgroup label="Facial Aesthetics">
                      <option value="Buccal Fat Removal">Buccal Fat Removal</option>
                      <option value="Brow Lift">Brow Lift</option>
                      <option value="Dimple Creation">Dimple Creation</option>
                      <option value="Rhinoplasty">Rhinoplasty</option>
                    </optgroup>

                    <optgroup label="Body Contouring">
                      <option value="Liposuction">Liposuction</option>
                      <option value="Gynecomastia Surgery">Gynecomastia Surgery</option>
                      <option value="Tummy Tuck">Tummy Tuck</option>
                      <option value="Buttock Lift Surgery">Buttock Lift Surgery</option>
                      <option value="Thigh Lift Surgery">Thigh Lift Surgery</option>
                      <option value="Arm Lift Surgery">Arm Lift Surgery</option>
                    </optgroup>

                    <optgroup label="Breast Surgery">
                      <option value="Breast Augmentation">Breast Augmentation</option>
                      <option value="Breast Reduction">Breast Reduction</option>
                      <option value="Breast Lift">Breast Lift</option>
                    </optgroup>

                    <optgroup label="Other">
                      <option value="Varicose Veins Surgery">Varicose Veins Surgery</option>
                    </optgroup>
                  </select>
                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="appointment-message"
                    className="block text-xs font-semibold text-gray-700 mb-1.5"
                  >
                    Message
                  </label>

                  <textarea
                    id="appointment-message"
                    name="message"
                    rows={3}
                    placeholder="Tell us briefly about your concern..."
                    value={appointmentMessage}
                    onChange={(e) => setAppointmentMessage(e.target.value)}
                    disabled={appointmentSending}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none resize-none focus:border-[#456D30] focus:ring-2 focus:ring-[#456D30]/10 transition disabled:opacity-60"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={appointmentSending}
                  className="w-full bg-[#456D30] hover:bg-[#355822] text-white py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {appointmentSending ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending Request...</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4 text-[#D4AF37]" />
                      <span>Request Consultation</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* FOOTER NOTE */}
            <p className="text-[10px] text-gray-400 text-center mt-4">
              Our team will contact you to confirm your consultation.
            </p>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default App;