import React from 'react';
import { NexusEvent } from '../types';
import { X, Calendar, Clock, MapPin, Trophy, Users, ShieldAlert, ArrowUpRight, CheckCircle2, Sparkles, Share2 } from 'lucide-react';

interface EventModalProps {
  event: NexusEvent | null;
  onClose: () => void;
  onSelectPass: () => void;
}

export const EventModal: React.FC<EventModalProps> = ({ event, onClose, onSelectPass }) => {
  if (!event) return null;

  return (
    <div
      id="event-detail-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="event-detail-modal-content"
        className="relative w-full max-w-2xl bg-neutral-900 border border-cyan-500/40 rounded-2xl shadow-[0_0_50px_rgba(0,242,254,0.2)] p-6 sm:p-8 text-left my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Accent */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-blue-500 to-red-500 rounded-t-2xl" />

        {/* Close Button */}
        <button
          id="close-event-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-4 pr-10">
          <span className="px-3 py-1 rounded bg-cyan-500/10 border border-cyan-400/40 text-xs font-mono text-cyan-300 font-bold uppercase tracking-wider">
            {event.category}
          </span>
          <span className="px-2.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 text-[11px] font-mono text-neutral-300 uppercase">
            PILLAR: {event.discoveryCategory}
          </span>
          <span className="px-2.5 py-0.5 rounded bg-red-950/40 border border-red-500/30 text-[10px] font-mono text-red-300 uppercase font-semibold">
            {event.status}
          </span>
        </div>

        {/* Event Title */}
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white mb-4 leading-snug">
          {event.title}
        </h2>

        {/* Full Description */}
        <p className="text-sm font-sans text-neutral-200 leading-relaxed mb-6">
          {event.fullDescription}
        </p>

        {/* Structured Spec Matrix (With TBC placeholders clearly framed) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-5 rounded-xl bg-neutral-950/90 border border-neutral-800 mb-6">
          <div className="flex items-start gap-3">
            <Calendar className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase">DATE SPEC</div>
              <div className="text-xs font-mono font-bold text-neutral-100">{event.date}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase">TIME WINDOW</div>
              <div className="text-xs font-mono font-bold text-neutral-100">{event.time}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase">VENUE / LOCATION</div>
              <div className="text-xs font-mono font-bold text-neutral-100">{event.venue}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Users className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
            <div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase">TEAM STRUCTURE</div>
              <div className="text-xs font-mono font-bold text-neutral-100">{event.teamSize}</div>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:col-span-2">
            <Trophy className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase">REWARD / RECOGNITION</div>
              <div className="text-xs font-mono font-bold text-neutral-100">{event.prize}</div>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:col-span-2">
            <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase">ELIGIBILITY</div>
              <div className="text-xs font-mono text-neutral-300">{event.eligibility}</div>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-1.5 mb-6">
          {event.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded bg-neutral-800/80 text-[10px] font-mono text-neutral-400">
              #{tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-3 border-t border-neutral-800">
          <button
            id="modal-cta-register-tbc"
            onClick={() => {
              onClose();
              onSelectPass();
            }}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 text-xs font-mono font-bold tracking-wider text-black bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-white rounded shadow-[0_0_20px_rgba(0,242,254,0.4)]"
          >
            <span>REGISTER / PASS INFO [{event.registrationLink}]</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(`${window.location.origin}#events`);
                alert('Event link copied to clipboard!');
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-mono text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 rounded transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>SHARE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
