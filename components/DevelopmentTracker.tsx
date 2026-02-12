
import React, { useState } from 'react';
import { DevelopmentGoal, AIRecommendation } from '../types';

interface DevelopmentTrackerProps {
  goals: DevelopmentGoal[];
  aiRecommendations: AIRecommendation[];
  onAddGoal: (goal: Omit<DevelopmentGoal, 'id' | 'progress' | 'status'>) => void;
  onAcceptRecommendation: (recId: string) => void;
}

const DevelopmentTracker: React.FC<DevelopmentTrackerProps> = ({ goals, aiRecommendations, onAddGoal, onAcceptRecommendation }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DevelopmentGoal['category']>('Clinical Skill');
  const [targetDate, setTargetDate] = useState('');
  const [loadingRecId, setLoadingRecId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !targetDate) return;
    onAddGoal({ title, category, targetDate });
    setTitle('');
    setCategory('Clinical Skill');
    setTargetDate('');
    setIsModalOpen(false);
  };

  const handleStartTraining = (id: string) => {
    setLoadingRecId(id);
    // Simulate a brief API call delay for better UX
    setTimeout(() => {
      onAcceptRecommendation(id);
      setLoadingRecId(null);
    }, 600);
  };

  const getRecIcon = (type: string) => {
    switch(type) {
      case 'crisis_protocol_review': return 'fa-exclamation-shield';
      case 'training_module': return 'fa-graduation-cap';
      case 'clinical_consultation': return 'fa-users-medical';
      default: return 'fa-lightbulb';
    }
  };

  const visibleRecs = aiRecommendations.filter(r => !r.completed);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* AI Recommendation Engine Results */}
      {visibleRecs.length > 0 && (
        <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-[#0066ff] text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                 <i className="fas fa-robot"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-900">AI Growth Engine</h3>
                <p className="text-xs text-blue-700 font-medium">Automated Clinical Insights & Recommendations</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleRecs.map((rec) => (
                <div key={rec.id} className="bg-white/80 backdrop-blur p-6 rounded-2xl border border-white shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                      rec.priority === 'urgent' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {rec.priority} Priority
                    </div>
                    <i className={`fas ${getRecIcon(rec.type)} text-[#0066ff]`}></i>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 mb-2">{rec.title}</h4>
                  <p className="text-xs text-slate-500 mb-4 leading-relaxed">{rec.description}</p>
                  <div className="space-y-1">
                     {rec.actionItems.map((item, i) => (
                       <div key={i} className="flex items-center text-[10px] text-slate-600">
                         <i className="fas fa-check-circle mr-2 text-[#0066ff]"></i>
                         <span>{item}</span>
                       </div>
                     ))}
                  </div>
                  <button 
                    disabled={loadingRecId === rec.id}
                    onClick={() => handleStartTraining(rec.id)}
                    className="w-full mt-4 py-3 bg-[#0066ff] text-white rounded-full text-xs font-bold hover:bg-blue-700 transition-all flex items-center justify-center disabled:opacity-50 uppercase tracking-widest shadow-md shadow-blue-100"
                  >
                    {loadingRecId === rec.id ? (
                      <i className="fas fa-circle-notch fa-spin"></i>
                    ) : (
                      'Start Training'
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
          <i className="fas fa-brain absolute -right-10 -bottom-10 text-9xl text-blue-200/20 rotate-12"></i>
        </div>
      )}

      {/* Main Goal Roadmap */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-xl font-bold text-slate-800 flex items-center">
              <i className="fas fa-seedling mr-3 text-emerald-500"></i>
              Professional Development Roadmap
            </h3>
            <p className="text-sm text-slate-500 mt-1">Strategic growth milestones and clinical competency tracking.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-[#0066ff] text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-blue-700 transition-all flex items-center space-x-2 shadow-lg shadow-blue-100 uppercase tracking-widest"
          >
            <i className="fas fa-plus"></i>
            <span>Set New Goal</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {goals.map((goal) => (
            <div key={goal.id} className="p-6 rounded-xl border border-slate-100 bg-slate-50/30 hover:bg-white hover:shadow-md transition-all group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                      goal.category === 'Certification' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {goal.category}
                    </span>
                    <span className="text-[10px] font-bold text-[#0066ff] uppercase tracking-wide">{goal.status}</span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-800 group-hover:text-[#0066ff] transition-colors">{goal.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-tighter">Target Date: {new Date(goal.targetDate).toLocaleDateString()}</p>
                </div>

                <div className="w-full md:w-64">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase mb-1">
                    <span>Progress</span>
                    <span>{goal.progress}%</span>
                  </div>
                  <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-[#0066ff] transition-all duration-1000 shadow-sm" style={{ width: `${goal.progress}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {goals.length === 0 && (
            <div className="py-12 text-center text-slate-400 border-2 border-dashed border-slate-100 rounded-2xl">
              <p>No active development goals. Start a training or set a new milestone.</p>
            </div>
          )}
        </div>
      </div>

      {/* Goal Modal Integration */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 space-y-6">
            <h3 className="text-2xl font-bold text-slate-800">New Growth Milestone</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Goal Title</label>
                <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-50" placeholder="e.g. EMDR Level 2" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value as any)} className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none">
                  <option value="Clinical Skill">Clinical Skill</option>
                  <option value="Documentation">Documentation</option>
                  <option value="Certification">Certification</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Target Date</label>
                <input required type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none" />
              </div>
            </div>
            <div className="pt-4 flex flex-col space-y-3">
              <button type="submit" className="w-full py-4 bg-[#0066ff] text-white rounded-full font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 uppercase tracking-widest">Establish Goal</button>
              <button type="button" onClick={() => setIsModalOpen(false)} className="w-full py-3 bg-slate-100 text-slate-500 rounded-full font-bold hover:bg-slate-200 uppercase tracking-widest text-xs">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default DevelopmentTracker;