import React from 'react';
import { BookOpen, Radar, MessageSquareHeart, Trophy, Sun, Moon, Settings } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';

const NAV_ITEMS = [
  { id: 'learn', label: 'Lernpfade', icon: BookOpen },
  { id: 'updates', label: 'Neuheiten', icon: Radar },
  { id: 'coach', label: 'KI-Coach', icon: MessageSquareHeart },
  { id: 'progress', label: 'Fortschritt', icon: Trophy }
];

export default function Header({ activeTab, onChangeTab, unreadUpdatesCount, theme, onToggleTheme, onOpenSettings }) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="brand-group">
          <BrandLogo className="brand-logo" />
          <div style={{ minWidth: 0 }}>
            <div className="brand-title">AI-Entdecker</div>
            <div className="brand-subtitle">Schritt für Schritt in die KI-Welt</div>
          </div>
        </div>

        <nav className="desktop-nav" aria-label="Hauptnavigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`nav-desktop-${id}`}
              type="button"
              className={`desktop-nav-btn ${activeTab === id ? 'active' : ''}`}
              onClick={() => onChangeTab(id)}
              aria-current={activeTab === id ? 'page' : undefined}
            >
              <Icon size={16} />
              <span>{label}</span>
              {id === 'updates' && unreadUpdatesCount > 0 && (
                <span className="nav-count-badge" aria-label={`${unreadUpdatesCount} neue Meldungen`}>
                  {unreadUpdatesCount > 9 ? '9+' : unreadUpdatesCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            id="theme-toggle-btn"
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Zum hellen Modus wechseln' : 'Zum dunklen Modus wechseln'}
            aria-label={theme === 'dark' ? 'Hellen Modus aktivieren' : 'Dunklen Modus aktivieren'}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            id="settings-open-btn"
            type="button"
            className="icon-btn"
            onClick={onOpenSettings}
            title="Einstellungen & KI-Key"
            aria-label="Einstellungen öffnen"
          >
            <Settings size={19} />
          </button>
        </div>
      </div>
    </header>
  );
}
