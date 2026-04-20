# Habit Tracker

Ein einfacher Habit Tracker, gebaut mit **React + Vite**, der dir hilft, tägliche Gewohnheiten wie Wasser trinken, Sport oder Lesen zu verfolgen.

Mini-Projekt im Rahmen des React-Kurses.

---

## Features

- **Habits anlegen** mit Name und täglichem Ziel
- **Increment / Decrement Counter** für jeden Habit
- **Gesamtfortschritt** (X von Y completed + Prozent)
- **Completion-Markierung** (Strike-through wenn Ziel erreicht)
- **Reset All Progress** Button
- **Local Storage Persistenz** — Habits bleiben nach Reload erhalten
- **Dynamischer Hintergrund** je nach Habit-Name (water, fruit, exercise, sleep, read)
- **Responsive Design** für Desktop und Mobile

---

## Project Requirements (FR001–FR010)

| ID | Requirement | Status |
|---|---|---|
| FR001 | Public GitHub Repository | ✅ |
| FR002 | Incremental Development via PRs | ✅ |
| FR003 | New React App with Vite | ✅ |
| FR004 | Habit Creation (Name + Goal) | ✅ |
| FR005 | Increment / Decrement Counter | ✅ |
| FR006 | Total Progress Tracking | ✅ |
| FR007 | Completion Tracking (conditional style) | ✅ |
| FR008 | State Management mit Hooks | ✅ |
| FR009 | localStorage Persistenz | ✅ |
| FR010 | Responsive Design | ✅ |

---

## Tech Stack

- **React** 19
- **Vite** 8 (Dev-Server + Build)
- **ESLint** 9
- **Vanilla CSS** mit className-Klassen

---

## Setup

```bash
# Dependencies installieren
npm install

# Dev-Server starten
npm run dev

# Produktions-Build
npm run build

# Produktions-Build lokal testen
npm run preview
```

---

## Project Structure

```
habit_tracker_1/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── HabitForm.jsx       # Formular zum Anlegen neuer Habits
│   │   ├── HabitList.jsx       # Liste aller Habits
│   │   ├── HabitListItem.jsx   # Einzelner Habit mit +/- Buttons
│   │   ├── Header.jsx          # Seiten-Header
│   │   └── ProgressActions.jsx # Fortschritt + Reset-Button
│   ├── App.jsx                 # Root-Component mit State
│   ├── App.css
│   ├── index.css               # Globale Styles (className-basiert)
│   └── main.jsx                # React Entry Point
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── .gitignore
```

---

## Architektur / State Management

- **Habits-State** lebt in `App.jsx` (Single Source of Truth)
- `addHabit`, `increment`, `decrement`, `resetAllProgress` werden als Props an die Kinder übergeben
- Updater-Funktionen (`setHabits(prev => ...)`) werden konsequent verwendet
- `useEffect` synchronisiert State mit localStorage
- Lazy-Initializer (`useState(() => ...)`) liest localStorage nur beim ersten Render
