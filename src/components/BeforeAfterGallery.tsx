import React, { useState } from 'react';
import { beforeAfterCases } from '../data/siteData';
import SEO from "../components/SEO";
import { BeforeAfterCase } from '../types';
import { CheckCircle2, Clock, Sparkles, SlidersHorizontal, Calendar, ArrowRight } from 'lucide-react';

interface BeforeAfterGalleryProps {
  onOpenAppointmentWithTreatment: (treatmentTitle: string) => void;
}

export const BeforeAfterGallery: React.FC<BeforeAfterGalleryProps> = ({
  onOpenAppointmentWithTreatment
}) => {
  const [selectedCase, setSelectedCase] = useState<BeforeAfterCase>(beforeAfterCases[0]);
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  return (

    <section id="cases-section" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#7CA44C] font-semibold bg-[#456D30]/10 px-3 py-1 rounded-full">
            CLINICAL CASE STUDIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#161d1f]">
            Surgical Transformations
          </h2>
          <p className="text-gray-600 text-base">
            Authentic before & after clinical outcomes illustrating Dr. Kiran Nerkar's meticulous surgical planning and refined artistic aesthetics.
          </p>
        </div>

        {/* Case Selection Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {beforeAfterCases.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setSelectedCase(c);
                setSliderPosition(50);
              }}
              className={`px-5 py-3 rounded-2xl text-xs font-semibold transition-all duration-200 border text-left ${
                selectedCase.id === c.id
                  ? 'bg-[#456D30] text-white border-[#456D30] shadow-md'
                  : 'bg-[#F9F8F3] text-gray-800 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <span className="block">{c.title}</span>
              <span className={`text-[10px] block font-normal mt-0.5 ${selectedCase.id === c.id ? 'text-white/80' : 'text-gray-500'}`}>
                {c.procedure}
              </span>
            </button>
          ))}
        </div>

        {/* Interactive Comparison Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F9F8F3] p-6 sm:p-8 rounded-3xl border border-gray-200">
          
          {/* Comparison Image Container */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-2 border-white select-none">
              
              {/* After Image (Full background layer) */}
              <img
                src={selectedCase.afterImage}
                alt="After Procedure Outcome"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <span className="absolute bottom-3 right-3 bg-black/60 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full backdrop-blur-md">
                POST-OP ({selectedCase.timeframe})
              </span>

              {/* Before Image (Clipped layer) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white shadow-2xl"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={selectedCase.beforeImage}
                  alt="Before Procedure Initial State"
                  className="absolute inset-0 w-full h-full object-cover object-center max-w-none"
                  style={{ width: '100%', height: '100%' }}
                />
                <span className="absolute bottom-3 left-3 bg-[#456D30]/80 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full backdrop-blur-md">
                  PRE-OP INITIAL
                </span>
              </div>

              {/* Interactive Slider Input */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                aria-label="Before and After Comparison Slider"
              />

              {/* Slider Line Indicator Handle */}
              <div
                className="absolute top-0 bottom-0 pointer-events-none z-20 flex items-center justify-center"
                style={{ left: `calc(${sliderPosition}% - 16px)` }}
              >
                <div className="w-8 h-8 rounded-full bg-white shadow-xl text-[#456D30] flex items-center justify-center border-2 border-[#456D30]">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
              </div>

            </div>

            <p className="text-center text-xs text-gray-500 italic">
              👈 Drag or click across the image to compare Pre-Op vs Post-Op results 👉
            </p>
          </div>

          {/* Case Narrative & Key Outcomes */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-[10px] uppercase font-semibold text-[#456D30] tracking-widest block mb-1">
                CASE STUDY OVERVIEW
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#161d1f]">{selectedCase.title}</h3>
              <p className="text-xs font-semibold text-gray-500 mt-0.5">
                {selectedCase.procedure} • Patient Age: {selectedCase.age}
              </p>
            </div>

            <p className="text-sm text-gray-700 leading-relaxed bg-white p-4 rounded-xl border border-gray-200">
              {selectedCase.description}
            </p>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-2">Key Clinical Outcomes</h4>
              <div className="space-y-2">
                {selectedCase.keyOutcomes.map((outcome, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-gray-800">
                    <CheckCircle2 className="w-4 h-4 text-[#456D30] shrink-0" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              {/* <button
                onClick={() => onOpenAppointmentWithTreatment(selectedCase.procedure)}
                className="w-full bg-[#456D30] text-white py-3.5 rounded-xl text-sm font-medium hover:bg-[#36671c] transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <span>Consult Dr. Nerkar for Similar Procedure</span>
              </button> */}
            </div>

          </div>

        </div>

      </div>
    </section>
   
  );
};

export default BeforeAfterGallery;