import { TeamMember } from '../types';
import { PROCESSES } from '../utils/industryMapping';
import { User } from 'lucide-react';

interface TeamTreeViewProps {
  team: TeamMember[];
  ownerName: string;
  title: string;
  type: 'recommended' | 'actual';
}

export default function TeamTreeView({ team, ownerName, title, type }: TeamTreeViewProps) {
  const getProcessTypeColor = (processType?: string) => {
    switch (processType) {
      case 'CCP':
        return 'border-green-500 bg-green-500';
      case 'NCCP':
        return 'border-yellow-500 bg-yellow-500';
      case 'SP':
        return 'border-blue-500 bg-blue-500';
      case 'UP':
        return 'border-purple-500 bg-purple-500';
      default:
        return 'border-slate-500 bg-slate-500';
    }
  };

  const totalEmployees = type === 'recommended'
    ? team.reduce((sum, member) => sum + member.headcount, 0)
    : team.reduce((sum, member) => sum + (member.actualCount || 0), 0);

  const filteredTeam = team.filter(member => {
    const employeeCount = type === 'recommended' ? member.headcount : (member.actualCount || 0);
    return type === 'recommended' || employeeCount > 0;
  });

  const departmentCount = filteredTeam.length;

  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm border-2 rounded-xl p-8 h-full ${
      type === 'recommended' ? 'border-blue-600/50' : 'border-green-600/50'
    }`}>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h3 className={`text-lg font-bold ${
            type === 'recommended' ? 'text-blue-400' : 'text-green-400'
          }`}>
            {title}
          </h3>
          <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
            type === 'recommended'
              ? 'bg-blue-900/30 border border-blue-600/50 text-blue-300'
              : 'bg-green-900/30 border border-green-600/50 text-green-300'
          }`}>
            {totalEmployees} {totalEmployees === 1 ? 'Employee' : 'Employees'}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center overflow-x-auto pb-4">
        <div className="relative inline-flex flex-col items-center min-w-max">
          <div className="flex flex-col items-center">
            <div className="bg-white rounded-full p-1 shadow-lg ring-4 ring-green-500">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
            </div>
            <div className="mt-2 text-center">
              <div className="text-sm font-bold text-green-400 uppercase">Owner/Manager</div>
              <div className="text-xs text-white font-semibold">{ownerName}</div>
            </div>
          </div>

          <div className="w-0.5 h-12 bg-slate-600 my-4"></div>

          {departmentCount > 1 && (
            <div className="absolute" style={{
              top: '140px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: `${(departmentCount - 1) * 200}px`
            }}>
              <div className="h-0.5 bg-slate-600 w-full"></div>
            </div>
          )}

          <div className="flex justify-center gap-16" style={{ marginTop: departmentCount > 1 ? '20px' : '0' }}>
            {filteredTeam.map((member) => {
              const process = PROCESSES[member.processKey];
              const employeeCount = type === 'recommended' ? member.headcount : (member.actualCount || 0);
              const colorClasses = getProcessTypeColor(process?.type);

              return (
                <div key={member.id} className="flex flex-col items-center relative" style={{ minWidth: '160px' }}>
                  {departmentCount > 1 && (
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-5 bg-slate-600" style={{ top: '-25px' }}></div>
                  )}

                  <div className={`bg-white rounded-full p-1 shadow-lg ring-4 ${colorClasses.replace('bg-', 'ring-')}`}>
                    <div className={`w-16 h-16 ${colorClasses} rounded-full flex items-center justify-center`}>
                      <User className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  <div className="mt-2 text-center" style={{ minHeight: '40px' }}>
                    <div className="text-xs font-bold text-slate-300 uppercase">{process?.label}</div>
                    <div className="text-xs text-slate-400">{process?.type}</div>
                  </div>

                  <div className="w-0.5 h-8 bg-slate-600 my-2"></div>

                  <div className="flex flex-col gap-2 items-center">
                    {Array.from({ length: Math.min(employeeCount, 4) }).map((_, i) => (
                      <div key={i} className="flex justify-center">
                        <div className="flex gap-2">
                          {i === 0 && employeeCount === 1 && (
                            <div className={`bg-white rounded-full p-0.5 shadow ring-2 ${colorClasses.replace('bg-', 'ring-')}`}>
                              <div className={`w-10 h-10 ${colorClasses} rounded-full flex items-center justify-center`}>
                                <User className="w-5 h-5 text-white" />
                              </div>
                            </div>
                          )}
                          {i === 0 && employeeCount >= 2 && (
                            <>
                              <div className={`bg-white rounded-full p-0.5 shadow ring-2 ${colorClasses.replace('bg-', 'ring-')}`}>
                                <div className={`w-10 h-10 ${colorClasses} rounded-full flex items-center justify-center`}>
                                  <User className="w-5 h-5 text-white" />
                                </div>
                              </div>
                              <div className={`bg-white rounded-full p-0.5 shadow ring-2 ${colorClasses.replace('bg-', 'ring-')}`}>
                                <div className={`w-10 h-10 ${colorClasses} rounded-full flex items-center justify-center`}>
                                  <User className="w-5 h-5 text-white" />
                                </div>
                              </div>
                            </>
                          )}
                          {i === 1 && employeeCount >= 3 && (
                            <div className={`bg-white rounded-full p-0.5 shadow ring-2 ${colorClasses.replace('bg-', 'ring-')}`}>
                              <div className={`w-10 h-10 ${colorClasses} rounded-full flex items-center justify-center`}>
                                <User className="w-5 h-5 text-white" />
                              </div>
                            </div>
                          )}
                          {i === 2 && employeeCount >= 4 && (
                            <div className={`bg-white rounded-full p-0.5 shadow ring-2 ${colorClasses.replace('bg-', 'ring-')}`}>
                              <div className={`w-10 h-10 ${colorClasses} rounded-full flex items-center justify-center`}>
                                <User className="w-5 h-5 text-white" />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {employeeCount > 4 && (
                      <div className="text-center">
                        <div className="text-xs text-slate-400 font-semibold bg-slate-700/50 px-3 py-1 rounded-full">
                          +{employeeCount - 4} more
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-2 text-center">
                    <div className={`text-sm font-bold ${
                      type === 'recommended' ? 'text-blue-400' : 'text-green-400'
                    }`}>
                      {employeeCount} {employeeCount === 1 ? 'Position' : 'Positions'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
