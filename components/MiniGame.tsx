import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';

interface MiniGameProps {
    onComplete: () => void;
}

const MiniGame: React.FC<MiniGameProps> = ({ onComplete }) => {
    const [gameState, setGameState] = useState<'start' | 'playing' | 'gameover' | 'won'>('start');
    const [timeLeft, setTimeLeft] = useState(30);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const playerX = useRef(150);
    const obstacles = useRef<{x: number, y: number, speed: number, width: number, height: number}[]>([]);
    const animationFrameId = useRef<number>(0);
    const lastTime = useRef<number>(0);

    const CANVAS_WIDTH = 300;
    const CANVAS_HEIGHT = 400;
    const PLAYER_SIZE = 20;

    const spawnObstacle = () => {
        const width = Math.random() * 40 + 20;
        obstacles.current.push({
            x: Math.random() * (CANVAS_WIDTH - width),
            y: -50,
            speed: Math.random() * 3 + 2,
            width,
            height: 20
        });
    };

    const resetGame = () => {
        setGameState('start');
        setTimeLeft(30);
        playerX.current = CANVAS_WIDTH / 2;
        obstacles.current = [];
    };

    const startGame = () => {
        setGameState('playing');
        lastTime.current = performance.now();
        gameLoop(performance.now());
    };

    const gameLoop = (timestamp: number) => {
        if (gameState === 'gameover' || gameState === 'won') return;

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');

        if (!canvas || !ctx) return;

        // Clear canvas
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // Update Time (approximate logic for simplicity)
        if (timestamp - lastTime.current > 1000) {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setGameState('won');
                    return 0;
                }
                return prev - 1;
            });
            lastTime.current = timestamp;
            // Spawn obstacle every second roughly
            spawnObstacle();
            spawnObstacle(); 
        }

        // Draw Player (Eyad's Soul)
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#00fff9';
        ctx.fillStyle = '#00fff9';
        ctx.beginPath();
        ctx.arc(playerX.current, CANVAS_HEIGHT - 40, PLAYER_SIZE / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw & Update Obstacles
        ctx.fillStyle = '#a855f7'; // Purple
        for (let i = obstacles.current.length - 1; i >= 0; i--) {
            const obs = obstacles.current[i];
            obs.y += obs.speed;

            ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

            // Collision Detection
            const playerRect = { x: playerX.current - PLAYER_SIZE/2, y: CANVAS_HEIGHT - 40 - PLAYER_SIZE/2, w: PLAYER_SIZE, h: PLAYER_SIZE };
            const obsRect = { x: obs.x, y: obs.y, w: obs.width, h: obs.height };

            if (
                playerRect.x < obsRect.x + obsRect.w &&
                playerRect.x + playerRect.w > obsRect.x &&
                playerRect.y < obsRect.y + obsRect.h &&
                playerRect.y + playerRect.h > obsRect.y
            ) {
                setGameState('gameover');
                cancelAnimationFrame(animationFrameId.current);
                return;
            }

            // Remove off-screen
            if (obs.y > CANVAS_HEIGHT) {
                obstacles.current.splice(i, 1);
            }
        }

        if (timeLeft > 0) {
            animationFrameId.current = requestAnimationFrame(gameLoop);
        } else {
             setGameState('won');
        }
    };

    useEffect(() => {
        if (gameState === 'playing') {
            animationFrameId.current = requestAnimationFrame(gameLoop);
        } else if (gameState === 'won') {
             setTimeout(onComplete, 2000);
        }
        return () => cancelAnimationFrame(animationFrameId.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [gameState]);

    // Handle Mouse/Touch Move
    const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (gameState !== 'playing' || !canvasRef.current) return;
        
        const bounds = canvasRef.current.getBoundingClientRect();
        let clientX;

        if ('touches' in e) {
            clientX = e.touches[0].clientX;
        } else {
            clientX = (e as React.MouseEvent).clientX;
        }

        const relativeX = clientX - bounds.left;
        playerX.current = Math.min(Math.max(relativeX, PLAYER_SIZE), CANVAS_WIDTH - PLAYER_SIZE);
    };

    return (
        <div className="flex flex-col items-center justify-center space-y-4">
            <div className="text-xl font-bold text-cyan-400 font-orbitron">Time Left: {timeLeft}s</div>
            
            <div className="relative border-4 border-purple-900 rounded-lg overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                <canvas 
                    ref={canvasRef}
                    width={CANVAS_WIDTH}
                    height={CANVAS_HEIGHT}
                    className="bg-black cursor-crosshair touch-none"
                    onMouseMove={handleMove}
                    onTouchMove={handleMove}
                />
                
                {gameState === 'start' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                        <button 
                            onClick={startGame}
                            className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded transition-colors"
                        >
                            <Play size={24} /> START TRIAL
                        </button>
                    </div>
                )}

                {gameState === 'gameover' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-900/80">
                        <h3 className="text-2xl font-bold text-white mb-4">FAILED</h3>
                        <button 
                            onClick={resetGame}
                            className="flex items-center gap-2 px-6 py-3 bg-white text-red-900 font-bold rounded hover:bg-gray-200 transition-colors"
                        >
                            <RotateCcw size={24} /> RETRY
                        </button>
                    </div>
                )}
                
                {gameState === 'won' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-green-900/90">
                         <h3 className="text-2xl font-bold text-white animate-bounce">IMMORTAL STATUS VERIFIED</h3>
                    </div>
                )}
            </div>
            <p className="text-gray-400 text-xs">Move mouse or drag to dodge falling debris.</p>
        </div>
    );
};

export default MiniGame;