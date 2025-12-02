'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, DollarSign, TrendingUp } from 'lucide-react';

interface GameControlsProps {
  balance: number;
  betAmount: number;
  onBetChange: (amount: number) => void;
  onAddFunds: (amount: number) => void;
  onPlay: () => void;
  isPlaying: boolean;
}

export const GameControls: React.FC<GameControlsProps> = ({
  balance,
  betAmount,
  onBetChange,
  onAddFunds,
  onPlay,
  isPlaying
}) => {
  const [addAmount, setAddAmount] = useState<string>('100');

  const handleAddFunds = () => {
    const amount = parseFloat(addAmount);
    if (!isNaN(amount) && amount > 0) {
      onAddFunds(amount);
      setAddAmount('100');
    }
  };

  const handleBetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (!isNaN(value) && value >= 0) {
      onBetChange(Math.min(value, balance));
    }
  };

  const canPlay = betAmount > 0 && betAmount <= balance && !isPlaying;

  return (
    <div className="space-y-4">
      {/* Balance Display */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-500" />
            Current Balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-green-600">
            ${balance.toFixed(2)}
          </div>
        </CardContent>
      </Card>

      {/* Bet Controls */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-500" />
            Bet Amount
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            type="number"
            value={betAmount}
            onChange={handleBetChange}
            min="0.01"
            max={balance}
            step="0.01"
            placeholder="Enter bet amount"
            disabled={isPlaying}
          />
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBetChange(Math.min(balance, 10))}
              disabled={isPlaying}
            >
              $10
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBetChange(Math.min(balance, 25))}
              disabled={isPlaying}
            >
              $25
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBetChange(Math.min(balance, 50))}
              disabled={isPlaying}
            >
              $50
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBetChange(balance)}
              disabled={isPlaying}
            >
              Max
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Add Funds */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-purple-500" />
            Add Funds
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              type="number"
              value={addAmount}
              onChange={(e) => setAddAmount(e.target.value)}
              min="1"
              step="1"
              placeholder="Amount to add"
              disabled={isPlaying}
            />
            <Button onClick={handleAddFunds} disabled={isPlaying}>
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Play Button */}
      <Button
        onClick={onPlay}
        disabled={!canPlay}
        className="w-full h-12 text-lg font-bold"
        size="lg"
      >
        {isPlaying ? 'Game in Progress...' : 'Drop Ball'}
      </Button>
    </div>
  );
};