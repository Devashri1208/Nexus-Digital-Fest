import React, { useState } from 'react';
import { FAQS } from '../data/nexusData';
import { ChevronDown, HelpCircle, Search, MessageSquare } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-01', 'faq-02']);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFaq = (id: string) => {
    setOpenIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const filteredFaqs = FAQS.filter(faq => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q);
  });

  return (
    <section
      id="faq"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 digital-grid opacity-40 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/80 border border-cyan-400/40 text-[10px] font-mono text-cyan-300 uppercase tracking-[0.2em] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>SECTION 11 // DIRECT INTEL & GUIDELINES</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight uppercase">
            FREQUENTLY ASKED <span className="rgb-text">QUESTIONS</span>
          </h2>
          <p className="mt-3 text-xs font-mono text-neutral-400 uppercase tracking-widest">
            Official guidelines, participation criteria, and festival logistics for Nexus.
          </p>
        </div>

        {/* Quick FAQ Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search FAQs (e.g. eligibility, pass, venue, date)..."
            className="w-full pl-11 pr-4 py-3 bg-black border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 transition-colors"
          />
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-black/90 border-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.15)]'
                    : 'module-card'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-display font-bold text-white leading-snug uppercase tracking-wide">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 bg-cyan-400 text-black border-cyan-400'
                        : 'bg-black border-white/10 text-neutral-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm font-sans text-neutral-300 leading-relaxed border-t border-white/10">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
