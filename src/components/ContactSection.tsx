
import React, { useState } from 'react';
import { CLINIC_INFO } from '../data/siteData';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  Navigation,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  // --------------------------------------------------
  // FORM STATE
  // --------------------------------------------------

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  // --------------------------------------------------
  // SUBMISSION STATE
  // --------------------------------------------------

  const [sending, setSending] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [error, setError] = useState('');

  // --------------------------------------------------
  // API URL
  // --------------------------------------------------

  // Example:
  // VITE_API_URL=https://your-api-domain.com
  //
  // Local development:
  // VITE_API_URL=http://localhost:5000

  const API_URL = (
    import.meta.env.VITE_API_URL || 'http://localhost:5000'
  ).replace(/\/$/, '');
  
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
  
    if (sending) {
      return;
    }
  
    setError('');
  
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanMessage = message.trim();
  
    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
  
    if (!cleanPhone) {
      setError('Please enter your phone number.');
      return;
    }
  
    if (!cleanMessage) {
      setError('Please enter your message.');
      return;
    }
  
    setSending(true);
  
    try {
      console.log('Sending contact form to:', API_URL);
  
      const response = await fetch(
        `${API_URL}/api/contact`,
        {
          method: 'POST',
  
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
  
          body: JSON.stringify({
            name: cleanName,
            phone: cleanPhone,
            message: cleanMessage,
          }),
        }
      );
  
      const data = await response.json();
  
      console.log('API response:', data);
  
      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
          'Unable to submit your inquiry.'
        );
      }
  
      setFormSent(true);
  
      setName('');
      setPhone('');
      setMessage('');
  
    } catch (error) {
  
      console.error(
        'Contact form error:',
        error
      );
  
      if (error instanceof TypeError) {
  
        setError(
          'Unable to connect to the server. Please try again.'
        );
  
      } else if (error instanceof Error) {
  
        setError(error.message);
  
      } else {
  
        setError(
          'Unable to send your inquiry. Please try again.'
        );
      }
  
    } finally {
  
      setSending(false);
    }
  };


  // --------------------------------------------------
  // SEND ANOTHER MESSAGE
  // --------------------------------------------------

  const handleSendAnotherMessage = () => {
    setFormSent(false);
    setError('');
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <section
      id="contact-section"
      className="py-16 sm:py-24 bg-[#F9F8F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* =====================================================
            SECTION HEADER
        ====================================================== */}

        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">

          <span className="text-xs uppercase tracking-widest text-[#7CA44C] font-semibold bg-[#456D30]/10 px-3 py-1 rounded-full">
            CLINIC LOCATION & CONTACT
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#161d1f]">
            Visit Aakar Aesthetics Nashik
          </h2>

          <p className="text-gray-600 text-base">
            Conveniently located on College Road in the heart of Nashik.
            We welcome patients for private consultations and surgical care.
          </p>

        </div>

        {/* =====================================================
            MAIN GRID
        ====================================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* ===================================================
              CLINIC CONTACT DETAILS
          ==================================================== */}

          <div className="lg:col-span-5 space-y-6">

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">

              <h3 className="font-serif text-2xl font-bold text-[#161d1f] pb-3 border-b border-gray-100">
                Contact Information
              </h3>

              {/* ADDRESS */}

              <div className="flex items-start gap-4">

                <div className="w-10 h-10 rounded-xl bg-[#456D30]/10 text-[#456D30] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>

                <div>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                    Address
                  </h4>

                  <p className="text-xs text-gray-800 leading-relaxed font-medium">
                    {CLINIC_INFO.address}
                  </p>

                </div>

              </div>

              {/* PHONE */}

              <div className="flex items-start gap-4">

                <div className="w-10 h-10 rounded-xl bg-[#456D30]/10 text-[#456D30] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>

                <div>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                    Direct Phone
                  </h4>

                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="text-sm font-bold text-[#456D30] hover:underline"
                  >
                    {CLINIC_INFO.phone}
                  </a>

                </div>

              </div>

              {/* EMAIL */}

              <div className="flex items-start gap-4">

                <div className="w-10 h-10 rounded-xl bg-[#456D30]/10 text-[#456D30] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>

                <div>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                    Email Inquiry
                  </h4>

                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="text-xs text-gray-800 font-medium hover:underline"
                  >
                    {CLINIC_INFO.email}
                  </a>

                </div>

              </div>

              {/* WORKING HOURS */}

              <div className="flex items-start gap-4">

                <div className="w-10 h-10 rounded-xl bg-[#456D30]/10 text-[#456D30] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>

                <div>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                    OPD Consultation Hours
                  </h4>

                  <p className="text-xs text-gray-800 font-medium">
                    {CLINIC_INFO.hours}
                  </p>

                </div>

              </div>

              {/* DIRECT BUTTONS */}

              <div className="pt-2 flex flex-col sm:flex-row gap-3">

                {/* WHATSAPP */}

                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(
                    'Hello Aakar Aesthetics, I would like to inquire about a consultation.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-[#25D366] text-white py-3 rounded-xl font-medium text-xs flex items-center justify-center gap-2 hover:bg-[#20ba5a] transition-colors shadow-sm"
                >

                  <MessageCircle className="w-4 h-4" />

                  <span>
                    Chat on WhatsApp
                  </span>

                </a>

                {/* GOOGLE MAPS */}

                <a
                  href="https://maps.google.com/?q=College+Road+Nashik"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-white text-gray-800 border border-gray-300 py-3 rounded-xl font-medium text-xs flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
                >

                  <Navigation className="w-4 h-4 text-[#456D30]" />

                  <span>
                    Get Directions
                  </span>

                </a>

              </div>

            </div>

          </div>

          {/* ===================================================
              QUICK MESSAGE FORM
          ==================================================== */}

          <div className="lg:col-span-7">

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm">

              <h3 className="font-serif text-2xl font-bold text-[#161d1f] mb-2">
                Send a Direct Message
              </h3>

              <p className="text-xs text-gray-600 mb-6">
                Have a non-urgent query about a procedure? Fill out the
                form below and our medical team will respond promptly.
              </p>

              {/* =================================================
                  SUCCESS MESSAGE
              ================================================== */}

              {formSent ? (

                <div className="p-8 text-center bg-[#456D30]/10 rounded-2xl border border-[#456D30]/20 space-y-3">

                  <CheckCircle2 className="w-12 h-12 text-[#456D30] mx-auto" />

                  <h4 className="font-serif text-xl font-bold text-[#456D30]">
                    Message Sent Successfully
                  </h4>

                  <p className="text-xs text-gray-700">
                    Thank you, our clinic manager will get back to you shortly.
                  </p>

                  <button
                    type="button"
                    onClick={handleSendAnotherMessage}
                    className="text-xs font-bold text-[#456D30] underline pt-2"
                  >
                    Send Another Message
                  </button>

                </div>

              ) : (

                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >

                  {/* =================================================
                      ERROR MESSAGE
                  ================================================== */}

                  {error && (

                    <div
                      className="
                        p-3
                        rounded-xl
                        bg-red-50
                        border
                        border-red-200
                        text-red-700
                        text-xs
                      "
                      role="alert"
                    >
                      {error}
                    </div>

                  )}

                  {/* NAME */}

                  <div>

                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-gray-700 mb-1"
                    >
                      Your Name *
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={sending}
                      className="
                        w-full
                        px-3.5
                        py-2.5
                        bg-[#F9F8F3]
                        border
                        border-gray-200
                        rounded-xl
                        text-xs
                        focus:outline-none
                        focus:ring-2
                        focus:ring-[#456D30]
                        disabled:opacity-60
                      "
                    />

                  </div>

                  {/* PHONE */}

                  <div>

                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-gray-700 mb-1"
                    >
                      Phone Number *
                    </label>

                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+91 98220 XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={sending}
                      className="
                        w-full
                        px-3.5
                        py-2.5
                        bg-[#F9F8F3]
                        border
                        border-gray-200
                        rounded-xl
                        text-xs
                        focus:outline-none
                        focus:ring-2
                        focus:ring-[#456D30]
                        disabled:opacity-60
                      "
                    />

                  </div>

                  {/* MESSAGE */}

                  <div>

                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-gray-700 mb-1"
                    >
                      Your Message or Query *
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="How can Dr. Kiran Nerkar assist you today?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      disabled={sending}
                      className="
                        w-full
                        p-3.5
                        bg-[#F9F8F3]
                        border
                        border-gray-200
                        rounded-xl
                        text-xs
                        focus:outline-none
                        focus:ring-2
                        focus:ring-[#456D30]
                        disabled:opacity-60
                      "
                    />

                  </div>

                  {/* SUBMIT BUTTON */}

                  <button
                    type="submit"
                    disabled={sending}
                    className="
                      w-full
                      bg-[#456D30]
                      text-white
                      py-3.5
                      rounded-xl
                      font-medium
                      text-xs
                      hover:bg-[#36671c]
                      transition-colors
                      shadow-md
                      flex
                      items-center
                      justify-center
                      gap-2
                      disabled:opacity-60
                      disabled:cursor-not-allowed
                    "
                  >

                    {sending ? (

                      <>
                        <span
                          className="
                            w-3.5
                            h-3.5
                            border-2
                            border-white/30
                            border-t-white
                            rounded-full
                            animate-spin
                          "
                        />

                        <span>
                          Sending...
                        </span>
                      </>

                    ) : (

                      <>
                        <Send className="w-3.5 h-3.5 text-[#D4AF37]" />

                        <span>
                          Submit Inquiry
                        </span>
                      </>

                    )}

                  </button>

                </form>

              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;

