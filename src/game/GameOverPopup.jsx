import React from 'react';

export default function GameOverPopup({ score, reason, appName, appImg, onRestart }) {
    const isTrashMissed = reason === 'missed_trash';

    return (
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center z-50">
            <div
                className="flex flex-col bg-[#c0c0c0] min-w-[350px] p-[2px]"
                style={{
                    boxShadow: 'inset 1px 1px 0px #dfdfdf, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #ffffff, inset -2px -2px 0px #808080'
                }}
            >
                <div className="bg-[#000080] text-white px-2 py-1 flex justify-between items-center text-sm font-bold tracking-wide">
                    <span>System Error</span>
                    <button
                        onClick={onRestart}
                        className="bg-[#c0c0c0] text-black w-4 h-4 flex justify-center items-center font-bold text-[10px] active:translate-x-[1px] active:translate-y-[1px]"
                        style={{ boxShadow: 'inset 1px 1px 0px #ffffff, inset -1px -1px 0px #0a0a0a, inset -2px -2px 0px #808080' }}
                    >
                        X
                    </button>
                </div>

                <div className="p-6 flex flex-col items-center">
                    <div className="flex items-center w-full mb-6 gap-4">
                        <div
                            className="w-12 h-12 shrink-0 bg-white p-1 flex justify-center items-center"
                            style={{ boxShadow: 'inset 1px 1px 0px #0a0a0a, inset -1px -1px 0px #ffffff, inset 2px 2px 0px #808080, inset -2px -2px 0px #dfdfdf' }}
                        >
                            <img src={appImg} alt={appName} className="w-full h-full object-contain" />
                        </div>
                        <div className="text-black text-sm leading-relaxed">
                            <p className="font-bold">Warning</p>
                            {isTrashMissed ? (
                                <p>A trash app named <strong>{appName}</strong> got installed on your system.</p>
                            ) : (
                                <p>An innocent app named <strong>{appName}</strong> got uninstalled from your system.</p>
                            )}
                            <p className="mt-3">Final Score: {score}</p>
                        </div>
                    </div>
                    <button
                        onClick={onRestart}
                        className="px-8 py-1.5 bg-[#c0c0c0] text-black text-sm outline-none active:translate-x-[1px] active:translate-y-[1px]"
                        style={{ boxShadow: 'inset 1px 1px 0px #ffffff, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #dfdfdf, inset -2px -2px 0px #808080' }}
                    >
                        {isTrashMissed ? 'Uninstall' : 'Restore'}
                    </button>
                </div>
            </div>
        </div>
    );
}