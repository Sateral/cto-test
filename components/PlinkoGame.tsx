'use client';

import React, { useState, useCallback } from 'react';
import { PlinkoBoard } from '@/components/PlinkoBoard';
import { GameControls } from '@/components/GameControls';
import { GameHistory } from '@/components/GameHistory';
import { GameState, GameResult } from '@/lib/plinko';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, X } from 'lucide-react';

export const PlinkoGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    balance: 1000,
    betAmount: 10,
    isPlaying: false,
    gameHistory: []
  });

  const [showResult, setShowResult] = useState<{
    multiplier: number;
    winnings: number;
    won: boolean;
  } | null>(null);

  const handleBetChange = useCallback((amount: number) => {
    setGameState(prev => ({ ...prev, betAmount: amount }));
  }, []);

  const handleAddFunds = useCallback((amount: number) => {
    setGameState(prev => ({
      ...prev,
      balance: prev.balance + amount
    }));
  }, []);

  const handlePlay = useCallback(() => {
    if (gameState.betAmount <= 0 || gameState.betAmount > gameState.balance) {
      return;
    }

    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      balance: prev.balance - prev.betAmount
    }));
    
    setShowResult(null);
  }, [gameState.betAmount, gameState.balance]);

  const handleBallLanded = useCallback((slotIndex: number, multiplier: number) => {
    const winnings = gameState.betAmount * multiplier;
    const won = winnings > gameState.betAmount;
    
    const newResult: GameResult = {
      id: Date.now().toString(),
      betAmount: gameState.betAmount,
      multiplier,
      winnings,
      timestamp: new Date(),
      slot: slotIndex
    };

    setGameState(prev => ({
      ...prev,
      balance: prev.balance + winnings,
      isPlaying: false,
      gameHistory: [...prev.gameHistory, newResult]
    }));

    setShowResult({
      multiplier,
      winnings,
      won
    });

    // Hide result after 3 seconds
    setTimeout(() => {
      setShowResult(null);
    }, 3000);
  }, [gameState.betAmount]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">
            🎯 Plinko Gambling Game
          </h1>
          <p className="text-gray-300 text-lg">
            Drop the ball and test your luck!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Game Board */}
          <div className="lg:col-span-2">
            <div className="flex justify-center">
              <PlinkoBoard
                onBallLanded={handleBallLanded}
                isPlaying={gameState.isPlaying}
              />
            </div>
          </div>

          {/* Controls and History */}
          <div className="space-y-6">
            <GameControls
              balance={gameState.balance}
              betAmount={gameState.betAmount}
              onBetChange={handleBetChange}
              onAddFunds={handleAddFunds}
              onPlay={handlePlay}
              isPlaying={gameState.isPlaying}
            />
            
            <GameHistory history={gameState.gameHistory} />
          </div>
        </div>

        {/* Result Modal */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
            >
              <div className={`${
                showResult.won ? 'bg-green-500' : 'bg-red-500'
              } text-white p-8 rounded-2xl shadow-2xl text-center max-w-sm`}>
                <div className="flex justify-center mb-4">
                  <Trophy className="h-16 w-16" />
                </div>
                <h2 className="text-3xl font-bold mb-2">
                  {showResult.won ? 'You Win!' : 'Better Luck Next Time!'}
                </h2>
                <div className="text-xl mb-2">
                  {showResult.multiplier}x Multiplier
                </div>
                <div className="text-2xl font-bold">
                  ${showResult.winnings.toFixed(2)}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};