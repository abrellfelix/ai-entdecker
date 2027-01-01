import React, { useState } from 'react';
import {
  Check,
  Clock,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  MessageSquare,
  Sparkles,
  StickyNote,
  Trash2
} from 'lucide-react';
import { copyToClipboard } from '../utils/geminiBridge.js';

export default function TaskCard({
  task,
  done,
  note,
  onToggle,
  onUpdateNote,
  onAskAI,
  onDeepDive,
  onDeleteCustom,
  onToast
}) {
  const [expanded, setExpanded] = useState(false);

  const handleCopyPrompt = async () => {
    const ok = await copyToClipboard(task.examplePrompt);
    onToast(ok ? 'Beispiel-Prompt kopiert!' : 'Bitte Prompt manuell markieren.');
  };

  const hasDetails =
    (task.steps && task.steps.length > 0) ||
    Boolean(task.examplePrompt) ||
    Boolean(note) ||
    !task.sourceLabel;

  return (
    <article className={`task-card ${done ? 'done' : ''}`} id={`card-${task.id}`}>
      <div className="task-top-row">
        <button
          id={`check-${task.id}`}
          type="button"
          className={`task-check-btn ${done ? 'checked' : ''}`}
          onClick={() => onToggle(task.id)}
          aria-pressed={done}
          aria-label={done ? `${task.title} als offen markieren` : `${task.title} abhaken`}
        >
          {done && <Check size={16} strokeWidth={3} />}
        </button>

        <div className="task-main">
          <div className="task-title-row">
            <button
              type="button"
              className="task-title"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {task.title}
            </button>
          </div>

          {task.summary && <p className="task-summary">{task.summary}</p>}

          <div className="task-meta-row">
            <span className={`tag ${task.tier === 'pro' ? 'tag-pro' : 'tag-free'}`}>
              {task.tier === 'pro' ? 'Google AI Pro' : 'Kostenlos'}
            </span>
            {task.sourceLabel && <span className="tag tag-accent">{task.sourceLabel}</span>}
            {task.toolName && <span className="tag tag-neutral">{task.toolName}</span>}
            {task.durationMin > 0 && (
              <span className="task-duration">
                <Clock size={13} />
                ca. {task.durationMin} Min.
              </span>
            )}
            {note && note.trim().length > 0 && (
              <span className="task-duration" style={{ color: 'var(--accent-text)' }}>
                <StickyNote size={13} />
                Notiz gespeichert
              </span>
            )}
          </div>
        </div>

        <button
          id={`expand-${task.id}`}
          type="button"
          className="task-expand-btn"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Details schließen' : 'Details öffnen'}
        >
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      {expanded && hasDetails && (
        <div className="task-details">
          {task.steps && task.steps.length > 0 && (
            <div>
              <div className="form-label" style={{ marginBottom: 6 }}>
                Schritt für Schritt
              </div>
              <ol className="task-steps">
                {task.steps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>
          )}

          {task.examplePrompt && (
            <div className="prompt-box">
              <div className="prompt-box-header">
                <span>Beispiel-Prompt zum Ausprobieren</span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyPrompt}>
                  <Copy size={13} />
                  Kopieren
                </button>
              </div>
              <div className="prompt-box-text">{task.examplePrompt}</div>
            </div>
          )}

          <div className="task-actions-bar">
            {task.toolUrl && (
              <a
                href={task.toolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLink size={14} />
                {task.toolName || 'Tool öffnen'}
              </a>
            )}
            {onAskAI && (
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => onAskAI(task)}
              >
                <MessageSquare size={14} />
                KI fragen
              </button>
            )}
            {onDeepDive && (
              <button
                id={`deepdive-${task.id}`}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onDeepDive(task)}
              >
                <Sparkles size={14} />
                Vertiefen & Impulse
              </button>
            )}
            {onDeleteCustom && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => onDeleteCustom(task.id)}
              >
                <Trash2 size={14} />
                Entfernen
              </button>
            )}
          </div>

          <div className="notes-panel">
            <label htmlFor={`note-${task.id}`} className="notes-label">
              <StickyNote size={14} />
              Meine Notiz (bleibt lokal auf diesem Gerät)
            </label>
            <textarea
              id={`note-${task.id}`}
              className="textarea"
              placeholder="Was hat gut geklappt? Eigene Idee oder Link festhalten..."
              value={note || ''}
              onChange={(e) => onUpdateNote(task.id, e.target.value)}
            />
          </div>
        </div>
      )}
    </article>
  );
}
