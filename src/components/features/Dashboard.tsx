import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Tab } from '../../App';
import { useProjects } from '../../contexts/ProjectContext';
import { 
  Plus, 
  Send, 
  Lock, 
  Droplets, 
  ExternalLink,
  Copy
} from 'lucide-react';

interface DashboardProps {
  onNavigate: (tab: Tab) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { projects } = useProjects();

  const quickActions = [
    {
      id: 'create',
      title: 'Create New Token',
      description: 'Deploy a new token contract',
      icon: Plus,
      color: 'bg-primary/10 text-primary',
    },
    {
      id: 'distribute',
      title: 'Distribute Tokens',
      description: 'Send tokens to investors',
      icon: Send,
      color: 'bg-accent/10 text-accent',
    },
    {
      id: 'staking',
      title: 'Setup Staking',
      description: 'Configure staking rewards',
      icon: Lock,
      color: 'bg-purple-500/10 text-purple-400',
    },
    {
      id: 'liquidity',
      title: 'Manage Liquidity',
      description: 'Add liquidity to pools',
      icon: Droplets,
      color: 'bg-blue-500/10 text-blue-400',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-2">
            Manage your token projects and fundraising campaigns
          </p>
        </div>
        <Button 
          onClick={() => onNavigate('create')}
          variant="primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Token
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Card 
              key={action.id}
              className="cursor-pointer hover:bg-surface/80 transition-colors duration-150"
              onClick={() => onNavigate(action.id as Tab)}
            >
              <div className="space-y-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-medium text-text-primary">{action.title}</h3>
                  <p className="text-sm text-text-secondary mt-1">{action.description}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Projects */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-6">Recent Projects</h2>
        
        {projects.length === 0 ? (
          <Card className="text-center py-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto">
                <Plus className="w-8 h-8 text-text-secondary" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-text-primary">No projects yet</h3>
                <p className="text-text-secondary mt-2">
                  Create your first token to get started with fundraising
                </p>
              </div>
              <Button 
                onClick={() => onNavigate('create')}
                variant="primary"
              >
                Create Your First Token
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Card key={project.projectId}>
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-text-primary">
                        {project.tokenName} ({project.tokenSymbol})
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {project.chain} • {project.tokenSupply.toLocaleString()} total supply
                      </p>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs ${
                      project.status === 'deployed' 
                        ? 'bg-green-500/10 text-green-400' 
                        : 'bg-yellow-500/10 text-yellow-400'
                    }`}>
                      {project.status}
                    </div>
                  </div>
                  
                  {project.contractAddress && (
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                      <span className="truncate">{project.contractAddress}</span>
                      <button className="hover:text-text-primary">
                        <Copy className="w-4 h-4" />
                      </button>
                      <button className="hover:text-text-primary">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onNavigate('distribute')}
                    >
                      Distribute
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onNavigate('staking')}
                    >
                      Staking
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onNavigate('liquidity')}
                    >
                      Liquidity
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}