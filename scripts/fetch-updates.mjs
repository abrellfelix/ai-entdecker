import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_FILE = path.resolve(__dirname, '../public/data/updates.json');
const MAX_ITEMS = 25;
const MAX_REJECTED = 150;
const MAX_AI_PER_RUN = 10;
const AI_BATCH_SIZE = 2;
const AI_BATCH_DELAY_MS = 1500;

const GEMINI_MODELS = ['gemini-helium', 'gemini-3.8-flash', 'gemini-3.5-flash-lite'];
const MISTRAL_MODEL = 'mistral-small-latest';

const VALID_CATEGORIES = new Set([
  'Gemini',
  'Bild & Video',
  'Wissen & Notebook',
  'Antigravity',
  'Abo & Extras'
]);

const RSS_FEEDS = [
  {
    name: 'Google AI Blog',
    urls: [
      'https://blog.google/innovation-and-ai/technology/ai/rss/',
      'https://blog.google/technology/ai/rss/'
    ]
  },
  {
    name: 'Google DeepMind Blog',
    urls: [
      'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/rss/',
      'https://blog.google/technology/google-deepmind/rss/'
    ]
  }
];

const IRRELEVANT_KEYWORDS = [
  'biomed',
  'biomedicine',
  'single-cell',
  'cellgemma',
  'medgemma',
  'quantum',
  'alphafold',
  'alphaproof',
  'wildfire',
  'firesat',
  'weathernext',
  'traffic lights',
  'outbreak',
  'clinical scores',
  'car t immunotherapy',
  'hurricane',
  'ebola',
  'cdc health',
  'repliqa',
  'neuralgcm',
  'data center'
];

function shortHash(text) {
  return crypto.createHash('sha1').update(String(text || '')).digest('hex').slice(0, 10);
}

function slugId(prefix, text) {
  const clean = String(text || '')
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
  return `${prefix}-${clean || 'item'}-${shortHash(text)}`;
}

function decodeEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(re);
  return match ? decodeEntities(match[1]) : '';
}

function isObviouslyIrrelevant(title, summary) {
  const text = `${title} ${summary}`.toLowerCase();
  return IRRELEVANT_KEYWORDS.some((kw) => text.includes(kw));
}

function categorize(title, summary, source) {
  const text = `${title} ${summary} ${source}`.toLowerCase();
  if (
    text.includes('antigravity') ||
    text.includes('jules') ||
    text.includes('agy') ||
    text.includes('orchestrator')
  ) {
    return 'Antigravity';
  }
  if (
    text.includes('notebook') ||
    text.includes('research') ||
    text.includes('docs') ||
    text.includes('sheets') ||
    text.includes('workspace') ||
    text.includes('gmail')
  ) {
    return 'Wissen & Notebook';
  }
  if (
    text.includes('veo') ||
    text.includes('flow') ||
    text.includes('lyria') ||
    text.includes('banana') ||
    text.includes('image') ||
    text.includes('video') ||
    text.includes('music') ||
    text.includes('genie') ||
    text.includes('photo')
  ) {
    return 'Bild & Video';
  }
  if (
    text.includes('google one') ||
    text.includes('subscription') ||
    text.includes('ai pro') ||
    text.includes('ai ultra') ||
    text.includes('youtube') ||
    text.includes('google home') ||
    text.includes('plan')
  ) {
    return 'Abo & Extras';
  }
  return 'Gemini';
}

