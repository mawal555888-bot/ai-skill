import React, { useState } from 'react';
import {
  Calendar,
  Check,
  CheckSquare,
  MessageSquarePlus,
  Plus,
  Square,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MentorFeedbackNote, MentorshipMilestone, MentorshipSession } from '../types';
import { AvatarWithFallback } from './AvatarWithFallback';

export const MentorshipTracker: React.FC = () => {
  const {
    currentUser,
    t,
    milestones,
    sessions,
    feedbackNotes,
    readinessPercent,
    toggleMilestone,
    addMilestone,
    scheduleSession,
    toggleSessionStatus,
    addFeedbackNote,
  } = useApp();

  // Add milestone state
  const [showMilestoneForm, setShowMilestoneForm] = useState(false);
  const [msTitle, setMsTitle] = useState('');
  const [msCategory, setMsCategory] = useState<MentorshipMilestone['category']>('Local Context');
  const [msDate, setMsDate] = useState('Dec 18, 2026');

  // Schedule session state
  const [showSessionForm, setShowSessionForm] = useState(false);
  const [sesTitle, setSesTitle] = useState('');
  const [sesDate, setSesDate] = useState('2026-12-04');
  const [sesTime, setSesTime] = useState('15:00 EAT');
  const [sesFormat, setSesFormat] = useState<MentorshipSession['format']>('Mock Interview');

  // Feedback note state
  const [noteCategory, setNoteCategory] = useState<MentorFeedbackNote['category']>('Technical');
  const [noteText, setNoteText] = useState('');

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msTitle.trim()) return;
    addMilestone(msTitle, msCategory, msDate);
    setMsTitle('');
    setShowMilestoneForm(false);
  };

  const handleScheduleSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sesTitle.trim()) return;
    scheduleSession({
      title: sesTitle.trim(),
      date: sesDate,
      time: sesTime,
      format: sesFormat,
      partnerName:
        currentUser?.role === 'mentor'
          ? 'Amina Hassan (Fellow)'
          : 'Claire Beaumont (VP Eng Mentor)',
    });
    setSesTitle('');
    setShowSessionForm(false);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addFeedbackNote(noteCategory, noteText);
    setNoteText('');
  };

  const completedCount = milestones.filter((m) => m.completed).length;

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-stone-200">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold text-indigo-800 tracking-wide">
            Track 3 · Structured Industry Pairing
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17171C] tracking-tight">
            {t.workspace.mentorshipTitle}
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">{t.workspace.mentorshipSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowSessionForm((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E1B4B] hover:bg-[#2B276B] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>{t.workspace.scheduleSession}</span>
        </button>
      </div>

      {/* Pairing Summary & Live Readiness Progress Bar */}
      <div className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center -space-x-3 shrink-0">
            <AvatarWithFallback
              name="Amina Hassan"
              src="/src/assets/images/avatar_talent_amina_1795781154696.jpg"
              sizeClass="w-12 h-12 text-xs"
            />
            <AvatarWithFallback
              name="Claire Beaumont"
              src="/src/assets/images/avatar_mentor_claire_1795781155650.jpg"
              sizeClass="w-12 h-12 text-xs"
            />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-semibold text-indigo-800">Active Mentorship Cohort</span>
              <span aria-hidden="true">·</span>
              <span>Nairobi & EMEA Remote Bridge</span>
            </div>
            <h2 className="font-display text-lg font-bold text-stone-900">
              Amina Hassan (Fellow) & Claire Beaumont (VP Engineering)
            </h2>
            <p className="text-xs text-stone-600">
              Focus: Host-market system architecture calibration, warm engineering manager introductions, and paid returnship conversion.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-stone-200 lg:pl-6 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-stone-800">{t.workspace.readinessTitle}</span>
            <span className="font-mono-tabular font-bold text-[#1E1B4B] text-sm">
              {readinessPercent}% ({completedCount}/{milestones.length})
            </span>
          </div>
          <div
            className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={readinessPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-[#E05A47] transition-all duration-300"
              style={{ width: `${readinessPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-stone-500">
            Saved automatically to workspace · Updates live as milestones are completed.
          </p>
        </div>
      </div>

      {/* Optional Session Scheduler Drawer */}
      {showSessionForm && (
        <form
          onSubmit={handleScheduleSession}
          className="bg-white border border-indigo-200 rounded-xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#1E1B4B]">
              Schedule New 1:1 Mentorship Session
            </h3>
            <button
              type="button"
              onClick={() => setShowSessionForm(false)}
              className="text-xs text-stone-500 hover:text-stone-800 cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              required
              value={sesTitle}
              onChange={(e) => setSesTitle(e.target.value)}
              placeholder="Session topic (e.g. Portfolio walkthrough)"
              className="sm:col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-indigo-700 focus:outline-none"
            />
            <input
              type="date"
              required
              value={sesDate}
              onChange={(e) => setSesDate(e.target.value)}
              className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-mono-tabular focus:border-indigo-700 focus:outline-none"
            />
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={sesTime}
                onChange={(e) => setSesTime(e.target.value)}
                placeholder="15:00 EAT"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm font-mono-tabular focus:border-indigo-700 focus:outline-none"
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-stone-600">Format:</span>
              {(
                ['Video Call', 'Architecture Review', 'Mock Interview', 'Warm Intro'] as const
              ).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setSesFormat(fmt)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                    sesFormat === fmt
                      ? 'bg-[#1E1B4B] text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#E05A47] hover:bg-[#C94B39] text-white text-xs font-semibold cursor-pointer"
            >
              Confirm Session
            </button>
          </div>
        </form>
      )}

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Goal & Milestone Checklists + Upcoming Sessions */}
        <div className="lg:col-span-7 space-y-6">
          {/* Milestones */}
          <div className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-base font-bold text-stone-900">
                {t.workspace.milestonesTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowMilestoneForm((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-800 hover:text-indigo-950 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Milestone</span>
              </button>
            </div>

            {showMilestoneForm && (
              <form
                onSubmit={handleAddMilestone}
                className="p-3.5 rounded-lg bg-stone-50 border border-stone-200 space-y-3"
              >
                <input
                  type="text"
                  required
                  value={msTitle}
                  onChange={(e) => setMsTitle(e.target.value)}
                  placeholder="Describe milestone (e.g. Attend Nairobi Tech Meetup with mentor)"
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-indigo-700 focus:outline-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <select
                      value={msCategory}
                      onChange={(e) =>
                        setMsCategory(e.target.value as MentorshipMilestone['category'])
                      }
                      className="rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium"
                    >
                      <option value="Local Context">Local Context</option>
                      <option value="Technical Calibration">Technical Calibration</option>
                      <option value="Network Access">Network Access</option>
                      <option value="Trial Readiness">Trial Readiness</option>
                    </select>
                    <input
                      type="text"
                      value={msDate}
                      onChange={(e) => setMsDate(e.target.value)}
                      className="rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs w-28"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-md bg-[#1E1B4B] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Milestone
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-stone-100">
              {milestones.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleMilestone(item.id)}
                  className="w-full py-3.5 flex items-start gap-3 text-left hover:bg-stone-50/70 rounded-lg px-2 -mx-2 transition-colors cursor-pointer"
                >
                  {item.completed ? (
                    <CheckSquare
                      className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Square
                      className="w-5 h-5 text-stone-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex-1 space-y-1">
                    <div
                      className={`text-sm font-medium leading-snug ${
                        item.completed ? 'line-through text-stone-400' : 'text-stone-900'
                      }`}
                    >
                      {item.title}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">Target {item.dueDate}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Sessions List */}
          <div className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-stone-900">
              1:1 Mentorship Sessions
            </h2>
            <div className="divide-y divide-stone-100">
              {sessions.map((ses) => (
                <div
                  key={ses.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span className="font-mono-tabular font-medium text-stone-800">
                        {ses.date} · {ses.time}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{ses.format}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-stone-900">{ses.title}</h3>
                    <p className="text-xs text-stone-500 inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      {ses.partnerName}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSessionStatus(ses.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      ses.status === 'Completed'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-indigo-700'
                    }`}
                  >
                    {ses.status === 'Completed' && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{ses.status}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Mentor Feedback Notes */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 sm:p-6 space-y-5">
          <h2 className="font-display text-base font-bold text-stone-900">
            {t.workspace.feedbackTitle}
          </h2>

          <form onSubmit={handleAddNote} className="space-y-3 pb-4 border-b border-stone-100">
            <div className="flex items-center gap-1.5">
              {(['Technical', 'Local Context', 'Network Intro'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNoteCategory(cat)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                    noteCategory === cat
                      ? 'bg-[#1E1B4B] text-white'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              required
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Add mentor calibration note, interview feedback, or warm network introduction update..."
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E1B4B] hover:bg-[#2B276B] text-white text-xs font-semibold py-2.5 px-4 transition-colors cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
              <span>Post Note to Workspace</span>
            </button>
          </form>

          <div className="space-y-4">
            {feedbackNotes.map((note) => (
              <article key={note.id} className="pb-4 border-b border-stone-100 last:border-b-0 last:pb-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-stone-900">{note.authorName}</span>
                  <span className="font-mono-tabular text-stone-400">{note.createdAt}</span>
                </div>
                <div className="text-[11px] font-medium text-indigo-800">
                  {note.category} · {t.roleLabels[note.authorRole]}
                </div>
                <p className="text-sm text-stone-600 leading-relaxed">{note.content}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
