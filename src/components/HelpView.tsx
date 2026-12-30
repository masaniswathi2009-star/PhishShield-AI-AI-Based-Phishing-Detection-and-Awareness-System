import {
  CheckCircle2,
  ChevronDown,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/sampleEmails';

const SAFETY_CHECKLIST = [
  'Check the sender email address carefully after the “@” symbol, not just the display name.',
  'Pause when a message threatens account suspension or demands action within a few hours.',
  'Hover over links to preview the real URL before clicking anything.',
  'Never share passwords, OTP verification codes, or card CVV numbers over email.',
  'Open official websites or apps manually instead of using sign-in links from emails.',
  'Turn on Two-Factor Authentication (2FA) for email, banking, and campus accounts.',
];

const RESPONSE_STEPS = [
  {
    step: '01',
    title: 'Disconnect & stop entering data',
    detail: 'Close the webpage immediately if you clicked a suspicious link. Do not download files or submit any extra information.',
  },
  {
    step: '02',
    title: 'Change affected passwords right away',
    detail: 'From a clean browser tab, update the password on the affected account and any other account sharing that same password.',
  },
  {
    step: '03',
    title: 'Enable Two-Factor Authentication',
    detail: 'Adding an authenticator app or verification prompt blocks attackers even if they learned your password.',
  },
  {
    step: '04',
    title: 'Report the message',
    detail: 'Forward suspicious campus messages to your IT helpdesk and mark external scams as phishing inside your email provider.',
  },
];

const DOMAIN_COMPARISONS = [
  {
    label: 'University IT Support',
    legit: 'helpdesk@oakridge.edu',
    fake: 'helpdesk@oakridge-univ-reset.example',
    reason: 'Lookalike subdomain words like “reset” or “verify” disguise an unrelated site.',
  },
  {
    label: 'Online Banking Notice',
    legit: 'alerts@northstarbank.example',
    fake: 'alerts@n0rthstar-bank-login.example',
    reason: 'Replaces the letter “o” with zero “0” and attaches “-login”.',
  },
  {
    label: 'Manager / Faculty Request',
    legit: 'prof.sharma@oakridge.edu',
    fake: 'prof.sharma.urgent@gmail.com',
    reason: 'Uses a free public mailbox while displaying an official name.',
  },
];

export function HelpView() {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-14">
      <div className="max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Help &amp; Cybersecurity Guidance
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Practical first-response steps, sender verification examples, and a quick checklist to help you stay safe online.
        </p>
      </div>

      {/* Emergency response steps */}
      <section>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          What to do if you clicked a suspicious link
        </h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RESPONSE_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-5"
            >
              <p className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                {item.step}
              </p>
              <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sender domain comparison table + Pre-click checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Spotting Spoofed Sender Addresses
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Compare how attackers mimic genuine domains with tiny spelling tricks.
            </p>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {DOMAIN_COMPARISONS.map((item) => (
              <div key={item.label} className="p-5 sm:p-6 space-y-2.5">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.label}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 px-3 py-2 flex items-center gap-2 text-emerald-900 dark:text-emerald-200">
                    <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span className="truncate">{item.legit}</span>
                  </div>
                  <div className="rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 px-3 py-2 flex items-center gap-2 text-rose-900 dark:text-rose-200">
                    <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" />
                    <span className="truncate">{item.fake}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.reason}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl bg-[#0F172A] text-white border border-slate-800 p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold">Pre-Click Safety Checklist</h2>
            <span className="font-mono text-xs text-blue-300 tabular-nums">
              {completedCount}/{SAFETY_CHECKLIST.length}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Run through these habits before clicking a link in an unexpected email.
          </p>

          <ul className="mt-5 space-y-3">
            {SAFETY_CHECKLIST.map((tip, index) => {
              const checked = Boolean(checkedItems[index]);
              return (
                <li key={tip}>
                  <button
                    type="button"
                    onClick={() =>
                      setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }))
                    }
                    className={`w-full text-left flex items-start gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                      checked
                        ? 'bg-blue-950/60 border-blue-700/70 text-blue-100'
                        : 'bg-slate-900/60 border-slate-800 text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        checked ? 'text-blue-400' : 'text-slate-600'
                      }`}
                    />
                    <span className={`text-sm leading-snug ${checked ? 'line-through opacity-80' : ''}`}>
                      {tip}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Frequently Asked Questions */}
      <section className="rounded-2xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
