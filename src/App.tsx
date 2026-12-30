/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnalyzerView } from './components/AnalyzerView';
import { AwarenessView } from './components/AwarenessView';
import { DashboardView } from './components/DashboardView';
import { Footer } from './components/Footer';
import { HelpView } from './components/HelpView';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { INITIAL_EXAMPLE_RECORDS } from './data/sampleEmails';
import type { AppView, EmailInput, SampleEmail, ScanRecord } from './types/phishshield';

const STORAGE_KEY_SCANS = 'phishshield_user_scans_v1';
const STORAGE_KEY_THEME = 'phishshield_theme_v1';

function loadUserScans(): ScanRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SCANS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [userScans, setUserScans] = useState<ScanRecord[]>(() => loadUserScans());
  const [prefillEmail, setPrefillEmail] = useState<EmailInput | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_THEME) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SCANS, JSON.stringify(userScans));
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [userScans]);

  const allRecords = [...userScans, ...INITIAL_EXAMPLE_RECORDS];

  const handleScanComplete = (record: ScanRecord) => {
    setUserScans((prev) => [record, ...prev].slice(0, 50));
  };

  const handleClearUserScans = () => {
    setUserScans([]);
  };

  const handleDeleteRecord = (id: string) => {
    setUserScans((prev) => prev.filter((rec) => rec.id !== id));
  };

  const handleTrySample = (sample: SampleEmail) => {
    setPrefillEmail({
      sender: sample.sender,
      subject: sample.subject,
      body: sample.body,
    });
    setActiveView('analyzer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-slate-900 dark:bg-[#0B1220] dark:text-slate-100 transition-colors duration-200">
      <Navbar activeView={activeView} onNavigate={setActiveView} />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            onNavigate={setActiveView}
            onTrySample={handleTrySample}
            totalScans={allRecords.length}
          />
        )}

        {activeView === 'analyzer' && (
          <AnalyzerView
            initialEmail={prefillEmail}
            onScanComplete={handleScanComplete}
            onOpenDashboard={() => {
              setActiveView('dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'dashboard' && (
          <DashboardView
            records={allRecords}
            onClearUserScans={handleClearUserScans}
            onDeleteRecord={handleDeleteRecord}
            onNewScan={() => {
              setActiveView('analyzer');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'awareness' && <AwarenessView />}

        {activeView === 'help' && <HelpView />}
      </main>

      <Footer
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onNavigate={setActiveView}
      />
    </div>
  );
}
