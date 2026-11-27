import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_FEEDBACK_NOTES,
  INITIAL_MATCHED_ROLES,
  INITIAL_MILESTONES,
  INITIAL_RETURNSHIPS,
  INITIAL_SESSIONS,
  INITIAL_TALENT_PROFILES,
  SAMPLE_USERS,
} from '../data/mockData';
import { TRANSLATIONS, TranslationDictionary } from '../i18n/translations';
import {
  LanguageCode,
  MatchedRole,
  MentorFeedbackNote,
  MentorshipMilestone,
  MentorshipSession,
  ReturnshipOpportunity,
  TalentProfile,
  UserAccount,
  UserRole,
  WorkspaceTab,
} from '../types';

const STORAGE_KEY = 'talentbridge_fellows_workspace_v1';

interface StoredState {
  currentUser: UserAccount | null;
  accounts: UserAccount[];
  language: LanguageCode;
  activeTab: WorkspaceTab;
  talents: TalentProfile[];
  roles: MatchedRole[];
  milestones: MentorshipMilestone[];
  sessions: MentorshipSession[];
  feedbackNotes: MentorFeedbackNote[];
  returnships: ReturnshipOpportunity[];
}

interface SignUpPayload {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  hostLocation: string;
  preferredLanguage: LanguageCode;
}

interface NewReturnshipPayload {
  title: string;
  company: string;
  domain: ReturnshipOpportunity['domain'];
  durationWeeks: number;
  stipend: string;
  location: string;
  remoteReadiness: ReturnshipOpportunity['remoteReadiness'];
  mentorName: string;
  mentorTitle: string;
  conversionRole: string;
  description: string;
  skills: string[];
  deliverables: string[];
}

