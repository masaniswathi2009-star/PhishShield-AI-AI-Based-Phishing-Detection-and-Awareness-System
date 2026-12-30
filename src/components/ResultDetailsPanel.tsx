import {
  AlertTriangle,
  CheckCircle2,
  Info,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import type { AnalysisResult, EmailInput, PhishVerdict, SeverityLevel } from '../types/phishshield';
import { splitHighlightedText } from '../utils/highlight';

interface ResultDetailsPanelProps {
  email: EmailInput;
  result: AnalysisResult;
  sourceLabel?: string;
}

const VERDICT_CONFIG: Record<
  PhishVerdict,
  {
    label: string;
    container: string;
    scoreColor: string;
    barColor: string;
    icon: typeof ShieldCheck;
  }
> = {
  Safe: {
    label: 'Likely Safe',
    container: 'bg-emerald-50 border-emerald-200 text-emerald-950 dark:bg-emerald-950/35 dark:border-emerald-800/80 dark:text-emerald-100',
    scoreColor: 'text-emerald-700 dark:text-emerald-300',
    barColor: 'bg-emerald-600 dark:bg-emerald-500',
    icon: ShieldCheck,
  },
  Suspicious: {
    label: 'Suspicious Warning',
    container: 'bg-amber-50 border-amber-200 text-amber-950 dark:bg-amber-950/35 dark:border-amber-800/80 dark:text-amber-100',
    scoreColor: 'text-amber-700 dark:text-amber-300',
    barColor: 'bg-amber-500',
    icon: AlertTriangle,
  },
  Phishing: {
    label: 'High Risk Phishing',
    container: 'bg-rose-50 border-rose-200 text-rose-950 dark:bg-rose-950/35 dark:border-rose-800/80 dark:text-rose-100',
    scoreColor: 'text-rose-700 dark:text-rose-300',
    barColor: 'bg-rose-600 dark:bg-rose-500',
    icon: ShieldAlert,
  },
};

const SEVERITY_TEXT: Record<SeverityLevel, string> = {
  High: 'text-rose-700 dark:text-rose-300',
  Medium: 'text-amber-700 dark:text-amber-300',
  Low: 'text-blue-700 dark:text-blue-300',
};

const CATEGORY_LABELS: Array<{
  key: keyof AnalysisResult['categoryScores'];
  label: string;
  help: string;
}> = [
  { key: 'credentialRequest', label: 'Credential & data requests', help: 'Passwords, OTPs, or payment fields' },
  { key: 'linkRisk', label: 'Suspicious link patterns', help: 'Unsecured, shortened, or lookalike URLs' },
  { key: 'senderTrust', label: 'Sender domain risk', help: 'Spoofed or mismatched sender addresses' },
  { key: 'urgency', label: 'Urgency & fear pressure', help: 'Threats of account loss or short deadlines' },
  { key: 'languageAnomalies', label: 'Language & tone clues', help: 'Generic greetings or awkward phrasing' },
];

export function ResultDetailsPanel({ email, result, sourceLabel }: ResultDetailsPanelProps) {
  const verdictMeta = VERDICT_CONFIG[result.verdict];
  const VerdictIcon = verdictMeta.icon;
  const subjectSegments = splitHighlightedText(email.subject, result.suspiciousTerms);
  const bodySegments = splitHighlightedText(email.body, result.suspiciousTerms);

  const barTone = (score: number) => {
    if (score >= 65) return 'bg-rose-600 dark:bg-rose-500';
    if (score >= 30) return 'bg-amber-500';
    return 'bg-blue-600 dark:bg-blue-500';
  };

  return (
    <div className="space-y-6">
      {/* Verdict summary banner */}
      <div className={`rounded-xl border p-5 sm:p-6 ${verdictMeta.container}`}>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-medium opacity-80">
              <span>{sourceLabel ?? 'AI Assessment'}</span>
              <span aria-hidden="true">·</span>
              <span>Confidence: {result.confidence}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <VerdictIcon className={`w-6 h-6 shrink-0 ${verdictMeta.scoreColor}`} />
              <h3 className="text-xl font-bold tracking-tight">
                {verdictMeta.label}
              </h3>
            </div>
            <p className="text-sm leading-relaxed opacity-90 pt-1 max-w-2xl">
              {result.summary}
            </p>
          </div>

          <div className="sm:text-right shrink-0">
            <p className="text-xs font-medium opacity-75">Risk Score</p>
            <p className={`text-4xl font-bold tabular-nums leading-none mt-1 ${verdictMeta.scoreColor}`} style={{ fontFamily: 'var(--font-mono)' }}>
              {result.riskScore}
              <span className="text-base font-medium opacity-60">/100</span>
            </p>
          </div>
        </div>

        <div className="mt-5 h-2 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${verdictMeta.barColor}`}
            style={{ width: `${Math.max(4, result.riskScore)}%` }}
          />
        </div>
      </div>

      {/* Category risk breakdown */}
      <div className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <h4 className="text-base font-semibold text-slate-900 dark:text-white">
          Threat Signal Breakdown
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Higher scores indicate stronger warning signs detected in each category.
        </p>

        <div className="mt-5 space-y-4">
          {CATEGORY_LABELS.map(({ key, label, help }) => {
            const score = result.categoryScores[key];
            return (
              <div key={key}>
                <div className="flex items-baseline justify-between gap-4 text-sm">
                  <div>
                    <span className="font-medium text-slate-900 dark:text-slate-100">{label}</span>
                    <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 ml-2">
                      {help}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300 shrink-0">
                    {score}%
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barTone(score)}`}
                    style={{ width: `${Math.max(score > 0 ? 3 : 0, score)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detected Warning Alerts */}
      <div className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <h4 className="text-base font-semibold text-slate-900 dark:text-white">
          Detected Warning Signs ({result.redFlags.length})
        </h4>

        {result.redFlags.length === 0 ? (
          <div className="mt-4 flex items-start gap-3 text-sm text-emerald-800 dark:text-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/60 rounded-lg p-4">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
            <p>
              No common phishing warning signs were flagged in this message. Still double-check unexpected links before signing into any account.
            </p>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {result.redFlags.map((flag, index) => (
              <li key={`${flag.category}-${index}`} className="py-4 first:pt-1 last:pb-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={`font-semibold ${SEVERITY_TEXT[flag.severity]}`}>
                    {flag.severity} risk
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {flag.category}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xs bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 rounded inline-block break-all max-w-full">
                  {flag.phrase}
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {flag.explanation}
                </p>
              </li>
            ))}
          </ul>
        )}

        {result.safeIndicators.length > 0 && (
          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Reassuring Signals
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {result.safeIndicators.map((indicator, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-600 dark:text-emerald-400 mt-1" aria-hidden="true">—</span>
                  <span>{indicator}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Highlighted Message Inspector */}
      <div className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="px-5 sm:px-6 py-4 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-semibold text-slate-900 dark:text-white">
            Message Inspector
          </h4>
          {result.suspiciousTerms.length > 0 && (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Flagged phrases highlighted in amber
            </span>
          )}
        </div>

        <div className="p-5 sm:p-6 space-y-3 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-[72px_1fr] gap-1 sm:gap-3 text-xs">
            <span className="font-medium text-slate-500 dark:text-slate-400">From</span>
            <span className="font-mono text-slate-800 dark:text-slate-200 break-all">
              {email.sender || '(Not provided)'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-[72px_1fr] gap-1 sm:gap-3 text-xs pb-3 border-b border-slate-100 dark:border-slate-800">
            <span className="font-medium text-slate-500 dark:text-slate-400">Subject</span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {subjectSegments.length > 0 ? (
                subjectSegments.map((seg, i) =>
                  seg.highlighted ? (
                    <mark
                      key={i}
                      className="bg-amber-200/80 dark:bg-amber-500/30 text-slate-900 dark:text-amber-100 px-1 rounded"
                    >
                      {seg.text}
                    </mark>
                  ) : (
                    <span key={i}>{seg.text}</span>
                  )
                )
              ) : (
                '(No subject provided)'
              )}
            </span>
          </div>

          <div className="pt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-wrap break-words font-sans">
            {bodySegments.map((seg, i) =>
              seg.highlighted ? (
                <mark
                  key={i}
                  className="bg-amber-200/80 dark:bg-amber-500/30 text-slate-900 dark:text-amber-100 px-1 rounded"
                >
                  {seg.text}
                </mark>
              ) : (
                <span key={i}>{seg.text}</span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Safety Recommendations */}
      <div className="rounded-xl bg-[#0F172A] text-white p-5 sm:p-6 border border-slate-800">
        <div className="flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-400 shrink-0" />
          <h4 className="text-base font-semibold">Safety Recommendations</h4>
        </div>

        <ul className="mt-4 space-y-4">
          {result.recommendations.map((rec, idx) => (
            <li key={idx} className="pb-4 last:pb-0 border-b border-slate-800 last:border-b-0">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-semibold text-white">{rec.title}</p>
                <span className="text-xs font-medium text-blue-300 shrink-0">
                  {rec.priority}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                {rec.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
