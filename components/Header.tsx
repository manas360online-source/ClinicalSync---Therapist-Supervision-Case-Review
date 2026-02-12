
import React, { useState } from 'react';
import { Therapist } from '../types';

interface HeaderProps {
  therapist: Therapist;
}

const Header: React.FC<HeaderProps> = ({ therapist }) => {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-[40]">
      <div className="flex items-center space-x-5">
        <div className="relative">
          <img src={therapist.avatar} className="w-14 h-14 rounded-2xl object-cover ring-4 ring-blue-50 shadow-sm" alt={therapist.name} />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{therapist.name}</h1>
          <p className="text-sm text-slate-500 font-medium">
            Supervision Cycle: <span className="text-[#0066ff] font-bold">{therapist.supervisionPeriod}</span>
          </p>
        </div>
      </div>
      
      <div className="flex items-center space-x-8">
        <div className="text-right border-r border-slate-100 pr-8 hidden lg:block">
          <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">Upcoming Milestone</p>
          <p className="text-sm font-bold text-slate-800">
            {new Date(therapist.nextSupervision).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            <span className="text-slate-400 font-normal mx-2">|</span>
            <span className="text-[#0066ff]">10:00 AM</span>
          </p>
        </div>
        <button 
          onClick={() => setShowProfile(true)}
          className="bg-[#0066ff] text-white px-8 py-3 rounded-2xl text-xs font-extrabold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 uppercase tracking-widest active:scale-[0.98]"
        >
          View Clinical Profile
        </button>
      </div>

      {/* Profile Modal */}
      {showProfile && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full p-10 animate-in zoom-in-95 duration-200 border border-slate-100">
            <div className="text-center mb-8">
              <img src={therapist.avatar} className="w-28 h-28 rounded-3xl mx-auto ring-8 ring-blue-50/50 mb-6 shadow-xl object-cover" alt="" />
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">{therapist.name}</h3>
              <p className="text-[#0066ff] font-bold mt-1 uppercase text-xs tracking-widest">{therapist.specialization}</p>
            </div>
            
            <div className="space-y-3 mb-10 bg-slate-50 p-6 rounded-3xl border border-slate-100">
              <div className="flex justify-between items-center py-2 border-b border-slate-200/50">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Clinical Focus</span>
                <span className="text-sm font-bold text-slate-800">Trauma & PTSD</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-200/50">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Caseload</span>
                <span className="text-sm font-bold text-slate-800">{therapist.metrics.totalSessions} sessions</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-200/50">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg Satisfaction</span>
                <span className="text-sm font-bold text-emerald-600">{therapist.metrics.patientSatisfaction}/5.0</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Audit Score</span>
                <span className="text-sm font-bold text-slate-800">{therapist.metrics.documentationQuality}%</span>
              </div>
            </div>

            <button 
              onClick={() => setShowProfile(false)}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-extrabold hover:bg-slate-800 transition-all active:scale-95 uppercase tracking-widest text-xs"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;