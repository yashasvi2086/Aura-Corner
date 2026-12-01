import React, { useState } from 'react';
import { Tag, Plus, Trash2, Edit2, Check, X } from 'lucide-react';

export default function LabelsManagerModal({ isOpen, onClose, customLabels, setCustomLabels }) {
  const [newLabelText, setNewLabelText] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState('');

  if (!isOpen) return null;

  const handleAddLabel = (e) => {
    e.preventDefault();
    if (!newLabelText.trim()) return;
    if (!customLabels.includes(newLabelText.trim())) {
      setCustomLabels([...customLabels, newLabelText.trim()]);
    }
    setNewLabelText('');
  };

  const handleDeleteLabel = (labelToDelete) => {
    setCustomLabels(customLabels.filter((l) => l !== labelToDelete));
  };

  const handleStartEdit = (index, currentText) => {
    setEditingIndex(index);
    setEditingText(currentText);
  };

  const handleSaveEdit = (index) => {
    if (!editingText.trim()) return;
    const updated = [...customLabels];
    updated[index] = editingText.trim();
    setCustomLabels(updated);
    setEditingIndex(null);
    setEditingText('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content glass-panel"
        onClick={(e) => e.stopPropagation()}
        style={{ background: 'var(--app-bg)', maxWidth: '450px' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Tag size={20} color="var(--accent-color)" /> Edit Labels & Categories
          </h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Add New Label Input */}
        <form onSubmit={handleAddLabel} style={{ display: 'flex', gap: '8px', marginBottom: '1.2rem' }}>
          <input
            type="text"
            placeholder="Create new label (e.g. 🐶 Pet, 🎓 College)..."
            value={newLabelText}
            onChange={(e) => setNewLabelText(e.target.value)}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(0,0,0,0.3)',
              color: 'var(--text-primary)',
              fontSize: '0.88rem',
              outline: 'none'
            }}
          />
          <button
            type="submit"
            style={{
              background: 'var(--header-gradient)',
              border: 'none',
              color: '#ffffff',
              padding: '10px 16px',
              borderRadius: '12px',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            <Plus size={18} />
          </button>
        </form>

        {/* Labels List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '300px', overflowY: 'auto' }}>
          {customLabels.map((lbl, idx) => (
            <div
              key={lbl}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              {editingIndex === idx ? (
                <div style={{ display: 'flex', gap: '6px', flex: 1, alignItems: 'center' }}>
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '4px 8px',
                      borderRadius: '8px',
                      border: '1px solid var(--accent-color)',
                      background: 'rgba(0,0,0,0.3)',
                      color: 'var(--text-primary)',
                      fontSize: '0.85rem'
                    }}
                  />
                  <button onClick={() => handleSaveEdit(idx)} style={{ background: 'none', border: 'none', color: '#86efac', cursor: 'pointer' }}>
                    <Check size={16} />
                  </button>
                </div>
              ) : (
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                  {lbl}
                </span>
              )}

              <div style={{ display: 'flex', gap: '6px' }}>
                {editingIndex !== idx && (
                  <button onClick={() => handleStartEdit(idx, lbl)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <Edit2 size={15} />
                  </button>
                )}
                <button onClick={() => handleDeleteLabel(lbl)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '1.2rem', textAlign: 'right' }}>
          <button
            onClick={onClose}
            style={{
              padding: '8px 18px',
              borderRadius: '10px',
              border: 'none',
              background: 'var(--header-gradient)',
              color: '#fff',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
