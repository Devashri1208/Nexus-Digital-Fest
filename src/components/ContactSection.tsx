import React, { useState } from 'react';
import { Mail, MapPin, Send, Instagram, Youtube, Building2, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    college: '',
    email: '',
    subject: 'DELEGATE INQUIRY',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setFormSubmitted(true);
  };

  return (
    <section
      id="contact"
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
              <span>SECTION 13 // DIRECT TRANSMISSION</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight uppercase">
              CONNECT WITH <span className="rgb-text">NEXUS</span>
            </h2>
          </div>
          <div className="max-w-md text-xs font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">
            Reach the organizing core, request collegiate delegation kits, or explore sponsorship integrations.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Official Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Campus Coordinates Card */}
            <div className="module-card p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2.5 bg-black border border-cyan-400/40 text-cyan-400">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">HOST INSTITUTION</div>
                  <h3 className="text-lg font-display font-bold text-white uppercase">JAI HIND COLLEGE (AUTONOMOUS)</h3>
                  <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Bachelor of Digital Strategy (BDS)</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-neutral-300 font-sans pl-1">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>"A" Road, Churchgate, Mumbai, Maharashtra 400020, India</span>
              </div>
            </div>

            {/* Verified Digital Outlets */}
            <div className="module-card p-6 space-y-4">
              <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-2">
                OFFICIAL TRANSMISSION CHANNELS:
              </div>

              <a
                href="https://instagram.com/nexusjaihind"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 bg-black border border-white/10 hover:border-cyan-400 text-xs font-mono text-neutral-200 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-cyan-400" />
                  <span>INSTAGRAM: @nexusjaihind</span>
                </div>
                <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-widest">PRIMARY HUB →</span>
              </a>

              <div className="flex items-center justify-between p-3.5 bg-black border border-white/10 text-xs font-mono text-neutral-400">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>OFFICIAL EMAIL: nexus.bds@jaihind.edu.in [TBC]</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-black border border-white/10 text-xs font-mono text-neutral-400">
                <div className="flex items-center gap-3">
                  <Youtube className="w-4 h-4 text-red-400" />
                  <span>YOUTUBE: OFFICIAL STREAM [TBC]</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Dispatch Form */}
          <div className="lg:col-span-7">
            <div className="module-card p-8 sm:p-10 shadow-2xl backdrop-blur-xl">
              <h3 className="text-2xl font-display font-bold text-white mb-2 uppercase tracking-wide">
                SEND A MESSAGE TO THE BDS CORE
              </h3>
              <p className="text-xs font-mono text-neutral-400 mb-6 uppercase tracking-wider">
                Have a query regarding event participation, collegiate contingent registration, or brand collaborations?
              </p>

              {formSubmitted ? (
                <div className="p-8 bg-black border border-cyan-400/50 text-center">
                  <CheckCircle2 className="w-12 h-12 text-cyan-400 mx-auto mb-3 animate-bounce" />
                  <div className="text-lg font-display font-bold text-white mb-1 uppercase tracking-wide">
                    TRANSMISSION RECEIVED
                  </div>
                  <p className="text-xs font-mono text-neutral-300 max-w-sm mx-auto mb-4">
                    Thank you, {formData.name}. The Nexus organizing committee will review your inquiry.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', college: '', email: '', subject: 'DELEGATE INQUIRY', message: '' });
                    }}
                    className="px-4 py-2 text-xs font-mono text-cyan-400 bg-black border border-cyan-400/40 uppercase tracking-widest"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Sharma"
                        className="w-full px-4 py-2.5 bg-black border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@college.edu"
                        className="w-full px-4 py-2.5 bg-black border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5">
                        COLLEGE / INSTITUTION
                      </label>
                      <input
                        type="text"
                        value={formData.college}
                        onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                        placeholder="e.g. Jai Hind College / St. Xavier's"
                        className="w-full px-4 py-2.5 bg-black border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5">
                        SUBJECT CATEGORY
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 bg-black border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                      >
                        <option value="DELEGATE INQUIRY">DELEGATE & PASS INQUIRY</option>
                        <option value="CONTINGENT REGISTRATION">COLLEGIATE CONTINGENT</option>
                        <option value="BRAND SPONSORSHIP">SPONSORSHIP & PARTNERSHIP</option>
                        <option value="SPEAKER & WORKSHOP">SPEAKER / WORKSHOP PITCH</option>
                        <option value="GENERAL INQUIRY">GENERAL INQUIRY</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5">
                      MESSAGE CONTENT
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your inquiry or proposal details with the BDS organizing committee..."
                      className="w-full px-4 py-2.5 bg-black border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    id="contact-form-submit-btn"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-xs font-mono font-bold tracking-widest text-black uppercase bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all"
                  >
                    <span>CONNECT WITH NEXUS →</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
