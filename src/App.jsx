import React, { useState } from 'react';
import GameEngine from './game/GameEngine';
import InstallPage from './game/InstallPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('Install');

  return (
    <div
      className="relative w-screen h-screen overflow-hidden text-foreground"
      style={{
        backgroundImage: 'url(/wallpaper.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div
        className="absolute top-5 right-5 z-50 flex p-1 bg-[#c0c0c0]"
        style={{
          boxShadow: 'inset 1px 1px 0px #dfdfdf, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #ffffff, inset -2px -2px 0px #808080'
        }}
      >
        {['Install', 'Play'].map(tab => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-6 py-1 text-sm font-bold text-black outline-none transition-none"
              style={{
                backgroundColor: '#c0c0c0',
                boxShadow: isActive
                  ? 'inset 2px 2px 0px #0a0a0a, inset -1px -1px 0px #ffffff, inset 3px 3px 0px #808080, inset -2px -2px 0px #dfdfdf'
                  : 'inset 1px 1px 0px #ffffff, inset -1px -1px 0px #0a0a0a, inset 2px 2px 0px #dfdfdf, inset -2px -2px 0px #808080',
                transform: isActive ? 'translate(1px, 1px)' : 'none'
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {activeTab === 'Play' ? (
        <GameEngine setActiveTab={setActiveTab} />
      ) : (
        <InstallPage setActiveTab={setActiveTab} />
      )}
    </div>
  );
}