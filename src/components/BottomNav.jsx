import React from 'react';
import { BookOpen, Radar, MessageSquareHeart, Trophy } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'learn', label: 'Lernpfade', icon: BookOpen },
  { id: 'updates', label: 'Neuheiten', icon: Radar },
  { id: 'coach', label: 'KI-Coach', icon: MessageSquareHeart },
  { id: 'progress', label: 'Fortschritt', icon: Trophy }
];

export default function BottomNav({ activeTab, onChangeTab, unreadUpdatesCount }) {
  return (
    <nav className="bottom-nav" aria-label="Mobile Navigation">
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          id={`nav-mobile-${id}`}
          type="button"
          className={`bottom-nav-btn ${activeTab === id ? 'active' : ''}`}
          onClick={() => onChangeTab(id)}
          aria-current={activeTab === id ? 'page' : undefined}
        >
          <span className="bottom-nav-icon-wrap">
            <Icon size={20} />
            {id === 'updates' && unreadUpdatesCount > 0 && (
              <span className="nav-count-badge" aria-label={`${unreadUpdatesCount} neue Meldungen`}>
                {unreadUpdatesCount > 9 ? '9+' : unreadUpdatesCount}
              </span>
            )}
          </span>
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
