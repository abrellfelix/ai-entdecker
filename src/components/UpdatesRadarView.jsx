import React, { useState } from 'react';
import {
  BookOpen,
  Radar,
  ExternalLink,
  Sparkles,
  CheckCheck,
  Loader2,
  Plus,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Clock
} from 'lucide-react';
import { turnUpdateIntoExercise } from '../utils/aiClient.js';
import { copyToClipboard, openInGemini } from '../utils/geminiBridge.js';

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
  completedTasks = [],
  hasApiKey,
  apiConfig,
  onToggleTask,
  onMarkSeen,
  onAddCustomTask,
  onToast
}) {
  const [category, setCategory] = useState('Alle');
  const [loadingId, setLoadingId] = useState(null);
  const [savedIds, setSavedIds] = useState({});
  const [expandedExIds, setExpandedExIds] = useState({});
  const [expandedBgIds, setExpandedBgIds] = useState({});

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

  const toggleExerciseOpen = (item) => {
    if (!seenUpdateIds.includes(item.id)) {
      onMarkSeen([item.id]);
    }
    setExpandedExIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
  };

  const handleToggleExerciseDone = (item) => {
    if (!item.exercise?.id || !onToggleTask) return;
    if (!seenUpdateIds.includes(item.id)) {
      onMarkSeen([item.id]);
    }
    onToggleTask(item.exercise.id);
  };

  const handleDeepDiveUpdate = async (item) => {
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
          sourceLabel: 'KI-Vertiefung'
        });
        setSavedIds((prev) => ({ ...prev, [item.id]: true }));
        onToast('Zusätzliche Übung per KI in „Eigene Impulse“ erstellt!');
      } catch (err) {
        onToast(err.message || 'KI-Erstellung fehlgeschlagen – probiere es später erneut.');
      } finally {
        setLoadingId(null);
      }
      return;
    }

    const copied = await openInGemini(
      `Erkläre mir diese Google-AI-Neuheit kurz auf verständlichem Deutsch und gib mir 2 weiterführende 10-Minuten-Übungen dazu:\n"${item.title}"\nQuelle: ${item.url}`
    );
    onToast(copied ? 'Vertiefungs-Prompt kopiert & Gemini geöffnet!' : 'Gemini geöffnet!');
  };

  const handleFallbackConvert = async (item) => {
    if (!seenUpdateIds.includes(item.id)) {
      onMarkSeen([item.id]);
    }
    if (hasApiKey) {
      await handleDeepDiveUpdate(item);
      return;
    }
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
          Relevante Google-AI-Updates werden jede Woche automatisch auf Deutsch aufbereitet und direkt mit einer abhakbaren 10-Minuten-Übung verknüpft.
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
          const ex = item.exercise;
          const isExDone = Boolean(ex?.id && completedTasks.includes(ex.id));
          const isExOpen = Boolean(expandedExIds[item.id]);

          return (
            <article key={item.id} className={`update-card ${isUnread ? 'unread' : ''}`}>
              <div className="update-card-top">
                <div className="inline-row" style={{ gap: 6 }}>
                  {isUnread && <span className="tag tag-new">Neu</span>}
                  <span className="tag tag-neutral">{item.category}</span>
                  {ex && (
                    <span className={`tag ${isExDone ? 'tag-free' : 'tag-accent'}`}>
                      {isExDone ? (
                        <>
                          <Check size={11} /> Erledigt
                        </>
                      ) : (
                        `Übung · ${ex.durationMin || 10} Min.`
                      )}
                    </span>
                  )}
                </div>
                <span className="update-date">{formatDateDe(item.date)}</span>
              </div>

              <h3 className="update-title">{item.title}</h3>
              <p className="update-summary">{item.summaryDe}</p>

              {ex ? (
                <div className="update-practice-box" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div
                    className="update-practice-trigger"
                    onClick={() => toggleExerciseOpen(item)}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8
                      }}
                    >
                      <strong style={{ marginBottom: 0 }}>{ex.title}</strong>
                      <button
                        id={`toggle-update-ex-${item.id}`}
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ minHeight: 28, padding: '2px 6px' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleExerciseOpen(item);
                        }}
                        aria-expanded={isExOpen}
                      >
                        {isExOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        {isExOpen ? 'Zuklappen' : 'Anleitung'}
                      </button>
                    </div>

                    {!isExOpen && (
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, marginTop: 4 }}>
                        <Clock size={13} style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{ex.summary || item.practiceIdeaDe}</span>
                      </div>
                    )}
                  </div>

                  {isExOpen && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {ex.background && ex.background.whyItMatters && (
                        <div className="background-box background-box-compact">
                          <button
                            id={`update-bg-toggle-${item.id}`}
                            type="button"
                            className="background-toggle-btn"
                            onClick={() =>
                              setExpandedBgIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                            }
                            aria-expanded={Boolean(expandedBgIds[item.id])}
                          >
                            <span className="background-toggle-label">
                              <BookOpen size={14} />
                              Hintergrundwissen lesen
                            </span>
                            {expandedBgIds[item.id] ? (
                              <ChevronUp size={15} />
                            ) : (
                              <ChevronDown size={15} />
                            )}
                          </button>
                          {expandedBgIds[item.id] && (
                            <div className="background-panel">
                              <div className="background-block">
                                <strong>Warum das wichtig ist</strong>
                                <p>{ex.background.whyItMatters}</p>
                              </div>
                              {ex.background.proTip && (
                                <div className="background-block">
                                  <strong>Praxis-Tipp</strong>
                                  <p>{ex.background.proTip}</p>
                                </div>
                              )}
                              {ex.background.goodToKnow && (
                                <div className="background-block">
                                  <strong>Gut zu wissen</strong>
                                  <p>{ex.background.goodToKnow}</p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      {ex.steps && ex.steps.length > 0 && (
                        <ol className="task-steps" style={{ fontSize: '0.82rem', paddingLeft: 18 }}>
                          {ex.steps.map((s, idx) => (
                            <li key={idx}>{s}</li>
                          ))}
                        </ol>
                      )}
                      {ex.examplePrompt && (
                        <div className="prompt-box" style={{ padding: 10, background: 'var(--bg-surface)' }}>
                          <div className="prompt-box-header">
                            <span>Beispiel-Prompt</span>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              style={{ minHeight: 30, padding: '4px 8px', fontSize: '0.75rem' }}
                              onClick={async () => {
                                const ok = await copyToClipboard(ex.examplePrompt);
                                onToast(ok ? 'Prompt kopiert!' : 'Bitte manuell markieren.');
                              }}
                            >
                              <Copy size={12} />
                              Kopieren
                            </button>
                          </div>
                          <div className="prompt-box-text" style={{ fontSize: '0.8rem' }}>
                            {ex.examplePrompt}
                          </div>
                        </div>
                      )}
                      {ex.toolUrl && (
                        <a
                          href={ex.toolUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-soft btn-sm"
                          style={{ alignSelf: 'flex-start' }}
                        >
                          <ExternalLink size={13} />
                          {ex.toolName || 'Tool öffnen'}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                item.practiceIdeaDe && (
                  <div className="update-practice-box">
                    <strong>10-Minuten-Übungsidee</strong>
                    {item.practiceIdeaDe}
                  </div>
                )
              )}

              <div className="update-card-actions">
                {ex ? (
                  <>
                    <button
                      id={`done-update-${item.id}`}
                      type="button"
                      className={`btn btn-sm ${isExDone ? 'btn-soft' : 'btn-primary'}`}
                      onClick={() => handleToggleExerciseDone(item)}
                    >
                      <Check size={14} />
                      {isExDone ? 'Übung erledigt' : 'Übung abhaken'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={isLoading}
                      onClick={() => handleDeepDiveUpdate(item)}
                    >
                      {isLoading ? (
                        <Loader2 size={14} className="spin" />
                      ) : isSaved ? (
                        <Check size={14} />
                      ) : (
                        <Sparkles size={14} />
                      )}
                      {hasApiKey ? 'Weitere KI-Übung' : 'Vertiefen'}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      id={`convert-update-${item.id}`}
                      type="button"
                      className={`btn btn-sm ${isSaved ? 'btn-soft' : 'btn-primary'}`}
                      disabled={isLoading}
                      onClick={() => handleFallbackConvert(item)}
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
                  </>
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
