
import React, { useState, useCallback } from 'react';
import { 
  Therapist, ClinicalCase, FeedbackEntry, AuditLog, Alert, DevelopmentGoal, AIRecommendation 
} from './types';
import { 
  INITIAL_THERAPIST, INITIAL_CASES, INITIAL_FEEDBACK, INITIAL_ALERTS, AUDIT_TRAIL, INITIAL_GOALS, INITIAL_AI_RECOMMENDATIONS 
} from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CaseReview from './components/CaseReview';
import AuditTrailView from './components/AuditTrailView';
import AlertBar from './components/AlertBar';
import SupervisionActions from './components/SupervisionActions';
import DevelopmentTracker from './components/DevelopmentTracker';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'cases' | 'actions' | 'audit' | 'development'>('dashboard');
  const [therapist, setTherapist] = useState<Therapist>(INITIAL_THERAPIST);
  const [cases, setCases] = useState<ClinicalCase[]>(INITIAL_CASES);
  const [goals, setGoals] = useState<DevelopmentGoal[]>(INITIAL_GOALS);
  const [aiRecs, setAiRecs] = useState<AIRecommendation[]>(INITIAL_AI_RECOMMENDATIONS);
  const [feedback, setFeedback] = useState<FeedbackEntry[]>(INITIAL_FEEDBACK);
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [logs, setLogs] = useState<AuditLog[]>(AUDIT_TRAIL);

  const logAction = useCallback((action: string, details: string) => {
    const newLog: AuditLog = {
      id: `l-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action,
      user: 'Supervisor Admin',
      details
    };
    setLogs(prev => [newLog, ...prev]);
  }, []);

  const addFeedback = (content: string, category: FeedbackEntry['category'], caseId?: string) => {
    const newEntry: FeedbackEntry = {
      id: `f-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      supervisorName: 'Supervisor Admin',
      content,
      category,
      caseId
    };
    setFeedback(prev => [newEntry, ...prev]);
    const caseRef = caseId ? ` for Case ${caseId}` : '';
    logAction('Added Feedback', `Feedback (${category})${caseRef} added for ${therapist.name}: ${content.substring(0, 30)}...`);
  };

  const updateCaseQA = (caseId: string, score: number) => {
    setCases(prev => prev.map(c => c.id === caseId ? { ...c, qaScore: score } : c));
    logAction('Updated QA Score', `Case ID ${caseId} updated to ${score}%`);
  };

  const addCase = (newCaseData: Omit<ClinicalCase, 'id'>) => {
    const newCase: ClinicalCase = {
      ...newCaseData,
      id: `c-${Date.now()}`,
      qaScore: 0
    };
    setCases(prev => [...prev, newCase]);
    logAction('Added New Patient', `Registered patient ${newCase.patientName} with diagnosis ${newCase.diagnosis}`);
  };

  const removeCase = (caseId: string) => {
    const caseToDelete = cases.find(c => c.id === caseId);
    if (!caseToDelete) return;
    setCases(prev => prev.filter(c => c.id !== caseId));
    logAction('Removed Patient', `Deleted case record for ${caseToDelete.patientName}`);
    setAlerts(prev => prev.filter(a => a.caseId !== caseId));
  };

  const resolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, resolved: true } : a));
    logAction('Resolved Alert', `Supervisor marked alert ${alertId} as resolved.`);
  };

  const addGoal = (goalData: Omit<DevelopmentGoal, 'id' | 'progress' | 'status'>) => {
    const newGoal: DevelopmentGoal = {
      ...goalData,
      id: `g-${Date.now()}`,
      progress: 0,
      status: 'In Progress'
    };
    setGoals(prev => [newGoal, ...prev]);
    logAction('New Goal Set', `Professional development goal created: ${newGoal.title}`);
  };

  const acceptRecommendation = (recId: string) => {
    const rec = aiRecs.find(r => r.id === recId);
    if (!rec) return;

    // Convert Recommendation to a Goal
    const newGoal: DevelopmentGoal = {
      id: `g-rec-${Date.now()}`,
      title: rec.title,
      category: rec.type === 'training_module' ? 'Certification' : 'Clinical Skill',
      progress: 10,
      status: 'In Progress',
      targetDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 2 weeks out
    };

    setGoals(prev => [newGoal, ...prev]);
    setAiRecs(prev => prev.map(r => r.id === recId ? { ...r, completed: true } : r));
    logAction('Training Started', `Therapist accepted AI recommendation: ${rec.title}`);
  };

  const scheduleSupervision = (date: string) => {
    setTherapist(prev => ({ ...prev, nextSupervision: date }));
    logAction('Scheduled Supervision', `Next meeting set for ${date}`);
  };

  return (
    <div className="flex h-screen bg-[#f0f7ff] text-slate-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header therapist={therapist} />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
          <AlertBar alerts={alerts.filter(a => !a.resolved)} onResolve={resolveAlert} />
          
          {activeTab === 'dashboard' && (
            <Dashboard 
              therapist={therapist} 
              feedback={feedback}
              goals={goals}
              cases={cases}
              alerts={alerts}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'actions' && (
            <SupervisionActions 
              therapist={therapist}
              cases={cases}
              onAddFeedback={addFeedback}
              onSchedule={scheduleSupervision}
              onUpdateAgenda={(item) => logAction('Updated Agenda', `Added topic: ${item}`)}
            />
          )}

          {activeTab === 'development' && (
            <DevelopmentTracker 
              goals={goals} 
              onAddGoal={addGoal} 
              aiRecommendations={aiRecs} 
              onAcceptRecommendation={acceptRecommendation}
            />
          )}
          
          {activeTab === 'cases' && (
            <CaseReview 
              cases={cases} 
              onUpdateQA={updateCaseQA} 
              onAddCase={addCase}
              onDeleteCase={removeCase}
            />
          )}
          
          {activeTab === 'audit' && (
            <AuditTrailView logs={logs} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;