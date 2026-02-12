
import React, { useState, useEffect } from 'react';
import { FeedbackEntry, ClinicalCase } from '../types';

interface FeedbackFormProps {
  cases: ClinicalCase[];
  onSubmit: (content: string, category: FeedbackEntry['category'], caseId?: string) => void;
}

const CLINICAL_TEMPLATES = {
  SOAP: "S (Subjective): \nO (Objective): \nA (Assessment): \nP (Plan): ",
  GIRP: "G (Goal): \nI (Intervention): \nR (Response): \nP (Plan): ",
  DOMAIN_SPECIFIC: {
    'Clinical Intervention': "[CLINICAL OBSERVATIONS]: \n\n[THERAPEUTIC ALLIANCE]: \n\n[EVIDENCE-BASED PRACTICE UTILIZATION]: \n\n[STRENGTHS]: \n\n[RECOMMENDED ADJUSTMENTS]: ",
    'Documentation': "[AUDIT FINDINGS]: \n\n[TIMELINESS]: \n\n[COMPLIANCE ISSUES]: \n\n[ACTION REQUIRED]: ",
    'Professionalism': "[PROFESSIONAL CONDUCT]: \n\n[BOUNDARIES & ETHICS]: \n\n[SELF-CARE & BURNOUT SCREENING]: \n\n[DEVELOPMENT GOALS]: ",
    'Collaboration': "[TEAM INTERACTION]: \n\n[EXTERNAL STAKEHOLDERS]: \n\n[CONSULTATION FREQUENCY]: \n\n[FOLLOW-UP]: ",
    'Ethics & Compliance': "[ETHICAL DILEMMA REVIEW]: \n\n[REGULATORY ADHERENCE]: \n\n[SAFETY PROTOCOLS]: \n\n[SUPERVISOR DIRECTIVES]: ",
    'Cultural Humility': "[CULTURAL COMPETENCY]: \n\n[BIAS SELF-REFLECTION]: \n\n[INCLUSIVE PRACTICE]: \n\n[RESOURCES PROVIDED]: "
  }
};

const FeedbackForm: React.FC<FeedbackFormProps> = ({ cases, onSubmit }) => {
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<FeedbackEntry['category']>('Clinical Intervention');
  const [selectedCaseId, setSelectedCaseId] = useState<string>('');

  const categories: { id: FeedbackEntry['category']; icon: string }[] = [
    { id: 'Clinical Intervention', icon: 'fa-brain' },
    { id: 'Documentation', icon: 'fa-file-signature' },
    { id: 'Professionalism', icon: 'fa-user-tie' },
    { id: 'Collaboration', icon: 'fa-users' },
    { id: 'Ethics & Compliance', icon: 'fa-gavel' },
    { id: 'Cultural Humility', icon: 'fa-earth-americas' },
  ];

  const applyTemplate = (templateContent: string) => {
    if (content.trim() && content !== templateContent && !window.confirm("This will overwrite your current notes. Continue?")) {
      return;
    }
    setContent(templateContent);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit(content, category, selectedCaseId || undefined);
    setContent('');
    setSelectedCaseId('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            Supervision Domain
          </label>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`flex items-center space-x-2 text-[10px] py-2.5 px-3 rounded-full border font-bold transition-all duration-200 text-left ${
                  category === cat.id 
                    ? 'bg-[#0066ff] border-[#0066ff] text-white shadow-lg shadow-blue-100' 
                    : 'bg-white border-slate-200 text-slate-500 hover:border-blue-300 hover:bg-slate-50'
                }`}
              >
                <i className={`fas ${cat.icon} w-3 text-center ${category === cat.id ? 'text-blue-100' : 'text-slate-400'}`}></i>
                <span className="truncate uppercase tracking-tighter">{cat.id}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            Link to Clinical Case (Optional)
          </label>
          <div className="space-y-2">
            <div className="relative">
              <select
                value={selectedCaseId}
                onChange={(e) => setSelectedCaseId(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-4 focus:ring-blue-50 focus:border-blue-500 outline-none appearance-none transition-all cursor-pointer font-medium text-slate-700"
              >
                <option value="">General Professional Feedback</option>
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.patientName} ({c.diagnosis})
                  </option>
                ))}
              </select>
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <i className="fas fa-folder-open"></i>
              </div>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <i className="fas fa-chevron-down text-xs"></i>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 italic">
              Linking a case ensures specific clinical risks are tracked correctly.
            </p>
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">
            Observation Notes
          </label>
          <div className="flex flex-wrap gap-2">
            <span className="text-[10px] text-slate-400 font-bold uppercase py-1 mr-1">Templates:</span>
            <button
              type="button"
              onClick={() => applyTemplate(CLINICAL_TEMPLATES.SOAP)}
              className="text-[10px] font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-4 py-1.5 rounded-full border border-slate-200 transition-colors uppercase tracking-wider"
            >
              SOAP Note
            </button>
            <button
              type="button"
              onClick={() => applyTemplate(CLINICAL_TEMPLATES.GIRP)}
              className="text-[10px] font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-4 py-1.5 rounded-full border border-slate-200 transition-colors uppercase tracking-wider"
            >
              GIRP Note
            </button>
            <button
              type="button"
              onClick={() => applyTemplate(CLINICAL_TEMPLATES.DOMAIN_SPECIFIC[category])}
              className="text-[10px] font-bold text-white bg-[#0066ff] hover:bg-blue-700 px-4 py-1.5 rounded-full border border-blue-100 transition-colors uppercase tracking-wider"
            >
              Domain ({category})
            </button>
          </div>
        </div>
        
        <div className="relative">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Use templates above to structure your observations..."
            className="w-full h-56 p-5 text-sm border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-blue-500 outline-none transition-all resize-none shadow-inner font-mono bg-slate-50/30 leading-relaxed"
          ></textarea>
          <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-slate-400 border border-slate-100">
            {content.length} characters
          </div>
        </div>
      </div>
      
      <div className="flex flex-col space-y-4">
        <button
          type="submit"
          disabled={!content.trim()}
          className="w-full py-5 bg-[#0066ff] text-white rounded-full font-bold text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl shadow-blue-100 flex items-center justify-center space-x-3 active:scale-[0.98] uppercase tracking-widest"
        >
          <i className="fas fa-save"></i>
          <span>Securely Commit to Clinical Record</span>
        </button>
        
        <div className="flex items-start space-x-3 p-4 bg-blue-50/50 rounded-xl border border-blue-100/50">
          <i className="fas fa-shield-halved text-[#0066ff] mt-1"></i>
          <p className="text-[10px] text-blue-700 leading-relaxed uppercase font-bold tracking-tighter">
            By committing this record, you certify that these supervision notes are accurate and comply with HIPAA documentation standards for {new Date().getFullYear()}.
          </p>
        </div>
      </div>
    </form>
  );
};

export default FeedbackForm;