import React, { useState } from 'react';
import { Globe, LogOut, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGE_LABELS } from '../i18n/translations';
import { LanguageCode, WorkspaceTab } from '../types';
import { AvatarWithFallback } from './AvatarWithFallback';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    language,
    setLanguage,
    t,
    activeTab,
    setActiveTab,
    readinessPercent,
    signOut,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!currentUser) return null;

  const navItems: { id: WorkspaceTab; label: string }[] = [
    { id: 'matching', label: t.navMatching },
    { id: 'mentorship', label: t.navMentorship },
    { id: 'returnships', label: t.navReturnships },
  ];

  const scrollToImpact = () => {
    setMobileMenuOpen(false);
    const el = document.getElementById('plp-impact-footer');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => setActiveTab('matching')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-[#1E1B4B] text-white font-display font-bold text-xs flex items-center justify-center">
            TB
          </span>
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#1E1B4B]">
            {t.brandName}
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary workspace navigation">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative py-5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#1E1B4B] font-semibold' : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E05A47]" />
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={scrollToImpact}
            className="py-5 text-sm font-medium text-stone-600 hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navImpact}
          </button>
        </nav>

        {/* Zone 3: Language, Saved Workspace Progress, User Badge & Sign Out */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          {/* Language Switcher */}
          <div className="flex items-center gap-1 border border-stone-200 rounded-lg px-2 py-1 bg-stone-50">
            <Globe className="w-3.5 h-3.5 text-stone-500 shrink-0" aria-hidden="true" />
            <select
              aria-label="Select interface language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-transparent text-xs font-semibold text-stone-800 focus:outline-none cursor-pointer pr-1"
            >
              {(Object.keys(LANGUAGE_LABELS) as LanguageCode[]).map((code) => (
                <option key={code} value={code}>
                  {LANGUAGE_LABELS[code]}
                </option>
              ))}
            </select>
          </div>

          {/* Saved Progress Indicator */}
          <button
            type="button"
            onClick={() => setActiveTab('mentorship')}
            className="text-right hidden xl:block cursor-pointer group"
          >
            <div className="text-[11px] text-stone-500 font-medium leading-none">
              {t.workspaceProgress}
            </div>
            <div className="font-mono-tabular text-xs font-semibold text-[#1E1B4B] group-hover:text-[#E05A47] mt-1">
              {readinessPercent}%
            </div>
          </button>

          <div className="h-6 w-px bg-stone-200" aria-hidden="true" />

          {/* User Profile Badge & Role Tag */}
          <div className="flex items-center gap-2.5">
            <AvatarWithFallback
              name={currentUser.name}
              src={currentUser.avatarUrl}
              sizeClass="w-9 h-9 text-xs"
            />
            <div className="leading-tight max-w-[170px]">
              <div className="text-xs font-semibold text-stone-900 truncate">
                {currentUser.name}
              </div>
              <div className="text-[11px] font-medium text-indigo-800 truncate">
                {t.roleLabels[currentUser.role]}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-100 hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.signOut}</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-100 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2.5">
              <AvatarWithFallback
                name={currentUser.name}
                src={currentUser.avatarUrl}
                sizeClass="w-9 h-9 text-xs"
              />
              <div>
                <div className="text-sm font-semibold text-stone-900">{currentUser.name}</div>
                <div className="text-xs text-indigo-800">
                  {t.roleLabels[currentUser.role]} · {readinessPercent}% {t.workspaceProgress}
                </div>
              </div>
            </div>
            <select
              aria-label="Mobile language selector"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="border border-stone-200 rounded-md px-2 py-1.5 text-xs font-semibold bg-stone-50"
            >
              {(Object.keys(LANGUAGE_LABELS) as LanguageCode[]).map((code) => (
                <option key={code} value={code}>
                  {code.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeTab === item.id
                    ? 'bg-indigo-50 text-[#1E1B4B] font-semibold'
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={scrollToImpact}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              {t.navImpact}
            </button>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.signOut}</span>
          </button>
        </div>
      )}
    </header>
  );
};
