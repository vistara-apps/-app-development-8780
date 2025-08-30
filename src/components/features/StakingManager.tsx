import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useProjects } from '../../contexts/ProjectContext';
import { Lock, Unlock, TrendingUp, Gift } from 'lucide-react';

interface StakingPool {
  id: string;
  name: string;
  tokenAmount: string;
  apy: string;
  duration: string;
  accessTier: string;
}

export function StakingManager() {
  const { projects } = useProjects();
  const [selectedProject, setSelectedProject] = useState(projects[0]?.projectId || '');
  const [stakingPools, setStakingPools] = useState<StakingPool[]>([]);
  const [newPool, setNewPool] = useState<StakingPool>({
    id: '',
    name: '',
    tokenAmount: '',
    apy: '',
    duration: '30',
    accessTier: 'basic',
  });

  const selectedProjectData = projects.find(p => p.projectId === selectedProject);

  const addStakingPool = () => {
    if (!newPool.name || !newPool.tokenAmount || !newPool.apy) return;

    const pool = {
      ...newPool,
      id: Date.now().toString(),
    };

    setStakingPools(prev => [...prev, pool]);
    setNewPool({
      id: '',
      name: '',
      tokenAmount: '',
      apy: '',
      duration: '30',
      accessTier: 'basic',
    });
  };

  const removePool = (id: string) => {
    setStakingPools(prev => prev.filter(p => p.id !== id));
  };

  if (projects.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center py-12">
          <div className="space-y-4">
            <Lock className="w-16 h-16 text-text-secondary mx-auto" />
            <div>
              <h3 className="text-lg font-medium text-text-primary">No tokens available</h3>
              <p className="text-text-secondary mt-2">
                Create a token first to setup staking mechanisms
              </p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-text-primary">Staking Management</h1>
        <p className="text-text-secondary mt-2">
          Configure staking pools to incentivize long-term holding and provide exclusive access
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Create Staking Pool */}
        <Card>
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold text-text-primary">Create Staking Pool</h2>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Select Token Project
              </label>
              <Select
                value={selectedProject}
                onChange={setSelectedProject}
                options={projects.map(p => ({
                  value: p.projectId,
                  label: `${p.tokenName} (${p.tokenSymbol})`,
                }))}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Pool Name
              </label>
              <Input
                placeholder="e.g., Early Supporter Pool"
                value={newPool.name}
                onChange={(e) => setNewPool(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Minimum Stake Amount
                </label>
                <Input
                  placeholder="e.g., 1000"
                  value={newPool.tokenAmount}
                  onChange={(e) => setNewPool(prev => ({ ...prev, tokenAmount: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  APY (%)
                </label>
                <Input
                  placeholder="e.g., 12"
                  value={newPool.apy}
                  onChange={(e) => setNewPool(prev => ({ ...prev, apy: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Lock Duration (days)
                </label>
                <Select
                  value={newPool.duration}
                  onChange={(value) => setNewPool(prev => ({ ...prev, duration: value }))}
                  options={[
                    { value: '30', label: '30 days' },
                    { value: '90', label: '90 days' },
                    { value: '180', label: '180 days' },
                    { value: '365', label: '1 year' },
                  ]}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Access Tier
                </label>
                <Select
                  value={newPool.accessTier}
                  onChange={(value) => setNewPool(prev => ({ ...prev, accessTier: value }))}
                  options={[
                    { value: 'basic', label: 'Basic Access' },
                    { value: 'premium', label: 'Premium Access' },
                    { value: 'vip', label: 'VIP Access' },
                  ]}
                />
              </div>
            </div>

            <Button
              onClick={addStakingPool}
              variant="primary"
              className="w-full"
              disabled={!newPool.name || !newPool.tokenAmount || !newPool.apy}
            >
              Create Staking Pool
            </Button>
          </div>
        </Card>

        {/* Staking Benefits */}
        <Card>
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-accent" />
              <h2 className="text-xl font-semibold text-text-primary">Staking Benefits</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium text-text-primary">Exclusive Updates</h4>
                  <p className="text-sm text-text-secondary">
                    Stakers get early access to project updates and announcements
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium text-text-primary">Governance Rights</h4>
                  <p className="text-sm text-text-secondary">
                    Participate in project decisions and voting
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium text-text-primary">Early Liquidity</h4>
                  <p className="text-sm text-text-secondary">
                    Priority access to liquidity pools and trading
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium text-text-primary">Reward Multipliers</h4>
                  <p className="text-sm text-text-secondary">
                    Higher staking tiers unlock increased reward rates
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-bg rounded-lg p-4">
              <h4 className="font-medium text-text-primary mb-2">Access Tiers</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Basic:</span>
                  <span className="text-text-primary">Project updates</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Premium:</span>
                  <span className="text-text-primary">Updates + Governance</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">VIP:</span>
                  <span className="text-text-primary">All benefits + Priority</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Active Staking Pools */}
      {stakingPools.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-6">Active Staking Pools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stakingPools.map((pool) => (
              <Card key={pool.id}>
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-text-primary">{pool.name}</h3>
                    <Button
                      onClick={() => removePool(pool.id)}
                      variant="ghost"
                      size="sm"
                    >
                      <Unlock className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Min. Stake:</span>
                      <span className="text-text-primary">
                        {Number(pool.tokenAmount).toLocaleString()} {selectedProjectData?.tokenSymbol}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">APY:</span>
                      <span className="text-accent font-medium">{pool.apy}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Duration:</span>
                      <span className="text-text-primary">{pool.duration} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Access Tier:</span>
                      <span className="text-text-primary capitalize">{pool.accessTier}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-text-secondary/20">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Total Staked:</span>
                      <span className="text-text-primary">0 tokens</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}