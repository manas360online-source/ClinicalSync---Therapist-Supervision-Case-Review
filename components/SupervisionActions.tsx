
import React, { useState } from 'react';
import { Therapist, FeedbackEntry, ClinicalCase } from '../types';
import FeedbackForm from './FeedbackForm';

interface SupervisionActionsProps {
  therapist: Therapist;
  cases: ClinicalCase[];
  onAddFeedback: (content: string, category: FeedbackEntry['category'], caseId?: string) => void;
  onSchedule: (date: string) => void;
  onUpdateAgenda: (topic: string) => void;
}

const SupervisionActions: React.FC<SupervisionActionsProps> = ({ therapist, cases, onAddFeedback, onSchedule, onUpdateAgenda }) => {
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [newDate, setNewDate] = useState('');
  const [agenda, setAgenda] = useState(['Case Review: Patient B', 'Review EMDR certification progress', 'Quarterly Documentation Audit']);
  const [isAddingTopic, setIsAddingTopic] = useState(false);
  const [newTopic, setNewTopic] = useState('');

  const handleAddTopic = () => {
    if (newTopic.trim()) {
      const updated = [...agenda, newTopic.trim()];
      setAgenda(updated);
      onUpdateAgenda(newTopic.trim());
      setNewTopic('');
      setIsAddingTopic(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-[#0066ff] rounded-2xl p-8 text-white shadow-xl shadow-blue-100 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-2">Supervision Center</h2>
          <p className="text-blue-100 max-w-lg">Manage professional development and coordination for {therapist.name}. Submit new feedback or adjust upcoming meeting schedules.</p>
        </div>
        <i className="fas fa-clipboard-check absolute -bottom-10 -right-10 text-9xl text-blue-500/20 rotate-12"></i>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60 h-full">
            <div className="flex items-center justify-between mb-6">
               <h3 className="text-xl font-bold text-slate-800 flex items-center">
                 <i className="fas fa-pen-nib mr-3 text-[#0066ff]"></i>
                 Provide Clinical Feedback
               </h3>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border">Official Record</span>
            </div>
            <p className="text-sm text-slate-500 mb-8 leading-relaxed italic">
              Use this form to document clinical observations. Submissions are permanently logged in the therapist's performance history and development trail.
            </p>
            <FeedbackForm cases={cases} onSubmit={onAddFeedback} />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <i className="fas fa-calendar-alt mr-3 text-[#0066ff]"></i>
              Meeting Scheduler
            </h3>
            
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 mb-8">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2 text-slate-500">Upcoming Supervision Session</p>
              <div className="text-2xl font-black text-slate-800 mb-1">
                {new Date(therapist.nextSupervision).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </div>
              <p className="text-sm font-medium text-[#0066ff]">at 10:00 AM CST (Remote via ClinicalSync Video)</p>
            </div>

            {!showScheduleForm ? (
              <button 
                onClick={() => setShowScheduleForm(true)}
                className="w-full bg-[#0066ff] text-white py-4 rounded-full font-bold hover:bg-blue-700 transition-all flex items-center justify-center space-x-3 shadow-lg shadow-blue-100 uppercase tracking-widest"
              >
                <i className="fas fa-clock"></i>
                <span>Reschedule Meeting</span>
              </button>
            ) : (
              <div className="space-y-4 animate-in slide-in-from-top-4 duration-300">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">New Supervision Date</label>
                  <input 
                    type="date" 
                    value={newDate} 
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-5 py-3 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-50 outline-none transition-all font-medium"
                  />
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => {
                      if (newDate) onSchedule(newDate);
                      setShowScheduleForm(false);
                    }}
                    className="flex-1 bg-[#0066ff] text-white py-3 rounded-full font-bold hover:bg-blue-700 shadow-md shadow-blue-100 uppercase tracking-widest text-xs"
                  >
                    Update
                  </button>
                  <button 
                    onClick={() => setShowScheduleForm(false)}
                    className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-full font-bold hover:bg-slate-200 uppercase tracking-widest text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 pt-8 border-t border-slate-100">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Current Agenda</h4>
              <div className="space-y-3 mb-4">
                {agenda.map((item, i) => (
                  <div key={i} className="flex items-center text-sm text-slate-600 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0066ff] mr-3"></div>
                    <span className="flex-1">{item}</span>
                  </div>
                ))}
              </div>

              {isAddingTopic ? (
                <div className="flex flex-col space-y-2 animate-in slide-in-from-bottom-2 duration-200">
                  <input 
                    autoFocus
                    type="text"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTopic()}
                    placeholder="Enter agenda item..."
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none"
                  />
                  <div className="flex space-x-2">
                    <button 
                      onClick={handleAddTopic}
                      className="text-[10px] font-bold bg-[#0066ff] text-white px-3 py-1 rounded-full uppercase tracking-wider"
                    >
                      Add
                    </button>
                    <button 
                      onClick={() => {setIsAddingTopic(false); setNewTopic('');}}
                      className="text-[10px] font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase tracking-wider"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setIsAddingTopic(true)}
                  className="text-[10px] font-bold text-[#0066ff] uppercase hover:underline flex items-center tracking-widest"
                >
                  <i className="fas fa-plus mr-1.5"></i>
                  Add Topic
                </button>
              )}
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-start space-x-4">
             <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#0066ff] shrink-0">
               <i className="fas fa-lightbulb"></i>
             </div>
             <div>
               <h4 className="text-sm font-bold text-blue-800 mb-1">Supervisor Tip</h4>
               <p className="text-xs text-blue-700 leading-relaxed">Providing a shared agenda 24 hours before the supervision meeting increases engagement by 40%.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisionActions;