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

async function callProvider(apiConfig, messages, systemPrompt = SYSTEM_INSTRUCTION) {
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
        generationConfig: {
          temperature: 0.7
        }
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
      temperature: 0.7,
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

export async function generateDeepDiveExercises(apiConfig, task, wish = '') {
  const prompt = [
    `Erstelle genau 3 konkrete, leicht verständliche Vertiefungs-Übungen auf Deutsch passend zur Lernaufgabe:`,
    `Titel: "${task.title}"`,
    `Tool: "${task.toolName}"`,
    `Kurzbeschreibung: "${task.summary}"`,
    wish ? `Persönlicher Wunsch/Schwerpunkt des Nutzers: "${wish}"` : '',
    `Antworte AUSSCHLIESSLICH als JSON-Array mit 3 Objekten im Format:`,
    `[{"title": "Kurzer Titel", "durationMin": 10, "description": "Konkrete Anleitung in 2-3 Sätzen", "examplePrompt": "Ein sofort kopierbarer Beispiel-Prompt"}]`
  ]
    .filter(Boolean)
    .join('\n');

  const raw = await callProvider(apiConfig, [{ role: 'user', content: prompt }]);
  const parsed = extractJsonArray(raw);

  if (parsed && parsed.length > 0) {
    return parsed.slice(0, 3).map((item) => ({
      title: String(item.title || 'Vertiefungs-Übung').trim(),
      durationMin: Number(item.durationMin) > 0 ? Math.min(Number(item.durationMin), 60) : 10,
      description: String(item.description || '').trim(),
      examplePrompt: String(item.examplePrompt || '').trim()
    }));
  }

  // Fallback if model returned plain text
  return [
    {
      title: `Vertiefung: ${task.title}`,
      durationMin: 10,
      description: raw.slice(0, 500),
      examplePrompt: task.examplePrompt || ''
    }
  ];
}

export async function turnUpdateIntoExercise(apiConfig, updateItem) {
  const prompt = [
    `Erkläre diese KI-Neuheit kurz auf Deutsch für interessierte Einsteiger und erstelle daraus EINE praktische 10-Minuten-Übung zum Ausprobieren.`,
    `Titel: "${updateItem.title}"`,
    `Quelle: "${updateItem.source}"`,
    `Info: "${updateItem.summaryDe}"`,
    `Antworte AUSSCHLIESSLICH als JSON-Objekt im Format:`,
    `{"title": "10-Min-Übung: ...", "durationMin": 10, "summaryDe": "Kurze verständliche Erklärung in 2 Sätzen", "steps": ["Schritt 1", "Schritt 2", "Schritt 3"], "examplePrompt": "Ein kopierbarer Beispiel-Prompt"}`
  ].join('\n');

  const raw = await callProvider(apiConfig, [{ role: 'user', content: prompt }]);
  const parsed = extractJsonObject(raw);

  if (parsed) {
    return {
      title: String(parsed.title || `Übung: ${updateItem.title}`).trim(),
      durationMin: Number(parsed.durationMin) > 0 ? Math.min(Number(parsed.durationMin), 45) : 10,
      summaryDe: String(parsed.summaryDe || updateItem.summaryDe).trim(),
      steps: Array.isArray(parsed.steps)
        ? parsed.steps.map((s) => String(s).trim()).filter(Boolean)
        : [updateItem.practiceIdeaDe || 'Öffne das passende Tool und teste die neue Funktion in Ruhe aus.'],
      examplePrompt: String(parsed.examplePrompt || '').trim()
    };
  }

  return {
    title: `10-Min-Übung: ${updateItem.title}`,
    durationMin: 10,
    summaryDe: raw.slice(0, 320),
    steps: [updateItem.practiceIdeaDe || 'Lies den Originalartikel kurz an und probiere das Feature selbst aus.'],
    examplePrompt: `Erkläre mir diese Google-AI-Neuheit einfach und gib mir eine 10-Minuten-Übung dazu: ${updateItem.title}`
  };
}
