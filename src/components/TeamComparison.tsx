import { TeamMember } from '../types';
import { PROCESSES } from '../utils/industryMapping';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import TeamTreeView from './TeamTreeView';

interface TeamComparisonProps {
  team: TeamMember[];
  ownerName: string;
}

export default function TeamComparison({ team, ownerName }: TeamComparisonProps) {
  const getDifferenceIcon = (difference: number) => {
    if (difference > 0) {
      return <TrendingUp className="w-4 h-4 text-red-400" />;
    } else if (difference < 0) {
      return <TrendingDown className="w-4 h-4 text-green-400" />;
    }
    return <Minus className="w-4 h-4 text-slate-400" />;
  };

  const getDifferenceColor = (difference: number) => {
    if (difference > 0) {
      return 'text-red-400 bg-red-500/10 border-red-500/50';
    } else if (difference < 0) {
      return 'text-green-400 bg-green-500/10 border-green-500/50';
    }
    return 'text-slate-400 bg-slate-500/10 border-slate-500/50';
  };

  const getDifferenceText = (difference: number) => {
    if (difference > 0) {
      return `Need to hire ${difference}`;
    } else if (difference < 0) {
      return `${Math.abs(difference)} excess`;
    }
    return 'Optimal';
  };

  const totalRecommended = team.reduce((sum, member) => sum + member.headcount, 0);
  const totalActual = team.reduce((sum, member) => sum + (member.actualCount || 0), 0);
  const totalDifference = totalActual - totalRecommended;

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Team Structure Comparison</h2>
            <p className="text-slate-400 text-sm">Compare your actual team with our recommendations</p>
          </div>
          <div className="flex gap-2 text-xs">
            <div className="flex items-center gap-1 bg-green-900/20 border border-green-700/50 px-2 py-1 rounded">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-green-300">CCP</span>
            </div>
            <div className="flex items-center gap-1 bg-yellow-900/20 border border-yellow-700/50 px-2 py-1 rounded">
              <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
              <span className="text-yellow-300">NCCP</span>
            </div>
            <div className="flex items-center gap-1 bg-blue-900/20 border border-blue-700/50 px-2 py-1 rounded">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <span className="text-blue-300">SP</span>
            </div>
            <div className="flex items-center gap-1 bg-purple-900/20 border border-purple-700/50 px-2 py-1 rounded">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <span className="text-purple-300">UP</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-6">
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-slate-400 text-sm mb-2">Recommended Team</div>
              <div className="text-4xl font-bold text-blue-400">{totalRecommended}</div>
              <div className="text-xs text-slate-500 mt-1">Optimal size</div>
            </div>
            <div className="text-center border-l border-r border-slate-700">
              <div className="text-slate-400 text-sm mb-2">Your Current Team</div>
              <div className="text-4xl font-bold text-white">{totalActual}</div>
              <div className="text-xs text-slate-500 mt-1">Actual employees</div>
            </div>
            <div className="text-center">
              <div className="text-slate-400 text-sm mb-2">Gap Analysis</div>
              <div className={`text-4xl font-bold ${
                totalDifference > 0 ? 'text-red-400' :
                totalDifference < 0 ? 'text-green-400' :
                'text-slate-400'
              }`}>
                {totalDifference > 0 ? '+' : ''}{totalDifference}
              </div>
              <div className={`text-xs mt-1 font-medium ${
                totalDifference > 0 ? 'text-red-400' :
                totalDifference < 0 ? 'text-green-400' :
                'text-slate-500'
              }`}>
                {totalDifference > 0 ? 'Understaffed' :
                 totalDifference < 0 ? 'Overstaffed' :
                 'Perfect match'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TeamTreeView
          team={team}
          ownerName={ownerName}
          title="Recommended Structure"
          type="recommended"
        />
        <TeamTreeView
          team={team}
          ownerName={ownerName}
          title="Your Current Structure"
          type="actual"
        />
      </div>

      <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">Department-wise Analysis & Suggested Order</h3>
        <p className="text-sm text-slate-400 mb-6">Departments are organized by priority: CCP (Core Critical) should be established first, followed by NCCP, SP, and UP.</p>
        <div className="space-y-3">
          {team
            .sort((a, b) => {
              const processA = PROCESSES[a.processKey];
              const processB = PROCESSES[b.processKey];
              const typeOrder = { 'CCP': 1, 'NCCP': 2, 'SP': 3, 'UP': 4 };
              return (typeOrder[processA?.type as keyof typeof typeOrder] || 5) - (typeOrder[processB?.type as keyof typeof typeOrder] || 5);
            })
            .map((member, index) => {
              const process = PROCESSES[member.processKey];
              const recommended = member.headcount;
              const actual = member.actualCount || 0;
              const difference = actual - recommended;

              const getPositionLabel = (processType?: string) => {
                switch (processType) {
                  case 'CCP':
                    return { text: 'Establish First', color: 'bg-green-900/30 text-green-400 border-green-700/50' };
                  case 'NCCP':
                    return { text: 'Establish Second', color: 'bg-yellow-900/30 text-yellow-400 border-yellow-700/50' };
                  case 'SP':
                    return { text: 'Establish Third', color: 'bg-blue-900/30 text-blue-400 border-blue-700/50' };
                  case 'UP':
                    return { text: 'Establish Last', color: 'bg-purple-900/30 text-purple-400 border-purple-700/50' };
                  default:
                    return { text: 'Optional', color: 'bg-slate-700/30 text-slate-400 border-slate-600/50' };
                }
              };

              const positionInfo = getPositionLabel(process?.type);

              return (
                <div
                  key={member.id}
                  className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 transition-all hover:bg-slate-800/70"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-slate-700 rounded-full text-slate-300 font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{process?.label || member.processKey}</h4>
                        <p className="text-xs text-slate-400">{process?.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${positionInfo.color}`}>
                        {positionInfo.text}
                      </div>
                      {getDifferenceIcon(difference)}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-blue-900/20 border border-blue-700/50 rounded-lg p-3">
                      <div className="text-xs text-blue-300 mb-1">Recommended</div>
                      <div className="text-2xl font-bold text-blue-400">{recommended}</div>
                    </div>
                    <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-1">Your Team</div>
                      <div className="text-2xl font-bold text-white">{actual}</div>
                    </div>
                    <div className={`border rounded-lg p-3 flex flex-col justify-center ${getDifferenceColor(difference)}`}>
                      <div className="text-xs mb-1">Action</div>
                      <div className="text-sm font-semibold">{getDifferenceText(difference)}</div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
