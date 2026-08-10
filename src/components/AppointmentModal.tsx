import React, { useState } from 'react';
import { CLINIC_INFO, treatmentsData } from '../data/siteData';
import { AppointmentFormData } from '../types';
import { X, Calendar, Clock, User, Phone, Mail, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTreatmentTitle?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  selectedTreatmentTitle = ''
}) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    email: '',
    treatment: selectedTreatmentTitle || 'Abdominoplasty (Tummy Tuck)',
    preferredDate: '',
    preferredTime: '11:00 AM',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#F9F8F3] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#456D30]/20 relative">
        {/* Header */}
        <div className="bg-[#456D30] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-1.5 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-1.5 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-semibold px-3 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Private & Confidential Consultation</span>
          </div>
          <h2 className="font-serif text-2xl font-bold">Book Your Aesthetic Consultation</h2>
          <p className="text-white/80 text-xs mt-1">
            With Dr. Kiran Nerkar (M.Ch. Plastic Surgery) at Aakar Aesthetics, Nashik
          </p>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-[#456D30]/10 text-[#456D30] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#456D30]">Consultation Request Received!</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Thank you, <strong className="text-gray-900">{formData.fullName}</strong>. Our clinical coordinator from Aakar Aesthetics will contact you at <strong className="text-gray-900">{formData.phone}</strong> within 2 hours to confirm your appointment time with Dr. Kiran Nerkar.
            </p>

            <div className="bg-white p-4 rounded-xl border border-gray-200 text-left text-xs space-y-1.5 text-gray-600 my-4">
              <div className="flex justify-between">
                <span>Selected Procedure:</span>
                <span className="font-semibold text-gray-900">{formData.treatment}</span>
              </div>
              <div className="flex justify-between">
                <span>Preferred Date & Time:</span>
                <span className="font-semibold text-gray-900">{formData.preferredDate || 'Earliest Slot'} at {formData.preferredTime}</span>
              </div>
              <div className="flex justify-between">
                <span>Clinic Location:</span>
                <span className="font-semibold text-gray-900">College Road, Nashik</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hello%20Aakar%20Aesthetics,%20I%20just%20submitted%20a%20consultation%20request%20for%20${encodeURIComponent(formData.treatment)}.`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#25D366] text-white py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 shadow-sm hover:bg-[#20ba5a] transition-colors"
              >
                <span>Instant Confirmation via WhatsApp</span>
              </a>
              <button
                onClick={handleReset}
                className="w-full bg-gray-200 text-gray-800 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-300 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Full Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Ananya Sharma"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#456D30]"
                />
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 98220 XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#456D30]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    placeholder="patient@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#456D30]"
                  />
                </div>
              </div>
            </div>

            {/* Procedure of Interest */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Procedure of Interest *</label>
              <select
                value={formData.treatment}
                onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#456D30]"
              >
                {treatmentsData.map((t) => (
                  <option key={t.id} value={t.title}>
                    {t.title}
                  </option>
                ))}
                <option value="General Cosmetic Surgery Consultation">General Cosmetic Surgery Consultation</option>
                <option value="Non-Surgical Rejuvenation">Non-Surgical Rejuvenation</option>
                <option value="Reconstructive Surgery Inquiry">Reconstructive Surgery Inquiry</option>
              </select>
            </div>

            {/* Date & Time Slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Preferred Date</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#456D30]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Time Preference</label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#456D30]"
                  >
                    <option value="11:00 AM">Morning (10:30 AM - 1:00 PM)</option>
                    <option value="3:00 PM">Afternoon (2:00 PM - 5:00 PM)</option>
                    <option value="6:00 PM">Evening (5:00 PM - 7:30 PM)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Notes / Questions (Optional)</label>
              <textarea
                rows={2}
                placeholder="Briefly describe your cosmetic goals or questions..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full p-3 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#456D30]"
              />
            </div>

            <div className="flex items-center gap-2 text-[11px] text-gray-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#456D30] shrink-0" />
              <span>Your medical details are strictly confidential under doctor-patient privilege.</span>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#456D30] text-white py-3 rounded-xl font-medium text-sm hover:bg-[#36671c] transition-all shadow-md"
              >
                Confirm Consultation Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
