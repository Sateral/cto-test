'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GameResult } from '@/lib/plinko';
import { Trophy, TrendingUp, TrendingDown, Clock } from 'lucide-react';

interface GameHistoryProps {
  history: GameResult[];
}

export const GameHistory: React.FC<GameHistoryProps> = ({ history }) => {
  const totalGames = history.length;
  const totalWagered = history.reduce((sum, game) => sum + game.betAmount, 0);
  const totalWon = history.reduce((sum, game) => sum + game.winnings, 0);
  const netProfit = totalWon - totalWagered;
  const winRate = totalGames > 0 ? (history.filter(g => g.winnings > 0).length / totalGames) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Statistics */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            Statistics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Total Games:</span>
            <span className="font-semibold">{totalGames}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Total Wagered:</span>
            <span className="font-semibold">${totalWagered.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Total Won:</span>
            <span className="font-semibold text-green-600">${totalWon.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Net Profit:</span>
            <span className={`font-semibold ${netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${netProfit.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Win Rate:</span>
            <span className="font-semibold">{winRate.toFixed(1)}%</span>
          </div>
        </CardContent>
      </Card>

      {/* Recent Games */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-500" />
            Recent Games
          </CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No games played yet</p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {history.slice().reverse().slice(0, 10).map((game) => (
                <div
                  key={game.id}
                  className="flex items-center justify-between p-2 rounded-lg bg-gray-50"
                >
                  <div className="flex items-center gap-2">
                    {game.winnings > game.betAmount ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                    <div>
                      <div className="text-sm font-medium">
                        ${game.betAmount.toFixed(2)} → ${game.winnings.toFixed(2)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {game.multiplier}x multiplier
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-semibold ${
                      game.winnings > game.betAmount ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {game.winnings > game.betAmount ? '+' : ''}
                      ${(game.winnings - game.betAmount).toFixed(2)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(game.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};