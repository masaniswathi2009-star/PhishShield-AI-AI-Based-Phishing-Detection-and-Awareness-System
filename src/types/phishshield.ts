export type AppView = 'home' | 'analyzer' | 'dashboard' | 'awareness' | 'help';

export type PhishVerdict = 'Safe' | 'Suspicious' | 'Phishing';

export type SeverityLevel = 'High' | 'Medium' | 'Low';

export type RecommendationPriority = 'Immediate' | 'Recommended' | 'Best Practice';

export interface RedFlag {
  category: string;
  phrase: string;
  severity: SeverityLevel;
  explanation: string;
}

export interface Recommendation {
  title: string;
  detail: string;
  priority: RecommendationPriority;
}

export interface CategoryScores {
  urgency: number;
  senderTrust: number;
  linkRisk: number;
  credentialRequest: number;
  languageAnomalies: number;
}

export interface AnalysisResult {
  verdict: PhishVerdict;
  riskScore: number;
  confidence: SeverityLevel;
  summary: string;
  redFlags: RedFlag[];
  safeIndicators: string[];
  recommendations: Recommendation[];
  categoryScores: CategoryScores;
  suspiciousTerms: string[];
}

export interface EmailInput {
  sender: string;
  subject: string;
  body: string;
}

export interface ScanRecord {
  id: string;
  timestamp: string;
  label: string;
  source: 'ai-scan' | 'example';
  email: EmailInput;
  result: AnalysisResult;
}

export interface SampleEmail {
  id: string;
  title: string;
  categoryLabel: string;
  expectedVerdict: PhishVerdict;
  sender: string;
  subject: string;
  body: string;
}

export interface QuizQuestion {
  id: string;
  sender: string;
  subject: string;
  snippet: string;
  answer: 'phishing' | 'safe';
  headline: string;
  explanation: string;
  clues: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
