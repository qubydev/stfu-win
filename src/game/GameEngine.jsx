import React, { useState, useEffect, useRef } from 'react';
import { GAME_CONFIG } from './constants';
import { generateWave } from './spawner';
import GameOverPopup from './GameOverPopup';
import { FaExclamationTriangle } from 'react-icons/fa';

export default function GameEngine({ setActiveTab }) {
    const [binX, setBinX] = useState(0);
    const [windowWidth, setWindowWidth] = useState(0);
    const [items, setItems] = useState([]);
    const [gameOverData, setGameOverData] = useState(null);
    const [score, setScore] = useState(0);
    const [showToast, setShowToast] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());

    const [isStartOpen, setIsStartOpen] = useState(false);

    const isDragging = useRef(false);
    const itemsRef = useRef([]);
    const binXRef = useRef(0);
    const requestRef = useRef();
    const speedMultiplier = useRef(1);
    const scoreRef = useRef(0);
    const lastTimeRef = useRef(0);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setShowToast(false), 5000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        setWindowWidth(window.innerWidth);
        const initialX = window.innerWidth / 2;
        setBinX(initialX);
        binXRef.current = initialX;

        const handleResize = () => {
            setWindowWidth(window.innerWidth);
            setBinX((prev) => {
                const newX = Math.max(GAME_CONFIG.binWidth / 2, Math.min(prev, window.innerWidth - GAME_CONFIG.binWidth / 2));
                binXRef.current = newX;
                return newX;
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            setBinX((prev) => {
                let newX = prev;
                if (e.key === 'ArrowLeft') {
                    newX = Math.max(GAME_CONFIG.binWidth / 2, prev - 50);
                } else if (e.key === 'ArrowRight') {
                    newX = Math.min(windowWidth - GAME_CONFIG.binWidth / 2, prev + 50);
                }
                binXRef.current = newX;
                return newX;
            });
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [windowWidth]);

    const handleMove = (clientX) => {
        const newX = Math.max(GAME_CONFIG.binWidth / 2, Math.min(clientX, windowWidth - GAME_CONFIG.binWidth / 2));
        setBinX(newX);
        binXRef.current = newX;
    };

    const handlePointerMove = (e) => {
        if (!isDragging.current) return;
        handleMove(e.clientX);
    };

    const gameLoop = (time) => {
        if (gameOverData || isStartOpen) return;

        if (lastTimeRef.current === 0) lastTimeRef.current = time;
        const deltaTime = time - lastTimeRef.current;
        lastTimeRef.current = time;

        if (deltaTime > 100) {
            requestRef.current = requestAnimationFrame(gameLoop);
            return;
        }

        speedMultiplier.current += GAME_CONFIG.speedIncrement;

        const highestItemY = itemsRef.current.length > 0
            ? Math.min(...itemsRef.current.map(i => i.y))
            : window.innerHeight;

        const safeVerticalGap = GAME_CONFIG.appSize * GAME_CONFIG.minVerticalGapMultiplier;

        if (highestItemY > safeVerticalGap) {
            const newWave = generateWave(window.innerWidth, speedMultiplier.current);
            itemsRef.current.push(...newWave);
        }

        let nextItems = [];
        let nextGameOverData = null;
        const timeScale = deltaTime / 16.66;

        itemsRef.current.forEach((item) => {
            item.y += item.speed * timeScale;
            item.rotation += item.rotationSpeed * timeScale;

            const binTop = window.innerHeight - 32 - GAME_CONFIG.binHeight + 40;
            const binLeft = binXRef.current - GAME_CONFIG.binWidth / 2;
            const binRight = binXRef.current + GAME_CONFIG.binWidth / 2;

            const isColliding =
                item.y + GAME_CONFIG.appSize > binTop &&
                item.x + GAME_CONFIG.appSize / 2 > binLeft &&
                item.x - GAME_CONFIG.appSize / 2 < binRight &&
                item.y < window.innerHeight;

            if (isColliding) {
                if (item.type === 'allowed') {
                    nextGameOverData = { reason: 'caught_allowed', appName: item.appName, appImg: item.img };
                } else {
                    scoreRef.current += 1;
                    setScore(scoreRef.current);
                }
            } else if (item.y > window.innerHeight) {
                if (item.type === 'trash') {
                    nextGameOverData = { reason: 'missed_trash', appName: item.appName, appImg: item.img };
                }
            } else {
                nextItems.push(item);
            }
        });

        if (nextGameOverData) {
            setGameOverData(nextGameOverData);
            return;
        }

        itemsRef.current = nextItems;
        setItems([...nextItems]);
        requestRef.current = requestAnimationFrame(gameLoop);
    };

    useEffect(() => {
        if (gameOverData || isStartOpen) {
            lastTimeRef.current = 0;
            return;
        }
        requestRef.current = requestAnimationFrame(gameLoop);
        return () => cancelAnimationFrame(requestRef.current);
    }, [gameOverData, isStartOpen]);

    const restartGame = () => {
        itemsRef.current = [];
        setItems([]);
        scoreRef.current = 0;
        setScore(0);
        setGameOverData(null);
        speedMultiplier.current = 1;
        lastTimeRef.current = 0;
    };

    return (
        <div
            className="absolute inset-0 w-full h-full overflow-hidden touch-none select-none"
            onMouseMove={handlePointerMove}
            onMouseUp={() => (isDragging.current = false)}
            onMouseLeave={() => (isDragging.current = false)}
            onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        >
            <div
                className="absolute top-5 left-5 z-20 flex flex-col bg-[#c0c0c0] p-[2px] min-w-[120px]"
                style={{
                    boxShadow: 'inset 1px 1px 0px #dfdfdf, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #ffffff, inset -2px -2px 0px #808080'
                }}
            >
                <div className="bg-[#000080] text-white px-2 py-0.5 flex justify-between items-center text-xs font-bold tracking-wide">
                    <span>Score.exe</span>
                </div>
                <div className="p-2 flex justify-center items-center">
                    <div
                        className="bg-white px-4 py-1 text-black font-bold text-lg w-full text-center"
                        style={{
                            boxShadow: 'inset 1px 1px 0px #0a0a0a, inset -1px -1px 0px #ffffff, inset 2px 2px 0px #808080, inset -2px -2px 0px #dfdfdf'
                        }}
                    >
                        {score}
                    </div>
                </div>
            </div>

            {items.map((item) => {
                const isTrash = item.type === 'trash';

                return (
                    <div
                        key={item.id}
                        className="rounded-2xl overflow-hidden border-2 border-border"
                        style={{
                            position: 'absolute',
                            top: `${item.y}px`,
                            left: `${item.x}px`,
                            width: `${GAME_CONFIG.appSize}px`,
                            height: `${GAME_CONFIG.appSize}px`,
                            boxShadow: '4px 4px 0px rgba(120, 120, 120, 0.4)',
                            transform: `translateX(-50%) rotate(${item.rotation}deg)`,
                            zIndex: 5
                        }}
                    >
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                backgroundImage: `url(${item.img})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundColor: 'var(--background)'
                            }}
                        />
                        {isTrash && (
                            <div className="absolute inset-0 bg-destructive/40 flex justify-center items-center animate-pulse">
                                <FaExclamationTriangle className="text-destructive w-1/2 h-1/2 drop-shadow-md" />
                            </div>
                        )}
                    </div>
                );
            })}

            <div
                onMouseDown={() => (isDragging.current = true)}
                onTouchStart={() => (isDragging.current = true)}
                style={{
                    position: 'absolute',
                    bottom: '32px',
                    left: `${binX}px`,
                    transform: 'translateX(-50%)',
                    width: `${GAME_CONFIG.binWidth}px`,
                    height: `${GAME_CONFIG.binHeight}px`,
                    backgroundImage: 'url(/trash-bin.png)',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    cursor: 'grab',
                    zIndex: 10
                }}
            />

            {showToast && (
                <div
                    className="absolute bottom-12 right-6 flex flex-col bg-[#c0c0c0] min-w-[220px] p-[2px] z-40 animate-bounce"
                    style={{
                        boxShadow: 'inset 1px 1px 0px #dfdfdf, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #ffffff, inset -2px -2px 0px #808080'
                    }}
                >
                    <div className="bg-[#000080] text-white px-2 py-0.5 flex justify-between items-center text-xs font-bold tracking-wide">
                        <span>Hint</span>
                        <button
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowToast(false);
                            }}
                            className="bg-[#c0c0c0] text-black w-3.5 h-3.5 flex justify-center items-center font-bold text-[8px] outline-none active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
                            style={{ boxShadow: 'inset 1px 1px 0px #ffffff, inset -1px -1px 0px #0a0a0a, inset -2px -2px 0px #808080' }}
                        >
                            X
                        </button>
                    </div>
                    <div className="p-3 text-black text-sm font-medium">
                        Drag or use arrows to move the bin.
                    </div>
                </div>
            )}

            {isStartOpen && (
                <div
                    className="absolute inset-0 z-[55]"
                    onPointerDown={() => setIsStartOpen(false)}
                />
            )}

            {isStartOpen && (
                <div
                    className="absolute bottom-8 left-0 z-[60] flex bg-[#c0c0c0] p-[2px] min-w-[220px]"
                    style={{
                        boxShadow: 'inset 1px 1px 0px #dfdfdf, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #ffffff, inset -2px -2px 0px #808080'
                    }}
                >
                    <div className="bg-gradient-to-t from-[#000080] to-[#1084d0] w-8 flex items-end justify-center pb-2">
                        <span className="text-white transform -rotate-90 origin-bottom whitespace-nowrap text-xs font-bold tracking-widest leading-none pb-4">
                            STFU Windows
                        </span>
                    </div>

                    <div className="flex flex-col flex-1 py-1 bg-[#c0c0c0] text-black">
                        <button
                            className="text-left px-3 py-2 hover:bg-[#000080] hover:text-white text-sm font-medium flex items-center gap-3 outline-none"
                            onClick={() => { setActiveTab('Install'); setIsStartOpen(false); }}
                        >
                            <span className="text-lg leading-none">💿</span>
                            <span className="underline decoration-transparent hover:decoration-white underline-offset-2">I</span>nstall
                        </button>

                        <button
                            className="text-left px-3 py-2 hover:bg-[#000080] hover:text-white text-sm font-medium flex items-center gap-3 outline-none"
                            onClick={() => { window.open('https://github.com/Raphire/Win11Debloat', '_blank'); setIsStartOpen(false); }}
                        >
                            <span className="text-lg leading-none">📁</span>
                            <span className="underline decoration-transparent hover:decoration-white underline-offset-2">G</span>itHub
                        </button>

                        <div className="h-[1px] bg-[#808080] my-1 mx-2 border-b border-white" />

                        <button
                            className="text-left px-3 py-2 hover:bg-[#000080] hover:text-white text-sm font-medium flex items-center gap-3 outline-none"
                            onClick={() => { window.open('https://buymeacoffee.com/your-link', '_blank'); setIsStartOpen(false); }}
                        >
                            <span className="text-lg leading-none">☕</span>
                            <span className="underline decoration-transparent hover:decoration-white underline-offset-2">S</span>upport
                        </button>
                    </div>
                </div>
            )}

            <div
                className="absolute bottom-0 left-0 w-full h-8 bg-[#c0c0c0] z-50 flex justify-between items-center p-[2px]"
                style={{
                    boxShadow: 'inset 1px 1px 0px #dfdfdf, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #ffffff, inset -2px -2px 0px #808080'
                }}
            >
                <button
                    onPointerDown={(e) => {
                        e.stopPropagation();
                        setIsStartOpen(!isStartOpen);
                    }}
                    className="flex items-center gap-1.5 px-2 h-full text-black text-sm font-bold outline-none"
                    style={{
                        boxShadow: isStartOpen
                            ? 'inset 2px 2px 0px #0a0a0a, inset -1px -1px 0px #ffffff, inset 3px 3px 0px #808080, inset -2px -2px 0px #dfdfdf'
                            : 'inset 1px 1px 0px #ffffff, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #dfdfdf, inset -2px -2px 0px #808080',
                        transform: isStartOpen ? 'translate(1px, 1px)' : 'none'
                    }}
                >
                    <div className="w-4 h-4 grid grid-cols-2 gap-[1px]">
                        <div className="bg-[#f03020]"></div>
                        <div className="bg-[#108020]"></div>
                        <div className="bg-[#0070e0]"></div>
                        <div className="bg-[#f0c000]"></div>
                    </div>
                    Start
                </button>

                <div
                    className="flex items-center px-3 h-full text-black text-xs font-medium cursor-default"
                    style={{
                        boxShadow: 'inset 1px 1px 0px #0a0a0a, inset -1px -1px 0px #ffffff, inset 2px 2px 0px #808080, inset -2px -2px 0px #dfdfdf'
                    }}
                >
                    {currentTime.toLocaleDateString()} {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>

            {gameOverData && (
                <GameOverPopup
                    score={score}
                    reason={gameOverData.reason}
                    appName={gameOverData.appName}
                    appImg={gameOverData.appImg}
                    onRestart={restartGame}
                />
            )}
        </div>
    );
}