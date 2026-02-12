
import { Therapist, ClinicalCase, FeedbackEntry, AuditLog, Alert, DevelopmentGoal, AIRecommendation } from './types';

export const INITIAL_THERAPIST: Therapist = {
  id: 't-1',
  name: 'Dr. Mahan Patel',
  specialization: 'Trauma & PTSD Specialist',
  tier: 'Experienced',
  supervisionPeriod: 'February 2025',
  nextSupervision: '2025-03-01T10:00:00',
  avatar: 'https://picsum.photos/seed/mahan/200/200',
  metrics: {
    totalSessions: 45,
    completionRate: 96,
    patientSatisfaction: 4.8,
    clinicalImprovement: 42,
    documentationQuality: 95
  }
};

export const INITIAL_GOALS: DevelopmentGoal[] = [
  {
    id: 'g-1',
    title: 'EMDR Level 2 Certification',
    category: 'Certification',
    progress: 75,
    status: 'In Progress',
    targetDate: '2025-04-15'
  },
  {
    id: 'g-2',
    title: 'Advanced Risk Assessment Workshop',
    category: 'Clinical Skill',
    progress: 100,
    status: 'Achieved',
    targetDate: '2025-01-20'
  }
];

export const INITIAL_AI_RECOMMENDATIONS: AIRecommendation[] = [
  {
    id: 'ai-1',
    type: 'crisis_protocol_review',
    title: 'Crisis Protocol Refresher',
    description: 'Based on high-risk cases currently in caseload, a review of emergency safety plan documentation is recommended.',
    priority: 'high',
    actionItems: ['Review Safety Plan Templates', 'Complete 15-min Risk Assessment Module'],
    completed: false
  },
  {
    id: 'ai-2',
    type: 'training_module',
    title: 'Secondary Trauma Management',
    description: 'Consistent high session volume detected. AI suggests self-care resources to prevent burnout.',
    priority: 'medium',
    actionItems: ['Watch Burnout Prevention Webinar', 'Review Caseload Balance with Supervisor'],
    completed: false
  }
];

export const INITIAL_CASES: ClinicalCase[] = [
  {
    id: 'c-1',
    patientName: 'Patient A',
    diagnosis: 'Complex PTSD',
    description: 'Working through severe childhood trauma with EMDR techniques.',
    riskLevel: 'Medium',
    status: 'Progressing',
    qaScore: 92
  },
  {
    id: 'c-2',
    patientName: 'Patient B',
    diagnosis: 'Suicidal ideation history',
    description: 'History of self-harm. Currently on a safety plan.',
    riskLevel: 'High',
    status: 'Critical',
    qaScore: 88
  },
  {
    id: 'c-3',
    patientName: 'Patient C',
    diagnosis: 'Treatment-resistant depression',
    description: 'Exploring ACT and medication adjustment.',
    riskLevel: 'Low',
    status: 'Stable',
    qaScore: 0 // Pending review
  }
];

export const INITIAL_FEEDBACK: FeedbackEntry[] = [
  {
    id: 'f-1',
    date: '2025-02-15',
    supervisorName: 'Admin',
    content: 'Excellent progress. Continue current approach with Patient A.',
    category: 'Clinical Intervention'
  }
];

export const INITIAL_ALERTS: Alert[] = [
  {
    id: 'a-1',
    severity: 'error',
    message: 'High risk detected for Patient B: Safety plan needs update.',
    timestamp: new Date().toISOString(),
    caseId: 'c-2',
    resolved: false
  }
];

export const AUDIT_TRAIL: AuditLog[] = [
  {
    id: 'l-1',
    timestamp: '2025-02-20T09:30:00',
    action: 'Case Review',
    user: 'Supervisor Admin',
    details: 'Reviewed Patient B clinical notes.'
  }
];