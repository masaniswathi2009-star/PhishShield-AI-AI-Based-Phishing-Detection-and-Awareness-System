import type { FaqItem, QuizQuestion, SampleEmail, ScanRecord } from '../types/phishshield';

export const MEDIA_ASSETS = {
  heroShield: '/src/assets/images/hero_cyber_shield_1798604325399.jpg',
  phishingHook: '/src/assets/images/awareness_phishing_hook_1798604326661.jpg',
  fakeDomain: '/src/assets/images/awareness_fake_domain_1798604327049.jpg',
  scamDefense: '/src/assets/images/awareness_scam_defense_1798604326148.jpg',
};

export const SAMPLE_EMAILS: SampleEmail[] = [
  {
    id: 'sample-bank-alert',
    title: 'Fake Bank Security Alert',
    categoryLabel: 'Phishing example',
    expectedVerdict: 'Phishing',
    sender: 'security-alerts@northstar-banking-verify.example',
    subject: 'URGENT: Your Account Will Be Suspended Within 24 Hours',
    body: `Dear Valued Customer,

We detected an unauthorized login attempt on your NorthStar Online Banking profile. For your protection, your debit card and online transfers have been temporarily restricted.

To avoid permanent account closure within 24 hours, you must verify your identity immediately by clicking the secure link below and entering your account password and one-time security code:

http://northstar-verify-login.example/restore-access

Failure to complete verification today will result in a $45 reactivation fee.

Thank you,
NorthStar Security Desk`,
  },
  {
    id: 'sample-campus-it',
    title: 'Spoofed Campus IT Reset',
    categoryLabel: 'Phishing example',
    expectedVerdict: 'Phishing',
    sender: 'it-helpdesk@westridge-univ-portal.example',
    subject: 'Action Required: Student Email Quota Full — Re-verify Password',
    body: `Hello Student,

Your university mailbox has exceeded 99% storage capacity. Incoming messages from faculty and the exam office will be blocked starting tonight at 11:59 PM.

Please confirm your student ID, current password, and phone OTP using our quick update form so our team can expand your storage:

https://portal-mailbox-fix.example/student-quota

If you ignore this final notice, your campus account will be deactivated.

Regards,
Campus IT Support Team`,
  },
  {
    id: 'sample-prize-scam',
    title: 'Lucky Draw Gift Card Scam',
    categoryLabel: 'Phishing example',
    expectedVerdict: 'Phishing',
    sender: 'rewards-desk@global-promo-win.example',
    subject: 'Congratulations! You Won a $500 Electronics Gift Card',
    body: `Congratulations Winner!

Your email address was randomly selected in our annual Student Tech Giveaway. You have won a $500 digital voucher ready for instant claim.

Click here within 2 hours to claim your prize before it goes to the next runner-up:
http://bit.ly/claim-tech-voucher-demo

To cover express processing, please confirm your debit card details at checkout. This offer is confidential—do not share it with anyone.`,
  },
  {
    id: 'sample-parcel-fee',
    title: 'Unverified Delivery Fee Notice',
    categoryLabel: 'Suspicious example',
    expectedVerdict: 'Suspicious',
    sender: 'updates@quickship-tracking-notice.example',
    subject: 'Delivery Attempt Pending: Small Customs Fee Required',
    body: `Hello,

Our courier tried to deliver your parcel #QS-88412 today, but the address label was incomplete and a small $2.95 redelivery fee is still pending.

Please review your tracking details and settle the balance so we can reschedule delivery for tomorrow afternoon:
https://quickship-tracking-notice.example/pay/QS-88412

If you were not expecting a package, please disregard this message.`,
  },
  {
    id: 'sample-safe-team',
    title: 'Capstone Team Meeting Notes',
    categoryLabel: 'Safe example',
    expectedVerdict: 'Safe',
    sender: 'ananya.rao@oakridge.edu',
    subject: 'CSE Mini-Project Sync Notes & Next Week Slides',
    body: `Hi everyone,

Thanks for joining this morning's capstone review! Here is a quick summary of what we agreed on for Friday's presentation:

1. Rohan will finish the architecture diagram by Wednesday evening.
2. Maya is updating the sample test cases with two more safe email examples.
3. I will review our slide deck on Thursday afternoon and share comments in the shared course folder.

Let me know if you want to meet at Library Study Room 4B tomorrow at 2:00 PM to run through the demo together.

Best,
Ananya Rao
Computer Science & Engineering, Section B`,
  },
];

