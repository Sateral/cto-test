export interface GameState {
  balance: number;
  betAmount: number;
  isPlaying: boolean;
  gameHistory: GameResult[];
}

export interface GameResult {
  id: string;
  betAmount: number;
  multiplier: number;
  winnings: number;
  timestamp: Date;
  slot: number;
}

export interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export interface Peg {
  x: number;
  y: number;
  radius: number;
}

export interface Slot {
  x: number;
  y: number;
  width: number;
  multiplier: number;
  color: string;
}

export class PlinkoPhysics {
  private gravity: number = 0.25;
  private damping: number = 0.995;
  private bounceDamping: number = 0.8;
  
  constructor(
    private boardWidth: number,
    private boardHeight: number,
    private pegs: Peg[],
    private slots: Slot[]
  ) {}

  updateBall(ball: Ball): Ball {
    // Apply gravity
    ball.vy += this.gravity;
    
    // Apply damping
    ball.vx *= this.damping;
    ball.vy *= this.damping;
    
    // Update position
    ball.x += ball.vx;
    ball.y += ball.vy;
    
    // Check wall collisions
    if (ball.x - ball.radius <= 0 || ball.x + ball.radius >= this.boardWidth) {
      ball.vx = -ball.vx * this.bounceDamping;
      ball.x = ball.x - ball.radius <= 0 ? ball.radius : this.boardWidth - ball.radius;
    }
    
    // Check peg collisions
    for (const peg of this.pegs) {
      const dx = ball.x - peg.x;
      const dy = ball.y - peg.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const minDistance = ball.radius + peg.radius;
      
      if (distance < minDistance) {
        // Collision detected
        const angle = Math.atan2(dy, dx);
        const targetX = peg.x + Math.cos(angle) * minDistance;
        const targetY = peg.y + Math.sin(angle) * minDistance;
        
        ball.x = targetX;
        ball.y = targetY;
        
        // Add some randomness to the bounce
        const randomAngle = (Math.random() - 0.5) * 0.3;
        const speed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
        
        ball.vx = Math.cos(angle + randomAngle) * speed * this.bounceDamping;
        ball.vy = Math.sin(angle + randomAngle) * speed * this.bounceDamping;
      }
    }
    
    return ball;
  }

  checkSlotCollision(ball: Ball): number | null {
    for (let i = 0; i < this.slots.length; i++) {
      const slot = this.slots[i];
      if (
        ball.y + ball.radius >= slot.y &&
        ball.x >= slot.x - slot.width / 2 &&
        ball.x <= slot.x + slot.width / 2
      ) {
        return i;
      }
    }
    return null;
  }

  isBallOutOfBounds(ball: Ball): boolean {
    return ball.y > this.boardHeight + 50;
  }
}

export function createPegs(rows: number, cols: number, boardWidth: number, boardHeight: number): Peg[] {
  const pegs: Peg[] = [];
  const pegRadius = 6;
  const horizontalSpacing = boardWidth / (cols + 1);
  const verticalSpacing = (boardHeight * 0.6) / (rows + 1);
  const startY = boardHeight * 0.15;

  for (let row = 0; row < rows; row++) {
    const pegsInRow = row % 2 === 0 ? cols : cols - 1;
    const xOffset = row % 2 === 0 ? 0 : horizontalSpacing / 2;
    
    for (let col = 0; col < pegsInRow; col++) {
      pegs.push({
        x: xOffset + horizontalSpacing * (col + 1),
        y: startY + verticalSpacing * row,
        radius: pegRadius
      });
    }
  }
  
  return pegs;
}

export function createSlots(numSlots: number, boardWidth: number, boardHeight: number): Slot[] {
  const slots: Slot[] = [];
  const slotWidth = boardWidth / numSlots;
  const slotY = boardHeight * 0.85;
  
  // Create multipliers with house edge - arranged for fair distribution
  // Higher multipliers are on the edges (harder to reach)
  const multipliers = [5, 3, 2, 1.5, 1, 1.5, 2, 3, 5];
  const colors = [
    'bg-pink-500',
    'bg-purple-500',
    'bg-indigo-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-blue-500',
    'bg-indigo-500',
    'bg-purple-500',
    'bg-pink-500'
  ];
  
  for (let i = 0; i < numSlots; i++) {
    slots.push({
      x: slotWidth * (i + 0.5),
      y: slotY,
      width: slotWidth,
      multiplier: multipliers[i],
      color: colors[i]
    });
  }
  
  return slots;
}