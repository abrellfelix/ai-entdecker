import React, { useEffect, useRef, useState } from 'react';
import {
  Send,
  ExternalLink,
  Settings,
  Sparkles,
  Loader2,
  BookmarkPlus,
  Trash2,
  KeyRound
} from 'lucide-react';
import { askAICoach, AI_PROVIDERS } from '../utils/aiClient.js';
import { openInGemini } from '../utils/geminiBridge.js';

const STARTER_PROMPTS = [
  'Was sollte ich heute in 10 Minuten ausprobieren?',
  'Erkläre mir den Unterschied zwischen Gemini App und Gemini Notebook ganz einfach.',
  'Gib mir 3 clevere Prompt-Ideen für meinen Familienalltag.',
  'Wie erstelle ich einen richtig guten Clip in Google Flow?'
];

export default function AICoachView({
  hasApiKey,
  apiConfig,
  initialPrompt,
  onClearInitialPrompt,
  onAddCustomTask,
  onOpenSettings,
  onToast
}) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hallo! Ich bin dein KI-Coach. Frag mich alles rund um Gemini, Google AI Pro, Nano Banana, Google Flow, Gemini Notebook oder Antigravity – ich erkläre es dir gern Schritt für Schritt und ohne Fachchinesisch.'
    }
  ]);
  const [input, setInput] = useState('');
  const [bridgeQuestion, setBridgeQuestion] = useState('');
  const [bridgeTopic, setBridgeTopic] = useState('Gemini Alltag');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (initialPrompt) {
      if (hasApiKey) {
        setInput(initialPrompt);
      } else {
        setBridgeQuestion(initialPrompt);
      }
      onClearInitialPrompt();
    }
  }, [initialPrompt, hasApiKey, onClearInitialPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (textToSend) => {
    const text = String(textToSend ?? input).trim();
    if (!text || loading) return;
    setError('');
    const nextMessages = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    try {
      const reply = await askAICoach(apiConfig, nextMessages.slice(-12));
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      setError(err.message || 'Es gab ein Problem bei der Verbindung zur KI.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAsExercise = (content) => {
    onAddCustomTask({
      title: `KI-Coach Tipp: ${content.slice(0, 48).replace(/\s+/g, ' ')}...`,
      durationMin: 10,
      tier: 'free',
      toolName: 'KI-Coach',
      toolUrl: 'https://gemini.google.com/app',
      summary: content.slice(0, 360),
      sourceLabel: 'Aus KI-Coach'
    });
    onToast('Antwort als Übung in „Eigene Impulse“ gespeichert!');
  };

  const handleBridgeOpen = async (customText) => {
    const question = (customText ?? bridgeQuestion).trim();
    const finalPrompt = question
      ? `Thema: ${bridgeTopic}\nBitte antworte mir einfach und verständlich auf Deutsch (ohne unnötige Fachbegriffe) und gib mir am Ende eine kurze Übungsidee:\n\n${question}`
      : `Erkläre mir das Thema „${bridgeTopic}“ in Google AI einfach auf Deutsch und gib mir eine 10-Minuten-Übung zum Ausprobieren.`;
    const copied = await openInGemini(finalPrompt);
    onToast(copied ? 'Frage kopiert & Gemini geöffnet – einfach einfügen!' : 'Gemini geöffnet!');
  };

  const providerLabel = AI_PROVIDERS[apiConfig.provider]?.label || apiConfig.provider;

  return (
    <section aria-labelledby="coach-heading" className="coach-layout">
      <div className="page-intro" style={{ marginBottom: 4 }}>
        <h1 id="coach-heading">Dein KI-Coach</h1>
        <p className="page-intro-lead">
          Stelle jederzeit Fragen – ohne API-Key per 1-Klick direkt in deinem eigenen Gemini, oder mit optionalem API-Key direkt hier im Chat.
        </p>
      </div>

      <div className="coach-status-bar">
        <div className="coach-status-info">
          <KeyRound size={17} style={{ color: hasApiKey ? 'var(--success)' : 'var(--amber)' }} />
          {hasApiKey ? (
            <span>
              Direkter In-App-Chat aktiv: <strong>{providerLabel}</strong> ({apiConfig.model})
            </span>
          ) : (
            <span>
              Modus: <strong>1-Klick-Gemini-Bridge</strong> (0 € Setup – nutzt dein eigenes Gemini)
            </span>
          )}
        </div>
        <div className="inline-row">
          {hasApiKey && messages.length > 1 && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setMessages([messages[0]])}
            >
              <Trash2 size={14} />
              Chat leeren
            </button>
          )}
          <button
            id="coach-open-settings-btn"
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onOpenSettings}
          >
            <Settings size={14} />
            {hasApiKey ? 'API-Key verwalten' : 'Optional API-Key eintragen'}
          </button>
        </div>
      </div>

      {hasApiKey ? (
        <div className="chat-card">
          <div className="chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-bubble ${msg.role}`}>
                <div>{msg.content}</div>
                {msg.role === 'assistant' && idx > 0 && (
                  <div className="chat-bubble-actions">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleSaveAsExercise(msg.content)}
                    >
                      <BookmarkPlus size={14} />
                      Als Übung merken
                    </button>
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="chat-bubble assistant" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Loader2 size={16} className="spin" />
                <span>Überlege...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {error && (
            <div style={{ padding: '0 16px 10px' }}>
              <div className="callout callout-danger">{error}</div>
            </div>
          )}

          <div className="chat-starters">
            {STARTER_PROMPTS.map((starter) => (
              <button
                key={starter}
                type="button"
                className="chip"
                onClick={() => sendMessage(starter)}
                disabled={loading}
              >
                {starter}
              </button>
            ))}
          </div>

          <form
            className="chat-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              id="coach-chat-input"
              type="text"
              className="text-input"
              placeholder="Deine Frage an den KI-Coach..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              id="coach-send-btn"
              type="submit"
              className="btn btn-primary"
              disabled={!input.trim() || loading}
              aria-label="Nachricht senden"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      ) : (
        <div className="bridge-card">
          <div>
            <h2 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={19} style={{ color: 'var(--accent)' }} />
              Frage perfekt formulieren & direkt in Gemini öffnen
            </h2>
            <p className="form-hint" style={{ marginTop: 4 }}>
              Dein Prompt wird automatisch in die Zwischenablage kopiert – in Gemini musst du nur noch „Einfügen“ und absenden. Komplett kostenlos für dich, Freunde und Familie!
            </p>
          </div>

          <div className="form-group">
            <label htmlFor="bridge-topic" className="form-label">
              Bereich wählen
            </label>
            <select
              id="bridge-topic"
              className="select-input"
              value={bridgeTopic}
              onChange={(e) => setBridgeTopic(e.target.value)}
            >
              <option value="Gemini Alltag">Gemini im Alltag & Prompting</option>
              <option value="Bilder & Nano Banana">Bilder & Nano Banana 3</option>
              <option value="Google Flow Video & Musik">Google Flow (Video) & Flow Music</option>
              <option value="Gemini Notebook">Gemini Notebook (früher NotebookLM)</option>
              <option value="Google Workspace">Gmail, Docs, Sheets & Slides</option>
              <option value="Google Antigravity">Google Antigravity & Automatisierung</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="bridge-question" className="form-label">
              Deine Frage
            </label>
            <textarea
              id="bridge-question"
              className="textarea"
              placeholder="z. B. Wie bekomme ich in Gemini bessere Ergebnisse für meine Urlaubsplanung?"
              value={bridgeQuestion}
              onChange={(e) => setBridgeQuestion(e.target.value)}
            />
          </div>

          <div className="inline-row">
            <button id="bridge-open-btn" type="button" className="btn btn-primary" onClick={() => handleBridgeOpen()}>
              <ExternalLink size={16} />
              Frage kopieren & in Gemini öffnen
            </button>
          </div>

          <div className="divider" />

          <div className="form-group">
            <div className="form-label">Schnelle Starter-Fragen (1 Klick)</div>
            <div className="filter-chips">
              {STARTER_PROMPTS.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  className="chip"
                  onClick={() => handleBridgeOpen(starter)}
                >
                  {starter}
                </button>
              ))}
            </div>
          </div>

          <div className="callout">
            <strong>Du möchtest direkt hier in der App chatten?</strong> Als Google-Abo-Besitzer (oder mit einem kostenlosen Mistral-/OpenRouter-Account) kannst du in den <strong>Einstellungen</strong> optional deinen eigenen API-Key hinterlegen. Er bleibt ausschließlich lokal auf deinem Gerät.
          </div>
        </div>
      )}
    </section>
  );
}
