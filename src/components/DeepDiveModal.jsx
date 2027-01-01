import React, { useState } from 'react';
import { X, Sparkles, Plus, ExternalLink, Loader2, Check } from 'lucide-react';
import { generateDeepDiveExercises } from '../utils/aiClient.js';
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

  const [manualTitle, setManualTitle] = useState('');
  const [manualDesc, setManualDesc] = useState('');

  const isManualOnly = !task;

  const handleSaveImpulse = (impulse, sourceLabel) => {
    onAddCustomTask({
      title: impulse.title,
      durationMin: impulse.durationMin || 10,
      tier: task?.tier === 'pro' ? 'pro' : 'free',
      toolName: task?.toolName || 'Eigener Impuls',
      toolUrl: task?.toolUrl || 'https://gemini.google.com/app',
      summary: impulse.description,
      examplePrompt: impulse.examplePrompt || '',
      sourceLabel
    });
    setAddedTitles((prev) => ({ ...prev, [impulse.title]: true }));
    onToast('Zur Checkliste „Eigene Impulse“ hinzugefügt!');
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
    onAddCustomTask({
      title: manualTitle.trim(),
      durationMin: 10,
      tier: 'free',
      toolName: 'Eigene Übung',
      toolUrl: 'https://gemini.google.com/app',
      summary: manualDesc.trim() || 'Selbst erstellte Lernaufgabe.',
      sourceLabel: 'Selbst erstellt'
    });
    setManualTitle('');
    setManualDesc('');
    onToast('Eigene Übung gespeichert!');
    if (isManualOnly) onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="deepdive-title">
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <h2 id="deepdive-title">
              {isManualOnly ? 'Eigene Übung hinzufügen' : 'Vertiefen & weitere Impulse'}
            </h2>
            {!isManualOnly && <p className="form-hint">Passend zu: {task.title}</p>}
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Schließen">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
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
                        <p>{item.description}</p>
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
              {isManualOnly ? 'Neue persönliche Übung anlegen' : 'Oder eigene Idee direkt notieren'}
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
              placeholder="Kurze Beschreibung oder Prompt-Idee (optional)"
              value={manualDesc}
              onChange={(e) => setManualDesc(e.target.value)}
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