function toIsoDate(rawDate) {
  const d = new Date(rawDate);
  if (Number.isNaN(d.getTime())) {
    return new Date().toISOString().slice(0, 10);
  }
  return d.toISOString().slice(0, 10);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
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

async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`);
      err.status = res.status;
      throw err;
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function parseRssItems(xml, sourceName) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of itemMatches.slice(0, 15)) {
    const title = extractTag(block, 'title');
    const link = extractTag(block, 'link');
    const pubDate = extractTag(block, 'pubDate');
    const description = extractTag(block, 'description');
    if (!title || !link) continue;

    if (isObviouslyIrrelevant(title, description)) {
      continue;
    }

    const category = categorize(title, description, sourceName);
    const shortDesc =
      description.length > 320 ? `${description.slice(0, 317).trim()}...` : description;

    items.push({
      id: slugId('rss', link),
      title,
      category,
      date: toIsoDate(pubDate),
      source: sourceName,
      url: link,
      curated: false,
      aiEnriched: false,
      summaryDe:
        shortDesc ||
        `Neuer offizieller Beitrag von ${sourceName}. Tippe auf „Übung & in Gemini erklären“ für eine deutsche Kurzzusammenfassung.`,
      practiceIdeaDe:
        'Klicke auf „Übung & in Gemini erklären“, um diesen Beitrag auf Deutsch zusammenzufassen und direkt als 10-Minuten-Übung auszuprobieren.'
    });
  }
  return items;
}

async function fetchAntigravityReleases() {
  const url = 'https://antigravity.google/api/releases.json';
  const raw = await fetchWithTimeout(url, {
    headers: {
      'User-Agent': 'AI-Entdecker-NewsUpdater/1.0 (+https://github.com/abrellfelix/ai-entdecker)'
    }
  });
  const data = JSON.parse(raw);
  const results = [];

  if (data && typeof data === 'object') {
    const entries = Array.isArray(data)
      ? data.map((v, i) => [`release-${i}`, v])
      : Object.entries(data);

    for (const [key, val] of entries.slice(0, 8)) {
      if (!val || typeof val !== 'object') continue;
      const version = val.version || val.latestVersion || val.tag || '';
      const dateRaw = val.date || val.releasedAt || val.updatedAt || '';
      if (!version) continue;
      const prettyName = key.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      const itemKey = `https://antigravity.google/docs/changelog/#${key}-${version}`;
      results.push({
        id: slugId('ag', `${key}-${version}`),
        title: `Antigravity Update: ${prettyName} (${version})`,
        category: 'Antigravity',
        date: toIsoDate(dateRaw),
        source: 'Google Antigravity',
        url: itemKey,
        curated: false,
        aiEnriched: false,
        summaryDe: `Neue Version ${version} für ${prettyName} wurde veröffentlicht. Schau ins Changelog oder probiere die Neuerungen direkt im nächsten Projekt aus.`,
        practiceIdeaDe: `Prüfe, ob du ${prettyName} in der aktuellen Version ${version} nutzt und teste eine Verbesserung in einem kleinen Projekt.`
      });
    }
  }
  return results;
}

function buildEnrichmentPrompt(batch) {
  const compactItems = batch.map((item) => ({
    id: item.id,
    source: item.source,
    date: item.date,
    url: item.url,
    title: item.title,
    description: item.summaryDe
  }));

  return [
    'Du redigierst die deutsche Familien-Lern-App „AI-Entdecker“ für Google AI, Gemini, Google AI Pro, Google Flow, Nano Banana, Gemini Notebook, Workspace und Google Antigravity.',
    'Prüfe die folgenden neuen englischen/deutschen Blog-Beiträge. Entscheide für jeden Beitrag:',
    '1. relevant: true NUR wenn normale Nutzer (kostenloses Gemini, Google AI Pro oder Antigravity) etwas Praktisches daraus lernen oder selbst ausprobieren können. Setze relevant: false für reine Grundlagenforschung, Politik, Medizin-/Klima-/Quanten-Papers, Investoren- oder Firmenrückblicke ohne konkreten Praxisnutzen.',
    '2. Wenn relevant: true, übersetze und formuliere alles auf natürlichem, verständlichem Deutsch (ohne unnötiges Fachchinesisch) und erstelle eine sofort abhakbare 10-Minuten-Übung.',
    '',
    'Erlaubte Kategorien (exakt einer dieser Strings):',
    '"Gemini" | "Bild & Video" | "Wissen & Notebook" | "Antigravity" | "Abo & Extras"',
    '',
    'Antworte AUSSCHLIESSLICH mit einem gültigen JSON-Array (ohne Markdown-Erklärung davor oder danach). Jedes Element hat exakt dieses Schema:',
    'Bei nicht relevanten Beiträgen:',
    '{ "id": "<exakte id>", "relevant": false }',
    'Bei relevanten Beiträgen:',
    '{',
    '  "id": "<exakte id>",',
    '  "relevant": true,',
    '  "titleDe": "Prägnanter deutscher Titel",',
    '  "category": "Gemini",',
    '  "summaryDe": "2-3 kurze, verständliche Sätze: Was ist neu und was bringt es im Alltag?",',
    '  "practiceIdeaDe": "1 kurzer motivierender Satz als 10-Minuten-Übungsidee.",',
    '  "exercise": {',
    '    "title": "10-Min-Übung: ...",',
    '    "durationMin": 10,',
    '    "tier": "free",',
    '    "toolName": "Gemini App",',
    '    "toolUrl": "https://gemini.google.com/app",',
    '    "summary": "1-2 Sätze, was du in dieser Übung konkret erreichst.",',
    '    "steps": ["Schritt 1 ...", "Schritt 2 ...", "Schritt 3 ..."],',
    '    "examplePrompt": "Ein fertiger, sofort kopierbarer deutscher Prompt zum Ausprobieren.",',
    '    "background": {',
    '      "whyItMatters": "3-4 verständliche Sätze, was technisch/methodisch dahintersteckt und warum das im Alltag hilft.",',
    '      "proTip": "1-2 konkrete Praxis-Kniffe oder häufige Fehler, die man so vermeidet.",',
    '      "goodToKnow": "1-2 Sätze Einordnung zu Datenschutz, Grenzen, Kosten oder Abgrenzung."',
    '    }',
    '  }',
    '}',
    '',
    'Hinweise für tier: nutze "free" wenn im kostenlosen Gemini/Notebook probierbar, sonst "pro".',
    'Hier sind die Beiträge:',
    JSON.stringify(compactItems, null, 2)
  ].join('\n');
}

