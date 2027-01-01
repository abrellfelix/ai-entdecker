import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Plus,
  Radar
} from 'lucide-react';
import { LEARNING_PATHS } from '../data/curriculum.js';
import TaskCard from './TaskCard.jsx';

export default function LearningPathsView({
  state,
  metrics,
  newsExercises = [],
  onToggleTask,
  onUpdateNote,
  onAskAI,
  onDeepDive,
  onOpenQuiz,
  onDeleteCustomTask,
  onAddManualTask,
  onToast
}) {
  const [selectedPathId, setSelectedPathId] = useState('all');
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [collapsedModules, setCollapsedModules] = useState({});

  const toggleModuleCollapse = (moduleId) => {
    setCollapsedModules((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const normalizedQuery = query.trim().toLowerCase();

  const matchesFilter = (task) => {
    const done = state.completedTasks.includes(task.id);
    if (filter === 'open' && done) return false;
    if (filter === 'free' && task.tier !== 'free') return false;
    if (filter === 'pro' && task.tier !== 'pro') return false;
    if (!normalizedQuery) return true;
    const hay = `${task.title} ${task.summary || ''} ${task.toolName || ''}`.toLowerCase();
    return hay.includes(normalizedQuery);
  };

  const visiblePaths = useMemo(() => {
    if (selectedPathId === 'custom' || selectedPathId === 'news') return [];
    const base =
      selectedPathId === 'all'
        ? LEARNING_PATHS
        : LEARNING_PATHS.filter((p) => p.id === selectedPathId);
    return base
      .map((path) => ({
        ...path,
        modules: path.modules
          .map((mod) => ({
            ...mod,
            visibleTasks: mod.tasks.filter(matchesFilter)
          }))
          .filter((mod) => mod.visibleTasks.length > 0 || (!normalizedQuery && filter === 'all'))
      }))
      .filter((path) => path.modules.length > 0);
  }, [selectedPathId, filter, normalizedQuery, state.completedTasks]);

  const visibleCustomTasks = useMemo(
    () => state.customTasks.filter(matchesFilter),
    [state.customTasks, filter, normalizedQuery, state.completedTasks]
  );

  const newsDoneCount = useMemo(
    () => newsExercises.filter((t) => state.completedTasks.includes(t.id)).length,
    [newsExercises, state.completedTasks]
  );

  const visibleNewsExercises = useMemo(
    () => newsExercises.filter(matchesFilter),
    [newsExercises, filter, normalizedQuery, state.completedTasks]
  );

  return (
    <section aria-labelledby="learn-heading">
      <div className="page-intro">
        <h1 id="learn-heading">Deine KI-Lernpfade</h1>
        <p className="page-intro-lead">
          Wähle dein Tempo: Starte kostenlos ohne Vorkenntnisse, schöpfe dein Google-AI-Pro-Abo aus oder gehe mit Antigravity in die Profi-Automatisierung.
        </p>

        <div className="progress-summary-strip">
          <div className="progress-summary-text">
            <span className="progress-summary-label">Gesamtfortschritt</span>
            <span className="progress-summary-value">
              {metrics.completedCount} von {metrics.totalTasks} Aufgaben erledigt
            </span>
          </div>
          <div className="progress-bar-wrap">
            <div className="progress-track" role="progressbar" aria-valuenow={metrics.overallPct} aria-valuemin={0} aria-valuemax={100}>
              <div
                className={`progress-fill ${metrics.overallPct === 100 ? 'complete' : ''}`}
                style={{ width: `${metrics.overallPct}%` }}
              />
            </div>
            <span className="progress-pct">{metrics.overallPct}%</span>
          </div>
        </div>
      </div>

      <div className="path-selector-grid" role="tablist" aria-label="Lernpfad auswählen">
        <button
          id="path-tab-all"
          type="button"
          role="tab"
          aria-selected={selectedPathId === 'all'}
          className={`path-tab-card ${selectedPathId === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedPathId('all')}
        >
          <div className="path-tab-top">
            <span className="path-tab-title">Alle Pfade</span>
            <span className="tag tag-neutral">{metrics.coreCompleted}/{metrics.totalCore}</span>
          </div>
          <span className="path-tab-meta">Kompletter Überblick über alle 7 Module</span>
        </button>

        {LEARNING_PATHS.map((path) => {
          const prog = metrics.pathProgress[path.id] || { done: 0, total: 0, pct: 0 };
          return (
            <button
              key={path.id}
              id={`path-tab-${path.id}`}
              type="button"
              role="tab"
              aria-selected={selectedPathId === path.id}
              className={`path-tab-card ${selectedPathId === path.id ? 'active' : ''}`}
              onClick={() => setSelectedPathId(path.id)}
            >
              <div className="path-tab-top">
                <span className="path-tab-title">{path.title}</span>
                <span className={`tag ${path.tier === 'free' ? 'tag-free' : path.tier === 'pro' ? 'tag-pro' : 'tag-expert'}`}>
                  {path.tier === 'free' ? 'Kostenlos' : path.tier === 'pro' ? 'AI Pro' : 'Profi'}
                </span>
              </div>
              <span className="path-tab-meta">
                {prog.done}/{prog.total} erledigt · {path.subtitle}
              </span>
            </button>
          );
        })}

        <button
          id="path-tab-news"
          type="button"
          role="tab"
          aria-selected={selectedPathId === 'news'}
          className={`path-tab-card ${selectedPathId === 'news' ? 'active' : ''}`}
          onClick={() => setSelectedPathId('news')}
        >
          <div className="path-tab-top">
            <span className="path-tab-title">News-Übungen</span>
            <span className="tag tag-accent">{newsDoneCount}/{newsExercises.length}</span>
          </div>
          <span className="path-tab-meta">Automatisch aus Google-AI-Neuheiten erstellt</span>
        </button>

        <button
          id="path-tab-custom"
          type="button"
          role="tab"
          aria-selected={selectedPathId === 'custom'}
          className={`path-tab-card ${selectedPathId === 'custom' ? 'active' : ''}`}
          onClick={() => setSelectedPathId('custom')}
        >
          <div className="path-tab-top">
            <span className="path-tab-title">Eigene Impulse</span>
            <span className="tag tag-neutral">{state.customTasks.length}</span>
          </div>
          <span className="path-tab-meta">Deine gespeicherten Vertiefungen</span>
        </button>
      </div>

      <div className="toolbar">
        <div className="filter-chips" role="group" aria-label="Aufgaben filtern">
          {[
            { id: 'all', label: 'Alle' },
            { id: 'open', label: 'Offen' },
            { id: 'free', label: 'Kostenlos' },
            { id: 'pro', label: 'Google AI Pro' }
          ].map((chip) => (
            <button
              key={chip.id}
              id={`filter-${chip.id}`}
              type="button"
              className={`chip ${filter === chip.id ? 'active' : ''}`}
              onClick={() => setFilter(chip.id)}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="search-box">
          <Search size={16} className="search-box-icon" />
          <input
            id="learn-search-input"
            type="search"
            className="search-input"
            placeholder="Thema oder Tool suchen..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Aufgaben durchsuchen"
          />
        </div>
      </div>

      {selectedPathId === 'news' && (
        <div className="modules-stack" style={{ marginBottom: 18 }}>
          <section className="module-section" id="module-news-exercises">
            <div className="module-header" style={{ cursor: 'default' }}>
              <div className="module-header-info">
                <div className="module-title-row">
                  <Radar size={18} style={{ color: 'var(--accent)' }} />
                  <h2 className="module-title">Aktuelle Übungen aus den News</h2>
                  <span className="tag tag-accent">
                    {newsDoneCount}/{newsExercises.length}
                  </span>
                </div>
                <p className="module-subtitle">
                  Direkt aus Google-AI-Neuheiten erstellte 10-Minuten-Übungen – für alle Nutzer sofort abhakbar, ganz ohne eigenen API-Key.
                </p>
              </div>
            </div>
            <div className="module-body">
              {visibleNewsExercises.length === 0 ? (
                <div className="empty-state">
                  <Radar size={24} style={{ color: 'var(--accent)' }} />
                  <p>Keine News-Übungen für diesen Filter gefunden. Probiere „Alle“ oder leere die Suche.</p>
                </div>
              ) : (
                visibleNewsExercises.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    done={state.completedTasks.includes(task.id)}
                    note={state.taskNotes[task.id]}
                    onToggle={onToggleTask}
                    onUpdateNote={onUpdateNote}
                    onAskAI={onAskAI}
                    onDeepDive={onDeepDive}
                    onToast={onToast}
                  />
                ))
              )}
            </div>
          </section>
        </div>
      )}

      {(selectedPathId === 'custom' || (selectedPathId === 'all' && visibleCustomTasks.length > 0)) && (
        <div className="modules-stack" style={{ marginBottom: 18 }}>
          <section className="module-section">
            <div className="module-header" style={{ cursor: 'default' }}>
              <div className="module-header-info">
                <div className="module-title-row">
                  <Sparkles size={18} style={{ color: 'var(--accent)' }} />
                  <h2 className="module-title">Meine eigenen Impulse & Vertiefungen</h2>
                  <span className="tag tag-accent">{visibleCustomTasks.length}</span>
                </div>
                <p className="module-subtitle">
                  Hier landen Bonus-Impulse, KI-generierte Folgeübungen und selbst angelegte Ideen.
                </p>
              </div>
              <button
                id="add-manual-task-btn"
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onAddManualTask}
              >
                <Plus size={14} />
                Eigene Übung
              </button>
            </div>
            <div className="module-body">
              {visibleCustomTasks.length === 0 ? (
                <div className="empty-state">
                  <Sparkles size={24} style={{ color: 'var(--accent)' }} />
                  <p>
                    Du hast noch keine eigenen Impulse gespeichert. Öffne bei einer Aufgabe{' '}
                    <strong>„Vertiefen & Impulse“</strong> oder erstelle oben rechts eine eigene Übung!
                  </p>
                </div>
              ) : (
                visibleCustomTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    done={state.completedTasks.includes(task.id)}
                    note={state.taskNotes[task.id]}
                    onToggle={onToggleTask}
                    onUpdateNote={onUpdateNote}
                    onAskAI={onAskAI}
                    onDeepDive={onDeepDive}
                    onDeleteCustom={onDeleteCustomTask}
                    onToast={onToast}
                  />
                ))
              )}
            </div>
          </section>
        </div>
      )}

      {selectedPathId !== 'custom' && selectedPathId !== 'news' && (
        <div className="modules-stack">
          {visiblePaths.length === 0 ? (
            <div className="empty-state">
              <p>Keine Aufgaben für diesen Filter gefunden. Probiere „Alle“ oder leere die Suche.</p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setFilter('all');
                  setQuery('');
                }}
              >
                Filter zurücksetzen
              </button>
            </div>
          ) : (
            visiblePaths.map((path) => (
              <React.Fragment key={path.id}>
                {path.modules.map((mod) => {
                  const doneCount = mod.tasks.filter((t) => state.completedTasks.includes(t.id)).length;
                  const totalCount = mod.tasks.length;
                  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
                  const isCollapsed = Boolean(collapsedModules[mod.id]);
                  const quizResult = state.quizResults[mod.id];

                  return (
                    <section className="module-section" key={mod.id} id={`module-${mod.id}`}>
                      <button
                        type="button"
                        className="module-header"
                        onClick={() => toggleModuleCollapse(mod.id)}
                        aria-expanded={!isCollapsed}
                      >
                        <div className="module-header-info">
                          <div className="module-title-row">
                            <h2 className="module-title">{mod.title}</h2>
                            <span className={`tag ${mod.tier === 'free' ? 'tag-free' : 'tag-pro'}`}>
                              {mod.tier === 'free' ? 'Kostenlos' : 'Google AI Pro'}
                            </span>
                            {quizResult?.passed && (
                              <span className="tag tag-free">
                                <CheckCircle2 size={12} />
                                Quiz {quizResult.bestScore}/{quizResult.total}
                              </span>
                            )}
                          </div>
                          <p className="module-subtitle">{mod.subtitle}</p>
                        </div>

                        <div className="module-header-right">
                          <span className="module-count">
                            {doneCount}/{totalCount}
                          </span>
                          {isCollapsed ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
                        </div>
                      </button>

                      {!isCollapsed && (
                        <div className="module-body">
                          <div className="progress-track" style={{ height: 6 }}>
                            <div
                              className={`progress-fill ${pct === 100 ? 'complete' : ''}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>

                          {mod.visibleTasks.map((task) => (
                            <TaskCard
                              key={task.id}
                              task={task}
                              done={state.completedTasks.includes(task.id)}
                              note={state.taskNotes[task.id]}
                              onToggle={onToggleTask}
                              onUpdateNote={onUpdateNote}
                              onAskAI={onAskAI}
                              onDeepDive={onDeepDive}
                              onToast={onToast}
                            />
                          ))}

                          {mod.quiz && (
                            <div className="module-quiz-bar">
                              <div className="module-quiz-text">
                                <strong>{mod.quiz.title}</strong>
                                <span>
                                  {quizResult
                                    ? `Bestwert bisher: ${quizResult.bestScore} von ${quizResult.total} richtig – jederzeit wiederholbar!`
                                    : '3 kurze Fragen zum Festigen mit sofortiger Erklärung.'}
                                </span>
                              </div>
                              <button
                                id={`quiz-btn-${mod.id}`}
                                type="button"
                                className={`btn ${quizResult?.passed ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                                onClick={() => onOpenQuiz(mod)}
                              >
                                <HelpCircle size={15} />
                                {quizResult ? 'Quiz wiederholen' : 'Mini-Quiz starten'}
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </section>
                  );
                })}
              </React.Fragment>
            ))
          )}
        </div>
      )}
    </section>
  );
}
