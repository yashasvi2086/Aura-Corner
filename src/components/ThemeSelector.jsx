import React, { useState } from 'react';
import { Palette, Check } from 'lucide-react';

export default function ThemeSelector({ currentTheme, setTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  const themes = [
    { id: 'ghibli', name: 'Studio Ghibli', color1: '#34d399', color2: '#38bdf8', desc: 'Anime meadow green & sky blue' },
    { id: 'underwater', name: 'Underwater Realm', color1: '#0284c7', color2: '#06b6d4', desc: 'Abyssal ocean & cyan glow' },
    { id: 'nature', name: 'Nature Botanical', color1: '#a3e635', color2: '#eab308', desc: 'Forest emerald & sunlight' },
    { id: 'dessert', name: 'Sweet Dessert', color1: '#f472b6', color2: '#c084fc', desc: 'Pastel strawberry & cream' },
    { id: 'vaporwave', name: 'Vaporwave Sunset', color1: '#ec4899', color2: '#06b6d4', desc: 'Neon magenta & cyan haze' },
    { id: 'cosmic', name: 'Cosmic Starlight', color1: '#6366f1', color2: '#ec4899', desc: 'Deep indigo & neon pink' },
    { id: 'sakura', name: 'Sakura Sunset', color1: '#fb7185', color2: '#f43f5e', desc: 'Peach & rose gold' },
    { id: 'matcha', name: 'Matcha Zen', color1: '#10b981', color2: '#34d399', desc: 'Mint & sage green' },
    { id: 'cyber', name: 'Cyber Lavender', color1: '#a855f7', color2: '#38bdf8', desc: 'Pastel violet & cyan' },
    { id: 'midnight', name: 'Midnight Obsidian', color1: '#3f3f46', color2: '#f43f5e', desc: 'Velvet dark mode' }
  ];

  return (
    <div style={{ position: 'relative' }}>
      <button
        className="icon-btn"
        onClick={() => setIsOpen(!isOpen)}
        title="Choose Aesthetic Theme"
      >
        <Palette size={20} />
      </button>

      {isOpen && (
        <div
          className="glass-panel"
          style={{
            position: 'absolute',
            top: '50px',
            right: '0',
            width: '280px',
            padding: '16px',
            zIndex: 100,
            borderRadius: '18px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}
        >
          <div style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            Choose Whimsical Theme
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {themes.map((t) => {
              const isSelected = currentTheme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id);
                    setIsOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: '12px',
                    border: isSelected ? '1px solid var(--accent-color)' : '1px solid transparent',
                    background: isSelected ? 'var(--accent-light)' : 'rgba(255,255,255,0.04)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${t.color1}, ${t.color2})`,
                        boxShadow: `0 2px 8px ${t.color1}80`
                      }}
                    />
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                        {t.name}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {t.desc}
                      </div>
                    </div>
                  </div>
                  {isSelected && <Check size={16} color="var(--accent-color)" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
