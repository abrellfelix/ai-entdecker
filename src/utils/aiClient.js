export const AI_PROVIDERS = {
  gemini: {
    id: 'gemini',
    label: 'Google Gemini API (Google AI Studio)',
    defaultModel: 'gemini-helium',
    models: [
      { id: 'gemini-helium', label: 'gemini-helium (Empfohlen, schnell & sparsam)' },
      { id: 'gemini-3.8-flash', label: 'gemini-3.8-flash (Vielseitig)' },
      { id: 'gemini-3.5-flash-lite', label: 'gemini-3.5-flash-lite (Sehr leichtgewichtig)' }
    ],
    keyUrl: 'https://aistudio.google.com/apikey',
    keyPlaceholder: 'AIza...',
    costHint:
      'Erstelle deinen Key unter aistudio.google.com/apikey (für eigene Tests kostenlos ohne Kreditkarte). Hinweis: Für Nutzer in der EU/EWR gelten besondere AGB-Hinweise für Drittnutzer-Apps – hier trägt jeder nur seinen eigenen Key lokal ein.'
  },
  mistral: {
    id: 'mistral',
    label: 'Mistral AI (EU-Anbieter)',
    defaultModel: 'mistral-small-latest',
    models: [
      { id: 'mistral-small-latest', label: 'mistral-small-latest (Empfohlen, gutes Deutsch)' },
      { id: 'open-mistral-nemo', label: 'open-mistral-nemo (Schnell)' }
    ],
    keyUrl: 'https://console.mistral.ai/api-keys',
    keyPlaceholder: 'Mistral API Key...',
    costHint:
      'EU-Anbieter mit kostenlosem Experimentier-Tarif (ohne Kreditkarte im Free Tier). Dein Key bleibt ausschließlich lokal in diesem Browser.'
  },
  openrouter: {
    id: 'openrouter',
    label: 'OpenRouter (Free Models)',
    defaultModel: 'google/gemma-3-27b-it:free',
    models: [
      { id: 'google/gemma-3-27b-it:free', label: 'google/gemma-3-27b-it:free (Kostenlos)' },
      { id: 'mistralai/mistral-small-3.1-24b-instruct:free', label: 'mistral-small-3.1-24b-instruct:free (Kostenlos)' }
    ],
    keyUrl: 'https://openrouter.ai/keys',
    keyPlaceholder: 'sk-or-v1-...',
    costHint:
      'Nutze Modelle mit „:free“ am Ende für 0 € Kosten. Dein Key bleibt ausschließlich lokal in diesem Browser.'
  }
};

const SYSTEM_INSTRUCTION =
  'Du bist der freundliche, geduldige Lern-Coach der App „AI-Entdecker“. Antworte immer auf klarem, verständlichem Deutsch – ohne unnötiges Fachchinesisch. Gib konkrete, alltagstaugliche Tipps rund um Google AI, Gemini, Gemini Notebook (früher NotebookLM), Google Flow, Nano Banana 3, Google Workspace und Google Antigravity. Erinner die Nutzer bei Bedarf kurz an Datenschutz und 0-€-Kostensicherheit.';

