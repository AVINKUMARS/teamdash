import { useState } from 'react';
import { ProcessKey } from '../types';
import { PROCESSES } from '../utils/industryMapping';
import { Users } from 'lucide-react';

interface EmployeeInputProps {
  selectedProcesses: ProcessKey[];
  onSubmit: (employeeCounts: Record<ProcessKey, number>) => void;
  onBack: () => void;
}

export default function EmployeeInput({ selectedProcesses, onSubmit, onBack }: EmployeeInputProps) {
  const [employeeCounts, setEmployeeCounts] = useState<Record<ProcessKey, number>>(
    selectedProcesses.reduce((acc, process) => {
      acc[process] = 0;
      return acc;
    }, {} as Record<ProcessKey, number>)
  );

  const handleChange = (processKey: ProcessKey, value: string) => {
    const numValue = parseInt(value) || 0;
    setEmployeeCounts(prev => ({
      ...prev,
      [processKey]: numValue,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(employeeCounts);
  };

  const totalEmployees = Object.values(employeeCounts).reduce((sum, count) => sum + count, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <Users className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Team Structure</h1>
          <p className="text-slate-400">How many employees are working in each department?</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedProcesses.map((processKey) => {
                const process = PROCESSES[processKey];
                return (
                  <div key={processKey} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      {process.label}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        value={employeeCounts[processKey]}
                        onChange={(e) => handleChange(processKey, e.target.value)}
                        className="flex-1 px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        placeholder="0"
                      />
                      <span className="text-slate-400 text-sm whitespace-nowrap">employees</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{process.type}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-blue-900/20 border border-blue-700/50 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-white font-medium">Total Employees:</span>
              <span className="text-2xl font-bold text-blue-400">{totalEmployees}</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] shadow-lg"
            >
              Go to Dashboard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