interface AppContextValue {
  currentUser: UserAccount | null;
  language: LanguageCode;
  t: TranslationDictionary;
  activeTab: WorkspaceTab;
  talents: TalentProfile[];
  roles: MatchedRole[];
  milestones: MentorshipMilestone[];
  sessions: MentorshipSession[];
  feedbackNotes: MentorFeedbackNote[];
  returnships: ReturnshipOpportunity[];
  readinessPercent: number;
  toastMessage: string | null;
  setLanguage: (lang: LanguageCode) => void;
  setActiveTab: (tab: WorkspaceTab) => void;
  loginDemo: (role: UserRole) => void;
  signIn: (email: string, password: string) => { ok: boolean; error?: string };
  signUp: (payload: SignUpPayload) => { ok: boolean; error?: string };
  signOut: () => void;
  applyToRole: (roleId: string) => void;
  inviteTalent: (talentId: string, note: string) => void;
  toggleMilestone: (milestoneId: string) => void;
  addMilestone: (title: string, category: MentorshipMilestone['category'], dueDate: string) => void;
  scheduleSession: (payload: Omit<MentorshipSession, 'id' | 'status'>) => void;
  toggleSessionStatus: (sessionId: string) => void;
  addFeedbackNote: (category: MentorFeedbackNote['category'], content: string) => void;
  applyToReturnship: (returnshipId: string) => void;
  toggleDeliverable: (returnshipId: string, deliverableId: string) => void;
  createReturnship: (payload: NewReturnshipPayload) => void;
  dismissToast: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function getInitialState(): StoredState {
  const defaultAccounts: UserAccount[] = [
    { ...SAMPLE_USERS.talent, password: 'DemoPassword123!' },
    { ...SAMPLE_USERS.mentor, password: 'DemoPassword123!' },
    { ...SAMPLE_USERS.partner, password: 'DemoPassword123!' },
  ];

  const base: StoredState = {
    currentUser: null,
    accounts: defaultAccounts,
    language: 'en',
    activeTab: 'matching',
    talents: INITIAL_TALENT_PROFILES,
    roles: INITIAL_MATCHED_ROLES,
    milestones: INITIAL_MILESTONES,
    sessions: INITIAL_SESSIONS,
    feedbackNotes: INITIAL_FEEDBACK_NOTES,
    returnships: INITIAL_RETURNSHIPS,
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      ...base,
      ...parsed,
      accounts: parsed.accounts && parsed.accounts.length > 0 ? parsed.accounts : defaultAccounts,
      talents: parsed.talents && parsed.talents.length > 0 ? parsed.talents : INITIAL_TALENT_PROFILES,
      roles: parsed.roles && parsed.roles.length > 0 ? parsed.roles : INITIAL_MATCHED_ROLES,
      milestones: parsed.milestones && parsed.milestones.length > 0 ? parsed.milestones : INITIAL_MILESTONES,
      sessions: parsed.sessions && parsed.sessions.length > 0 ? parsed.sessions : INITIAL_SESSIONS,
      feedbackNotes:
        parsed.feedbackNotes && parsed.feedbackNotes.length > 0
          ? parsed.feedbackNotes
          : INITIAL_FEEDBACK_NOTES,
      returnships:
        parsed.returnships && parsed.returnships.length > 0 ? parsed.returnships : INITIAL_RETURNSHIPS,
    };
  } catch {
    return base;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoredState>(getInitialState);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const readinessPercent = useMemo(() => {
    if (state.milestones.length === 0) return 0;
    const totalWeight = state.milestones.reduce((acc, m) => acc + m.weight, 0);
    const completedWeight = state.milestones
      .filter((m) => m.completed)
      .reduce((acc, m) => acc + m.weight, 0);
    return Math.round((completedWeight / Math.max(1, totalWeight)) * 100);
  }, [state.milestones]);

  const setLanguage = (language: LanguageCode) => {
    setState((prev) => ({
      ...prev,
      language,
      currentUser: prev.currentUser ? { ...prev.currentUser, preferredLanguage: language } : null,
    }));
  };

  const setActiveTab = (activeTab: WorkspaceTab) => {
    setState((prev) => ({ ...prev, activeTab }));
  };

  const loginDemo = (role: UserRole) => {
    const sample = SAMPLE_USERS[role];
    setState((prev) => ({
      ...prev,
      currentUser: { ...sample, preferredLanguage: prev.language },
      activeTab: role === 'mentor' ? 'mentorship' : 'matching',
    }));
    showToast(`Signed in as ${sample.name}`);
  };

  const signIn = (email: string, password: string): { ok: boolean; error?: string } => {
    const normalized = email.trim().toLowerCase();
    if (!normalized || !password) {
      return { ok: false, error: 'Please enter both your email address and password.' };
    }
    const existing = state.accounts.find((acc) => acc.email.toLowerCase() === normalized);
    if (!existing) {
      return {
        ok: false,
        error: 'No account found with that email. Try Create Account or Instant Demo Login.',
      };
    }
    if (existing.password && existing.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again or reset your password.' };
    }
    setState((prev) => ({
      ...prev,
      currentUser: existing,
      language: existing.preferredLanguage || prev.language,
      activeTab: existing.role === 'mentor' ? 'mentorship' : 'matching',
    }));
    showToast(`Welcome back, ${existing.name}`);
    return { ok: true };
  };

  const signUp = (payload: SignUpPayload): { ok: boolean; error?: string } => {
    const normalizedEmail = payload.email.trim().toLowerCase();
    if (!payload.name.trim() || !normalizedEmail || payload.password.length < 6) {
      return {
        ok: false,
        error: 'Enter your full name, a valid email, and a password of at least 6 characters.',
      };
    }
    const exists = state.accounts.some((a) => a.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { ok: false, error: 'An account with this email already exists. Please sign in.' };
    }
    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      name: payload.name.trim(),
      email: normalizedEmail,
      password: payload.password,
      role: payload.role,
      hostLocation: payload.hostLocation || 'Nairobi, Kenya',
      preferredLanguage: payload.preferredLanguage,
      title:
        payload.role === 'talent'
          ? 'Verified Displaced Fellow'
          : payload.role === 'mentor'
          ? 'Industry Mentor'
          : 'Hiring Partner Lead',
      skills:
        payload.role === 'talent'
          ? ['TypeScript', 'React', 'Data Analysis', 'Project Delivery']
          : ['Mentorship', 'Technical Hiring', 'Ecosystem Access'],
      bio: `Joined TalentBridge Fellows from ${payload.hostLocation || 'Nairobi, Kenya'}.`,
    };

    setState((prev) => ({
      ...prev,
      accounts: [...prev.accounts, newUser],
      currentUser: newUser,
      language: payload.preferredLanguage,
      activeTab: payload.role === 'mentor' ? 'mentorship' : 'matching',
    }));
    showToast(`Account created for ${newUser.name}`);
    return { ok: true };
  };

  const signOut = () => {
    setState((prev) => ({ ...prev, currentUser: null }));
  };

  const applyToRole = (roleId: string) => {
    setState((prev) => ({
      ...prev,
      roles: prev.roles.map((r) => (r.id === roleId ? { ...r, status: 'Applied' } : r)),
    }));
    showToast('Application submitted with verified skills profile');
  };

