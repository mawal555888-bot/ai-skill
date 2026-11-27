import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Search,
  Send,
  SlidersHorizontal,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DomainCategory, TalentProfile } from '../types';
import { AvatarWithFallback } from './AvatarWithFallback';

const DOMAINS: DomainCategory[] = [
  'All',
  'Software Engineering',
  'Data',
  'Design',
  'Finance',
  'Operations',
];

export const MatchingEngine: React.FC = () => {
  const { currentUser, t, talents, roles, applyToRole, inviteTalent } = useApp();

  const [viewMode, setViewMode] = useState<'roles' | 'talent'>(
    currentUser?.role === 'partner' ? 'talent' : 'roles'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<DomainCategory>('All');
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('All');
  const [remoteFilter, setRemoteFilter] = useState<string>('All');
  const [minMatch, setMinMatch] = useState<number>(80);

  // Invite modal state
  const [selectedCandidate, setSelectedCandidate] = useState<TalentProfile | null>(null);
  const [inviteMessage, setInviteMessage] = useState(
    'We reviewed your verified skills profile and would like to invite you for a 30-minute technical conversation regarding an 8-week paid returnship.'
  );

  const filteredRoles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return roles.filter((role) => {
      if (domainFilter !== 'All' && role.domain !== domainFilter) return false;
      if (availabilityFilter !== 'All' && role.availabilityNeeded !== availabilityFilter)
        return false;
      if (remoteFilter === 'Remote' && !role.remoteType.toLowerCase().includes('remote'))
        return false;
      if (remoteFilter === 'Hybrid' && !role.remoteType.toLowerCase().includes('hybrid'))
        return false;
      if (role.matchScore < minMatch) return false;
      if (!q) return true;
      return (
        role.title.toLowerCase().includes(q) ||
        role.company.toLowerCase().includes(q) ||
        role.location.toLowerCase().includes(q) ||
        role.requiredSkills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [roles, domainFilter, availabilityFilter, remoteFilter, minMatch, searchQuery]);

  const filteredTalents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return talents.filter((tal) => {
      if (domainFilter !== 'All' && tal.domain !== domainFilter) return false;
      if (availabilityFilter !== 'All' && tal.availability !== availabilityFilter) return false;
      if (remoteFilter === 'Remote' && !tal.remoteReadiness.toLowerCase().includes('remote'))
        return false;
      if (remoteFilter === 'Hybrid' && !tal.remoteReadiness.toLowerCase().includes('hybrid'))
        return false;
      if (tal.matchScore < minMatch) return false;
      if (!q) return true;
      return (
        tal.name.toLowerCase().includes(q) ||
        tal.headline.toLowerCase().includes(q) ||
        tal.hostLocation.toLowerCase().includes(q) ||
        tal.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [talents, domainFilter, availabilityFilter, remoteFilter, minMatch, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    setDomainFilter('All');
    setAvailabilityFilter('All');
    setRemoteFilter('All');
    setMinMatch(80);
  };

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCandidate) return;
    inviteTalent(selectedCandidate.id, inviteMessage);
    setSelectedCandidate(null);
  };

  return (
    <section className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-stone-200">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold text-indigo-800 tracking-wide">
            {t.workspace.greetingPrefix} · {currentUser?.hostLocation}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17171C] tracking-tight">
            {t.workspace.matchingTitle}
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">{t.workspace.matchingSubtitle}</p>
        </div>

        {/* Perspective Switcher */}
        <div className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('roles')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'roles'
                ? 'bg-white text-[#1E1B4B] shadow-sm'
                : 'text-stone-600 hover:text-stone-950'
            }`}
          >
            {t.workspace.viewRolesTab} ({roles.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('talent')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'talent'
                ? 'bg-white text-[#1E1B4B] shadow-sm'
                : 'text-stone-600 hover:text-stone-950'
            }`}
          >
            {t.workspace.viewTalentTab} ({talents.length})
          </button>
        </div>
      </div>

      {/* Search & Multi-Axis Filter Bar */}
      <div className="bg-white border border-stone-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.workspace.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-stone-300 rounded-lg bg-stone-50/50 focus:bg-white focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
            />
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by availability"
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="w-full py-2.5 px-3 text-xs font-medium border border-stone-300 rounded-lg bg-white text-stone-800 focus:border-indigo-700 focus:outline-none"
            >
              <option value="All">All Availability</option>
              <option value="Immediate">Immediate</option>
              <option value="Within 2 Weeks">Within 2 Weeks</option>
              <option value="Part-Time Trial">Part-Time Trial</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by work mode"
              value={remoteFilter}
              onChange={(e) => setRemoteFilter(e.target.value)}
              className="w-full py-2.5 px-3 text-xs font-medium border border-stone-300 rounded-lg bg-white text-stone-800 focus:border-indigo-700 focus:outline-none"
            >
              <option value="All">Remote & Host City</option>
              <option value="Remote">Remote Ready</option>
              <option value="Hybrid">Hybrid Host City</option>
            </select>
          </div>

          <div className="md:col-span-3 flex items-center gap-2 border border-stone-300 rounded-lg px-3 py-2 bg-white">
            <SlidersHorizontal className="w-3.5 h-3.5 text-stone-500 shrink-0" aria-hidden="true" />
            <label htmlFor="min-match-select" className="text-xs text-stone-600 whitespace-nowrap">
              Min Match:
            </label>
            <select
              id="min-match-select"
              value={minMatch}
              onChange={(e) => setMinMatch(Number(e.target.value))}
              className="w-full text-xs font-semibold text-[#1E1B4B] bg-transparent focus:outline-none font-mono-tabular"
            >
              <option value={80}>80%+</option>
              <option value={88}>88%+</option>
              <option value={92}>92%+</option>
            </select>
          </div>
        </div>

        {/* Domain Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {DOMAINS.map((domain) => (
            <button
              key={domain}
              type="button"
              onClick={() => setDomainFilter(domain)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                domainFilter === domain
                  ? 'bg-[#1E1B4B] text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {viewMode === 'roles' ? (
        filteredRoles.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-xl p-10 text-center space-y-3">
            <p className="font-display font-semibold text-stone-900">
              No matched roles meet these filter criteria.
            </p>
            <p className="text-xs text-stone-500">
              Broaden the minimum match threshold or clear domain filters to see all verified opportunities.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg bg-[#1E1B4B] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredRoles.map((role) => {
              const isApplied = role.status !== 'Matched';
              return (
                <article
                  key={role.id}
                  className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 hover:border-stone-300 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
                          <span className="font-semibold text-stone-800">{role.company}</span>
                          <span aria-hidden="true">·</span>
                          <span>{role.domain}</span>
                          <span aria-hidden="true">·</span>
                          <span>{role.remoteType}</span>
                        </div>
                        <h2 className="font-display text-lg font-bold text-[#17171C] leading-snug">
                          {role.title}
                        </h2>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="font-mono-tabular text-lg font-bold text-[#1E1B4B]">
                          {role.matchScore}%
                        </div>
                        <div className="text-[11px] text-stone-500">Skill Match</div>
                      </div>
                    </div>

                    <p className="text-sm text-stone-600 leading-relaxed">{role.description}</p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-600 pt-1">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                        {role.location}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular font-medium text-stone-800">
                        {role.compensation}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{role.availabilityNeeded}</span>
                    </div>

                    <div className="text-xs text-stone-500 pt-1">
                      <span className="font-medium text-stone-700">Skills:</span>{' '}
                      {role.requiredSkills.join(' · ')}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-stone-500">
                      Sponsor: <span className="font-medium text-stone-800">{role.localNetworkSponsor}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-semibold ${
                          role.status === 'Interview Invited'
                            ? 'text-emerald-700'
                            : role.status === 'Applied'
                            ? 'text-indigo-800'
                            : 'text-stone-500'
                        }`}
                      >
                        {role.status}
                      </span>
                      {!isApplied ? (
                        <button
                          type="button"
                          onClick={() => applyToRole(role.id)}
                          className="px-4 py-2 rounded-lg bg-[#1E1B4B] hover:bg-[#2B276B] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {t.workspace.applyOneClick}
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-stone-100 text-stone-700 text-xs font-semibold whitespace-nowrap shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                          {role.status === 'Interview Invited'
                            ? 'Interview Invited'
                            : t.workspace.appliedLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : filteredTalents.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-xl p-10 text-center space-y-3">
          <p className="font-display font-semibold text-stone-900">
            No verified fellows match your current filters.
          </p>
          <p className="text-xs text-stone-500">
            Adjust availability, remote readiness, or search terms to view the full talent directory.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-lg bg-[#1E1B4B] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredTalents.map((tal) => (
            <article
              key={tal.id}
              className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 hover:border-stone-300 transition-colors"
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <AvatarWithFallback
                      name={tal.name}
                      src={tal.avatarUrl}
                      sizeClass="w-12 h-12 text-sm"
                    />
                    <div className="space-y-0.5">
                      <h2 className="font-display text-lg font-bold text-[#17171C] leading-snug">
                        {tal.name}
                      </h2>
                      <p className="text-xs font-medium text-stone-700">{tal.headline}</p>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-stone-500 pt-0.5">
                        <span>{tal.hostLocation}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tal.remoteReadiness}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{tal.yearsExperience} yrs exp</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono-tabular text-lg font-bold text-[#1E1B4B]">
                      {tal.matchScore}%
                    </div>
                    <div className="text-[11px] text-stone-500">Match</div>
                  </div>
                </div>

                <p className="text-sm text-stone-600 leading-relaxed">{tal.summary}</p>

                <div className="text-xs text-stone-700 space-y-1 pt-1">
                  <div>
                    <span className="font-semibold text-stone-900">Verified:</span>{' '}
                    {tal.verifiedCredentials}
                  </div>
                  <div>
                    <span className="font-semibold text-stone-900">Core Skills:</span>{' '}
                    {tal.skills.join(' · ')}
                  </div>
                  <div className="text-stone-500">
                    Languages: {tal.languages.join(', ')} · Availability: {tal.availability}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-stone-500">
                  Origin: {tal.originCountry} · Domain: {tal.domain}
                </span>

                {tal.invited ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold whitespace-nowrap shrink-0">
                    <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.workspace.invitedLabel}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedCandidate(tal)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E05A47] hover:bg-[#C94B39] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.workspace.sendInvite}</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Invite Modal */}
      {selectedCandidate && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="invite-modal-title"
        >
          <div className="bg-white border border-stone-200 rounded-xl max-w-lg w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-indigo-800">Skills-First Interview Invite</p>
                <h3
                  id="invite-modal-title"
                  className="font-display text-lg font-bold text-stone-900 mt-0.5"
                >
                  Invite {selectedCandidate.name}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">{selectedCandidate.headline}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendInvite} className="space-y-4">
              <div>
                <label
                  htmlFor="invite-note-input"
                  className="block text-xs font-semibold text-stone-700 mb-1.5"
                >
                  Proposed Interview / Returnship Note
                </label>
                <textarea
                  id="invite-note-input"
                  rows={4}
                  required
                  value={inviteMessage}
                  onChange={(e) => setInviteMessage(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedCandidate(null)}
                  className="px-4 py-2 rounded-lg border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#1E1B4B] hover:bg-[#2B276B] text-white text-xs font-semibold cursor-pointer"
                >
                  Send Invite Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
