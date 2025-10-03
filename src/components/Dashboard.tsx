import { useState } from 'react';
import { Business, KPISnapshot, TeamMember, OrgNode } from '../types';
import { BarChart3, Users, Settings, FileText, TrendingUp, TrendingDown } from 'lucide-react';
import KPICards from './KPICards';
import OrgChart from './OrgChart';
import Charts from './Charts';
import TeamTables from './TeamTables';
import ProcessPanel from './ProcessPanel';
import TeamComparison from './TeamComparison';

interface DashboardProps {
  business: Business;
  kpis: KPISnapshot;
  team: TeamMember[];
  orgChart: OrgNode;
  onEditBusiness: () => void;
}

type View = 'dashboard' | 'analytics' | 'teams' | 'reports' | 'settings';

export default function Dashboard({ business, kpis, team, orgChart, onEditBusiness }: DashboardProps) {
  const [activeView, setActiveView] = useState<View>('dashboard');

  const menuItems = [
    { id: 'dashboard' as View, icon: BarChart3, label: 'Dashboard' },
    { id: 'analytics' as View, icon: TrendingUp, label: 'Analytics' },
    { id: 'teams' as View, icon: Users, label: 'Teams' },
    { id: 'reports' as View, icon: FileText, label: 'Reports' },
    { id: 'settings' as View, icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex">
      <aside className="w-20 bg-slate-950 border-r border-slate-800 flex flex-col items-center py-6 space-y-8">
        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl">
          <BarChart3 className="w-6 h-6 text-white" />
        </div>

        <nav className="flex-1 flex flex-col items-center space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all ${
                  isActive
                    ? 'bg-blue-600/20 text-blue-400'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
                }`}
                title={item.label}
              >
                <Icon className="w-6 h-6" />
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 overflow-auto">
        <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-800 px-8 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">TEAMFLOW</h1>
            </div>
            <button
              onClick={onEditBusiness}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors text-sm border border-slate-700"
            >
              Edit Inputs
            </button>
          </div>
        </header>

        <main className="p-8">
          {activeView === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/40 backdrop-blur-sm border border-blue-700/50 rounded-xl p-6 relative overflow-hidden group hover:shadow-lg hover:shadow-blue-900/50 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-blue-300 text-sm font-medium">Monthly Turnover</span>
                      <TrendingUp className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">
                      ${(business.turnoverMonthly / 1000).toFixed(1)}k
                    </div>
                    <div className="text-xs text-blue-300/70">Revenue per month</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-900/40 to-emerald-800/40 backdrop-blur-sm border border-emerald-700/50 rounded-xl p-6 relative overflow-hidden group hover:shadow-lg hover:shadow-emerald-900/50 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-emerald-300 text-sm font-medium">Current Employees</span>
                      <Users className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">
                      {kpis.employeesCurrent}
                    </div>
                    <div className="text-xs text-emerald-300/70">Active team members</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-amber-900/40 to-amber-800/40 backdrop-blur-sm border border-amber-700/50 rounded-xl p-6 relative overflow-hidden group hover:shadow-lg hover:shadow-amber-900/50 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-amber-300 text-sm font-medium">Employees Needed</span>
                      <TrendingUp className="w-5 h-5 text-amber-400" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">
                      {kpis.employeesNeeded}
                    </div>
                    <div className="text-xs text-amber-300/70">Recommended size</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-red-900/40 to-red-800/40 backdrop-blur-sm border border-red-700/50 rounded-xl p-6 relative overflow-hidden group hover:shadow-lg hover:shadow-red-900/50 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-400/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-red-300 text-sm font-medium">Burnout Score</span>
                      <TrendingDown className={`w-5 h-5 ${kpis.burnoutScore > 70 ? 'text-red-400' : kpis.burnoutScore > 40 ? 'text-amber-400' : 'text-emerald-400'}`} />
                    </div>
                    <div className={`text-3xl font-bold mb-1 ${
                      kpis.burnoutScore > 70 ? 'text-red-400' :
                      kpis.burnoutScore > 40 ? 'text-amber-400' :
                      'text-emerald-400'
                    }`}>
                      {kpis.burnoutScore.toFixed(0)}%
                    </div>
                    <div className="text-xs text-red-300/70">
                      {kpis.burnoutScore > 70 ? 'High risk' : kpis.burnoutScore > 40 ? 'Moderate' : 'Healthy'}
                    </div>
                  </div>
                </div>
              </div>

              <TeamComparison team={team} ownerName={business.ownerName} />
            </div>
          )}

          {activeView === 'analytics' && (
            <div className="text-center py-20">
              <TrendingUp className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Analytics view coming soon</p>
            </div>
          )}

          {activeView === 'teams' && (
            <div className="text-center py-20">
              <Users className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Teams view coming soon</p>
            </div>
          )}

          {activeView === 'reports' && (
            <div className="text-center py-20">
              <FileText className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Reports view coming soon</p>
            </div>
          )}

          {activeView === 'settings' && (
            <div className="text-center py-20">
              <Settings className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Settings view coming soon</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
