import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_FILE = path.resolve(__dirname, '../public/data/updates.json');
const MAX_ITEMS = 40;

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

function categorize(title, summary, source) {
  const text = `${title} ${summary} ${source}`.toLowerCase();
  if (text.includes('antigravity') || text.includes('jules') || text.includes('agy') || text.includes('orchestrator')) {
    return 'Antigravity';
  }
  if (text.includes('notebook') || text.includes('research') || text.includes('docs') || text.includes('sheets') || text.includes('workspace') || text.includes('gmail')) {
    return 'Wissen & Notebook';
  }
  if (text.includes('veo') || text.includes('flow') || text.includes('lyria') || text.includes('banana') || text.includes('image') || text.includes('video') || text.includes('music') || text.includes('genie') || text.includes('photo')) {
    return 'Bild & Video';
  }
  if (text.includes('google one') || text.includes('subscription') || text.includes('ai pro') || text.includes('ai ultra') || text.includes('youtube') || text.includes('google home') || text.includes('plan')) {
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

function slugId(prefix, text) {
  const clean = String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return `${prefix}-${clean || Date.now()}`;
}

async function fetchWithTimeout(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'AI-Entdecker-NewsUpdater/1.0 (+https://github.com/abrellfelix/ai-entdecker)'
      }
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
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

    const category = categorize(title, description, sourceName);
    const shortDesc =
      description.length > 260 ? `${description.slice(0, 257).trim()}...` : description;

    items.push({
      id: slugId('rss', link),
      title,
      category,
      date: toIsoDate(pubDate),
      source: sourceName,
      url: link,
      curated: false,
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
  const raw = await fetchWithTimeout(url);
  const data = JSON.parse(raw);
  const results = [];

  if (data && typeof data === 'object') {
    const entries = Array.isArray(data)
      ? data.map((v, i) => [`release-${i}`, v])
      : Object.entries(data);

    for (const [key, val] of entries.slice(0, 10)) {
      if (!val || typeof val !== 'object') continue;
      const version = val.version || val.latestVersion || val.tag || '';
      const dateRaw = val.date || val.releasedAt || val.updatedAt || '';
      if (!version) continue;
      const prettyName = key.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      results.push({
        id: slugId('ag', `${key}-${version}`),
        title: `Antigravity Update: ${prettyName} (${version})`,
        category: 'Antigravity',
        date: toIsoDate(dateRaw),
        source: 'Google Antigravity',
        url: 'https://antigravity.google/docs/changelog/',
        curated: false,
        summaryDe: `Neue Version ${version} für ${prettyName} wurde veröffentlicht. Schau ins Changelog oder lass dir die wichtigsten Neuerungen kurz von Gemini erklären.`,
        practiceIdeaDe: `Prüfe, ob du ${prettyName} in der aktuellen Version ${version} nutzt und probiere ein neues Feature im nächsten kleinen Projekt aus.`
      });
    }
  }
  return results;
}

async function main() {
  let existing = { lastUpdated: new Date().toISOString(), items: [] };
  try {
    const raw = await fs.readFile(OUTPUT_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.items)) {
      existing = parsed;
    }
  } catch {
    // Start fresh if file does not exist
  }

  const fetched = [];

  for (const feed of RSS_FEEDS) {
    let ok = false;
    for (const url of feed.urls) {
      try {
        const xml = await fetchWithTimeout(url);
        const parsedItems = parseRssItems(xml, feed.name);
        if (parsedItems.length > 0) {
          console.log(`[ok] ${feed.name}: ${parsedItems.length} Beiträge von ${url}`);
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

  // Merge: keep curated items and existing items, deduplicate by URL (fallback: id)
  const map = new Map();
  const addItem = (item) => {
    if (!item || !item.title) return;
    const key = (item.url || item.id).toLowerCase();
    const prev = map.get(key);
    if (!prev) {
      map.set(key, item);
    } else if (item.curated && !prev.curated) {
      // Curated German summaries always win over raw RSS entries
      map.set(key, item);
    }
  };

  for (const item of existing.items) addItem(item);
  for (const item of fetched) addItem(item);

  const merged = Array.from(map.values())
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
    .slice(0, MAX_ITEMS);

  const output = {
    lastUpdated: new Date().toISOString(),
    sourceNote:
      'Kuratierte Start-Neuheiten plus automatische wöchentliche Updates aus offiziellen Google-AI-Feeds.',
    items: merged
  };

  await fs.mkdir(path.dirname(OUTPUT_FILE), { recursive: true });
  await fs.writeFile(OUTPUT_FILE, `${JSON.stringify(output, null, 2)}\n`, 'utf8');
  console.log(`[done] ${merged.length} Neuheiten nach ${OUTPUT_FILE} geschrieben.`);
}

main().catch((err) => {
  console.error('[error] fetch-updates fehlgeschlagen:', err);
  process.exit(0); // Do not fail scheduled workflow on transient upstream errors
});
