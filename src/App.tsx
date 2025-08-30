import React, { useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { Hero } from './components/sections/Hero';
import { TokenCreator } from './components/features/TokenCreator';
import { DistributionManager } from './components/features/DistributionManager';
import { StakingManager } from './components/features/StakingManager';
import { LiquidityManager } from './components/features/LiquidityManager';
import { Dashboard } from './components/features/Dashboard';
import { ProjectProvider } from './contexts/ProjectContext';

export type Tab = 'dashboard' | 'create' | 'distribute' | 'staking' | 'liquidity';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />;
      case 'create':
        return <TokenCreator onSuccess={() => setActiveTab('dashboard')} />;
      case 'distribute':
        return <DistributionManager />;
      case 'staking':
        return <StakingManager />;
      case 'liquidity':
        return <LiquidityManager />;
      default:
        return <Hero onGetStarted={() => setActiveTab('create')} />;
    }
  };

  return (
    <ProjectProvider>
      <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
        {renderContent()}
      </AppShell>
    </ProjectProvider>
  );
}

export default App;