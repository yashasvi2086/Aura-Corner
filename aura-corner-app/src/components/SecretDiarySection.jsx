import React, { useState } from 'react';
import { Lock, KeyRound, Plus, Search, Trash2, Edit3, Sparkles, BookOpen, Bold, Italic, Underline, Sliders, Image as ImageIcon, X } from 'lucide-react';

export default function SecretDiarySection({ diaryEntries, setDiaryEntries, pinCode, setPinCode, isLocked, setIsLocked }) {
  const [inputPin, setInputPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [isSettingPin, setIsSettingPin] = useState(false);
  const [newPin, setNewPin] = useState('');

  // Entry Editor State
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [entryTitle, setEntryTitle] = useState('');
  const [entryBody, setEntryBody] = useState('');
  const [entryMood, setEntryMood] = useState('✨ Radiant');
  const [selectedStickers, setSelectedStickers] = useState(['⭐', '🎀']);
  const [useHandwritingFont, setUseHandwritingFont] = useState(true);

  // New Formatting State (User requested: bold, italic, underline, font size, Google Keep style background images)
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [fontSize, setFontSize] = useState(22);
  const [noteBg, setNoteBg] = useState('glass');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMoodFilter, setSelectedMoodFilter] = useState('All');

  const moods = [
    { label: '✨ Radiant', icon: '✨' },
    { label: '☕ Cozy', icon: '☕' },
    { label: '🌙 Melancholy', icon: '🌙' },
    { label: '🌸 Peaceful', icon: '🌸' },
    { label: '⚡ Inspired', icon: '⚡' },
    { label: '🪐 Dreamy', icon: '🪐' }
  ];

  const availableStickers = ['⭐', '🎀', '🧸', '🔮', '🎨', '🍀', '☁️', '🕯️', '💌', '🌸', '🍩', '🦋'];

  // Google Keep Style Note Background options
  const noteBgPresets = [
    { id: 'glass', label: '✨ Glass Default', style: 'rgba(255, 255, 255, 0.05)', border: 'rgba(255,255,255,0.1)' },
    { id: 'cherry', label: '🌸 Cherry Blossom', style: 'linear-gradient(135deg, rgba(251, 113, 133, 0.25) 0%, rgba(244, 63, 94, 0.2) 100%)', border: 'rgba(251, 113, 133, 0.35)' },
    { id: 'cafe', label: '☕ Cozy Amber', style: 'linear-gradient(135deg, rgba(245, 158, 11, 0.25) 0%, rgba(180, 83, 9, 0.25) 100%)', border: 'rgba(245, 158, 11, 0.35)' },
    { id: 'night', label: '🌌 Midnight Sky', style: 'linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(168, 85, 247, 0.25) 100%)', border: 'rgba(168, 85, 247, 0.35)' },
    { id: 'parchment', label: '📜 Antique Paper', style: 'linear-gradient(135deg, rgba(217, 119, 6, 0.2) 0%, rgba(245, 208, 138, 0.15) 100%)', border: 'rgba(245, 208, 138, 0.3)' },
    { id: 'cloud', label: '☁️ Sunset Cloud', style: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)', border: 'rgba(56, 189, 248, 0.35)' },
    { id: 'mint', label: '🍃 Matcha Zen', style: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(52, 211, 153, 0.2) 100%)', border: 'rgba(52, 211, 153, 0.35)' }
  ];

  // Handle PIN unlock attempt
  const handleUnlock = (e) => {
    e.preventDefault();
    if (inputPin === pinCode) {
      setIsLocked(false);
      setInputPin('');
      setPinError('');
    } else {
      setPinError('Incorrect 4-digit PIN. Please try again!');
      setInputPin('');
    }
  };

  const handleKeypadPress = (num) => {
    if (inputPin.length < 4) {
      const nextPin = inputPin + num;
      setInputPin(nextPin);
      if (nextPin.length === 4) {
        if (nextPin === pinCode) {
          setIsLocked(false);
          setInputPin('');
          setPinError('');
        } else {
          setPinError('Incorrect 4-digit PIN. Try again!');
          setInputPin('');
        }
      }
    }
  };

  const handleSavePin = (e) => {
    e.preventDefault();
    if (newPin.length === 4) {
      setPinCode(newPin);
      setIsSettingPin(false);
      setNewPin('');
      alert('Secret PIN code successfully updated!');
    } else {
      alert('PIN must be exactly 4 digits');
    }
  };

  const toggleSticker = (sticker) => {
    if (selectedStickers.includes(sticker)) {
      setSelectedStickers(selectedStickers.filter((s) => s !== sticker));
    } else {
      setSelectedStickers([...selectedStickers, sticker]);
    }
  };

  const handleSaveEntry = (e) => {
    e.preventDefault();
    if (!entryTitle.trim() || !entryBody.trim()) return;

    if (editingId) {
      setDiaryEntries((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                title: entryTitle,
                body: entryBody,
                mood: entryMood,
                stickers: selectedStickers,
                useHandwritingFont,
                isBold,
                isItalic,
                isUnderline,
                fontSize,
                noteBg,
                updatedAt: new Date().toISOString()
              }
            : item
        )
      );
    } else {
      const newEntry = {
        id: Date.now().toString(),
        title: entryTitle,
        body: entryBody,
        mood: entryMood,
        stickers: selectedStickers,
        useHandwritingFont,
        isBold,
        isItalic,
        isUnderline,
        fontSize,
        noteBg,
        date: new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
        createdAt: new Date().toISOString()
      };
      setDiaryEntries([newEntry, ...diaryEntries]);
    }

    // Reset Form
    setEntryTitle('');
    setEntryBody('');
    setEditingId(null);
    setIsEditorOpen(false);
  };

  const handleEditEntry = (entry) => {
    setEditingId(entry.id);
    setEntryTitle(entry.title);
    setEntryBody(entry.body);
    setEntryMood(entry.mood);
    setSelectedStickers(entry.stickers || []);
    setUseHandwritingFont(entry.useHandwritingFont !== false);
    setIsBold(entry.isBold || false);
    setIsItalic(entry.isItalic || false);
    setIsUnderline(entry.isUnderline || false);
    setFontSize(entry.fontSize || (entry.useHandwritingFont !== false ? 22 : 16));
    setNoteBg(entry.noteBg || 'glass');
    setIsEditorOpen(true);
  };

  const handleDeleteEntry = (id) => {
    if (window.confirm('Are you sure you want to delete this secret diary entry?')) {
      setDiaryEntries(diaryEntries.filter((e) => e.id !== id));
    }
  };

  // Filtered Entries
  const filteredEntries = diaryEntries.filter((entry) => {
    const matchesSearch =
      entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.body.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMood = selectedMoodFilter === 'All' ? true : entry.mood === selectedMoodFilter;

    return matchesSearch && matchesMood;
  });

  // LOCKED STATE RENDER
  if (isLocked) {
    return (
      <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center', maxWidth: '420px', margin: '0 auto' }}>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'var(--accent-light)',
            color: 'var(--accent-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.2rem auto',
            boxShadow: '0 0 20px var(--accent-glow)'
          }}
        >
          <Lock size={32} />
        </div>

        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.4rem', color: 'var(--text-primary)' }}>
          Secret Diary Locked 🔒
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Enter your 4-digit PIN code to access your personal journal entries.
        </p>

        {/* PIN Dots Indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '1.5rem' }}>
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              style={{
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                border: '2px solid var(--accent-color)',
                background: inputPin.length > idx ? 'var(--accent-color)' : 'transparent',
                transition: 'all 0.2s ease',
                boxShadow: inputPin.length > idx ? '0 0 10px var(--accent-glow)' : 'none'
              }}
            />
          ))}
        </div>

        {pinError && (
          <p style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '600', marginBottom: '1rem' }}>
            {pinError}
          </p>
        )}

        {/* Aesthetic Numeric Keypad */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', maxWidth: '240px', margin: '0 auto 1.5rem auto' }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'Clear', 0, '⌫'].map((btn) => (
            <button
              key={btn}
              onClick={() => {
                if (btn === 'Clear') setInputPin('');
                else if (btn === '⌫') setInputPin(inputPin.slice(0, -1));
                else handleKeypadPress(btn.toString());
              }}
              style={{
                padding: '14px',
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(255,255,255,0.06)',
                color: 'var(--text-primary)',
                fontSize: typeof btn === 'number' ? '1.2rem' : '0.8rem',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              className="hover-lift"
            >
              {btn}
            </button>
          ))}
        </div>

        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Default PIN is <strong>1234</strong> (You can customize it anytime once unlocked).
        </p>
      </div>
    );
  }

  // UNLOCKED DIARY CONTENT
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Controls Bar */}
      <div className="glass-panel" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={24} style={{ color: 'var(--accent-color)' }} /> Secret Diary & Notes
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Your cozy private sanctuary in Aura Corner for thoughts, notes & memories.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setIsSettingPin(true)}
              className="icon-btn"
              title="Change Secret PIN"
            >
              <KeyRound size={18} />
            </button>

            <button
              onClick={() => setIsLocked(true)}
              style={{
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#fca5a5',
                padding: '8px 14px',
                borderRadius: '12px',
                fontSize: '0.82rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Lock size={14} /> Lock Diary
            </button>

            <button
              onClick={() => {
                setEditingId(null);
                setEntryTitle('');
                setEntryBody('');
                setEntryMood('✨ Radiant');
                setSelectedStickers(['⭐', '🎀']);
                setIsBold(false);
                setIsItalic(false);
                setIsUnderline(false);
                setFontSize(22);
                setNoteBg('glass');
                setIsEditorOpen(true);
              }}
              style={{
                background: 'var(--header-gradient)',
                border: 'none',
                color: '#ffffff',
                padding: '8px 16px',
                borderRadius: '12px',
                fontSize: '0.85rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 14px var(--accent-glow)'
              }}
            >
              <Plus size={16} /> New Entry
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px', alignItems: 'center' }}>
          <div style={{ flex: '1 1 200px', position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search entries & notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px 8px 36px',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(0,0,0,0.2)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '6px', overflowX: 'auto' }}>
            <button
              onClick={() => setSelectedMoodFilter('All')}
              style={{
                padding: '4px 10px',
                borderRadius: '16px',
                border: 'none',
                background: selectedMoodFilter === 'All' ? 'var(--accent-color)' : 'rgba(0,0,0,0.2)',
                color: '#fff',
                fontSize: '0.75rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              All Moods
            </button>
            {moods.map((m) => (
              <button
                key={m.label}
                onClick={() => setSelectedMoodFilter(m.label)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '16px',
                  border: 'none',
                  background: selectedMoodFilter === m.label ? 'var(--accent-light)' : 'rgba(0,0,0,0.2)',
                  color: selectedMoodFilter === m.label ? 'var(--accent-color)' : 'var(--text-secondary)',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Diary Entries List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {filteredEntries.length === 0 ? (
          <div className="glass-panel" style={{ padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Sparkles size={40} style={{ margin: '0 auto 12px auto', opacity: 0.5, color: 'var(--accent-color)' }} />
            <p style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '4px' }}>Your secret diary is empty</p>
            <p style={{ fontSize: '0.85rem' }}>Click "+ New Entry" above to write down your first secret thought.</p>
          </div>
        ) : (
          filteredEntries.map((entry) => {
            const bgPreset = noteBgPresets.find((p) => p.id === entry.noteBg) || noteBgPresets[0];

            return (
              <div
                key={entry.id}
                className="glass-panel"
                style={{
                  padding: '1.4rem 1.6rem',
                  position: 'relative',
                  background: bgPreset.style,
                  borderColor: bgPreset.border,
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '10px', background: 'var(--accent-light)', color: 'var(--accent-color)', fontWeight: '700' }}>
                        {entry.mood}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {entry.date}
                      </span>
                      <span style={{ fontSize: '0.7rem', padding: '2px 6px', borderRadius: '8px', background: 'rgba(255,255,255,0.08)', color: 'var(--text-secondary)' }}>
                        {bgPreset.label}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                      {entry.title}
                    </h3>
                  </div>

                  {/* Edit & Delete Action Buttons */}
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      onClick={() => handleEditEntry(entry)}
                      style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}
                      title="Edit Entry"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteEntry(entry.id)}
                      style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                      title="Delete Entry"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Formatted Body Text */}
                <p
                  style={{
                    fontFamily: entry.useHandwritingFont !== false ? 'var(--font-handwriting)' : 'var(--font-body)',
                    fontSize: `${entry.fontSize || (entry.useHandwritingFont !== false ? 22 : 16)}px`,
                    fontWeight: entry.isBold ? '700' : 'normal',
                    fontStyle: entry.isItalic ? 'italic' : 'normal',
                    textDecoration: entry.isUnderline ? 'underline' : 'none',
                    lineHeight: '1.5',
                    color: 'var(--text-primary)',
                    marginBottom: '12px',
                    whiteSpace: 'pre-wrap',
                    textShadow: '0 1px 3px rgba(0,0,0,0.3)'
                  }}
                >
                  {entry.body}
                </p>

                {/* Stickers Attached */}
                {entry.stickers && entry.stickers.length > 0 && (
                  <div style={{ display: 'flex', gap: '6px', fontSize: '1.3rem' }}>
                    {entry.stickers.map((st, i) => (
                      <span key={i} title="Diary Sticker">{st}</span>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Editor Modal */}
      {isEditorOpen && (
        <div className="modal-overlay" onClick={() => setIsEditorOpen(false)}>
          <div
            className="modal-content glass-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'var(--app-bg)', maxWidth: '620px', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                {editingId ? 'Edit Journal Entry' : '✨ Write Secret Diary Entry'}
              </h3>
              <button
                onClick={() => setIsEditorOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveEntry} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Entry Title
                </label>
                <input
                  type="text"
                  placeholder="Today's mood title..."
                  value={entryTitle}
                  onChange={(e) => setEntryTitle(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(0,0,0,0.3)',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Mood & Font Toggle Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Current Mood
                  </label>
                  <select
                    value={entryMood}
                    onChange={(e) => setEntryMood(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '12px',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(15,12,35,0.9)',
                      color: 'var(--text-primary)',
                      fontSize: '0.85rem',
                      outline: 'none'
                    }}
                  >
                    {moods.map((m) => (
                      <option key={m.label} value={m.label}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Typography Style
                  </label>
                  <button
                    type="button"
                    onClick={() => setUseHandwritingFont(!useHandwritingFont)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '12px',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: useHandwritingFont ? 'var(--accent-light)' : 'rgba(0,0,0,0.3)',
                      color: useHandwritingFont ? 'var(--accent-color)' : 'var(--text-secondary)',
                      fontSize: '0.85rem',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    {useHandwritingFont ? '✍️ Whimsical Cursive' : '🔤 Clean Modern Sans'}
                  </button>
                </div>
              </div>

              {/* Note Background Theme Selector (Google Keep style) */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ImageIcon size={14} color="var(--accent-color)" /> Note Background Theme (Google Keep style)
                </label>
                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
                  {noteBgPresets.map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => setNoteBg(bg.id)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '10px',
                        border: noteBg === bg.id ? '2px solid var(--accent-color)' : '1px solid rgba(255,255,255,0.15)',
                        background: bg.style,
                        color: noteBg === bg.id ? '#fff' : 'var(--text-secondary)',
                        fontSize: '0.78rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {bg.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Formatting Controls Bar: Bold, Italic, Underline & Font Size Slider */}
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '10px 14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setIsBold(!isBold)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '8px',
                      border: 'none',
                      background: isBold ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)',
                      color: isBold ? '#fff' : 'var(--text-secondary)',
                      cursor: 'pointer'
                    }}
                    title="Bold Text"
                  >
                    <Bold size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsItalic(!isItalic)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '8px',
                      border: 'none',
                      background: isItalic ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)',
                      color: isItalic ? '#fff' : 'var(--text-secondary)',
                      cursor: 'pointer'
                    }}
                    title="Italic Text"
                  >
                    <Italic size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsUnderline(!isUnderline)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '8px',
                      border: 'none',
                      background: isUnderline ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)',
                      color: isUnderline ? '#fff' : 'var(--text-secondary)',
                      cursor: 'pointer'
                    }}
                    title="Underline Text"
                  >
                    <Underline size={16} />
                  </button>
                </div>

                {/* Font Size Slider */}
                <div style={{ flex: 1, minWidth: '180px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Sliders size={16} color="var(--text-muted)" />
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
                    Size ({fontSize}px)
                  </span>
                  <input
                    type="range"
                    min="14"
                    max="36"
                    step="1"
                    value={fontSize}
                    onChange={(e) => setFontSize(parseInt(e.target.value, 10))}
                    style={{ flex: 1, accentColor: 'var(--accent-color)', cursor: 'pointer' }}
                  />
                </div>
              </div>

              {/* Sticker Selector */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Attach Cute Stickers
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {availableStickers.map((st) => {
                    const isSel = selectedStickers.includes(st);
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => toggleSticker(st)}
                        style={{
                          fontSize: '1.2rem',
                          padding: '6px 10px',
                          borderRadius: '10px',
                          border: isSel ? '1px solid var(--accent-color)' : '1px solid rgba(255,255,255,0.1)',
                          background: isSel ? 'var(--accent-light)' : 'rgba(0,0,0,0.2)',
                          cursor: 'pointer'
                        }}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Body Content Input */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Dear Secret Diary...
                </label>
                <textarea
                  rows={6}
                  placeholder="Express your thoughts freely here..."
                  value={entryBody}
                  onChange={(e) => setEntryBody(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(0,0,0,0.3)',
                    color: 'var(--text-primary)',
                    fontFamily: useHandwritingFont ? 'var(--font-handwriting)' : 'var(--font-body)',
                    fontSize: `${fontSize}px`,
                    fontWeight: isBold ? 'bold' : 'normal',
                    fontStyle: isItalic ? 'italic' : 'normal',
                    textDecoration: isUnderline ? 'underline' : 'none',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '12px',
                    border: 'none',
                    background: 'var(--header-gradient)',
                    color: '#ffffff',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px var(--accent-glow)'
                  }}
                >
                  Save Entry ✨
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change PIN Modal */}
      {isSettingPin && (
        <div className="modal-overlay" onClick={() => setIsSettingPin(false)}>
          <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()} style={{ background: 'var(--app-bg)', maxWidth: '400px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                🔒 Change 4-Digit PIN Code
              </h3>
              <button onClick={() => setIsSettingPin(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSavePin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input
                type="password"
                maxLength={4}
                placeholder="Enter new 4-digit PIN..."
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(0,0,0,0.3)',
                  color: 'var(--text-primary)',
                  fontSize: '1.2rem',
                  letterSpacing: '0.3em',
                  textAlign: 'center',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  border: 'none',
                  background: 'var(--header-gradient)',
                  color: '#ffffff',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Update PIN
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