export function stripMarkdown(text) {
  return String(text || '')
    .replace(/\*\*([\s\S]*?)\*\*/g, '$1')
    .replace(/__([\s\S]*?)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\s*[-*•]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function safeHttpsUrl(rawUrl, fallback = 'https://gemini.google.com/app') {
  const cleaned = String(rawUrl || '').trim();
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  return fallback;
}

function normalizeBackground(rawBg) {
  if (!rawBg || typeof rawBg !== 'object') return null;
  const whyItMatters = stripMarkdown(rawBg.whyItMatters || '');
  if (!whyItMatters) return null;
  return {
    whyItMatters,
    proTip: stripMarkdown(rawBg.proTip || ''),
    goodToKnow: stripMarkdown(rawBg.goodToKnow || '')
  };
}

function normalizeExerciseObject(parsed, fallbackTitle = 'Eigene KI-Übung') {
  const title = stripMarkdown(parsed?.title || fallbackTitle).slice(0, 120);
  const summary = stripMarkdown(parsed?.summary || parsed?.summaryDe || parsed?.description || '');
  const rawSteps = Array.isArray(parsed?.steps)
    ? parsed.steps.map((s) => stripMarkdown(s)).filter(Boolean).slice(0, 6)
    : [];
  const steps =
    rawSteps.length > 0
      ? rawSteps
      : [
          'Öffne das passende Google-Tool über den Button unten.',
          'Kopiere den Beispiel-Prompt und passe ihn kurz an dein eigenes Thema an.',
          'Prüfe das Ergebnis und verfeinere es im Gespräch mit einer kurzen Rückfrage.'
        ];
  const durationRaw = Number(parsed?.durationMin);
  const durationMin = durationRaw > 0 ? Math.min(Math.round(durationRaw), 60) : 10;
  const background = normalizeBackground(parsed?.background);

  return {
    title: title || fallbackTitle,
    durationMin,
    tier: parsed?.tier === 'pro' ? 'pro' : 'free',
    toolName: stripMarkdown(parsed?.toolName || 'Gemini App').slice(0, 60) || 'Gemini App',
    toolUrl: safeHttpsUrl(parsed?.toolUrl),
    summary,
    steps,
    examplePrompt: String(parsed?.examplePrompt || '').trim(),
    ...(background ? { background } : {})
  };
}

function extractJsonArray(rawText) {
  const cleaned = String(rawText || '').trim();
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : cleaned;
  const start = candidate.indexOf('[');
  const end = candidate.lastIndexOf(']');
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    const parsed = JSON.parse(candidate.slice(start, end + 1));
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function extractJsonObject(rawText) {
  const cleaned = String(rawText || '').trim();
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : cleaned;
  const start = candidate.indexOf('{');
  const end = candidate.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    const parsed = JSON.parse(candidate.slice(start, end + 1));
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

async function callProvider(
  apiConfig,
  messages,
  systemPrompt = SYSTEM_INSTRUCTION,
  { jsonMode = false } = {}
) {
  const providerId = apiConfig?.provider || 'gemini';
  const apiKey = String(apiConfig?.apiKey || '').trim();
  const providerInfo = AI_PROVIDERS[providerId] || AI_PROVIDERS.gemini;
  const model = String(apiConfig?.model || providerInfo.defaultModel).trim();

  if (!apiKey) {
    throw new Error('Kein API-Key hinterlegt. Bitte trage deinen Key in den Einstellungen ein.');
  }

  if (providerId === 'gemini') {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`;
    const contents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '') }]
    }));

    const generationConfig = {
      temperature: jsonMode ? 0.45 : 0.7
    };
    if (jsonMode) {
      generationConfig.responseMimeType = 'application/json';
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        },
        contents,
        generationConfig
      })
    });

    if (!res.ok) {
      let detail = '';
      try {
        const errData = await res.json();
        detail = errData?.error?.message || '';
      } catch {
        // ignore parse error
      }
      throw new Error(
        `Gemini API Fehler (${res.status})${detail ? `: ${detail}` : '. Bitte prüfe API-Key und Modellname.'}`
      );
    }

    const data = await res.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const text = parts
      .map((p) => p.text || '')
      .join('')
      .trim();
    if (!text) {
      throw new Error('Leere Antwort von der Gemini API erhalten.');
    }
    return text;
  }

  // OpenAI-compatible (Mistral AI / OpenRouter)
  const endpoint =
    providerId === 'mistral'
      ? 'https://api.mistral.ai/v1/chat/completions'
      : 'https://openrouter.ai/api/v1/chat/completions';

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`
  };
  if (providerId === 'openrouter') {
    headers['X-Title'] = 'AI-Entdecker';
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      temperature: jsonMode ? 0.45 : 0.7,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.map((m) => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: String(m.content || '')
        }))
      ]
    })
  });

  if (!res.ok) {
    let detail = '';
    try {
      const errData = await res.json();
      detail = errData?.error?.message || errData?.message || '';
    } catch {
      // ignore
    }
    throw new Error(
      `${providerInfo.label} Fehler (${res.status})${detail ? `: ${detail}` : '. Bitte prüfe API-Key und Modellname.'}`
    );
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (!text) {
    throw new Error(`Leere Antwort von ${providerInfo.label} erhalten.`);
  }
  return text;
}

