import React from 'react';
import { NexusLogo } from './NexusLogo';
import { Instagram, Mail, MapPin, ArrowUp, Terminal, Shield, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'HOME', id: 'home' },
    { label: 'ABOUT', id: 'about' },
    { label: 'ECOSYSTEM', id: 'ecosystem' },
    { label: 'DISCOVER', id: 'discovery' },
    { label: 'EVENTS', id: 'events' },
    { label: 'PASSES', id: 'passes' },
    { label: 'ARCHIVES', id: 'archives' },
    { label: 'SPONSORS', id: 'sponsors' },
    { label: 'FAQ', id: 'faq' },
    { label: 'CONTACT', id: 'contact' },
  ];

  return (
    <footer
      id="nexus-footer"
      className="relative bg-[#050505] border-t border-white/10 pt-16 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <NexusLogo size="md" onClick={scrollToTop} />
            <p className="text-xs font-sans text-neutral-400 max-w-sm leading-relaxed mt-2">
              NEXUS — Where Ideas Connect. A student-led digital initiative of the Bachelor of Digital Strategy (BDS) programme at Jai Hind College, Mumbai.
            </p>
            <div className="text-[10px] font-mono text-cyan-400/80 flex items-center gap-2 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>JAI HIND COLLEGE (AUTONOMOUS), CHURCHGATE, MUMBAI</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4">
            <div className="text-xs font-mono text-white uppercase tracking-[0.2em] mb-4 font-bold">
              NAVIGATION MATRIX
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className="text-left text-neutral-400 hover:text-cyan-300 transition-colors py-1 uppercase tracking-wider"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Connect & Social */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-white uppercase tracking-[0.2em] mb-4 font-bold">
                CONNECT WITH NEXUS
              </div>
              <div className="space-y-2.5 text-xs font-mono">
                <a
                  href="https://instagram.com/nexusjaihind"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@nexusjaihind</span>
                </a>
                <div className="text-neutral-400 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>nexus.bds@jaihind.edu.in [TBC]</span>
                </div>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-6 inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-cyan-400 transition-colors uppercase tracking-widest"
            >
              <ArrowUp className="w-4 h-4" />
              <span>RETURN TO TOP</span>
            </button>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {new Date().getFullYear()} NEXUS — JAI HIND DIGITAL NEXUS.</span>
            <span>•</span>
            <span className="text-cyan-400">A BDS INITIATIVE</span>
          </div>

          <div className="flex items-center gap-4 text-neutral-500">
            <span>DESIGNED BY BDS DIGITAL COLLECTIVE</span>
            <span>•</span>
            <span className="text-neutral-400">SYS.STATUS: OPERATIONAL</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
