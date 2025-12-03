import React, { useState, useEffect, useCallback } from 'react';
import { Stage, GameState } from './types';
import { EYAD_DATA, MAP_LOCATIONS, MEMORY_ITEMS, QUIZ_QUESTIONS, ARENA_TRIVIA } from './constants';
import GlitchText from './components/GlitchText';
import MiniGame from './components/MiniGame';
import { Lock, Unlock, Map as MapIcon, ChevronRight, Search, Gamepad2, Brain, Skull, Crown, Ghost, CheckCircle, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentStage: Stage.PORTAL,
    unlockedStage: Stage.PORTAL,
    inventory: [],
    delusionLevel: 0
  });

  // State for specific puzzles
  const [archiveInput, setArchiveInput] = useState('');
  const [memoryCards, setMemoryCards] = useState<any[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);
  const [caveQuizIndex, setCaveQuizIndex] = useState(0);
  const [collectedCastleItems, setCollectedCastleItems] = useState<string[]>([]);
  const [arenaIndex, setArenaIndex] = useState(0);

  // Helper to advance stage
  const advanceStage = (nextStage: Stage) => {
    setGameState(prev => ({
      ...prev,
      currentStage: nextStage,
      unlockedStage: nextStage > prev.unlockedStage ? nextStage : prev.unlockedStage
    }));
  };

  const navigateTo = (stage: Stage) => {
    if (stage <= gameState.unlockedStage) {
      setGameState(prev => ({ ...prev, currentStage: stage }));
    }
  };

  // --- RENDERERS ---

  const renderPortal = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-center relative overflow-hidden">
      <div className="absolute inset-0 bg-black/80" />
      <div className="relative z-10 flex flex-col items-center text-center p-6 border border-purple-500/30 bg-black/40 backdrop-blur-sm rounded-xl shadow-[0_0_50px_rgba(139,92,246,0.3)]">
        <div className="w-48 h-48 mb-8 rounded-full border-4 border-purple-500 overflow-hidden shadow-[0_0_30px_#a855f7] relative group">
           <img src="https://picsum.photos/400/400" alt="Immortal Eyad" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
           <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent mix-blend-overlay"></div>
        </div>
        
        <GlitchText text={EYAD_DATA.title} size="4xl" className="mb-2" />
        <p className="font-mono text-cyan-400 text-lg mb-8 tracking-[0.2em]">{EYAD_DATA.dob}</p>
        
        <p className="text-gray-400 font-cinzel italic mb-12 max-w-lg">
          "Enter the Delusion... if you dare."
        </p>

        <button 
          onClick={() => advanceStage(Stage.ARCHIVE)}
          className="group relative px-8 py-4 bg-transparent border border-purple-500 text-white font-bold tracking-wider overflow-hidden hover:bg-purple-900/20 transition-all"
        >
          <span className="absolute w-full h-0.5 bg-purple-500 top-0 left-0 group-hover:w-0 transition-all duration-300"></span>
          <span className="absolute w-0.5 h-full bg-purple-500 top-0 right-0 group-hover:h-0 transition-all duration-300"></span>
          <span className="absolute w-full h-0.5 bg-purple-500 bottom-0 right-0 group-hover:w-0 transition-all duration-300"></span>
          <span className="absolute w-0.5 h-full bg-purple-500 bottom-0 left-0 group-hover:h-0 transition-all duration-300"></span>
          <span className="flex items-center gap-2">
            ENTER THE IMMORTAL QUEST <ChevronRight className="animate-pulse" />
          </span>
        </button>
      </div>
    </div>
  );

  const renderArchive = () => (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-neutral-900 border-l-4 border-red-600 p-8 shadow-2xl relative">
        <div className="absolute top-2 right-4 text-red-600 font-mono text-xs animate-pulse">CLASSIFIED // TOP SECRET</div>
        
        <div className="flex gap-6 mb-8 items-start">
            <div className="w-32 h-32 bg-gray-800 shrink-0 border border-gray-600">
                <img src="https://picsum.photos/200" className="w-full h-full object-cover opacity-50 grayscale hover:opacity-100 transition-opacity" />
            </div>
            <div className="font-mono space-y-2 text-sm text-gray-300">
                <p><span className="text-gray-500">SUBJECT:</span> {EYAD_DATA.name}</p>
                <p><span className="text-gray-500">ORIGIN:</span> {EYAD_DATA.origin}</p>
                <p><span className="text-gray-500">ROLE:</span> {EYAD_DATA.role}</p>
                <p><span className="text-gray-500">STATUS:</span> <span className="text-purple-400 animate-pulse font-bold">{EYAD_DATA.title}</span></p>
                <p><span className="text-gray-500">THREAT LEVEL:</span> DELUSIONAL</p>
            </div>
        </div>

        <div className="border-t border-gray-800 pt-6">
            <p className="mb-4 font-mono text-cyan-500">To access the Neural Network, identify the SUBJECT'S KEY ATTRIBUTE:</p>
            <div className="flex gap-2">
                <input 
                    type="text" 
                    value={archiveInput}
                    onChange={(e) => setArchiveInput(e.target.value.toUpperCase())}
                    placeholder="ENTER PASSWORD"
                    className="bg-black border border-gray-700 text-white p-3 flex-1 font-mono tracking-widest focus:border-purple-500 focus:outline-none"
                />
                <button 
                   onClick={() => {
    if (archiveInput === "IMMORTAL" || archiveInput === "2005") {
        
        // 1) الانتقال إلى الخريطة
        advanceStage(Stage.MAP);

        // 2) فتح المرحلة الأولى داخل الخريطة
        setGameState(prev => ({
            ...prev,
            unlockedStage: Stage.MEMORY_HALL
        }));

    } else {
        alert("ACCESS DENIED. TRY 'IMMORTAL'");
    }
}}

                    className="bg-red-900/50 border border-red-500 px-6 text-red-500 hover:bg-red-900 transition-colors"
                >
                    DECRYPT
                </button>
            </div>
        </div>
      </div>
    </div>
  );

  const renderMap = () => (
    <div className="min-h-screen bg-black p-4 md:p-10 relative">
        <h2 className="text-3xl text-center font-orbitron text-purple-500 mb-8 tracking-widest">THE IMMORTAL MAP</h2>
        
        <div className="max-w-4xl mx-auto aspect-video bg-neutral-900/50 border border-gray-800 relative rounded-lg overflow-hidden shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]">
            {/* Map Grid Background */}
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            
            {MAP_LOCATIONS.map((loc) => {
                const isUnlocked = loc.id <= gameState.unlockedStage;
                const isCurrent = loc.id === gameState.currentStage;
                const isNext = loc.id === gameState.unlockedStage + 1; // Actually we handle linear progression, so unlocking happens sequentially.

                return (
                    <button
                        key={loc.id}
                        disabled={!isUnlocked}
                        onClick={() => navigateTo(loc.id)}
                        style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 group transition-all duration-500
                            ${isUnlocked ? 'scale-100 opacity-100 cursor-pointer' : 'scale-75 opacity-30 cursor-not-allowed grayscale'}
                        `}
                    >
                        <div className={`relative w-16 h-16 flex items-center justify-center rounded-full border-2 
                             ${loc.special ? 'border-yellow-500 shadow-[0_0_20px_gold]' : 'border-cyan-500 shadow-[0_0_15px_cyan]'}
                             bg-black transition-all group-hover:scale-110
                        `}>
                            {loc.special ? <Crown size={24} className="text-yellow-500" /> : 
                             isUnlocked ? <Unlock size={24} className="text-cyan-400" /> : <Lock size={24} className="text-gray-500" />}
                        </div>
                        <div className="absolute top-full mt-2 w-32 text-center text-xs font-bold font-mono tracking-tighter bg-black/80 px-2 py-1 border border-gray-700 rounded left-1/2 -translate-x-1/2">
                            {loc.name}
                        </div>
                    </button>
                );
            })}
        </div>
        
        <div className="fixed bottom-4 left-4 p-4 border border-purple-500/30 bg-black/80 backdrop-blur rounded text-xs font-mono">
             <p className="text-purple-400">STATUS: ONLINE</p>
             <p className="text-gray-400">DELUSION: {Math.min(100, gameState.delusionLevel)}%</p>
        </div>
    </div>
  );

  const renderHallOfMemories = () => {
    // Check if item is collected
    const isCollected = (id: string) => gameState.inventory.includes(id);
    
    // Positions for hidden items (static for simplicity)
    const positions = [
        { id: 'camera', top: '20%', left: '10%' },
        { id: 're_logo', top: '50%', left: '80%' },
        { id: 'immortal_word', top: '80%', left: '40%' },
        { id: 'choso', top: '15%', left: '70%' },
        { id: 'gamepad', top: '60%', left: '20%' },
    ];

    const collectItem = (id: string) => {
        if (isCollected(id)) return;
        const newInventory = [...gameState.inventory, id];
        setGameState(prev => ({ ...prev, inventory: newInventory }));
        
        if (newInventory.length >= 5) { // Need 5 specific items
            setTimeout(() => {
                alert("Memory Fragment Recovered: Iyad knows everyone.");
                advanceStage(Stage.FOG_LAKE);
            }, 500);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-900 relative overflow-hidden">
             <div className="absolute top-4 left-4 z-50">
                 <button onClick={() => navigateTo(Stage.MAP)} className="text-white flex gap-2 items-center"><ArrowLeft /> BACK</button>
             </div>
             <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://picsum.photos/1920/1080?blur=5')] bg-cover"></div>
             
             <div className="text-center pt-10 pb-4 relative z-10">
                 <h2 className="text-2xl font-cinzel text-purple-400">Hall of Memories</h2>
                 <p className="text-sm text-gray-500">Collect 5 fragments of the Immortal Soul</p>
                 <div className="flex justify-center gap-2 mt-2">
                     {gameState.inventory.length}/5 Found
                 </div>
             </div>

             <div className="relative w-full h-[60vh] md:h-[70vh] border-y border-purple-900 bg-black/50 mx-auto max-w-5xl overflow-hidden">
                  {positions.map((pos) => {
                      const item = MEMORY_ITEMS.find(i => i.id === pos.id);
                      if (!item || isCollected(pos.id)) return null;

                      return (
                          <button
                            key={pos.id}
                            onClick={() => collectItem(pos.id)}
                            style={{ top: pos.top, left: pos.left }}
                            className="absolute p-4 hover:scale-125 transition-transform animate-pulse text-2xl bg-white/5 rounded-full backdrop-blur-sm border border-white/10"
                          >
                              {item.icon}
                          </button>
                      );
                  })}
                  {gameState.inventory.length >= 5 && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                          <h1 className="text-4xl text-green-500 font-bold">COMPLETED</h1>
                      </div>
                  )}
             </div>
        </div>
    );
  };

  const renderFogLake = () => {
    // Simple Memory Game Logic
    useEffect(() => {
        if (memoryCards.length === 0) {
            const items = ['IMMORTAL', 'RE', 'CHOSO', 'EYAD', '2005', 'DELUSION'];
            const deck = [...items, ...items]
                .sort(() => Math.random() - 0.5)
                .map((val, i) => ({ id: i, val, matched: false }));
            setMemoryCards(deck);
        }
    }, [memoryCards.length]);

    const handleCardClick = (index: number) => {
        if (flippedCards.length === 2 || matchedCards.includes(index) || flippedCards.includes(index)) return;
        
        const newFlipped = [...flippedCards, index];
        setFlippedCards(newFlipped);

        if (newFlipped.length === 2) {
            const [first, second] = newFlipped;
            if (memoryCards[first].val === memoryCards[second].val) {
                setMatchedCards(prev => {
                    const next = [...prev, first, second];
                    if (next.length === memoryCards.length) {
                         setTimeout(() => advanceStage(Stage.CAVE_DELUSION), 1000);
                    }
                    return next;
                });
                setFlippedCards([]);
            } else {
                setTimeout(() => setFlippedCards([]), 1000);
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center p-4">
             <div className="w-full max-w-4xl mb-6 flex justify-between items-center text-cyan-400">
                 <button onClick={() => navigateTo(Stage.MAP)}><ArrowLeft /></button>
                 <h2 className="text-2xl font-orbitron">THE FOG LAKE</h2>
                 <div className="w-6"></div>
             </div>
             
             <div className="grid grid-cols-3 md:grid-cols-4 gap-4 max-w-2xl w-full">
                 {memoryCards.map((card, idx) => {
                     const isFlipped = flippedCards.includes(idx) || matchedCards.includes(idx);
                     return (
                         <div 
                            key={idx} 
                            onClick={() => handleCardClick(idx)}
                            className={`aspect-square cursor-pointer transition-all duration-500 transform ${isFlipped ? 'rotate-y-180' : ''}`}
                         >
                             <div className={`w-full h-full rounded border border-cyan-500/30 flex items-center justify-center text-sm font-bold select-none
                                 ${isFlipped ? 'bg-cyan-900 text-white' : 'bg-black text-transparent hover:bg-slate-900'}
                             `}>
                                 {isFlipped ? card.val : '?'}
                             </div>
                         </div>
                     );
                 })}
             </div>
             {matchedCards.length === memoryCards.length && memoryCards.length > 0 && (
                 <div className="mt-8 text-green-400 font-mono animate-bounce">CLARITY ACHIEVED. PATH OPEN.</div>
             )}
        </div>
    );
  };

  const renderCave = () => {
    const question = QUIZ_QUESTIONS[caveQuizIndex];

    const handleAnswer = (ans: string) => {
        if (ans === question.a) {
            if (caveQuizIndex + 1 < QUIZ_QUESTIONS.length) {
                setCaveQuizIndex(prev => prev + 1);
                setGameState(prev => ({ ...prev, delusionLevel: prev.delusionLevel + 20 }));
            } else {
                setGameState(prev => ({ ...prev, delusionLevel: 89 })); // Max out as per request
                setTimeout(() => advanceStage(Stage.CASTLE_CONTROL), 1000);
            }
        } else {
            alert("Wrong! Are you even trying to understand the Immortal?");
        }
    };

    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-black to-black animate-pulse"></div>
             <button onClick={() => navigateTo(Stage.MAP)} className="absolute top-4 left-4 text-gray-500 z-20"><ArrowLeft /></button>
             
             <div className="relative z-10 max-w-xl w-full bg-neutral-900 p-8 border border-purple-800 rounded-2xl shadow-[0_0_60px_rgba(88,28,135,0.4)]">
                 <div className="flex justify-between items-center mb-6">
                     <h2 className="text-xl text-purple-400 font-bold">CAVE OF DELUSION</h2>
                     <span className="font-mono text-xs text-gray-500">{caveQuizIndex + 1}/{QUIZ_QUESTIONS.length}</span>
                 </div>
                 
                 <p className="text-xl mb-8 font-cinzel text-center min-h-[60px]">{question.q}</p>
                 
                 <div className="grid grid-cols-1 gap-3">
                     {question.options.map(opt => (
                         <button 
                            key={opt} 
                            onClick={() => handleAnswer(opt)}
                            className="p-4 bg-black border border-gray-700 hover:border-purple-500 hover:text-purple-400 transition-all rounded text-left"
                         >
                             {opt}
                         </button>
                     ))}
                 </div>
                 
                 {gameState.delusionLevel > 0 && (
                     <div className="mt-6 w-full bg-gray-800 h-2 rounded overflow-hidden">
                         <div className="h-full bg-purple-600 transition-all duration-1000" style={{ width: `${gameState.delusionLevel}%` }}></div>
                     </div>
                 )}
             </div>
        </div>
    );
  };

  const renderCastle = () => {
    // Simple scavenger hunt (click elements)
    const items = [
        { id: 'shield', icon: '🛡️', x: 20, y: 30 },
        { id: 'mask', icon: '🎭', x: 80, y: 20 },
        { id: 'fungus', icon: '🍄', x: 50, y: 70 },
        { id: 'card', icon: '💳', x: 10, y: 80 }
    ];

    const collect = (id: string) => {
        if (!collectedCastleItems.includes(id)) {
            const next = [...collectedCastleItems, id];
            setCollectedCastleItems(next);
            if (next.length === items.length) {
                setTimeout(() => advanceStage(Stage.GAMER_ARENA), 1000);
            }
        }
    };

    return (
        <div className="min-h-screen bg-zinc-900 relative">
             <div className="absolute top-4 left-4 z-20 text-white"><button onClick={() => navigateTo(Stage.MAP)}><ArrowLeft /></button></div>
             <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                 <CastleSVG />
             </div>
             
             <div className="p-8 text-center relative z-10">
                 <h2 className="text-3xl font-orbitron text-white drop-shadow-lg">CASTLE OF CONTROL</h2>
                 <p className="text-gray-400 mt-2">Find the 4 Symbols of Power</p>
             </div>

             <div className="absolute inset-0">
                 {items.map(item => {
                     const found = collectedCastleItems.includes(item.id);
                     return (
                         <button
                            key={item.id}
                            onClick={() => collect(item.id)}
                            disabled={found}
                            style={{ left: `${item.x}%`, top: `${item.y}%` }}
                            className={`absolute text-4xl transform transition-all duration-300 ${found ? 'scale-0 opacity-0' : 'scale-100 animate-bounce'}`}
                         >
                             {item.icon}
                         </button>
                     );
                 })}
             </div>
             
             <div className="absolute bottom-10 left-0 w-full text-center">
                 <div className="inline-flex gap-4 p-4 bg-black/50 rounded-full border border-gray-700">
                     {items.map(i => (
                         <span key={i.id} className={collectedCastleItems.includes(i.id) ? 'opacity-100 grayscale-0' : 'opacity-30 grayscale'}>{i.icon}</span>
                     ))}
                 </div>
             </div>
        </div>
    );
  };

  const renderArena = () => {
    const question = ARENA_TRIVIA[arenaIndex];

    const handleAnswer = (ans: string) => {
         if (ans === question.a) {
             if (arenaIndex + 1 < ARENA_TRIVIA.length) {
                 setArenaIndex(prev => prev + 1);
             } else {
                 setTimeout(() => advanceStage(Stage.TOWER), 500);
             }
         } else {
             // Shake effect logic could go here
         }
    };

    return (
        <div className="min-h-screen bg-blue-950/20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-black/80 border-2 border-cyan-600 p-8 rounded-xl shadow-[0_0_40px_rgba(8,145,178,0.4)] relative overflow-hidden">
                <div className="absolute -right-10 -top-10 text-9xl opacity-10 rotate-12 text-cyan-700"><Gamepad2 /></div>
                
                <h2 className="text-3xl text-cyan-400 font-bold italic mb-6">THE GAMER'S ARENA</h2>
                <div className="mb-8 p-4 bg-cyan-900/20 border-l-4 border-cyan-500 text-lg">
                    {question.q}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    {question.options.map(opt => (
                        <button
                            key={opt}
                            onClick={() => handleAnswer(opt)}
                            className="py-4 px-6 bg-gray-900 hover:bg-cyan-700 text-white font-bold rounded skew-x-[-12deg] border border-gray-700 transition-colors"
                        >
                            <span className="skew-x-[12deg] inline-block">{opt}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
  };

  const renderTower = () => (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4">
          <div className="text-center mb-6">
              <h2 className="text-4xl font-bold text-purple-600 mb-2 font-cinzel">TOWER OF IMMORTALITY</h2>
              <p className="text-gray-400">Prove your reflexes. Survive 30 seconds.</p>
          </div>
          <MiniGame onComplete={() => advanceStage(Stage.FINAL_REALM)} />
      </div>
  );

  const renderFinalRealm = () => (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
           {/* Simple CSS Confetti/Particles */}
           <div className="absolute inset-0 overflow-hidden pointer-events-none">
               {[...Array(20)].map((_, i) => (
                   <div key={i} className="absolute w-2 h-2 bg-purple-500 rounded-full animate-ping" style={{
                       left: `${Math.random() * 100}%`,
                       top: `${Math.random() * 100}%`,
                       animationDuration: `${Math.random() * 2 + 1}s`,
                       animationDelay: `${Math.random()}s`
                   }}></div>
               ))}
           </div>

           <div className="z-10 text-center p-8 bg-black/60 backdrop-blur-md border border-purple-500/50 rounded-2xl max-w-3xl animate-[fadeIn_2s_ease-in]">
               <div className="w-40 h-40 mx-auto mb-8 rounded-full p-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 animate-spin-slow">
                   <div className="w-full h-full rounded-full overflow-hidden bg-black">
                       <img src="https://picsum.photos/400/400" className="w-full h-full object-cover" />
                   </div>
               </div>

               <GlitchText text="IMMORTAL EYAD" size="4xl" className="mb-4 block" />
               <h3 className="text-2xl text-cyan-400 font-cinzel mb-8">December 5th, 2005</h3>
               
               <p className="text-lg text-gray-300 leading-relaxed mb-8 font-mono">
                   You have conquered the shadows. You have recovered the memories.<br/>
                   The delusion is now reality.<br/><br/>
                   <span className="text-purple-400 font-bold text-2xl">HAPPY BIRTHDAY.</span><br/>
                   You are truly... <span className="text-white bg-purple-600 px-2">IMMORTAL</span>.
               </p>

               <button onClick={() => window.location.reload()} className="text-sm text-gray-500 hover:text-white underline mt-8">
                   RESTART THE QUEST
               </button>
           </div>
      </div>
  );

  // Router Logic
  const renderStage = () => {
    switch(gameState.currentStage) {
        case Stage.PORTAL: return renderPortal();
        case Stage.ARCHIVE: return renderArchive();
        case Stage.MAP: return renderMap();
        case Stage.MEMORY_HALL: return renderHallOfMemories();
        case Stage.FOG_LAKE: return renderFogLake();
        case Stage.CAVE_DELUSION: return renderCave();
        case Stage.CASTLE_CONTROL: return renderCastle();
        case Stage.GAMER_ARENA: return renderArena();
        case Stage.TOWER: return renderTower();
        case Stage.FINAL_REALM: return renderFinalRealm();
        default: return renderPortal();
    }
  };

  return (
    <div className="antialiased text-gray-100 crt">
       {renderStage()}
       <div className="scanline"></div>
    </div>
  );
};

// Simple SVG for Castle background
const CastleSVG = () => (
    <svg viewBox="0 0 200 200" className="w-96 h-96 fill-current text-gray-800">
        <path d="M20,180 L20,80 L40,80 L40,100 L60,100 L60,60 L140,60 L140,100 L160,100 L160,80 L180,80 L180,180 Z" />
        <rect x="80" y="120" width="40" height="60" className="fill-black" />
        <rect x="30" y="90" width="10" height="20" className="fill-black" />
        <rect x="160" y="90" width="10" height="20" className="fill-black" />
    </svg>
);

export default App;