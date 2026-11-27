import React from 'react';
import { useApp } from '../context/AppContext';

export const ImpactFooter: React.FC = () => {
  const { t, roles, talents, returnships, readinessPercent } = useApp();

  const appliedRolesCount = roles.filter((r) => r.status !== 'Matched').length;
  const invitedTalentsCount = talents.filter((tal) => tal.invited).length;
  const activeTrialsCount = returnships.filter((r) => r.applied).length;

  return (
    <footer
      id="plp-impact-footer"
      className="mt-16 bg-[#18163A] text-white border-t border-indigo-950"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold text-amber-300 tracking-wide">
              {t.impact.trackTag}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
              {t.impact.title}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">{t.impact.subtitle}</p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4 pt-2 lg:pt-0">
            <div className="border border-white/15 rounded-lg p-4 bg-white/5">
              <div className="font-mono-tabular text-2xl font-bold text-white">
                {appliedRolesCount}
              </div>
              <div className="text-xs text-slate-300 mt-1">Role Applications</div>
            </div>
            <div className="border border-white/15 rounded-lg p-4 bg-white/5">
              <div className="font-mono-tabular text-2xl font-bold text-amber-300">
                {invitedTalentsCount}
              </div>
              <div className="text-xs text-slate-300 mt-1">Fellowship Invites Sent</div>
            </div>
            <div className="border border-white/15 rounded-lg p-4 bg-white/5">
              <div className="font-mono-tabular text-2xl font-bold text-white">
                {readinessPercent}%
              </div>
              <div className="text-xs text-slate-300 mt-1">Cohort Readiness</div>
            </div>
            <div className="border border-white/15 rounded-lg p-4 bg-white/5">
              <div className="font-mono-tabular text-2xl font-bold text-emerald-300">
                {activeTrialsCount}
              </div>
              <div className="text-xs text-slate-300 mt-1">Active Paid Returnships</div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-300">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-medium text-white">{t.impact.sdg8}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-white">{t.impact.sdg10}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-white">{t.impact.sdg17}</span>
          </div>
          <div className="text-slate-400">
            TalentBridge Fellows · Power Learn Project Mini Hackathon
          </div>
        </div>
      </div>
    </footer>
  );
};
