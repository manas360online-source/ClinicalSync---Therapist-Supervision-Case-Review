
import React from 'react';

interface SidebarProps {
  activeTab: 'dashboard' | 'cases' | 'actions' | 'audit' | 'development';
  setActiveTab: (tab: 'dashboard' | 'cases' | 'actions' | 'audit' | 'development') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: 'fa-chart-line' },
    { id: 'actions', label: 'Clinical Actions', icon: 'fa-clipboard-check' },
    { id: 'development', label: 'Growth & Training', icon: 'fa-seedling' },
    { id: 'cases', label: 'Case Management', icon: 'fa-folder-open' },
    { id: 'audit', label: 'Audit Systems', icon: 'fa-history' },
  ];

  return (
    <div className="w-72 bg-white/80 backdrop-blur-2xl flex flex-col hidden md:flex border-r border-blue-50 shadow-[4px_0_24px_rgba(0,102,255,0.03)] z-50">
      <div className="p-10 flex items-center space-x-4 mb-4">
        <div className="w-11 h-11 bg-gradient-to-br from-[#0066ff] to-[#0052cc] rounded-[1rem] flex items-center justify-center shadow-lg shadow-blue-500/40 relative group">
          <i className="fas fa-stethoscope text-white text-xl"></i>
          <div className="absolute inset-0 bg-white/20 rounded-[1rem] opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div>
          <span className="text-xl font-[900] tracking-tighter text-slate-900 block leading-none">ClinicalSync</span>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0066ff] mt-1 block">Supervision Pro</span>
        </div>
      </div>
      
      <nav className="flex-1 px-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl transition-all duration-300 group ${
              activeTab === item.id 
                ? 'bg-[#0066ff] text-white shadow-2xl shadow-blue-600/30 font-bold' 
                : 'text-slate-500 hover:bg-blue-50/60 hover:text-[#0066ff] font-semibold'
            }`}
          >
            <i className={`fas ${item.icon} w-6 text-center text-lg ${activeTab === item.id ? 'text-white' : 'text-slate-300 group-hover:text-[#0066ff]'} transition-colors`}></i>
            <span className="text-sm tracking-tight">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="p-8 border-t border-blue-50">
        <div className="flex items-center space-x-4 p-1">
          <div className="relative">
            <img src="https://picsum.photos/seed/admin/120/120" className="w-12 h-12 rounded-2xl border-2 border-white shadow-xl object-cover" alt="Admin" />
            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></div>
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-extrabold truncate text-slate-900 tracking-tight">Dr. James Miller</p>
            <p className="text-[10px] text-slate-400 truncate uppercase font-black tracking-widest mt-0.5">Clinical Director</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
