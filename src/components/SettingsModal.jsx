import React, { useState } from 'react';
import {
  X,
  KeyRound,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Upload,
  Lock,
  Smartphone,
  Sun,
  Moon,
  Trash2
} from 'lucide-react';
import { AI_PROVIDERS, testApiConnection } from '../utils/aiClient.js';
import { copyToClipboard } from '../utils/geminiBridge.js';

export default function SettingsModal({
  apiConfig,
  onSaveApiConfig,
  theme,
  onToggleTheme,
  exportBackupCode,
  importBackupCode,
  onLockApp,
  onToast,
  onClose
}) {
  const [provider, setProvider] = useState(apiConfig.provider || 'gemini');
  const [model, setModel] = useState(apiConfig.model || AI_PROVIDERS.gemini.defaultModel);
  const [apiKey, setApiKey] = useState(apiConfig.apiKey || '');
  const [testState, setTestState] = useState({ status: 'idle', message: '' });

  const [backupCodeOutput, setBackupCodeOutput] = useState('');
  const [backupCodeInput, setBackupCodeInput] = useState('');
  const [backupError, setBackupError] = useState('');

  const providerInfo = AI_PROVIDERS[provider] || AI_PROVIDERS.gemini;

  const handleProviderChange = (nextProvider) => {
    setProvider(nextProvider);
    setModel(AI_PROVIDERS[nextProvider].defaultModel);
    setTestState({ status: 'idle', message: '' });
  };

  const handleSaveKey = () => {
    onSaveApiConfig({
      provider,
      model: model.trim() || providerInfo.defaultModel,
      apiKey: apiKey.trim()
    });
    onToast(apiKey.trim() ? 'API-Einstellungen lokal gespeichert!' : 'API-Key entfernt.');
  };

  const handleTest = async () => {
    setTestState({ status: 'loading', message: 'Teste Verbindung...' });
    try {
      const reply = await testApiConnection({
        provider,
        model: model.trim() || providerInfo.defaultModel,
        apiKey: apiKey.trim()
      });
      setTestState({ status: 'ok', message: `Erfolg: „${reply}“` });
      onSaveApiConfig({
        provider,
        model: model.trim() || providerInfo.defaultModel,
        apiKey: apiKey.trim()
      });
    } catch (err) {
      setTestState({ status: 'error', message: err.message || 'Verbindung fehlgeschlagen.' });
    }
  };

  const handleExport = async () => {
    const code = exportBackupCode();
    setBackupCodeOutput(code);
    const copied = await copyToClipboard(code);
    onToast(copied ? 'Backup-Code erstellt & kopiert (ohne API-Key)!' : 'Backup-Code erstellt!');
  };

  const handleImport = () => {
    setBackupError('');
    try {
      importBackupCode(backupCodeInput);
      setBackupCodeInput('');
      onToast('Fortschritt erfolgreich wiederhergestellt!');
    } catch (err) {
      setBackupError(err.message || 'Backup-Code konnte nicht gelesen werden.');
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <div className="modal-dialog">
        <div className="modal-header">
          <h2 id="settings-title">Einstellungen & KI-Anbindung</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Einstellungen schließen">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {/* Appearance */}
          <div className="inline-row" style={{ justifyContent: 'space-between' }}>
            <div>
              <div className="form-label">Erscheinungsbild</div>
              <div className="form-hint">Aktuell: {theme === 'dark' ? 'Dunkelmodus' : 'Hellmodus'}</div>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onToggleTheme}>
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              Wechseln
            </button>
          </div>

          <div className="divider" />

          {/* BYOK API Key */}
          <div className="form-group">
            <div className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <KeyRound size={16} style={{ color: 'var(--accent)' }} />
              Optionaler eigener API-Key (für direkten In-App-Chat)
            </div>
            <p className="form-hint">
              Ohne Key funktionieren alle Lernpfade, Quizze, Bonus-Impulse und die 1-Klick-Gemini-Bridge bereits vollständig kostenlos. Wenn du direkt in dieser App chatten möchtest, trage deinen eigenen Key ein – er wird <strong>ausschließlich lokal</strong> in diesem Browser gespeichert und nie mit anderen geteilt.
            </p>

            <label htmlFor="api-provider-select" className="form-label" style={{ marginTop: 6 }}>
              KI-Anbieter
            </label>
            <select
              id="api-provider-select"
              className="select-input"
              value={provider}
              onChange={(e) => handleProviderChange(e.target.value)}
            >
              {Object.values(AI_PROVIDERS).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>

            <div className="callout" style={{ marginTop: 4 }}>
              {providerInfo.costHint}{' '}
              <a
                href={providerInfo.keyUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 3 }}
              >
                Key-Seite öffnen <ExternalLink size={12} />
              </a>
            </div>

            <label htmlFor="api-model-input" className="form-label" style={{ marginTop: 6 }}>
              Modell
            </label>
            <select
              id="api-model-select"
              className="select-input"
              value={providerInfo.models.some((m) => m.id === model) ? model : 'custom'}
              onChange={(e) => {
                if (e.target.value !== 'custom') setModel(e.target.value);
              }}
            >
              {providerInfo.models.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
              <option value="custom">Eigenen Modellnamen eingeben...</option>
            </select>
            <input
              id="api-model-input"
              type="text"
              className="text-input"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder={providerInfo.defaultModel}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}
            />

            <label htmlFor="api-key-input" className="form-label" style={{ marginTop: 6 }}>
              API-Key
            </label>
            <input
              id="api-key-input"
              type="password"
              className="text-input"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                if (testState.status !== 'idle') setTestState({ status: 'idle', message: '' });
              }}
              placeholder={providerInfo.keyPlaceholder}
              autoComplete="off"
            />

            <div className="inline-row" style={{ marginTop: 6 }}>
              <button id="api-save-btn" type="button" className="btn btn-primary btn-sm" onClick={handleSaveKey}>
                Speichern
              </button>
              <button
                id="api-test-btn"
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={!apiKey.trim() || testState.status === 'loading'}
                onClick={handleTest}
              >
                {testState.status === 'loading' && <Loader2 size={14} className="spin" />}
                Verbindung testen
              </button>
              {apiKey && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setApiKey('');
                    onSaveApiConfig({ provider, model, apiKey: '' });
                    setTestState({ status: 'idle', message: '' });
                    onToast('API-Key gelöscht.');
                  }}
                >
                  <Trash2 size={14} />
                  Key entfernen
                </button>
              )}
            </div>

            {testState.status === 'ok' && (
              <div className="callout callout-free" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <CheckCircle2 size={16} />
                <span>{testState.message}</span>
              </div>
            )}
            {testState.status === 'error' && (
              <div className="callout callout-danger" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <AlertCircle size={16} />
                <span>{testState.message}</span>
              </div>
            )}
          </div>

          <div className="divider" />

          {/* Backup Export / Import */}
          <div className="form-group">
            <div className="form-label">Fortschritt sichern & übertragen (Backup-Code)</div>
            <p className="form-hint">
              Kopiere diesen Code, um deinen Lernstand, deine Notizen und eigenen Impulse auf ein anderes Gerät zu übertragen. Dein API-Key wird aus Sicherheitsgründen <strong>niemals</strong> mit exportiert.
            </p>
            <div className="inline-row">
              <button id="backup-export-btn" type="button" className="btn btn-secondary btn-sm" onClick={handleExport}>
                <Copy size={14} />
                Backup-Code erstellen & kopieren
              </button>
            </div>
            {backupCodeOutput && (
              <textarea
                id="backup-output"
                className="textarea"
                readOnly
                value={backupCodeOutput}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', minHeight: 64 }}
              />
            )}

            <label htmlFor="backup-import-input" className="form-label" style={{ marginTop: 8 }}>
              Backup-Code wiederherstellen
            </label>
            <textarea
              id="backup-import-input"
              className="textarea"
              placeholder="Hier einen gespeicherten Backup-Code einfügen..."
              value={backupCodeInput}
              onChange={(e) => {
                setBackupCodeInput(e.target.value);
                if (backupError) setBackupError('');
              }}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', minHeight: 60 }}
            />
            {backupError && <div className="callout callout-danger">{backupError}</div>}
            <div>
              <button
                id="backup-import-btn"
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={!backupCodeInput.trim()}
                onClick={handleImport}
              >
                <Upload size={14} />
                Fortschritt importieren
              </button>
            </div>
          </div>

          <div className="divider" />

          {/* PWA Install Hint */}
          <div className="callout" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <Smartphone size={18} style={{ flexShrink: 0, marginTop: 2, color: 'var(--accent)' }} />
            <div>
              <strong>Als Handy-App installieren:</strong>
              <br />
              Android (Chrome): Menü ⋮ → <em>„App installieren“</em> oder <em>„Zum Startbildschirm hinzufügen“</em>.
              <br />
              iPhone (Safari): Teilen-Symbol → <em>„Zum Home-Bildschirm“</em>.
            </div>
          </div>

          <div className="inline-row" style={{ justifyContent: 'space-between' }}>
            <span className="form-hint">Familien-PIN für dieses Gerät zurücksetzen</span>
            <button type="button" className="btn btn-danger btn-sm" onClick={onLockApp}>
              <Lock size={14} />
              App sperren
            </button>
          </div>
        </div>

        <div className="modal-footer">
          <button id="settings-close-btn" type="button" className="btn btn-primary" onClick={onClose}>
            Fertig
          </button>
        </div>
      </div>
    </div>
  );
}
