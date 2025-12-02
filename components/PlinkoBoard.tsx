'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ball, Peg, Slot, PlinkoPhysics, createPegs, createSlots } from '@/lib/plinko';

interface PlinkoBoardProps {
  onBallLanded: (slotIndex: number, multiplier: number) => void;
  isPlaying: boolean;
}

export const PlinkoBoard: React.FC<PlinkoBoardProps> = ({ onBallLanded, isPlaying }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [ball, setBall] = useState<Ball | null>(null);
  const [pegs, setPegs] = useState<Peg[]>([]);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [physics, setPhysics] = useState<PlinkoPhysics | null>(null);

  const boardWidth = 400;
  const boardHeight = 600;

  useEffect(() => {
    const newPegs = createPegs(12, 8, boardWidth, boardHeight);
    const newSlots = createSlots(9, boardWidth, boardHeight);
    const newPhysics = new PlinkoPhysics(boardWidth, boardHeight, newPegs, newSlots);
    
    setPegs(newPegs);
    setSlots(newSlots);
    setPhysics(newPhysics);
  }, []);

  const drawBoard = useCallback((ctx: CanvasRenderingContext2D) => {
    // Clear canvas
    ctx.clearRect(0, 0, boardWidth, boardHeight);
    
    // Draw background
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, boardWidth, boardHeight);
    
    // Draw pegs
    ctx.fillStyle = '#666';
    pegs.forEach(peg => {
      ctx.beginPath();
      ctx.arc(peg.x, peg.y, peg.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // Draw slots
    slots.forEach((slot, index) => {
      // Map color classes to actual hex values
      const colorMap: { [key: string]: string } = {
        'bg-red-500': '#ef4444',
        'bg-orange-500': '#f97316',
        'bg-yellow-500': '#eab308',
        'bg-green-500': '#22c55e',
        'bg-blue-500': '#3b82f6',
        'bg-indigo-500': '#6366f1',
        'bg-purple-500': '#a855f7',
        'bg-pink-500': '#ec4899'
      };
      
      ctx.fillStyle = colorMap[slot.color] || '#666';
      ctx.fillRect(slot.x - slot.width / 2, slot.y, slot.width, boardHeight - slot.y);
      
      // Draw multiplier text
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${slot.multiplier}x`, slot.x, slot.y + 30);
    });
  }, [pegs, slots]);

  const drawBall = useCallback((ctx: CanvasRenderingContext2D, ball: Ball) => {
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Add glow effect
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff6b6b';
    ctx.fill();
    ctx.shadowBlur = 0;
  }, []);

  const animate = useCallback(() => {
    if (!canvasRef.current || !physics || !ball) return;
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    
    drawBoard(ctx);
    
    // Update ball physics
    const updatedBall = physics.updateBall({ ...ball });
    setBall(updatedBall);
    
    // Draw ball
    drawBall(ctx, updatedBall);
    
    // Check if ball landed in a slot
    const slotIndex = physics.checkSlotCollision(updatedBall);
    if (slotIndex !== null) {
      const multiplier = slots[slotIndex].multiplier;
      onBallLanded(slotIndex, multiplier);
      setBall(null);
      return;
    }
    
    // Check if ball is out of bounds
    if (physics.isBallOutOfBounds(updatedBall)) {
      setBall(null);
      return;
    }
    
    animationRef.current = requestAnimationFrame(animate);
  }, [physics, ball, drawBoard, drawBall, onBallLanded, slots]);

  useEffect(() => {
    if (ball && physics) {
      animationRef.current = requestAnimationFrame(animate);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [ball, animate, physics]);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    
    drawBoard(ctx);
  }, [drawBoard]);

  const dropBall = useCallback(() => {
    if (!isPlaying) return;
    
    const newBall: Ball = {
      x: boardWidth / 2 + (Math.random() - 0.5) * 20,
      y: 20,
      vx: (Math.random() - 0.5) * 2,
      vy: 0,
      radius: 8
    };
    
    setBall(newBall);
  }, [isPlaying, boardWidth]);

  useEffect(() => {
    if (isPlaying && !ball) {
      setTimeout(dropBall, 100);
    }
  }, [isPlaying, ball, dropBall]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={boardWidth}
        height={boardHeight}
        className="border-2 border-gray-700 rounded-lg shadow-2xl"
      />
      <AnimatePresence>
        {ball && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold"
          >
            Ball Active
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};