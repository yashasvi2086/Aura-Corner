import React, { useState, useEffect } from 'react';
import { Plus, Check, Trash2, Star, Filter, Search, Calendar, Sparkles, CheckCircle2, Circle, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ToDoSection({ tasks, setTasks }) {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('🌸 Life');
  const [newTaskPriority, setNewTaskPriority] = useState('Medium');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed', 'starred'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const categories = ['All', '🌸 Life', '💫 Dreams', '📚 Study', '✨ Creative', '💼 Work'];

  // Format date like image 1: "Thursday, 23rd April"
  const getFormattedDate = () => {
    const now = new Date();
    const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });
    const dayNum = now.getDate();
    const monthName = now.toLocaleDateString('en-US', { month: 'long' });

    const getOrdinal = (n) => {
      const s = ['th', 'st', 'nd', 'rd'];
      const v = n % 100;
      return n + (s[(v - 20) % 10] || s[v] || s[0]);
    };

    return {
      day: dayName,
      numberStr: getOrdinal(dayNum),
      month: monthName
    };
  };

  const dateInfo = getFormattedDate();

  // Play crisp completion chime using Web Audio API
  const playCompletionSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      // Audio fallback
    }
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      title: newTaskTitle.trim(),
      category: newTaskCategory,
      priority: newTaskPriority,
      completed: false,
      starred: false,
      createdAt: new Date().toISOString()
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
    setIsAddModalOpen(false);
  };

  const toggleTaskComplete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => {
        if (t.id === id) {
          const nextCompleted = !t.completed;
          if (nextCompleted) {
            playCompletionSound();
            confetti({
              particleCount: 50,
              spread: 60,
              origin: { y: 0.7 }
            });
          }
          return { ...t, completed: nextCompleted };
        }
        return t;
      })
    );
  };

  const toggleTaskStar = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
  };

  // Stats
  const totalCount = tasks.length;
  const doneCount = tasks.filter((t) => t.completed).length;
  const remainingCount = totalCount - doneCount;
  const progressPercent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  // Filtered tasks logic
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'active'
        ? !task.completed
        : filter === 'completed'
        ? task.completed
        : filter === 'starred'
        ? task.starred
        : true;

    const matchesCategory =
      selectedCategory === 'All' ? true : task.category === selectedCategory;

    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesCategory && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Card - Inspired by Image 1 Header */}
      <div className="glass-panel" style={{ overflow: 'hidden', padding: 0 }}>
        <div className="header-card">
          <div className="date-title">
            {dateInfo.day}, {dateInfo.numberStr}
          </div>
          <div className="date-sub">{dateInfo.month}</div>

          {/* Stats Bar */}
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number" style={{ color: '#ffffff' }}>
                {totalCount}
              </span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-item">
              <span className="stat-number" style={{ color: '#fbcfe8' }}>
                {remainingCount}
              </span>
              <span className="stat-label">Remaining</span>
            </div>
            <div className="stat-item">
              <span className="stat-number" style={{ color: '#86efac' }}>
                {doneCount}
              </span>
              <span className="stat-label">Done</span>
            </div>
          </div>
        </div>

        {/* Progress Bar Header Footer */}
        <div style={{ padding: '12px 20px', background: 'rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.15)', borderRadius: '10px', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${progressPercent}%`,
                background: 'var(--header-gradient)',
                borderRadius: '10px',
                transition: 'width 0.5s ease'
              }}
            />
          </div>
          <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
            {progressPercent}% Complete
          </span>
        </div>
      </div>

      {/* Task Controls & Filters */}
      <div className="glass-panel" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          {/* Search Box */}
          <div style={{ flex: '1 1 200px', position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px 8px 36px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(0,0,0,0.2)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Add Task Trigger Button */}
          <button
            onClick={() => setIsAddModalOpen(true)}
            style={{
              background: 'var(--header-gradient)',
              border: 'none',
              color: '#ffffff',
              padding: '10px 18px',
              borderRadius: '14px',
              fontWeight: '700',
              fontSize: '0.88rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              boxShadow: '0 4px 14px var(--accent-glow)',
              transition: 'transform 0.2s ease'
            }}
            className="hover-lift"
          >
            <Plus size={18} /> Add New Task
          </button>
        </div>

        {/* Filters Tabs */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px', scrollbarWidth: 'none' }}>
          {[
            { id: 'all', label: 'All Tasks' },
            { id: 'active', label: 'Remaining' },
            { id: 'completed', label: 'Completed' },
            { id: 'starred', label: '★ Starred' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              style={{
                padding: '6px 14px',
                borderRadius: '10px',
                border: filter === tab.id ? '1px solid var(--accent-color)' : '1px solid transparent',
                background: filter === tab.id ? 'var(--accent-light)' : 'rgba(255,255,255,0.05)',
                color: filter === tab.id ? 'var(--accent-color)' : 'var(--text-secondary)',
                fontSize: '0.8rem',
                fontWeight: '600',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingTop: '8px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '4px 10px',
                borderRadius: '20px',
                border: 'none',
                background: selectedCategory === cat ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.15)',
                color: selectedCategory === cat ? '#fff' : 'var(--text-muted)',
                fontSize: '0.75rem',
                fontWeight: '500',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Task Items List */}
      <div className="glass-panel" style={{ padding: '16px 20px', minHeight: '300px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
            Tasks for Today ({filteredTasks.length})
          </h3>
        </div>

        {filteredTasks.length === 0 ? (
          <div style={{ textTransform: 'center', padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Sparkles size={40} style={{ margin: '0 auto 12px auto', opacity: 0.5, color: 'var(--accent-color)' }} />
            <p style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '4px' }}>No tasks found!</p>
            <p style={{ fontSize: '0.85rem' }}>Add a new task or change your filters to see items.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 14px',
                  borderRadius: '14px',
                  background: task.completed ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.06)',
                  border: task.completed ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(255,255,255,0.12)',
                  transition: 'all 0.2s ease',
                  opacity: task.completed ? 0.65 : 1
                }}
              >
                {/* Completion Checkbox */}
                <button
                  onClick={() => toggleTaskComplete(task.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: task.completed ? 'var(--accent-color)' : 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  {task.completed ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                </button>

                {/* Task Title & Details */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      fontSize: '0.95rem',
                      fontWeight: task.completed ? '500' : '600',
                      textDecoration: task.completed ? 'line-through' : 'none',
                      fontStyle: task.completed ? 'italic' : 'normal',
                      color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                      wordBreak: 'break-word',
                      display: 'block'
                    }}
                  >
                    {task.title}
                  </span>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '4px', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', color: 'var(--text-secondary)' }}>
                      {task.category}
                    </span>
                    {task.priority && (
                      <span
                        style={{
                          fontSize: '0.7rem',
                          padding: '2px 8px',
                          borderRadius: '10px',
                          background:
                            task.priority === 'High'
                              ? 'rgba(239, 68, 68, 0.2)'
                              : task.priority === 'Medium'
                              ? 'rgba(245, 158, 11, 0.2)'
                              : 'rgba(59, 130, 246, 0.2)',
                          color:
                            task.priority === 'High'
                              ? '#fca5a5'
                              : task.priority === 'Medium'
                              ? '#fde047'
                              : '#93c5fd'
                        }}
                      >
                        {task.priority}
                      </span>
                    )}
                  </div>
                </div>

                {/* Star Button */}
                <button
                  onClick={() => toggleTaskStar(task.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: task.starred ? '#facc15' : 'var(--text-muted)',
                    padding: '4px'
                  }}
                  title="Star Task"
                >
                  <Star size={18} fill={task.starred ? '#facc15' : 'none'} />
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => deleteTask(task.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-muted)',
                    padding: '4px',
                    borderRadius: '8px',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ef4444')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  title="Delete Task"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      {isAddModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddModalOpen(false)}>
          <div
            className="modal-content glass-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'var(--app-bg)', border: '1px solid var(--accent-color)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                ✨ Create New Task
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Task Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. Buy milk, Conquer the Galaxy..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  autoFocus
                  required
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(0,0,0,0.3)',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Category
                  </label>
                  <select
                    value={newTaskCategory}
                    onChange={(e) => setNewTaskCategory(e.target.value)}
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

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Priority
                  </label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value)}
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
                    <option value="Low">Low (Chill)</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High (Urgent)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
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
                  + Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
