import { Business, KPISnapshot } from '../types';

interface ChartsProps {
  business: Business;
  kpis: KPISnapshot;
}

export default function Charts({ business, kpis }: ChartsProps) {
  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(0)}L`;
    return `${(value / 1000).toFixed(0)}K`;
  };

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const revenueData = months.map(() => kpis.turnover * (0.85 + Math.random() * 0.3));
  const profitData = revenueData.map(rev => rev - kpis.salaryActual);

  const maxRevenue = Math.max(...revenueData);
  const minProfit = Math.min(...profitData, 0);

  const salaryData = months.map(() => ({
    turnover: kpis.turnover * (0.85 + Math.random() * 0.3),
    planned: kpis.salaryPlanned,
    actual: kpis.salaryActual,
  }));

  const maxSalaryValue = Math.max(...salaryData.map(d => Math.max(d.turnover, d.planned, d.actual)));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">Revenue vs. Profit (Monthly)</h2>
          <div className="flex gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-slate-400">Turnover: {formatCurrency(kpis.turnover)}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-slate-400">Profit: {formatCurrency(Math.max(0, kpis.profit))}</span>
            </div>
          </div>
        </div>

        <div className="h-64 relative">
          <svg className="w-full h-full">
            <defs>
              <linearGradient id="revenueGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>

            <polyline
              fill="url(#revenueGradient)"
              stroke="#10b981"
              strokeWidth="2"
              points={revenueData.map((val, i) => {
                const x = (i / (months.length - 1)) * 100;
                const y = 100 - ((val - minProfit) / (maxRevenue - minProfit)) * 80;
                return `${x}%,${y}%`;
              }).join(' ')}
            />

            <polyline
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="4 4"
              points={profitData.map((val, i) => {
                const x = (i / (months.length - 1)) * 100;
                const y = 100 - ((val - minProfit) / (maxRevenue - minProfit)) * 80;
                return `${x}%,${y}%`;
              }).join(' ')}
            />

            {months.map((month, i) => (
              <text
                key={month}
                x={`${(i / (months.length - 1)) * 100}%`}
                y="95%"
                textAnchor="middle"
                className="text-xs fill-slate-400"
              >
                {month}
              </text>
            ))}
          </svg>
        </div>
      </div>

      <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">Revenue vs. Salary (Monthly)</h2>
          <div className="flex gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-slate-400">Turnover</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-slate-400">Planned: {formatCurrency(kpis.salaryPlanned)}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span className="text-slate-400">Actual: {formatCurrency(kpis.salaryActual)}</span>
            </div>
          </div>
        </div>

        <div className="h-64 relative flex items-end gap-2">
          {salaryData.map((data, i) => (
            <div key={i} className="flex-1 flex flex-col justify-end gap-1 h-full">
              <div className="flex gap-1 items-end flex-1">
                <div
                  className="flex-1 bg-blue-500 rounded-t"
                  style={{ height: `${(data.turnover / maxSalaryValue) * 100}%` }}
                  title={`Turnover: ${formatCurrency(data.turnover)}`}
                />
                <div
                  className="flex-1 bg-green-500 rounded-t"
                  style={{ height: `${(data.planned / maxSalaryValue) * 100}%` }}
                  title={`Planned: ${formatCurrency(data.planned)}`}
                />
                <div
                  className="flex-1 bg-orange-500 rounded-t"
                  style={{ height: `${(data.actual / maxSalaryValue) * 100}%` }}
                  title={`Actual: ${formatCurrency(data.actual)}`}
                />
              </div>
              <span className="text-xs text-slate-400 text-center">{months[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
