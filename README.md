# Plinko Gambling Game

An interactive plinko gambling game built with Next.js, TypeScript, and Tailwind CSS. Features realistic physics simulation and a modern UI design.

## Features

### Game Mechanics
- Starting balance of $1,000
- Adjustable bet amounts with validation
- Add funds functionality
- Realistic ball physics with gravity and collision detection
- Multiple multiplier slots at the bottom
- Balance updates after each game
- Game history and statistics tracking

### UI/UX
- Responsive design with Tailwind CSS
- Modern UI components using Shadcn UI
- Animated ball drop using Canvas API
- Visual feedback for wins and losses
- Real-time game statistics
- Smooth animations with Framer Motion

### Technical Features
- Custom physics engine for realistic ball movement
- Collision detection with pegs and walls
- House edge built into multiplier distribution
- TypeScript for type safety
- Component-based architecture

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Game Rules

1. **Starting Balance**: Players begin with $1,000
2. **Betting**: Set your bet amount (must be ≤ current balance)
3. **Gameplay**: Click "Drop Ball" to release a ball onto the plinko board
4. **Multipliers**: The ball lands in one of 9 slots with different multipliers:
   - Edge slots: 5x multiplier (hardest to reach)
   - Near-edge slots: 3x multiplier
   - Mid slots: 2x and 1.5x multipliers
   - Center slot: 1x multiplier (easiest to reach)
5. **Winnings**: Bet amount × multiplier = total winnings
6. **House Edge**: The game is designed with a slight house advantage through physics and multiplier distribution

## Architecture

### Components
- `PlinkoGame`: Main game component
- `PlinkoBoard`: Canvas-based game board with physics
- `GameControls`: Betting and fund management
- `GameHistory`: Statistics and recent games

### Physics Engine
- Custom `PlinkoPhysics` class
- Gravity simulation
- Collision detection with pegs
- Realistic bounce physics with randomization
- Ball trajectory calculation

### State Management
- React hooks for game state
- Balance tracking
- Game history persistence
- Real-time updates

## Technologies Used

- **Next.js 14**: React framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations
- **Canvas API**: Game rendering
- **Lucide React**: Icons

## Game Strategy Tips

- The center slot (1x) has the highest probability
- Edge slots (5x) offer highest payouts but lowest probability
- Consider your bankroll when setting bet amounts
- The house edge ensures long-term profitability for the casino

## Future Enhancements

- Sound effects
- More betting options (auto-play, etc.)
- Leaderboard
- Different board layouts
- Achievements system
- Mobile app version

## License

This project is for educational purposes only. Gambling should be done responsibly.