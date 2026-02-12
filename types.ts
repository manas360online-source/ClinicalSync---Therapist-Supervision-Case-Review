
export interface Therapist {
  id: string;
  name: string;
  specialization: string;
  tier: 'Junior' | 'Experienced' | 'Senior';
  metrics: PerformanceMetrics;
  supervisionPeriod: string;
  nextSupervision: string;
  avatar: string;
}

export interface PerformanceMetrics {
  totalSessions: number;
  completionRate: number;
  patientSatisfaction: number;
  clinicalImprovement: number;
  documentationQuality: number;
}

export interface ClinicalCase {
  id: string;
  patientName: string;
  diagnosis: string;
  description: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  status: 'Stable' | 'Critical' | 'Progressing';
  qaScore?: number;
}

export interface DevelopmentGoal {
  id: string;
  title: string;
  category: 'Clinical Skill' | 'Documentation' | 'Ethics' | 'Certification';
  progress: number;
  status: 'Not Started' | 'In Progress' | 'Achieved';
  targetDate: string;
}

export interface AIRecommendation {
  id: string;
  type: 'training_module' | 'resource_review' | 'clinical_consultation' | 'crisis_protocol_review';
  title: string;
  description: string;
  priority: 'urgent' | 'high' | 'medium' | 'low';
  actionItems: string[];
  completed: boolean;
}

export interface FeedbackEntry {
  id: string;
  date: string;
  supervisorName: string;
  content: string;
  category: 'Clinical Intervention' | 'Documentation' | 'Professionalism' | 'Collaboration' | 'Ethics & Compliance' | 'Cultural Humility';
  caseId?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details: string;
}

export interface Alert {
  id: string;
  severity: 'warning' | 'error' | 'info';
  message: string;
  timestamp: string;
  caseId?: string;
  resolved: boolean;
}