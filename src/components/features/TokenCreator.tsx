import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useProjects } from '../../contexts/ProjectContext';
import { usePaymentContext } from '../../hooks/usePaymentContext';
import { Coins, AlertCircle, CheckCircle } from 'lucide-react';

interface TokenCreatorProps {
  onSuccess: () => void;
}

interface TokenConfig {
  name: string;
  symbol: string;
  supply: string;
  decimals: string;
  chain: string;
}

const chains = [
  { value: 'ethereum', label: 'Ethereum', cost: '$25' },
  { value: 'polygon', label: 'Polygon', cost: '$5' },
  { value: 'bsc', label: 'BSC', cost: '$3' },
  { value: 'arbitrum', label: 'Arbitrum', cost: '$8' },
  { value: 'base', label: 'Base', cost: '$2' },
];

export function TokenCreator({ onSuccess }: TokenCreatorProps) {
  const { addProject } = useProjects();
  const { createSession } = usePaymentContext();
  const [config, setConfig] = useState<TokenConfig>({
    name: '',
    symbol: '',
    supply: '',
    decimals: '18',
    chain: 'polygon',
  });
  const [isDeploying, setIsDeploying] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [errors, setErrors] = useState<Partial<TokenConfig>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<TokenConfig> = {};

    if (!config.name.trim()) newErrors.name = 'Token name is required';
    if (!config.symbol.trim()) newErrors.symbol = 'Token symbol is required';
    if (!config.supply.trim() || isNaN(Number(config.supply)) || Number(config.supply) <= 0) {
      newErrors.supply = 'Valid supply amount is required';
    }
    if (!config.decimals.trim() || isNaN(Number(config.decimals)) || Number(config.decimals) < 0) {
      newErrors.decimals = 'Valid decimals value is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = async () => {
    if (!validateForm()) return;

    try {
      await createSession();
      setIsPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleDeploy = async () => {
    if (!isPaid || !validateForm()) return;

    setIsDeploying(true);
    
    try {
      // Simulate token deployment
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const newProject = {
        projectId: Date.now().toString(),
        founderId: 'current-user',
        tokenName: config.name,
        tokenSymbol: config.symbol,
        tokenSupply: Number(config.supply),
        contractAddress: `0x${Math.random().toString(16).substr(2, 40)}`,
        chain: config.chain,
        status: 'deployed' as const,
        createdAt: new Date(),
      };

      addProject(newProject);
      onSuccess();
    } catch (error) {
      console.error('Deployment failed:', error);
    } finally {
      setIsDeploying(false);
    }
  };

  const selectedChain = chains.find(c => c.value === config.chain);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
          <Coins className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-3xl font-semibold text-text-primary">Create Your Token</h1>
        <p className="text-text-secondary">
          Deploy a custom token contract on your preferred blockchain
        </p>
      </div>

      <Card>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Token Name
              </label>
              <Input
                placeholder="e.g., MyProject Token"
                value={config.name}
                onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
                error={errors.name}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Token Symbol
              </label>
              <Input
                placeholder="e.g., MPT"
                value={config.symbol}
                onChange={(e) => setConfig(prev => ({ ...prev, symbol: e.target.value.toUpperCase() }))}
                error={errors.symbol}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Total Supply
              </label>
              <Input
                placeholder="e.g., 1000000"
                value={config.supply}
                onChange={(e) => setConfig(prev => ({ ...prev, supply: e.target.value }))}
                error={errors.supply}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Decimals
              </label>
              <Select
                value={config.decimals}
                onChange={(value) => setConfig(prev => ({ ...prev, decimals: value }))}
                options={[
                  { value: '18', label: '18 (Standard)' },
                  { value: '6', label: '6 (USDC-like)' },
                  { value: '8', label: '8 (Bitcoin-like)' },
                  { value: '0', label: '0 (Whole numbers)' },
                ]}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Blockchain
            </label>
            <Select
              value={config.chain}
              onChange={(value) => setConfig(prev => ({ ...prev, chain: value }))}
              options={chains.map(chain => ({
                value: chain.value,
                label: `${chain.label} (${chain.cost})`,
              }))}
            />
          </div>

          {/* Cost Preview */}
          <div className="bg-bg rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-accent" />
              <span className="font-medium text-text-primary">Deployment Cost</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Platform Fee:</span>
              <span className="text-text-primary">{selectedChain?.cost}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Gas Fees:</span>
              <span className="text-text-primary">Estimated</span>
            </div>
            <div className="border-t border-text-secondary/20 pt-3">
              <div className="flex justify-between items-center font-medium">
                <span className="text-text-primary">Total:</span>
                <span className="text-accent">{selectedChain?.cost}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {!isPaid ? (
              <Button
                onClick={handlePayment}
                variant="primary"
                className="w-full"
                disabled={!config.name || !config.symbol || !config.supply}
              >
                Pay & Deploy Token ({selectedChain?.cost})
              </Button>
            ) : (
              <>
                <div className="flex items-center gap-2 text-green-400 text-sm">
                  <CheckCircle className="w-4 h-4" />
                  Payment successful! Ready to deploy.
                </div>
                <Button
                  onClick={handleDeploy}
                  variant="primary"
                  className="w-full"
                  disabled={isDeploying}
                >
                  {isDeploying ? 'Deploying...' : 'Deploy Token Contract'}
                </Button>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}