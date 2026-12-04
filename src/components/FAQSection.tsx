import React, { useState } from 'react';
import { faqItems } from '../data/siteData';
import { ChevronDown, Search, HelpCircle, PhoneCall } from 'lucide-react';

interface FAQSectionProps {
  onOpenAppointment: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenAppointment }) => {
  const [openId, setOpenId] = useState<string>('faq-1');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = faqItems.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs uppercase tracking-widest text-[#7CA44C] font-semibold bg-[#456D30]/10 px-3 py-1 rounded-full">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#161d1f]">
            Everything You Need To Know
          </h2>
          <p className="text-gray-600 text-sm">
            Honest, transparent answers about cosmetic surgery procedures, recovery, safety, and consultation protocols in Nashik.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative mb-8 max-w-md mx-auto">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search questions (e.g. recovery, cost, scars)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[#F9F8F3] border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#456D30]"
          />
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-[#F9F8F3] rounded-2xl border border-gray-200/80 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-serif text-base font-bold text-[#161d1f]">
                    {faq.question}
                  </span>
                  <div className={`w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0 text-[#456D30] transition-transform duration-200 ${isOpen ? 'rotate-180 bg-[#456D30] text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-700 leading-relaxed border-t border-gray-200/50 bg-white">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-12 text-center p-6 bg-[#456D30]/5 rounded-2xl border border-[#456D30]/20 space-y-2">
          <HelpCircle className="w-6 h-6 text-[#456D30] mx-auto" />
          <h3 className="font-serif text-lg font-bold text-[#161d1f]">
            Have a Specific Question for Dr. Kiran Nerkar?
          </h3>
          <p className="text-xs text-gray-600 max-w-md mx-auto">
            Schedule a confidential consultation or send us your inquiry directly.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenAppointment}
              className="inline-flex items-center gap-2 bg-[#456D30] text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-[#36671c] transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Ask Doctor Directly</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;