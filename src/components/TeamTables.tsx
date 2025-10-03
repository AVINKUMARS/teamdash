import { TeamMember, KPISnapshot, Business } from '../types';
import { PROCESSES } from '../utils/industryMapping';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

interface TeamTablesProps {
  team: TeamMember[];
  kpis: KPISnapshot;
  business: Business;
}

export default function TeamTables({ team, kpis, business }: TeamTablesProps) {
  const formatCurrency = (value: number) => {
    return `₹${value.toLocaleString()}`;
  };

  const variance = (business.salaryActual || 0) - (business.salaryPlanned || 0);
  const variancePercent = business.salaryPlanned
    ? ((variance / business.salaryPlanned) * 100).toFixed(1)
    : '0';

  const processGroups = team.reduce((acc, member) => {
    const key = member.processKey;
    if (!acc[key]) acc[key] = [];
    acc[key].push(member);
    return acc;
  }, {} as Record<string, TeamMember[]>);

  const teamMetrics = Object.entries(processGroups).map(([processKey, members]) => {
    const totalHeadcount = members.reduce((sum, m) => sum + m.headcount, 0);
    const totalActual = members.reduce((sum, m) => sum + (m.actualCount || 0), 0);
    const hasIncompatible = members.some(m => !m.compatible);
    return {
      process: PROCESSES[processKey as keyof typeof PROCESSES]?.label || processKey,
      processKey,
      headcount: totalActual > 0 ? totalActual : totalHeadcount,
      actualCount: totalActual,
      compatible: !hasIncompatible,
    };
  });

  const workloadData = [
    {
      role: 'Sales / Manager',
      process: 3,
      variance: '✓ Oversize MRR',
      notes: '✗',
    },
    {
      role: 'Manufacturing Spec.',
      process: 8,
      variance: '⚠ Delay Target Met',
      notes: '✗',
    },
    {
      role: 'Accounts Officer',
      process: 5,
      variance: '-',
      notes: '✗',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-6">Team Metrics Summary</h2>

        <div className="mb-6">
          <div className="flex items-center justify-center">
            <svg className="w-48 h-48" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#1e293b"
                strokeWidth="12"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#10b981"
                strokeWidth="12"
                strokeDasharray={`${(kpis.employeesCurrent / kpis.employeesNeeded) * 251.2} 251.2`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="12"
                strokeDasharray={`${(kpis.employeesNeeded - kpis.employeesCurrent) / kpis.employeesNeeded * 251.2} 251.2`}
                strokeDashoffset={`-${(kpis.employeesCurrent / kpis.employeesNeeded) * 251.2}`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
              <text
                x="50"
                y="45"
                textAnchor="middle"
                className="text-2xl font-bold fill-white"
              >
                {kpis.employeesCurrent}
              </text>
              <text
                x="50"
                y="55"
                textAnchor="middle"
                className="text-xs fill-slate-400"
              >
                / {kpis.employeesNeeded}
              </text>
            </svg>
          </div>
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-slate-400">Current: {kpis.employeesCurrent}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-slate-400">Needed: {kpis.employeesNeeded}</span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-2 text-slate-400 font-medium">Role</th>
                <th className="text-center py-3 px-2 text-slate-400 font-medium">Process</th>
                <th className="text-center py-3 px-2 text-slate-400 font-medium">Variance</th>
                <th className="text-center py-3 px-2 text-slate-400 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody>
              {teamMetrics.map((metric, i) => (
                <tr key={i} className="border-b border-slate-800 hover:bg-slate-800/30">
                  <td className="py-3 px-2 text-white">{metric.process}</td>
                  <td className="py-3 px-2 text-center text-slate-300">{metric.headcount}</td>
                  <td className="py-3 px-2 text-center">
                    {metric.compatible ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500 mx-auto" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500 mx-auto" />
                    )}
                  </td>
                  <td className="py-3 px-2 text-center">
                    {!metric.compatible ? (
                      <span className="text-orange-400 text-xs">⚠ Mismatched</span>
                    ) : (
                      <span className="text-slate-600">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-6">Key Metrics Summary</h2>

        <div className="space-y-4 mb-6">
          <div className="bg-slate-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400 text-sm">Revenue per Employee</span>
              <span className="text-white font-semibold">{formatCurrency(Math.round(kpis.rpe))}</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                style={{ width: '75%' }}
              />
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400 text-sm">Salary Budget</span>
              <div className="text-right">
                <p className="text-white font-semibold">{formatCurrency(business.salaryPlanned || 0)}</p>
                <p className="text-xs text-slate-500">Planned</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">Actual Expense</span>
              <div className="text-right">
                <p className="text-white font-semibold">{formatCurrency(business.salaryActual || 0)}</p>
                <p className={`text-xs ${variance > 0 ? 'text-red-400' : 'text-green-400'}`}>
                  {variance > 0 ? '+' : ''}{variancePercent}%
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-2 text-slate-400 font-medium">#</th>
                <th className="text-left py-3 px-2 text-slate-400 font-medium">Role</th>
                <th className="text-center py-3 px-2 text-slate-400 font-medium">Process</th>
                <th className="text-left py-3 px-2 text-slate-400 font-medium">Variance</th>
                <th className="text-center py-3 px-2 text-slate-400 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody>
              {workloadData.map((item, i) => (
                <tr key={i} className="border-b border-slate-800 hover:bg-slate-800/30">
                  <td className="py-3 px-2 text-slate-400">{i + 1}</td>
                  <td className="py-3 px-2 text-white">{item.role}</td>
                  <td className="py-3 px-2 text-center text-slate-300">{item.process}</td>
                  <td className="py-3 px-2">
                    <span className={`text-xs ${
                      item.variance.includes('✓') ? 'text-green-400' :
                      item.variance.includes('⚠') ? 'text-orange-400' :
                      'text-slate-500'
                    }`}>
                      {item.variance}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-center text-slate-600">{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
