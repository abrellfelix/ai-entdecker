import React, { useState } from 'react';
import { Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { verifyPin } from '../utils/hash.js';
import BrandLogo from './BrandLogo.jsx';

export default function PinGate({ onUnlock }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pin.trim()) {
      setError('Bitte gib euren Familien-Zugangscode ein.');
      return;
    }
    if (verifyPin(pin)) {
      setError('');
      onUnlock();
    } else {
      setError('Dieser Zugangscode stimmt leider nicht. Bitte prüfe die Ziffern.');
    }
  };

  return (
    <main className="pin-gate-page">
      <section className="pin-gate-card" aria-labelledby="pin-title">
        <BrandLogo className="pin-gate-logo" />
        <div>
          <h1 id="pin-title">AI-Entdecker</h1>
          <p className="page-intro-lead" style={{ marginTop: 6 }}>
            Schritt für Schritt in die KI-Welt – für dich, Freunde und Familie.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="pin-gate-form" noValidate>
          <label htmlFor="family-pin-input" className="form-label" style={{ textAlign: 'left' }}>
            Familien-Zugangscode (PIN)
          </label>
          <input
            id="family-pin-input"
            type="password"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="••••••••"
            className="pin-input"
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              if (error) setError('');
            }}
            aria-invalid={Boolean(error)}
          />
          {error && (
            <div className="callout callout-danger" role="alert" style={{ display: 'flex', gap: 8, alignItems: 'center', textAlign: 'left' }}>
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}
          <button id="pin-submit-btn" type="submit" className="btn btn-primary btn-full">
            <Lock size={16} />
            App öffnen
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="pin-gate-note">
          Dein Lernfortschritt, deine Notizen und ein optionaler API-Key bleiben ausschließlich lokal auf deinem Gerät gespeichert – 0 € Kosten, kein Konto nötig.
        </p>
      </section>
    </main>
  );
}