  const inviteTalent = (talentId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      talents: prev.talents.map((t) =>
        t.id === talentId ? { ...t, invited: true, inviteNote: note } : t
      ),
    }));
    showToast('Interview & fellowship invite sent');
  };

  const toggleMilestone = (milestoneId: string) => {
    setState((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) =>
        m.id === milestoneId ? { ...m, completed: !m.completed } : m
      ),
    }));
  };

  const addMilestone = (
    title: string,
    category: MentorshipMilestone['category'],
    dueDate: string
  ) => {
    const newItem: MentorshipMilestone = {
      id: `ms-${Date.now()}`,
      title: title.trim(),
      category,
      dueDate: dueDate || 'Dec 20, 2026',
      completed: false,
      weight: 20,
    };
    setState((prev) => ({
      ...prev,
      milestones: [...prev.milestones, newItem],
    }));
    showToast('Fellowship milestone added');
  };

  const scheduleSession = (payload: Omit<MentorshipSession, 'id' | 'status'>) => {
    const newSession: MentorshipSession = {
      ...payload,
      id: `ses-${Date.now()}`,
      status: 'Scheduled',
    };
    setState((prev) => ({
      ...prev,
      sessions: [newSession, ...prev.sessions],
    }));
    showToast('Mentorship session scheduled');
  };

  const toggleSessionStatus = (sessionId: string) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) =>
        s.id === sessionId
          ? { ...s, status: s.status === 'Scheduled' ? 'Completed' : 'Scheduled' }
          : s
      ),
    }));
  };

  const addFeedbackNote = (category: MentorFeedbackNote['category'], content: string) => {
    if (!content.trim() || !state.currentUser) return;
    const note: MentorFeedbackNote = {
      id: `note-${Date.now()}`,
      authorName: state.currentUser.name,
      authorRole: state.currentUser.role,
      category,
      createdAt: 'Just now',
      content: content.trim(),
    };
    setState((prev) => ({
      ...prev,
      feedbackNotes: [note, ...prev.feedbackNotes],
    }));
    showToast('Feedback note saved to fellowship workspace');
  };

  const applyToReturnship = (returnshipId: string) => {
    setState((prev) => ({
      ...prev,
      returnships: prev.returnships.map((item) =>
        item.id === returnshipId
          ? { ...item, applied: true, statusLabel: 'Applied' }
          : item
      ),
    }));
    showToast('Applied to paid returnship trial');
  };

  const toggleDeliverable = (returnshipId: string, deliverableId: string) => {
    setState((prev) => ({
      ...prev,
      returnships: prev.returnships.map((item) => {
        if (item.id !== returnshipId) return item;
        const updatedDeliverables = item.deliverables.map((d) =>
          d.id === deliverableId ? { ...d, completed: !d.completed } : d
        );
        const allDone = updatedDeliverables.every((d) => d.completed);
        return {
          ...item,
          deliverables: updatedDeliverables,
          statusLabel: allDone ? 'Conversion Ready' : item.applied ? 'Active Paid Trial' : item.statusLabel,
        };
      }),
    }));
  };

  const createReturnship = (payload: NewReturnshipPayload) => {
    const newRet: ReturnshipOpportunity = {
      id: `ret-${Date.now()}`,
      title: payload.title,
      company: payload.company,
      domain: payload.domain,
      durationWeeks: payload.durationWeeks,
      stipend: payload.stipend,
      location: payload.location,
      remoteReadiness: payload.remoteReadiness,
      mentorName: payload.mentorName || state.currentUser?.name || 'Host Tech Lead',
      mentorTitle: payload.mentorTitle || 'Engineering Sponsor',
      conversionRole: payload.conversionRole,
      conversionRate: 'New Cohort Trial',
      description: payload.description,
      skills: payload.skills.length > 0 ? payload.skills : ['Problem Solving', 'Delivery'],
      deliverables: payload.deliverables.map((title, idx) => ({
        id: `del-${Date.now()}-${idx}`,
        title,
        completed: false,
      })),
      applied: false,
      statusLabel: 'Open for Fellows',
    };
    setState((prev) => ({
      ...prev,
      returnships: [newRet, ...prev.returnships],
    }));
    showToast('New paid returnship published to marketplace');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser: state.currentUser,
        language: state.language,
        t: TRANSLATIONS[state.language],
        activeTab: state.activeTab,
        talents: state.talents,
        roles: state.roles,
        milestones: state.milestones,
        sessions: state.sessions,
        feedbackNotes: state.feedbackNotes,
        returnships: state.returnships,
        readinessPercent,
        toastMessage,
        setLanguage,
        setActiveTab,
        loginDemo,
        signIn,
        signUp,
        signOut,
        applyToRole,
        inviteTalent,
        toggleMilestone,
        addMilestone,
        scheduleSession,
        toggleSessionStatus,
        addFeedbackNote,
        applyToReturnship,
        toggleDeliverable,
        createReturnship,
        dismissToast: () => setToastMessage(null),
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
