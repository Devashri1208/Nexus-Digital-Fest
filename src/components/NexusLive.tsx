import React from 'react';
import { ArrowUpRight, Instagram, Sparkles, Calendar, FileText } from 'lucide-react';

interface NexusLiveProps {
  onActionClick?: (url: string) => void;
}

export const NexusLive: React.FC<NexusLiveProps> = () => {
  const updates = [
    {
      step: '01',
      badge: 'NOW LIVE',
      badgeColor: 'border-cyan-400/40 text-cyan-300 bg-cyan-500/10',
      dotColor: 'bg-cyan-400',
      title: 'Nexus Digital Hub is officially live.',
      description: 'Explore upcoming events, announcements, and opportunities.',
      icon: Sparkles,
    },
    {
      step: '02',
      badge: 'COMING SOON',
      badgeColor: 'border-blue-400/40 text-blue-300 bg-blue-500/10',
      dotColor: 'bg-blue-400',
      title: 'Event registrations & reveals',
      description: 'Stay tuned as we announce upcoming Nexus events and participation details.',
      icon: Calendar,
    },
    {
      step: '03',
      badge: 'UP NEXT',
      badgeColor: 'border-red-400/40 text-red-300 bg-red-500/10',
      dotColor: 'bg-red-400',
      title: 'Event guidelines & participation details',
      description: 'Rules, passes, and registration information will be released soon.',
      icon: FileText,
    },
  ];

  return (
    <section
      id="live"
      className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 digital-grid opacity-30 pointer-events-none" />
      <div className="absolute -top-32 right-1/4 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-neutral-400 mb-3">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-cyan-400 font-semibold">FESTIVAL UPDATES</span>
              <span className="w-6 h-[1px] bg-white/20" />
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight uppercase leading-tight">
              NEXUS <span className="rgb-text">LIVE</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-base sm:text-lg font-display font-medium text-neutral-200 uppercase tracking-wide">
              What's happening at Nexus
            </p>
            <p className="text-xs font-mono text-neutral-400 mt-1 uppercase tracking-widest">
              Official announcements & timeline highlights
            </p>
          </div>
        </div>

        {/* Updates Grid + Social CTA Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: 3 Live Updates */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {updates.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative p-6 sm:p-7 bg-black/60 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
                >
                  {/* Subtle hover top border line */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs border text-[10px] font-mono font-bold tracking-widest uppercase ${item.badgeColor}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${item.dotColor} animate-pulse`} />
                          {item.badge}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-white/30 tracking-widest">
                        {item.step}
                      </span>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="hidden sm:flex w-10 h-10 rounded-sm bg-white/[0.03] border border-white/10 items-center justify-center text-neutral-400 group-hover:text-cyan-400 group-hover:border-cyan-400/40 transition-colors shrink-0 mt-0.5">
                        <IconComponent className="w-5 h-5" />
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-lg sm:text-xl font-display font-bold text-white group-hover:text-neutral-100 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-sans text-neutral-300 font-light leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Follow Nexus Social CTA Card */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="p-7 sm:p-8 bg-black/80 border border-white/15 relative overflow-hidden flex flex-col justify-between h-full backdrop-blur-xl group">
              {/* Subtle Decorative Gradient Backing */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-transparent blur-2xl pointer-events-none" />
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

              <div>
                <div className="w-12 h-12 rounded-sm bg-white/[0.05] border border-white/10 flex items-center justify-center text-cyan-400 mb-6 group-hover:border-cyan-400/50 transition-colors">
                  <Instagram className="w-6 h-6" />
                </div>

                <div className="text-xs font-mono text-cyan-400 uppercase tracking-[0.2em] mb-2 font-medium">
                  OFFICIAL CHANNELS
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight uppercase mb-4">
                  FOLLOW NEXUS
                </h3>

                <p className="text-xs sm:text-sm font-sans text-neutral-300 font-light leading-relaxed mb-8">
                  For official announcements, event reveals, and registration updates, follow the official Nexus Instagram.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10">
                <a
                  href="https://instagram.com/nexusjaihind"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 text-xs font-mono font-bold tracking-widest text-black uppercase bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all duration-200"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@NEXUSJAIHIND</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

