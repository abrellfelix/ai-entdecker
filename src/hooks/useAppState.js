import { useEffect, useMemo, useState, useCallback } from 'react';
import { ALL_TASKS, LEARNING_PATHS } from '../data/curriculum.js';
import { BADGES } from '../data/badges.js';
import { AI_PROVIDERS } from '../utils/aiClient.js';

const STATE_KEY = 'ai_entdecker_state_v1';
const API_KEY = 'ai_entdecker_api_v1';
const UNLOCK_KEY = 'ai_entdecker_unlocked_v1';

const DEFAULT_STATE = {
  completedTasks: [],
  taskNotes: {},
  quizResults: {},
  customTasks: [],
  seenUpdateIds: [],
  theme: 'light'
};

const DEFAULT_API = {
  provider: 'gemini',
  model: AI_PROVIDERS.gemini.defaultModel,
  apiKey: ''
};

function safeLoadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? { ...fallback, ...parsed } : fallback;
  } catch {
    return fallback;
  }
}

function encodeBackup(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function decodeBackup(code) {
  const binary = atob(String(code || '').trim());
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

export function useAppState() {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return localStorage.getItem(UNLOCK_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [state, setState] = useState(() => {
    const loaded = safeLoadJson(STATE_KEY, DEFAULT_STATE);
    return {
      completedTasks: Array.isArray(loaded.completedTasks) ? loaded.completedTasks : [],
      taskNotes: loaded.taskNotes && typeof loaded.taskNotes === 'object' ? loaded.taskNotes : {},
      quizResults: loaded.quizResults && typeof loaded.quizResults === 'object' ? loaded.quizResults : {},
      customTasks: Array.isArray(loaded.customTasks) ? loaded.customTasks : [],
      seenUpdateIds: Array.isArray(loaded.seenUpdateIds) ? loaded.seenUpdateIds : [],
      theme: loaded.theme === 'dark' ? 'dark' : 'light'
    };
  });

  const [apiConfig, setApiConfig] = useState(() => {
    const loaded = safeLoadJson(API_KEY, DEFAULT_API);
    const provider = AI_PROVIDERS[loaded.provider] ? loaded.provider : 'gemini';
    return {
      provider,
      model: loaded.model || AI_PROVIDERS[provider].defaultModel,
      apiKey: String(loaded.apiKey || '')
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  useEffect(() => {
    try {
      localStorage.setItem(API_KEY, JSON.stringify(apiConfig));
    } catch {
      // ignore storage errors
    }
  }, [apiConfig]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  const unlockApp = useCallback(() => {
    setUnlocked(true);
    try {
      localStorage.setItem(UNLOCK_KEY, 'true');
    } catch {
      // ignore
    }
  }, []);

  const lockApp = useCallback(() => {
    setUnlocked(false);
    try {
      localStorage.removeItem(UNLOCK_KEY);
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const toggleTask = useCallback((taskId) => {
    setState((prev) => {
      const exists = prev.completedTasks.includes(taskId);
      return {
        ...prev,
        completedTasks: exists
          ? prev.completedTasks.filter((id) => id !== taskId)
          : [...prev.completedTasks, taskId]
      };
    });
  }, []);

  const updateNote = useCallback((taskId, noteText) => {
    setState((prev) => ({
      ...prev,
      taskNotes: {
        ...prev.taskNotes,
        [taskId]: noteText
      }
    }));
  }, []);

  const saveQuizResult = useCallback((moduleId, score, total) => {
    setState((prev) => {
      const existing = prev.quizResults[moduleId];
      const bestScore = existing ? Math.max(existing.bestScore, score) : score;
      return {
        ...prev,
        quizResults: {
          ...prev.quizResults,
          [moduleId]: {
            score,
            bestScore,
            total,
            passed: bestScore >= Math.ceil(total * 0.66),
            updatedAt: new Date().toISOString()
          }
        }
      };
    });
  }, []);

  const addCustomTask = useCallback((task) => {
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const rawBg = task.background;
    const background =
      rawBg && typeof rawBg === 'object' && String(rawBg.whyItMatters || '').trim()
        ? {
            whyItMatters: String(rawBg.whyItMatters).trim(),
            proTip: String(rawBg.proTip || '').trim(),
            goodToKnow: String(rawBg.goodToKnow || '').trim()
          }
        : null;

    const newTask = {
      id,
      title: String(task.title || 'Eigene Übung').trim(),
      durationMin: Number(task.durationMin) > 0 ? Number(task.durationMin) : 10,
      tier: task.tier === 'pro' ? 'pro' : 'free',
      toolName: String(task.toolName || 'Eigener Impuls').trim(),
      toolUrl: String(task.toolUrl || 'https://gemini.google.com/app').trim(),
      summary: String(task.summary || '').trim(),
      steps: Array.isArray(task.steps)
        ? task.steps.map((s) => String(s || '').trim()).filter(Boolean)
        : [],
      examplePrompt: String(task.examplePrompt || '').trim(),
      ...(background ? { background } : {}),
      geminiAskPrompt: String(
        task.geminiAskPrompt || `Erkläre mir diese Übung einfach auf Deutsch: ${task.title || ''}`
      ).trim(),
      geminiDeepDivePrompt: String(
        task.geminiDeepDivePrompt ||
          `Gib mir 3 weitere praktische 10-Minuten-Übungen passend zu: ${task.title || ''}`
      ).trim(),
      bonusImpulses: Array.isArray(task.bonusImpulses) ? task.bonusImpulses : [],
      sourceLabel: String(task.sourceLabel || 'Eigene Übung').trim(),
      createdAt: new Date().toISOString()
    };
    setState((prev) => ({
      ...prev,
      customTasks: [newTask, ...prev.customTasks]
    }));
    return newTask;
  }, []);

  const removeCustomTask = useCallback((taskId) => {
    setState((prev) => {
      const nextNotes = { ...prev.taskNotes };
      delete nextNotes[taskId];
      return {
        ...prev,
        customTasks: prev.customTasks.filter((t) => t.id !== taskId),
        completedTasks: prev.completedTasks.filter((id) => id !== taskId),
        taskNotes: nextNotes
      };
    });
  }, []);

  const markUpdatesSeen = useCallback((ids) => {
    if (!Array.isArray(ids) || ids.length === 0) return;
    setState((prev) => {
      const merged = Array.from(new Set([...prev.seenUpdateIds, ...ids]));
      return { ...prev, seenUpdateIds: merged };
    });
  }, []);

  // Explicitly excludes apiConfig (no API keys in backups!)
  const exportBackupCode = useCallback(() => {
    const payload = {
      app: 'ai-entdecker',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        completedTasks: state.completedTasks,
        taskNotes: state.taskNotes,
        quizResults: state.quizResults,
        customTasks: state.customTasks,
        seenUpdateIds: state.seenUpdateIds,
        theme: state.theme
      }
    };
    return encodeBackup(payload);
  }, [state]);

  const importBackupCode = useCallback((code) => {
    const parsed = decodeBackup(code);
    if (!parsed || parsed.app !== 'ai-entdecker' || !parsed.data) {
      throw new Error('Ungültiger Backup-Code. Bitte prüfe, ob du den vollständigen Code kopiert hast.');
    }
    const d = parsed.data;
    setState({
      completedTasks: Array.isArray(d.completedTasks) ? d.completedTasks : [],
      taskNotes: d.taskNotes && typeof d.taskNotes === 'object' ? d.taskNotes : {},
      quizResults: d.quizResults && typeof d.quizResults === 'object' ? d.quizResults : {},
      customTasks: Array.isArray(d.customTasks) ? d.customTasks : [],
      seenUpdateIds: Array.isArray(d.seenUpdateIds) ? d.seenUpdateIds : [],
      theme: d.theme === 'dark' ? 'dark' : 'light'
    });
  }, []);

  const metrics = useMemo(() => {
    const coreIds = new Set(ALL_TASKS.map((t) => t.id));
    const coreCompleted = state.completedTasks.filter((id) => coreIds.has(id)).length;
    const totalCore = ALL_TASKS.length;

    const customIds = new Set(state.customTasks.map((t) => t.id));
    const customCompleted = state.completedTasks.filter((id) => customIds.has(id)).length;

    const totalTasks = totalCore + state.customTasks.length;
    const completedCount = coreCompleted + customCompleted;
    const overallPct = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

    const pathProgress = {};
    LEARNING_PATHS.forEach((path) => {
      const pathTasks = path.modules.flatMap((m) => m.tasks);
      const done = pathTasks.filter((t) => state.completedTasks.includes(t.id)).length;
      const total = pathTasks.length;
      pathProgress[path.id] = {
        done,
        total,
        pct: total > 0 ? Math.round((done / total) * 100) : 0
      };
    });

    const passedQuizCount = Object.values(state.quizResults).filter((q) => q && q.passed).length;

    const unlockedBadges = BADGES.filter((badge) =>
      badge.check({
        completedTasks: state.completedTasks,
        completedCount: coreCompleted,
        totalTasks: totalCore,
        passedQuizCount,
        customTasksCount: state.customTasks.length,
        seenUpdatesCount: state.seenUpdateIds.length,
        pathProgress
      })
    ).map((b) => b.id);

    return {
      coreCompleted,
      totalCore,
      customCompleted,
      completedCount,
      totalTasks,
      overallPct,
      pathProgress,
      passedQuizCount,
      unlockedBadges
    };
  }, [state]);

  return {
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
    hasApiKey: Boolean(apiConfig.apiKey && apiConfig.apiKey.trim().length > 6)
  };
}
