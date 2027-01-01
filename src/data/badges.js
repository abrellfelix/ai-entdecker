export const BADGES = [
  {
    id: 'first-step',
    title: 'Erster Schritt',
    description: 'Deine allererste Übung abgehakt.',
    icon: 'Footprints',
    check: ({ completedCount }) => completedCount >= 1
  },
  {
    id: 'first-quiz',
    title: 'Quiz-Starter',
    description: 'Dein erstes Modul-Quiz abgeschlossen.',
    icon: 'HelpCircle',
    check: ({ passedQuizCount }) => passedQuizCount >= 1
  },
  {
    id: 'creative-spark',
    title: 'Kreativ-Funke',
    description: 'Mindestens 2 Kreativ-Übungen (Bild, Video, Musik oder Foto) erledigt.',
    icon: 'Palette',
    check: ({ completedTasks }) =>
      ['t-nano-banana-free', 't-nano-banana-3', 't-google-flow', 't-flow-music', 't-google-photos-ai'].filter((id) =>
        completedTasks.includes(id)
      ).length >= 2
  },
  {
    id: 'knowledge-builder',
    title: 'Wissens-Architekt',
    description: 'Deep Research und Gemini Notebook ausprobiert.',
    icon: 'BookOpen',
    check: ({ completedTasks }) =>
      completedTasks.includes('t-deep-research') &&
      (completedTasks.includes('t-notebook-free') || completedTasks.includes('t-notebook-pro'))
  },
  {
    id: 'cost-guardian',
    title: '0-€-Wächter',
    description: 'Kostenschutz und Abo-Extras sicher geprüft.',
    icon: 'ShieldCheck',
    check: ({ completedTasks }) => completedTasks.includes('t-cost-safety')
  },
  {
    id: 'impulse-explorer',
    title: 'Impuls-Entdecker',
    description: 'Mindestens 1 eigene Übung oder Vertiefung zur Checkliste hinzugefügt.',
    icon: 'Sparkles',
    check: ({ customTasksCount }) => customTasksCount >= 1
  },
  {
    id: 'stay-current',
    title: 'Am Ball geblieben',
    description: 'Mindestens 3 Neuheiten angesehen und gelesen.',
    icon: 'Radar',
    check: ({ seenUpdatesCount }) => seenUpdatesCount >= 3
  },
  {
    id: 'starter-master',
    title: 'Einstieg gemeistert',
    description: 'Alle Aufgaben im kostenlosen Einsteiger-Pfad erledigt.',
    icon: 'Compass',
    check: ({ pathProgress }) => pathProgress.starter?.pct === 100
  },
  {
    id: 'pro-master',
    title: 'AI-Pro-Champion',
    description: 'Alle Aufgaben im Google-AI-Pro-Pfad erledigt.',
    icon: 'Award',
    check: ({ pathProgress }) => pathProgress.pro?.pct === 100
  },
  {
    id: 'academy-master',
    title: 'Akademie-Meister',
    description: 'Alle 3 Lernpfade komplett abgeschlossen – Hut ab!',
    icon: 'Trophy',
    check: ({ completedCount, totalTasks }) => totalTasks > 0 && completedCount === totalTasks
  }
];
