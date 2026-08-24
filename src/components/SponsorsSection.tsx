import React from 'react';
import { SPONSOR_TIERS } from '../data/nexusData';
import { ShieldCheck, Sparkles, Mail, ArrowUpRight, Handshake } from 'lucide-react';

interface SponsorsSectionProps {
  onContactClick: () => void;
}

export const SponsorsSection: React.FC<SponsorsSectionProps> = ({ onContactClick }) => {
  return (
    <section
      id="sponsors"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden"
    >
      {/* Background Dots */}
      <div className="absolute inset-0 digital-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-mono text-cyan-400 uppercase tracking-[0.2em] mb-3">
              <span className="w-2 h-[1px] bg-cyan-400" />
              <span>SECTION 08 // INDUSTRY SYNERGY</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight uppercase">
              CONNECTED <span className="rgb-text">WITH</span>
            </h2>
          </div>
          <div className="max-w-md text-xs font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">
            Collaborating with leading technology pioneers, creative media brands, and growth agencies.
          </div>
        </div>

        {/* Sponsor Tier Matrix */}
        <div className="space-y-10">
          {SPONSOR_TIERS.map((tier) => (
            <div
              key={tier.tierName}
              className="module-card p-8 backdrop-blur-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-white/10">
                <div>
                  <span className="text-[9px] font-mono px-2.5 py-0.5 bg-black border border-cyan-400/40 text-cyan-300 font-bold uppercase tracking-widest">
                    {tier.badge}
                  </span>
                  <h3 className="text-2xl font-display font-bold text-white mt-2 uppercase tracking-wide">
                    {tier.tierName}
                  </h3>
                </div>
                <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                  {tier.description}
                </div>
              </div>

              {/* Partner Card Grid */}
              <div className={`grid gap-4 ${
                tier.partners.length === 1 ? 'grid-cols-1 max-w-xl' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              }`}>
                {tier.partners.map((partner) => (
                  <div
                    key={partner.id}
                    className="p-6 bg-black border border-white/10 flex flex-col justify-between hover:border-cyan-400/50 transition-colors"
                  >
                    <div>
                      <div className="text-[10px] font-mono text-cyan-400 font-semibold uppercase tracking-widest mb-2">
                        {partner.category}
                      </div>
                      <div className="text-lg font-display font-bold text-white mb-1 uppercase">
                        {partner.name}
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                      <span>STATUS:</span>
                      <span className="text-red-400 font-semibold uppercase tracking-widest">{partner.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Partnership Call to Action */}
        <div className="mt-12 p-8 bg-black/80 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-400 uppercase tracking-[0.2em] mb-2">
              <Handshake className="w-4 h-4 text-cyan-400" />
              <span>BECOME AN INDUSTRY ALLY</span>
            </div>
            <h4 className="text-2xl font-display font-bold text-white mb-1 uppercase">
              PARTNER WITH JAI HIND DIGITAL NEXUS
            </h4>
            <p className="text-xs sm:text-sm font-sans text-neutral-400 max-w-xl">
              Connect your brand with 1,500+ ambitious student digital strategists, creators, marketers, and developers across Mumbai.
            </p>
          </div>

          <button
            id="sponsor-connect-btn"
            onClick={onContactClick}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-mono font-bold tracking-widest text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all whitespace-nowrap uppercase"
          >
            <span>DISCUSS PARTNERSHIP</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
