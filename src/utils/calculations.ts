import { Stage, ProcessKey, KPISnapshot, TeamMember, ProcessInfo, OrgNode } from '../types';
import { PROCESSES } from './industryMapping';

export function calculateStage(turnoverMonthly: number): Stage {
  if (turnoverMonthly >= 10000000) return 4;
  if (turnoverMonthly >= 1000000) return 3;
  if (turnoverMonthly >= 100000) return 2;
  return 1;
}

export function getRecommendedTeamByProcess(
  selectedProcesses: ProcessKey[],
  stage: Stage
): Record<ProcessKey, number> {
  const recommendations: Record<string, number> = {};

  selectedProcesses.forEach(processKey => {
    if (stage === 1) {
      recommendations[processKey] = 1;
    } else if (stage === 2) {
      recommendations[processKey] = 3;
    } else if (stage === 3) {
      recommendations[processKey] = 5;
    } else if (stage === 4) {
      recommendations[processKey] = 10;
    }
  });

  return recommendations as Record<ProcessKey, number>;
}

export function calculateTeamStructure(
  selectedProcesses: ProcessKey[],
  stage: Stage,
  actualEmployeeCounts?: Record<ProcessKey, number>
): TeamMember[] {
  const recommended = getRecommendedTeamByProcess(selectedProcesses, stage);

  if (actualEmployeeCounts) {
    const team: TeamMember[] = [];
    selectedProcesses.forEach((processKey) => {
      const actualCount = actualEmployeeCounts[processKey] || 0;
      const recommendedCount = recommended[processKey] || 0;

      team.push({
        id: `${processKey}-actual`,
        processKey: processKey,
        role: PROCESSES[processKey].label,
        headcount: recommendedCount,
        actualCount: actualCount,
        reportsTo: 'owner',
        compatible: true,
      });
    });
    return team;
  }

  const team: TeamMember[] = [];
  let idCounter = 0;

  const ccps = selectedProcesses.filter(p => PROCESSES[p].isCritical);
  const nccps = selectedProcesses.filter(p => !PROCESSES[p].isCritical);
  const rccp = ccps.find(p => PROCESSES[p].isRCCP);
  const occps = ccps.filter(p => PROCESSES[p].isOCCP);

  if (stage === 1) {
    ccps.forEach(process => {
      team.push({
        id: `${process}-member-${idCounter++}`,
        processKey: process,
        role: 'Team Member',
        headcount: 1,
        reportsTo: 'manager',
        compatible: true,
      });
    });

    team.push({
      id: 'manager',
      processKey: rccp || ccps[0],
      role: 'Manager',
      headcount: 1,
      reportsTo: 'owner',
      compatible: checkCompatibility('Manager', rccp || ccps[0]),
    });
  } else if (stage === 2) {
    ccps.forEach(process => {
      team.push({
        id: `${process}-tl-${idCounter}`,
        processKey: process,
        role: 'Team Leader',
        headcount: 1,
        reportsTo: PROCESSES[process].isOCCP ? 'ops-in-charge' : 'manager',
        compatible: true,
      });
      team.push({
        id: `${process}-members-${idCounter++}`,
        processKey: process,
        role: 'Team Member',
        headcount: 2,
        reportsTo: `${process}-tl-${idCounter - 1}`,
        compatible: true,
      });
    });

    if (occps.length > 0) {
      team.push({
        id: 'ops-in-charge',
        processKey: occps[0],
        role: 'Operations In-Charge',
        headcount: 1,
        reportsTo: 'manager',
        compatible: checkCompatibility('Operations In-Charge', occps[0]),
      });
    }

    team.push({
      id: 'manager',
      processKey: rccp || ccps[0],
      role: 'Manager',
      headcount: 1,
      reportsTo: 'owner',
      compatible: checkCompatibility('Manager', rccp || ccps[0]),
    });

    nccps.forEach(process => {
      team.push({
        id: `${process}-member-${idCounter++}`,
        processKey: process,
        role: 'Team Member',
        headcount: 1,
        reportsTo: 'owner',
        compatible: true,
      });
    });
  } else if (stage === 3) {
    ccps.forEach(process => {
      team.push({
        id: `${process}-tl-${idCounter}`,
        processKey: process,
        role: 'Team Leader',
        headcount: 1,
        reportsTo: PROCESSES[process].isOCCP ? 'ops-in-charge' : 'manager',
        compatible: true,
      });
      team.push({
        id: `${process}-members-${idCounter++}`,
        processKey: process,
        role: 'Team Member',
        headcount: 4,
        reportsTo: `${process}-tl-${idCounter - 1}`,
        compatible: true,
      });
    });

    if (occps.length > 0) {
      team.push({
        id: 'ops-in-charge',
        processKey: occps[0],
        role: 'Operations In-Charge',
        headcount: 1,
        reportsTo: 'manager',
        compatible: checkCompatibility('Operations In-Charge', occps[0]),
      });
    }

    team.push({
      id: 'manager',
      processKey: rccp || ccps[0],
      role: 'Manager',
      headcount: 1,
      reportsTo: 'owner',
      compatible: checkCompatibility('Manager', rccp || ccps[0]),
    });

    nccps.forEach(process => {
      team.push({
        id: `${process}-tl-${idCounter}`,
        processKey: process,
        role: 'Team Leader',
        headcount: 1,
        reportsTo: 'owner',
        compatible: true,
      });
      team.push({
        id: `${process}-members-${idCounter++}`,
        processKey: process,
        role: 'Team Member',
        headcount: 2,
        reportsTo: `${process}-tl-${idCounter - 1}`,
        compatible: true,
      });
    });

    const totalEmployees = team.reduce((sum, member) => sum + member.headcount, 0);
    if (totalEmployees > 25) {
      team.push({
        id: 'hr-tdp',
        processKey: 'operations',
        role: 'TDP (HR)',
        headcount: 1,
        reportsTo: 'owner',
        compatible: true,
      });
    }
  } else if (stage === 4) {
    ccps.forEach(process => {
      for (let pod = 1; pod <= 2; pod++) {
        team.push({
          id: `${process}-tl-pod${pod}-${idCounter}`,
          processKey: process,
          role: 'Team Leader',
          headcount: 1,
          reportsTo: PROCESSES[process].isOCCP ? 'ops-in-charge' : 'manager',
          compatible: true,
        });
        team.push({
          id: `${process}-members-pod${pod}-${idCounter++}`,
          processKey: process,
          role: 'Team Member',
          headcount: 4,
          reportsTo: `${process}-tl-pod${pod}-${idCounter - 1}`,
          compatible: true,
        });
      }
    });

    if (occps.length > 0) {
      team.push({
        id: 'ops-in-charge',
        processKey: occps[0],
        role: 'Operations In-Charge',
        headcount: 1,
        reportsTo: 'manager',
        compatible: checkCompatibility('Operations In-Charge', occps[0]),
      });
    }

    team.push({
      id: 'manager',
      processKey: rccp || ccps[0],
      role: 'Manager',
      headcount: 1,
      reportsTo: 'owner',
      compatible: checkCompatibility('Manager', rccp || ccps[0]),
    });

    nccps.forEach(process => {
      team.push({
        id: `${process}-tl-${idCounter}`,
        processKey: process,
        role: 'Team Leader',
        headcount: 1,
        reportsTo: 'owner',
        compatible: true,
      });
      team.push({
        id: `${process}-members-${idCounter++}`,
        processKey: process,
        role: 'Team Member',
        headcount: 4,
        reportsTo: `${process}-tl-${idCounter - 1}`,
        compatible: true,
      });
    });

    const totalEmployees = team.reduce((sum, member) => sum + member.headcount, 0);
    if (totalEmployees > 25) {
      team.push({
        id: 'hr-tdp',
        processKey: 'operations',
        role: 'TDP (HR)',
        headcount: 1,
        reportsTo: 'owner',
        compatible: true,
      });
    }
  }

  return team;
}

