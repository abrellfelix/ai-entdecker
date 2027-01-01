import React from 'react';
import {
  Footprints,
  HelpCircle,
  Palette,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Radar,
  Compass,
  Award,
  Trophy,
  CheckCircle2,
  Download
} from 'lucide-react';
import { LEARNING_PATHS, ALL_MODULES } from '../data/curriculum.js';
import { BADGES } from '../data/badges.js';

const ICON_MAP = {
  Footprints,
  HelpCircle,
  Palette,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Radar,
  Compass,
  Award,
  Trophy
};

export default function ProgressView({ state, metrics, newsExercises = [], onOpenQuiz, onOpenSettings }) {
  const newsDone = newsExercises.filter((t) => state.completedTasks.includes(t.id)).length;
  const newsTotal = newsExercises.length;
  const newsPct = newsTotal > 0 ? Math.round((newsDone / newsTotal) * 100) : 0;

  return (
    <section aria-labelledby="progress-heading">
      <div className="page-intro">
        <div className="inline-row" style={{ justifyContent: 'space-between' }}>
          <h1 id="progress-heading">Dein Fortschritt & Abzeichen</h1>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenSettings}>
            <Download size={14} />
            Backup sichern
          </button>
        </div>
        <p className="page-intro-lead">
          Alles bleibt privat auf diesem Gerät. Über „Backup sichern“ kannst du deinen Lernstand jederzeit per Code auf ein anderes Handy oder deinen PC übertragen.
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Lernpfade erledigt</span>
          <span className="stat-value">{metrics.overallPct}%</span>
          <span className="stat-sub">
            {metrics.completedCount} von {metrics.totalTasks} Aufgaben
          </span>
        </div>
        <div className="stat-card">
          <span className="stat-label">News-Übungen</span>
          <span className="stat-value">
            {newsDone}/{newsTotal}
          </span>
          <span className="stat-sub">{newsPct}% aus aktuellen Updates</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Quizze bestanden</span>
          <span className="stat-value">
            {metrics.passedQuizCount}/{ALL_MODULES.length}
          </span>
          <span className="stat-sub">3 Fragen pro Modul</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Abzeichen</span>
          <span className="stat-value">
            {metrics.unlockedBadges.length}/{BADGES.length}
          </span>
          <span className="stat-sub">Freigeschaltet</span>
        </div>
      </div>

      <div className="section-card">
        <h2>Fortschritt nach Lernpfad</h2>
        <div className="path-progress-list">
          {LEARNING_PATHS.map((path) => {
            const p = metrics.pathProgress[path.id] || { done: 0, total: 0, pct: 0 };
            return (
              <div className="path-progress-item" key={path.id}>
                <div className="path-progress-header">
                  <span>
                    {path.title}{' '}
                    <span className="form-hint" style={{ fontWeight: 400 }}>
                      ({path.subtitle})
                    </span>
                  </span>
                  <span>
                    {p.done}/{p.total} ({p.pct}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${p.pct === 100 ? 'complete' : ''}`}
                    style={{ width: `${p.pct}%` }}
                  />
                </div>
              </div>
            );
          })}
          {newsTotal > 0 && (
            <div className="path-progress-item">
              <div className="path-progress-header">
                <span>
                  News-Übungen{' '}
                  <span className="form-hint" style={{ fontWeight: 400 }}>
                    (Automatisch aus Google-AI-Neuheiten)
                  </span>
                </span>
                <span>
                  {newsDone}/{newsTotal} ({newsPct}%)
                </span>
              </div>
              <div className="progress-track">
                <div
                  className={`progress-fill ${newsPct === 100 ? 'complete' : ''}`}
                  style={{ width: `${newsPct}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="section-card">
        <h2>Erfolgs-Abzeichen ({metrics.unlockedBadges.length}/{BADGES.length})</h2>
        <div className="badges-grid">
          {BADGES.map((badge) => {
            const unlocked = metrics.unlockedBadges.includes(badge.id);
            const Icon = ICON_MAP[badge.icon] || Trophy;
            return (
              <div key={badge.id} className={`badge-card ${unlocked ? 'unlocked' : ''}`}>
                <div className="badge-icon-wrap">
                  <Icon size={20} />
                </div>
                <div className="badge-info">
                  <strong>{badge.title}</strong>
                  <span>{badge.description}</span>
                  {unlocked && (
                    <span className="tag tag-free" style={{ marginTop: 4, alignSelf: 'flex-start' }}>
                      <CheckCircle2 size={11} />
                      Erreicht
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="section-card">
        <h2>Alle Modul-Quizze</h2>
        <div className="path-progress-list">
          {ALL_MODULES.map((mod) => {
            const res = state.quizResults[mod.id];
            return (
              <div
                key={mod.id}
                className="inline-row"
                style={{
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border-subtle)'
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{mod.title}</div>
                  <div className="form-hint">
                    {res
                      ? `Bestwert: ${res.bestScore} von ${res.total} richtig${res.passed ? ' · Bestanden' : ''}`
                      : 'Noch nicht absolviert'}
                  </div>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${res?.passed ? 'btn-secondary' : 'btn-primary'}`}
                  onClick={() => onOpenQuiz(mod)}
                >
                  {res ? 'Nochmal' : 'Starten'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