export const INITIAL_EXAMPLE_RECORDS: ScanRecord[] = [
  {
    id: 'demo-record-1',
    timestamp: '2026-12-28T10:15:00.000Z',
    label: 'Educational Example · Bank Alert',
    source: 'example',
    email: {
      sender: SAMPLE_EMAILS[0].sender,
      subject: SAMPLE_EMAILS[0].subject,
      body: SAMPLE_EMAILS[0].body,
    },
    result: {
      verdict: 'Phishing',
      riskScore: 94,
      confidence: 'High',
      summary:
        'This fictional banking message combines a spoofed sender domain, urgent 24-hour account suspension threats, and a suspicious link asking for both your password and one-time security code. Legitimate banks never request OTP codes or passwords through email links.',
      redFlags: [
        {
          category: 'Sender Spoofing',
          phrase: 'security-alerts@northstar-banking-verify.example',
          severity: 'High',
          explanation: 'Uses a lookalike domain with "-verify" attached instead of the bank’s official primary domain.',
        },
        {
          category: 'Artificial Urgency',
          phrase: 'within 24 hours',
          severity: 'High',
          explanation: 'Pressures the reader into reacting fast before stopping to check whether the notice is genuine.',
        },
        {
          category: 'Credential Harvesting',
          phrase: 'entering your account password and one-time security code',
          severity: 'High',
          explanation: 'Asking for passwords and OTP codes together is a classic tactic to take over bank accounts.',
        },
        {
          category: 'Unsecured Link',
          phrase: 'http://northstar-verify-login.example/restore-access',
          severity: 'High',
          explanation: 'Uses unencrypted HTTP and points to an unfamiliar login page designed to mimic the real bank.',
        },
      ],
      safeIndicators: [],
      recommendations: [
        {
          title: 'Do not click the link or reply',
          detail: 'Close the message without opening the embedded URL or submitting any personal information.',
          priority: 'Immediate',
        },
        {
          title: 'Visit the official website manually',
          detail: 'Type your bank’s real web address directly into your browser or open the official mobile app.',
          priority: 'Immediate',
        },
        {
          title: 'Report and delete the email',
          detail: 'Use your email provider’s “Report Phishing” action to help filter similar messages.',
          priority: 'Recommended',
        },
      ],
      categoryScores: {
        urgency: 95,
        senderTrust: 92,
        linkRisk: 96,
        credentialRequest: 98,
        languageAnomalies: 64,
      },
      suspiciousTerms: [
        'URGENT',
        'Within 24 Hours',
        'Dear Valued Customer',
        'permanent account closure',
        'account password',
        'one-time security code',
        'http://northstar-verify-login.example/restore-access',
        '$45 reactivation fee',
      ],
    },
  },
  {
    id: 'demo-record-2',
    timestamp: '2026-12-27T14:40:00.000Z',
    label: 'Educational Example · Parcel Notice',
    source: 'example',
    email: {
      sender: SAMPLE_EMAILS[3].sender,
      subject: SAMPLE_EMAILS[3].subject,
      body: SAMPLE_EMAILS[3].body,
    },
    result: {
      verdict: 'Suspicious',
      riskScore: 56,
      confidence: 'Medium',
      summary:
        'This delivery notice requests a small payment through an unfamiliar domain and uses a generic greeting without your full name. Verify whether you actually ordered a parcel before visiting any payment link.',
      redFlags: [
        {
          category: 'Unverified Domain',
          phrase: 'updates@quickship-tracking-notice.example',
          severity: 'Medium',
          explanation: 'Delivery updates often come from hyphenated lookalike domains rather than the real courier.',
        },
        {
          category: 'Financial Pressure',
          phrase: 'small $2.95 redelivery fee',
          severity: 'Medium',
          explanation: 'Scammers often ask for tiny fees to make card entry seem low risk.',
        },
        {
          category: 'Generic Greeting',
          phrase: 'Hello,',
          severity: 'Low',
          explanation: 'Does not address you by name or provide a recognizable merchant or order description.',
        },
      ],
      safeIndicators: ['Tone is polite and less aggressive than typical scam alerts'],
      recommendations: [
        {
          title: 'Check your shopping history first',
          detail: 'Confirm directly inside the retailer app or website where you placed the order.',
          priority: 'Immediate',
        },
        {
          title: 'Avoid entering card details via email links',
          detail: 'Look up the tracking number on the official courier homepage instead.',
          priority: 'Recommended',
        },
      ],
      categoryScores: {
        urgency: 48,
        senderTrust: 68,
        linkRisk: 64,
        credentialRequest: 52,
        languageAnomalies: 32,
      },
      suspiciousTerms: [
        'quickship-tracking-notice.example',
        '$2.95 redelivery fee',
        'https://quickship-tracking-notice.example/pay/QS-88412',
      ],
    },
  },
  {
    id: 'demo-record-3',
    timestamp: '2026-12-26T09:05:00.000Z',
    label: 'Educational Example · Team Notes',
    source: 'example',
    email: {
      sender: SAMPLE_EMAILS[4].sender,
      subject: SAMPLE_EMAILS[4].subject,
      body: SAMPLE_EMAILS[4].body,
    },
    result: {
      verdict: 'Safe',
      riskScore: 6,
      confidence: 'High',
      summary:
        'This looks like a routine academic group email containing specific project details, named teammates, and no urgent demands or external links. There are no indicators of credential harvesting or spoofing.',
      redFlags: [],
      safeIndicators: [
        'Specific context referencing classmates and a campus study room',
        'No suspicious URLs, attachments, or payment requests',
        'Consistent university domain (.edu) matching the sender name',
        'Natural conversational tone without pressure or threats',
      ],
      recommendations: [
        {
          title: 'No action needed',
          detail: 'You can reply normally and continue collaborating on the project.',
          priority: 'Best Practice',
        },
        {
          title: 'Stay attentive to sudden changes',
          detail: 'Even in trusted threads, double-check if a message unexpectedly asks for passwords or money.',
          priority: 'Best Practice',
        },
      ],
      categoryScores: {
        urgency: 4,
        senderTrust: 6,
        linkRisk: 0,
        credentialRequest: 0,
        languageAnomalies: 5,
      },
      suspiciousTerms: [],
    },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'quiz-1',
    sender: 'billing-dept@streambox-renew-now.example',
    subject: 'Final Reminder: Update Card Details or Lose Access Tonight',
    snippet:
      'Dear Subscriber, your monthly plan payment failed. Re-enter your card number and CVV within 4 hours at http://streambox-billing-fix.example to avoid permanent suspension.',
    answer: 'phishing',
    headline: 'This is a phishing attempt',
    explanation:
      'It pairs an inflated 4-hour threat with a lookalike hyphenated domain and asks for raw card details over an unencrypted HTTP link.',
    clues: [
      'Hyphenated lookalike sender domain',
      'Asks for full card number and CVV via email link',
      'Uses urgent threat ("within 4 hours")',
    ],
  },
  {
    id: 'quiz-2',
    sender: 'library@oakridge.edu',
    subject: 'Reminder: Book Return Due Friday, Jan 8',
    snippet:
      'Hello Maya, this is a friendly reminder that "Introduction to Computer Networks" is due back at the Main Library circulation desk next Friday. No reply is needed.',
    answer: 'safe',
    headline: 'This appears to be safe',
    explanation:
      'It uses your real name, references a specific book title, comes from an official university domain, and includes no links, attachments, or requests for sensitive data.',
    clues: [
      'Personal greeting and specific book title',
      'Consistent institutional domain (.edu)',
      'Zero pressure, links, or credential requests',
    ],
  },
  {
    id: 'quiz-3',
    sender: 'ceo.office.urgent24@gmail.com',
    subject: 'Quick Confidential Favor — Are You at Your Desk?',
    snippet:
      'Hi, I am stuck in a conference meeting right now and need you to purchase 5 digital gift cards immediately. Send the scratched-off codes directly to this email and keep it quiet.',
    answer: 'phishing',
    headline: 'This is a phishing / impersonation scam',
    explanation:
      'Business email compromise scams impersonate managers using free personal email accounts, emphasize secrecy, and request irreversible gift card codes.',
    clues: [
      'Executive name using a free @gmail.com address',
      'Requests gift card codes sent over email',
      'Insists on secrecy and immediate action',
    ],
  },
  {
    id: 'quiz-4',
    sender: 'mentor.kulkarni@oakridge.edu',
    subject: 'Feedback on Your PhishShield AI Draft Report',
    snippet:
      'Hi team, I read through your draft introduction and methodology chapters. Please check the annotated copy during tomorrow’s lab review at 11:00 AM. Great progress so far!',
    answer: 'safe',
    headline: 'This appears to be safe',
    explanation:
      'The message references real lab schedules and project chapters without asking you to click an unexpected sign-in link or share personal information.',
    clues: [
      'Matches normal academic communication',
      'Mentions an in-person lab session instead of urgent links',
      'No financial or login requests',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is phishing in simple terms?',
    answer:
      'Phishing is a type of online scam where attackers pretend to be a trusted person or organization—such as a bank, college IT desk, or delivery company—to trick you into revealing passwords, bank details, or one-time codes.',
  },
  {
    id: 'faq-2',
    question: 'Can a phishing email look like it came from a real company?',
    answer:
      'Yes. Attackers often copy official logos, colors, and signatures while changing just one letter in the sender domain (for example, using “oakr1dge.edu” instead of “oakridge.edu”) or setting a fake display name.',
  },
  {
    id: 'faq-3',
    question: 'How does PhishShield AI analyze my message?',
    answer:
      'When you click Analyze Email, your message is sent securely to our server-side Gemini AI model. It inspects urgency cues, sender trustworthiness, link patterns, credential requests, and wording anomalies, then returns a structured verdict, risk score, highlighted terms, and safety advice.',
  },
  {
    id: 'faq-4',
    question: 'Should I paste real passwords or private banking messages here?',
    answer:
      'No. Always remove real passwords, OTP codes, full card numbers, or confidential student IDs before analyzing any message. This capstone demo uses fictional sample emails for safe learning.',
  },
  {
    id: 'faq-5',
    question: 'Where is my scan history stored?',
    answer:
      'Your recent scan results are stored only in your browser’s local storage on this device so you can revisit them in the Result Dashboard. You can clear your scan history at any time with one click.',
  },
];
