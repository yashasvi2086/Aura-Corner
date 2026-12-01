import React from 'react';
import { StickyNote, CheckSquare, Quote, Camera, Bell, Pencil, Tag, Archive, BookLock, Trash2, Info, Menu, ChevronLeft, Sparkles } from 'lucide-react';

export default function Sidebar({ activeView, setActiveView, isExpanded, setIsExpanded, onOpenLabelsModal, badgeCounts }) {
  // ✅ Order: Notes → To-Do → Quotes → Photo Notes → Reminders → Doodle Canvas → Secret Diary → Archive → Trash
  const navItems = [
    { id: 'tasks', label: 'Note Section', icon: StickyNote, count: badgeCounts.tasks },
    { id: 'diary_notes', label: 'Daily Quotes', icon: Quote, count: badgeCounts.quotes },
    { id: 'memories', label: 'Photo Notes', icon: Camera, count: badgeCounts.memories },
    { id: 'reminders', label: 'Reminders', icon: Bell, count: badgeCounts.reminders },
    { id: 'doodle', label: 'Paint & Doodle', icon: Pencil, count: null },
    { id: 'diary', label: 'Secret Diary 🔒', icon: BookLock, count: badgeCounts.diary },
    { id: 'archive', label: 'Archive', icon: Archive, count: badgeCounts.archive },
    { id: 'trash', label: 'Trash / Bin', icon: Trash2, count: badgeCounts.trash },
    { id: 'info', label: 'Information', icon: Info, count: null }
  ];

  return (
    <aside className={`sidebar-container ${isExpanded ? 'expanded' : 'compact'}`}>
      {/* Sidebar Toggle & Header */}
      <div style={{ padding: '16px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '12px' }}>
        <button
          className="icon-btn"
          onClick={() => setIsExpanded(!isExpanded)}
          title={isExpanded ? 'Collapse Sidebar' : 'Expand Sidebar'}
          style={{ width: '38px', height: '38px', borderRadius: '12px' }}
        >
          {isExpanded ? <ChevronLeft size={20} /> : <Menu size={20} />}
        </button>

        {isExpanded && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>
            <Sparkles size={18} color="var(--accent-color)" />
            <span>Aura Corner</span>
          </div>
        )}
      </div>

      {/* Primary Navigation List */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
        {navItems.map((item) => {
          const IconComp = item.icon;
          const isActive = activeView === item.id;
          // Separate visual divider before Archive
          const hasDividerAbove = item.id === 'archive';
          return (
            <React.Fragment key={item.id}>
              {hasDividerAbove && (
                <div style={{ margin: '6px 8px', borderTop: '1px solid rgba(255,255,255,0.08)' }} />
              )}
              <button
                onClick={() => setActiveView(item.id)}
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
                title={!isExpanded ? item.label : ''}
              >
                <IconComp size={20} style={{ minWidth: '20px' }} />
                {isExpanded && <span style={{ flex: 1 }}>{item.label}</span>}
                {isExpanded && item.count !== null && item.count > 0 && (
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: '800',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      background: isActive ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.1)',
                      color: '#ffffff'
                    }}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            </React.Fragment>
          );
        })}

        {/* Edit Labels Button (Google Keep style) */}
        <button
          onClick={onOpenLabelsModal}
          className="sidebar-nav-item"
          title={!isExpanded ? 'Edit Labels' : ''}
          style={{ marginTop: '8px' }}
        >
          <Tag size={20} style={{ minWidth: '20px', color: 'var(--accent-color)' }} />
          {isExpanded && <span style={{ flex: 1, color: 'var(--accent-color)' }}>Edit Labels</span>}
        </button>
      </nav>
    </aside>
  );
}
