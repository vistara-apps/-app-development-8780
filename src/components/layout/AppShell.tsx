import React from 'react';
import { Header } from './Header';
import { Navigation } from './Navigation';
import { Tab } from '../../App';

interface AppShellProps {
  children: React.ReactNode;
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function AppShell({ children, activeTab, onTabChange }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <Navigation activeTab={activeTab} onTabChange={onTabChange} />
      <main className="container py-8">
        {children}
      </main>
    </div>
  );
}