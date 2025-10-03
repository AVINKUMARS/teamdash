import { Industry, ProcessKey, ProcessInfo } from '../types';

export const PROCESSES: Record<ProcessKey, ProcessInfo> = {
  sales: { key: 'sales', label: 'Sales', type: 'CCP', isCritical: true, isRCCP: true },
  purchase: { key: 'purchase', label: 'Purchase', type: 'NCCP', isCritical: false },
  delivery: { key: 'delivery', label: 'Delivery/Logistics', type: 'CCP', isCritical: true, isOCCP: true },
  operations: { key: 'operations', label: 'Operations/Support', type: 'CCP', isCritical: true, isOCCP: true },
  manufacturing: { key: 'manufacturing', label: 'Manufacturing/Production', type: 'CCP', isCritical: true },
  inventory: { key: 'inventory', label: 'Inventory/Stock', type: 'NCCP', isCritical: false },
};

export const INDUSTRY_PROCESS_MAP: Record<Industry, { mandatory: ProcessKey[]; optional: ProcessKey[] }> = {
  'Manufacturing': {
    mandatory: ['sales', 'purchase', 'inventory', 'manufacturing', 'delivery'],
    optional: [],
  },
  'Retail/E-commerce': {
    mandatory: ['sales', 'purchase', 'inventory'],
    optional: ['delivery'],
  },
  'Restaurant/Food': {
    mandatory: ['sales', 'purchase', 'inventory', 'operations'],
    optional: ['delivery'],
  },
  'Construction/Real Estate': {
    mandatory: ['sales', 'purchase', 'operations', 'delivery'],
    optional: [],
  },
  'SaaS/Software': {
    mandatory: ['sales', 'operations'],
    optional: ['delivery'],
  },
  'Consulting/Coaching Services': {
    mandatory: ['sales', 'operations'],
    optional: ['delivery'],
  },
  'Logistics/Distribution': {
    mandatory: ['sales', 'purchase', 'inventory', 'delivery'],
    optional: ['operations'],
  },
  'Financial Services': {
    mandatory: ['sales', 'operations'],
    optional: [],
  },
  'Non-profit/NGO': {
    mandatory: ['operations'],
    optional: ['sales', 'delivery'],
  },
  'Creative (Art/Music/Media)': {
    mandatory: ['sales', 'operations'],
    optional: ['delivery'],
  },
};

export function getMandatoryProcesses(industry: Industry): ProcessKey[] {
  return INDUSTRY_PROCESS_MAP[industry].mandatory;
}

export function getOptionalProcesses(industry: Industry): ProcessKey[] {
  return INDUSTRY_PROCESS_MAP[industry].optional;
}

export function getAllProcessesForIndustry(industry: Industry): ProcessKey[] {
  const { mandatory, optional } = INDUSTRY_PROCESS_MAP[industry];
  return [...mandatory, ...optional];
}
