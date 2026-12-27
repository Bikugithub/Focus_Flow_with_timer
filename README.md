# FocusFlow

[![Live Preview](https://img.shields.io/badge/Live_Preview-Open_FocusFlow-c85a3a?style=for-the-badge)](https://bikugithub.github.io/Focus_Flow_with_timer/)

**Live App:** [https://bikugithub.github.io/Focus_Flow_with_timer/](https://bikugithub.github.io/Focus_Flow_with_timer/)

**FocusFlow** is a retro-styled, offline-capable Progressive Web App (PWA) for deep work, habit building, and study analytics. Built with vanilla HTML, CSS, and JavaScript, it pairs a tactile dual-tone aesthetic with **multi-user cross-device cloud sync** powered by Supabase and Google OAuth—running 100% on free tiers.

---

## Key Features

### 1. Animated Focus Timer (`index.html`)
- Customizable **Focus**, **Short Break**, and **Long Break** intervals with optional auto-start.
- Custom session labels with editable names and color tags (`Study`, `Coding`, `Reading`, `Work`, `General`, plus user-created labels).
- Live daily progress summary (minutes focused, completed sessions, active streak) and quick-jump shortcuts.

### 2. To-Do & Habit Tracker (`todo.html`)
- Unified workspace for daily pending tasks and recurring habits.
- Automatic local-to-cloud syncing whenever tasks or habit check-ins change.

### 3. Zen Mode & Focus Garden (`zen.html`)
- Distraction-free focus sessions that grow trees in your personal Zen Garden.
- Built-in **Web Audio API soundscapes** (*Dawn*, *Lakeside*, *Rain*, and *Deep Ambient*) synthesized in real time—no external audio files required.

### 4. Deep Analytics & Streak Protection (`analytics.html`)
- **7-Day Focus Bar Chart** and color-coded **Label Breakdown**.
- **Monthly Heatmap Calendar** with intensity tiers and daily session timelines.
- **Day Off (`✈️`) Mode:** Mark rest days without breaking your active focus streak.
- **Yearly 12-Month Overview:** Bird's-eye heatmap with click-to-jump navigation to any past month.
- Editable **Daily Focus Goal** (10–960 minutes) with live progress bar.

### 5. Periodic Reports (`report.html`)
- Structured focus summaries with built-in future-period locking so reports stay accurate to today.

### 6. Multi-User Cloud Sync & Authentication (`settings.html`)
- **Google Sign-In (OAuth 2.0)** with account picker (`select_account`) + **Email & Password** authentication.
- **Strict Account Isolation:** Signing out or switching accounts wipes local cache cleanly so data never leaks between users on shared devices.
- Syncs themes, timer settings, custom labels, daily goals, day-off dates, focus logs, To-Do tasks, habits, and Zen Garden state across phone and desktop.
- **6 Synthesized Completion Chimes:** Classic Chime, Singing Bowl, Crystal Bell, Warm Gong, Soft Harp, and Water Drops.

### 7. 4 Dual-Tone Retro Themes
Switchable anytime from the navbar palette popover and synced to your account:

| Theme Name | Theme ID | Mode |
| :--- | :--- | :--- |
| **Sage & Clay** | `retro-sage` | Light Dual |
| **Paper & Cobalt** | `mocha-journal` | Light Dual |
| **Charcoal & Amber** | `charcoal-desk` | Dark Dual |
| **Harbor & Mint** | `slate-harbor` | Dark Dual |

### 8. PWA & Interactive Guide
- **Installable PWA (`sw.js` `v20`):** Works offline with network-first caching while bypassing cache for live Supabase and Google OAuth requests.
- **Floating Biku Guide (`guide.js`):** Built-in interactive walkthrough available across every page.

---

## Tech Stack

- **Frontend:** HTML5, CSS3 (CSS Variables), Vanilla JavaScript (ES6+)
- **Audio:** Web Audio API (procedural chimes, goal fanfare, and ambient noise/pad soundscapes)
- **Backend & Auth:** Supabase (PostgreSQL + Row Level Security + Google OAuth & Email Auth)
- **Hosting:** GitHub Pages
- **Offline Engine:** Service Worker (`sw.js`) + Web App Manifest (`manifest.json`)

---

## Project Structure

```text
├── index.html          # Animated Timer & Focus Launchpad
├── welcome.html        # First-time visitor onboarding screen
├── todo.html           # To-Do List & Habit Tracker
├── zen.html            # Zen Mode, Focus Garden & Soundscapes
├── analytics.html      # 7-Day Chart, Monthly Heatmap, Day Offs & Yearly Grid
├── report.html         # Periodic Focus Reports
├── settings.html       # Google/Email Auth, Timer/Audio Preferences & Feedback
├── style.css           # Dual-tone retro themes & responsive layout
├── script.js           # Core engine, Web Audio, Theme manager & Supabase sync
├── stopwatch.js        # Timer & stopwatch logic
├── todo.js             # Task management module
├── habits.js           # Habit tracking module
├── zen.js              # Zen Garden & session growth module
├── sleep-audio.js      # Ambient audio helper
├── report.js           # Report calculations & views
├── articles.js         # Focus tips & reading content
├── guide.js            # Floating Biku interactive guide
├── sw.js               # Service Worker (PWA offline cache v20)
├── manifest.json       # PWA manifest
└── icon.svg            # App icon
