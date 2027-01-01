import React, { useState } from 'react';
import {
  BookOpen,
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
import { stripMarkdown } from '../utils/aiClient.js';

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
  const [showBackground, setShowBackground] = useState(false);

  const handleCopyPrompt = async () => {
    const ok = await copyToClipboard(task.examplePrompt);
    onToast(ok ? 'Beispiel-Prompt kopiert!' : 'Bitte Prompt manuell markieren.');
  };

  const hasBackground = Boolean(task.background && task.background.whyItMatters);
  // Every card can always be expanded so notes, links, Ask AI, and delete stay accessible
  const hasDetails = true;
  const cleanTitle = stripMarkdown(task.title);
  const cleanSummary = stripMarkdown(task.summary);

  const handleCardHeaderClick = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <article className={`task-card ${done ? 'done' : ''}`} id={`card-${task.id}`}>
      <div
        className="task-top-row clickable"
        onClick={handleCardHeaderClick}
      >
        <button
          id={`check-${task.id}`}
          type="button"
          className={`task-check-btn ${done ? 'checked' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggle(task.id);
          }}
          aria-pressed={done}
          aria-label={done ? `${cleanTitle} als offen markieren` : `${cleanTitle} abhaken`}
        >
          {done && <Check size={16} strokeWidth={3} />}
        </button>

        <div className="task-main">
          <div className="task-title-row">
            <span className="task-title">{cleanTitle}</span>
          </div>

          {cleanSummary && <p className="task-summary">{cleanSummary}</p>}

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

        <div className="task-row-controls">
          {onDeleteCustom && (
            <button
              id={`delete-quick-${task.id}`}
              type="button"
              className="task-delete-quick-btn"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteCustom(task.id);
              }}
              title="Übung entfernen"
              aria-label={`${cleanTitle} entfernen`}
            >
              <Trash2 size={16} />
            </button>
          )}
          <button
            id={`expand-${task.id}`}
            type="button"
            className="task-expand-btn"
            onClick={(e) => {
              e.stopPropagation();
              setExpanded((prev) => !prev);
            }}
            aria-expanded={expanded}
            aria-label={expanded ? 'Details schließen' : 'Details öffnen'}
          >
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {expanded && hasDetails && (
        <div className="task-details">
          {hasBackground && (
            <div className="background-box">
              <button
                id={`bg-toggle-${task.id}`}
                type="button"
                className="background-toggle-btn"
                onClick={() => setShowBackground((prev) => !prev)}
                aria-expanded={showBackground}
              >
                <span className="background-toggle-label">
                  <BookOpen size={16} />
                  Hintergrundwissen: Was steckt dahinter?
                </span>
                {showBackground ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
              </button>

              {showBackground && (
                <div className="background-panel" id={`bg-panel-${task.id}`}>
                  <div className="background-block">
                    <strong>Warum das wichtig ist</strong>
                    <p>{task.background.whyItMatters}</p>
                  </div>
                  {task.background.proTip && (
                    <div className="background-block">
                      <strong>Praxis-Tipp</strong>
                      <p>{task.background.proTip}</p>
                    </div>
                  )}
                  {task.background.goodToKnow && (
                    <div className="background-block">
                      <strong>Gut zu wissen</strong>
                      <p>{task.background.goodToKnow}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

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
                id={`delete-${task.id}`}
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => onDeleteCustom(task.id)}
              >
                <Trash2 size={14} />
                Übung entfernen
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