async function callGeminiForBatch(prompt, apiKey) {
  let lastError = null;
  for (const model of GEMINI_MODELS) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent`;
      const raw = await fetchWithTimeout(
        endpoint,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: 'Du bist ein präziser deutscher Lern-Redakteur. Antworte ausschließlich mit validem JSON.'
                }
              ]
            },
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.4,
              responseMimeType: 'application/json'
            }
          })
        },
        90000
      );
      const data = JSON.parse(raw);
      const text = (data?.candidates?.[0]?.content?.parts || [])
        .map((p) => p.text || '')
        .join('')
        .trim();
      if (!text) {
        throw new Error(`Leere Antwort von ${model}`);
      }
      console.log(`[ai] Gemini (${model}) hat Batch verarbeitet.`);
      return text;
    } catch (err) {
      lastError = err;
      const status = err.status || 0;
      const isTimeout = err.name === 'AbortError' || /abort|timeout/i.test(err.message || '');
      if (isTimeout || status === 404 || status === 429 || status === 400 || status >= 500) {
        console.warn(`[warn] Gemini Modell ${model} nicht nutzbar (${err.message}), versuche Fallback...`);
        continue;
      }
      throw err;
    }
  }
  throw lastError || new Error('Kein Gemini-Modell erreichbar.');
}

async function callMistralForBatch(prompt, apiKey) {
  const raw = await fetchWithTimeout(
    'https://api.mistral.ai/v1/chat/completions',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: MISTRAL_MODEL,
        temperature: 0.4,
        messages: [
          {
            role: 'system',
            content: 'Du bist ein präziser deutscher Lern-Redakteur. Antworte ausschließlich mit validem JSON.'
          },
          { role: 'user', content: prompt }
        ]
      })
    },
    60000
  );
  const data = JSON.parse(raw);
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (!text) {
    throw new Error('Leere Antwort von Mistral AI');
  }
  console.log(`[ai] Mistral (${MISTRAL_MODEL}) hat Batch verarbeitet.`);
  return text;
}

function normalizeEnrichedExercise(rawEx, item) {
  const stableId = `news-ex-${shortHash(item.url || item.id)}`;
  const steps = Array.isArray(rawEx?.steps)
    ? rawEx.steps.map((s) => String(s || '').trim()).filter(Boolean).slice(0, 5)
    : [];
  if (steps.length === 0) {
    steps.push('Öffne das passende Google-Tool und probiere die neue Funktion mit einem eigenen Alltagsbeispiel aus.');
  }
  const safeUrl =
    typeof rawEx?.toolUrl === 'string' && /^https?:\/\//i.test(rawEx.toolUrl.trim())
      ? rawEx.toolUrl.trim()
      : item.url || 'https://gemini.google.com/app';

  const rawBg = rawEx?.background;
  const background =
    rawBg && typeof rawBg === 'object' && String(rawBg.whyItMatters || '').trim()
      ? {
          whyItMatters: String(rawBg.whyItMatters).trim(),
          proTip: String(rawBg.proTip || '').trim(),
          goodToKnow: String(rawBg.goodToKnow || '').trim()
        }
      : null;

  return {
    id: stableId,
    title: String(rawEx?.title || `10-Min-Übung: ${item.title}`).trim().slice(0, 120),
    durationMin:
      Number(rawEx?.durationMin) > 0 ? Math.min(Math.round(Number(rawEx.durationMin)), 45) : 10,
    tier: rawEx?.tier === 'pro' ? 'pro' : 'free',
    toolName: String(rawEx?.toolName || item.source || 'Gemini App').trim().slice(0, 60),
    toolUrl: safeUrl,
    summary: String(rawEx?.summary || item.practiceIdeaDe || item.summaryDe).trim(),
    steps,
    examplePrompt: String(rawEx?.examplePrompt || '').trim(),
    ...(background ? { background } : {})
  };
}

async function enrichItemsWithAI(items, rejectedSet) {
  const geminiKey = String(process.env.GEMINI_API_KEY || '').trim();
  const mistralKey = String(process.env.MISTRAL_API_KEY || '').trim();

  if (!geminiKey && !mistralKey) {
    console.log('[info] Kein GEMINI_API_KEY / MISTRAL_API_KEY gesetzt – überspringe automatische KI-Übungsgenerierung.');
    return { items, enrichedCount: 0, rejectedCount: 0 };
  }

  const candidates = items
    .filter((item) => !item.curated && !item.aiEnriched)
    .slice(0, MAX_AI_PER_RUN);

  if (candidates.length === 0) {
    console.log('[info] Alle aktuellen Beiträge sind bereits kuratiert oder KI-aufbereitet.');
    return { items, enrichedCount: 0, rejectedCount: 0 };
  }

  console.log(`[ai] Verarbeite ${candidates.length} neue Beiträge in Batches zu ${AI_BATCH_SIZE}...`);
  const byId = new Map(items.map((item) => [item.id, item]));
  const rejectedIds = new Set();
  let enrichedCount = 0;
  let rejectedCount = 0;

  for (let i = 0; i < candidates.length; i += AI_BATCH_SIZE) {
    const batch = candidates.slice(i, i + AI_BATCH_SIZE);
    const prompt = buildEnrichmentPrompt(batch);

    let rawResponse = '';
    try {
      if (geminiKey) {
        try {
          rawResponse = await callGeminiForBatch(prompt, geminiKey);
        } catch (geminiErr) {
          if (mistralKey) {
            console.warn(`[warn] Gemini fehlgeschlagen (${geminiErr.message}), versuche Mistral-Fallback...`);
            rawResponse = await callMistralForBatch(prompt, mistralKey);
          } else {
            throw geminiErr;
          }
        }
      } else {
        rawResponse = await callMistralForBatch(prompt, mistralKey);
      }
    } catch (err) {
      console.warn(`[warn] KI-Batch ${Math.floor(i / AI_BATCH_SIZE) + 1} fehlgeschlagen: ${err.message}`);
      continue;
    }

    const parsed = extractJsonArray(rawResponse);
    if (!parsed) {
      console.warn(`[warn] KI-Antwort für Batch ${Math.floor(i / AI_BATCH_SIZE) + 1} konnte nicht als JSON gelesen werden.`);
      continue;
    }

    for (const entry of parsed) {
      if (!entry || !entry.id || !byId.has(entry.id)) continue;
      const original = byId.get(entry.id);
      if (entry.relevant === false) {
        rejectedIds.add(original.id);
        if (original.url) rejectedSet.add(original.url.toLowerCase());
        rejectedCount += 1;
        continue;
      }

      const nextCategory = VALID_CATEGORIES.has(entry.category)
        ? entry.category
        : original.category;

      const enriched = {
        ...original,
        title: String(entry.titleDe || original.title).trim(),
        category: nextCategory,
        summaryDe: String(entry.summaryDe || original.summaryDe).trim(),
        practiceIdeaDe: String(entry.practiceIdeaDe || original.practiceIdeaDe).trim(),
        aiEnriched: true,
        exercise: normalizeEnrichedExercise(entry.exercise, {
          ...original,
          title: String(entry.titleDe || original.title).trim()
        })
      };
      byId.set(original.id, enriched);
      enrichedCount += 1;
    }

    if (i + AI_BATCH_SIZE < candidates.length) {
      await sleep(AI_BATCH_DELAY_MS);
    }
  }

  const nextItems = Array.from(byId.values()).filter((item) => !rejectedIds.has(item.id));
  console.log(`[ai] Ergebnis: ${enrichedCount} Beiträge aufbereitet, ${rejectedCount} aussortiert.`);
  return { items: nextItems, enrichedCount, rejectedCount };
}

async function main() {
  let existing = {
    lastUpdated: new Date().toISOString(),
    rejectedUrls: [],
    items: []
  };
  try {
    const raw = await fs.readFile(OUTPUT_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.items)) {
      existing = {
        ...existing,
        ...parsed,
        rejectedUrls: Array.isArray(parsed.rejectedUrls) ? parsed.rejectedUrls : []
      };
    }
  } catch {
    // Start fresh if file does not exist
  }

  const rejectedSet = new Set(existing.rejectedUrls.map((u) => String(u).toLowerCase()));
  const fetched = [];

  for (const feed of RSS_FEEDS) {
    let ok = false;
    for (const url of feed.urls) {
      try {
        const xml = await fetchWithTimeout(url, {
          headers: {
            'User-Agent': 'AI-Entdecker-NewsUpdater/1.0 (+https://github.com/abrellfelix/ai-entdecker)'
          }
        });
        const parsedItems = parseRssItems(xml, feed.name);
        if (parsedItems.length > 0) {
          console.log(`[ok] ${feed.name}: ${parsedItems.length} Beiträge geprüft von ${url}`);
          fetched.push(...parsedItems);
          ok = true;
          break;
        }
      } catch (err) {
        console.warn(`[warn] Feed ${url} nicht erreichbar: ${err.message}`);
      }
    }
    if (!ok) {
      console.warn(`[warn] Keine neuen Einträge für ${feed.name} – vorhandene Daten bleiben erhalten.`);
    }
  }

  try {
    const agItems = await fetchAntigravityReleases();
    console.log(`[ok] Antigravity Releases: ${agItems.length} Einträge`);
    fetched.push(...agItems);
  } catch (err) {
    console.warn(`[warn] Antigravity releases.json nicht erreichbar: ${err.message}`);
  }

  // Merge: keep curated and already AI-enriched items, skip rejected URLs
  const map = new Map();
  const addItem = (item) => {
    if (!item || !item.title) return;
    const key = (item.url || item.id).toLowerCase();
    if (!item.curated && rejectedSet.has(key)) return;
    const prev = map.get(key);
    if (!prev) {
      map.set(key, item);
    } else if (item.curated && !prev.curated) {
      map.set(key, item);
    } else if (item.aiEnriched && !prev.aiEnriched && !prev.curated) {
      map.set(key, item);
    }
  };

  for (const item of existing.items) addItem(item);
  for (const item of fetched) addItem(item);

  const mergedCandidates = Array.from(map.values()).sort((a, b) =>
    String(b.date || '').localeCompare(String(a.date || ''))
  );

  // Enrich new non-curated items with AI (relevance filter + German translation + ready exercise)
  const { items: enrichedItems } = await enrichItemsWithAI(mergedCandidates, rejectedSet);

  const finalItems = enrichedItems
    .sort((a, b) => {
      // Keep curated/AI-enriched items cleanly prioritized alongside date order
      const scoreA = a.curated || a.aiEnriched ? 1 : 0;
      const scoreB = b.curated || b.aiEnriched ? 1 : 0;
      if (scoreA !== scoreB) return scoreB - scoreA;
      return String(b.date || '').localeCompare(String(a.date || ''));
    })
    .slice(0, MAX_ITEMS);

  const finalRejected = Array.from(rejectedSet).slice(-MAX_REJECTED);

  const output = {
    lastUpdated: new Date().toISOString(),
    sourceNote:
      'Kuratierte Highlights plus automatisch aufbereitete Google-AI-Neuheiten mit fertigen 10-Minuten-Übungen.',
    rejectedUrls: finalRejected,
    items: finalItems
  };

  await fs.mkdir(path.dirname(OUTPUT_FILE), { recursive: true });
  await fs.writeFile(OUTPUT_FILE, `${JSON.stringify(output, null, 2)}\n`, 'utf8');
  console.log(`[done] ${finalItems.length} Neuheiten (${finalRejected.length} aussortiert) nach ${OUTPUT_FILE} geschrieben.`);
}

main().catch((err) => {
  console.error('[error] fetch-updates fehlgeschlagen:', err);
  process.exit(0); // Do not fail scheduled workflow on transient upstream errors
});