export async function testApiConnection(apiConfig) {
  const reply = await callProvider(
    apiConfig,
    [{ role: 'user', content: 'Antworte nur mit: Verbindung steht!' }],
    'Du bist ein kurzer Verbindungstest. Antworte in maximal 4 Wörtern auf Deutsch.'
  );
  return reply;
}

export async function askAICoach(apiConfig, conversationMessages) {
  return callProvider(apiConfig, conversationMessages);
}

export async function generateExerciseFromIdea(apiConfig, ideaText, contextText = '') {
  const cleanIdea = String(ideaText || '').trim();
  const cleanContext = String(contextText || '').trim();
  if (!cleanIdea && !cleanContext) {
    throw new Error('Bitte beschreibe kurz deine Idee für die Übung.');
  }

  const prompt = [
    'Erstelle eine vollwertige, sofort umsetzbare 10-Minuten-Lernübung auf verständlichem Deutsch für die App „AI-Entdecker“ (ohne Markdown-Sternchen wie ** in den JSON-Strings).',
    cleanIdea ? `Idee / Frage des Nutzers: "${cleanIdea}"` : '',
    cleanContext ? `Hilfreicher Kontext aus dem vorherigen KI-Chat:\n"""\n${cleanContext.slice(0, 1800)}\n"""` : '',
    '',
    'Antworte AUSSCHLIESSLICH mit einem gültigen JSON-Objekt in exakt diesem Schema:',
    '{',
    '  "title": "Prägnanter Übungstitel ohne Markdown",',
    '  "durationMin": 10,',
    '  "tier": "free",',
    '  "toolName": "Gemini Canvas",',
    '  "toolUrl": "https://gemini.google.com/app",',
    '  "summary": "1-2 klare Sätze, was man in dieser Übung konkret lernt und ausprobiert.",',
    '  "steps": [',
    '    "Konkreter Schritt 1 ...",',
    '    "Konkreter Schritt 2 ...",',
    '    "Konkreter Schritt 3 ..."',
    '  ],',
    '  "examplePrompt": "Ein fertiger, sofort kopierbarer deutscher Beispiel-Prompt zum Ausprobieren.",',
    '  "background": {',
    '    "whyItMatters": "2-3 verständliche Sätze, was dahintersteckt und warum das im Alltag hilft.",',
    '    "proTip": "1-2 konkrete Praxis-Kniffe.",',
    '    "goodToKnow": "1 kurzer Zusatzhinweis (z. B. Datenschutz, Grenzen oder Abgrenzung)."',
    '  }',
    '}',
    'Nutze für tier "free" wenn im kostenlosen Gemini/Notebook probierbar, sonst "pro".'
  ]
    .filter(Boolean)
    .join('\n');

  const raw = await callProvider(
    apiConfig,
    [{ role: 'user', content: prompt }],
    'Du bist ein präziser deutscher Lern-Redakteur. Antworte ausschließlich mit validem JSON ohne Markdown-Formatierung.',
    { jsonMode: true }
  );
  const parsed = extractJsonObject(raw);
  if (!parsed) {
    throw new Error(
      'Die KI konnte die Übung diesmal nicht sauber strukturieren. Bitte versuche es noch einmal (oder wähle ein anderes Modell in den Einstellungen).'
    );
  }
  return normalizeExerciseObject(parsed, cleanIdea.slice(0, 60) || 'Eigene KI-Übung');
}

