import React, { useState } from 'react';
import { treatmentsData } from '../data/siteData';
import { useNavigate } from 'react-router-dom';
import { Treatment, TreatmentCategory } from '../types';
import { TreatmentDetailModal } from './TreatmentDetailModal';
import { Sparkles, Clock, ShieldCheck, ArrowRight, Eye, Calendar } from 'lucide-react';

interface TreatmentsSectionProps {
  onOpenAppointmentWithTreatment: (treatmentTitle: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  onOpenAppointmentWithTreatment
}) => {
    const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);

  const categories: { id: TreatmentCategory; label: string }[] = [
    { id: 'all', label: 'All Procedures' },
    { id: 'body', label: 'Body Contouring' },
    { id: 'breast', label: 'Breast Surgery' },
    { id: 'face', label: 'Facial Aesthetics' },
    { id: 'reconstructive', label: 'Reconstructive' }
  ];

  const filteredTreatments = activeCategory === 'all'
    ? treatmentsData
    : treatmentsData.filter((t) => t.category === activeCategory);

  return (
    <section id="treatments-section" className="py-16 sm:py-24 bg-[#F9F8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#7CA44C] font-semibold bg-[#456D30]/10 px-3 py-1 rounded-full">
            CLINICAL PROCEDURES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#161d1f]">
            Surgical & Aesthetic Expertise
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Tailored plastic surgery solutions executed with micro-surgical precision and personalized anatomical planning in Nashik.
          </p>

          {/* Filter Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-[#456D30] text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Procedures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTreatments.map((treatment) => (
            <div
              key={treatment.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Image Header */}
              <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                {/* <img
                  src={treatment.image}
                  alt={treatment.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                /> */}
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] uppercase font-semibold tracking-wider bg-[#456D30]/90 text-white px-3 py-1 rounded-full backdrop-blur-xs">
                    {treatment.category}
                  </span>
                </div>

                {/* Title Overlay */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif text-xl font-bold">{treatment.title}</h3>
                  <p className="text-xs text-white/80 line-clamp-1">{treatment.subtitle}</p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                  {treatment.description}
                </p>

                {/* Key Metrics Badges */}
                <div className="flex items-center gap-3 text-[11px] text-gray-700 pt-2 border-t border-gray-100">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#456D30]" />
                    <span>{treatment.duration}</span>
                  </div>
                  <span className="text-gray-300">•</span>
                  <div className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{treatment.recovery}</span>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-2 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedTreatment(treatment)}
                    className="w-full py-2.5 px-3 bg-[#F9F8F3] hover:bg-gray-100 text-[#161d1f] rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-gray-200"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#456D30]" />
                    <span>Learn More</span>
                  </button>

                  <button
                   onClick={() => {
  navigate('/contact');
  setTimeout(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, 100);
}}
                    className="w-full py-2.5 px-3 bg-[#456D30] hover:bg-[#36671c] text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Book Surgery</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <TreatmentDetailModal
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
        onBookTreatment={onOpenAppointmentWithTreatment}
      />
    </section>
  );
};

export default TreatmentsSection;