import { Business, KPISnapshot } from '../types';
import { TrendingUp, Users, ArrowRight, AlertTriangle, Flame } from 'lucide-react';

interface KPICardsProps {
  business: Business;
  kpis: KPISnapshot;
}

export default function KPICards({ business, kpis }: KPICardsProps) {
  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
    return `₹${(value / 1000).toFixed(0)}k`;
  };

  const getBurnoutColor = (score: number) => {
    if (score >= 70) return 'text-red-500';
    if (score >= 50) return 'text-orange-500';
    return 'text-green-500';
  };

  const getBurnoutLabel = (score: number) => {
    if (score >= 70) return 'High Risk';
    if (score >= 50) return 'Moderate';
    return 'Healthy';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-slate-400 text-sm mb-1">Monthly Turnover</p>
            <p className="text-3xl font-bold text-white">{formatCurrency(kpis.turnover)}</p>
          </div>
          <div className="p-2 bg-green-500/20 rounded-lg">
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-green-400">Profit: {formatCurrency(Math.max(0, kpis.profit))}</span>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-slate-400 text-sm mb-1">Current Employees</p>
            <p className="text-3xl font-bold text-white">{kpis.employeesCurrent}</p>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-500" />
        </div>
        <div className="flex items-center gap-2 text-xs">
          <Users className="w-4 h-4 text-blue-400" />
          <span className="text-slate-400">
            <span className="text-blue-400 font-semibold">{kpis.employeesNeeded}</span> Needed
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-1">Stage {kpis.stage}, Expansion Ready</p>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-slate-400 text-sm mb-1">Employees Needed</p>
            <p className="text-3xl font-bold text-white">{kpis.employeesNeeded}</p>
          </div>
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Users className="w-5 h-5 text-blue-400" />
          </div>
        </div>
        <p className="text-xs text-slate-400">Stage {kpis.stage} requirements</p>
      </div>

      <div className="bg-gradient-to-br from-red-900/40 to-orange-900/40 backdrop-blur-sm border border-red-700/50 rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <p className="text-red-300 text-sm font-medium">Burnout Score</p>
            </div>
            <div className="flex items-baseline gap-2">
              <p className={`text-4xl font-bold ${getBurnoutColor(kpis.burnoutScore)}`}>
                {Math.round(kpis.burnoutScore)}
              </p>
              <span className="text-red-300 text-sm">/100</span>
            </div>
          </div>
          <div className="p-2 bg-red-500/20 rounded-lg">
            <Flame className="w-5 h-5 text-red-400" />
          </div>
        </div>
        <div className="space-y-2">
          <p className={`text-sm font-medium ${getBurnoutColor(kpis.burnoutScore)}`}>
            {getBurnoutLabel(kpis.burnoutScore)}
          </p>
          <div className="bg-slate-900/50 rounded-lg p-3">
            <p className="text-xs text-red-300 mb-1">Load Ratio: {(kpis.employeesCurrent / kpis.employeesNeeded).toFixed(2)}</p>
            {kpis.employeesCurrent < kpis.employeesNeeded && (
              <p className="text-xs text-red-300">⚠ Understaffed</p>
            )}
          </div>
          {kpis.nonCompatibilityCount > 0 && (
            <div className="mt-2 flex items-center gap-1 text-xs text-orange-400">
              <AlertTriangle className="w-3 h-3" />
              <span>Mismatched Roles: {kpis.nonCompatibilityCount}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
