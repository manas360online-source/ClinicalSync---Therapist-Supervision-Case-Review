
import React from 'react';
import { AuditLog } from '../types';

interface AuditTrailViewProps {
  logs: AuditLog[];
}

const AuditTrailView: React.FC<AuditTrailViewProps> = ({ logs }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-xl font-bold text-slate-800">System Audit Trail</h2>
        <p className="text-sm text-slate-500 italic">Immutable log of supervisor actions and case modifications</p>
      </div>
      
      <div className="divide-y divide-slate-100">
        {logs.map((log) => (
          <div key={log.id} className="px-6 py-4 flex items-start space-x-4 hover:bg-slate-50 transition-colors">
            <div className="mt-1">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <i className="fas fa-fingerprint text-sm"></i>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-bold text-slate-800">{log.action}</span>
                <span className="text-xs text-slate-400">{new Date(log.timestamp).toLocaleString()}</span>
              </div>
              <p className="text-sm text-slate-600">{log.details}</p>
              <div className="mt-1 flex items-center space-x-2">
                <span className="text-xs font-semibold text-slate-400">Performed by:</span>
                <span className="text-xs font-bold text-indigo-600">{log.user}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuditTrailView;
