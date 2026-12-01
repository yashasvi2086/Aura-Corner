import React, { useState } from 'react';
import { Camera, Plus, Image as ImageIcon, Heart, Sparkles, Trash2, Edit3, Search, Calendar, Tag, X, Maximize2, Upload } from 'lucide-react';

export default function PhotoMemoriesSection({ photoNotes, setPhotoNotes }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [noteText, setNoteText] = useState('');
  const [category, setCategory] = useState('🐶 Pet Memories');
  const [imageUrl, setImageUrl] = useState('');
  const [previewLightbox, setPreviewLightbox] = useState(null);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');

  const categories = ['All', '🐶 Pet Memories', '💖 Loved Ones', '✈️ Travel', '☕ Cozy Times', '🌟 Special Moments'];

  // Preset sample photo memories for instant inspiration
  const samplePresets = [
    { label: '🐶 Golden Pup', url: '/sample_pet.jpg' },
    { label: '☕ Cozy Coffee', url: '/sample_cozy.jpg' },
    { label: '🌸 Cherry Blossom', url: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=800&q=80' },
    { label: '🌌 Night Sky', url: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=800&q=80' },
    { label: '🌊 Ocean Sunset', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' }
  ];

  // Convert uploaded image file to Data URL for persistent storage
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveMemory = (e) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl) return;

    if (editingId) {
      setPhotoNotes((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                title,
                noteText,
                category,
                imageUrl,
                updatedAt: new Date().toISOString()
              }
            : item
        )
      );
    } else {
      const newMemory = {
        id: Date.now().toString(),
        title,
        noteText,
        category,
        imageUrl,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        createdAt: new Date().toISOString()
      };
      setPhotoNotes([newMemory, ...photoNotes]);
    }

    // Reset Form
    setTitle('');
    setNoteText('');
    setImageUrl('');
    setEditingId(null);
    setIsModalOpen(false);
  };

  const handleEdit = (mem) => {
    setEditingId(mem.id);
    setTitle(mem.title);
    setNoteText(mem.noteText);
    setCategory(mem.category);
    setImageUrl(mem.imageUrl);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this photo memory?')) {
      setPhotoNotes(photoNotes.filter((m) => m.id !== id));
    }
  };

  // Filtered photo notes
  const filteredMemories = photoNotes.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.noteText.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategoryFilter === 'All' ? true : item.category === selectedCategoryFilter;

    return matchesSearch && matchesCat;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Header Card */}
      <div className="glass-panel" style={{ padding: '18px 22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Camera size={24} style={{ color: 'var(--accent-color)' }} /> Photo Memories & Visual Notes
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Capture polaroid photo memories of your pets, loved ones & special moments.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingId(null);
              setTitle('');
              setNoteText('');
              setImageUrl('');
              setCategory('🐶 Pet Memories');
              setIsModalOpen(true);
            }}
            style={{
              background: 'var(--header-gradient)',
              border: 'none',
              color: '#ffffff',
              padding: '10px 18px',
              borderRadius: '14px',
              fontSize: '0.88rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 14px var(--accent-glow)'
            }}
          >
            <Plus size={18} /> Add Photo Note
          </button>
        </div>

        {/* Filter & Search */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px', alignItems: 'center' }}>
          <div style={{ flex: '1 1 200px', position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search photo memories..."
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
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategoryFilter(cat)}
                style={{
                  padding: '5px 12px',
                  borderRadius: '16px',
                  border: selectedCategoryFilter === cat ? '1px solid var(--accent-color)' : '1px solid transparent',
                  background: selectedCategoryFilter === cat ? 'var(--accent-light)' : 'rgba(0,0,0,0.2)',
                  color: selectedCategoryFilter === cat ? 'var(--accent-color)' : 'var(--text-secondary)',
                  fontSize: '0.78rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Polaroid Photo Cards */}
      {filteredMemories.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3.5rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Camera size={44} style={{ margin: '0 auto 12px auto', opacity: 0.5, color: 'var(--accent-color)' }} />
          <p style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '4px' }}>No photo memories saved yet</p>
          <p style={{ fontSize: '0.85rem' }}>Click "+ Add Photo Note" above to attach your first pet or personal memory picture!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '18px' }}>
          {filteredMemories.map((mem) => (
            <div
              key={mem.id}
              className="glass-panel"
              style={{
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '20px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.15)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                position: 'relative'
              }}
            >
              {/* Image Preview Container (Polaroid frame style) */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '220px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  background: '#000',
                  marginBottom: '12px',
                  cursor: 'pointer'
                }}
                onClick={() => setPreviewLightbox(mem)}
              >
                <img
                  src={mem.imageUrl}
                  alt={mem.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease'
                  }}
                />
                <button
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(4px)',
                    border: 'none',
                    color: '#fff',
                    borderRadius: '8px',
                    padding: '4px 8px',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Maximize2 size={12} /> Expand
                </button>

                <span
                  style={{
                    position: 'absolute',
                    bottom: '8px',
                    left: '8px',
                    background: 'rgba(15,12,35,0.75)',
                    backdropFilter: 'blur(6px)',
                    padding: '2px 8px',
                    borderRadius: '8px',
                    fontSize: '0.7rem',
                    color: 'var(--text-secondary)',
                    fontWeight: '600'
                  }}
                >
                  {mem.category}
                </span>
              </div>

              {/* Title & Date */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', lineHeight: '1.3' }}>
                  {mem.title}
                </h3>

                <div style={{ display: 'flex', gap: '4px' }}>
                  <button
                    onClick={() => handleEdit(mem)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '2px' }}
                    title="Edit"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(mem.id)}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '2px' }}
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Calendar size={12} /> {mem.date}
              </div>

              {/* Memory Note Text */}
              {mem.noteText && (
                <p
                  style={{
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: '1.3rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.4',
                    whiteSpace: 'pre-wrap',
                    background: 'rgba(0,0,0,0.15)',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1px dashed rgba(255,255,255,0.1)'
                  }}
                >
                  {mem.noteText}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Photo Memory Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div
            className="modal-content glass-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'var(--app-bg)', maxWidth: '540px', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                {editingId ? 'Edit Photo Note' : '✨ Add New Photo Memory'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveMemory} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Memory Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Max's First Birthday 🐶..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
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

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Memory Category Tag
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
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
                  {categories.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Photo Source Input (Upload file or URL) */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Photo Attachment
                </label>

                {/* Upload File Input */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
                  <label
                    style={{
                      flex: 1,
                      padding: '10px 14px',
                      borderRadius: '12px',
                      border: '1px dashed var(--accent-color)',
                      background: 'var(--accent-light)',
                      color: 'var(--accent-color)',
                      fontSize: '0.85rem',
                      fontWeight: '700',
                      textAlign: 'center',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <Upload size={16} /> Choose Image File
                    <input type="file" accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
                  </label>
                </div>

                {/* Image URL Input */}
                <input
                  type="url"
                  placeholder="Or paste image URL (https://...)..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(0,0,0,0.3)',
                    color: 'var(--text-primary)',
                    fontSize: '0.85rem',
                    outline: 'none',
                    marginBottom: '10px'
                  }}
                />

                {/* Quick Presets Picker */}
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  Quick Sample Presets:
                </div>
                <div style={{ display: 'flex', gap: '6px', overflowX: 'auto' }}>
                  {samplePresets.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setImageUrl(p.url)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255,255,255,0.15)',
                        background: imageUrl === p.url ? 'var(--accent-color)' : 'rgba(255,255,255,0.06)',
                        color: imageUrl === p.url ? '#fff' : 'var(--text-secondary)',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                {/* Image Preview Box */}
                {imageUrl && (
                  <div style={{ marginTop: '10px', width: '100%', height: '140px', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.2)' }}>
                    <img src={imageUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}
              </div>

              {/* Memory Note / Story */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Memory Story / Note
                </label>
                <textarea
                  rows={4}
                  placeholder="Write a sweet memory note about this moment..."
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(0,0,0,0.3)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: '1.4rem',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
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
                  Save Photo Note ✨
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox Preview Modal */}
      {previewLightbox && (
        <div className="modal-overlay" onClick={() => setPreviewLightbox(null)}>
          <div
            className="modal-content glass-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'var(--app-bg)', maxWidth: '700px', padding: '1rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                {previewLightbox.title}
              </h3>
              <button onClick={() => setPreviewLightbox(null)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                <X size={22} />
              </button>
            </div>
            <div style={{ width: '100%', maxHeight: '60vh', overflow: 'hidden', borderRadius: '14px', marginBottom: '12px' }}>
              <img src={previewLightbox.imageUrl} alt={previewLightbox.title} style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#000' }} />
            </div>
            {previewLightbox.noteText && (
              <p style={{ fontFamily: 'var(--font-handwriting)', fontSize: '1.5rem', color: 'var(--text-primary)', lineHeight: '1.4', textAlign: 'center' }}>
                "{previewLightbox.noteText}"
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
