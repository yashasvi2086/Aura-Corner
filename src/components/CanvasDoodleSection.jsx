import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Pen, Eraser, Download, RotateCcw, RotateCw, Trash2, Save,
  Circle, Square, Minus, ZoomIn, Grid3x3, Sun, Moon, Layers, X, Check
} from 'lucide-react';

const PALETTE_COLORS = [
  '#ffffff', '#f8fafc', '#fecdd3', '#fda4af', '#f472b6',
  '#e879f9', '#c084fc', '#a78bfa', '#818cf8', '#60a5fa',
  '#38bdf8', '#22d3ee', '#34d399', '#86efac', '#bef264',
  '#fde047', '#fb923c', '#f87171', '#94a3b8', '#1e1b4b',
  '#0f172a', '#000000', '#ff6b6b', '#ffeaa7', '#fd79a8'
];

const TOOLS = [
  { id: 'pen', label: 'Pen', icon: Pen },
  { id: 'marker', label: 'Marker', icon: Layers },
  { id: 'highlighter', label: 'Highlighter', icon: Sun },
  { id: 'eraser', label: 'Eraser', icon: Eraser }
];

const BG_PRESETS = [
  { id: 'blank', label: '✨ Blank Canvas', color: '#1a1a2e' },
  { id: 'graph', label: '📐 Graph Paper', color: '#0f172a' },
  { id: 'dots', label: '⬤ Dot Grid', color: '#0b0f1a' },
  { id: 'lined', label: '📒 Lined Notebook', color: '#111827' },
  { id: 'white', label: '☁️ White Paper', color: '#ffffff' }
];

