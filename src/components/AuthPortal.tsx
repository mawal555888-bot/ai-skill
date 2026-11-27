import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Globe,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGE_LABELS } from '../i18n/translations';
import { LanguageCode, UserRole } from '../types';

type AuthMode = 'signin' | 'signup' | 'reset';

const HOST_LOCATIONS = [
  'Nairobi, Kenya',
  'Kampala, Uganda',
  'Kigali, Rwanda',
  'Amman, Jordan',
  'Dakar, Senegal',
  'Berlin, Germany',
  'London, UK (EMEA Remote)',
  'Remote Global',
];

export const AuthPortal: React.FC = () => {
  const { language, setLanguage, t, loginDemo, signIn, signUp } = useApp();
  const [mode, setMode] = useState<AuthMode>('signin');
  const [heroImgError, setHeroImgError] = useState(false);

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>('talent');
  const [hostLocation, setHostLocation] = useState(HOST_LOCATIONS[0]);
  const [preferredLanguage, setPreferredLanguage] = useState<LanguageCode>(language);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  const handleModeSwitch = (next: AuthMode) => {
    setMode(next);
    setErrorMsg(null);
    setResetSent(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (mode === 'signin') {
      const res = signIn(email, password);
      if (!res.ok) setErrorMsg(res.error ?? 'Sign in failed.');
      return;
    }

    if (mode === 'signup') {
      const res = signUp({
        name,
        email,
        password,
        role,
        hostLocation,
        preferredLanguage,
      });
      if (!res.ok) setErrorMsg(res.error ?? 'Could not create account.');
      return;
    }

    if (mode === 'reset') {
      if (!email.trim() || !email.includes('@')) {
        setErrorMsg('Enter a valid email address to receive reset instructions.');
        return;
      }
      setResetSent(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F7] text-[#17171C] flex flex-col">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 items-stretch max-w-[1440px] w-full mx-auto">
        {/* Left Editorial Anchor Panel */}
        <section className="lg:col-span-6 relative flex flex-col justify-between bg-[#18163A] text-white overflow-hidden min-h-[380px] lg:min-h-screen">
          {!heroImgError ? (
            <img
              src="/src/assets/images/hero_collaboration_1795781154216.jpg"
              alt="Displaced tech professional and senior mentor collaborating at a desk"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#1E1B4B] via-[#27235C] to-[#13112B]" />
          )}

          {/* Measured contrast scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#110F29]/95 via-[#171438]/75 to-[#171438]/40" />

          <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#E05A47] flex items-center justify-center text-white font-display font-bold text-base shadow-sm">
                TB
              </div>
              <span className="font-display font-bold text-lg tracking-tight whitespace-nowrap">
                {t.brandName}
              </span>
            </div>
            <span className="text-xs font-medium text-amber-200/90 tracking-wide whitespace-nowrap hidden sm:inline">
              SDG 8 · 10 · 17
            </span>
          </div>

          <div className="relative z-10 p-6 sm:p-10 lg:p-12 space-y-6">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-medium text-amber-300 tracking-wide">
                {t.auth.heroEyebrow}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] tracking-tight text-white text-balance">
                {t.auth.heroTitle}
              </h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
                {t.auth.heroSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-xl">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  84%
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-snug">
                  {t.auth.statConversionLabel}
                </p>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-amber-300 tabular-nums">
                  420+
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-snug">
                  {t.auth.statPlacedLabel}
                </p>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  18
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-snug">
                  {t.auth.statMarketsLabel}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Right Interactive Auth Workspace */}
        <section className="lg:col-span-6 bg-white flex flex-col justify-between p-6 sm:p-10 lg:px-14 lg:py-10 border-l border-stone-200">
          {/* Top Language Switcher Row */}
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-stone-100">
            <span className="text-xs font-medium text-stone-500">
              Power Learn Project · Track 3
            </span>
            <div className="flex items-center gap-1.5" role="group" aria-label="Language switcher">
              <Globe className="w-4 h-4 text-stone-400 mr-1" aria-hidden="true" />
              {(Object.keys(LANGUAGE_LABELS) as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setLanguage(code);
                    setPreferredLanguage(code);
                  }}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === code
                      ? 'bg-[#1E1B4B] text-white'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="my-auto py-6 max-w-lg w-full mx-auto space-y-7">
            {/* Instant Demo Login (1-Click) for Judges */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-sm font-bold text-[#1E1B4B] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                    {t.auth.demoHeading}
                  </h2>
                  <p className="text-xs text-stone-600 mt-0.5">{t.auth.demoSubheading}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => loginDemo('talent')}
                  className="flex flex-col items-start gap-1 p-3 rounded-lg bg-white border border-stone-200 hover:border-indigo-700 hover:bg-indigo-50/40 text-left transition-all cursor-pointer group"
                >
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-[#1E1B4B] group-hover:text-indigo-800">
                    <GraduationCap className="w-3.5 h-3.5 text-[#E05A47]" aria-hidden="true" />
                    <span className="leading-tight">{t.auth.demoTalentBtn}</span>
                  </span>
                  <span className="text-[11px] text-stone-500">Amina Hassan · Nairobi</span>
                </button>

                <button
                  type="button"
                  onClick={() => loginDemo('mentor')}
                  className="flex flex-col items-start gap-1 p-3 rounded-lg bg-white border border-stone-200 hover:border-indigo-700 hover:bg-indigo-50/40 text-left transition-all cursor-pointer group"
                >
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-[#1E1B4B] group-hover:text-indigo-800">
                    <Compass className="w-3.5 h-3.5 text-indigo-700" aria-hidden="true" />
                    <span className="leading-tight">{t.auth.demoMentorBtn}</span>
                  </span>
                  <span className="text-[11px] text-stone-500">Claire Beaumont · VP Eng</span>
                </button>

                <button
                  type="button"
                  onClick={() => loginDemo('partner')}
                  className="flex flex-col items-start gap-1 p-3 rounded-lg bg-white border border-stone-200 hover:border-indigo-700 hover:bg-indigo-50/40 text-left transition-all cursor-pointer group"
                >
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-[#1E1B4B] group-hover:text-indigo-800">
                    <Briefcase className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                    <span className="leading-tight">{t.auth.demoPartnerBtn}</span>
                  </span>
                  <span className="text-[11px] text-stone-500">David Ochieng · SavannahPay</span>
                </button>
              </div>
            </div>

            {/* Auth Mode Switcher */}
            <div>
              <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg mb-6">
                <button
                  type="button"
                  onClick={() => handleModeSwitch('signin')}
                  className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'signin'
                      ? 'bg-white text-[#1E1B4B] shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t.auth.tabSignIn}
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch('signup')}
                  className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-white text-[#1E1B4B] shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t.auth.tabCreateAccount}
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch('reset')}
                  className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'reset'
                      ? 'bg-white text-[#1E1B4B] shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t.auth.tabReset}
                </button>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              {mode === 'reset' && resetSent ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-900 font-display font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                    {t.auth.resetSuccessTitle}
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    {t.auth.resetSuccessDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleModeSwitch('signin')}
                    className="text-xs font-semibold text-indigo-800 hover:underline cursor-pointer"
                  >
                    {t.auth.backToSignIn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {mode === 'signup' && (
                    <div>
                      <label
                        htmlFor="auth-name"
                        className="block text-xs font-semibold text-stone-700 mb-1.5"
                      >
                        {t.auth.fullNameLabel}
                      </label>
                      <input
                        id="auth-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Amina Hassan"
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="auth-email"
                      className="block text-xs font-semibold text-stone-700 mb-1.5"
                    >
                      {t.auth.emailLabel}
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="amina.hassan@fellows.org"
                      className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
                    />
                  </div>

                  {mode !== 'reset' && (
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="auth-password"
                          className="block text-xs font-semibold text-stone-700"
                        >
                          {t.auth.passwordLabel}
                        </label>
                        {mode === 'signin' && (
                          <button
                            type="button"
                            onClick={() => handleModeSwitch('reset')}
                            className="text-xs font-medium text-indigo-700 hover:text-indigo-900 cursor-pointer"
                          >
                            {t.auth.forgotPasswordLink}
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <input
                          id="auth-password"
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={mode === 'signup' ? 'Minimum 6 characters' : 'Enter your password'}
                          className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {mode === 'signup' && (
                    <>
                      <div>
                        <span className="block text-xs font-semibold text-stone-700 mb-1.5">
                          {t.auth.roleLabel}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {(['talent', 'mentor', 'partner'] as UserRole[]).map((r) => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => setRole(r)}
                              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                                role === r
                                  ? 'border-[#1E1B4B] bg-indigo-50/70 text-[#1E1B4B]'
                                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                              }`}
                            >
                              <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span className="truncate">{t.roleLabels[r]}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="auth-location"
                            className="block text-xs font-semibold text-stone-700 mb-1.5"
                          >
                            {t.auth.hostLocationLabel}
                          </label>
                          <select
                            id="auth-location"
                            value={hostLocation}
                            onChange={(e) => setHostLocation(e.target.value)}
                            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
                          >
                            {HOST_LOCATIONS.map((loc) => (
                              <option key={loc} value={loc}>
                                {loc}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="auth-lang"
                            className="block text-xs font-semibold text-stone-700 mb-1.5"
                          >
                            {t.auth.preferredLangLabel}
                          </label>
                          <select
                            id="auth-lang"
                            value={preferredLanguage}
                            onChange={(e) => {
                              const nextLang = e.target.value as LanguageCode;
                              setPreferredLanguage(nextLang);
                              setLanguage(nextLang);
                            }}
                            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
                          >
                            {(Object.keys(LANGUAGE_LABELS) as LanguageCode[]).map((code) => (
                              <option key={code} value={code}>
                                {LANGUAGE_LABELS[code]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#1E1B4B] hover:bg-[#2B276B] text-white font-semibold text-sm py-3 px-4 transition-colors cursor-pointer"
                  >
                    <span>
                      {mode === 'signin'
                        ? t.auth.signInBtn
                        : mode === 'signup'
                        ? t.auth.createAccountBtn
                        : t.auth.sendResetBtn}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
            <span>Demo credentials: amina.hassan@fellows.org / DemoPassword123!</span>
            <span>Session persisted locally</span>
          </div>
        </section>
      </div>
    </div>
  );
};
