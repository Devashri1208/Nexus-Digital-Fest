import React, { useState } from 'react';
import { 
  Users, 
  Crown, 
  UserCheck, 
  ShieldCheck, 
  ChevronDown, 
  Sparkles, 
  Video, 
  Wrench, 
  Megaphone, 
  Calendar, 
  Briefcase, 
  Palette, 
  Scale, 
  TrendingUp, 
  X,
  Layers
} from 'lucide-react';

interface DepartmentData {
  id: string;
  name: string;
  code: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  borderColor: string;
  glowColor: string;
  tagline: string;
  jointSecretary: {
    title: string;
    name: string;
  };
  hods: {
    title: string;
    name: string;
  }[];
}

export const PeopleSection: React.FC = () => {
  const [selectedDeptId, setSelectedDeptId] = useState<string>('media');

  const departments: DepartmentData[] = [
    {
      id: 'media',
      name: 'MEDIA',
      code: 'DEP 01',
      icon: Video,
      accentColor: 'text-cyan-400',
      borderColor: 'border-cyan-400',
      glowColor: 'rgba(0, 255, 255, 0.3)',
      tagline: 'Capturing visuals, film, press coverage, and digital broadcasts.',
      jointSecretary: {
        title: 'STUDENT JOINT SECRETARY',
        name: '[Name Placeholder]',
      },
      hods: [
        { title: 'HEAD OF DEPARTMENT 01', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 02', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 03', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 04', name: '[Name Placeholder]' },
      ],
    },
    {
      id: 'executions',
      name: 'EXECUTIONS',
      code: 'DEP 02',
      icon: Wrench,
      accentColor: 'text-amber-400',
      borderColor: 'border-amber-400',
      glowColor: 'rgba(251, 191, 36, 0.3)',
      tagline: 'Ground logistics, stage management, venue technicals, and run-of-show.',
      jointSecretary: {
        title: 'STUDENT JOINT SECRETARY',
        name: '[Name Placeholder]',
      },
      hods: [
        { title: 'HEAD OF DEPARTMENT 01', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 02', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 03', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 04', name: '[Name Placeholder]' },
      ],
    },
    {
      id: 'pr',
      name: 'PUBLIC RELATIONS',
      code: 'DEP 03',
      icon: Megaphone,
      accentColor: 'text-blue-400',
      borderColor: 'border-blue-400',
      glowColor: 'rgba(96, 165, 250, 0.3)',
      tagline: 'Inter-college outreach, communications, guest hospitality, and delegate relations.',
      jointSecretary: {
        title: 'STUDENT JOINT SECRETARY',
        name: '[Name Placeholder]',
      },
      hods: [
        { title: 'HEAD OF DEPARTMENT 01', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 02', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 03', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 04', name: '[Name Placeholder]' },
      ],
    },
    {
      id: 'events',
      name: 'EVENTS',
      code: 'DEP 04',
      icon: Calendar,
      accentColor: 'text-red-400',
      borderColor: 'border-red-400',
      glowColor: 'rgba(248, 113, 113, 0.3)',
      tagline: 'Designing competition formats, rulebooks, jury curation, and scoring matrix.',
      jointSecretary: {
        title: 'STUDENT JOINT SECRETARY',
        name: '[Name Placeholder]',
      },
      hods: [
        { title: 'HEAD OF DEPARTMENT 01', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 02', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 03', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 04', name: '[Name Placeholder]' },
      ],
    },
    {
      id: 'brand',
      name: 'BRAND RELATIONS',
      code: 'DEP 05',
      icon: Briefcase,
      accentColor: 'text-cyan-300',
      borderColor: 'border-cyan-300',
      glowColor: 'rgba(103, 232, 249, 0.3)',
      tagline: 'Corporate sponsorship alliances, brand activations, and industry partnerships.',
      jointSecretary: {
        title: 'STUDENT JOINT SECRETARY',
        name: '[Name Placeholder]',
      },
      hods: [
        { title: 'HEAD OF DEPARTMENT 01', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 02', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 03', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 04', name: '[Name Placeholder]' },
      ],
    },
    {
      id: 'creatives',
      name: 'CREATIVES',
      code: 'DEP 06',
      icon: Palette,
      accentColor: 'text-white',
      borderColor: 'border-white',
      glowColor: 'rgba(255, 255, 255, 0.3)',
      tagline: 'Visual brand system, motion design, fest installations, and aesthetics.',
      jointSecretary: {
        title: 'STUDENT JOINT SECRETARY',
        name: '[Name Placeholder]',
      },
      hods: [
        { title: 'HEAD OF DEPARTMENT 01', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 02', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 03', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 04', name: '[Name Placeholder]' },
      ],
    },
    {
      id: 'legal-finance',
      name: 'LEGAL & FINANCE',
      code: 'DEP 07',
      icon: Scale,
      accentColor: 'text-emerald-400',
      borderColor: 'border-emerald-400',
      glowColor: 'rgba(52, 211, 153, 0.3)',
      tagline: 'Budget governance, institutional compliance, contracts, and audit accounting.',
      jointSecretary: {
        title: 'STUDENT JOINT SECRETARY',
        name: '[Name Placeholder]',
      },
      hods: [
        { title: 'HEAD OF DEPARTMENT 01', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 02', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 03', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 04', name: '[Name Placeholder]' },
      ],
    },
    {
      id: 'marketing',
      name: 'MARKETING',
      code: 'DEP 08',
      icon: TrendingUp,
      accentColor: 'text-violet-400',
      borderColor: 'border-violet-400',
      glowColor: 'rgba(167, 139, 250, 0.3)',
      tagline: 'Social media growth, campus footfall campaigns, PR buzz, and digital reach.',
      jointSecretary: {
        title: 'STUDENT JOINT SECRETARY',
        name: '[Name Placeholder]',
      },
      hods: [
        { title: 'HEAD OF DEPARTMENT 01', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 02', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 03', name: '[Name Placeholder]' },
        { title: 'HEAD OF DEPARTMENT 04', name: '[Name Placeholder]' },
      ],
    },
  ];

  const activeDepartment = departments.find(d => d.id === selectedDeptId) || departments[0];
  const ActiveIcon = activeDepartment.icon;

  return (
    <section
      id="people"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden"
    >
      {/* Background Digital Grid Pattern */}
      <div className="absolute inset-0 digital-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-cyan-500/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1 bg-black/80 border border-white/10 text-xs font-mono uppercase tracking-[0.25em] text-neutral-400 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-400 font-medium">ORGANIZATIONAL MATRIX</span>
            <span className="w-4 h-[1px] bg-white/20" />
            <span className="text-white/60">STUDENT LEADERSHIP</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight uppercase leading-tight mb-4">
            THE PEOPLE <span className="rgb-text">BEHIND NEXUS</span>
          </h2>
          <p className="text-base sm:text-lg font-sans text-neutral-300 font-light tracking-wide max-w-xl mx-auto leading-relaxed">
            The students who lead, create, execute, and connect Nexus.
          </p>
        </div>

        {/* Hierarchical Organizational Network */}
        <div className="flex flex-col items-center">
          
          {/* LEVEL 1: STUDENT SECRETARY */}
          <div className="relative group w-full max-w-md">
            <div className="relative p-6 sm:p-7 bg-black/90 border border-cyan-400/80 shadow-[0_0_35px_rgba(0,255,255,0.2)] text-center backdrop-blur-xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-cyan-500/10 border border-cyan-400/40 text-[10px] font-mono text-cyan-300 uppercase tracking-widest mb-3">
                <Crown className="w-3 h-3 text-cyan-400" />
                <span>LEVEL 01 // APEX LEADERSHIP</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-wider mb-1">
                STUDENT SECRETARY
              </h3>
              <p className="text-sm font-mono text-cyan-400 tracking-wider">
                [Name Placeholder]
              </p>
              <div className="mt-3 text-[11px] font-sans text-neutral-400">
                Jai Hind College • BDS Department
              </div>

              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            </div>

            {/* Downward Junction Line to Level 2 */}
            <div className="w-[2px] h-10 bg-gradient-to-b from-cyan-400 to-white/30 mx-auto" />
          </div>

          {/* LEVEL 2: COMMITTEE & DEPUTY STUDENT SECRETARY */}
          <div className="relative group w-full max-w-lg mb-4">
            <div className="relative p-6 sm:p-7 bg-black/80 border border-white/25 shadow-xl text-center backdrop-blur-xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-white/5 border border-white/20 text-[10px] font-mono text-neutral-300 uppercase tracking-widest mb-2.5">
                <UserCheck className="w-3 h-3 text-white" />
                <span>LEVEL 02 // COMMITTEE</span>
              </div>

              <h4 className="text-lg sm:text-xl font-display font-extrabold text-white uppercase tracking-wider mb-1">
                DEPUTY STUDENT SECRETARY
              </h4>
              <p className="text-sm font-mono text-neutral-200 tracking-wider">
                [Name Placeholder]
              </p>
              <div className="mt-2 text-[11px] font-sans text-neutral-400">
                Core Fest Committee Coordination & Department Oversight
              </div>
            </div>

            {/* Downward Junction Line to Level 3 */}
            <div className="w-[2px] h-10 bg-gradient-to-b from-white/30 via-cyan-400/50 to-white/20 mx-auto" />
          </div>

          {/* Network Splitter Junction Node */}
          <div className="w-full max-w-4xl relative mb-10 flex flex-col items-center">
            {/* Horizontal Network Bus Line (Desktop) */}
            <div className="hidden md:block w-full h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rotate-45 border border-cyan-400 bg-black" />
            </div>

            <div className="mt-4 inline-flex items-center gap-2 text-xs font-mono text-neutral-400 uppercase tracking-[0.2em]">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>LEVEL 03 // 8 FUNCTIONAL DEPARTMENTS (SELECT TO INSPECT)</span>
            </div>
          </div>

          {/* 8 DEPARTMENTS GRID (Interactive Selector Cards) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full mb-10">
            {departments.map((dept) => {
              const isSelected = selectedDeptId === dept.id;
              const IconComponent = dept.icon;
              return (
                <button
                  key={dept.id}
                  id={`dept-node-${dept.id}`}
                  onClick={() => setSelectedDeptId(dept.id)}
                  className={`p-4 sm:p-5 text-left transition-all duration-300 border flex flex-col justify-between group cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? `bg-black/90 ${dept.borderColor} shadow-[0_0_25px_${dept.glowColor}]`
                      : 'bg-black/50 border-white/10 hover:border-white/30 hover:bg-black/70'
                  }`}
                >
                  {/* Top Active Indicator */}
                  {isSelected && (
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400" />
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-8 h-8 rounded-xs flex items-center justify-center border transition-all ${
                        isSelected
                          ? `bg-white/10 ${dept.borderColor} ${dept.accentColor}`
                          : 'bg-white/[0.03] border-white/10 text-neutral-400 group-hover:text-white'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono text-white/30">
                      {dept.code}
                    </span>
                  </div>

                  <div>
                    <h5
                      className={`text-xs sm:text-sm font-display font-extrabold uppercase tracking-wider mb-1 transition-colors ${
                        isSelected ? dept.accentColor : 'text-white group-hover:text-neutral-200'
                      }`}
                    >
                      {dept.name}
                    </h5>
                    <div className="text-[10px] font-mono text-neutral-400">
                      {isSelected ? 'ACTIVE VIEW' : 'INSPECT TEAM'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* EXPANDABLE DEPARTMENT TEAM ROSTER PANEL */}
          <div
            id="department-leadership-panel"
            className="w-full bg-black/90 border border-white/15 p-6 sm:p-10 relative overflow-hidden backdrop-blur-xl transition-all duration-500 shadow-2xl"
          >
            {/* Top Light Accent */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
            <div className="absolute inset-0 digital-grid opacity-15 pointer-events-none" />

            <div className="relative z-10">
              {/* Department Banner Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-sm bg-white/5 border ${activeDepartment.borderColor} ${activeDepartment.accentColor}`}>
                    <ActiveIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-cyan-400 tracking-widest">
                        {activeDepartment.code}
                      </span>
                      <span className="text-neutral-600">•</span>
                      <span className="text-xs font-mono text-neutral-400 uppercase">DEPARTMENT ROSTER</span>
                    </div>
                    <h4 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight">
                      {activeDepartment.name}
                    </h4>
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-sans text-neutral-300 font-light max-w-md">
                  {activeDepartment.tagline}
                </p>
              </div>

              {/* Department Leadership Structure: Joint Sec + 4 HODs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Student Joint Secretary Card */}
                <div className="lg:col-span-5 p-6 sm:p-7 bg-white/[0.02] border border-cyan-400/40 relative flex flex-col justify-between">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400" />
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-400/30 text-[10px] font-mono text-cyan-300 uppercase tracking-widest font-bold">
                        DEPARTMENT HEAD
                      </span>
                      <ShieldCheck className="w-4 h-4 text-cyan-400" />
                    </div>

                    <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      {activeDepartment.jointSecretary.title}
                    </div>

                    <div className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-wide mb-2">
                      {activeDepartment.jointSecretary.name}
                    </div>

                    <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                      Leading strategic workflow, milestone delivery, and committee alignment for {activeDepartment.name}.
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-mono text-cyan-400/80">
                    STATUS // CONFIRMED EXECUTIVE
                  </div>
                </div>

                {/* 4 Heads of Department (HODs) */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div className="mb-3 text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center justify-between">
                    <span>HEADS OF DEPARTMENT (4 HODs)</span>
                    <span className="text-neutral-500">OPERATIONAL WING</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeDepartment.hods.map((hod, i) => (
                      <div
                        key={i}
                        className="p-4 bg-black/60 border border-white/10 hover:border-white/20 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                            HOD 0{i + 1}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                        </div>
                        <div className="text-sm font-display font-bold text-white uppercase tracking-wide mb-0.5">
                          {hod.name}
                        </div>
                        <div className="text-[11px] font-sans text-neutral-400">
                          {hod.title}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 p-3 bg-black/40 border border-white/5 text-[11px] font-mono text-neutral-400 text-center">
                    Full student executive rosters will be updated prior to festival inauguration.
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

