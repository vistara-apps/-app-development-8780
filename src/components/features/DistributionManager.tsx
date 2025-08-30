import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useProjects } from '../../contexts/ProjectContext';
import { Send, Plus, Trash2, Calendar } from 'lucide-react';

interface Recipient {
  id: string;
  address: string;
  amount: string;
}

interface VestingConfig {
  startDate: string;
  cliffDuration: string;
  vestingDuration: string;
  releaseFrequency: string;
}

export function DistributionManager() {
  const { projects } = useProjects();
  const [selectedProject, setSelectedProject] = useState(projects[0]?.projectId || '');
  const [distributionType, setDistributionType] = useState<'immediate' | 'vesting'>('immediate');
  const [recipients, setRecipients] = useState<Recipient[]>([
    { id: '1', address: '', amount: '' }
  ]);
  const [vestingConfig, setVestingConfig] = useState<VestingConfig>({
    startDate: '',
    cliffDuration: '0',
    vestingDuration: '12',
    releaseFrequency: 'monthly',
  });

  const selectedProjectData = projects.find(p => p.projectId === selectedProject);

  const addRecipient = () => {
    setRecipients(prev => [
      ...prev,
      { id: Date.now().toString(), address: '', amount: '' }
    ]);
  };

  const removeRecipient = (id: string) => {
    setRecipients(prev => prev.filter(r => r.id !== id));
  };

  const updateRecipient = (id: string, field: 'address' | 'amount', value: string) => {
    setRecipients(prev => prev.map(r => 
      r.id === id ? { ...r, [field]: value } : r
    ));
  };

  const getTotalAmount = () => {
    return recipients.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  };

  const handleDistribute = async () => {
    if (!selectedProjectData) return;
    
    // Simulate distribution
    console.log('Distributing tokens:', {
      project: selectedProjectData,
      type: distributionType,
      recipients,
      vesting: distributionType === 'vesting' ? vestingConfig : null,
    });
  };

  if (projects.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center py-12">
          <div className="space-y-4">
            <Send className="w-16 h-16 text-text-secondary mx-auto" />
            <div>
              <h3 className="text-lg font-medium text-text-primary">No tokens to distribute</h3>
              <p className="text-text-secondary mt-2">
                Create a token first to start distributing to investors
              </p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-text-primary">Token Distribution</h1>
        <p className="text-text-secondary mt-2">
          Distribute tokens to investors with optional vesting schedules
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configuration */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="space-y-6">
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
                  Distribution Type
                </label>
                <Select
                  value={distributionType}
                  onChange={(value) => setDistributionType(value as 'immediate' | 'vesting')}
                  options={[
                    { value: 'immediate', label: 'Immediate Distribution' },
                    { value: 'vesting', label: 'Vesting Schedule' },
                  ]}
                />
              </div>

              {distributionType === 'vesting' && (
                <Card className="bg-bg">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-accent" />
                      <h3 className="font-medium text-text-primary">Vesting Configuration</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Start Date
                        </label>
                        <Input
                          type="date"
                          value={vestingConfig.startDate}
                          onChange={(e) => setVestingConfig(prev => ({ 
                            ...prev, 
                            startDate: e.target.value 
                          }))}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Cliff Period (months)
                        </label>
                        <Input
                          type="number"
                          value={vestingConfig.cliffDuration}
                          onChange={(e) => setVestingConfig(prev => ({ 
                            ...prev, 
                            cliffDuration: e.target.value 
                          }))}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Vesting Duration (months)
                        </label>
                        <Input
                          type="number"
                          value={vestingConfig.vestingDuration}
                          onChange={(e) => setVestingConfig(prev => ({ 
                            ...prev, 
                            vestingDuration: e.target.value 
                          }))}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Release Frequency
                        </label>
                        <Select
                          value={vestingConfig.releaseFrequency}
                          onChange={(value) => setVestingConfig(prev => ({ 
                            ...prev, 
                            releaseFrequency: value 
                          }))}
                          options={[
                            { value: 'monthly', label: 'Monthly' },
                            { value: 'quarterly', label: 'Quarterly' },
                            { value: 'yearly', label: 'Yearly' },
                          ]}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium text-text-primary">Recipients</h3>
                  <Button onClick={addRecipient} variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Recipient
                  </Button>
                </div>

                {recipients.map((recipient, index) => (
                  <div key={recipient.id} className="flex gap-4 items-center">
                    <div className="flex-1">
                      <Input
                        placeholder="Wallet address (0x...)"
                        value={recipient.address}
                        onChange={(e) => updateRecipient(recipient.id, 'address', e.target.value)}
                      />
                    </div>
                    <div className="w-32">
                      <Input
                        placeholder="Amount"
                        value={recipient.amount}
                        onChange={(e) => updateRecipient(recipient.id, 'amount', e.target.value)}
                      />
                    </div>
                    {recipients.length > 1 && (
                      <Button
                        onClick={() => removeRecipient(recipient.id)}
                        variant="ghost"
                        size="sm"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Summary */}
        <div>
          <Card>
            <div className="space-y-4">
              <h3 className="font-medium text-text-primary">Distribution Summary</h3>
              
              {selectedProjectData && (
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Token:</span>
                    <span className="text-text-primary">
                      {selectedProjectData.tokenSymbol}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Total Supply:</span>
                    <span className="text-text-primary">
                      {selectedProjectData.tokenSupply.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Recipients:</span>
                    <span className="text-text-primary">{recipients.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Total Amount:</span>
                    <span className="text-accent font-medium">
                      {getTotalAmount().toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Type:</span>
                    <span className="text-text-primary capitalize">
                      {distributionType}
                    </span>
                  </div>
                </div>
              )}

              <Button
                onClick={handleDistribute}
                variant="primary"
                className="w-full"
                disabled={!selectedProjectData || recipients.some(r => !r.address || !r.amount)}
              >
                <Send className="w-4 h-4 mr-2" />
                {distributionType === 'immediate' ? 'Distribute Now' : 'Setup Vesting'}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}