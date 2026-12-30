import {
  AlertTriangle,
  ArrowRight,
  Loader2,
  Mail,
  RotateCcw,
  Shield,
  ShieldAlert,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { SAMPLE_EMAILS } from '../data/sampleEmails';
import type { AnalysisResult, EmailInput, SampleEmail, ScanRecord } from '../types/phishshield';
import { detectQuickSignals } from '../utils/highlight';
import { ResultDetailsPanel } from './ResultDetailsPanel';

interface AnalyzerViewProps {
  initialEmail?: EmailInput | null;
  onScanComplete: (record: ScanRecord) => void;
  onOpenDashboard: () => void;
}

export function AnalyzerView({
  initialEmail,
  onScanComplete,
  onOpenDashboard,
}: AnalyzerViewProps) {
  const [sender, setSender] = useState(initialEmail?.sender ?? '');
  const [subject, setSubject] = useState(initialEmail?.subject ?? '');
  const [body, setBody] = useState(initialEmail?.body ?? '');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [latestResult, setLatestResult] = useState<{
    email: EmailInput;
    result: AnalysisResult;
  } | null>(null);

  useEffect(() => {
    if (initialEmail) {
      setSender(initialEmail.sender);
      setSubject(initialEmail.subject);
      setBody(initialEmail.body);
      setErrorMessage(null);
      setLatestResult(null);
    }
  }, [initialEmail]);

  const quickSignals = useMemo(
    () => detectQuickSignals(sender, subject, body),
    [sender, subject, body]
  );

  const handleLoadSample = (sample: SampleEmail) => {
    setSender(sample.sender);
    setSubject(sample.subject);
    setBody(sample.body);
    setErrorMessage(null);
    setLatestResult(null);
  };

  const handleReset = () => {
    setSender('');
    setSubject('');
    setBody('');
    setErrorMessage(null);
    setLatestResult(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedBody = body.trim();
    if (trimmedBody.length < 12) {
      setErrorMessage('Please enter an email message body (at least 12 characters) before analyzing.');
      return;
    }

    const emailPayload: EmailInput = {
      sender: sender.trim(),
      subject: subject.trim(),
      body: trimmedBody,
    };

    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(emailPayload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Could not analyze this email right now.');
      }

      const result = data as AnalysisResult;
      setLatestResult({ email: emailPayload, result });

      const newRecord: ScanRecord = {
        id: `scan-${Date.now()}`,
        timestamp: new Date().toISOString(),
        label: emailPayload.subject || 'Untitled Email Analysis',
        source: 'ai-scan',
        email: emailPayload,
        result,
      };
      onScanComplete(newRecord);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong while contacting the analyzer.';
      setErrorMessage(msg);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Email Phishing Analyzer
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Paste a suspicious email below or pick one of our fictional sample messages to check for phishing warning signs, urgent pressure, and unsafe links.
        </p>
      </div>

      {/* Quick fictional sample loader row */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
          Load sample:
        </span>
        {SAMPLE_EMAILS.map((sample) => (
          <button
            key={sample.id}
            type="button"
            onClick={() => handleLoadSample(sample)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111A2C] text-slate-700 dark:text-slate-200 hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer whitespace-nowrap"
          >
            {sample.title}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-semibold text-base">
              <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <h2>Message Input</h2>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>

          <div>
            <label
              htmlFor="sender-input"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              Sender email address <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <input
              id="sender-input"
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="e.g. alerts@northstar-verify.example"
              className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="subject-input"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              Email subject <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <input
              id="subject-input"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Urgent: Verify your account within 24 hours"
              className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="body-input"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              Email message body
            </label>
            <textarea
              id="body-input"
              rows={9}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Paste the full email text here. Do not include real passwords or private banking numbers."
              className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 px-3.5 py-3 text-sm leading-relaxed text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y"
            />
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {body.trim().length} characters entered · Remember to remove real passwords before scanning.
            </p>
          </div>

          {/* Instant local keyword preview alert */}
          {quickSignals.length > 0 && (
            <div className="rounded-lg bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 p-3.5">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 dark:text-amber-100 space-y-1">
                  <p className="font-semibold">
                    Quick keyword preview detected suspicious phrasing
                  </p>
                  <ul className="space-y-0.5 text-amber-800 dark:text-amber-200">
                    {quickSignals.map((hit) => (
                      <li key={hit.label}>
                        {hit.label}: <span className="font-mono">{hit.matches.join(', ')}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 p-3.5 flex items-start gap-2.5 text-sm text-rose-800 dark:text-rose-200"
            >
              <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isAnalyzing}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-blue-400 dark:disabled:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyzing email...</span>
              </>
            ) : (
              <>
                <Shield className="w-4 h-4" />
                <span>Analyze Email</span>
              </>
            )}
          </button>
        </form>

        {/* Right: Results or empty/loading state */}
        <div className="lg:col-span-7">
          {isAnalyzing ? (
            <div className="rounded-2xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3 text-slate-900 dark:text-white">
                <Loader2 className="w-5 h-5 animate-spin text-blue-600 dark:text-blue-400" />
                <h3 className="text-base font-semibold">Inspecting message with PhishShield AI</h3>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Checking sender trustworthiness, urgency wording, embedded URLs, credential requests, and generating safety guidance.
              </p>
              <div className="space-y-3 pt-2 animate-pulse">
                <div className="h-24 rounded-xl bg-slate-100 dark:bg-slate-800" />
                <div className="h-40 rounded-xl bg-slate-100 dark:bg-slate-800" />
                <div className="h-32 rounded-xl bg-slate-100 dark:bg-slate-800" />
              </div>
            </div>
          ) : latestResult ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Saved to your local Result Dashboard
                </p>
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  <span>View Result Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <ResultDetailsPanel
                email={latestResult.email}
                result={latestResult.result}
                sourceLabel="Live AI Analysis"
              />
            </div>
          ) : (
            <div className="rounded-2xl bg-white dark:bg-[#111A2C] border border-dashed border-slate-300 dark:border-slate-700 p-8 sm:p-12 text-center">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center">
                <Shield className="w-7 h-7 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                Ready to inspect an email
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                Enter an email message on the left or choose a fictional sample above, then click <strong className="font-semibold text-slate-900 dark:text-white">Analyze Email</strong> to see the risk score, highlighted warning signs, and safety tips.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-xl mx-auto pt-6 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">Clear Verdict</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Safe, Suspicious, or High Risk Phishing label</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">Phrase Highlights</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Exact suspicious lines marked inside the email</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">Actionable Tips</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Plain-language steps to respond safely</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
