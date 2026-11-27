import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Plus,
  Square,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DomainCategory, ReturnshipOpportunity } from '../types';

export const ReturnshipMarketplace: React.FC = () => {
  const { currentUser, t, returnships, applyToReturnship, toggleDeliverable, createReturnship } =
    useApp();

  const [durationFilter, setDurationFilter] = useState<'all' | 'short' | 'mid' | 'long'>('all');
  const [domainFilter, setDomainFilter] = useState<DomainCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(returnships[0]?.id ?? null);
  const [showPostModal, setShowPostModal] = useState(false);

  // Post New Paid Returnship form state
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState(currentUser?.organization || 'SavannahPay Africa');
  const [domain, setDomain] = useState<ReturnshipOpportunity['domain']>('Software Engineering');
  const [durationWeeks, setDurationWeeks] = useState(8);
  const [stipend, setStipend] = useState('$1,500 / mo');
  const [location, setLocation] = useState(currentUser?.hostLocation || 'Nairobi, Kenya');
  const [remoteReadiness, setRemoteReadiness] =
    useState<ReturnshipOpportunity['remoteReadiness']>('Hybrid');
  const [mentorName, setMentorName] = useState('Claire Beaumont');
  const [conversionRole, setConversionRole] = useState('Full-Time Software Engineer ($2,900/mo)');
  const [description, setDescription] = useState('');
  const [skillsInput, setSkillsInput] = useState('TypeScript, React, Node.js');
  const [deliverablesInput, setDeliverablesInput] = useState(
    'Week 1–2: Architecture & code onboarding\nWeek 3–6: Ship production feature module\nWeek 7–8: Stakeholder demo & conversion review'
  );

  const filteredReturnships = useMemo(() => {
    return returnships.filter((item) => {
      if (domainFilter !== 'All' && item.domain !== domainFilter) return false;
      if (durationFilter === 'short' && item.durationWeeks > 6) return false;
      if (durationFilter === 'mid' && (item.durationWeeks < 7 || item.durationWeeks > 9))
        return false;
      if (durationFilter === 'long' && item.durationWeeks < 10) return false;
      return true;
    });
  }, [returnships, domainFilter, durationFilter]);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    const deliverables = deliverablesInput
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const skills = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    createReturnship({
      title: title.trim(),
      company: company.trim(),
      domain,
      durationWeeks,
      stipend: stipend.trim(),
      location: location.trim(),
      remoteReadiness,
      mentorName: mentorName.trim(),
      mentorTitle: 'Assigned Industry Mentor',
      conversionRole: conversionRole.trim(),
      description: description.trim(),
      skills,
      deliverables:
        deliverables.length > 0
          ? deliverables
          : ['Week 1–4: Core project deliverable & mentor review'],
    });

    setTitle('');
    setDescription('');
    setShowPostModal(false);
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-stone-200">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold text-indigo-800 tracking-wide">
            4-to-12 Week Paid Trials · Full-Time Conversion Pathways
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17171C] tracking-tight">
            {t.workspace.returnshipsTitle}
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">{t.workspace.returnshipsSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowPostModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#E05A47] hover:bg-[#C94B39] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{t.workspace.postReturnship}</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {(
            [
              'All',
              'Software Engineering',
              'Data',
              'Design',
              'Finance',
              'Operations',
            ] as DomainCategory[]
          ).map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => setDomainFilter(dom)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                domainFilter === dom
                  ? 'bg-[#1E1B4B] text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg self-start md:self-auto">
          {[
            { id: 'all', label: 'All Durations' },
            { id: 'short', label: '4–6 Wks' },
            { id: 'mid', label: '8 Wks' },
            { id: 'long', label: '12 Wks' },
          ].map((dur) => (
            <button
              key={dur.id}
              type="button"
              onClick={() => setDurationFilter(dur.id as typeof durationFilter)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                durationFilter === dur.id
                  ? 'bg-white text-[#1E1B4B] shadow-sm font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {dur.label}
            </button>
          ))}
        </div>
      </div>

      {/* Returnship Cards */}
      {filteredReturnships.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-xl p-10 text-center space-y-3">
          <p className="font-display font-semibold text-stone-900">
            No paid returnships match this duration or domain filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setDomainFilter('All');
              setDurationFilter('all');
            }}
            className="px-4 py-2 rounded-lg bg-[#1E1B4B] text-white text-xs font-semibold cursor-pointer"
          >
            Show All Paid Trials
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReturnships.map((item) => {
            const doneCount = item.deliverables.filter((d) => d.completed).length;
            const totalDel = Math.max(1, item.deliverables.length);
            const conversionReadiness = Math.round((doneCount / totalDel) * 100);
            const isExpanded = expandedId === item.id;

            return (
              <article
                key={item.id}
                className="bg-white border border-stone-200 rounded-xl overflow-hidden transition-colors hover:border-stone-300"
              >
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
                        <span className="font-semibold text-stone-800">{item.company}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.domain}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.remoteReadiness}</span>
                      </div>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-[#17171C]">
                        {item.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-left lg:text-right">
                        <div className="font-mono-tabular text-base font-bold text-[#1E1B4B]">
                          {item.stipend}
                        </div>
                        <div className="text-xs text-stone-500 font-mono-tabular">
                          {item.durationWeeks} weeks paid trial
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-stone-600 leading-relaxed max-w-4xl">
                    {item.description}
                  </p>

                  {/* Structured Info Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-stone-100 text-xs">
                    <div>
                      <div className="text-stone-500">{t.workspace.mentorSupport}</div>
                      <div className="font-semibold text-stone-900 mt-0.5">{item.mentorName}</div>
                      <div className="text-stone-500">{item.mentorTitle}</div>
                    </div>
                    <div>
                      <div className="text-stone-500">{t.workspace.conversionPathway}</div>
                      <div className="font-semibold text-stone-900 mt-0.5">
                        {item.conversionRole}
                      </div>
                      <div className="text-emerald-700 font-medium">{item.conversionRate}</div>
                    </div>
                    <div>
                      <div className="text-stone-500">Conversion Readiness</div>
                      <div className="font-mono-tabular font-bold text-[#1E1B4B] mt-0.5">
                        {conversionReadiness}% ({doneCount}/{item.deliverables.length} deliverables)
                      </div>
                      <div className="text-stone-500">Status: {item.statusLabel}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="text-xs text-stone-500">
                      <span className="font-semibold text-stone-700">Skills:</span>{' '}
                      {item.skills.join(' · ')}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50 whitespace-nowrap cursor-pointer"
                      >
                        <span>
                          {isExpanded ? 'Hide Trial Milestones' : 'Track Trial & Deliverables'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>

                      {item.applied ? (
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold whitespace-nowrap">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{item.statusLabel}</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            applyToReturnship(item.id);
                            setExpandedId(item.id);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E1B4B] hover:bg-[#2B276B] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>{t.workspace.applyToTrial}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expandable Trial Deliverables & Conversion Readiness Tracker */}
                {isExpanded && (
                  <div className="bg-stone-50 border-t border-stone-200 px-5 sm:px-6 py-4 space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-xs font-bold text-[#1E1B4B] uppercase tracking-wider">
                        {t.workspace.deliverablesTitle}
                      </h3>
                      <span className="font-mono-tabular text-xs font-semibold text-[#1E1B4B]">
                        {conversionReadiness}% Conversion Ready
                      </span>
                    </div>

                    <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 transition-all duration-300"
                        style={{ width: `${conversionReadiness}%` }}
                      />
                    </div>

                    <div className="divide-y divide-stone-200/80">
                      {item.deliverables.map((del) => (
                        <button
                          key={del.id}
                          type="button"
                          onClick={() => toggleDeliverable(item.id, del.id)}
                          className="w-full py-2.5 flex items-center gap-3 text-left hover:bg-white/70 rounded px-2 -mx-2 transition-colors cursor-pointer"
                        >
                          {del.completed ? (
                            <CheckSquare
                              className="w-4 h-4 text-emerald-600 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <Square className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
                          )}
                          <span
                            className={`text-xs sm:text-sm ${
                              del.completed ? 'line-through text-stone-400' : 'text-stone-800'
                            }`}
                          >
                            {del.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Modal to Post a New Paid Returnship */}
      {showPostModal && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[1px] flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="post-returnship-title"
        >
          <div className="bg-white border border-stone-200 rounded-xl max-w-2xl w-full p-6 space-y-5 shadow-xl my-8">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-stone-100">
              <div>
                <p className="text-xs font-semibold text-indigo-800">Hiring Partner Studio</p>
                <h3
                  id="post-returnship-title"
                  className="font-display text-lg font-bold text-stone-900 mt-0.5"
                >
                  Post a 4-to-12 Week Paid Returnship
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handlePublish} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Returnship Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Cloud Security — 8-Week Paid Trial"
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-indigo-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-indigo-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Domain</label>
                  <select
                    value={domain}
                    onChange={(e) =>
                      setDomain(e.target.value as ReturnshipOpportunity['domain'])
                    }
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Data">Data</option>
                    <option value="Design">Design</option>
                    <option value="Finance">Finance</option>
                    <option value="Operations">Operations</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Duration (Weeks)
                  </label>
                  <select
                    value={durationWeeks}
                    onChange={(e) => setDurationWeeks(Number(e.target.value))}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm bg-white font-mono-tabular"
                  >
                    <option value={4}>4 Weeks</option>
                    <option value={6}>6 Weeks</option>
                    <option value={8}>8 Weeks</option>
                    <option value={12}>12 Weeks</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Monthly Stipend
                  </label>
                  <input
                    type="text"
                    required
                    value={stipend}
                    onChange={(e) => setStipend(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm font-mono-tabular"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Host Location
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Work Mode
                  </label>
                  <select
                    value={remoteReadiness}
                    onChange={(e) =>
                      setRemoteReadiness(
                        e.target.value as ReturnshipOpportunity['remoteReadiness']
                      )
                    }
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="Remote Global">Remote Global</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Host City">Host City</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Assigned Mentor
                  </label>
                  <input
                    type="text"
                    required
                    value={mentorName}
                    onChange={(e) => setMentorName(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Full-Time Conversion Role
                  </label>
                  <input
                    type="text"
                    required
                    value={conversionRole}
                    onChange={(e) => setConversionRole(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Required Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    value={skillsInput}
                    onChange={(e) => setSkillsInput(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Scope & Mentorship Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what the fellow will ship and how local team integration works..."
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Trial Deliverables (one per line)
                </label>
                <textarea
                  rows={3}
                  value={deliverablesInput}
                  onChange={(e) => setDeliverablesInput(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-xs font-mono-tabular"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="px-4 py-2 rounded-lg border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#E05A47] hover:bg-[#C94B39] text-white text-xs font-semibold cursor-pointer"
                >
                  Publish Paid Trial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
