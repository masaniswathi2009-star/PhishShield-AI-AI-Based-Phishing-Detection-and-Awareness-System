import { Moon, Sun } from 'lucide-react';
import type { AppView } from '../types/phishshield';
import { ShieldLogo } from './ShieldLogo';

interface FooterProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onNavigate: (view: AppView) => void;
}

export function Footer({ darkMode, onToggleDarkMode, onNavigate }: FooterProps) {
  const goTo = (view: AppView) => {
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1220] text-slate-300 border-t border-slate-800/90 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 text-white font-bold text-base" style={{ fontFamily: 'var(--font-display)' }}>
              <ShieldLogo className="w-6 h-6" />
              <span>PhishShield AI</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              An educational CSE Capstone Mini Project demonstrating how AI-assisted analysis helps people recognize suspicious emails and build safer online habits.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm">
            <div className="space-y-2.5">
              <p className="font-semibold text-white">Sections</p>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <button type="button" onClick={() => goTo('home')} className="hover:text-white transition-colors cursor-pointer">
                    Home
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => goTo('analyzer')} className="hover:text-white transition-colors cursor-pointer">
                    Email Analyzer
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => goTo('dashboard')} className="hover:text-white transition-colors cursor-pointer">
                    Result Dashboard
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-semibold text-white">Learn</p>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <button type="button" onClick={() => goTo('awareness')} className="hover:text-white transition-colors cursor-pointer">
                    Phishing Awareness
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => goTo('help')} className="hover:text-white transition-colors cursor-pointer">
                    Cybersecurity Help
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-semibold text-white">Appearance</p>
              <button
                type="button"
                onClick={onToggleDarkMode}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-300" />}
                <span>{darkMode ? 'Light Workspace' : 'Dark Workspace'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>PhishShield AI · CSE Capstone Mini Project · Educational Use Only</p>
          <p>All pre-loaded sample emails are fictional demonstrations.</p>
        </div>
      </div>
    </footer>
  );
}
