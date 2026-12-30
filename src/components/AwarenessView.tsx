import {
  CheckCircle2,
  Globe,
  Lock,
  MailWarning,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { MEDIA_ASSETS, QUIZ_QUESTIONS } from '../data/sampleEmails';

export function AwarenessView() {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, 'phishing' | 'safe'>>({});

  const markError = (key: string) =>
    setImageErrors((prev) => ({ ...prev, [key]: true }));

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.answer).length;

  const topics = [
    {
      key: 'phishingHook',
      image: MEDIA_ASSETS.phishingHook,
      alt: 'White envelope inspected through a dark magnifying glass',
      icon: MailWarning,
      kicker: 'Understanding Attacks',
      title: 'What Is Phishing?',
      body: 'Phishing is a social-engineering scam where attackers pretend to be a trusted institution—such as a bank, college portal, or courier—to steal passwords, OTP codes, or payment card details.',
      points: [
        'Relies on urgency, fear, or excitement to rush decisions',
        'Often uses generic greetings like “Dear Valued Customer”',
        'Pushes you to click an embedded link instead of typing the site yourself',
      ],
    },
    {
      key: 'fakeDomain',
      image: MEDIA_ASSETS.fakeDomain,
      alt: 'Isometric diagram of protected mail routing servers behind blue glass',
      icon: Globe,
      kicker: 'Domain Spoofing',
      title: 'How Fake Emails Disguise Themselves',
      body: 'Display names are easy to forge. Always inspect the full sender address after the “@” symbol and hover over any link before clicking to reveal the real destination website.',
      points: [
        'Adds extra words like “-verify” or “-secure” to real brand names',
        'Swaps similar letters such as “rn” for “m” or digit “1” for letter “l”',
        'Uses free personal addresses (like @gmail.com) for official notices',
      ],
    },
    {
      key: 'scamDefense',
      image: MEDIA_ASSETS.scamDefense,
      alt: 'Titanium padlock resting beside layered white and slate security cards',
      icon: Lock,
      kicker: 'Online Scams',
      title: 'Common Scams Targeting Students',
      body: 'From fake scholarship vouchers and urgent IT quota warnings to gift card requests impersonating faculty, modern scams target everyday digital routines.',
      points: [
        'Prize or giveaway emails demanding a small “processing fee”',
        'Fake courier notices asking for card details over unverified links',
        'Impersonation messages insisting you keep a purchase confidential',
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-16">
      <div className="max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Cybersecurity Awareness Guide
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Learn how phishing attacks, spoofed emails, and online scams work so you can spot warning signs before clicking or sharing sensitive information.
        </p>
      </div>

      {/* Educational illustrated cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {topics.map((topic) => {
          const TopicIcon = topic.icon;
          const failed = imageErrors[topic.key];
          return (
            <article
              key={topic.key}
              className="rounded-2xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                {!failed ? (
                  <img
                    src={topic.image}
                    alt={topic.alt}
                    referrerPolicy="no-referrer"
                    onError={() => markError(topic.key)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-800 flex items-center justify-center">
                    <TopicIcon className="w-12 h-12 text-blue-400" />
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  {topic.kicker}
                </p>
                <h2 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                  {topic.title}
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {topic.body}
                </p>

                <ul className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  {topic.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Spot the Red Flag quiz */}
      <section className="rounded-2xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Practice: Spot the Phishing Email
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Read each fictional email snippet and decide whether it looks safe or suspicious.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="text-sm font-semibold tabular-nums text-slate-800 dark:text-slate-200 font-mono">
              Score: {correctCount}/{QUIZ_QUESTIONS.length}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset quiz</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {QUIZ_QUESTIONS.map((q, index) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.answer;
            return (
              <div
                key={q.id}
                className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono">
                    Case {index + 1} · From: {q.sender}
                  </p>
                  <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    {q.subject}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    “{q.snippet}”
                  </p>
                </div>

                <div className="mt-5">
                  {!picked ? (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: 'safe' }))}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-white dark:bg-[#111A2C] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Looks Safe</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: 'phishing' }))}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-white dark:bg-[#111A2C] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-rose-500 hover:text-rose-700 dark:hover:text-rose-300 transition-colors cursor-pointer"
                      >
                        <ShieldAlert className="w-4 h-4" />
                        <span>Phishing</span>
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`rounded-lg border p-3.5 text-xs ${
                        isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70 text-emerald-950 dark:text-emerald-100'
                          : 'bg-rose-50 dark:bg-rose-950/35 border-rose-200 dark:border-rose-800/70 text-rose-950 dark:text-rose-100'
                      }`}
                    >
                      <p className="font-semibold">
                        {isCorrect ? 'Correct — ' : 'Not quite — '}
                        {q.headline}
                      </p>
                      <p className="mt-1 opacity-90 leading-relaxed">{q.explanation}</p>
                      <ul className="mt-2 space-y-1 opacity-85">
                        {q.clues.map((clue) => (
                          <li key={clue}>— {clue}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