export default function CanvasDoodleSection({ onSaveDrawing }) {
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState('pen');
  const [color, setColor] = useState('#ec4899');
  const [thickness, setThickness] = useState(4);
  const [bgPreset, setBgPreset] = useState('blank');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [saveTitle, setSaveTitle] = useState('');
  const [saveNote, setSaveNote] = useState('');
  const lastPos = useRef(null);

  const getCanvasCtx = () => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext('2d');
  };

  const drawBackground = useCallback((ctx, canvas, preset) => {
    const bg = BG_PRESETS.find(b => b.id === preset);
    ctx.fillStyle = bg?.color || '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (preset === 'graph') {
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 0.5;
      const step = 30;
      for (let x = 0; x <= canvas.width; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }
      // Major grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= canvas.width; x += step * 5) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += step * 5) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }
    } else if (preset === 'dots') {
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      const step = 28;
      for (let x = step; x < canvas.width; x += step) {
        for (let y = step; y < canvas.height; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (preset === 'lined') {
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.25)';
      ctx.lineWidth = 0.8;
      const step = 32;
      for (let y = step; y < canvas.height; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }
      // Red margin line
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(60, canvas.height); ctx.stroke();
    } else if (preset === 'white') {
      // Light grid for white paper
      ctx.strokeStyle = 'rgba(0,0,0,0.06)';
      ctx.lineWidth = 0.5;
      const step = 30;
      for (let x = 0; x <= canvas.width; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }
    }
  }, []);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    drawBackground(ctx, canvas, bgPreset);
    setHistory([]);
    setHistoryIndex(-1);
  }, [bgPreset, drawBackground]);

  useEffect(() => {
    initCanvas();
    const handleResize = () => initCanvas();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Redraw background overlay when bgPreset changes without clearing strokes
  const applyBackground = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    // Save current drawing
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    drawBackground(ctx, canvas, bgPreset);
    // Re-apply saved strokes
    if (history.length > 0 && historyIndex >= 0) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = history[historyIndex];
    }
    ctx.putImageData(imageData, 0, 0);
  }, [bgPreset, drawBackground, history, historyIndex]);

  const saveToHistory = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataURL = canvas.toDataURL();
    setHistory(prev => {
      const newHist = prev.slice(0, historyIndex + 1);
      return [...newHist, dataURL];
    });
    setHistoryIndex(prev => prev + 1);
  }, [historyIndex]);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const startDrawing = (e) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    const pos = getPos(e, canvas);
    lastPos.current = pos;
    setIsDrawing(true);

    const ctx = getCanvasCtx();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (e) => {
    e.preventDefault();
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = getCanvasCtx();
    const pos = getPos(e, canvas);

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = thickness * 3;
    } else if (tool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color + '55';
      ctx.lineWidth = thickness * 4;
    } else if (tool === 'marker') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color + 'cc';
      ctx.lineWidth = thickness * 2;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness;
    }

    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastPos.current = pos;
  };

  const stopDrawing = (e) => {
    if (!isDrawing) return;
    setIsDrawing(false);
    lastPos.current = null;
    const ctx = getCanvasCtx();
    ctx.globalCompositeOperation = 'source-over';
    saveToHistory();
  };

  const handleUndo = () => {
    if (historyIndex <= 0) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      drawBackground(ctx, canvas, bgPreset);
      setHistoryIndex(-1);
      return;
    }
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = history[historyIndex - 1];
    setHistoryIndex(prev => prev - 1);
  };

  const handleRedo = () => {
    if (historyIndex >= history.length - 1) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = history[historyIndex + 1];
    setHistoryIndex(prev => prev + 1);
  };

  const handleClear = () => {
    if (!window.confirm('Clear the entire canvas? This cannot be undone.')) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    drawBackground(ctx, canvas, bgPreset);
    setHistory([]);
    setHistoryIndex(-1);
  };

  const handleChangeBg = (id) => {
    setBgPreset(id);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    drawBackground(ctx, canvas, id);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `aura-doodle-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const handleSaveToNotes = () => {
    const canvas = canvasRef.current;
    const dataURL = canvas.toDataURL();
    const entry = {
      id: Date.now().toString(),
      title: saveTitle || 'Doodle Note ✏️',
      noteText: saveNote,
      category: '✏️ Doodles',
      imageUrl: dataURL,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      createdAt: new Date().toISOString()
    };
    if (onSaveDrawing) onSaveDrawing(entry);
    setIsSaveModalOpen(false);
    setSaveTitle('');
    setSaveNote('');
    alert('Doodle saved to Photo Notes! 🎨');
  };

  const bgColor = BG_PRESETS.find(b => b.id === bgPreset)?.color || '#1a1a2e';
  const isWhiteBg = bgPreset === 'white';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0', height: '100%' }}>

      {/* Top Toolbar */}
      <div className="glass-panel" style={{ padding: '12px 16px', marginBottom: '14px', borderRadius: '18px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Tool Selector */}
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            {TOOLS.map(t => {
              const IconComp = t.icon;
              const isActive = tool === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTool(t.id)}
                  title={t.label}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '12px',
                    border: isActive ? '1px solid var(--accent-color)' : '1px solid rgba(255,255,255,0.15)',
                    background: isActive ? 'var(--accent-light)' : 'rgba(255,255,255,0.06)',
                    color: isActive ? 'var(--accent-color)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.82rem',
                    fontWeight: '700',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <IconComp size={16} />
                  <span style={{ display: 'none' }}>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Stroke Thickness Slider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1', minWidth: '180px', maxWidth: '260px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', fontWeight: '700' }}>
              Stroke: {thickness}px
            </span>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>·</span>
              <input
                type="range"
                min="1"
                max="40"
                step="1"
                value={thickness}
                onChange={(e) => setThickness(parseInt(e.target.value))}
                style={{ flex: 1, accentColor: 'var(--accent-color)', cursor: 'pointer' }}
              />
              <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>●</span>
            </div>
          </div>

          {/* Background Paper Selector */}
          <div style={{ display: 'flex', gap: '6px', overflowX: 'auto' }}>
            {BG_PRESETS.map(bg => (
              <button
                key={bg.id}
                onClick={() => handleChangeBg(bg.id)}
                title={bg.label}
                style={{
                  padding: '5px 10px',
                  borderRadius: '10px',
                  border: bgPreset === bg.id ? '1px solid var(--accent-color)' : '1px solid rgba(255,255,255,0.12)',
                  background: bgPreset === bg.id ? 'var(--accent-light)' : 'rgba(255,255,255,0.05)',
                  color: bgPreset === bg.id ? 'var(--accent-color)' : 'var(--text-secondary)',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {bg.label}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <button className="icon-btn" onClick={handleUndo} title="Undo" style={{ width: '36px', height: '36px' }}>
              <RotateCcw size={16} />
            </button>
            <button className="icon-btn" onClick={handleRedo} title="Redo" style={{ width: '36px', height: '36px' }}>
              <RotateCw size={16} />
            </button>
            <button className="icon-btn" onClick={handleClear} title="Clear Canvas" style={{ width: '36px', height: '36px', color: '#f87171' }}>
              <Trash2 size={16} />
            </button>
            <button className="icon-btn" onClick={handleDownload} title="Download PNG" style={{ width: '36px', height: '36px' }}>
              <Download size={16} />
            </button>
            <button
              onClick={() => setIsSaveModalOpen(true)}
              style={{
                background: 'var(--header-gradient)',
                border: 'none',
                color: '#fff',
                padding: '8px 14px',
                borderRadius: '12px',
                fontWeight: '700',
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 14px var(--accent-glow)',
                whiteSpace: 'nowrap'
              }}
            >
              <Save size={15} /> Save to Notes
            </button>
          </div>
        </div>

        {/* Color Palette Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>🎨 Color:</span>
          {PALETTE_COLORS.map(c => (
            <button
              key={c}
              onClick={() => setColor(c)}
              title={c}
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                border: color === c ? '2px solid #fff' : '2px solid transparent',
                background: c,
                cursor: 'pointer',
                boxShadow: color === c ? `0 0 10px ${c}` : '0 2px 4px rgba(0,0,0,0.4)',
                transition: 'all 0.15s ease',
                flexShrink: 0,
                transform: color === c ? 'scale(1.3)' : 'scale(1)'
              }}
            />
          ))}
          {/* Custom Color Hex Input */}
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            title="Custom Color Picker"
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.3)',
              background: 'transparent',
              cursor: 'pointer',
              padding: '0'
            }}
          />
          {/* Active Color Preview */}
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: color,
            border: '2px solid rgba(255,255,255,0.5)',
            boxShadow: `0 0 12px ${color}80`,
            marginLeft: '4px'
          }} />
          {/* Tool info badge */}
          <span style={{
            padding: '3px 10px',
            borderRadius: '10px',
            background: 'var(--accent-light)',
            color: 'var(--accent-color)',
            fontSize: '0.72rem',
            fontWeight: '700',
            marginLeft: '4px'
          }}>
            {tool.charAt(0).toUpperCase() + tool.slice(1)} · {thickness}px
          </span>
        </div>
      </div>

      {/* Main Drawing Canvas */}
      <div
        className="glass-panel"
        style={{
          flex: 1,
          minHeight: '500px',
          borderRadius: '18px',
          overflow: 'hidden',
          position: 'relative',
          cursor: tool === 'eraser' ? 'cell' : 'crosshair'
        }}
      >
        <canvas
          ref={canvasRef}
          style={{ display: 'block', width: '100%', height: '100%', minHeight: '500px', touchAction: 'none' }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />

        {/* Canvas Hint Overlay (fades away on first draw) */}
        {history.length === 0 && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            pointerEvents: 'none',
            opacity: 0.3
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '8px' }}>✏️</div>
            <p style={{ fontFamily: 'var(--font-handwriting)', fontSize: '1.8rem', color: isWhiteBg ? '#666' : 'var(--text-secondary)' }}>
              Start drawing here...
            </p>
          </div>
        )}
      </div>

      {/* Save to Notes Modal */}
      {isSaveModalOpen && (
        <div className="modal-overlay" onClick={() => setIsSaveModalOpen(false)}>
          <div
            className="modal-content glass-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'var(--app-bg)', maxWidth: '440px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                🎨 Save Doodle to Photo Notes
              </h3>
              <button onClick={() => setIsSaveModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input
                type="text"
                placeholder="Give your doodle a title... e.g. Mind Map ✨"
                value={saveTitle}
                onChange={(e) => setSaveTitle(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(0,0,0,0.3)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9rem',
                  outline: 'none'
                }}
              />
              <textarea
                rows={3}
                placeholder="Add a note or description about this drawing..."
                value={saveNote}
                onChange={(e) => setSaveNote(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(0,0,0,0.3)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-handwriting)',
                  fontSize: '1.3rem',
                  outline: 'none',
                  resize: 'vertical'
                }}
              />

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => setIsSaveModalOpen(false)}
                  style={{
                    flex: 1, padding: '11px', borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: 'transparent', color: 'var(--text-secondary)',
                    fontWeight: '600', cursor: 'pointer'
                  }}
                >Cancel</button>
                <button
                  onClick={handleSaveToNotes}
                  style={{
                    flex: 1, padding: '11px', borderRadius: '12px',
                    border: 'none', background: 'var(--header-gradient)',
                    color: '#fff', fontWeight: '700', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                  }}
                >
                  <Check size={16} /> Save Doodle
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
