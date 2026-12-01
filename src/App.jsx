import React, { useState, useEffect } from 'react';
import CanvasBackground from './components/CanvasBackground';
import AmbientSoundPlayer from './components/AmbientSoundPlayer';
import ThemeSelector from './components/ThemeSelector';
import Sidebar from './components/Sidebar';
import ToDoSection from './components/ToDoSection';
import QuoteSection from './components/QuoteSection';
import SecretDiarySection from './components/SecretDiarySection';
import PhotoMemoriesSection from './components/PhotoMemoriesSection';
import RemindersSection from './components/RemindersSection';
import ArchiveSection from './components/ArchiveSection';
import TrashBinSection from './components/TrashBinSection';
import InfoSection from './components/InfoSection';
import LabelsManagerModal from './components/LabelsManagerModal';
import CanvasDoodleSection from './components/CanvasDoodleSection';
import { Search, Sparkles } from 'lucide-react';

export default function App() {
  // Theme State (Default: Studio Ghibli or Cosmic Starlight)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('aura_theme') || 'ghibli';
  });

  // Active View Routing State
  // tasks=Note Section, diary_notes=Daily Quotes, memories=Photo Notes, reminders, doodle=Paint Canvas, diary=Secret Diary, archive, trash, info
  const [activeView, setActiveView] = useState('tasks');
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [isLabelsModalOpen, setIsLabelsModalOpen] = useState(false);

  // Custom Labels
  const defaultLabels = ['🌸 Life', '💫 Dreams', '📚 Study', '✨ Creative', '💼 Work', '🐶 Pets'];
  const [customLabels, setCustomLabels] = useState(() => {
    const saved = localStorage.getItem('aura_custom_labels');
    return saved ? JSON.parse(saved) : defaultLabels;
  });

  // Tasks Data
  const defaultTasks = [
    { id: '1', title: 'Buy milk', category: '🌸 Life', priority: 'Medium', completed: true, starred: false },
    { id: '2', title: 'Buy bread', category: '🌸 Life', priority: 'Low', completed: false, starred: false },
    { id: '3', title: 'Pay the bills', category: '🌸 Life', priority: 'High', completed: false, starred: true },
    { id: '4', title: 'Go to barber shop', category: '🌸 Life', priority: 'Medium', completed: true, starred: false },
    { id: '5', title: 'Take a break', category: '✨ Creative', priority: 'Low', completed: false, starred: false },
    { id: '6', title: 'Conquer the World', category: '💫 Dreams', priority: 'High', completed: false, starred: true },
    { id: '7', title: 'Conquer the Galaxy', category: '💫 Dreams', priority: 'High', completed: false, starred: false }
  ];

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('aura_tasks');
    return saved ? JSON.parse(saved) : defaultTasks;
  });

  // Favorite Quotes
  const [favoriteQuotes, setFavoriteQuotes] = useState(() => {
    const saved = localStorage.getItem('aura_fav_quotes');
    return saved ? JSON.parse(saved) : [];
  });

  // Diary Entries
  const defaultDiaryEntries = [
    {
      id: '1',
      title: 'A New Beginning ✨',
      body: 'Today was such a cozy, peaceful day. Started my new whimsical companion journal and felt so inspired to write down my thoughts!',
      mood: '✨ Radiant',
      stickers: ['⭐', '🎀'],
      useHandwritingFont: true,
      isBold: false,
      isItalic: false,
      isUnderline: false,
      fontSize: 22,
      noteBg: 'cherry',
      date: 'Aug 11, 2026',
      createdAt: new Date().toISOString()
    }
  ];

  const [diaryEntries, setDiaryEntries] = useState(() => {
    const saved = localStorage.getItem('aura_diary_entries');
    return saved ? JSON.parse(saved) : defaultDiaryEntries;
  });

  // Photo Notes / Memories
  const defaultPhotoNotes = [
    {
      id: '1',
      title: 'Golden Summer Days 🐶',
      noteText: 'Unforgettable sunny afternoon in the meadow with my sweet golden pup. Truly my favorite memory of the week!',
      category: '🐶 Pet Memories',
      imageUrl: '/sample_pet.jpg',
      date: 'Aug 11, 2026',
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      title: 'Rainy Cafe & Coffee ☕',
      noteText: 'Spent a warm cozy afternoon writing notes & reading my favorite quotes by fairy lights.',
      category: '☕ Cozy Times',
      imageUrl: '/sample_cozy.jpg',
      date: 'Aug 10, 2026',
      createdAt: new Date().toISOString()
    }
  ];

  const [photoNotes, setPhotoNotes] = useState(() => {
    const saved = localStorage.getItem('aura_photo_notes');
    return saved ? JSON.parse(saved) : defaultPhotoNotes;
  });

  // Reminders
  const defaultReminders = [
    { id: '1', title: 'Vet appointment for Max 🐶', dueDate: '2026-08-15', dueTime: '15:00', category: '🐶 Pets', completed: false }
  ];
  const [reminders, setReminders] = useState(() => {
    const saved = localStorage.getItem('aura_reminders');
    return saved ? JSON.parse(saved) : defaultReminders;
  });

  // Archived & Trashed Items
  const [archivedItems, setArchivedItems] = useState(() => {
    const saved = localStorage.getItem('aura_archived_items');
    return saved ? JSON.parse(saved) : [];
  });

  const [trashedItems, setTrashedItems] = useState(() => {
    const saved = localStorage.getItem('aura_trashed_items');
    return saved ? JSON.parse(saved) : [];
  });

  // Secret PIN Code state
  const [pinCode, setPinCode] = useState(() => {
    return localStorage.getItem('aura_pin_code') || '1234';
  });

  const [isDiaryLocked, setIsDiaryLocked] = useState(true);

  // Sync states to local storage
  useEffect(() => {
    localStorage.setItem('aura_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('aura_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('aura_fav_quotes', JSON.stringify(favoriteQuotes));
  }, [favoriteQuotes]);

  useEffect(() => {
    localStorage.setItem('aura_diary_entries', JSON.stringify(diaryEntries));
  }, [diaryEntries]);

  useEffect(() => {
    localStorage.setItem('aura_photo_notes', JSON.stringify(photoNotes));
  }, [photoNotes]);

  useEffect(() => {
    localStorage.setItem('aura_reminders', JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem('aura_archived_items', JSON.stringify(archivedItems));
  }, [archivedItems]);

  useEffect(() => {
    localStorage.setItem('aura_trashed_items', JSON.stringify(trashedItems));
  }, [trashedItems]);

  useEffect(() => {
    localStorage.setItem('aura_custom_labels', JSON.stringify(customLabels));
  }, [customLabels]);

  useEffect(() => {
    localStorage.setItem('aura_pin_code', pinCode);
  }, [pinCode]);

  // Soft-Delete handler: Moves item to Trash
  const handleSoftDelete = (item, type) => {
    const trashedEntry = {
      ...item,
      type,
      deletedAt: new Date().toISOString()
    };
    setTrashedItems([trashedEntry, ...trashedItems]);

    if (type === 'Task') setTasks(tasks.filter((t) => t.id !== item.id));
    else if (type === 'Diary') setDiaryEntries(diaryEntries.filter((d) => d.id !== item.id));
    else if (type === 'PhotoNote') setPhotoNotes(photoNotes.filter((p) => p.id !== item.id));
  };

  // Restore handler from Trash
  const handleRestoreItem = (item) => {
    setTrashedItems(trashedItems.filter((i) => i.id !== item.id));

    if (item.type === 'Task') setTasks([item, ...tasks]);
    else if (item.type === 'PhotoNote') setPhotoNotes([item, ...photoNotes]);
    else setDiaryEntries([item, ...diaryEntries]);
  };

  // Unarchive handler
  const handleUnarchiveItem = (item) => {
    setArchivedItems(archivedItems.filter((i) => i.id !== item.id));
    if (item.type === 'Task') setTasks([item, ...tasks]);
    else if (item.type === 'PhotoNote') setPhotoNotes([item, ...photoNotes]);
    else setDiaryEntries([item, ...diaryEntries]);
  };

  // Save doodle to Photo Notes handler
  const handleSaveDoodle = (doodleEntry) => {
    setPhotoNotes(prev => [doodleEntry, ...prev]);
  };

  // Badge counts for Sidebar
  const badgeCounts = {
    diary: diaryEntries.length,
    tasks: tasks.filter((t) => !t.completed).length,
    quotes: favoriteQuotes.length,
    memories: photoNotes.length,
    reminders: reminders.filter((r) => !r.completed).length,
    archive: archivedItems.length,
    trash: trashedItems.length
  };

  return (
    <div className="fullscreen-app">
      {/* Dynamic Theme Canvas */}
      <CanvasBackground theme={theme} />

      {/* Left Collapsible Navigation Sidebar */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        isExpanded={isSidebarExpanded}
        setIsExpanded={setIsSidebarExpanded}
        onOpenLabelsModal={() => setIsLabelsModalOpen(true)}
        badgeCounts={badgeCounts}
      />

      {/* Main Full-Screen Workspace */}
      <main className="main-workspace">
        {/* Top Header & Search Bar */}
        <header className="top-dashboard-header">
          <div className="brand-title-full">
            <span style={{ fontSize: '2rem' }}>✨</span>
            <span>Aura Corner</span>
            <span style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Dashboard
            </span>
          </div>

          {/* Full-width Search Bar */}
          <div className="global-search-bar">
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search across tasks, diary notes, quotes & photo memories..."
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              className="global-search-input"
            />
          </div>

          {/* Top Actions: Ambient Audio + 10-Theme Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AmbientSoundPlayer />
            <ThemeSelector currentTheme={theme} setTheme={setTheme} />
          </div>
        </header>

        {/* View Component Router */}
        <div style={{ flex: 1 }}>
          {/* Note Section (To-Do / Tasks) */}
          {activeView === 'tasks' && <ToDoSection tasks={tasks} setTasks={setTasks} />}

          {/* Daily Quotes */}
          {activeView === 'diary_notes' && <QuoteSection favorites={favoriteQuotes} setFavorites={setFavoriteQuotes} />}

          {/* Photo Notes / Memories */}
          {activeView === 'memories' && <PhotoMemoriesSection photoNotes={photoNotes} setPhotoNotes={setPhotoNotes} />}

          {/* Reminders */}
          {activeView === 'reminders' && <RemindersSection reminders={reminders} setReminders={setReminders} />}

          {/* Paint & Doodle Canvas */}
          {activeView === 'doodle' && (
            <CanvasDoodleSection onSaveDrawing={handleSaveDoodle} />
          )}

          {/* Secret Diary (PIN Protected) */}
          {activeView === 'diary' && (
            <SecretDiarySection
              diaryEntries={diaryEntries}
              setDiaryEntries={setDiaryEntries}
              pinCode={pinCode}
              setPinCode={setPinCode}
              isLocked={isDiaryLocked}
              setIsLocked={setIsDiaryLocked}
            />
          )}

          {/* Archive */}
          {activeView === 'archive' && <ArchiveSection archivedItems={archivedItems} onUnarchiveItem={handleUnarchiveItem} />}

          {/* Trash / Bin */}
          {activeView === 'trash' && (
            <TrashBinSection
              trashedItems={trashedItems}
              setTrashedItems={setTrashedItems}
              onRestoreItem={handleRestoreItem}
            />
          )}

          {/* Information */}
          {activeView === 'info' && <InfoSection />}
        </div>
      </main>

      {/* Edit Labels Manager Modal */}
      <LabelsManagerModal
        isOpen={isLabelsModalOpen}
        onClose={() => setIsLabelsModalOpen(false)}
        customLabels={customLabels}
        setCustomLabels={setCustomLabels}
      />
    </div>
  );
}
