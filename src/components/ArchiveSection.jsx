import React from 'react';
import { Archive, RotateCcw, Sparkles } from 'lucide-react';

export default function ArchiveSection({ archivedItems, onUnarchiveItem }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Header Card */}
      <div className="glass-panel" style={{ padding: '18px 22px' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Archive size={24} style={{ color: 'var(--accent-color)' }} /> Archived Notes & Items
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Archived entries stay safely stored here without cluttering your daily views.
          </p>
        </div>
      </div>

      {archivedItems.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3.5rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Sparkles size={44} style={{ margin: '0 auto 12px auto', opacity: 0.5, color: 'var(--accent-color)' }} />
          <p style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '4px' }}>No archived items</p>
          <p style={{ fontSize: '0.85rem' }}>You can archive any task, diary entry, or photo note anytime!</p>
        </div>
      ) : (
        <div className="masonry-grid">
          {archivedItems.map((item) => (
            <div
              key={item.id}
              className="glass-panel"
              style={{
                padding: '16px',
                borderRadius: '18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '8px', background: 'var(--accent-light)', color: 'var(--accent-color)', fontWeight: '700' }}>
                    {item.type || 'Archived Item'}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {item.date || ''}
                  </span>
                </div>

                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' }}>
                  {item.title}
                </h4>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '12px', whiteSpace: 'pre-wrap' }}>
                  {item.body || item.noteText || ''}
                </p>
              </div>

              <button
                onClick={() => onUnarchiveItem(item)}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.15)',
                  background: 'rgba(255,255,255,0.06)',
                  color: 'var(--text-primary)',
                  fontSize: '0.82rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <RotateCcw size={14} /> Unarchive to Main View
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
