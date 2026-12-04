import React, { useState } from 'react';
import { PageView } from '../types';
import SEO from "../components/SEO";
import { CLINIC_INFO } from '../data/siteData';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  Calendar, 
  ChevronRight, 
  MessageSquare,
  Building2,
  ShieldCheck,
  Award
} from 'lucide-react';

interface FullContactPageProps {
  setActivePage: (page: PageView) => void;
}

export const FullContactPage: React.FC<FullContactPageProps> = ({ setActivePage }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    treatment: 'Facial Aesthetics / Buccal Fat',
    preferredDate: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>  
     <SEO page="contact" />

    <div className="bg-[#F9F8F3] min-h-screen text-gray-800 pb-16">
      
      {/* Hero Banner Header */}
      <section className="relative bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f] text-white pt-16 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-medium tracking-wider uppercase mb-6">
            <button onClick={() => setActivePage('home')} className="hover:underline">Home</button>
            <ChevronRight className="w-3 h-3 text-white/40" />
            <span className="text-white/80">Contact Us</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#456D30]/30 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold">
              <Building2 className="w-4 h-4" />
              <span>Aakar Aesthetics Clinic • Nashik</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Get in Touch with Our <span className="text-[#D4AF37] italic">Surgical Team</span>
            </h1>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
              Have questions regarding a procedure or wish to schedule a confidential consultation with Dr. Kiran Nerkar? Reach out to us via phone, email, or by filling out the consultation form below.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Contact Details & Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-xl space-y-6">
              <h2 className="font-serif text-2xl font-bold text-gray-900 border-b border-gray-100 pb-3">
                Clinic Location & Info
              </h2>

              <div className="space-y-5 text-xs sm:text-sm text-gray-700">
                
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#456D30]/10 text-[#456D30] shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-0.5">Address</h3>
                    <p className="text-gray-600 leading-relaxed">{CLINIC_INFO.address}</p>
                    <p className="text-[11px] text-[#456D30] font-semibold mt-1">Landmark: Sai Square Commercial Complex, Mumbai Naka</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#456D30]/10 text-[#456D30] shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-0.5">Phone & Helpline</h3>
                    <p className="text-gray-600"><a href={`tel:${CLINIC_INFO.phone}`} className="hover:underline text-[#456D30] font-medium">{CLINIC_INFO.phone}</a></p>
                   
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#456D30]/10 text-[#456D30] shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-0.5">Email</h3>
                    <a href={`mailto:${CLINIC_INFO.email}`} className="text-gray-600 hover:underline text-[#456D30] font-medium">
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#456D30]/10 text-[#456D30] shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-0.5">Consultation Timings</h3>
                    <p className="text-gray-600">Monday – Saturday: 9:00 AM – 8:00 PM</p>
                    <p className="text-gray-500 text-[11px]">Sunday: Emergency / Prior Appointment Only</p>
                  </div>
                </div>

              </div>

              {/* Quick Action Buttons */}
              <div className="pt-2 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="flex-1 bg-[#456D30] hover:bg-[#36671c] text-white py-3 rounded-xl text-xs font-semibold text-center transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>Call Us Now</span>
                </a>
                <a
                  href="https://wa.me/919890844400?text=Hello%20Aakar%20Aesthetics,%20I%20would%20like%20to%20book%20a%20consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] hover:bg-[#1ebf58] text-white py-3 rounded-xl text-xs font-semibold text-center transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>

            </div>

            {/* Directions & Privacy Guarantee Box */}
            {/* <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md space-y-3">
              <div className="flex items-center gap-2 text-[#456D30] font-bold text-sm">
                <ShieldCheck className="w-5 h-5" />
                <span>Strict Patient Privacy Guarantee</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                All consultations, medical queries, and procedure discussions remain 100% confidential under medical doctor-patient privilege standards.
              </p>
            </div> */}

          </div>

          {/* Consultation Booking / Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-xl space-y-6">
              
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#456D30]">Online Inquiry</span>
                <h2 className="font-serif text-2xl font-bold text-gray-900 mt-1">
                  Schedule a Personal Consultation
                </h2>
                <p className="text-xs text-gray-600 mt-1">
                  Fill out the details below and our clinic desk will contact you within 2 business hours.
                </p>
              </div>

              {submitted ? (
                <div className="bg-[#456D30]/10 border border-[#456D30]/30 rounded-2xl p-8 text-center space-y-4">
                  <div className="w-12 h-12 bg-[#456D30] text-white rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-gray-900">Inquiry Received Successfully!</h3>
                  <p className="text-xs sm:text-sm text-gray-700 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.fullName}</strong>. Our consultation manager at Aakar Aesthetics will contact you shortly on <strong>{formData.phone}</strong> to confirm your appointment time with Dr. Kiran Nerkar.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        phone: '',
                        email: '',
                        treatment: 'Facial Aesthetics / Buccal Fat',
                        preferredDate: '',
                        message: ''
                      });
                    }}
                    className="bg-[#456D30] text-white px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-[#36671c] transition-all"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Your Full Name *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#456D30] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile / Phone Number *</label>
                      <input 
                        type="tel" 
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#456D30] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#456D30] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Procedure / Treatment Interest</label>
                      <select
                        value={formData.treatment}
                        onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#456D30] focus:outline-none bg-white"
                      >
                        <option value="Buccal Fat Pad Reduction">Buccal Fat Pad Reduction</option>
                        <option value="Rhinoplasty (Nose Reshaping)">Rhinoplasty (Nose Reshaping)</option>
                        <option value="Liposuction & Body Contouring">Liposuction & Body Contouring</option>
                        <option value="Tummy Tuck (Abdominoplasty)">Tummy Tuck (Abdominoplasty)</option>
                        <option value="Gynecomastia (Male Chest)">Gynecomastia (Male Chest)</option>
                        <option value="Breast Augmentation / Reduction">Breast Augmentation / Reduction</option>
                        <option value="Reconstructive Surgery">Reconstructive Surgery</option>
                        <option value="General Consultation">General Consultation</option>
                      </select>
                    </div>
                  </div>

                  {/* <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred Consultation Date</label>
                    <input 
                      type="date" 
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#456D30] focus:outline-none"
                    />
                  </div> */}

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Message / Medical Notes</label>
                    <textarea 
                      rows={4}
                      placeholder="Please mention any specific questions or preferred consultation time..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#456D30] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#456D30] hover:bg-[#36671c] text-white py-3.5 rounded-xl font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-[#D4AF37]" />
                    <span>Submit Consultation Request</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* Map Preview Location Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md p-6 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <h3 className="font-serif font-bold text-lg text-gray-900">
                Find Aakar Aesthetics in Nashik
              </h3>

              <p className="text-xs text-gray-600">
                Sai Square Commercial Complex, Mumbai Naka,
                Matoshree Nagar, Nashik - 422001
              </p>
            </div>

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


          {/* Google Map */}
          <div className="mt-5 overflow-hidden rounded-2xl border border-gray-200 shadow-sm">

            <iframe
              title="Aakar Aesthetics Location - Nashik"
              src="https://www.google.com/maps?q=Aakar%20Aesthetics%20Sai%20Square%20Mumbai%20Naka%20Nashik&output=embed"
              width="100%"
              height="400"
              style={{
                border: 0
              }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

          
        </div>
      </section>

    </div>
    </> 
  );
};
export default FullContactPage;