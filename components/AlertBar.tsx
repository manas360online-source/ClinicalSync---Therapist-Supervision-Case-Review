
import React from 'react';
import { Alert } from '../types';

interface AlertBarProps {
  alerts: Alert[];
  onResolve: (id: string) => void;
}

const AlertBar: React.FC<AlertBarProps> = ({ alerts, onResolve }) => {
  if (alerts.length === 0) return null;

  return (
    <div className="space-y-2">
      {alerts.map((alert) => (
        <div 
          key={alert.id} 
          className={`px-4 py-3 rounded-lg border flex items-center justify-between animate-pulse ${
            alert.severity === 'error' 
              ? 'bg-red-50 border-red-100 text-red-700' 
              : 'bg-yellow-50 border-yellow-100 text-yellow-700'
          }`}
        >
          <div className="flex items-center space-x-3">
            <i className={`fas ${alert.severity === 'error' ? 'fa-exclamation-circle' : 'fa-exclamation-triangle'}`}></i>
            <span className="text-sm font-bold">{alert.message}</span>
          </div>
          <button 
            onClick={() => onResolve(alert.id)}
            className="text-xs font-black uppercase tracking-widest hover:underline px-2 py-1 bg-white/50 rounded-md border border-current transition-all active:scale-95"
          >
            Resolve
          </button>
        </div>
      ))}
    </div>
  );
};

export default AlertBar;
