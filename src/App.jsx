import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { useAppState } from './hooks/useAppState.js';
import PinGate from './components/PinGate.jsx';
import Header from './components/Header.jsx';
import BottomNav from './components/BottomNav.jsx';
import LearningPathsView from './components/LearningPathsView.jsx';
import UpdatesRadarView from './components/UpdatesRadarView.jsx';
import AICoachView from './components/AICoachView.jsx';
import ProgressView from './components/ProgressView.jsx';
import ModuleQuizModal from './components/ModuleQuizModal.jsx';
import DeepDiveModal from './components/DeepDiveModal.jsx';
import SettingsModal from './components/SettingsModal.jsx';

const FALLBACK_UPDATES = {
  lastUpdated: '2027-01-01T09:00:00Z',
  items: [
    {
      id: 'curated-gemini-helium-2026',
      title: 'Gemini Helium: Schneller, sparsamer und als neues Standard-Modell live',
      category: 'Gemini',
      date: '2026-12-29',
      source: 'Google AI Blog',
      url: 'https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-december-2026/',
      aiEnriched: true,
      summaryDe:
        'Mit Gemini Helium liefert Google sein neuestes schnelles Modell für Alltag, Coding und Agenten bei deutlich geringerem Token-Verbrauch.',
      practiceIdeaDe: 'Teste in Google Antigravity den Orchestrator (Gemini Neon + Gemini Helium).',
      exercise: {
        id: 'news-ex-gemini-helium-2026',
        title: '10-Min-Übung: Gemini Helium live testen',
        durationMin: 10,
        tier: 'free',
        toolName: 'Gemini App / Antigravity',
        toolUrl: 'https://gemini.google.com/app',
        summary: 'Erlebe selbst, wie schnell und präzise das neue Gemini-Helium-Modell reagiert.',
        steps: [
          'Öffne gemini.google.com oder Google Antigravity.',
          'Stelle eine konkrete Aufgabe mit dem schnellen Standardmodell bzw. Orchestrator (Neon + Helium).',
          'Achte auf Tempo und Struktur der Antwort.'
        ],
        examplePrompt:
          'Erstelle mir eine übersichtliche 7-Tage-Checkliste für einen aufgeräumten Schreibtisch (max. 10 Minuten täglich) als kompakte Tabelle.',
        background: {
          whyItMatters:
            'Gemini Helium kombiniert die Qualität größerer Vorgängermodelle mit über 40 % weniger Ausgabe-Tokens – dadurch sind Antworten spürbar schneller und schonen dein Kontingent.',
          proTip:
            'Im Antigravity Orchestrator arbeitet Helium automatisch als schneller Umsetzer neben Gemini Neon.',
          goodToKnow:
            'Dank geringerem Verbrauch kommst du sowohl in der App als auch im kostenlosen API-Free-Tier weiter.'
        }
      }
    }
  ]
};

