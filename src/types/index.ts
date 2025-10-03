export type Industry =
  | 'Manufacturing'
  | 'Retail/E-commerce'
  | 'Restaurant/Food'
  | 'Construction/Real Estate'
  | 'SaaS/Software'
  | 'Consulting/Coaching Services'
  | 'Logistics/Distribution'
  | 'Financial Services'
  | 'Non-profit/NGO'
  | 'Creative (Art/Music/Media)';

export type ProcessKey =
  | 'sales'
  | 'purchase'
  | 'delivery'
  | 'operations'
  | 'manufacturing'
  | 'inventory';

export type ProcessType = 'CCP' | 'NCCP' | 'SP' | 'UP';

export type Stage = 1 | 2 | 3 | 4;

export interface ProcessInfo {
  key: ProcessKey;
  label: string;
  type: ProcessType;
  isCritical: boolean;
  isRCCP?: boolean;
  isOCCP?: boolean;
}

export interface Business {
  id: string;
  ownerName: string;
  businessName: string;
  industry: Industry;
  turnoverMonthly: number;
  employeesCurrent: number;
  salaryPlanned?: number;
  salaryActual?: number;
  selectedProcesses: ProcessKey[];
  actualEmployeeCounts?: Record<ProcessKey, number>;
}

export interface ProcessSelection {
  processKey: ProcessKey;
  selected: boolean;
  isMandatory: boolean;
  processType: ProcessType;
}

export interface TeamMember {
  id: string;
  processKey: ProcessKey;
  role: string;
  headcount: number;
  actualCount?: number;
  reportsTo?: string;
  compatible: boolean;
}

export interface KPISnapshot {
  turnover: number;
  profit: number;
  salaryPlanned: number;
  salaryActual: number;
  employeesCurrent: number;
  employeesNeeded: number;
  rpe: number;
  burnoutScore: number;
  nonCompatibilityCount: number;
  stage: Stage;
}

export interface OrgNode {
  id: string;
  name: string;
  role: string;
  processKey?: ProcessKey;
  processType?: ProcessType;
  children: OrgNode[];
}
