export type PillarCategory = 'CREATE' | 'COMPETE' | 'LEARN' | 'CONNECT' | 'EXPERIENCE';

export type EventCategory = 
  | 'ALL'
  | 'COMPETITIONS' 
  | 'WORKSHOPS' 
  | 'TALKS' 
  | 'DIGITAL CHALLENGES' 
  | 'CREATIVE EVENTS' 
  | 'MARKETING' 
  | 'NETWORKING' 
  | 'PRE-EVENTS' 
  | 'SPECIAL EXPERIENCES';

export interface NexusEvent {
  id: string;
  title: string;
  category: EventCategory;
  discoveryCategory: PillarCategory;
  shortDescription: string;
  fullDescription: string;
  date: string;
  time: string;
  venue: string;
  eligibility: string;
  prize: string;
  teamSize: string;
  registrationLink: string;
  status: 'UPCOMING' | 'REGISTRATION OPEN' | 'ANNOUNCING SOON' | 'CLOSED';
  tags: string[];
  featured?: boolean;
}

export interface EcosystemPillar {
  id: PillarCategory;
  tagline: string;
  description: string;
  targetAudience: string;
  keyActivities: string[];
  icon: string;
  accentColor: string; // 'cyan' | 'blue' | 'red'
}

export interface LiveAnnouncement {
  id: string;
  timestamp: string;
  tag: 'ALERT' | 'UPDATE' | 'REVEAL' | 'BROADCAST';
  title: string;
  content: string;
  actionUrl?: string;
  actionText?: string;
}

export interface PeopleMember {
  id: string;
  name: string;
  role: string;
  department: 'ORGANISING TEAM' | 'CREATORS & DESIGN' | 'STUDENT STRATEGISTS' | 'SPEAKERS & EXPERTS' | 'FACULTY & ADVISORS';
  affiliation: string;
  avatarPlaceholder: string;
  quote?: string;
}

export interface SponsorTier {
  tierName: string;
  badge: string;
  description: string;
  partners: {
    id: string;
    name: string;
    category: string;
    status: string;
    logoText: string;
  }[];
}

export interface ArchiveItem {
  id: string;
  title: string;
  category: 'MOMENTS' | 'COMPETITIONS' | 'CREATIVE' | 'POSTERS' | 'HIGHLIGHTS';
  year: string;
  caption: string;
  aspect: 'landscape' | 'portrait' | 'square';
  placeholderColor: string;
  badge: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'GENERAL' | 'REGISTRATION' | 'EVENTS' | 'COLLEGE';
}

export interface PassTier {
  id: string;
  name: string;
  tierTag: string;
  audience: string;
  priceNote: string;
  perks: string[];
  status: 'COMING SOON' | 'PRE-REGISTRATION' | 'ANNOUNCING SOON';
  registrationUrl: string;
  recommended?: boolean;
}