export default function App() {
  const {
    unlocked,
    unlockApp,
    lockApp,
    state,
    apiConfig,
    setApiConfig,
    toggleTheme,
    toggleTask,
    updateNote,
    saveQuizResult,
    addCustomTask,
    removeCustomTask,
    markUpdatesSeen,
    exportBackupCode,
    importBackupCode,
    metrics,
    hasApiKey
  } = useAppState();

  const [activeTab, setActiveTab] = useState('learn');
  const [updatesData, setUpdatesData] = useState(FALLBACK_UPDATES);
  const [activeQuizModule, setActiveQuizModule] = useState(null);
  const [deepDiveState, setDeepDiveState] = useState({ open: false, task: null });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [coachInitialPrompt, setCoachInitialPrompt] = useState('');
  const [toast, setToast] = useState('');

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = window.setTimeout(() => setToast(''), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL}data/updates.json`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.items) && data.items.length > 0) {
          setUpdatesData(data);
        }
      })
      .catch(() => {
        // Keep fallback data silently
      });
    return () => {
      active = false;
    };
  }, []);

  const newsExercises = useMemo(() => {
    return (updatesData?.items || [])
      .filter((item) => item && item.exercise && item.exercise.id)
      .map((item) => {
        const ex = item.exercise;
        return {
          id: ex.id,
          title: ex.title || `10-Min-Übung: ${item.title}`,
          durationMin: ex.durationMin || 10,
          tier: ex.tier === 'pro' ? 'pro' : 'free',
          toolName: ex.toolName || item.source || 'Google AI',
          toolUrl: ex.toolUrl || item.url || 'https://gemini.google.com/app',
          summary: ex.summary || item.practiceIdeaDe || item.summaryDe,
          steps: Array.isArray(ex.steps) ? ex.steps : [],
          examplePrompt: ex.examplePrompt || '',
          background: ex.background || null,
          sourceLabel: 'Aus Neuheiten',
          newsUrl: item.url,
          newsDate: item.date,
          geminiAskPrompt: `Erkläre mir diese Google-AI-Neuheit kurz auf verständlichem Deutsch ohne Fachjargon: "${item.title}" (${item.url})`,
          geminiDeepDivePrompt: `Gib mir 3 weitere praktische 10-Minuten-Übungen zur Google-AI-Neuheit: "${item.title}" (${item.url})`,
          bonusImpulses: [
            {
              title: `Originalartikel lesen: ${item.title.slice(0, 48)}`,
              durationMin: 8,
              description: item.summaryDe
            }
          ]
        };
      });
  }, [updatesData]);

  const unreadUpdatesCount = (updatesData?.items || []).filter(
    (item) => !state.seenUpdateIds.includes(item.id)
  ).length;

  const handleAskAI = useCallback((task) => {
    setCoachInitialPrompt(task.geminiAskPrompt || `Erkläre mir diese Aufgabe einfach: ${task.title}`);
    setActiveTab('coach');
  }, []);

  const handleClearCoachPrompt = useCallback(() => {
    setCoachInitialPrompt('');
  }, []);

  const handleToggleTask = useCallback(
    (taskId) => {
      const wasDone = state.completedTasks.includes(taskId);
      toggleTask(taskId);
      if (!wasDone) showToast('Stark! Aufgabe abgehakt.');
    },
    [state.completedTasks, toggleTask, showToast]
  );

  if (!unlocked) {
    return <PinGate onUnlock={unlockApp} />;
  }

  return (
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        unreadUpdatesCount={unreadUpdatesCount}
        theme={state.theme}
        onToggleTheme={toggleTheme}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="app-main">
        {activeTab === 'learn' && (
          <LearningPathsView
            state={state}
            metrics={metrics}
            newsExercises={newsExercises}
            onToggleTask={handleToggleTask}
            onUpdateNote={updateNote}
            onAskAI={handleAskAI}
            onDeepDive={(task) => setDeepDiveState({ open: true, task })}
            onOpenQuiz={(mod) => setActiveQuizModule(mod)}
            onDeleteCustomTask={(id) => {
              removeCustomTask(id);
              showToast('Eigene Übung entfernt.');
            }}
            onAddManualTask={() => setDeepDiveState({ open: true, task: null })}
            onToast={showToast}
          />
        )}

        {activeTab === 'updates' && (
          <UpdatesRadarView
            updatesData={updatesData}
            seenUpdateIds={state.seenUpdateIds}
            completedTasks={state.completedTasks}
            hasApiKey={hasApiKey}
            apiConfig={apiConfig}
            onToggleTask={handleToggleTask}
            onMarkSeen={markUpdatesSeen}
            onAddCustomTask={addCustomTask}
            onToast={showToast}
          />
        )}

        {activeTab === 'coach' && (
          <AICoachView
            hasApiKey={hasApiKey}
            apiConfig={apiConfig}
            initialPrompt={coachInitialPrompt}
            onClearInitialPrompt={handleClearCoachPrompt}
            onAddCustomTask={addCustomTask}
            onOpenSettings={() => setSettingsOpen(true)}
            onToast={showToast}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressView
            state={state}
            metrics={metrics}
            newsExercises={newsExercises}
            onOpenQuiz={(mod) => setActiveQuizModule(mod)}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        unreadUpdatesCount={unreadUpdatesCount}
      />

      {activeQuizModule && (
        <ModuleQuizModal
          moduleItem={activeQuizModule}
          onClose={() => setActiveQuizModule(null)}
          onSaveResult={(modId, score, total) => {
            saveQuizResult(modId, score, total);
          }}
        />
      )}

      {deepDiveState.open && (
        <DeepDiveModal
          task={deepDiveState.task}
          hasApiKey={hasApiKey}
          apiConfig={apiConfig}
          onAddCustomTask={addCustomTask}
          onOpenSettings={() => {
            setDeepDiveState({ open: false, task: null });
            setSettingsOpen(true);
          }}
          onToast={showToast}
          onClose={() => setDeepDiveState({ open: false, task: null })}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          apiConfig={apiConfig}
          onSaveApiConfig={setApiConfig}
          theme={state.theme}
          onToggleTheme={toggleTheme}
          exportBackupCode={exportBackupCode}
          importBackupCode={importBackupCode}
          onLockApp={() => {
            setSettingsOpen(false);
            lockApp();
          }}
          onToast={showToast}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
