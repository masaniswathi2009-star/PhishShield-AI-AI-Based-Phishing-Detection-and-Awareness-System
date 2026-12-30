import {
  AlertTriangle,
  Download,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { PhishVerdict, ScanRecord } from '../types/phishshield';
import { formatShortDate } from '../utils/highlight';
import { ResultDetailsPanel } from './ResultDetailsPanel';

interface DashboardViewProps {
  records: ScanRecord[];
  onClearUserScans: () => void;
  onDeleteRecord: (id: string) => void;
  onNewScan: () => void;
}

type VerdictFilter = 'All' | PhishVerdict;

const VERDICT_META: Record<
  PhishVerdict,
  { text: string; colorClass: string; icon: typeof ShieldCheck }
> = {
  Safe: {
    text: 'Safe',
    colorClass: 'text-emerald-700 dark:text-emerald-300',
    icon: ShieldCheck,
  },
  Suspicious: {
    text: 'Suspicious',
    colorClass: 'text-amber-700 dark:text-amber-300',
    icon: AlertTriangle,
  },
  Phishing: {
    text: 'Phishing',
    colorClass: 'text-rose-700 dark:text-rose-300',
    icon: ShieldAlert,
  },
};

export function DashboardView({
  records,
  onClearUserScans,
  onDeleteRecord,
  onNewScan,
}: DashboardViewProps) {
  const [filter, setFilter] = useState<VerdictFilter>('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(records[0]?.id ?? '');

  const counts = useMemo(() => {
    const safe = records.filter((r) => r.result.verdict === 'Safe').length;
    const suspicious = records.filter((r) => r.result.verdict === 'Suspicious').length;
    const phishing = records.filter((r) => r.result.verdict === 'Phishing').length;
    const avgRisk =
      records.length > 0
        ? Math.round(
            records.reduce((sum, r) => sum + r.result.riskScore, 0) / records.length
          )
        : 0;
    return { total: records.length, safe, suspicious, phishing, avgRisk };
  }, [records]);

  const userScanCount = useMemo(
    () => records.filter((r) => r.source === 'ai-scan').length,
    [records]
  );

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((rec) => {
      if (filter !== 'All' && rec.result.verdict !== filter) return false;
      if (!q) return true;
      return (
        rec.label.toLowerCase().includes(q) ||
        rec.email.sender.toLowerCase().includes(q) ||
        rec.email.subject.toLowerCase().includes(q)
      );
    });
  }, [records, filter, query]);

  const activeRecord =
    filteredRecords.find((r) => r.id === selectedId) ??
    filteredRecords[0] ??
    null;

  const handleExportReport = (rec: ScanRecord) => {
    const lines = [
      'PhishShield AI — Email Analysis Report',
      '======================================',
      `Date: ${formatShortDate(rec.timestamp)}`,
      `Source: ${rec.source === 'ai-scan' ? 'Live AI Analysis' : 'Educational Example'}`,
      `Sender: ${rec.email.sender || '(Not provided)'}`,
      `Subject: ${rec.email.subject || '(No subject)'}`,
      '',
      `Verdict: ${rec.result.verdict}`,
      `Risk Score: ${rec.result.riskScore}/100`,
      `Confidence: ${rec.result.confidence}`,
      '',
      'Summary:',
      rec.result.summary,
      '',
      'Detected Warning Signs:',
      ...(rec.result.redFlags.length > 0
        ? rec.result.redFlags.map(
            (f, i) => `${i + 1}. [${f.severity}] ${f.category} — "${f.phrase}"\n   ${f.explanation}`
          )
        : ['None detected.']),
      '',
      'Safety Recommendations:',
      ...rec.result.recommendations.map(
        (r, i) => `${i + 1}. [${r.priority}] ${r.title}: ${r.detail}`
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `phishshield-report-${rec.result.verdict.toLowerCase()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Result Dashboard
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Review classification labels, risk scores, and educational walkthroughs saved on this device.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {userScanCount > 0 && (
            <button
              type="button"
              onClick={onClearUserScans}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear My Scans</span>
            </button>
          )}
          <button
            type="button"
            onClick={onNewScan}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>New Analysis</span>
          </button>
        </div>
      </div>

      {/* Summary metrics strip */}
      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Reports</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white tabular-nums font-mono">
            {counts.total}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {userScanCount} your scans · {counts.total - userScanCount} examples
          </p>
        </div>
        <div className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-xs font-medium text-rose-700 dark:text-rose-400">Phishing Flagged</p>
          <p className="mt-2 text-3xl font-bold text-rose-700 dark:text-rose-400 tabular-nums font-mono">
            {counts.phishing}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">High-risk messages</p>
        </div>
        <div className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400">Suspicious Alerts</p>
          <p className="mt-2 text-3xl font-bold text-amber-700 dark:text-amber-400 tabular-nums font-mono">
            {counts.suspicious}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Needs verification</p>
        </div>
        <div className="rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Likely Safe</p>
          <p className="mt-2 text-3xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums font-mono">
            {counts.safe}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Avg risk score: {counts.avgRisk}/100
          </p>
        </div>
      </div>

      {/* Classification distribution bar */}
      {counts.total > 0 && (
        <div className="mt-6 rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="font-semibold text-slate-900 dark:text-white">Verdict Distribution</span>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-rose-600" aria-hidden="true" />
                Phishing ({Math.round((counts.phishing / counts.total) * 100)}%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500" aria-hidden="true" />
                Suspicious ({Math.round((counts.suspicious / counts.total) * 100)}%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600" aria-hidden="true" />
                Safe ({Math.round((counts.safe / counts.total) * 100)}%)
              </span>
            </div>
          </div>
          <div className="mt-3 h-3 w-full rounded-full overflow-hidden flex bg-slate-100 dark:bg-slate-800">
            {counts.phishing > 0 && (
              <div
                className="h-full bg-rose-600"
                style={{ width: `${(counts.phishing / counts.total) * 100}%` }}
              />
            )}
            {counts.suspicious > 0 && (
              <div
                className="h-full bg-amber-500"
                style={{ width: `${(counts.suspicious / counts.total) * 100}%` }}
              />
            )}
            {counts.safe > 0 && (
              <div
                className="h-full bg-emerald-600"
                style={{ width: `${(counts.safe / counts.total) * 100}%` }}
              />
            )}
          </div>
        </div>
      )}

      {/* Search & filter controls */}
      <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800/90 rounded-lg self-start">
          {(['All', 'Phishing', 'Suspicious', 'Safe'] as VerdictFilter[]).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-white dark:bg-[#111A2C] text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subject or sender..."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111A2C] pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* History list + selected detail view */}
      {filteredRecords.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 p-10 text-center">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No matching analysis reports
          </p>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            Try switching the verdict filter, clearing your search query, or running a new email analysis.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-xl bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center justify-between">
              <span>Analysis History</span>
              <span className="tabular-nums">{filteredRecords.length} shown</span>
            </div>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[760px] overflow-y-auto">
              {filteredRecords.map((rec) => {
                const isSelected = activeRecord?.id === rec.id;
                const meta = VERDICT_META[rec.result.verdict];
                const Icon = meta.icon;
                return (
                  <li key={rec.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(rec.id)}
                      className={`w-full text-left px-4 py-4 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/90 dark:bg-blue-950/45'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-xs">
                            <Icon className={`w-3.5 h-3.5 shrink-0 ${meta.colorClass}`} />
                            <span className={`font-semibold ${meta.colorClass}`}>{meta.text}</span>
                            <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                            <span className="text-slate-500 dark:text-slate-400">
                              {rec.source === 'ai-scan' ? 'Your AI scan' : 'Example'}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white truncate">
                            {rec.email.subject || rec.label}
                          </p>
                          <p className="mt-0.5 text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                            {rec.email.sender || '(No sender)'}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <p className="font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                            {rec.result.riskScore}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {formatShortDate(rec.timestamp)}
                          </p>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {activeRecord && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {activeRecord.source === 'ai-scan' ? 'Live AI Analysis' : 'Educational Example'}
                    <span className="mx-2" aria-hidden="true">·</span>
                    {formatShortDate(activeRecord.timestamp)}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleExportReport(activeRecord)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#111A2C] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export Report</span>
                    </button>
                    {activeRecord.source === 'ai-scan' && (
                      <button
                        type="button"
                        onClick={() => onDeleteRecord(activeRecord.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                        aria-label="Delete this scan"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>

                <ResultDetailsPanel
                  email={activeRecord.email}
                  result={activeRecord.result}
                  sourceLabel={
                    activeRecord.source === 'ai-scan'
                      ? 'Live AI Assessment'
                      : 'Educational Example'
                  }
                />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
