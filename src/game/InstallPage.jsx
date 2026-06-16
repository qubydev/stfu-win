import React, { useState, useEffect } from 'react';

export default function InstallPage({ setActiveTab }) {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [isStartOpen, setIsStartOpen] = useState(false);
    const [showInfo, setShowInfo] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden touch-none select-none">
            <div className="absolute inset-0 w-full h-[calc(100%-32px)] flex justify-center items-center p-4 sm:p-8 z-10">
                <div
                    className="flex flex-col bg-[#c0c0c0] max-w-3xl w-full h-full max-h-[800px] p-[2px]"
                    style={{
                        boxShadow: 'inset 1px 1px 0px #dfdfdf, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #ffffff, inset -2px -2px 0px #808080'
                    }}
                >
                    <div className="bg-[#000080] text-white px-2 py-1 flex justify-between items-center text-sm font-bold tracking-wide shrink-0">
                        <span>Setup - STFU Windows</span>
                    </div>

                    <div className="p-4 sm:p-6 text-black flex flex-col flex-1 min-h-0">
                        <h1 className="text-3xl font-black mb-1 shrink-0">STFU Windows</h1>
                        <h2 className="text-sm font-bold text-gray-700 mb-4 border-b border-gray-400 pb-2 shadow-[0_1px_0_white] shrink-0">
                            Powered by{' '}
                            <span
                                onClick={() => setShowInfo(true)}
                                className="text-blue-700 underline cursor-pointer hover:text-blue-500 active:text-red-600"
                            >
                                Win11Debloat
                            </span>
                        </h2>

                        <div
                            className="bg-white p-4 sm:p-6 mb-4 flex-1 overflow-y-auto text-base leading-relaxed"
                            style={{ boxShadow: 'inset 2px 2px 0px #808080, inset -1px -1px 0px #ffffff, inset 1px 1px 0px #0a0a0a, inset -2px -2px 0px #dfdfdf' }}
                        >
                            <h3 className="font-bold text-lg mb-2">About the Tool</h3>
                            <p className="mb-6">
                                STFU Windows is a frontend for Win11Debloat, a simple, easy-to-use PowerShell script designed to remove pre-installed bloatware apps, disable telemetry, and declutter the Windows experience. It strictly avoids breaking core functionality while giving you your system resources back.
                            </p>

                            <h3 className="font-bold text-lg mb-2">Core Features</h3>
                            <ul className="list-disc pl-5 mb-6 space-y-1">
                                <li>Removes telemetry, tracking, and intrusive system ads.</li>
                                <li>Uninstalls unnecessary pre-installed apps safely.</li>
                                <li>Disables Bing web search in the Start Menu.</li>
                                <li>Restores the classic Windows 10 style right-click context menu.</li>
                                <li>Hides unwanted taskbar items and declutters the File Explorer.</li>
                            </ul>

                            <h3 className="font-bold text-lg mb-2">Installation Guide</h3>
                            <ol className="list-decimal pl-5 mb-6 space-y-1">
                                <li>Click the <strong>Download</strong> button below to open the official repository releases.</li>
                                <li>Download and extract the latest <code>.zip</code> file to a folder on your PC.</li>
                                <li>Double-click the <code>Run.bat</code> file.</li>
                                <li>Accept the UAC prompt (Administrator privileges are required to modify system settings).</li>
                                <li>Select your desired debloat options from the on-screen menu.</li>
                            </ol>
                        </div>

                        <div
                            className="flex justify-end pt-4 mt-2 shrink-0"
                            style={{ borderTop: '2px solid #808080', borderBottom: '1px solid #dfdfdf', boxShadow: '0 -1px 0 #ffffff' }}
                        >
                            <button
                                onClick={() => window.open('https://github.com/Raphire/Win11Debloat/releases', '_blank')}
                                className="px-8 py-1.5 bg-[#c0c0c0] text-black text-sm font-bold outline-none active:translate-x-[1px] active:translate-y-[1px]"
                                style={{ boxShadow: 'inset 1px 1px 0px #ffffff, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #dfdfdf, inset -2px -2px 0px #808080' }}
                            >
                                Download
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {showInfo && (
                <div className="absolute inset-0 z-[70] flex justify-center items-center bg-black/20">
                    <div
                        className="flex flex-col bg-[#c0c0c0] min-w-[320px] max-w-sm p-[2px]"
                        style={{
                            boxShadow: 'inset 1px 1px 0px #dfdfdf, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #ffffff, inset -2px -2px 0px #808080'
                        }}
                    >
                        <div className="bg-[#000080] text-white px-2 py-1 flex justify-between items-center text-sm font-bold tracking-wide">
                            <span>About Win11Debloat</span>
                            <button
                                onClick={() => setShowInfo(false)}
                                className="bg-[#c0c0c0] text-black w-4 h-4 flex justify-center items-center font-bold text-[10px] outline-none active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
                                style={{ boxShadow: 'inset 1px 1px 0px #ffffff, inset -1px -1px 0px #0a0a0a, inset -2px -2px 0px #808080' }}
                            >
                                X
                            </button>
                        </div>
                        <div className="p-5 text-black text-sm flex flex-col gap-4">
                            <div className="flex items-center gap-4">
                                <div className="text-4xl">ℹ️</div>
                                <div>
                                    <div className="font-bold text-base">Win11Debloat</div>
                                    <div className="text-xs font-semibold text-gray-700">By Raphire</div>
                                </div>
                            </div>
                            <p className="font-medium leading-relaxed">
                                A simple, easy-to-use PowerShell script to remove bloatware apps and disable telemetry in Windows 11.
                            </p>
                            <div
                                className="bg-white p-2 text-xs flex items-center overflow-x-auto whitespace-nowrap"
                                style={{ boxShadow: 'inset 2px 2px 0px #808080, inset -1px -1px 0px #ffffff, inset 1px 1px 0px #0a0a0a, inset -2px -2px 0px #dfdfdf' }}
                            >
                                <a href="https://github.com/Raphire/Win11Debloat" target="_blank" rel="noreferrer" className="text-blue-700 underline outline-none">
                                    https://github.com/Raphire/Win11Debloat
                                </a>
                            </div>
                            <div className="flex justify-center mt-2">
                                <button
                                    onClick={() => setShowInfo(false)}
                                    className="px-8 py-1.5 bg-[#c0c0c0] text-black font-bold outline-none active:translate-x-[1px] active:translate-y-[1px]"
                                    style={{ boxShadow: 'inset 1px 1px 0px #ffffff, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #dfdfdf, inset -2px -2px 0px #808080' }}
                                >
                                    OK
                                </button>
                            </div>
                        </div>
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
                            onClick={() => { setActiveTab('Play'); setIsStartOpen(false); }}
                        >
                            <span className="text-lg leading-none">🎮</span>
                            <span className="underline decoration-transparent hover:decoration-white underline-offset-2">P</span>lay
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
        </div>
    );
}