import { Zap , Brain , ChartColumnBig , SquareCheck } from 'lucide-react'
export const NAV_LINKS = ['Product', 'Why Boom', 'For Advisors', 'Pricing']

export const TRUSTED_INSTITUTIONS = [
  'University of Arizona',
  'Georgia State',
  'Cal State Long Beach',
  'Arizona State',
  'Florida International',
  'CUNY',
  'Howard University',
  'Western Governors',
  'University of Memphis',
]

export const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Detect',
    headline: 'Surface at-risk students weeks before they vanish',
    description:
      'Boom continuously scans enrollment signals — grades, attendance, financial flags, engagement data — to identify students drifting toward dropout before advisors ever get an alert.',
    tags: ['SIS Integration', 'Multi-signal Analysis', 'Real-time Scoring'],
  },
  {
    number: '02',
    title: 'Resolve',
    headline: 'Advisors act on recommendations, not raw data',
    description:
      'Each flagged student surfaces with a structured case: what Boom found, why it matters, and a recommended action. One click to approve. Your advisors do the relationship work — Boom handles the triage.',
    tags: ['Advisor Workflow', 'One-click Approval', 'Case Management'],
  },
  {
    number: '03',
    title: 'Retain',
    headline: 'Students stay enrolled. Institutions stay funded.',
    description:
      'When barriers are removed early, students persist. Boom tracks outcomes by cohort so you see exactly which interventions worked — and builds the case for continued investment.',
    tags: ['Outcome Tracking', 'Cohort Analytics', 'ROI Reporting'],
  },
]

export const ADVISOR_POINTS = [
  {
    icon: Zap,
    title: 'AI surfaces the signal',
    description:
      'Boom processes thousands of data points your advisors never have time to review — attendance drops, grade trends, financial aid gaps, registration hesitation.',
  },
  {
    icon: Brain,
    title: 'Advisors make every call',
    description:
      "Boom doesn't act autonomously. Every recommendation goes to a human advisor who reviews the context, applies their judgment, and decides the response.",
  },
  {
    icon: SquareCheck,
    title: 'One click to approve',
    description:
      "A structured case view shows the student's situation at a glance. Advisors approve, modify, or dismiss — then move on. The workflow is built around their time.",
  },
  {
    icon: ChartColumnBig,
    title: 'Every outcome is tracked',
    description:
      'Boom records what happened after each intervention so institutions can learn which approaches work and demonstrate ROI to leadership.',
  },
]

export const FEATURES = [
  {
    title: 'Predictive Risk Scoring',
    description:
      'Composite risk scores built from enrollment data, academic performance, and behavioral signals — updated daily.',
    icon: '◎',
  },
  {
    title: 'Structured Case Files',
    description:
      'Every flagged student comes with a complete case: what was detected, confidence level, recommended action, and contact history.',
    icon: '▤',
  },
  {
    title: 'SIS Native Integration',
    description:
      'Connects directly to Banner, Ellucian, PeopleSoft, and Workday Student. Live in 18 hours, no IT project required.',
    icon: '⬡',
  },
  {
    title: 'Hold Management',
    description:
      'Boom identifies students blocked by registration holds. Advisors resolve barriers in one workflow without switching tools.',
    icon: '◷',
  },
  {
    title: 'Intervention Playbooks',
    description:
      'Pre-built outreach templates tailored to signal type — financial, academic, attendance. Personalized and ready to send.',
    icon: '◈',
  },
  {
    title: 'Cohort Analytics',
    description:
      'Track retention outcomes by cohort, intervention type, advisor, and risk tier. Built for institutional research teams.',
    icon: '▦',
  },
]

export const METRICS = [
  {
    value: '67%',
    label: 'of students who drop out never contacted an advisor',
    sub: 'Boom changes that.',
  },
  {
    value: '~41%',
    label: 'reduction in dropout rate for students flagged by Boom',
    sub: 'Across all institution types.',
  },
  {
    value: '18hrs',
    label: 'average time from contract to live deployment',
    sub: 'No IT backlog.',
  },
  {
    value: '319',
    label: 'at-risk students identified in first semester',
    sub: 'At a single mid-size university.',
  },
]

export const TESTIMONIALS = [
  {
    quote:
      "I've been a licensed psychologist for over 30 years. I've watched students disappear. The data was there — I'd noticed weeks earlier. Boom gave us a system to act on it every time.",
    name: 'Dr. Sandra Torres',
    title: 'Dean of Student Success, Florida International University',
    initials: 'ST',
    color: 'bg-[#FF2D2D]',
  },
  {
    quote:
      "Before Boom, we were reactive. A student would drop and we'd find out weeks later. Now we're making outreach calls before the student even knows they're in trouble. It's completely changed how my team works.",
    name: 'Marcus Webb',
    title: 'Director of Advising, Georgia State University',
    initials: 'MW',
    color: 'bg-[#6366F1]',
  },
  {
    quote:
      "The ROI case used to be hard to make. Now we have a dashboard that shows exactly how many students we retained, what holds we cleared, and what tuition revenue that represents. Our provost loves it.",
    name: 'Jennifer Okafor',
    title: 'VP of Enrollment, University of Arizona',
    initials: 'JO',
    color: 'bg-[#10B981]',
  },
]

export const FAQS = [
  {
    q: 'How long does implementation take?',
    a: 'Most institutions go live within 18 hours of signing. We connect directly to your SIS via a secure read-only integration — Banner, Ellucian, PeopleSoft, and Workday Student are all supported. No IT project, no long deployment timeline.',
  },
  {
    q: 'What data does Boom access?',
    a: 'Boom ingests enrollment data, academic records, financial aid status, attendance signals, and registration activity — the same data your advisors would look at, processed at scale. All data is encrypted in transit and at rest, and we sign a BAA and DPA as part of onboarding.',
  },
  {
    q: 'Does Boom replace advisors?',
    a: "No. Boom exists to make advisors more effective, not to replace them. Every flagged student, every recommendation, every outreach is reviewed and approved by a human advisor. Boom handles the data triage so advisors can focus on the relationship.",
  },
  {
    q: 'How does Boom handle student privacy?',
    a: "Boom is FERPA-compliant by design. We operate as a school official under FERPA, access only data necessary for the retention function, and give institutions full control over data retention and deletion policies.",
  },
  {
    q: 'What does pricing look like?',
    a: "Boom is priced per enrolled student, with tiers starting at institutions of 2,000 students. We offer semester pilots so you can prove the ROI before committing to an annual contract. Reach out and we'll send you a custom proposal.",
  },
  {
    q: 'How does Boom measure success?',
    a: "We track retention outcomes by cohort — students flagged vs. control groups, intervention acceptance rates, hold resolution rates, and semester-over-semester persistence. You get a live analytics dashboard and a quarterly business review from your dedicated success manager.",
  },
]