export function checkCompatibility(role: string, processKey: ProcessKey): boolean {
  const compatibilityRules: Record<string, { compatible: ProcessKey[]; incompatible: ProcessKey[] }> = {
    'Manager': {
      compatible: ['sales', 'operations'],
      incompatible: ['purchase'],
    },
    'Operations In-Charge': {
      compatible: ['operations', 'delivery'],
      incompatible: ['sales'],
    },
    'Sales In-Charge': {
      compatible: ['sales'],
      incompatible: ['operations', 'manufacturing'],
    },
    'Operations TL': {
      compatible: ['operations', 'manufacturing'],
      incompatible: ['sales'],
    },
  };

  const rules = compatibilityRules[role];
  if (!rules) return true;

  if (rules.incompatible.includes(processKey)) return false;
  if (rules.compatible.length > 0 && !rules.compatible.includes(processKey)) return false;

  return true;
}

export function calculateKPIs(
  turnoverMonthly: number,
  employeesCurrent: number,
  salaryPlanned: number = 0,
  salaryActual: number = 0,
  team: TeamMember[]
): KPISnapshot {
  const stage = calculateStage(turnoverMonthly);

  const employeesNeeded = team.reduce((sum, member) => sum + member.headcount, 0);
  const employeesActual = team.reduce((sum, member) => sum + (member.actualCount || 0), 0);

  const actualEmployees = employeesActual > 0 ? employeesActual : employeesCurrent;

  const rpe = actualEmployees > 0 ? turnoverMonthly / actualEmployees : 0;

  const loadRatio = employeesNeeded > 0 ? actualEmployees / employeesNeeded : 1;
  let burnoutScore = 50;

  if (loadRatio < 0.5) {
    burnoutScore = 100;
  } else if (loadRatio < 0.6) {
    burnoutScore = 95;
  } else if (loadRatio < 0.7) {
    burnoutScore = 85;
  } else if (loadRatio < 0.8) {
    burnoutScore = 70;
  } else if (loadRatio < 0.9) {
    burnoutScore = 50;
  } else if (loadRatio < 1.0) {
    burnoutScore = 30;
  } else if (loadRatio >= 1.0 && loadRatio < 1.1) {
    burnoutScore = 20;
  } else if (loadRatio >= 1.1 && loadRatio < 1.2) {
    burnoutScore = 10;
  } else {
    burnoutScore = 5;
  }

  const nonCompatibilityCount = team.filter(member => !member.compatible).length;

  const profit = turnoverMonthly - salaryActual;

  return {
    turnover: turnoverMonthly,
    profit,
    salaryPlanned,
    salaryActual,
    employeesCurrent: actualEmployees,
    employeesNeeded,
    rpe,
    burnoutScore,
    nonCompatibilityCount,
    stage,
  };
}

export function buildOrgChart(team: TeamMember[], ownerName: string): OrgNode {
  const owner: OrgNode = {
    id: 'owner',
    name: ownerName,
    role: 'Owner',
    children: [],
  };

  const nodeMap = new Map<string, OrgNode>();
  nodeMap.set('owner', owner);

  team.forEach(member => {
    const processLabel = PROCESSES[member.processKey]?.label || member.processKey;
    const node: OrgNode = {
      id: member.id,
      name: `${processLabel}`,
      role: member.role,
      processKey: member.processKey,
      processType: PROCESSES[member.processKey]?.type,
      children: [],
    };
    nodeMap.set(member.id, node);
  });

  team.forEach(member => {
    const node = nodeMap.get(member.id);
    const parent = nodeMap.get(member.reportsTo || 'owner');

    if (node && parent) {
      parent.children.push(node);
    }
  });

  return owner;
}
