
import React, { useState } from 'react';
import { Therapist, FeedbackEntry, DevelopmentGoal, ClinicalCase, Alert } from '../types';
import PerformanceChart, { ChartDataPoint } from './PerformanceChart';

interface DashboardProps {
  therapist: Therapist;
  feedback: FeedbackEntry[];
  goals: DevelopmentGoal[];
  cases: ClinicalCase[];
  alerts: Alert[];
  onNavigate: (tab: 'dashboard' | 'cases' | 'actions' | 'audit' | 'development') => void;
}

interface MetricDetail {
  label: string;
  value: string | number;
  icon: string;
  color: string;
  hex: string;
  trend: ChartDataPoint[];
  insight: string;
}

const Dashboard: React.FC<DashboardProps> = ({ therapist, feedback, goals, cases, alerts, onNavigate }) => {
  const [selectedMetric, setSelectedMetric] = useState<MetricDetail | null>(null);

  const pendingReviews = cases.filter(c => !c.qaScore || c.qaScore === 0).length;
  const criticalAlerts = alerts.filter(a => a.severity === 'error' && !a.resolved).length;
  const highPriority = alerts.filter(a => a.severity === 'warning' && !a.resolved).length;

  const metrics: MetricDetail[] = [
    { 
      label: 'Clinical Progress', 
      value: `${therapist.metrics.clinicalImprovement}%`, 
      icon: 'fa-chart-line', 
      color: 'blue',
      hex: '#0066ff',
      trend: [{ name: 'Sep', value: 32 }, { name: 'Oct', value: 35 }, { name: 'Nov', value: 34 }, { name: 'Dec', value: 40 }, { name: 'Jan', value: 41 }, { name: 'Feb', value: 42 }],
      insight: "Patient outcome improvements are 7% above department baseline."
    },
    { 
      label: 'Doc Quality', 
      value: `${therapist.metrics.documentationQuality}%`, 
      icon: 'fa-file-signature', 
      color: 'emerald',
      hex: '#10b981',
      trend: [{ name: 'Sep', value: 88 }, { name: 'Oct', value: 90 }, { name: 'Nov', value: 92 }, { name: 'Dec', value: 91 }, { name: 'Jan', value: 95 }, { name: 'Feb', value: 95 }],
      insight: "Audit scores show excellent adherence to HIPAA and clinical guidelines."
    },
    { 
      label: 'Patient Alliance', 
      value: `${therapist.metrics.patientSatisfaction}/5`, 
      icon: 'fa-heart', 
      color: 'amber',
      hex: '#f59e0b',
      trend: [{ name: 'Sep', value: 4.5 }, { name: 'Oct', value: 4.6 }, { name: 'Nov', value: 4.7 }, { name: 'Dec', value: 4.8 }, { name: 'Jan', value: 4.8 }, { name: 'Feb', value: 4.8 }],
      insight: "Consistently positive patient feedback regarding empathy and clarity."
    },
    { 
      label: 'Caseload Volume', 
      value: therapist.metrics.totalSessions, 
      icon: 'fa-users', 
      color: 'blue',
      hex: '#0066ff',
      trend: [{ name: 'Sep', value: 38 }, { name: 'Oct', value: 42 }, { name: 'Nov', value: 40 }, { name: 'Dec', value: 48 }, { name: 'Jan', value: 44 }, { name: 'Feb', value: 45 }],
      insight: "Utilization is at 92%, indicating high clinical productivity."
    },
  ];

  const getColorClasses = (color: string) => {
    const maps: Record<string, string> = {
      blue: 'bg-blue-50 text-[#0066ff] border-blue-100',
      emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      amber: 'bg-amber-50 text-amber-600 border-amber-100',
      indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    };
    return maps[color] || 'bg-slate-50 text-slate-600 border-slate-100';
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Overview Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Critical Alerts', value: criticalAlerts, icon: 'fa-exclamation-circle', border: 'border-l-red-500', bg: 'bg-red-50', text: 'text-red-600', sub: 'Action Required' },
          { label: 'High Priority', value: highPriority, icon: 'fa-exclamation-triangle', border: 'border-l-amber-500', bg: 'bg-amber-50', text: 'text-amber-600', sub: '24h Window' },
          { label: 'Audit Backlog', value: pendingReviews, icon: 'fa-clipboard-list', border: 'border-l-[#0066ff]', bg: 'bg-blue-50', text: 'text-[#0066ff]', sub: 'Clinical QA' },
          { label: 'Clinician Status', value: therapist.tier, icon: 'fa-award', border: 'border-l-emerald-500', bg: 'bg-emerald-50', text: 'text-emerald-600', sub: 'Certified' }
        ].map((item, idx) => (
          <div key={idx} className={`bg-white p-7 rounded-[2.2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-blue-50 border-l-[10px] ${item.border} hover:translate-y-[-4px] transition-all duration-300`}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1.5">{item.label}</p>
                <h4 className="text-4xl font-[900] text-slate-900 tracking-tight">{item.value}</h4>
              </div>
              <div className={`w-12 h-12 ${item.bg} ${item.text} rounded-2xl flex items-center justify-center shadow-inner`}>
                <i className={`fas ${item.icon} text-xl`}></i>
              </div>
            </div>
            <p className={`text-[10px] ${item.text} font-black mt-4 uppercase tracking-widest flex items-center`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current mr-2 animate-pulse"></span>
              {item.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* KPI Analytics */}
          <div className="bg-white p-10 rounded-[3rem] border border-blue-50 shadow-[0_20px_50px_rgba(0,102,255,0.03)] relative overflow-hidden">
            <div className="flex justify-between items-center mb-10 relative z-10">
              <div>
                <h3 className="text-2xl font-[900] text-slate-900 tracking-tight">Clinical Performance Index</h3>
                <p className="text-sm text-slate-400 font-medium mt-1">Holistic supervision data points for {therapist.name}</p>
              </div>
              <button 
                onClick={() => onNavigate('audit')} 
                className="text-[11px] font-black text-[#0066ff] hover:text-white hover:bg-[#0066ff] uppercase tracking-widest bg-blue-50/80 px-6 py-3 rounded-2xl transition-all duration-300 border border-blue-100 shadow-sm"
              >
                Access Audits
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              {metrics.map((m, i) => (
                <button 
                  key={i} 
                  onClick={() => setSelectedMetric(m)}
                  className="p-8 rounded-[2.5rem] border border-blue-50/50 flex items-center space-x-6 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-[#0066ff]/20 transition-all group text-left w-full bg-white relative active:scale-[0.97]"
                >
                  <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center border shadow-inner transition-transform group-hover:scale-110 ${getColorClasses(m.color)}`}>
                    <i className={`fas ${m.icon} text-2xl`}></i>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.15em] mb-1">{m.label}</p>
                    <p className="text-3xl font-[900] text-slate-900 tracking-tight group-hover:text-[#0066ff] transition-colors">{m.value}</p>
                  </div>
                  <i className="fas fa-chevron-right absolute right-8 text-slate-200 group-hover:text-[#0066ff] group-hover:translate-x-1 transition-all"></i>
                </button>
              ))}
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
          </div>

          {/* Monitoring Feed */}
          <div className="bg-white rounded-[3rem] border border-blue-50 shadow-[0_20px_50px_rgba(0,102,255,0.03)] overflow-hidden">
             <div className="px-10 py-7 border-b border-blue-50 bg-blue-50/10 flex justify-between items-center">
               <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center">
                 <i className="fas fa-satellite-dish mr-3 text-[#0066ff] animate-pulse"></i>
                 Active Case Surveillance
               </h3>
               <span className="bg-white text-slate-500 text-[10px] px-4 py-1.5 rounded-full font-black uppercase tracking-[0.15em] border border-blue-100 shadow-sm">Sync Status: Live</span>
             </div>
             <div className="divide-y divide-blue-50/50">
               {alerts.filter(a => !a.resolved).map(alert => (
                 <div key={alert.id} className="p-10 flex items-center justify-between hover:bg-blue-50/20 transition-all duration-300">
                   <div className="flex items-center space-x-6">
                     <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-sm ${alert.severity === 'error' ? 'bg-red-50 text-red-500 border-red-100' : 'bg-amber-50 text-amber-500 border-amber-100'}`}>
                        <i className={`fas ${alert.severity === 'error' ? 'fa-shield-exclamation' : 'fa-triangle-exclamation'} text-xl`}></i>
                     </div>
                     <div>
                        <p className="text-base font-bold text-slate-800 tracking-tight leading-snug">{alert.message}</p>
                        <div className="flex items-center mt-2 space-x-3">
                          <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                          <span className={`text-[10px] font-black uppercase tracking-widest ${alert.severity === 'error' ? 'text-red-500' : 'text-amber-500'}`}>High Urgency</span>
                        </div>
                     </div>
                   </div>
                   <button 
                    onClick={() => onNavigate('cases')} 
                    className="text-[11px] font-black text-white bg-slate-900 hover:bg-[#0066ff] px-8 py-3.5 rounded-2xl uppercase tracking-widest transition-all duration-300 shadow-xl shadow-slate-200"
                   >
                    Review Case
                   </button>
                 </div>
               ))}
               {alerts.filter(a => !a.resolved).length === 0 && (
                 <div className="p-24 text-center">
                    <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-inner border border-emerald-100">
                      <i className="fas fa-check-double text-4xl"></i>
                    </div>
                    <h4 className="text-xl font-[900] text-slate-900 tracking-tight">Clinical Standards Met</h4>
                    <p className="text-sm text-slate-400 mt-2 font-medium">All monitored protocols are currently operating within nominal ranges.</p>
                 </div>
               )}
             </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Supervision Center Redesign (Aurora Light Theme) */}
          <div className="bg-white rounded-[3.5rem] p-10 flex flex-col justify-between shadow-[0_30px_60px_rgba(0,102,255,0.08)] border border-blue-100 h-full relative overflow-hidden group">
            {/* Soft Gradient Accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white to-white pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-[#0066ff] to-blue-400 rounded-3xl flex items-center justify-center text-white mb-8 shadow-xl shadow-blue-500/20 group-hover:rotate-6 transition-transform">
                <i className="fas fa-bolt-lightning text-2xl"></i>
              </div>
              <h3 className="text-3xl font-[900] mb-4 tracking-tighter text-slate-900">Oversight Suite</h3>
              <p className="text-slate-500 text-sm mb-12 leading-relaxed font-medium">Precision tools for clinician management, goal mapping, and systemic oversight.</p>
              
              <div className="space-y-4">
                 {[
                   { label: 'Session Logistics', sub: 'Coordination', icon: 'fa-calendar-day', tab: 'actions', color: 'text-[#0066ff]' },
                   { label: 'Growth Roadmaps', sub: 'Development', icon: 'fa-compass', tab: 'development', color: 'text-emerald-500' }
                 ].map((act, i) => (
                  <button 
                    key={i}
                    onClick={() => onNavigate(act.tab as any)} 
                    className="w-full py-6 bg-white hover:bg-blue-50 border border-blue-50 rounded-[1.8rem] flex items-center px-7 space-x-6 transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.97]"
                  >
                    <div className={`w-12 h-12 bg-blue-50/50 ${act.color} rounded-2xl flex items-center justify-center transition-transform`}>
                      <i className={`fas ${act.icon} text-xl`}></i>
                    </div>
                    <div className="text-left">
                      <p className="text-base font-extrabold tracking-tight text-slate-800">{act.label}</p>
                      <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-0.5">{act.sub}</p>
                    </div>
                  </button>
                 ))}
              </div>
            </div>

            <div className="mt-16 relative z-10">
               <div className="bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] border border-blue-100/50 shadow-inner">
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Efficiency Index</p>
                    <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full uppercase">Optimal</span>
                  </div>
                  <div className="flex items-end space-x-2">
                    <p className="text-4xl font-[900] text-slate-900 tracking-tighter">88.4%</p>
                    <p className="text-sm font-bold text-emerald-500 mb-1.5 flex items-center">
                      <i className="fas fa-arrow-up-right mr-1"></i>
                      7.2%
                    </p>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full mt-4 overflow-hidden">
                    <div className="h-full bg-[#0066ff] w-[88.4%] rounded-full"></div>
                  </div>
               </div>
            </div>
            
            {/* Decorative Branded Element */}
            <i className="fas fa-stethoscope absolute -right-16 -bottom-16 text-[14rem] text-blue-50/30 rotate-12 pointer-events-none"></i>
          </div>
        </div>
      </div>

      {/* Metric Detail Modal (Ultra-Light Aesthetic) */}
      {selectedMetric && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.1)] max-w-2xl w-full overflow-hidden animate-in zoom-in-95 duration-300 border border-white">
            <div className="h-3.5 w-full" style={{ backgroundColor: selectedMetric.hex }}></div>
            <div className="p-14">
              <div className="flex justify-between items-start mb-12">
                <div className="flex items-center space-x-7">
                  <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center text-4xl shadow-xl border border-white ${getColorClasses(selectedMetric.color)}`}>
                    <i className={`fas ${selectedMetric.icon}`}></i>
                  </div>
                  <div>
                    <h3 className="text-3xl font-[900] text-slate-900 tracking-tighter leading-tight">{selectedMetric.label}</h3>
                    <p className="text-[11px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2">Longitudinal Analysis</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedMetric(null)} 
                  className="text-slate-300 hover:text-slate-900 transition-all p-4 bg-slate-50 rounded-[1.8rem] hover:rotate-90"
                >
                  <i className="fas fa-times text-2xl"></i>
                </button>
              </div>

              <div className="mb-12 bg-blue-50/20 p-10 rounded-[3rem] border border-blue-100/50 shadow-inner">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-10 px-2 flex justify-between">
                  <span>6-Month Clinical Outcome Track</span>
                  <span className="text-[#0066ff]">High Fidelity Data</span>
                </h4>
                <div className="h-72 w-full px-2">
                  <PerformanceChart data={selectedMetric.trend} color={selectedMetric.hex} />
                </div>
              </div>

              <div className="p-8 rounded-[2.2rem] bg-gradient-to-r from-blue-50/50 to-white border border-blue-100 flex items-start space-x-6 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-md text-[#0066ff] shrink-0">
                  <i className="fas fa-wand-magic-sparkles text-xl"></i>
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest mb-2 text-[#0066ff]">Automated Insight Engine</h4>
                  <p className="text-base leading-relaxed font-bold italic text-slate-700">"{selectedMetric.insight}"</p>
                </div>
              </div>

              <button 
                onClick={() => setSelectedMetric(null)}
                className="w-full mt-12 py-6 bg-[#0066ff] text-white rounded-full font-[900] hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/30 uppercase tracking-[0.2em] text-[11px] active:scale-[0.97]"
              >
                Close Analytical View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
