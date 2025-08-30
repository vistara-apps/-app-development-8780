import React from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { 
  Zap, 
  Shield, 
  Users, 
  TrendingUp 
} from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const features = [
  {
    icon: Zap,
    title: 'No-Code Token Creation',
    description: 'Deploy custom tokens on multiple blockchains without writing any code.',
  },
  {
    icon: Users,
    title: 'Flexible Distribution',
    description: 'Manage token allocation with airdrops, vesting schedules, and private sales.',
  },
  {
    icon: Shield,
    title: 'Staking Mechanisms',
    description: 'Configure staking for access to exclusive updates and early liquidity.',
  },
  {
    icon: TrendingUp,
    title: 'Integrated Liquidity',
    description: 'Stake raised capital for immediate trading on decentralized exchanges.',
  },
];

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold text-text-primary leading-tight">
          Launch your crypto fundraising,<br />
          <span className="text-accent">no code required</span>
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
          Simplify token launches for founders with our comprehensive platform. 
          Create, distribute, and manage tokens with professional-grade tools.
        </p>
        <div className="flex justify-center gap-4">
          <Button onClick={onGetStarted} variant="primary" size="lg">
            Get Started
          </Button>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card key={index} className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-text-primary">
                {feature.title}
              </h3>
              <p className="text-text-secondary">
                {feature.description}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="space-y-2">
          <div className="text-3xl font-bold text-accent">10,000+</div>
          <div className="text-text-secondary">Tokens Created</div>
        </div>
        <div className="space-y-2">
          <div className="text-3xl font-bold text-accent">$50M+</div>
          <div className="text-text-secondary">Funds Raised</div>
        </div>
        <div className="space-y-2">
          <div className="text-3xl font-bold text-accent">5+</div>
          <div className="text-text-secondary">Supported Chains</div>
        </div>
      </div>
    </div>
  );
}