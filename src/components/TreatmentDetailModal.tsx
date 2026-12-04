import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Treatment } from '../types';
import { X, Clock, ShieldCheck, Sparkles, CheckCircle2, UserCheck, Calendar, AlertCircle } from 'lucide-react';

interface TreatmentDetailModalProps {
  treatment: Treatment | null;
  onClose: () => void;
  onBookTreatment: (title: string) => void;
}

export const TreatmentDetailModal: React.FC<TreatmentDetailModalProps> = ({
  
  treatment,
  onClose,
  onBookTreatment
}) => {

    // Add this line
  const navigate = useNavigate();
  if (!treatment) return null;
  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#F9F8F3] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#456D30]/20 relative">
        {/* Top Hero Image Banner */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden">
          <img
            src={treatment.image}
            alt={treatment.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161d1f] via-[#161d1f]/40 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 backdrop-blur-md transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
              {treatment.category.toUpperCase()} SURGERY
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-2">{treatment.title}</h2>
            <p className="text-xs sm:text-sm text-white/90">{treatment.subtitle}</p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          
          {/* Procedure Metrics Bar */}
          <div className="grid grid-cols-3 gap-3 bg-white p-4 rounded-2xl border border-gray-200 text-center shadow-xs">
            <div>
              <Clock className="w-4 h-4 text-[#456D30] mx-auto mb-1" />
              <span className="block text-[10px] uppercase text-gray-500">Duration</span>
              <span className="text-xs font-bold text-gray-900">{treatment.duration}</span>
            </div>
            <div>
              <ShieldCheck className="w-4 h-4 text-[#456D30] mx-auto mb-1" />
              <span className="block text-[10px] uppercase text-gray-500">Anesthesia</span>
              <span className="text-xs font-bold text-gray-900">{treatment.anesthesia}</span>
            </div>
            <div>
              <Sparkles className="w-4 h-4 text-[#456D30] mx-auto mb-1" />
              <span className="block text-[10px] uppercase text-gray-500">Recovery</span>
              <span className="text-xs font-bold text-gray-900">{treatment.recovery}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-serif text-lg font-bold text-[#161d1f] mb-2">Procedure Overview</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{treatment.description}</p>
          </div>

          {/* Key Surgical Highlights */}
          <div>
            <h3 className="font-serif text-lg font-bold text-[#161d1f] mb-3">Surgical Highlights & Technique</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {treatment.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-gray-800 bg-white p-3 rounded-xl border border-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ideal Candidate */}
          <div>
            <h3 className="font-serif text-lg font-bold text-[#161d1f] mb-3">Ideal Candidate Profile</h3>
            <div className="space-y-2">
              {treatment.idealCandidate.map((cand, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100">
                  <UserCheck className="w-4 h-4 text-[#456D30] shrink-0" />
                  <span>{cand}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
         onClick={() => {
            onClose();

            navigate("/contact", {
              state: { treatment: treatment.title }
            });

            window.scrollTo({
              top: 0,
              behavior: "smooth"
            });
          }}
            
              className="flex-1 bg-[#456D30] text-white py-3.5 rounded-xl font-medium text-sm hover:bg-[#36671c] transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-[#D4AF37]" />
              <span>Book Consultation for {treatment.title}</span>
            </button>

            <button
              onClick={onClose}
              className="px-6 py-3.5 bg-gray-200 text-gray-800 rounded-xl text-sm font-medium hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
