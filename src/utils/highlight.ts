export interface TextSegment {
  text: string;
  highlighted: boolean;
}

/**
 * Splits text into plain and highlighted segments based on exact phrase matches.
 * Keeps rendering safe via normal React JSX text nodes (no raw HTML injection).
 */
export function splitHighlightedText(text: string, terms: string[]): TextSegment[] {
  if (!text) return [];
  const cleaned = Array.from(
    new Set(
      terms
        .map((term) => term.trim())
        .filter((term) => term.length >= 3)
    )
  ).sort((a, b) => b.length - a.length);

  if (cleaned.length === 0) {
    return [{ text, highlighted: false }];
  }

  const escaped = cleaned.map((term) =>
    term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  );
  const pattern = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(pattern);

  return parts
    .filter((part) => part.length > 0)
    .map((part, idx) => ({
      text: part,
      highlighted: idx % 2 === 1,
    }));
}

export interface QuickSignalHit {
  label: string;
  matches: string[];
}

const QUICK_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  {
    label: 'Urgent deadline language',
    regex: /\b(immediately|urgent|within 24 hours|suspended|final notice|locked|expires today|act now|permanently closed)\b/gi,
  },
  {
    label: 'Credential or payment request',
    regex: /\b(password|verify your account|confirm your identity|one-time code|otp|pin|bank details|credit card|gift card|wire transfer|login)\b/gi,
  },
  {
    label: 'Unusual link or prize lure',
    regex: /\b(click here|claim your prize|congratulations|you have won|bit\.ly|tinyurl|verify-now|secure-login)\b/gi,
  },
];

/**
 * Provides immediate, transparent client-side keyword alerts while the user composes
 * an email, before invoking the server-side Gemini AI analysis.
 */
export function detectQuickSignals(sender: string, subject: string, body: string): QuickSignalHit[] {
  const combined = `${sender}\n${subject}\n${body}`;
  if (combined.trim().length < 15) return [];

  const hits: QuickSignalHit[] = [];
  for (const rule of QUICK_PATTERNS) {
    const rawMatches = combined.match(rule.regex) ?? [];
    const unique = Array.from(new Set(rawMatches.map((m) => m.toLowerCase())));
    if (unique.length > 0) {
      hits.push({
        label: rule.label,
        matches: unique.slice(0, 4),
      });
    }
  }
  return hits;
}

export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Recently';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
