import { useState } from 'react';
import { Business, Industry, ProcessKey } from './types';
import { calculateStage, calculateTeamStructure, calculateKPIs, buildOrgChart } from './utils/calculations';
import OnboardingForm from './components/OnboardingForm';
import ProcessSelection from './components/ProcessSelection';
import EmployeeInput from './components/EmployeeInput';
import Dashboard from './components/Dashboard';

type AppState = 'onboarding' | 'process-selection' | 'employee-input' | 'dashboard';

function App() {
  const [appState, setAppState] = useState<AppState>('onboarding');
  const [business, setBusiness] = useState<Business | null>(null);

  const handleOnboardingSubmit = (data: {
    ownerName: string;
    businessName: string;
    industry: Industry;
    turnoverMonthly: number;
  }) => {
    setBusiness({
      id: crypto.randomUUID(),
      ownerName: data.ownerName,
      businessName: data.businessName,
      industry: data.industry,
      turnoverMonthly: data.turnoverMonthly,
      employeesCurrent: 0,
      salaryPlanned: 0,
      salaryActual: 0,
      selectedProcesses: [],
    });
    setAppState('process-selection');
  };

  const handleProcessSelectionSubmit = (selectedProcesses: ProcessKey[]) => {
    if (business) {
      setBusiness({
        ...business,
        selectedProcesses,
      });
      setAppState('employee-input');
    }
  };

  const handleEmployeeInputSubmit = (employeeCounts: Record<ProcessKey, number>) => {
    if (business) {
      const totalEmployees = Object.values(employeeCounts).reduce((sum, count) => sum + count, 0);
      setBusiness({
        ...business,
        actualEmployeeCounts: employeeCounts,
        employeesCurrent: totalEmployees,
      });
      setAppState('dashboard');
    }
  };

  const handleBackToOnboarding = () => {
    setAppState('onboarding');
  };

  const handleBackToProcessSelection = () => {
    setAppState('process-selection');
  };

  const handleEditBusiness = () => {
    setAppState('onboarding');
  };

  if (appState === 'onboarding') {
    return <OnboardingForm onSubmit={handleOnboardingSubmit} />;
  }

  if (appState === 'process-selection' && business) {
    return (
      <ProcessSelection
        industry={business.industry}
        onSubmit={handleProcessSelectionSubmit}
        onBack={handleBackToOnboarding}
      />
    );
  }

  if (appState === 'employee-input' && business) {
    return (
      <EmployeeInput
        selectedProcesses={business.selectedProcesses}
        onSubmit={handleEmployeeInputSubmit}
        onBack={handleBackToProcessSelection}
      />
    );
  }

  if (appState === 'dashboard' && business) {
    const stage = calculateStage(business.turnoverMonthly);
    const team = calculateTeamStructure(business.selectedProcesses, stage, business.actualEmployeeCounts);
    const kpis = calculateKPIs(
      business.turnoverMonthly,
      business.employeesCurrent,
      business.salaryPlanned,
      business.salaryActual,
      team
    );
    const orgChart = buildOrgChart(team, business.ownerName);

    return (
      <Dashboard
        business={business}
        kpis={kpis}
        team={team}
        orgChart={orgChart}
        onEditBusiness={handleEditBusiness}
      />
    );
  }

  return null;
}

export default App;
