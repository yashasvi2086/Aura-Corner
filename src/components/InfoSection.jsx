import React from 'react';
import { Info, Sparkles, Shield, Heart, Palette, Lock, Volume2 } from 'lucide-react';

export default function InfoSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '850px' }}>
      {/* Header Card */}
      <div className="glass-panel" style={{ padding: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <Sparkles size={28} color="var(--accent-color)" />
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)' }}>
            Welcome to Aura Corner ✨
          </h2>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
          Aura Corner is your personal whimsical space created for productivity, secret reflection, photo memories, and daily inspiration.
        </p>
      </div>

      {/* Feature Guide Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '14px' }}>
        <div className="glass-panel" style={{ padding: '16px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--accent-color)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Lock size={16} /> PIN Security
          </h4>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            Your Secret Diary is protected by a 4-digit PIN lock (Default: 1234). You can customize your PIN code anytime in diary settings.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '16px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--accent-color)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Palette size={16} /> 10 Aesthetic Themes
          </h4>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            Switch instantly between Studio Ghibli, Underwater Realm, Nature Botanical, Sweet Dessert, Vaporwave, Sakura, Cosmic, and Matcha themes!
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '16px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--accent-color)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Volume2 size={16} /> Ambient Soundscapes
          </h4>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            Synthetic Web Audio relaxing sounds (Gentle Rain, Ocean Waves, Cozy Fireplace, Cosmic Chimes) to boost focus and tranquility.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '16px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--accent-color)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Shield size={16} /> Private & Persistent
          </h4>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            All your tasks, diary entries, quotes, and photo notes stay 100% private and stored locally inside your browser's LocalStorage.
          </p>
        </div>
      </div>
    </div>
  );
}
