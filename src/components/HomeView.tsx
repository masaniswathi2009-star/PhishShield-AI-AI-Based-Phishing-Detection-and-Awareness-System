import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  LayoutDashboard,
  MailSearch,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { MEDIA_ASSETS, SAMPLE_EMAILS } from '../data/sampleEmails';
import type { AppView, SampleEmail } from '../types/phishshield';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  onTrySample: (sample: SampleEmail) => void;
  totalScans: number;
}

export function HomeView({ onNavigate, onTrySample, totalScans }: HomeViewProps) {
  const [heroError, setHeroError] = useState(false);

  const navigateTo = (view: AppView) => {
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Deep navy hero band */}
      <section className="bg-[#0B1220] text-white border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-blue-400">
                CSE Capstone Mini Project · AI-Assisted Cybersecurity
              </p>
              <h1
                className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Spot phishing emails before they trick you
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                PhishShield AI helps students and everyday users inspect suspicious messages, highlight manipulative warning signs, and learn practical cybersecurity habits in plain language.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigateTo('analyzer')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Analyze an Email</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('awareness')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Learn Warning Signs</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-slate-700/70 bg-slate-900">
                {!heroError ? (
                  <img
                    src={MEDIA_ASSETS.heroShield}
                    alt="Geometric blue cybersecurity shield protecting digital layers"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroError(true)}
                    className="w-full h-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex flex-col items-center justify-center p-8 text-center">
                    <ShieldCheck className="w-16 h-16 text-blue-400" />
                    <p className="mt-4 text-sm font-medium text-slate-200">
                      Intelligent Email Threat Defense
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-column capability strip below the hero split */}
          <div className="mt-14 pt-10 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <MailSearch className="w-5 h-5 text-blue-400" />
              <h2 className="mt-3 text-base font-semibold text-white">Email Inspection</h2>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                Paste any message or load fictional scam samples to analyze sender, subject, and body wording.
              </p>
            </div>
            <div>
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <h2 className="mt-3 text-base font-semibold text-white">Warning Alerts</h2>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                Highlights urgent deadlines, lookalike domains, suspicious links, and credential traps clearly.
              </p>
            </div>
            <div>
              <LayoutDashboard className="w-5 h-5 text-blue-400" />
              <h2 className="mt-3 text-base font-semibold text-white">Result Dashboard</h2>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                Review verdict labels, risk scores, and {totalScans} saved local analysis records in one place.
              </p>
            </div>
            <div>
              <BookOpen className="w-5 h-5 text-blue-400" />
              <h2 className="mt-3 text-base font-semibold text-white">Cyber Awareness</h2>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                Interactive examples and beginner-friendly guidance explain common online scams and prevention steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project introduction & purpose */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white" style={{ textWrap: 'balance' }}>
              Purpose of this project
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Phishing attacks remain one of the most common entry points for account theft and online fraud because they rely on human psychology—fear, urgency, and trust—rather than breaking complex software.
            </p>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Built as a beginner-friendly Computer Science &amp; Engineering capstone project, PhishShield AI pairs live AI email evaluation with clear visual explanations so users do not just see a verdict—they understand <em>why</em> a message is safe or risky.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-6">
              <p className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400 tabular-nums">01</p>
              <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">Paste or Load Sample</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Enter an email’s sender, subject, and body, or pick one of our fictional demo emails.
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-6">
              <p className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400 tabular-nums">02</p>
              <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">AI Threat Analysis</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Evaluates urgency, domain spoofing, links, password requests, and wording clues.
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-6">
              <p className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400 tabular-nums">03</p>
              <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">Learn &amp; Stay Safe</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Inspect highlighted phrases, clear warning alerts, and step-by-step safety recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Try a fictional sample directly */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="rounded-2xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Try a fictional sample email
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Select any demonstration message below to open it in the Email Analyzer.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('analyzer')}
              className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Open blank analyzer
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {SAMPLE_EMAILS.slice(0, 4).map((sample) => (
              <div
                key={sample.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{sample.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono truncate">{sample.sender}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {sample.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 truncate max-w-2xl">
                    Subject: {sample.subject}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onTrySample(sample)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  <span>Inspect sample</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
