import React from 'react';
import { 
  LayoutDashboard, 
  Plus, 
  Send, 
  Lock, 
  Droplets 
} from 'lucide-react';
import { Tab } from '../../App';

interface NavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const navItems = [
  { id: 'dashboard' as Tab, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'create' as Tab, label: 'Create Token', icon: Plus },
  { id: 'distribute' as Tab, label: 'Distribute', icon: Send },
  { id: 'staking' as Tab, label: 'Staking', icon: Lock },
  { id: 'liquidity' as Tab, label: 'Liquidity', icon: Droplets },
];

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="border-b border-text-secondary/20 bg-surface/30">
      <div className="container">
        <div className="flex space-x-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-2 px-4 py-4 text-sm font-medium border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-text-secondary/20'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}