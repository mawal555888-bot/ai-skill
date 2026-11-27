import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { AuthPortal } from './components/AuthPortal';
import { ImpactFooter } from './components/ImpactFooter';
import { MatchingEngine } from './components/MatchingEngine';
import { MentorshipTracker } from './components/MentorshipTracker';
import { Navbar } from './components/Navbar';
import { ReturnshipMarketplace } from './components/ReturnshipMarketplace';
import { AppProvider, useApp } from './context/AppContext';

const WorkspaceShell: React.FC = () => {
  const { currentUser, activeTab, setActiveTab, t, toastMessage, dismissToast } = useApp();

  if (!currentUser) {
    return (
      <>
        <AuthPortal />
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#1E1B4B] text-white px-4 py-3 rounded-lg shadow-lg text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F7] text-[#17171C]">
      <Navbar />

      {/* Workspace Quick Module Bar for Mobile & Tablet */}
      <div className="md:hidden bg-white border-b border-stone-200 px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
        {(
          [
            { id: 'matching', label: t.navMatching },
            { id: 'mentorship', label: t.navMentorship },
            { id: 'returnships', label: t.navReturnships },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 ${
              activeTab === tab.id
                ? 'bg-[#1E1B4B] text-white'
                : 'bg-stone-100 text-stone-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'matching' && <MatchingEngine />}
        {activeTab === 'mentorship' && <MentorshipTracker />}
        {activeTab === 'returnships' && <ReturnshipMarketplace />}
      </main>

      <ImpactFooter />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#1E1B4B] text-white px-4 py-3 rounded-lg shadow-lg text-xs font-medium"
        >
          <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <WorkspaceShell />
    </AppProvider>
  );
}
