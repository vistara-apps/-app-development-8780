import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useProjects } from '../../contexts/ProjectContext';
import { Droplets, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';

interface LiquidityPool {
  id: string;
  tokenAmount: string;
  ethAmount: string;
  dex: string;
  fee: string;
}

export function LiquidityManager() {
  const { projects } = useProjects();
  const [selectedProject, setSelectedProject] = useState(projects[0]?.projectId || '');
  const [liquidityPools, setLiquidityPools] = useState<LiquidityPool[]>([]);
  const [newPool, setNewPool] = useState<LiquidityPool>({
    id: '',
    tokenAmount: '',
    ethAmount: '',
    dex: 'uniswap',
    fee: '0.3',
  });

  const selectedProjectData = projects.find(p => p.projectId === selectedProject);

  const dexOptions = [
    { value: 'uniswap', label: 'Uniswap V3' },
    { value: 'sushiswap', label: 'SushiSwap' },
    { value: 'pancakeswap', label: 'PancakeSwap' },
    { value: 'quickswap', label: 'QuickSwap' },
  ];

  const feeOptions = [
    { value: '0.05', label: '0.05% (Stable pairs)' },
    { value: '0.3', label: '0.3% (Standard)' },
    { value: '1', label: '1.0% (Exotic pairs)' },
  ];

  const addLiquidityPool = () => {
    if (!newPool.tokenAmount || !newPool.ethAmount) return;

    const pool = {
      ...newPool,
      id: Date.now().toString(),
    };

    setLiquidityPools(prev => [...prev, pool]);
    setNewPool({
      id: '',
      tokenAmount: '',
      ethAmount: '',
      dex: 'uniswap',
      fee: '0.3',
    });
  };

  const removePool = (id: string) => {
    setLiquidityPools(prev => prev.filter(p => p.id !== id));
  };

  if (projects.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center py-12">
          <div className="space-y-4">
            <Droplets className="w-16 h-16 text-text-secondary mx-auto" />
            <div>
              <h3 className="text-lg font-medium text-text-primary">No tokens available</h3>
              <p className="text-text-secondary mt-2">
                Create a token first to manage liquidity pools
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
        <h1 className="text-3xl font-semibold text-text-primary">Liquidity Management</h1>
        <p className="text-text-secondary mt-2">
          Add liquidity to decentralized exchanges for immediate token trading
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Liquidity */}
        <div className="lg:col-span-2">
          <Card>
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-semibold text-text-primary">Add Liquidity</h2>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Token Amount
                  </label>
                  <Input
                    placeholder="e.g., 10000"
                    value={newPool.tokenAmount}
                    onChange={(e) => setNewPool(prev => ({ ...prev, tokenAmount: e.target.value }))}
                  />
                  {selectedProjectData && (
                    <p className="text-xs text-text-secondary mt-1">
                      Available: {selectedProjectData.tokenSupply.toLocaleString()} {selectedProjectData.tokenSymbol}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    ETH Amount
                  </label>
                  <Input
                    placeholder="e.g., 1.5"
                    value={newPool.ethAmount}
                    onChange={(e) => setNewPool(prev => ({ ...prev, ethAmount: e.target.value }))}
                  />
                  <p className="text-xs text-text-secondary mt-1">
                    Sets initial token price
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    DEX Platform
                  </label>
                  <Select
                    value={newPool.dex}
                    onChange={(value) => setNewPool(prev => ({ ...prev, dex: value }))}
                    options={dexOptions}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Fee Tier
                  </label>
                  <Select
                    value={newPool.fee}
                    onChange={(value) => setNewPool(prev => ({ ...prev, fee: value }))}
                    options={feeOptions}
                  />
                </div>
              </div>

              {newPool.tokenAmount && newPool.ethAmount && (
                <div className="bg-bg rounded-lg p-4 space-y-2">
                  <h4 className="font-medium text-text-primary">Pool Details</h4>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Initial Price:</span>
                      <span className="text-accent">
                        {(Number(newPool.ethAmount) / Number(newPool.tokenAmount)).toFixed(6)} ETH per token
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Pool Share:</span>
                      <span className="text-text-primary">100% (Initial)</span>
                    </div>
                  </div>
                </div>
              )}

              <Button
                onClick={addLiquidityPool}
                variant="primary"
                className="w-full"
                disabled={!newPool.tokenAmount || !newPool.ethAmount}
              >
                Add Liquidity Pool
              </Button>
            </div>
          </Card>
        </div>

        {/* Liquidity Benefits */}
        <div>
          <Card>
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                <h3 className="font-medium text-text-primary">Liquidity Benefits</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <DollarSign className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-text-primary">Trading Fees</h4>
                    <p className="text-sm text-text-secondary">
                      Earn fees from every trade in your pool
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BarChart3 className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-text-primary">Price Discovery</h4>
                    <p className="text-sm text-text-secondary">
                      Market-driven pricing for your token
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-text-primary">Investor Confidence</h4>
                    <p className="text-sm text-text-secondary">
                      Immediate liquidity attracts more investors
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-bg rounded-lg p-4">
                <h4 className="font-medium text-text-primary mb-3">Estimated Returns</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Daily Volume:</span>
                    <span className="text-text-primary">~$5,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Your Fees (0.3%):</span>
                    <span className="text-accent">~$15/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">APY Estimate:</span>
                    <span className="text-accent font-medium">~25%</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Active Liquidity Pools */}
      {liquidityPools.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-6">Active Liquidity Pools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liquidityPools.map((pool) => (
              <Card key={pool.id}>
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-text-primary">
                        {selectedProjectData?.tokenSymbol}/ETH
                      </h3>
                      <p className="text-sm text-text-secondary capitalize">
                        {pool.dex} • {pool.fee}% fee
                      </p>
                    </div>
                    <Button
                      onClick={() => removePool(pool.id)}
                      variant="ghost"
                      size="sm"
                    >
                      Remove
                    </Button>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Token Amount:</span>
                      <span className="text-text-primary">
                        {Number(pool.tokenAmount).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">ETH Amount:</span>
                      <span className="text-text-primary">{pool.ethAmount} ETH</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Price:</span>
                      <span className="text-accent">
                        {(Number(pool.ethAmount) / Number(pool.tokenAmount)).toFixed(6)} ETH
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-text-secondary/20">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">24h Volume:</span>
                      <span className="text-text-primary">$0</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Fees Earned:</span>
                      <span className="text-accent">$0</span>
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