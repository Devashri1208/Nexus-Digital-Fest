import React, { useState, useEffect } from 'react';
import { NexusLogo } from './NexusLogo';
import { Menu, X, ArrowUpRight, Terminal, Radio } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'about', 'ecosystem', 'discovery', 'events', 'live', 'passes', 'people', 'sponsors', 'archives', 'faq', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#home', id: 'home' },
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'ECOSYSTEM', href: '#ecosystem', id: 'ecosystem' },
    { label: 'EVENTS', href: '#events', id: 'events' },
    { label: 'PASSES', href: '#passes', id: 'passes' },
    { label: 'ARCHIVES', href: '#archives', id: 'archives' },
    { label: 'SPONSORS', href: '#sponsors', id: 'sponsors' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      id="nexus-sticky-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.9)]'
          : 'bg-black/40 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-4">
            <NexusLogo
              size="sm"
              onClick={() => handleLinkClick('home')}
              className="transform hover:scale-[1.02] transition-transform"
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-[11px] font-medium tracking-[0.2em] uppercase" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative py-1.5 transition-all duration-200 uppercase ${
                    isActive
                      ? 'text-cyan-400 font-bold'
                      : 'text-neutral-300 hover:text-cyan-400'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-cyan-400 shadow-[0_0_8px_#00FFFF]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Header Action CTAs & Telemetry */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="hidden xl:flex items-center gap-2 text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
              <span className="node inline-block"></span>
              <span>SYS ONLINE</span>
            </div>

            <button
              id="navbar-cta-enter"
              onClick={() => handleLinkClick('passes')}
              className="px-5 py-2 border border-red-600 text-[10px] font-mono uppercase tracking-widest text-white hover:bg-red-600 transition-colors duration-200 active:scale-95 shadow-[0_0_15px_rgba(255,0,0,0.2)]"
            >
              ENTER NEXUS
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-cyan-400 bg-neutral-900/80 border border-cyan-500/30 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#050608]/98 border-b border-cyan-500/30 px-6 py-6 backdrop-blur-2xl transition-all"
        >
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 pb-3 mb-2 border-b border-neutral-800 text-xs font-mono text-cyan-400">
              <Radio className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>NAVIGATION MATRIX</span>
            </div>

            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="flex items-center justify-between py-2.5 px-3 rounded text-sm font-mono tracking-widest text-neutral-300 hover:text-cyan-300 hover:bg-neutral-900/60 transition-colors text-left"
              >
                <span>{link.label}</span>
                <span className="text-[10px] text-neutral-600 font-mono">0{navLinks.indexOf(link) + 1}</span>
              </button>
            ))}

            <div className="pt-4 mt-2 border-t border-neutral-800 flex flex-col gap-3">
              <button
                onClick={() => handleLinkClick('passes')}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-mono font-bold tracking-wider text-black bg-cyan-400 hover:bg-cyan-300 rounded shadow-[0_0_15px_rgba(0,242,254,0.4)]"
              >
                <span>ENTER THE NEXUS // PASSES</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-neutral-500">
                <Terminal className="w-3 h-3" />
                <span>BACHELOR OF DIGITAL STRATEGY // JAI HIND COLLEGE</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
