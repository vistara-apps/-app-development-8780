import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Coins } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-text-secondary/20 bg-surface/50 backdrop-blur-sm">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-2">
          <Coins className="w-8 h-8 text-accent" />
          <div>
            <h1 className="text-xl font-bold text-text-primary">Tokenflow</h1>
            <p className="text-sm text-text-secondary">Launch your crypto fundraising, no code required</p>
          </div>
        </div>
        <ConnectButton />
      </div>
    </header>
  );
}