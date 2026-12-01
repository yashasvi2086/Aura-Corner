import React from 'react';
import { Trash2, RotateCcw, Sparkles, AlertTriangle } from 'lucide-react';

export default function TrashBinSection({ trashedItems, setTrashedItems, onRestoreItem }) {
  const handleEmptyBin = () => {
    if (window.confirm('Are you sure you want to permanently delete all items in the Trash Bin? This action cannot be undone.')) {
      setTrashedItems([]);
    }
  };

  const handlePermanentDelete = (id) => {
    setTrashedItems(trashedItems.filter((item) => item.id !== id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Header Card */}
      <div className="glass-panel" style={{ padding: '18px 22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Trash2 size={24} style={{ color: '#ef4444' }} /> Recently Deleted (Trash Bin)
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Items in Trash can be restored back to your workspace or permanently deleted.
            </p>
          </div>

          {trashedItems.length > 0 && (
            <button
              onClick={handleEmptyBin}
              style={{
                background: 'rgba(239, 68, 68, 0.2)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                color: '#fca5a5',
                padding: '8px 16px',
                borderRadius: '12px',
                fontSize: '0.85rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Trash2 size={16} /> Empty Bin
            </button>
          )}
        </div>
      </div>

      {/* Trashed Items List */}
      {trashedItems.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3.5rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Sparkles size={44} style={{ margin: '0 auto 12px auto', opacity: 0.5, color: 'var(--accent-color)' }} />
          <p style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '4px' }}>Trash Bin is empty!</p>
          <p style={{ fontSize: '0.85rem' }}>Deleted tasks, diary entries, or photo notes will appear here.</p>
        </div>
      ) : (
        <div className="masonry-grid">
          {trashedItems.map((item) => (
            <div
              key={item.id}
              className="glass-panel"
              style={{
                padding: '16px',
                borderRadius: '18px',
                background: 'rgba(239, 68, 68, 0.05)',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '8px', background: 'rgba(255,255,255,0.1)', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '700' }}>
                    {item.type || 'Item'}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Deleted {item.deletedAt ? new Date(item.deletedAt).toLocaleDateString() : ''}
                  </span>
                </div>

                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' }}>
                  {item.title || item.quote}
                </h4>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '12px', whiteSpace: 'pre-wrap' }}>
                  {item.body || item.noteText || ''}
                </p>
              </div>

              {/* Restore & Delete Permanently Action Bar */}
              <div style={{ display: 'flex', gap: '8px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <button
                  onClick={() => onRestoreItem(item)}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: '10px',
                    border: '1px solid rgba(52, 211, 153, 0.3)',
                    background: 'rgba(52, 211, 153, 0.15)',
                    color: '#86efac',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px'
                  }}
                >
                  <RotateCcw size={14} /> Restore
                </button>

                <button
                  onClick={() => handlePermanentDelete(item.id)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    background: 'rgba(239, 68, 68, 0.15)',
                    color: '#fca5a5',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                  title="Delete Permanently"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
