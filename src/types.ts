export type UserRole = 'talent' | 'mentor' | 'partner';

export type LanguageCode = 'en' | 'fr' | 'sw' | 'so';

export type WorkspaceTab = 'matching' | 'mentorship' | 'returnships';

export type DomainCategory =
  | 'All'
  | 'Software Engineering'
  | 'Data'
  | 'Design'
  | 'Finance'
  | 'Operations';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  hostLocation: string;
  preferredLanguage: LanguageCode;
  title: string;
  organization?: string;
  avatarUrl?: string;
  skills: string[];
  bio: string;
}

export interface TalentProfile {
  id: string;
  name: string;
  headline: string;
  domain: Exclude<DomainCategory, 'All'>;
  hostLocation: string;
  originCountry: string;
  remoteReadiness: 'Remote Global' | 'Hybrid Host City' | 'On-site & Remote';
  availability: 'Immediate' | 'Within 2 Weeks' | 'Part-Time Trial';
  yearsExperience: number;
  matchScore: number;
  skills: string[];
  verifiedCredentials: string;
  languages: string[];
  summary: string;
  avatarUrl?: string;
  invited?: boolean;
  inviteNote?: string;
}

export type ApplicationStatus = 'Matched' | 'Applied' | 'Interview Invited' | 'Trial Offer';

export interface MatchedRole {
  id: string;
  title: string;
  company: string;
  domain: Exclude<DomainCategory, 'All'>;
  location: string;
  remoteType: 'Remote Global' | 'Hybrid' | 'Host City On-site';
  compensation: string;
  availabilityNeeded: string;
  matchScore: number;
  requiredSkills: string[];
  description: string;
  localNetworkSponsor: string;
  status: ApplicationStatus;
}

export interface MentorshipMilestone {
  id: string;
  title: string;
  category: 'Local Context' | 'Technical Calibration' | 'Network Access' | 'Trial Readiness';
  dueDate: string;
  completed: boolean;
  weight: number;
}

export interface MentorshipSession {
  id: string;
  title: string;
  date: string;
  time: string;
  format: 'Video Call' | 'Architecture Review' | 'Mock Interview' | 'Warm Intro';
  partnerName: string;
  status: 'Scheduled' | 'Completed';
}

export interface MentorFeedbackNote {
  id: string;
  authorName: string;
  authorRole: UserRole;
  category: 'Technical' | 'Local Context' | 'Network Intro';
  createdAt: string;
  content: string;
}

export interface ReturnshipDeliverable {
  id: string;
  title: string;
  completed: boolean;
}

export interface ReturnshipOpportunity {
  id: string;
  title: string;
  company: string;
  domain: Exclude<DomainCategory, 'All'>;
  durationWeeks: number;
  stipend: string;
  location: string;
  remoteReadiness: 'Remote Global' | 'Hybrid' | 'Host City';
  mentorName: string;
  mentorTitle: string;
  conversionRole: string;
  conversionRate: string;
  description: string;
  skills: string[];
  deliverables: ReturnshipDeliverable[];
  applied: boolean;
  statusLabel: 'Open for Fellows' | 'Applied' | 'Active Paid Trial' | 'Conversion Ready';
}
