
import React, { useState } from 'react';
import { ClinicalCase } from '../types';

interface CaseReviewProps {
  cases: ClinicalCase[];
  onUpdateQA: (caseId: string, score: number) => void;
  onAddCase: (newCase: Omit<ClinicalCase, 'id'>) => void;
  onDeleteCase: (caseId: string) => void;
}

const CaseReview: React.FC<CaseReviewProps> = ({ cases, onUpdateQA, onAddCase, onDeleteCase }) => {
  const [selectedCase, setSelectedCase] = useState<ClinicalCase | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [caseToDelete, setCaseToDelete] = useState<string | null>(null);
  const [tempScore, setTempScore] = useState<number>(0);

  // New Case Form State
  const [newName, setNewName] = useState('');
  const [newDiagnosis, setNewDiagnosis] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newRisk, setNewRisk] = useState<ClinicalCase['riskLevel']>('Low');
  const [newStatus, setNewStatus] = useState<ClinicalCase['status']>('Stable');

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'High': return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  const openReviewModal = (c: ClinicalCase) => {
    setSelectedCase(c);
    setTempScore(c.qaScore || 0);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCase({
      patientName: newName,
      diagnosis: newDiagnosis,
      description: newDescription,
      riskLevel: newRisk,
      status: newStatus
    });
    // Reset form
    setNewName('');
    setNewDiagnosis('');
    setNewDescription('');
    setNewRisk('Low');
    setNewStatus('Stable');
    setIsAddModalOpen(false);
  };

  const confirmDelete = (caseId: string) => {
    setCaseToDelete(caseId);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <div>
          <h2 className="text-xl font-bold text-slate-800 italic">Clinical Case Roster</h2>
          <p className="text-xs text-slate-500 mt-0.5">{cases.length} Active Cases Under Supervision</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-[#0066ff] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-all flex items-center space-x-2 shadow-lg shadow-blue-100 uppercase tracking-widest"
        >
          <i className="fas fa-plus"></i>
          <span>Add New Case</span>
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Patient</th>
              <th className="px-6 py-4">Clinical Status</th>
              <th className="px-6 py-4">Risk Level</th>
              <th className="px-6 py-4 text-center">QA Score</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {cases.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-800">{c.patientName}</div>
                  <div className="text-xs text-slate-500">{c.diagnosis}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    c.status === 'Critical' ? 'text-orange-600 bg-orange-50' : 
                    c.status === 'Stable' ? 'text-blue-600 bg-blue-50' : 'text-green-600 bg-green-50'
                  }`}>
                    {c.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-md text-xs font-bold border ${getRiskBadge(c.riskLevel)}`}>
                    {c.riskLevel}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`text-sm font-bold ${c.qaScore && c.qaScore < 90 && c.qaScore > 0 ? 'text-red-600' : 'text-[#0066ff]'}`}>
                    {c.qaScore && c.qaScore > 0 ? `${c.qaScore}%` : 'PENDING'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end space-x-3">
                    <button 
                      onClick={() => openReviewModal(c)}
                      className="text-[#0066ff] hover:text-blue-800 font-bold text-sm uppercase tracking-wide"
                    >
                      Review
                    </button>
                    <button 
                      onClick={() => confirmDelete(c.id)}
                      className="text-slate-300 hover:text-red-600 transition-colors p-1"
                      title="Delete Case"
                    >
                      <i className="fas fa-trash-alt text-sm"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {cases.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                  <i className="fas fa-folder-open text-3xl mb-3 opacity-20"></i>
                  <p>No active cases found. Add a patient to begin review.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Case Review Modal */}
      {selectedCase && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 space-y-6 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-slate-800">{selectedCase.patientName}</h3>
                <p className="text-[#0066ff] font-medium italic">{selectedCase.diagnosis}</p>
              </div>
              <button onClick={() => setSelectedCase(null)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Internal Case Description</h4>
              <p className="text-slate-700 leading-relaxed text-sm">{selectedCase.description}</p>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-bold text-slate-800 flex items-center">
                <i className="fas fa-clipboard-check mr-2 text-[#0066ff]"></i>
                Quality Assurance Score
              </h4>
              <div className="flex items-center space-x-6">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={tempScore} 
                  onChange={(e) => setTempScore(parseInt(e.target.value))}
                  className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0066ff]"
                />
                <span className="text-2xl font-black text-[#0066ff] w-16 text-right">{tempScore}%</span>
              </div>
              <p className="text-xs text-slate-400 italic">Score based on clinical reasoning, documentation timeliness, and adherence to safety protocols.</p>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <button 
                onClick={() => setSelectedCase(null)}
                className="px-6 py-2 rounded-full font-bold text-slate-600 hover:bg-slate-100 transition-colors uppercase tracking-widest text-xs"
              >
                Close
              </button>
              <button 
                onClick={() => {
                  onUpdateQA(selectedCase.id, tempScore);
                  setSelectedCase(null);
                }}
                className="px-8 py-3 bg-[#0066ff] text-white rounded-full font-bold hover:bg-blue-700 shadow-md shadow-blue-100 transition-all active:scale-95 uppercase tracking-widest text-xs"
              >
                Save Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Case Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <form onSubmit={handleAddSubmit} className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 space-y-6 animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-slate-800">Add New Patient</h3>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Patient D"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-50 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Primary Diagnosis</label>
                <input 
                  required
                  type="text" 
                  value={newDiagnosis}
                  onChange={(e) => setNewDiagnosis(e.target.value)}
                  placeholder="e.g. Generalized Anxiety Disorder"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-50 outline-none text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Risk Level</label>
                  <select 
                    value={newRisk}
                    onChange={(e) => setNewRisk(e.target.value as any)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-50 outline-none text-sm appearance-none bg-white"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Initial Status</label>
                  <select 
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as any)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-50 outline-none text-sm appearance-none bg-white"
                  >
                    <option value="Stable">Stable</option>
                    <option value="Progressing">Progressing</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Clinical Background</label>
                <textarea 
                  required
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Describe treatment history and current goals..."
                  rows={4}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-50 outline-none text-sm resize-none"
                ></textarea>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <button 
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-6 py-2 rounded-full font-bold text-slate-600 hover:bg-slate-100 uppercase tracking-widest text-xs"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-8 py-3 bg-[#0066ff] text-white rounded-full font-bold hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95 uppercase tracking-widest text-xs"
              >
                Register Case
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {caseToDelete && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-sm w-full p-8 space-y-6 animate-in zoom-in-95 duration-200 text-center">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-exclamation-triangle text-2xl"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Delete Case Record?</h3>
              <p className="text-sm text-slate-500 mt-2">
                This action is irreversible and will be logged in the system audit trail. Are you sure you want to remove this patient from the supervision roster?
              </p>
            </div>
            <div className="flex flex-col space-y-2 pt-2">
              <button 
                onClick={() => {
                  onDeleteCase(caseToDelete);
                  setCaseToDelete(null);
                }}
                className="w-full py-4 bg-red-600 text-white rounded-full font-bold hover:bg-red-700 shadow-lg shadow-red-100 transition-all uppercase tracking-widest text-xs"
              >
                Yes, Delete Case
              </button>
              <button 
                onClick={() => setCaseToDelete(null)}
                className="w-full py-3 bg-slate-100 text-slate-600 rounded-full font-bold hover:bg-slate-200 transition-all uppercase tracking-widest text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaseReview;