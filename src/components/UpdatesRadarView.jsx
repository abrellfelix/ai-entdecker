import React, { useState } from 'react';
import {
  Radar,
  ExternalLink,
  Sparkles,
  CheckCheck,
  Loader2,
  Plus,
  Check
} from 'lucide-react';
import { turnUpdateIntoExercise } from '../utils/aiClient.js';
import { openInGemini } from '../utils/geminiBridge.js';

const CATEGORIES = ['Alle', 'Gemini', 'Bild & Video', 'Wissen & Notebook', 'Antigravity', 'Abo & Extras'];

function formatDateDe(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('de-DE', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function UpdatesRadarView({
  updatesData,
  seenUpdateIds,
  hasApiKey,
  apiConfig,
  onMarkSeen,
  onAddCustomTask,
  onToast
}) {
  const [category, setCategory] = useState('Alle');
  const [loadingId, setLoadingId] = useState(null);
  const [savedIds, setSavedIds] = useState({});

  const items = updatesData?.items || [];
  const unreadItems = items.filter((item) => !seenUpdateIds.includes(item.id));
  const filtered =
    category === 'Alle' ? items : items.filter((item) => item.category === category);

  const currentMonthLabel = new Date().toLocaleDateString('de-DE', {
    month: 'long',
    year: 'numeric'
  });

  const handleMonthlyRadar = async () => {
    const prompt = `Was sind die 5 wichtigsten und praktischsten Neuerungen rund um Google Gemini, Google AI Pro, Nano Banana, Google Flow, Gemini Notebook und Google Antigravity im ${currentMonthLabel}? Erkläre jede Neuerung kurz auf Deutsch ohne Fachjargon und gib mir jeweils eine 10-Minuten-Übung zum Ausprobieren.`;
    const copied = await openInGemini(prompt);
    onToast(copied ? 'Monats-Radar-Prompt kopiert & Gemini geöffnet!' : 'Gemini geöffnet.');
  };

  const handleConvertUpdate = async (item) => {
    if (!seenUpdateIds.includes(item.id)) {
      onMarkSeen([item.id]);
    }

    if (hasApiKey) {
      setLoadingId(item.id);
      try {
        const exercise = await turnUpdateIntoExercise(apiConfig, item);
        onAddCustomTask({
          title: exercise.title,
          durationMin: exercise.durationMin,
          tier: item.category === 'Abo & Extras' || item.category === 'Antigravity' ? 'pro' : 'free',
          toolName: item.source || 'Neuheiten-Übung',
          toolUrl: item.url || 'https://gemini.google.com/app',
          summary: exercise.summaryDe,
          steps: exercise.steps,
          examplePrompt: exercise.examplePrompt,
          sourceLabel: 'Aus Neuheiten'
        });
        setSavedIds((prev) => ({ ...prev, [item.id]: true }));
        onToast('10-Min-Übung per KI erstellt & zur Checkliste hinzugefügt!');
      } catch (err) {
        onToast(err.message || 'KI-Erstellung fehlgeschlagen – nutze den direkten Speichern-Button.');
      } finally {
        setLoadingId(null);
      }
      return;
    }

    // Without API key: save ready 10-min exercise locally AND open helpful Gemini prompt
    onAddCustomTask({
      title: `Neuheit testen: ${item.title}`,
      durationMin: 10,
      tier: item.category === 'Abo & Extras' || item.category === 'Antigravity' ? 'pro' : 'free',
      toolName: item.source || 'Google AI',
      toolUrl: item.url || 'https://gemini.google.com/app',
      summary: item.practiceIdeaDe || item.summaryDe,
      examplePrompt: `Erkläre mir diese Google-AI-Neuheit kurz auf Deutsch und gib mir eine 10-Minuten-Übung dazu: "${item.title}" (${item.url})`,
      sourceLabel: 'Aus Neuheiten'
    });
    setSavedIds((prev) => ({ ...prev, [item.id]: true }));
    const copied = await openInGemini(
      `Erkläre mir diese Google-AI-Neuheit kurz auf verständlichem Deutsch und gib mir eine 10-Minuten-Übung dazu:\n"${item.title}"\nQuelle: ${item.url}`
    );
    onToast(
      copied
        ? 'Als Übung gespeichert, Prompt kopiert & Gemini geöffnet!'
        : 'Als Übung gespeichert & Gemini geöffnet!'
    );
  };

  const handleQuickSave = (item) => {
    onAddCustomTask({
      title: `Neuheit testen: ${item.title}`,
      durationMin: 10,
      tier: item.category === 'Abo & Extras' || item.category === 'Antigravity' ? 'pro' : 'free',
      toolName: item.source || 'Google AI',
      toolUrl: item.url || 'https://gemini.google.com/app',
      summary: item.practiceIdeaDe || item.summaryDe,
      sourceLabel: 'Aus Neuheiten'
    });
    setSavedIds((prev) => ({ ...prev, [item.id]: true }));
    if (!seenUpdateIds.includes(item.id)) onMarkSeen([item.id]);
    onToast('Zur Checkliste „Eigene Impulse“ hinzugefügt!');
  };

  return (
    <section aria-labelledby="updates-heading">
      <div className="page-intro">
        <div className="inline-row" style={{ justifyContent: 'space-between' }}>
          <h1 id="updates-heading">Neuheiten & Am Ball bleiben</h1>
          {unreadItems.length > 0 && (
            <button
              id="mark-all-read-btn"
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                onMarkSeen(items.map((i) => i.id));
                onToast('Alle Neuheiten als gelesen markiert.');
              }}
            >
              <CheckCheck size={15} />
              Alle gelesen ({unreadItems.length})
            </button>
          )}
        </div>
        <p className="page-intro-lead">
          So verlierst du garantiert nie den Anschluss: Diese Übersicht wird automatisch jede Woche über offizielle Google-Quellen aktualisiert.
          {updatesData?.lastUpdated && (
            <> Letzter Stand: <strong>{formatDateDe(updatesData.lastUpdated)}</strong>.</>
          )}
        </p>
      </div>

      <div className="radar-banner">
        <div className="radar-banner-content">
          <h2>
            <Radar size={20} style={{ color: 'var(--accent)' }} />
            Monats-Radar für {currentMonthLabel}
          </h2>
          <p>
            Willst du heute tagesaktuelle Durchbrüche mit Live-Websuche erfahren? Öffne unseren fertigen Monats-Radar-Prompt mit 1 Klick direkt in Gemini.
          </p>
        </div>
        <button id="monthly-radar-btn" type="button" className="btn btn-primary" onClick={handleMonthlyRadar}>
          <ExternalLink size={16} />
          Gemini nach Trends fragen
        </button>
      </div>

      <div className="toolbar">
        <div className="filter-chips" role="group" aria-label="Kategorien">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="updates-grid">
        {filtered.map((item) => {
          const isUnread = !seenUpdateIds.includes(item.id);
          const isSaved = Boolean(savedIds[item.id]);
          const isLoading = loadingId === item.id;

          return (
            <article key={item.id} className={`update-card ${isUnread ? 'unread' : ''}`}>
              <div className="update-card-top">
                <div className="inline-row" style={{ gap: 6 }}>
                  {isUnread && <span className="tag tag-new">Neu</span>}
                  <span className="tag tag-neutral">{item.category}</span>
                </div>
                <span className="update-date">{formatDateDe(item.date)}</span>
              </div>

              <h3 className="update-title">{item.title}</h3>
              <p className="update-summary">{item.summaryDe}</p>

              {item.practiceIdeaDe && (
                <div className="update-practice-box">
                  <strong>10-Minuten-Übungsidee</strong>
                  {item.practiceIdeaDe}
                </div>
              )}

              <div className="update-card-actions">
                <button
                  id={`convert-update-${item.id}`}
                  type="button"
                  className={`btn btn-sm ${isSaved ? 'btn-soft' : 'btn-primary'}`}
                  disabled={isLoading}
                  onClick={() => handleConvertUpdate(item)}
                >
                  {isLoading ? (
                    <Loader2 size={14} className="spin" />
                  ) : isSaved ? (
                    <Check size={14} />
                  ) : (
                    <Sparkles size={14} />
                  )}
                  {hasApiKey ? 'In 10-Min-Übung verwandeln' : 'Übung & in Gemini erklären'}
                </button>
                {!isSaved && hasApiKey && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleQuickSave(item)}
                  >
                    <Plus size={14} />
                    Merken
                  </button>
                )}
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      if (isUnread) onMarkSeen([item.id]);
                    }}
                  >
                    <ExternalLink size={14} />
                    Quelle
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
