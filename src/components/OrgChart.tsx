import { useState } from 'react';
import { OrgNode } from '../types';
import { ChevronDown, ChevronRight, User, Users } from 'lucide-react';

interface OrgChartProps {
  orgChart: OrgNode;
}

function OrgNodeComponent({ node, level = 0, index = 0 }: { node: OrgNode; level?: number; index?: number }) {
  const [isExpanded, setIsExpanded] = useState(level < 2);

  const hasChildren = node.children.length > 0;

  const getProcessTypeColor = (type?: string) => {
    switch (type) {
      case 'CCP':
        return 'bg-green-500';
      case 'NCCP':
        return 'bg-yellow-500';
      case 'SP':
        return 'bg-blue-500';
      case 'UP':
        return 'bg-purple-500';
      default:
        return 'bg-slate-500';
    }
  };

  const animationDelay = level * 100 + index * 50;

  return (
    <div
      className="relative"
      style={{
        animation: 'slideIn 0.5s ease-out forwards',
        animationDelay: `${animationDelay}ms`,
        opacity: 0,
      }}
    >
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes drawLine {
          from {
            stroke-dashoffset: 100;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>

      <div className="flex items-start gap-2 mb-3">
        {hasChildren && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-3 flex-shrink-0 w-6 h-6 flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-700 rounded transition-all"
          >
            <div
              className="transition-transform duration-300"
              style={{ transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)' }}
            >
              <ChevronDown className="w-4 h-4" />
            </div>
          </button>
        )}
        {!hasChildren && <div className="w-6 flex-shrink-0" />}

        <div className="flex-1">
          <div className="flex items-center gap-3 group">
            <div className="relative">
              {level > 0 && (
                <svg className="absolute -left-8 top-1/2 w-8 h-0.5" style={{ marginTop: '-1px' }}>
                  <line
                    x1="0"
                    y1="0"
                    x2="32"
                    y2="0"
                    stroke="#475569"
                    strokeWidth="2"
                    strokeDasharray="100"
                    style={{
                      animation: 'drawLine 0.5s ease-out forwards',
                      animationDelay: `${animationDelay}ms`,
                    }}
                  />
                </svg>
              )}

              <div className={`relative flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all group-hover:scale-110 ${
                node.role === 'Owner'
                  ? 'bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg shadow-blue-500/50'
                  : 'bg-slate-700 group-hover:bg-slate-600'
              }`}>
                {node.role === 'Owner' ? (
                  <User className="w-6 h-6 text-white" />
                ) : (
                  <Users className="w-5 h-5 text-slate-300" />
                )}

                {hasChildren && isExpanded && (
                  <div className="absolute -bottom-3 left-1/2 w-0.5 h-3 bg-slate-600"
                    style={{
                      animation: 'drawLine 0.3s ease-out forwards',
                      animationDelay: `${animationDelay + 200}ms`,
                    }}
                  />
                )}
              </div>
            </div>

            <div className="flex-1 bg-slate-800/50 border border-slate-700 rounded-lg p-3 hover:border-slate-600 hover:bg-slate-800/70 transition-all group-hover:shadow-lg group-hover:shadow-slate-900/50 transform group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium text-sm">{node.name}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{node.role}</p>
                </div>
                {node.processType && (
                  <span className={`px-2 py-1 rounded text-xs font-medium text-white ${getProcessTypeColor(node.processType)} shadow-sm`}>
                    {node.processType}
                  </span>
                )}
              </div>
            </div>
          </div>

          {hasChildren && isExpanded && (
            <div className="ml-6 mt-3 border-l-2 border-slate-700 pl-4 space-y-2">
              {node.children.map((child, idx) => (
                <OrgNodeComponent key={child.id} node={child} level={level + 1} index={idx} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function OrgChart({ orgChart }: OrgChartProps) {
  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-2">Organizational Structure</h2>
        <p className="text-slate-400 text-sm mb-4">Your team hierarchy across all departments</p>
        <div className="flex gap-3 text-xs flex-wrap">
          <div className="flex items-center gap-1 bg-green-900/20 border border-green-700/50 px-2 py-1 rounded">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-green-300">CCP - Critical Customer Process</span>
          </div>
          <div className="flex items-center gap-1 bg-yellow-900/20 border border-yellow-700/50 px-2 py-1 rounded">
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <span className="text-yellow-300">NCCP - Non-Critical Customer</span>
          </div>
          <div className="flex items-center gap-1 bg-blue-900/20 border border-blue-700/50 px-2 py-1 rounded">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-blue-300">SP - Support Process</span>
          </div>
          <div className="flex items-center gap-1 bg-purple-900/20 border border-purple-700/50 px-2 py-1 rounded">
            <div className="w-2 h-2 rounded-full bg-purple-500"></div>
            <span className="text-purple-300">UP - Utility Process</span>
          </div>
        </div>
      </div>

      <div className="overflow-auto max-h-[600px] pr-2">
        <OrgNodeComponent node={orgChart} />
      </div>
    </div>
  );
}
