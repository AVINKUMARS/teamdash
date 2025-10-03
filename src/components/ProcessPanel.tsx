import { Business } from '../types';
import { PROCESSES } from '../utils/industryMapping';
import { CheckCircle2 } from 'lucide-react';

interface ProcessPanelProps {
  business: Business;
}

export default function ProcessPanel({ business }: ProcessPanelProps) {
  const allProcesses = Object.values(PROCESSES);
  const selectedProcessKeys = new Set(business.selectedProcesses);

  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-white mb-2">Industry & Core Processes</h2>
        <div className="bg-slate-800/50 rounded-lg p-3">
          <p className="text-sm text-slate-400 mb-1">Industry</p>
          <p className="text-white font-medium">{business.industry}</p>
        </div>
      </div>

      <div>
        <p className="text-sm text-slate-400 mb-3">Selected Processes</p>
        <div className="space-y-2">
          {allProcesses.map((process) => {
            const isSelected = selectedProcessKeys.has(process.key);
            return (
              <div
                key={process.key}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                  isSelected
                    ? 'bg-green-900/20 border border-green-700/50'
                    : 'bg-slate-800/30 border border-slate-700/50 opacity-40'
                }`}
              >
                <div className={`flex-shrink-0 ${isSelected ? '' : 'opacity-40'}`}>
                  {isSelected ? (
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className={`font-medium text-sm ${isSelected ? 'text-white' : 'text-slate-500'}`}>
                    {process.label}
                  </p>
                  <p className={`text-xs ${isSelected ? 'text-slate-400' : 'text-slate-600'}`}>
                    {process.type}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 space-y-2">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span className="text-slate-400">CCP - Critical Core Process</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span className="text-slate-400">NCCP - Non-Critical Core Process</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span className="text-slate-400">SP - Supportive Process</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 bg-purple-500 rounded"></div>
          <span className="text-slate-400">UP - Universal Process</span>
        </div>
      </div>
    </div>
  );
}
