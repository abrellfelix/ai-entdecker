# AI-Entdecker

**Schritt für Schritt in die KI-Welt** – interaktive Lernakademie für Google AI, Gemini, Kreativ-Studios und Google Antigravity.

## Funktionen
- **3 gestufte Lernpfade** (*KI-Einstieg kostenlos*, *Google AI Pro*, *Profi & Antigravity*) mit 7 Modulen & Mini-Quizzen (3 Fragen pro Modul).
- **Aufgaben abhaken, eigene Notizen & Bonus-Impulse** direkt lokal im Browser gespeichert (inkl. Backup-Code zum Übertragen zwischen Geräten – ohne Login).
- **Hybrid-KI (0 € Zusatzkosten):** Funktioniert sofort über die 1-Klick-Gemini-Bridge oder optional mit eigenem lokalen API-Key (Google Gemini API, Mistral AI oder OpenRouter).
- **Neuheiten-Tab „Am Ball bleiben“:** Automatisch jede Woche per GitHub Actions (`update-news.yml`) aus offiziellen Google-AI-Feeds aktualisiert.
- **PWA:** Auf Android und iOS direkt über den Browser zum Startbildschirm hinzufügbar.
- **Datenschutz:** Im Repository liegen keinerlei persönliche Daten oder API-Keys. Der Familien-PIN wird ausschließlich als SHA-256-Hash geprüft.

## Lokal starten
```bash
npm install
npm run dev
```

## Produktions-Build
```bash
npm run build
```

## Neuheiten-Feed manuell aktualisieren
```bash
npm run update-news
```
