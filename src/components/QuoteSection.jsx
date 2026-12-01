import React, { useState } from 'react';
import {
  Quote, ChevronLeft, ChevronRight, Heart, Share2, Copy, Check,
  Image as ImageIcon, BookOpen, PenLine, Plus, Trash2, X, Sparkles, User
} from 'lucide-react';

const BUILT_IN_QUOTES = [
  { id: 1, quote: "When you stop expecting people to be perfect, you can like them for who they are.", author: "Donald Miller", category: "Relationships", isCustom: false },
  { id: 2, quote: "You don't have to control your thoughts; you just have to stop letting them control you.", author: "Dan Millman", category: "Mindfulness", isCustom: false },
  { id: 3, quote: "Do not go where the path may lead, go instead where there is no path and leave a trail.", author: "Ralph Waldo Emerson", category: "Motivation", isCustom: false },
  { id: 4, quote: "Stars can't shine without darkness. Embrace your whimsical journey.", author: "D.H. Sidebottom", category: "Aesthetics", isCustom: false },
  { id: 5, quote: "Whatever you are, be a good one.", author: "Abraham Lincoln", category: "Motivation", isCustom: false },
  { id: 6, quote: "Life is either a daring adventure or nothing at all.", author: "Helen Keller", category: "Life", isCustom: false },
  { id: 7, quote: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "Dreams", isCustom: false },
  { id: 8, quote: "Be a voice, not an echo.", author: "Albert Einstein", category: "Whimsical", isCustom: false },
  { id: 9, quote: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman", category: "Mindfulness", isCustom: false },
  { id: 10, quote: "In a world where you can be anything, be kind to yourself.", author: "Anonymous", category: "Aesthetics", isCustom: false }
];

const CATEGORIES = ['All', 'My Quotes ✍️', 'Relationships', 'Mindfulness', 'Motivation', 'Aesthetics', 'Life', 'Dreams', 'Whimsical'];

const QUOTE_BG_STYLES = [
  'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
  'linear-gradient(135deg, rgba(236,72,153,0.15) 0%, rgba(99,102,241,0.15) 100%)',
  'linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(56,189,248,0.15) 100%)',
  'linear-gradient(135deg, rgba(251,113,133,0.15) 0%, rgba(251,191,36,0.15) 100%)',
  'linear-gradient(135deg, rgba(168,85,247,0.15) 0%, rgba(236,72,153,0.15) 100%)'
];

export default function QuoteSection({ favorites, setFavorites }) {
  // Custom (user-written) quotes – persisted in localStorage
  const [customQuotes, setCustomQuotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aura_custom_quotes') || '[]'); }
    catch { return []; }
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showSavedModal, setShowSavedModal] = useState(false);
  const [bgStyle, setBgStyle] = useState(0);

  // Write-your-own-quote modal state
  const [showWriteModal, setShowWriteModal] = useState(false);
  const [editingQuote, setEditingQuote] = useState(null); // null = new, object = editing existing
  const [writeForm, setWriteForm] = useState({ quote: '', author: '', category: 'My Quotes ✍️' });
  const [writeError, setWriteError] = useState('');

  // Combine built-in + custom
  const allQuotes = [...BUILT_IN_QUOTES, ...customQuotes];

  const filteredQuotes =
    selectedCategory === 'All' ? allQuotes :
    selectedCategory === 'My Quotes ✍️' ? customQuotes :
    allQuotes.filter((q) => q.category === selectedCategory);

  const safeFilteredQuotes = filteredQuotes.length > 0 ? filteredQuotes : allQuotes;
  const currentQuote = safeFilteredQuotes[currentIndex % safeFilteredQuotes.length];

  // ─── Navigation ─────────────────────────────────────────────────────────────
  const handleNext = () => setCurrentIndex((p) => (p + 1) % safeFilteredQuotes.length);
  const handlePrev = () => setCurrentIndex((p) => (p - 1 + safeFilteredQuotes.length) % safeFilteredQuotes.length);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
  };

  // ─── Copy ───────────────────────────────────────────────────────────────────
  const handleCopy = () => {
    navigator.clipboard.writeText(`"${currentQuote.quote}" — ${currentQuote.author}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ─── Favorites ──────────────────────────────────────────────────────────────
  const isFavorite = favorites.some((q) => q.id === currentQuote.id);
  const toggleFavorite = () => {
    setFavorites(isFavorite
      ? favorites.filter((q) => q.id !== currentQuote.id)
      : [...favorites, currentQuote]
    );
  };

  // ─── Tweet ──────────────────────────────────────────────────────────────────
  const handleShareTweet = () => {
    const text = encodeURIComponent(`"${currentQuote.quote}" — ${currentQuote.author} ✨ Shared from Aura`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  // ─── Background cycle ────────────────────────────────────────────────────────
  const cycleBgStyle = () => setBgStyle((p) => (p + 1) % QUOTE_BG_STYLES.length);

  // ─── Write / Edit modal helpers ─────────────────────────────────────────────
  const openWriteNew = () => {
    setEditingQuote(null);
    setWriteForm({ quote: '', author: '', category: 'My Quotes ✍️' });
    setWriteError('');
    setShowWriteModal(true);
  };

  const openEditQuote = (q) => {
    setEditingQuote(q);
    setWriteForm({ quote: q.quote, author: q.author, category: q.category });
    setWriteError('');
    setShowWriteModal(true);
  };

  const saveCustomQuotes = (list) => {
    setCustomQuotes(list);
    localStorage.setItem('aura_custom_quotes', JSON.stringify(list));
  };

  const handleSaveWrite = () => {
    if (!writeForm.quote.trim()) { setWriteError('Please enter a quote.'); return; }
    if (!writeForm.author.trim()) { setWriteError('Please enter the author name (or use "Me" ✨).'); return; }

    if (editingQuote) {
      // Update existing
      const updated = customQuotes.map((q) =>
        q.id === editingQuote.id ? { ...q, ...writeForm } : q
      );
      saveCustomQuotes(updated);
    } else {
      // Create new
      const newQ = {
        id: `custom_${Date.now()}`,
        ...writeForm,
        isCustom: true
      };
      const updated = [...customQuotes, newQ];
      saveCustomQuotes(updated);
    }

    setShowWriteModal(false);
    // Switch to My Quotes tab to show result
    handleCategoryChange('My Quotes ✍️');
  };

  const handleDeleteCustom = (id) => {
    if (!window.confirm('Delete this quote?')) return;
    const updated = customQuotes.filter((q) => q.id !== id);
    saveCustomQuotes(updated);
    // Also remove from favorites if present
    setFavorites(favorites.filter((q) => q.id !== id));
    setCurrentIndex(0);
  };

  // ─── Render ─────────────────────────────────────────────────────────────────
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Category Navigation Bar + Write Button */}
      <div className="glass-panel" style={{ padding: '12px 16px' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Category Pills */}
          <div style={{ display: 'flex', gap: '6px', flex: 1, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '12px',
                  border: selectedCategory === cat ? '1px solid var(--accent-color)' : '1px solid transparent',
                  background: selectedCategory === cat ? 'var(--header-gradient)' : 'rgba(255,255,255,0.06)',
                  color: selectedCategory === cat ? '#ffffff' : 'var(--text-secondary)',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.25s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                {cat}
                {cat === 'My Quotes ✍️' && customQuotes.length > 0 && (
                  <span style={{
                    fontSize: '0.65rem', fontWeight: '800',
                    padding: '1px 6px', borderRadius: '8px',
                    background: selectedCategory === cat ? 'rgba(255,255,255,0.25)' : 'var(--accent-light)',
                    color: selectedCategory === cat ? '#fff' : 'var(--accent-color)'
                  }}>
                    {customQuotes.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Write Your Own Button */}
          <button
            onClick={openWriteNew}
            style={{
              padding: '8px 16px',
              borderRadius: '12px',
              border: '1px solid var(--accent-color)',
              background: 'var(--accent-light)',
              color: 'var(--accent-color)',
              fontSize: '0.85rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s ease',
              flexShrink: 0
            }}
          >
            <PenLine size={15} /> Write Your Own
          </button>
        </div>
      </div>

      {/* Main Quote Card */}
      <div
        className="glass-panel"
        style={{
          padding: '2.5rem 2rem',
          minHeight: '340px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          background: QUOTE_BG_STYLES[bgStyle],
          transition: 'background 0.5s ease',
          textAlign: 'center'
        }}
      >
        {/* Top-right Actions: Bg cycle + Saved Favorites */}
        <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '8px' }}>
          {/* Edit button for custom quotes */}
          {currentQuote?.isCustom && (
            <button
              className="icon-btn"
              onClick={() => openEditQuote(currentQuote)}
              title="Edit this quote"
              style={{ width: '36px', height: '36px' }}
            >
              <PenLine size={15} />
            </button>
          )}
          {currentQuote?.isCustom && (
            <button
              className="icon-btn"
              onClick={() => handleDeleteCustom(currentQuote.id)}
              title="Delete this quote"
              style={{ width: '36px', height: '36px', color: '#f87171' }}
            >
              <Trash2 size={15} />
            </button>
          )}
          <button className="icon-btn" onClick={cycleBgStyle} title="Change Background" style={{ width: '36px', height: '36px' }}>
            <ImageIcon size={16} />
          </button>
          <button className="icon-btn" onClick={() => setShowSavedModal(true)} title="View Saved Favorites" style={{ width: '36px', height: '36px', position: 'relative' }}>
            <BookOpen size={16} />
            {favorites.length > 0 && (
              <span style={{
                position: 'absolute', top: '-4px', right: '-4px',
                background: 'var(--accent-color)', color: '#fff',
                fontSize: '0.65rem', fontWeight: '800',
                width: '18px', height: '18px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {favorites.length}
              </span>
            )}
          </button>
        </div>

        {/* Custom Quote Badge */}
        {currentQuote?.isCustom && (
          <div style={{
            position: 'absolute', top: '16px', left: '16px',
            padding: '4px 12px', borderRadius: '10px',
            background: 'var(--accent-light)', color: 'var(--accent-color)',
            fontSize: '0.72rem', fontWeight: '800',
            display: 'flex', alignItems: 'center', gap: '5px'
          }}>
            <User size={11} /> Written by You ✍️
          </div>
        )}

        {/* Decorative Quote Mark */}
        <Quote size={56} style={{ color: 'var(--accent-color)', opacity: 0.25, marginBottom: '1rem' }} />

        {/* Empty state for My Quotes when none written */}
        {selectedCategory === 'My Quotes ✍️' && customQuotes.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✍️</div>
            <p style={{ fontFamily: 'var(--font-handwriting)', fontSize: '1.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              No quotes yet...
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Your own words deserve to be remembered. Write your first quote!
            </p>
            <button
              onClick={openWriteNew}
              style={{
                padding: '12px 24px', borderRadius: '14px',
                border: 'none', background: 'var(--header-gradient)',
                color: '#fff', fontWeight: '700', cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                boxShadow: '0 4px 14px var(--accent-glow)'
              }}
            >
              <PenLine size={16} /> Write Your First Quote
            </button>
          </div>
        ) : (
          <>
            {/* Quote Text */}
            <p style={{
              fontFamily: 'var(--font-handwriting)',
              fontSize: '2.2rem',
              lineHeight: '1.4',
              color: 'var(--text-primary)',
              marginBottom: '1.2rem',
              maxWidth: '600px',
              textShadow: '0 2px 10px rgba(0,0,0,0.3)'
            }}>
              "{currentQuote?.quote}"
            </p>

            {/* Author + Category */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2rem' }}>
              <span style={{ height: '1px', width: '24px', background: 'var(--accent-color)' }} />
              <span style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-secondary)', letterSpacing: '0.02em' }}>
                {currentQuote?.author}
              </span>
              <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '10px', background: 'var(--accent-light)', color: 'var(--accent-color)', fontWeight: '600' }}>
                {currentQuote?.category}
              </span>
            </div>

            {/* Navigation & Action Controls */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
              <button
                onClick={handlePrev}
                style={{
                  background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.15)',
                  color: 'var(--text-primary)', padding: '10px 18px', borderRadius: '12px',
                  fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.2s ease'
                }}
              >
                <ChevronLeft size={16} /> PREVIOUS QUOTE
              </button>

              <button
                onClick={handleNext}
                style={{
                  background: 'var(--header-gradient)', border: 'none',
                  color: '#ffffff', padding: '10px 20px', borderRadius: '12px',
                  fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px',
                  boxShadow: '0 4px 14px var(--accent-glow)'
                }}
              >
                NEXT QUOTE <ChevronRight size={16} />
              </button>

              <button
                onClick={toggleFavorite}
                style={{
                  background: isFavorite ? 'var(--accent-light)' : 'rgba(0,0,0,0.3)',
                  border: isFavorite ? '1px solid var(--accent-color)' : '1px solid rgba(255,255,255,0.15)',
                  color: isFavorite ? 'var(--accent-color)' : 'var(--text-primary)',
                  padding: '10px 14px', borderRadius: '12px',
                  fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px'
                }}
                title="Save to Favorites"
              >
                <Heart size={16} fill={isFavorite ? 'var(--accent-color)' : 'none'} />
              </button>

              <button
                onClick={handleCopy}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: copied ? '#86efac' : 'var(--text-primary)',
                  padding: '10px 14px', borderRadius: '12px',
                  fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px'
                }}
                title="Copy Quote"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>

              <button
                onClick={handleShareTweet}
                style={{
                  background: '#38bdf8', border: 'none',
                  color: '#ffffff', padding: '10px 16px', borderRadius: '12px',
                  fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px'
                }}
              >
                <Share2 size={16} /> TWEET!
              </button>
            </div>
          </>
        )}
      </div>

      {/* Counter pill */}
      {!(selectedCategory === 'My Quotes ✍️' && customQuotes.length === 0) && (
        <div style={{ textAlign: 'center' }}>
          <span style={{
            padding: '4px 14px', borderRadius: '12px',
            background: 'rgba(255,255,255,0.06)',
            color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: '600'
          }}>
            {currentIndex % safeFilteredQuotes.length + 1} / {safeFilteredQuotes.length}
            {selectedCategory === 'My Quotes ✍️' && ' · Your Quotes'}
          </span>
        </div>
      )}

      {/* ─── Write / Edit Quote Modal ─────────────────────────────────────────── */}
      {showWriteModal && (
        <div className="modal-overlay" onClick={() => setShowWriteModal(false)}>
          <div
            className="modal-content glass-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'var(--app-bg)', maxWidth: '520px', width: '100%' }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PenLine size={20} color="var(--accent-color)" />
                {editingQuote ? 'Edit Your Quote' : 'Write Your Own Quote ✍️'}
              </h3>
              <button onClick={() => setShowWriteModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Quote Text Area */}
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  ✨ Your Quote
                </label>
                <textarea
                  rows={4}
                  placeholder="Write something beautiful, inspiring, or deeply personal..."
                  value={writeForm.quote}
                  onChange={(e) => { setWriteForm(f => ({ ...f, quote: e.target.value })); setWriteError(''); }}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '14px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: '1.5rem',
                    lineHeight: '1.5',
                    outline: 'none',
                    resize: 'vertical',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* Author Name */}
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  👤 Author (type "Me" if it's yours!)
                </label>
                <input
                  type="text"
                  placeholder='e.g. Me, Anonymous, Your Name...'
                  value={writeForm.author}
                  onChange={(e) => { setWriteForm(f => ({ ...f, author: e.target.value })); setWriteError(''); }}
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* Category Selector */}
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  🏷️ Category
                </label>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {['My Quotes ✍️', 'Motivation', 'Life', 'Mindfulness', 'Dreams', 'Aesthetics', 'Relationships', 'Whimsical'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setWriteForm(f => ({ ...f, category: cat }))}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '10px',
                        border: writeForm.category === cat ? '1px solid var(--accent-color)' : '1px solid rgba(255,255,255,0.12)',
                        background: writeForm.category === cat ? 'var(--accent-light)' : 'rgba(255,255,255,0.04)',
                        color: writeForm.category === cat ? 'var(--accent-color)' : 'var(--text-secondary)',
                        fontSize: '0.78rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease'
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Preview */}
              {writeForm.quote.trim() && (
                <div style={{
                  padding: '14px 18px',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  textAlign: 'center'
                }}>
                  <p style={{ fontFamily: 'var(--font-handwriting)', fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '6px' }}>
                    "{writeForm.quote}"
                  </p>
                  <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent-color)' }}>
                    — {writeForm.author || '...'}
                  </span>
                </div>
              )}

              {/* Error */}
              {writeError && (
                <p style={{ color: '#f87171', fontSize: '0.85rem', fontWeight: '600', margin: 0 }}>⚠️ {writeError}</p>
              )}

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
                <button
                  onClick={() => setShowWriteModal(false)}
                  style={{
                    flex: 1, padding: '11px', borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: 'transparent', color: 'var(--text-secondary)',
                    fontWeight: '600', cursor: 'pointer', fontSize: '0.9rem'
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveWrite}
                  style={{
                    flex: 2, padding: '11px', borderRadius: '12px',
                    border: 'none', background: 'var(--header-gradient)',
                    color: '#fff', fontWeight: '700', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: '8px', fontSize: '0.9rem',
                    boxShadow: '0 4px 14px var(--accent-glow)'
                  }}
                >
                  <Sparkles size={16} />
                  {editingQuote ? 'Update Quote' : 'Save My Quote ✨'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── Saved Favorites Modal ────────────────────────────────────────────── */}
      {showSavedModal && (
        <div className="modal-overlay" onClick={() => setShowSavedModal(false)}>
          <div
            className="modal-content glass-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'var(--app-bg)', maxHeight: '80vh', overflowY: 'auto' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Heart size={20} color="var(--accent-color)" fill="var(--accent-color)" /> Favorite Quotes ({favorites.length})
              </h3>
              <button onClick={() => setShowSavedModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>

            {favorites.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>
                No favorite quotes saved yet. Click the heart icon on any quote!
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {favorites.map((fav) => (
                  <div key={fav.id} style={{
                    padding: '14px', borderRadius: '14px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px'
                  }}>
                    <div style={{ flex: 1 }}>
                      {fav.isCustom && (
                        <span style={{ fontSize: '0.68rem', fontWeight: '700', color: 'var(--accent-color)', display: 'block', marginBottom: '4px' }}>✍️ Your Quote</span>
                      )}
                      <p style={{ fontFamily: 'var(--font-handwriting)', fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                        "{fav.quote}"
                      </p>
                      <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent-color)' }}>
                        — {fav.author}
                      </span>
                    </div>
                    <button
                      onClick={() => setFavorites(favorites.filter((q) => q.id !== fav.id))}
                      style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                      title="Remove Favorite"
                    >
                      <Heart size={18} fill="#ef4444" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