export async function generateDeepDiveExercises(apiConfig, task, wish = '') {
  const prompt = [
    `Erstelle genau 3 konkrete, leicht verständliche Vertiefungs-Übungen auf Deutsch passend zur Lernaufgabe (ohne Markdown-Sternchen ** in den Strings):`,
    `Titel: "${task.title}"`,
    `Tool: "${task.toolName}"`,
    `Kurzbeschreibung: "${task.summary}"`,
    wish ? `Persönlicher Wunsch/Schwerpunkt des Nutzers: "${wish}"` : '',
    `Antworte AUSSCHLIESSLICH als JSON-Array mit 3 Objekten im Format:`,
    `[`,
    `  {`,
    `    "title": "Kurzer Titel ohne Markdown",`,
    `    "durationMin": 10,`,
    `    "tier": "${task.tier === 'pro' ? 'pro' : 'free'}",`,
    `    "toolName": "${task.toolName || 'Gemini App'}",`,
    `    "toolUrl": "${task.toolUrl || 'https://gemini.google.com/app'}",`,
    `    "summary": "1-2 klare Sätze, was du konkret erreichst.",`,
    `    "steps": ["Konkreter Schritt 1", "Konkreter Schritt 2", "Konkreter Schritt 3"],`,
    `    "examplePrompt": "Ein sofort kopierbarer deutscher Beispiel-Prompt",`,
    `    "background": {`,
    `      "whyItMatters": "2-3 Sätze Hintergrundwissen.",`,
    `      "proTip": "1 konkreter Praxis-Tipp.",`,
    `      "goodToKnow": "1 kurzer Zusatzhinweis."`,
    `    }`,
    `  }`,
    `]`
  ]
    .filter(Boolean)
    .join('\n');

  const raw = await callProvider(
    apiConfig,
    [{ role: 'user', content: prompt }],
    'Du bist ein präziser deutscher Lern-Redakteur. Antworte ausschließlich mit validem JSON.',
    { jsonMode: true }
  );
  const parsed = extractJsonArray(raw);

  if (parsed && parsed.length > 0) {
    return parsed.slice(0, 3).map((item) => normalizeExerciseObject(item, `Vertiefung: ${task.title}`));
  }

  throw new Error(
    'Die KI konnte die 3 Vertiefungs-Übungen nicht sauber strukturieren. Bitte versuche es gleich noch einmal.'
  );
}

export async function turnUpdateIntoExercise(apiConfig, updateItem) {
  const prompt = [
    `Erkläre diese KI-Neuheit kurz auf Deutsch für interessierte Einsteiger und erstelle daraus EINE praktische 10-Minuten-Übung zum Ausprobieren (ohne Markdown-Sternchen ** in den Strings).`,
    `Titel: "${updateItem.title}"`,
    `Quelle: "${updateItem.source}"`,
    `Info: "${updateItem.summaryDe}"`,
    `Antworte AUSSCHLIESSLICH als JSON-Objekt im Format:`,
    `{`,
    `  "title": "10-Min-Übung: ...",`,
    `  "durationMin": 10,`,
    `  "tier": "free",`,
    `  "toolName": "Gemini App",`,
    `  "toolUrl": "https://gemini.google.com/app",`,
    `  "summaryDe": "Kurze verständliche Erklärung in 2 Sätzen",`,
    `  "steps": ["Schritt 1", "Schritt 2", "Schritt 3"],`,
    `  "examplePrompt": "Ein kopierbarer deutscher Beispiel-Prompt",`,
    `  "background": {`,
    `    "whyItMatters": "2-3 Sätze Hintergrundwissen.",`,
    `    "proTip": "1 Praxis-Tipp.",`,
    `    "goodToKnow": "1 kurzer Zusatzhinweis."`,
    `  }`,
    `}`
  ].join('\n');

  const raw = await callProvider(
    apiConfig,
    [{ role: 'user', content: prompt }],
    'Du bist ein präziser deutscher Lern-Redakteur. Antworte ausschließlich mit validem JSON.',
    { jsonMode: true }
  );
  const parsed = extractJsonObject(raw);

  if (parsed) {
    const normalized = normalizeExerciseObject(parsed, `10-Min-Übung: ${updateItem.title}`);
    return {
      ...normalized,
      summaryDe: stripMarkdown(parsed.summaryDe || updateItem.summaryDe)
    };
  }

  throw new Error(
    'Die Neuheit konnte nicht sauber in eine Übung umgewandelt werden. Bitte versuche es gleich noch einmal.'
  );
}
