import React, { useState, useMemo } from 'react';
import { EVENTS } from '../data/nexusData';
import { EventCategory, PillarCategory, NexusEvent } from '../types';
import { Search, Filter, ArrowRight, Calendar, Clock, MapPin, Trophy, Sparkles, SlidersHorizontal, Check } from 'lucide-react';

interface EventsSectionProps {
  onOpenEventModal: (event: NexusEvent) => void;
  initialPillarFilter?: PillarCategory | 'ALL';
}

export const EventsSection: React.FC<EventsSectionProps> = ({ 
  onOpenEventModal,
  initialPillarFilter = 'ALL' 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('ALL');
  const [selectedPillar, setSelectedPillar] = useState<PillarCategory | 'ALL'>(initialPillarFilter);
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { label: string; value: EventCategory }[] = [
    { label: 'ALL EVENTS', value: 'ALL' },
    { label: 'COMPETITIONS', value: 'COMPETITIONS' },
    { label: 'WORKSHOPS', value: 'WORKSHOPS' },
    { label: 'TALKS', value: 'TALKS' },
    { label: 'DIGITAL CHALLENGES', value: 'DIGITAL CHALLENGES' },
    { label: 'CREATIVE', value: 'CREATIVE EVENTS' },
    { label: 'NETWORKING', value: 'NETWORKING' },
    { label: 'PRE-EVENTS', value: 'PRE-EVENTS' },
    { label: 'SPECIAL EXPERIENCES', value: 'SPECIAL EXPERIENCES' },
  ];

  const pillars: (PillarCategory | 'ALL')[] = ['ALL', 'CREATE', 'COMPETE', 'LEARN', 'CONNECT', 'EXPERIENCE'];

  const filteredEvents = useMemo(() => {
    return EVENTS.filter((event) => {
      // Category filter
      if (selectedCategory !== 'ALL' && event.category !== selectedCategory) {
        return false;
      }
      // Pillar filter
      if (selectedPillar !== 'ALL' && event.discoveryCategory !== selectedPillar) {
        return false;
      }
      // Search Query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = event.title.toLowerCase().includes(query);
        const matchesDesc = event.shortDescription.toLowerCase().includes(query);
        const matchesTags = event.tags.some(t => t.toLowerCase().includes(query));
        if (!matchesTitle && !matchesDesc && !matchesTags) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategory, selectedPillar, searchQuery]);

  return (
    <section
      id="events"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 digital-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-mono text-cyan-400 uppercase tracking-[0.2em] mb-3">
              <span className="w-2 h-[1px] bg-cyan-400" />
              <span>SECTION 05 // PROGRAMME MATRIX</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight uppercase">
              EXPLORE <span className="rgb-text">EVENTS</span>
            </h2>
          </div>
          <div className="max-w-md text-xs font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">
            Discover championships, creative hackathons, masterclasses, and networking mixers across the Nexus grid.
          </div>
        </div>

        {/* Search & Pillar Filtering Toolbar */}
        <div className="p-4 bg-black/60 border border-white/10 backdrop-blur-xl mb-8 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
            <input
              id="event-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events by title, keyword, or #tag..."
              className="w-full pl-10 pr-4 py-2.5 bg-black border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-neutral-400 hover:text-white"
              >
                CLEAR
              </button>
            )}
          </div>

          {/* Pillar Selector Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <span className="text-[10px] font-mono text-neutral-400 uppercase flex items-center gap-1 mr-1 tracking-widest">
              <SlidersHorizontal className="w-3 h-3 text-cyan-400" />
              PILLAR:
            </span>
            {pillars.map((pillar) => {
              const isSelected = selectedPillar === pillar;
              return (
                <button
                  key={pillar}
                  onClick={() => setSelectedPillar(pillar)}
                  className={`px-3 py-1.5 text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-cyan-400 text-black font-bold shadow-[0_0_12px_rgba(0,255,255,0.4)]'
                      : 'bg-black text-neutral-400 hover:text-white border border-white/10'
                  }`}
                >
                  {pillar}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Horizontal Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                id={`cat-filter-${cat.value.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3.5 py-1.5 text-xs font-mono tracking-widest uppercase transition-all whitespace-nowrap border ${
                  isSelected
                    ? 'bg-cyan-500/10 border-cyan-400 text-cyan-300 font-bold'
                    : 'bg-black/60 border-white/10 text-neutral-400 hover:text-white hover:border-white/30'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Event Cards Grid */}
        {filteredEvents.length === 0 ? (
          <div className="p-12 text-center bg-black/60 border border-white/10">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">NO EVENTS MATCH CURRENT FILTERS</div>
            <button
              onClick={() => {
                setSelectedCategory('ALL');
                setSelectedPillar('ALL');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-mono text-cyan-400 bg-black border border-cyan-400/40 uppercase tracking-widest"
            >
              RESET ALL FILTERS
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                id={`event-card-${event.id}`}
                className="module-card p-6 flex flex-col justify-between group overflow-hidden"
              >
                <div>
                  {/* Category & Status Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 bg-black border border-white/10 text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                      {event.category}
                    </span>
                    <span className="px-2 py-0.5 bg-black border border-red-500/40 text-[9px] font-mono text-red-400 uppercase tracking-widest">
                      {event.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-2 leading-snug">
                    {event.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs font-sans text-neutral-300 leading-relaxed mb-4 line-clamp-3">
                    {event.shortDescription}
                  </p>

                  {/* Meta Specs */}
                  <div className="space-y-1.5 py-3 border-y border-white/10 text-[11px] font-mono text-neutral-400">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-neutral-500">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        DATE:
                      </span>
                      <span className="text-neutral-300">{event.date}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-neutral-500">
                        <Clock className="w-3.5 h-3.5 text-blue-400" />
                        TIME:
                      </span>
                      <span className="text-neutral-300">{event.time}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-neutral-500">
                        <MapPin className="w-3.5 h-3.5 text-red-400" />
                        VENUE:
                      </span>
                      <span className="text-neutral-300 truncate max-w-[170px]">{event.venue}</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-5 pt-2 flex items-center gap-3">
                  <button
                    id={`btn-card-explore-${event.id}`}
                    onClick={() => onOpenEventModal(event)}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-mono font-bold tracking-wider text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all uppercase"
                  >
                    <span>EXPLORE EVENT</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
