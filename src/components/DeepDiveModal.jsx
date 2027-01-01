import React, { useState } from 'react';
import { X, Sparkles, Plus, ExternalLink, Loader2, Check } from 'lucide-react';
import { generateDeepDiveExercises, generateExerciseFromIdea } from '../utils/aiClient.js';
import { openInGemini } from '../utils/geminiBridge.js';

export default function DeepDiveModal({
  task,
  hasApiKey,
  apiConfig,
  onAddCustomTask,
  onOpenSettings,
  onToast,
  onClose
}) {
  const [wish, setWish] = useState('');
  const [generated, setGenerated] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [addedTitles, setAddedTitles] = useState({});

  // Custom idea generator (for "+ Eigene Übung")
  const [ideaInput, setIdeaInput] = useState('');
  const [ideaExercise, setIdeaExercise] = useState(null);
  const [ideaLoading, setIdeaLoading] = useState(false);
  const [ideaError, setIdeaError] = useState('');

  // Manual form
  const [manualTitle, setManualTitle] = useState('');
  const [manualDesc, setManualDesc] = useState('');
  const [manualSteps, setManualSteps] = useState('');
  const [manualPrompt, setManualPrompt] = useState('');

  const isManualOnly = !task;

  const handleSaveImpulse = (impulse, sourceLabel) => {
    const derivedSteps =
      Array.isArray(impulse.steps) && impulse.steps.length > 0
        ? impulse.steps
        : impulse.description
          ? [
              impulse.description,
              'Probiere das Ergebnis mit einem eigenen Alltagsbeispiel aus.',
              'Halte deinen Favoriten oder deine Erkenntnis unten im Notizfeld fest.'
            ]
          : [];

    onAddCustomTask({
      title: impulse.title,
      durationMin: impulse.durationMin || 10,
      tier: impulse.tier || (task?.tier === 'pro' ? 'pro' : 'free'),
      toolName: impulse.toolName || task?.toolName || 'Eigener Impuls',
      toolUrl: impulse.toolUrl || task?.toolUrl || 'https://gemini.google.com/app',
      summary: impulse.summary || impulse.description || '',
      steps: derivedSteps,
      examplePrompt: impulse.examplePrompt || '',
      background: impulse.background || null,
      sourceLabel
    });
    setAddedTitles((prev) => ({ ...prev, [impulse.title]: true }));
    onToast('Zur Checkliste „Eigene Impulse“ hinzugefügt!');
  };

  const handleGenerateFromIdea = async () => {
    if (!ideaInput.trim()) return;
    setIdeaLoading(true);
    setIdeaError('');
    setIdeaExercise(null);
    try {
      const ex = await generateExerciseFromIdea(apiConfig, ideaInput.trim());
      setIdeaExercise(ex);
    } catch (err) {
      setIdeaError(err.message || 'Konnte keine Übung aus deiner Idee erstellen.');
    } finally {
      setIdeaLoading(false);
    }
  };

  const handleSaveIdeaAndClose = () => {
    if (!ideaExercise) return;
    onAddCustomTask({
      ...ideaExercise,
      sourceLabel: 'Aus eigener Idee'
    });
    onToast('Komplette Übung unter „Eigene Impulse“ gespeichert!');
    onClose();
  };

  const handleIdeaGeminiBridge = async () => {
    const topic = ideaInput.trim() || 'meine eigene KI-Idee';
    const prompt = `Erstelle mir eine konkrete 10-Minuten-Übung auf Deutsch zum Thema: "${topic}". Gib mir einen kurzen Titel, 3 klare Schritte, 1 kopierbaren Beispiel-Prompt und 2 Sätze Hintergrundwissen.`;
    const copied = await openInGemini(prompt);
    onToast(copied ? 'Übungs-Prompt kopiert & Gemini geöffnet!' : 'Gemini geöffnet.');
  };

  const handleGenerateAI = async () => {
    if (!task) return;
    setLoading(true);
    setError('');
    try {
      const items = await generateDeepDiveExercises(apiConfig, task, wish);
      setGenerated(items);
    } catch (err) {
      setError(err.message || 'Konnte keine Übungen generieren.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenGemini = async () => {
    const prompt = wish.trim()
      ? `${task?.geminiDeepDivePrompt || 'Gib mir 3 konkrete 10-Minuten-KI-Übungen.'}\nMein Schwerpunkt: ${wish.trim()}`
      : task?.geminiDeepDivePrompt || 'Gib mir 3 konkrete 10-Minuten-KI-Übungen für den Alltag.';
    const copied = await openInGemini(prompt);
    onToast(copied ? 'Vertiefungs-Prompt kopiert & Gemini geöffnet!' : 'Gemini geöffnet.');
  };

  const handleManualAdd = (e) => {
    e.preventDefault();
    if (!manualTitle.trim()) return;
    const stepsList = manualSteps
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    onAddCustomTask({
      title: manualTitle.trim(),
      durationMin: 10,
      tier: 'free',
      toolName: 'Eigene Übung',
      toolUrl: 'https://gemini.google.com/app',
      summary: manualDesc.trim() || 'Selbst erstellte Lernaufgabe.',
      steps: stepsList,
      examplePrompt: manualPrompt.trim(),
      sourceLabel: 'Selbst erstellt'
    });
    setManualTitle('');
    setManualDesc('');
    setManualSteps('');
    setManualPrompt('');
    onToast('Eigene Übung gespeichert!');
    if (isManualOnly) onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="deepdive-title">
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <h2 id="deepdive-title">
              {isManualOnly ? 'Eigene Übung erstellen' : 'Vertiefen & weitere Impulse'}
            </h2>
            {!isManualOnly && <p className="form-hint">Passend zu: {task.title}</p>}
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Schließen">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {isManualOnly && (
            <>
              <div className="form-group">
                <label htmlFor="idea-prompt-input" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={15} style={{ color: 'var(--accent)' }} />
                  Aus eigener Idee eine komplette Übung generieren
                </label>
                <p className="form-hint">
                  Beschreibe kurz, was du ausprobieren willst – die KI baut daraus eine fertige Übung mit Schritten, Beispiel-Prompt und Hintergrundwissen, genau wie in den Lernpfaden.
                </p>
                <textarea
                  id="idea-prompt-input"
                  className="textarea"
                  placeholder="z. B. Unterschied zwischen normalem Chat und Gemini Canvas praktisch testen"
                  value={ideaInput}
                  onChange={(e) => setIdeaInput(e.target.value)}
                />
                <div className="inline-row" style={{ marginTop: 4 }}>
                  {hasApiKey ? (
                    <button
                      id="generate-idea-btn"
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={!ideaInput.trim() || ideaLoading}
                      onClick={handleGenerateFromIdea}
                    >
                      {ideaLoading ? <Loader2 size={14} className="spin" /> : <Sparkles size={14} />}
                      {ideaLoading ? 'Erstelle komplette Übung...' : 'Mit KI komplette Übung erstellen'}
                    </button>
                  ) : (
                    <>
                      <button
                        id="idea-gemini-bridge-btn"
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={handleIdeaGeminiBridge}
                      >
                        <ExternalLink size={14} />
                        In Gemini generieren
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenSettings}>
                        Optional API-Key eintragen
                      </button>
                    </>
                  )}
                </div>
                {ideaError && <div className="callout callout-danger">{ideaError}</div>}
              </div>

              {ideaExercise && (
                <div className="impulse-item" id="idea-exercise-preview">
                  <div className="impulse-item-header">
                    <div>
                      <strong>{ideaExercise.title}</strong>
                      <span className="form-hint" style={{ marginLeft: 8 }}>
                        ca. {ideaExercise.durationMin} Min. · {ideaExercise.toolName}
                      </span>
                    </div>
                  </div>
                  <p>{ideaExercise.summary}</p>
                  {ideaExercise.steps?.length > 0 && (
                    <ol className="task-steps" style={{ fontSize: '0.82rem', paddingLeft: 18 }}>
                      {ideaExercise.steps.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ol>
                  )}
                  {ideaExercise.examplePrompt && (
                    <p className="form-hint" style={{ fontStyle: 'italic' }}>
                      Prompt: „{ideaExercise.examplePrompt}“
                    </p>
                  )}
                  {ideaExercise.background?.whyItMatters && (
                    <p className="form-hint">
                      <strong>Hintergrund:</strong> {ideaExercise.background.whyItMatters}
                    </p>
                  )}
                  <div className="inline-row" style={{ marginTop: 4 }}>
                    <button
                      id="save-idea-exercise-btn"
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={handleSaveIdeaAndClose}
                    >
                      <Check size={14} />
                      Übernehmen & schließen
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={ideaLoading}
                      onClick={handleGenerateFromIdea}
                    >
                      Nochmal neu generieren
                    </button>
                  </div>
                </div>
              )}

              <div className="divider" />
            </>
          )}

          {!isManualOnly && task.bonusImpulses && task.bonusImpulses.length > 0 && (
            <div className="form-group">
              <div className="form-label">Sofort verfügbare Bonus-Impulse</div>
              {task.bonusImpulses.map((imp, idx) => {
                const isAdded = Boolean(addedTitles[imp.title]);
                return (
                  <div key={idx} className="impulse-item">
                    <div className="impulse-item-header">
                      <div>
                        <strong>{imp.title}</strong>
                        <span className="form-hint" style={{ marginLeft: 8 }}>
                          ca. {imp.durationMin} Min.
                        </span>
                      </div>
                      <button
                        id={`add-bonus-${idx}`}
                        type="button"
                        className={`btn btn-sm ${isAdded ? 'btn-soft' : 'btn-primary'}`}
                        disabled={isAdded}
                        onClick={() => handleSaveImpulse(imp, 'Bonus-Impuls')}
                      >
                        {isAdded ? <Check size={14} /> : <Plus size={14} />}
                        {isAdded ? 'Hinzugefügt' : 'Zur Checkliste'}
                      </button>
                    </div>
                    <p>{imp.description}</p>
                  </div>
                );
              })}
            </div>
          )}

          {!isManualOnly && (
            <>
              <div className="divider" />
              <div className="form-group">
                <label htmlFor="deepdive-wish" className="form-label">
                  3 neue KI-Übungen nach deinem Wunsch erstellen
                </label>
                <input
                  id="deepdive-wish"
                  type="text"
                  className="text-input"
                  placeholder="z. B. Fotografie, Kochen, Büro, Reiseplanung, Familie..."
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                />
                <div className="inline-row" style={{ marginTop: 4 }}>
                  {hasApiKey ? (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={loading}
                      onClick={handleGenerateAI}
                    >
                      {loading ? <Loader2 size={14} className="spin" /> : <Sparkles size={14} />}
                      {loading ? 'Erstelle 3 Ideen...' : 'Direkt in der App generieren'}
                    </button>
                  ) : (
                    <button type="button" className="btn btn-primary btn-sm" onClick={handleOpenGemini}>
                      <ExternalLink size={14} />
                      Prompt in Gemini öffnen
                    </button>
                  )}
                  {!hasApiKey && (
                    <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenSettings}>
                      Optional API-Key eintragen
                    </button>
                  )}
                </div>
                {error && <div className="callout callout-danger">{error}</div>}
              </div>

              {generated.length > 0 && (
                <div className="form-group">
                  <div className="form-label">KI-Vorschläge (per 1 Klick übernehmen)</div>
                  {generated.map((item, idx) => {
                    const isAdded = Boolean(addedTitles[item.title]);
                    return (
                      <div key={idx} className="impulse-item">
                        <div className="impulse-item-header">
                          <div>
                            <strong>{item.title}</strong>
                            <span className="form-hint" style={{ marginLeft: 8 }}>
                              ca. {item.durationMin} Min.
                            </span>
                          </div>
                          <button
                            type="button"
                            className={`btn btn-sm ${isAdded ? 'btn-soft' : 'btn-primary'}`}
                            disabled={isAdded}
                            onClick={() => handleSaveImpulse(item, 'KI-Impuls')}
                          >
                            {isAdded ? <Check size={14} /> : <Plus size={14} />}
                            {isAdded ? 'Gespeichert' : 'Speichern'}
                          </button>
                        </div>
                        <p>{item.summary}</p>
                        {item.steps?.length > 0 && (
                          <ol className="task-steps" style={{ fontSize: '0.82rem', paddingLeft: 18 }}>
                            {item.steps.map((s, sIdx) => (
                              <li key={sIdx}>{s}</li>
                            ))}
                          </ol>
                        )}
                        {item.examplePrompt && (
                          <p className="form-hint" style={{ fontStyle: 'italic' }}>
                            Prompt: „{item.examplePrompt}“
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="divider" />
            </>
          )}

          <form onSubmit={handleManualAdd} className="form-group">
            <div className="form-label">
              {isManualOnly ? 'Oder manuell selbst eintragen' : 'Oder eigene Idee direkt notieren'}
            </div>
            <input
              id="manual-task-title"
              type="text"
              className="text-input"
              placeholder="Titel der Übung, z. B. Einladungskarte für Mama testen"
              value={manualTitle}
              onChange={(e) => setManualTitle(e.target.value)}
            />
            <textarea
              id="manual-task-desc"
              className="textarea"
              placeholder="Kurze Beschreibung (optional)"
              value={manualDesc}
              onChange={(e) => setManualDesc(e.target.value)}
            />
            <textarea
              id="manual-task-steps"
              className="textarea"
              placeholder="Schritte – eine Zeile pro Schritt (optional)"
              value={manualSteps}
              onChange={(e) => setManualSteps(e.target.value)}
              style={{ minHeight: 68 }}
            />
            <input
              id="manual-task-prompt"
              type="text"
              className="text-input"
              placeholder="Beispiel-Prompt zum Kopieren (optional)"
              value={manualPrompt}
              onChange={(e) => setManualPrompt(e.target.value)}
            />
            <div>
              <button
                id="manual-task-save-btn"
                type="submit"
                className="btn btn-secondary btn-sm"
                disabled={!manualTitle.trim()}
              >
                <Plus size={14} />
                Zur Checkliste hinzufügen
              </button>
            </div>
          </form>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
}
