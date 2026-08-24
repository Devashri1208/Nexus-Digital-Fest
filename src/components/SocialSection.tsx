import React from 'react';
import { Instagram, ArrowRight, Play, Sparkles, MessageCircle, Heart, Share2 } from 'lucide-react';

export const SocialSection: React.FC = () => {
  const socialCards = [
    {
      id: 'post-1',
      type: 'REEL',
      title: 'THE NEXUS SIGNAL TEASER',
      caption: 'When strategy meets the future. First visual transmission drops for BDS Nexus.',
      tag: '#NexusJaiHind',
      gradient: 'from-cyan-950/60 via-neutral-900 to-black',
    },
    {
      id: 'post-2',
      type: 'ANNOUNCEMENT',
      title: 'WHERE IDEAS CONNECT',
      caption: 'Five pillars. Infinite trajectories. Are you ready to compete, create, and learn?',
      tag: '#DigitalStrategy',
      gradient: 'from-blue-950/60 via-neutral-900 to-black',
    },
    {
      id: 'post-3',
      type: 'BTS & CULTURE',
      title: 'BEHIND THE CODE & DESIGN',
      caption: 'Student core orchestrating interactive festival installations in the BDS media lab.',
      tag: '#StudentLed',
      gradient: 'from-red-950/60 via-neutral-900 to-black',
    },
  ];

  return (
    <section
      id="social"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden"
    >
      {/* Background Dots */}
      <div className="absolute inset-0 digital-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-mono text-cyan-400 uppercase tracking-[0.2em] mb-3">
              <Instagram className="w-4 h-4 text-cyan-400" />
              <span>SECTION 12 // SOCIAL NETWORK MATRIX</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight uppercase">
              CONNECT ON <span className="rgb-text">INSTAGRAM</span>
            </h2>
          </div>
          
          <div>
            <a
              href="https://instagram.com/nexusjaihind"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-mono font-bold tracking-widest text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all uppercase"
            >
              <Instagram className="w-4 h-4" />
              <span>FOLLOW @NEXUSJAIHIND →</span>
            </a>
          </div>
        </div>

        {/* Social Feed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {socialCards.map((card) => (
            <div
              key={card.id}
              className="module-card p-6 flex flex-col justify-between group min-h-[300px]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 bg-black border border-white/10 text-[9px] font-mono text-cyan-400 font-bold uppercase tracking-widest">
                    {card.type}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-500">@nexusjaihind</span>
                </div>

                <div className="my-6 text-center">
                  <div className="w-14 h-14 bg-black border border-white/20 mx-auto flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400 transition-all shadow-[0_0_15px_rgba(0,255,255,0.2)]">
                    <Play className="w-5 h-5 fill-cyan-400 ml-0.5" />
                  </div>
                </div>

                <h3 className="text-lg font-display font-bold text-white mb-2 uppercase">
                  {card.title}
                </h3>
                <p className="text-xs font-sans text-neutral-300 line-clamp-2 mb-3">
                  {card.caption}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="text-cyan-400 font-semibold">{card.tag}</span>
                <div className="flex items-center gap-3 text-neutral-500">
                  <Heart className="w-3.5 h-3.5" />
                  <MessageCircle className="w-3.5 h-3.5" />
                  <Share2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Community Hub CTA */}
        <div className="text-center p-8 bg-black/80 border border-white/10">
          <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-2">
            OFFICIAL DIGITAL BROADCAST CHANNEL
          </p>
          <div className="text-xl sm:text-2xl font-display font-bold text-white mb-4 uppercase">
            JOIN THE NEXUS CONVERSATION
          </div>
          <a
            href="https://instagram.com/nexusjaihind"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 font-bold uppercase tracking-widest"
          >
            <span>DISCOVER OFFICIAL REELS & BROADCASTS AT @NEXUSJAIHIND</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
