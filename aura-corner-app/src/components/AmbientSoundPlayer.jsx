import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, CloudRain, Waves, Flame, Sparkles } from 'lucide-react';

export default function AmbientSoundPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [soundType, setSoundType] = useState('rain'); // 'rain', 'waves', 'fire', 'chimes'
  const [volume, setVolume] = useState(0.3);
  const [showMenu, setShowMenu] = useState(false);

  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const soundNodesRef = useRef([]);

  const sounds = [
    { id: 'rain', label: 'Gentle Rain', icon: CloudRain },
    { id: 'waves', label: 'Ocean Waves', icon: Waves },
    { id: 'fire', label: 'Cozy Fireplace', icon: Flame },
    { id: 'chimes', label: 'Cosmic Chimes', icon: Sparkles }
  ];

  // Initialize Web Audio API
  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
      masterGainRef.current = audioCtxRef.current.createGain();
      masterGainRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
      masterGainRef.current.connect(audioCtxRef.current.destination);
    }
  };

  const stopCurrentSound = () => {
    soundNodesRef.current.forEach((node) => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {
        // ignore already stopped nodes
      }
    });
    soundNodesRef.current = [];
  };

  const startSound = (type) => {
    initAudio();
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    stopCurrentSound();

    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;

    if (type === 'rain') {
      // Pink/White noise generator for rain
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1000, ctx.currentTime);

      noiseSource.connect(filter);
      filter.connect(master);
      noiseSource.start();
      soundNodesRef.current.push(noiseSource);

    } else if (type === 'waves') {
      // Modulated noise for ocean waves
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(300, ctx.currentTime);

      // LFO to modulate volume/cutoff for wave swell
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // 8-second wave swell cycle
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(400, ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      noiseSource.connect(filter);
      filter.connect(master);

      noiseSource.start();
      lfo.start();
      soundNodesRef.current.push(noiseSource, lfo);

    } else if (type === 'fire') {
      // Low rumble + crackle pops
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const isCrackle = Math.random() > 0.995;
        data[i] = isCrackle ? (Math.random() * 2 - 1) * 2 : (Math.random() * 2 - 1) * 0.1;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(400, ctx.currentTime);

      noiseSource.connect(filter);
      filter.connect(master);
      noiseSource.start();
      soundNodesRef.current.push(noiseSource);

    } else if (type === 'chimes') {
      // Soft pentatonic bell synthesizer
      const frequencies = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33];
      const timer = setInterval(() => {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') return;
        const freq = frequencies[Math.floor(Math.random() * frequencies.length)];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);

        osc.connect(gain);
        gain.connect(master);

        osc.start();
        osc.stop(ctx.currentTime + 2.6);
      }, 1200);

      soundNodesRef.current.push({ stop: () => clearInterval(timer) });
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopCurrentSound();
      setIsPlaying(false);
    } else {
      startSound(soundType);
      setIsPlaying(true);
    }
  };

  const handleSelectSound = (id) => {
    setSoundType(id);
    if (isPlaying) {
      startSound(id);
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime(val, audioCtxRef.current.currentTime);
    }
  };

  useEffect(() => {
    return () => {
      stopCurrentSound();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const CurrentIcon = sounds.find((s) => s.id === soundType)?.icon || Music;

  return (
    <div style={{ position: 'relative' }}>
      <button
        className="icon-btn"
        onClick={() => setShowMenu(!showMenu)}
        title="Ambient Soundscapes"
        style={{
          background: isPlaying ? 'var(--accent-light)' : 'rgba(255,255,255,0.08)',
          borderColor: isPlaying ? 'var(--accent-color)' : 'rgba(255,255,255,0.15)',
          color: isPlaying ? 'var(--accent-color)' : 'var(--text-primary)'
        }}
      >
        <CurrentIcon size={20} className={isPlaying ? 'animate-spin-slow' : ''} />
      </button>

      {showMenu && (
        <div
          className="glass-panel"
          style={{
            position: 'absolute',
            top: '50px',
            right: '0',
            width: '240px',
            padding: '16px',
            zIndex: 100,
            borderRadius: '18px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
              Ambient Atmosphere
            </span>
            <button
              onClick={togglePlay}
              style={{
                background: isPlaying ? 'var(--accent-color)' : 'rgba(255,255,255,0.15)',
                border: 'none',
                color: '#fff',
                padding: '6px 12px',
                borderRadius: '10px',
                fontSize: '0.8rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              {isPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
            {sounds.map((s) => {
              const IconComp = s.icon;
              const isSelected = soundType === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => handleSelectSound(s.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: isSelected ? '1px solid var(--accent-color)' : '1px solid transparent',
                    background: isSelected ? 'var(--accent-light)' : 'rgba(255,255,255,0.04)',
                    color: isSelected ? 'var(--accent-color)' : 'var(--text-secondary)',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <IconComp size={16} />
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
              <span>Volume</span>
              <span>{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              style={{
                width: '100%',
                accentColor: 'var(--accent-color)',
                cursor: 'pointer'
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
