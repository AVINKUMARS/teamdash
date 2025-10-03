import { useState, useEffect } from 'react';
import { Industry, ProcessKey } from '../types';
import { PROCESSES, getMandatoryProcesses } from '../utils/industryMapping';

interface ProcessSelectionProps {
  industry: Industry;
  onSubmit: (selectedProcesses: ProcessKey[]) => void;
  onBack: () => void;
}

export default function ProcessSelection({ industry, onSubmit, onBack }: ProcessSelectionProps) {
  const mandatoryProcesses = getMandatoryProcesses(industry);
  const allProcesses = Object.keys(PROCESSES) as ProcessKey[];

  const [selected, setSelected] = useState<Set<ProcessKey>>(new Set(mandatoryProcesses));

  useEffect(() => {
    setSelected(new Set(mandatoryProcesses));
  }, [industry]);

  const toggleProcess = (processKey: ProcessKey) => {
    const newSelected = new Set(selected);
    if (newSelected.has(processKey)) {
      newSelected.delete(processKey);
    } else {
      newSelected.add(processKey);
    }
    setSelected(newSelected);
  };

  const handleSubmit = () => {
    onSubmit(Array.from(selected));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Core Processes</h1>
          <p className="text-slate-400">Select processes applicable to your business</p>
          <p className="text-sm text-slate-500 mt-2">Industry: <span className="text-blue-400 font-medium">{industry}</span></p>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Select processes applicable to your business</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allProcesses.map((processKey) => {
                const process = PROCESSES[processKey];
                const isSelected = selected.has(processKey);
                const isMandatory = mandatoryProcesses.includes(processKey);
                return (
                  <button
                    key={processKey}
                    onClick={() => toggleProcess(processKey)}
                    className={`flex items-center gap-3 p-4 border rounded-lg transition-all ${
                      isSelected
                        ? 'bg-green-900/20 border-green-700/50'
                        : 'bg-slate-700/20 border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-green-500 border-green-500'
                          : 'border-slate-500'
                      }`}>
                        {isSelected && (
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-medium">{process.label}</p>
                      <p className="text-xs text-slate-400">{process.type}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={onBack}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200"
          >
            Back
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] shadow-lg"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
