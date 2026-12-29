// ==========================================
// FOCUSFLOW STUDY ASSISTANT & USER GUIDE (guide.js — v44)
// 1. Global Mobile Sidebar/Backdrop Stacking Fix (All Pages)
// 2. Clean Layering (Biku Never Floats Over Modals or Sidebars)
// 3. Mobile-Safe Daily Summary & 7-Chapter User Guide (Zero Clipping)
// 4. Quiet Mode During Active Timer + Status Ring + Dock to Edge
// ==========================================
(function () {
    if (window.FocusFlowGuide) return;

    const CHAPTERS = [
        {
            id: "welcome",
            num: "01",
            tab: "Welcome",
            title: "Welcome to FocusFlow",
            speech: "FocusFlow brings your study timer, task list, daily habits, mindfulness tools, and progress reports into one offline workspace.",
            points: [
                {
                    head: "One Workspace for Studying",
                    html: "Manage your <mark class='biku-hl'>study timer, tasks, habits, and audio</mark> in one place instead of switching between separate apps."
                },
                {
                    head: "Built for Low Distraction",
                    html: "Clean layouts, optional <mark class='biku-hl'>Strict Mode</mark>, and rest-day streak protection help you stay consistent without clutter."
                },
                {
                    head: "Offline-First &amp; Ad-Free",
                    html: "All sessions, tasks, habits, and <mark class='biku-hl'>30 achievement badges</mark> save locally first so the app works reliably offline."
                },
                {
                    head: "Quick Access on Every Page",
                    html: "Tap the <mark class='biku-hl'>Biku</mark> icon on any screen to view your <mark class='biku-hl'>Daily Summary</mark>, add a task, or open the User Guide."
                }
            ]
        },
        {
            id: "timer",
            num: "02",
            tab: "Timer",
            title: "Study Timer",
            speech: "Track your daily study hours, choose a session mode, assign a subject, and enter a distraction-free study view.",
            points: [
                {
                    head: "2-Hour Stage Indicator",
                    html: "The clock border shifts color every <mark class='biku-hl'>2 hours</mark> across 6 stages — from Emerald (0–2h) up to Gold (10–12h+)."
                },
                {
                    head: "Normal &amp; Strict Modes",
                    html: "Choose <mark class='biku-hl'>Pomodoro</mark> or <mark class='biku-hl'>Focus Flow</mark>. Enable <mark class='biku-hl'>Strict Mode</mark> to lock exits until your planned block finishes."
                },
                {
                    head: "Study Themes",
                    html: "Preview or study inside <mark class='biku-hl'>Lone Boy</mark>, <mark class='biku-hl'>Pixel Express</mark>, or <mark class='biku-hl'>Skyline Observatory</mark>. The assistant automatically stays quiet while the timer runs."
                },
                {
                    head: "Quick Dashboard Cards",
                    html: "Check live previews of your <mark class='biku-hl'>Reports</mark>, <mark class='biku-hl'>To-Do</mark>, <mark class='biku-hl'>Habits</mark>, and <mark class='biku-hl'>Session Timeline</mark> below today's overview."
                }
            ]
        },
        {
            id: "todo",
            num: "03",
            tab: "To-Do &amp; Habits",
            title: "To-Do &amp; Daily Habits",
            speech: "Organize daily tasks by priority on the left and track recurring daily habits on the right.",
            points: [
                {
                    head: "Numbered Task Priorities",
                    html: "Tap <mark class='biku-hl'>#</mark> on any active task to assign a rank (<mark class='biku-hl'>#1, #2, #3</mark>). Ranked tasks automatically sort to the top of your list."
                },
                {
                    head: "Swipe Controls &amp; Focus ▶",
                    html: "<mark class='biku-hl'>Swipe right</mark> to complete, <mark class='biku-hl'>swipe left</mark> to delete (with Undo), or tap <mark class='biku-hl'>Focus ▶</mark> to start a timer for that task."
                },
                {
                    head: "Habit Tracking &amp; Dot Grids",
                    html: "Tap <mark class='biku-hl'>✓</mark> each day to log a habit and fill its history grid. Use <mark class='biku-hl'>✎</mark> to rename a habit or change its color without losing history."
                },
                {
                    head: "Perfect Day Streak",
                    html: "Complete every habit on your list in a single day to extend your <mark class='biku-hl'>Perfect Day Streak</mark>."
                }
            ]
        },
        {
            id: "zen",
            num: "04",
            tab: "Mindfulness",
            title: "Mindfulness &amp; Audio",
            speech: "Take structured breaks with meditation timers, box breathing, pixel trees, and background soundscapes.",
            points: [
                {
                    head: "Meditation &amp; 12 Tree Species",
                    html: "Select <mark class='biku-hl'>3m–60m</mark> and choose from 12 tree species. Completed sessions add a full-grown tree to your <mark class='biku-hl'>Zen Garden</mark>."
                },
                {
                    head: "Box Breathing (4-4-4-4)",
                    html: "Choose <mark class='biku-hl'>5× to 20×</mark> breathing cycles. Tap the breathing card to flip it and check your plant's growth stage."
                },
                {
                    head: "Acoustic Soundscapes &amp; Smooth Repeat",
                    html: "Open <mark class='biku-hl'>Music</mark> to combine acoustic tracks, special soundscapes, and sleep waves with <mark class='biku-hl'>Smooth Repeat</mark> and a 30s fade-out timer."
                },
                {
                    head: "Daily Reading",
                    html: "A short reflection unlocks each day (<mark class='biku-hl'>Day 1 to 62</mark>) under Inspiring Articles."
                }
            ]
        },
        {
            id: "analytics",
            num: "05",
            tab: "Analytics",
            title: "Analytics &amp; Calendar",
            speech: "Review your study history, daily averages, subject distribution, and streak records.",
            points: [
                {
                    head: "Key Metrics",
                    html: "Track your <mark class='biku-hl'>Current Streak</mark>, Total Focus Time, Completed Sessions, and daily averages at the top of the page."
                },
                {
                    head: "Study Activity Heatmap",
                    html: "Each calendar tile is shaded by total study hours. Select any date to view its individual session logs."
                },
                {
                    head: "Day Off Protection",
                    html: "Mark planned rest days as <mark class='biku-hl'>Day Off</mark> so your study streak remains intact."
                },
                {
                    head: "Subject Breakdown &amp; Yearly View",
                    html: "Inspect your <mark class='biku-hl'>Subject Mix</mark> bar or select any month in the Yearly Overview to view that month's calendar."
                }
            ]
        },
        {
            id: "report",
            num: "06",
            tab: "Reports",
            title: "Study Reports",
            speech: "Review weekly, monthly, and yearly summaries as animated recaps that you can replay or export.",
            points: [
                {
                    head: "Weekly, Monthly &amp; Yearly Views",
                    html: "Switch report ranges and use the navigation arrows to review earlier periods."
                },
                {
                    head: "Visual Themes &amp; Audio",
                    html: "Choose a background scene and soundtrack to accompany your report playback."
                },
                {
                    head: "Sample Preview",
                    html: "Select <mark class='biku-hl'>Preview Sample</mark> at any time to see how a completed report looks."
                },
                {
                    head: "Video Export",
                    html: "Use <mark class='biku-hl'>Download Video</mark> to save a copy of your study summary to your device."
                }
            ]
        },
        {
            id: "settings",
            num: "07",
            tab: "Settings",
            title: "Settings &amp; Sync",
            speech: "Configure timer durations, audio preferences, color themes, and cloud backup.",
            points: [
                {
                    head: "Timer &amp; Sound Preferences",
                    html: "Set custom <mark class='biku-hl'>Focus</mark>, <mark class='biku-hl'>Short Break</mark>, and <mark class='biku-hl'>Long Break</mark> intervals, daily goals, and notification chimes."
                },
                {
                    head: "Color Themes",
                    html: "Use the <mark class='biku-hl'>palette icon</mark> in the top bar to switch themes. Your selection is saved across reloads."
                },
                {
                    head: "Cloud Sync",
                    html: "Sign in through Settings to keep your <mark class='biku-hl'>sessions, tasks, habits, Day Off dates, and Zen Garden</mark> synced across devices."
                },
                {
                    head: "Install as App",
                    html: "Use <mark class='biku-hl'>Install App</mark> to add FocusFlow to your home screen for quick offline access."
                }
            ]
        }
    ];

    // ==========================================
    // LIVE DATA HELPERS
    // ==========================================
    function readJSON(key, fb) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fb;
        } catch (e) { return fb; }
    }

    function writeJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function esc(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function getLocalDateStr(dObj) {
        if (typeof getLocalDateKey === "function") return getLocalDateKey(dObj);
        const d = dObj ? new Date(dObj) : new Date();
        const p = (n) => String(n).padStart(2, "0");
        return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    }

    function fmtMins(m) {
        const mins = Math.max(0, Math.floor(m));
        const h = Math.floor(mins / 60);
        const r = mins % 60;
        if (h === 0) return `${r}m`;
        return r === 0 ? `${h}h` : `${h}h ${r}m`;
    }

    function detectPageId() {
        const file = (window.location.pathname || "").toLowerCase().split("/").pop() || "index.html";
        if (file === "welcome.html") return "welcome";
        if (file === "todo.html") return "todo";
        if (file === "zen.html") return "zen";
        if (file === "analytics.html") return "analytics";
        if (file === "report.html") return "report";
        if (file === "achievements.html") return "achievements";
        if (file === "settings.html") return "settings";
        return "timer";
    }

    function isTimerActivelyRunning() {
        if (document.body.classList.contains("timer-running")) return true;
        if (window.FocusFlowEngine && typeof window.FocusFlowEngine.isRunning === "function") {
            return Boolean(window.FocusFlowEngine.isRunning());
        }
        const eng = readJSON("ff_unified_engine", {});
        return Boolean(eng && eng.flowRunning);
    }

    function getDailySummary() {
        const today = getLocalDateStr();
        const logs = readJSON("ff_history", []);
        const dateMinsMap = {};
        let totalStudyMinsAll = 0;

        for (let i = 0; i < logs.length; i++) {
            const item = logs[i];
            if (!item || !item.date) continue;
            const m = Math.max(0, Number(item.minutes) || 0);
            dateMinsMap[item.date] = (dateMinsMap[item.date] || 0) + m;
            totalStudyMinsAll += m;
        }

        const eng = readJSON("ff_unified_engine", {});
        let liveExtraSec = Math.max(0, Number(eng.flowAccumSec) || 0);
        if (eng.flowRunning && eng.flowStartedAt) {
            liveExtraSec += Math.max(0, Math.floor((Date.now() - eng.flowStartedAt) / 1000));
        }

        const todayStudyMins = (dateMinsMap[today] || 0) + Math.floor(liveExtraSec / 60);
        const dailyGoalMins = Math.min(960, Math.max(10, parseInt(localStorage.getItem("ff_daily_goal") || "360", 10) || 360));

        // Matches script.js exact key: ff_day_off_v1
        const rawOff = readJSON("ff_day_off_v1", null) || {};
        const offSet = new Set(
            Array.isArray(rawOff)
                ? rawOff
                : Object.keys(rawOff).filter((k) => Boolean(rawOff[k]))
        );
        const monthPrefix = today.slice(0, 7);
        let monthDayOffs = 0;
        offSet.forEach((k) => { if (String(k).startsWith(monthPrefix)) monthDayOffs++; });

        // Compute study streak (Day Off preserves streak without adding an extra studied day)
        let streak = 0;
        const dCursor = new Date();
        if (!(todayStudyMins > 0 || offSet.has(today))) {
            dCursor.setDate(dCursor.getDate() - 1);
        }
        for (let i = 0; i < 400; i++) {
            const k = getLocalDateStr(dCursor);
            const hasStudy = k === today ? todayStudyMins > 0 : (dateMinsMap[k] || 0) > 0;
            if (hasStudy) {
                streak++;
                dCursor.setDate(dCursor.getDate() - 1);
            } else if (offSet.has(k)) {
                dCursor.setDate(dCursor.getDate() - 1);
            } else {
                break;
            }
        }

        const tasks = readJSON("ff_todo_tasks_v1", []);
        const activeTasks = Array.isArray(tasks) ? tasks.filter((t) => t && !t.done) : [];
        const doneTasksCount = Array.isArray(tasks) ? tasks.filter((t) => t && t.done).length : 0;
        const topTask = activeTasks.slice().sort((a, b) => (a.priority || 9999) - (b.priority || 9999))[0] || null;

        const hbStore = readJSON("ff_habits_v1", {});
        const hbList = (hbStore && Array.isArray(hbStore.habits)) ? hbStore.habits : [];
        const habitsDoneToday = hbList.filter((h) => h && h.history && h.history[today]).length;
        const habitsLeft = Math.max(0, hbList.length - habitsDoneToday);
        let totalHabitCheckins = 0;
        hbList.forEach((h) => {
            if (h && h.history) Object.values(h.history).forEach((v) => { if (v) totalHabitCheckins++; });
        });

        const zenState = readJSON("ff_zen_v1", {});
        const savedMixes = (zenState && Array.isArray(zenState.savedMixes)) ? zenState.savedMixes : [];
        let zenTrees = 0;
        if (zenState && zenState.counts) {
            zenTrees = Object.values(zenState.counts).reduce((s, n) => s + (Number(n) || 0), 0);
        }

        let nextBadge = null;
        if (window.FocusFlowBadges && typeof window.FocusFlowBadges.evaluate === "function") {
            const ev = window.FocusFlowBadges.evaluate();
            const locked = (ev.items || []).filter((x) => !x.unlocked);
            locked.sort((a, b) => b.pct - a.pct);
            if (locked[0]) {
                nextBadge = {
                    name: locked[0].name,
                    pct: locked[0].pct,
                    cur: locked[0].unit === "h" ? `${locked[0].cur.toFixed(1)}h` : `${Math.floor(locked[0].cur)}`,
                    target: locked[0].unit === "h" ? `${locked[0].target}h` : `${locked[0].target} ${locked[0].unit}`
                };
            }
        } else {
            const studyHrs = (totalStudyMinsAll + Math.floor(liveExtraSec / 60)) / 60;
            const candidates = [
                { name: "Hawkeye", cur: studyHrs, target: 1, unit: "h" },
                { name: "Black Widow", cur: studyHrs, target: 5, unit: "h" },
                { name: "Falcon", cur: studyHrs, target: 15, unit: "h" },
                { name: "Ant-Man", cur: studyHrs, target: 30, unit: "h" },
                { name: "Winter Soldier", cur: studyHrs, target: 60, unit: "h" },
                { name: "Spider-Man", cur: studyHrs, target: 100, unit: "h" },
                { name: "Black Panther", cur: studyHrs, target: 200, unit: "h" },
                { name: "Kate Bishop", cur: doneTasksCount, target: 5, unit: "tasks" },
                { name: "Ms. Marvel", cur: doneTasksCount, target: 25, unit: "tasks" },
                { name: "Okoye", cur: totalHabitCheckins, target: 7, unit: "check-ins" },
                { name: "Nebula", cur: totalHabitCheckins, target: 30, unit: "check-ins" },
                { name: "Baby Groot", cur: zenTrees, target: 1, unit: "trees" },
                { name: "Mantis", cur: zenTrees, target: 10, unit: "trees" }
            ].filter((c) => c.cur < c.target).map((c) => ({
                name: c.name,
                pct: Math.min(99, Math.round((c.cur / c.target) * 100)),
                cur: c.unit === "h" ? `${c.cur.toFixed(1)}h` : `${Math.floor(c.cur)}`,
                target: c.unit === "h" ? `${c.target}h` : `${c.target} ${c.unit}`
            }));
            candidates.sort((a, b) => b.pct - a.pct);
            nextBadge = candidates[0] || null;
        }

        const stageStep = Math.floor(todayStudyMins / 120);
        const nextStageMins = stageStep >= 5 ? 0 : (stageStep + 1) * 120 - todayStudyMins;
        const stageNames = ["0–2h Stage", "2–4h Stage", "4–6h Stage", "6–8h Stage", "8–10h Stage", "10–12h+ Stage"];
        const nextStageLabel = stageNames[Math.min(5, stageStep + 1)];

        return {
            todayStudyMins,
            dailyGoalMins,
            goalReached: todayStudyMins >= dailyGoalMins,
            streak,
            activeTasksCount: activeTasks.length,
            doneTasksCount,
            topTask,
            habitsTotal: hbList.length,
            habitsDoneToday,
            habitsLeft,
            allHabitsDone: hbList.length > 0 && habitsLeft === 0,
            monthDayOffs,
            savedMixes,
            nextBadge,
            nextStageMins,
            nextStageLabel
        };
    }

    function buildPageStatus(pageId, summary) {
        if (pageId === "timer") {
            if (summary.todayStudyMins === 0) {
                return {
                    tag: "STUDY STATUS",
                    msg: summary.topTask
                        ? `Next up: ${summary.topTask.priority ? `#${summary.topTask.priority} ` : ""}"${esc(summary.topTask.title.slice(0, 36))}".`
                        : "No study time logged yet today. Start a Pomodoro or Focus Flow session when ready."
                };
            }
            if (summary.goalReached) {
                return {
                    tag: "DAILY GOAL MET",
                    msg: `You have reached your ${fmtMins(summary.dailyGoalMins)} daily target (${fmtMins(summary.todayStudyMins)} logged). Take a short break before your next session.`
                };
            }
            if (summary.nextStageMins > 0) {
                return {
                    tag: "NEXT STAGE",
                    msg: `${fmtMins(summary.nextStageMins)} remaining to reach the ${summary.nextStageLabel} (${fmtMins(summary.todayStudyMins)} / ${fmtMins(summary.dailyGoalMins)} daily goal).`
                };
            }
            return {
                tag: "MILESTONE REACHED",
                msg: `${fmtMins(summary.todayStudyMins)} logged today (10–12h+ stage). Remember to rest your eyes between sessions.`
            };
        }

        if (pageId === "todo") {
            if (summary.allHabitsDone && summary.activeTasksCount === 0 && summary.doneTasksCount > 0) {
                return { tag: "ALL COMPLETE", msg: "All scheduled tasks and daily habits for today are finished." };
            }
            if (summary.habitsLeft > 0) {
                return {
                    tag: "HABITS",
                    msg: `${summary.habitsLeft} habit${summary.habitsLeft === 1 ? "" : "s"} remaining today.${summary.topTask ? ` Top task: "${esc(summary.topTask.title.slice(0, 28))}".` : ""}`
                };
            }
            if (summary.topTask) {
                return {
                    tag: "TOP PRIORITY",
                    msg: `${summary.topTask.priority ? `#${summary.topTask.priority} ` : ""}"${esc(summary.topTask.title.slice(0, 38))}" — tap Focus ▶ on the task to launch the timer.`
                };
            }
            return { tag: "TO-DO LIST", msg: "Add your tasks and assign #1, #2, #3 priority numbers to keep key work at the top." };
        }

        if (pageId === "zen") {
            if (summary.savedMixes.length > 0) {
                return {
                    tag: "AUDIO READY",
                    msg: `Resume your saved "${esc(summary.savedMixes[0].name)}" mix or start a 2-minute Box Breathing break.`
                };
            }
            return {
                tag: "BREAK SUGGESTION",
                msg: "A 2-minute Box Breathing session is a quick way to reset between study blocks."
            };
        }

        if (pageId === "analytics") {
            return {
                tag: "STREAK STATUS",
                msg: summary.streak > 0
                    ? `Current study streak: ${summary.streak} day${summary.streak === 1 ? "" : "s"} (${summary.monthDayOffs} Day Off${summary.monthDayOffs === 1 ? "" : "s"} marked this month).`
                    : "Complete a study session today to start a new streak."
            };
        }

        if (pageId === "achievements") {
            if (summary.nextBadge) {
                return {
                    tag: "NEXT BADGE",
                    msg: `Closest unlock: ${esc(summary.nextBadge.name)} (${summary.nextBadge.cur} / ${summary.nextBadge.target} • ${summary.nextBadge.pct}%).`
                };
            }
            return { tag: "ACHIEVEMENTS", msg: "Select any unlocked badge to replay its animation." };
        }

        return {
            tag: "TODAY'S SUMMARY",
            msg: `${fmtMins(summary.todayStudyMins)} studied today • ${summary.streak}d streak • ${summary.activeTasksCount} pending task${summary.activeTasksCount === 1 ? "" : "s"}.`
        };
    }

    // ==========================================
    // SELF-CONTAINED STYLES (INCLUDES GLOBAL SIDEBAR BLUR FIX FOR ALL PAGES)
    // ==========================================
    function injectBikuStyles() {
        if (document.getElementById("biku-self-styles")) return;
        const css = `
            /* GLOBAL MOBILE SIDEBAR STACKING FIX (Applies on EVERY page) */
            .app-frame {
                z-index: auto !important;
                isolation: auto !important;
                transform: none !important;
            }
            .sidebar-backdrop {
                z-index: 850 !important;
            }
            .app-sidebar {
                z-index: 950 !important;
            }
            .modal-backdrop {
                z-index: 1500 !important;
            }

            /* Hide floating Biku whenever mobile sidebar or study stage is open */
            body.stage-open .biku-float-wrap,
            body.sidebar-open .biku-float-wrap,
            body.ff-drawer-open .biku-float-wrap {
                opacity: 0 !important;
                pointer-events: none !important;
                transform: scale(0.84) !important;
            }

            /* Floating Biku stays BELOW sidebars (850/950) and modals (1500) */
            .biku-float-wrap {
                position: fixed;
                z-index: 780;
                display: flex;
                align-items: center;
                gap: 8px;
                touch-action: none;
                user-select: none;
                -webkit-user-select: none;
                transition: opacity 0.2s ease, transform 0.2s ease;
            }
            .biku-float-wrap.is-side-left { flex-direction: row; }
            .biku-float-wrap.is-side-right { flex-direction: row-reverse; }

            .biku-float-wrap.is-quiet-mode {
                opacity: 0.42;
                filter: saturate(0.65);
            }
            .biku-float-wrap.is-quiet-mode:hover {
                opacity: 0.85;
            }
            .biku-float-wrap.is-quiet-mode .biku-float-btn {
                animation: none !important;
            }

            .biku-edge-tab {
                display: none;
                align-items: center;
                justify-content: center;
                padding: 8px 6px;
                border-radius: 10px;
                background: var(--surface);
                color: var(--accent);
                border: 2px solid var(--accent);
                box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
                font-family: "Silkscreen", monospace;
                font-size: 0.52rem;
                writing-mode: vertical-rl;
                letter-spacing: 1px;
                cursor: pointer;
            }
            .biku-float-wrap.is-minimized .biku-float-btn { display: none !important; }
            .biku-float-wrap.is-minimized .biku-edge-tab { display: inline-flex; }

            .biku-float-btn {
                position: relative;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 3px;
                background: transparent;
                border: none;
                padding: 0;
                cursor: grab;
                touch-action: none;
                animation: bikuGentleBob 3.4s ease-in-out infinite;
                transition: transform 0.16s ease;
            }
            .biku-float-wrap.is-dragging .biku-float-btn {
                cursor: grabbing;
                animation: none;
                transform: scale(1.06);
            }
            @keyframes bikuGentleBob {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-4px); }
            }

            .biku-face-ring {
                width: 52px;
                height: 52px;
                border-radius: 50%;
                background: #ffffff;
                border: 3px solid var(--biku-ring-col, var(--accent));
                outline: 2px solid var(--biku-outer, var(--ink, var(--border)));
                box-shadow: 0 0 0 3px var(--biku-ring-glow, var(--accent-soft)), 0 6px 16px rgba(0, 0, 0, 0.24);
                overflow: hidden;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                transition: border-color 0.3s ease, box-shadow 0.3s ease;
            }
            .biku-float-wrap.state-streak .biku-face-ring {
                --biku-ring-col: #2fbf8f;
                --biku-ring-glow: rgba(47, 191, 143, 0.28);
            }
            .biku-float-wrap.state-goal .biku-face-ring {
                --biku-ring-col: #f5b041;
                --biku-ring-glow: rgba(245, 176, 65, 0.34);
            }
            .biku-float-wrap.state-focusing .biku-face-ring {
                --biku-ring-col: #64748b;
                --biku-ring-glow: rgba(100, 116, 139, 0.18);
            }

            .biku-face-ring.is-sm {
                width: 42px;
                height: 42px;
                border-width: 2.5px;
            }
            .biku-face-img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center 20%;
                display: block;
                pointer-events: none;
            }
            .biku-face-img.is-fallback-full {
                object-position: 48% 10%;
                transform-origin: 48% 12%;
                transform: scale(2.45);
            }

            .biku-float-badge {
                font-family: "Silkscreen", monospace;
                font-size: 0.45rem;
                letter-spacing: 0.5px;
                padding: 2px 7px;
                border-radius: 5px;
                background: var(--biku-ring-col, var(--accent));
                color: var(--accent-text, #fff);
                border: 1.5px solid var(--biku-outer, var(--ink, var(--border)));
                line-height: 1.1;
            }

            /* Modal Overlay — Strictly Constrained for Mobile (Zero Horizontal Clipping) */
            .biku-frosted-backdrop {
                position: fixed;
                inset: 0;
                z-index: 1600;
                background: rgba(12, 16, 22, 0.60);
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 12px;
                box-sizing: border-box;
                overflow: hidden;
                animation: bikuFadeIn 0.2s ease-out both;
            }
            .biku-frosted-backdrop *,
            .biku-frosted-backdrop *::before,
            .biku-frosted-backdrop *::after {
                box-sizing: border-box;
            }
            @keyframes bikuFadeIn {
                from { opacity: 0; }
                to   { opacity: 1; }
            }

            .biku-modal-shell {
                width: min(560px, 100%);
                max-width: 100%;
                max-height: 88vh;
                overflow-y: auto;
                overflow-x: hidden;
                border-radius: 14px;
                animation: bikuSheetUp 0.24s ease-out both;
            }
            @keyframes bikuSheetUp {
                0%   { opacity: 0; transform: translateY(14px) scale(0.97); }
                100% { opacity: 1; transform: translateY(0) scale(1); }
            }

            .biku-stage-frame {
                position: relative;
                width: 100%;
                max-width: 100%;
                overflow-x: hidden;
                background: var(--surface);
                border: 2.5px solid var(--accent);
                border-radius: 14px;
                padding: 14px;
                box-shadow: 0 14px 36px rgba(0, 0, 0, 0.36);
                display: flex;
                flex-direction: column;
                gap: 11px;
            }
            .biku-stage-frame.is-embedded {
                box-shadow: var(--shadow-card);
            }

            .biku-hub-tabs {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 6px;
                width: 100%;
                padding-bottom: 8px;
                border-bottom: 1.5px dashed var(--border);
            }
            .biku-hub-tab {
                width: 100%;
                padding: 8px 8px;
                border-radius: 8px;
                border: 1.5px solid var(--border);
                background: var(--surface-2);
                color: var(--text);
                font-family: "Silkscreen", monospace;
                font-size: 0.56rem;
                cursor: pointer;
                text-align: center;
                transition: background 0.14s ease, border-color 0.14s ease;
            }
            .biku-hub-tab.active {
                background: var(--accent);
                color: var(--accent-text, #fff);
                border-color: var(--ink, var(--border));
            }

            .biku-summary-grid {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 7px;
                width: 100%;
            }
            .biku-summary-stat {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 3px;
                padding: 8px 4px;
                border-radius: 9px;
                border: 1.5px solid var(--border);
                background: var(--surface-2);
                text-align: center;
                min-width: 0;
            }
            .biku-summary-val {
                font-family: "Silkscreen", monospace;
                font-size: 0.72rem;
                color: var(--text);
            }
            .biku-summary-lbl {
                font-family: "Silkscreen", monospace;
                font-size: 0.43rem;
                color: var(--muted);
                letter-spacing: 0.3px;
            }

            .biku-status-box {
                display: flex;
                flex-direction: column;
                gap: 4px;
                padding: 10px 12px;
                border-radius: 10px;
                border: 1.5px solid var(--accent);
                background: var(--accent-soft);
                width: 100%;
            }
            .biku-status-tag {
                font-family: "Silkscreen", monospace;
                font-size: 0.48rem;
                color: var(--accent);
                letter-spacing: 0.5px;
            }
            .biku-status-msg {
                font-size: 0.78rem;
                color: var(--text);
                line-height: 1.45;
                overflow-wrap: break-word;
            }

            .biku-quick-box {
                display: flex;
                flex-direction: column;
                gap: 8px;
                padding: 10px 12px;
                border-radius: 10px;
                border: 1.5px solid var(--border);
                background: var(--surface-2);
                width: 100%;
            }
            .biku-sec-kicker {
                font-family: "Silkscreen", monospace;
                font-size: 0.5rem;
                color: var(--muted);
                letter-spacing: 0.5px;
            }
            .biku-qadd-form {
                display: grid;
                grid-template-columns: minmax(0, 1fr) 62px auto;
                gap: 6px;
                align-items: stretch;
                width: 100%;
            }
            .biku-qadd-input {
                width: 100% !important;
                min-width: 0 !important;
                padding: 7px 9px;
                border-radius: 7px;
                border: 1.5px solid var(--border);
                background: var(--surface);
                color: var(--text);
                font-size: 0.76rem;
            }
            .biku-qadd-prio {
                width: 62px !important;
                min-width: 62px !important;
                max-width: 62px !important;
                padding: 0 4px;
                border-radius: 7px;
                border: 1.5px solid var(--border);
                background: var(--surface);
                color: var(--text);
                font-family: "Silkscreen", monospace;
                font-size: 0.54rem;
                text-align: center;
            }
            .biku-qadd-feedback {
                font-size: 0.7rem;
                color: #2fbf8f;
                min-height: 14px;
            }

            .biku-actions-row {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
                gap: 7px;
                width: 100%;
            }
            .biku-action-btn {
                padding: 9px 10px;
                border-radius: 9px;
                border: 1.5px solid var(--border);
                background: var(--surface-2);
                color: var(--text);
                font-size: 0.74rem;
                font-weight: 700;
                cursor: pointer;
                text-align: left;
                display: flex;
                align-items: center;
                gap: 7px;
                min-width: 0;
                transition: border-color 0.14s ease, background 0.14s ease;
            }
            .biku-action-btn:hover {
                border-color: var(--accent);
                background: var(--accent-soft);
            }

            .biku-unlock-card {
                display: flex;
                flex-direction: column;
                gap: 6px;
                padding: 10px 12px;
                border-radius: 10px;
                border: 1.5px solid var(--border);
                background: var(--surface-2);
                width: 100%;
            }
            .biku-unlock-head {
                display: flex;
                flex-wrap: wrap;
                justify-content: space-between;
                align-items: center;
                gap: 6px;
                font-size: 0.75rem;
                color: var(--text);
            }
            .biku-unlock-track {
                width: 100%;
                height: 7px;
                border-radius: 4px;
                background: var(--surface);
                border: 1px solid var(--border);
                overflow: hidden;
            }
            .biku-unlock-fill {
                height: 100%;
                background: var(--accent);
                transition: width 0.35s ease;
            }

            .biku-hub-foot {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 8px;
                flex-wrap: wrap;
                padding-top: 6px;
                border-top: 1.5px dashed var(--border);
            }

            /* User Guide View — Clean Wrapping, Zero Horizontal Overflow */
            .biku-stage-top {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 8px;
                width: 100%;
                min-width: 0;
            }
            .biku-head-id {
                display: flex;
                align-items: center;
                gap: 9px;
                min-width: 0;
                flex: 1 1 auto;
            }
            .biku-head-titles {
                display: flex;
                flex-direction: column;
                gap: 2px;
                min-width: 0;
            }
            .biku-chap-pill {
                font-family: "Silkscreen", monospace;
                font-size: 0.5rem;
                padding: 2px 7px;
                border-radius: 5px;
                background: var(--accent);
                color: var(--accent-text, #fff);
                width: fit-content;
            }
            .biku-chapter-title {
                font-family: "Silkscreen", monospace;
                font-size: clamp(0.8rem, 3.2vw, 1.02rem);
                color: var(--text);
                line-height: 1.25;
                overflow-wrap: break-word;
            }
            .biku-top-controls {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                flex-shrink: 0;
            }
            .biku-showall-btn.is-on,
            .biku-sfx-btn.is-muted {
                background: var(--accent);
                color: var(--accent-text, #fff);
                border-color: var(--accent);
            }

            .biku-chap-tabs {
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
                width: 100%;
                padding-bottom: 8px;
                border-bottom: 1.5px dashed var(--border);
            }
            .biku-chap-tab-btn {
                padding: 5px 8px;
                border-radius: 6px;
                border: 1.5px solid var(--border);
                background: var(--surface-2);
                color: var(--text);
                font-family: "Silkscreen", monospace;
                font-size: 0.5rem;
                line-height: 1.2;
                cursor: pointer;
                max-width: 100%;
            }
            .biku-chap-tab-btn.active {
                background: var(--accent);
                color: var(--accent-text, #fff);
                border-color: var(--ink, var(--border));
            }

            .biku-speech-line {
                width: 100%;
                background: var(--surface-2);
                border: 1.5px solid var(--accent);
                border-radius: 10px;
                padding: 9px 11px;
                font-size: 0.76rem;
                color: var(--text);
                line-height: 1.5;
                overflow-wrap: break-word;
            }

            .biku-welcome-grid {
                display: grid;
                grid-template-columns: 1fr;
                gap: 14px;
                align-items: start;
                width: 100%;
            }
            @media (min-width: 680px) {
                .biku-welcome-grid {
                    grid-template-columns: 1.55fr 0.72fr;
                    align-items: end;
                }
            }
            .biku-portrait-col {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 6px;
            }
            .biku-portrait-frame {
                width: 100%;
                max-width: 190px;
                background: #ffffff;
                border: 3px solid var(--accent);
                border-radius: 12px;
                padding: 8px 8px 4px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .biku-full-img {
                width: 100%;
                max-height: 225px;
                object-fit: contain;
                display: block;
            }
            .biku-name-tag {
                font-family: "Silkscreen", monospace;
                font-size: 0.52rem;
                padding: 2px 9px;
                border-radius: 6px;
                background: var(--surface-2);
                color: var(--accent);
                border: 1.5px solid var(--accent);
            }

            .biku-points-list {
                display: flex;
                flex-direction: column;
                gap: 8px;
                width: 100%;
            }
            .biku-point-card {
                display: grid;
                grid-template-columns: 24px minmax(0, 1fr);
                align-items: start;
                gap: 9px;
                width: 100%;
                background: var(--surface-2);
                border: 1.5px solid var(--border);
                border-left: 4px solid var(--accent);
                border-radius: 9px;
                padding: 9px 10px;
            }
            .biku-point-num {
                font-family: "Silkscreen", monospace;
                width: 22px;
                height: 22px;
                border-radius: 6px;
                background: var(--accent);
                color: var(--accent-text, #fff);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.6rem;
                flex-shrink: 0;
            }
            .biku-point-copy {
                min-width: 0;
                overflow-wrap: break-word;
            }
            .biku-point-copy strong {
                font-size: 0.78rem;
                color: var(--text);
                display: block;
            }
            .biku-point-copy p {
                font-size: 0.74rem;
                color: var(--muted);
                line-height: 1.5;
                margin-top: 2px;
                overflow-wrap: break-word;
            }
            .biku-hl {
                background: var(--accent-soft);
                color: var(--accent);
                border-bottom: 1.5px solid var(--accent);
                padding: 0 3px;
                border-radius: 3px;
                font-weight: 700;
            }

            .biku-step-dots { display: inline-flex; align-items: center; gap: 5px; }
            .biku-sdot { width: 8px; height: 8px; border-radius: 3px; background: var(--surface-2); border: 1.5px solid var(--border); }
            .biku-sdot.is-filled { background: var(--accent); border-color: var(--accent); }
            .biku-stage-footer { display: flex; flex-direction: column; gap: 8px; padding-top: 8px; border-top: 1.5px dashed var(--border); width: 100%; }
            .biku-progress-meta { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
            .biku-progress-pct { font-family: "Silkscreen", monospace; font-size: 0.58rem; color: var(--accent); }
            .biku-progress-track { width: 100%; height: 7px; border-radius: 4px; background: var(--surface-2); border: 1.5px solid var(--border); overflow: hidden; }
            .biku-progress-fill { height: 100%; background: var(--accent); transition: width 0.3s ease; }
            .biku-nav-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; width: 100%; }
            .biku-nav-left { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; }
            .biku-next-btn { height: 36px !important; padding: 0 14px !important; font-size: 0.74rem !important; }

            @media (max-width: 480px) {
                .biku-summary-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                .biku-stage-frame { padding: 12px; }
            }
        `;
        const styleEl = document.createElement("style");
        styleEl.id = "biku-self-styles";
        styleEl.textContent = css;
        document.head.appendChild(styleEl);
    }

    // ==========================================
    // SOFT TACTILE UI SOUNDS
    // ==========================================
    let sfxCtx = null;
    let bikuMuted = localStorage.getItem("ff_biku_muted") === "1";

    function isSfxAllowed() {
        if (bikuMuted) return false;
        const s = readJSON("ff_settings", { sound: true });
        return s.sound !== false;
    }

    function playBikuSfx(kind, stepNum) {
        if (!isSfxAllowed()) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!sfxCtx) {
            try { sfxCtx = new AC({ latencyHint: "interactive" }); } catch (e) { sfxCtx = new AC(); }
        }
        if (sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
        const now = sfxCtx.currentTime;

        function tone(f1, f2, off, dur, peak) {
            const osc = sfxCtx.createOscillator();
            const g = sfxCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(f1, now + off);
            if (f2 && f2 !== f1) osc.frequency.exponentialRampToValueAtTime(f2, now + off + dur);
            g.gain.setValueAtTime(0.0001, now + off);
            g.gain.exponentialRampToValueAtTime(peak || 0.055, now + off + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
            osc.connect(g);
            g.connect(sfxCtx.destination);
            osc.start(now + off);
            osc.stop(now + off + dur + 0.03);
        }

        if (kind === "open") {
            tone(392, 392, 0, 0.13, 0.055);
            tone(523.25, 523.25, 0.05, 0.16, 0.06);
        } else if (kind === "add") {
            tone(440, 587.33, 0, 0.09, 0.055);
            tone(659.25, 659.25, 0.055, 0.13, 0.055);
        } else if (kind === "next") {
            const pitches = [440, 493.88, 554.37, 659.25];
            const f = pitches[Math.min(3, Math.max(0, (stepNum || 1) - 1))];
            tone(f, f * 1.05, 0, 0.07, 0.06);
        } else if (kind === "close" || kind === "back") {
            tone(420, 290, 0, 0.075, 0.045);
        } else if (kind === "toggle") {
            tone(520, 580, 0, 0.045, 0.045);
        } else if (kind === "done") {
            tone(523.25, 523.25, 0, 0.16, 0.06);
            tone(659.25, 659.25, 0.07, 0.20, 0.06);
            tone(783.99, 783.99, 0.14, 0.26, 0.065);
        }
    }

    function bindFaceFallback(imgEl) {
        if (!imgEl) return;
        imgEl.addEventListener("error", function onErr() {
            imgEl.removeEventListener("error", onErr);
            imgEl.src = "guide-boy.png";
            imgEl.classList.add("is-fallback-full");
        });
    }

    // ==========================================
    // QUICK ACTIONS
    // ==========================================
    function quickAddTask(title, prioVal) {
        const cleanTitle = String(title || "").trim().slice(0, 72);
        if (!cleanTitle) return false;
        const prio = parseInt(prioVal, 10);
        const cleanPrio = (!isNaN(prio) && prio >= 1 && prio <= 99) ? prio : null;

        const liveTitle = document.getElementById("td-input-title");
        const livePrio = document.getElementById("td-input-priority");
        const liveForm = document.getElementById("td-add-form");
        if (liveTitle && liveForm) {
            liveTitle.value = cleanTitle;
            if (livePrio) livePrio.value = cleanPrio != null ? String(cleanPrio) : "";
            liveForm.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
            return true;
        }

        const tasks = readJSON("ff_todo_tasks_v1", []);
        const list = Array.isArray(tasks) ? tasks : [];
        list.unshift({
            id: Date.now(),
            title: cleanTitle,
            priority: cleanPrio,
            label: "",
            note: "",
            done: false
        });
        writeJSON("ff_todo_tasks_v1", list);
        return true;
    }

    function launchQuickBreathing() {
        const zenTimer = readJSON("ff_zen_timer_v1", {});
        zenTimer.practice = "breathing";
        zenTimer.cycles = 8; // 2m 08s
        zenTimer.running = false;
        zenTimer.started = false;
        zenTimer.endTime = null;
        zenTimer.remainingSec = 8 * 16;
        writeJSON("ff_zen_timer_v1", zenTimer);
        window.location.href = "zen.html";
    }

    // ==========================================
    // REUSABLE 7-CHAPTER USER GUIDE STAGE
    // ==========================================
    function createRetroStage(container, options) {
        const isEmbedded = Boolean(options && options.embedded);
        const onClose = (options && options.onClose) || null;
        const onSwitchToSummary = (options && options.onSwitchToSummary) || null;

        let chapterIdx = 0;
        let revealedCount = 1;
        let showAllMode = false;

        function setChapter(idx) {
            chapterIdx = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
            revealedCount = showAllMode ? CHAPTERS[chapterIdx].points.length : 1;
            render();
        }

        function computeProgressPct() {
            const totalSteps = CHAPTERS.reduce((s, c) => s + c.points.length, 0);
            let done = 0;
            for (let i = 0; i < chapterIdx; i++) done += CHAPTERS[i].points.length;
            done += Math.min(revealedCount, CHAPTERS[chapterIdx].points.length);
            return Math.min(100, Math.round((done / totalSteps) * 100));
        }

        function handleNext() {
            const ch = CHAPTERS[chapterIdx];
            if (revealedCount < ch.points.length) {
                revealedCount++;
                playBikuSfx("next", revealedCount);
                render();
            } else if (chapterIdx < CHAPTERS.length - 1) {
                playBikuSfx("toggle");
                setChapter(chapterIdx + 1);
            } else {
                playBikuSfx("done");
                if (onClose) setTimeout(onClose, 160);
                else {
                    try { localStorage.setItem("ff_welcome_seen", "1"); } catch (e) {}
                    setTimeout(() => { window.location.href = "index.html"; }, 160);
                }
            }
        }

        function handlePrev() {
            if (revealedCount > 1 && !showAllMode) {
                revealedCount--;
                playBikuSfx("back");
                render();
            } else if (chapterIdx > 0) {
                playBikuSfx("back");
                chapterIdx--;
                revealedCount = CHAPTERS[chapterIdx].points.length;
                render();
            }
        }

        function render() {
            const ch = CHAPTERS[chapterIdx];
            const pct = computeProgressPct();
            const isLastChapter = chapterIdx === CHAPTERS.length - 1;
            const isLastPoint = revealedCount >= ch.points.length;

            let nextLabel = `Next (${revealedCount}/${ch.points.length}) →`;
            if (isLastPoint && !isLastChapter) nextLabel = `Next: ${CHAPTERS[chapterIdx + 1].tab} →`;
            else if (isLastPoint && isLastChapter) nextLabel = isEmbedded ? "Open FocusFlow →" : "Done";

            const pointsHTML = ch.points.slice(0, revealedCount).map((pt, idx) => `
                <div class="biku-point-card">
                    <span class="biku-point-num">${idx + 1}</span>
                    <div class="biku-point-copy">
                        <strong>${pt.head}</strong>
                        <p>${pt.html}</p>
                    </div>
                </div>
            `).join("");

            const stepDotsHTML = ch.points.map((_, i) =>
                `<span class="biku-sdot ${i < revealedCount ? "is-filled" : ""}"></span>`
            ).join("");

            const bodyHTML = isEmbedded
                ? `<div class="biku-welcome-grid">
                        <div class="biku-points-list">${pointsHTML}</div>
                        <div class="biku-portrait-col">
                            <div class="biku-portrait-frame"><img src="guide-boy.png" alt="Biku" class="biku-full-img"></div>
                            <span class="biku-name-tag">BIKU • GUIDE</span>
                        </div>
                   </div>`
                : `<div class="biku-points-list">${pointsHTML}</div>`;

            container.innerHTML = `
                <div class="biku-stage-frame ${isEmbedded ? "is-embedded" : ""}">
                    <div class="biku-stage-top">
                        <div class="biku-head-id">
                            <span class="biku-face-ring is-sm"><img src="guideboyface.png" alt="Biku" class="biku-face-img biku-head-face"></span>
                            <div class="biku-head-titles">
                                <span class="biku-chap-pill">CHAPTER ${ch.num} / 0${CHAPTERS.length}</span>
                                <h2 class="biku-chapter-title">${ch.title}</h2>
                            </div>
                        </div>
                        <div class="biku-top-controls">
                            <button type="button" class="icon-btn-sm biku-sfx-btn ${bikuMuted ? "is-muted" : ""}" data-no-tap-sfx="1" aria-label="Toggle sound">${bikuMuted ? "🔇" : "🔊"}</button>
                            <button type="button" class="btn-mini biku-showall-btn ${showAllMode ? "is-on" : ""}" data-no-tap-sfx="1">${showAllMode ? "1-by-1" : "Show All"}</button>
                            ${!isEmbedded ? `<button type="button" class="icon-btn-sm biku-close-btn" data-no-tap-sfx="1" aria-label="Close">✕</button>` : ""}
                        </div>
                    </div>

                    ${!isEmbedded && onSwitchToSummary ? `
                        <div class="biku-hub-tabs" role="tablist">
                            <button type="button" class="biku-hub-tab" data-hub-view="summary" data-no-tap-sfx="1">Summary</button>
                            <button type="button" class="biku-hub-tab active" data-hub-view="manual" data-no-tap-sfx="1">User Guide</button>
                        </div>
                    ` : ""}

                    <div class="biku-chap-tabs" role="tablist">
                        ${CHAPTERS.map((c, i) => `
                            <button type="button" role="tab" class="biku-chap-tab-btn ${i === chapterIdx ? "active" : ""}" data-chap-idx="${i}" data-no-tap-sfx="1">${c.num} ${c.tab}</button>
                        `).join("")}
                    </div>

                    <div class="biku-speech-line">${ch.speech}</div>
                    ${bodyHTML}

                    <div class="biku-stage-footer">
                        <div class="biku-progress-meta">
                            <div class="biku-step-dots">${stepDotsHTML}</div>
                            <span class="biku-progress-pct">${pct}%</span>
                        </div>
                        <div class="biku-progress-track"><div class="biku-progress-fill" style="width:${pct}%;"></div></div>
                        <div class="biku-nav-row">
                            <div class="biku-nav-left">
                                <button type="button" class="btn-mini biku-prev-btn" data-no-tap-sfx="1" ${(chapterIdx === 0 && revealedCount <= 1) ? "disabled" : ""}>← Back</button>
                                ${isEmbedded ? `<a href="index.html" class="btn-mini biku-skip-link">Skip to App</a>` : ""}
                            </div>
                            <button type="button" class="btn-primary biku-next-btn" data-no-tap-sfx="1">${nextLabel}</button>
                        </div>
                    </div>
                </div>
            `;

            bindFaceFallback(container.querySelector(".biku-head-face"));
            container.querySelector('[data-hub-view="summary"]')?.addEventListener("click", () => {
                playBikuSfx("toggle");
                if (onSwitchToSummary) onSwitchToSummary();
            });
            container.querySelectorAll("[data-chap-idx]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const target = parseInt(btn.getAttribute("data-chap-idx"), 10);
                    if (!isNaN(target) && target !== chapterIdx) {
                        playBikuSfx("toggle");
                        setChapter(target);
                    }
                });
            });
            container.querySelector(".biku-sfx-btn")?.addEventListener("click", () => {
                bikuMuted = !bikuMuted;
                try { localStorage.setItem("ff_biku_muted", bikuMuted ? "1" : "0"); } catch (e) {}
                if (!bikuMuted) playBikuSfx("toggle");
                render();
            });
            container.querySelector(".biku-showall-btn")?.addEventListener("click", () => {
                playBikuSfx("toggle");
                showAllMode = !showAllMode;
                revealedCount = showAllMode ? CHAPTERS[chapterIdx].points.length : 1;
                render();
            });
            container.querySelector(".biku-prev-btn")?.addEventListener("click", handlePrev);
            container.querySelector(".biku-next-btn")?.addEventListener("click", handleNext);
            container.querySelector(".biku-close-btn")?.addEventListener("click", () => {
                playBikuSfx("close");
                if (onClose) onClose();
            });
            container.querySelector(".biku-skip-link")?.addEventListener("click", () => {
                try { localStorage.setItem("ff_welcome_seen", "1"); } catch (e) {}
            });
        }

        return {
            jumpToId(id) {
                const idx = CHAPTERS.findIndex((c) => c.id === id);
                setChapter(idx >= 0 ? idx : 0);
            },
            next: handleNext,
            prev: handlePrev,
            render
        };
    }

    // ==========================================
    // ASSISTANT MODAL (DAILY SUMMARY + USER GUIDE)
    // ==========================================
    let modalBackdrop = null;
    let modalMount = null;
    let modalStage = null;
    let activeHubView = "summary";
    let setMinimizedFn = null;

    function ensureModal() {
        if (modalBackdrop) return;
        modalBackdrop = document.createElement("div");
        modalBackdrop.id = "biku-guide-modal";
        modalBackdrop.className = "biku-frosted-backdrop hidden";
        modalBackdrop.setAttribute("role", "dialog");
        modalBackdrop.setAttribute("aria-modal", "true");
        modalBackdrop.setAttribute("aria-label", "Study Assistant");

        modalMount = document.createElement("div");
        modalMount.className = "biku-modal-shell";
        modalBackdrop.appendChild(modalMount);
        document.body.appendChild(modalBackdrop);

        modalBackdrop.addEventListener("click", (e) => {
            if (e.target === modalBackdrop) {
                playBikuSfx("close");
                closeGuide();
            }
        });
    }

    function renderSummaryView() {
        if (!modalMount) return;
        activeHubView = "summary";
        const pageId = detectPageId();
        const summary = getDailySummary();
        const status = buildPageStatus(pageId, summary);
        const canResumeMix = pageId === "zen" && window.FocusFlowSleepAudio && summary.savedMixes.length > 0;

        modalMount.innerHTML = `
            <div class="biku-stage-frame">
                <div class="biku-stage-top">
                    <div class="biku-head-id">
                        <span class="biku-face-ring is-sm"><img src="guideboyface.png" alt="Biku" class="biku-face-img biku-head-face"></span>
                        <div class="biku-head-titles">
                            <span class="biku-chap-pill">STUDY ASSISTANT</span>
                            <h2 class="biku-chapter-title">Daily Summary</h2>
                        </div>
                    </div>
                    <div class="biku-top-controls">
                        <button type="button" class="icon-btn-sm biku-sfx-btn ${bikuMuted ? "is-muted" : ""}" data-no-tap-sfx="1" aria-label="Toggle sound">${bikuMuted ? "🔇" : "🔊"}</button>
                        <button type="button" class="icon-btn-sm biku-close-btn" data-no-tap-sfx="1" aria-label="Close">✕</button>
                    </div>
                </div>

                <div class="biku-hub-tabs" role="tablist">
                    <button type="button" class="biku-hub-tab active" data-hub-view="summary" data-no-tap-sfx="1">Summary</button>
                    <button type="button" class="biku-hub-tab" data-hub-view="manual" data-no-tap-sfx="1">User Guide</button>
                </div>

                <div class="biku-summary-grid">
                    <div class="biku-summary-stat">
                        <span class="biku-summary-val">${fmtMins(summary.todayStudyMins)}</span>
                        <span class="biku-summary-lbl">STUDIED</span>
                    </div>
                    <div class="biku-summary-stat">
                        <span class="biku-summary-val">${summary.streak}d</span>
                        <span class="biku-summary-lbl">STREAK</span>
                    </div>
                    <div class="biku-summary-stat">
                        <span class="biku-summary-val">${summary.activeTasksCount}</span>
                        <span class="biku-summary-lbl">PENDING</span>
                    </div>
                    <div class="biku-summary-stat">
                        <span class="biku-summary-val">${summary.habitsDoneToday}/${summary.habitsTotal}</span>
                        <span class="biku-summary-lbl">HABITS</span>
                    </div>
                </div>

                <div class="biku-status-box">
                    <span class="biku-status-tag">${status.tag}</span>
                    <p class="biku-status-msg">${status.msg}</p>
                </div>

                <div class="biku-quick-box">
                    <span class="biku-sec-kicker">QUICK ADD TASK</span>
                    <form id="biku-qadd-form" class="biku-qadd-form">
                        <input type="text" id="biku-qadd-input" class="biku-qadd-input" placeholder="Add a task to today's list..." maxlength="72" required>
                        <select id="biku-qadd-prio" class="biku-qadd-prio" aria-label="Priority" data-no-tap-sfx="1">
                            <option value="">#—</option>
                            <option value="1">#1</option>
                            <option value="2">#2</option>
                            <option value="3">#3</option>
                        </select>
                        <button type="submit" class="btn-primary" style="padding: 0 12px; font-size: 0.72rem;" data-no-tap-sfx="1">Add</button>
                    </form>
                    <div id="biku-qadd-feedback" class="biku-qadd-feedback"></div>
                </div>

                <div class="biku-actions-row">
                    <button type="button" id="biku-act-breathe" class="biku-action-btn" data-no-tap-sfx="1">
                        <span>🌬️</span><span>2-Min Box Breathing</span>
                    </button>
                    ${canResumeMix ? `
                        <button type="button" id="biku-act-mix" class="biku-action-btn" data-no-tap-sfx="1">
                            <span>🎵</span><span>Play "${esc(summary.savedMixes[0].name.slice(0, 14))}"</span>
                        </button>
                    ` : `
                        <button type="button" id="biku-act-badges" class="biku-action-btn" data-no-tap-sfx="1">
                            <span>🏆</span><span>View Achievements</span>
                        </button>
                    `}
                </div>

                ${summary.nextBadge ? `
                    <div class="biku-unlock-card">
                        <div class="biku-unlock-head">
                            <strong>Next Badge: ${esc(summary.nextBadge.name)}</strong>
                            <span style="font-family:'Silkscreen',monospace;font-size:0.54rem;color:var(--accent);">${summary.nextBadge.cur} / ${summary.nextBadge.target} (${summary.nextBadge.pct}%)</span>
                        </div>
                        <div class="biku-unlock-track">
                            <div class="biku-unlock-fill" style="width:${summary.nextBadge.pct}%;"></div>
                        </div>
                    </div>
                ` : ""}

                <div class="biku-hub-foot">
                    <button type="button" id="biku-btn-min-edge" class="btn-mini" data-no-tap-sfx="1">Dock to Edge</button>
                    <button type="button" class="btn-mini biku-close-btn" data-no-tap-sfx="1">Close</button>
                </div>
            </div>
        `;

        bindFaceFallback(modalMount.querySelector(".biku-head-face"));

        modalMount.querySelector('[data-hub-view="manual"]')?.addEventListener("click", () => {
            playBikuSfx("toggle");
            renderManualView(detectPageId());
        });

        modalMount.querySelector(".biku-sfx-btn")?.addEventListener("click", () => {
            bikuMuted = !bikuMuted;
            try { localStorage.setItem("ff_biku_muted", bikuMuted ? "1" : "0"); } catch (e) {}
            if (!bikuMuted) playBikuSfx("toggle");
            renderSummaryView();
        });

        modalMount.querySelectorAll(".biku-close-btn").forEach((b) => {
            b.addEventListener("click", () => {
                playBikuSfx("close");
                closeGuide();
            });
        });

        modalMount.querySelector("#biku-qadd-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const inp = modalMount.querySelector("#biku-qadd-input");
            const pr = modalMount.querySelector("#biku-qadd-prio");
            const fb = modalMount.querySelector("#biku-qadd-feedback");
            if (!inp || !inp.value.trim()) return;
            const addedTitle = inp.value.trim();
            if (quickAddTask(addedTitle, pr ? pr.value : "")) {
                playBikuSfx("add");
                inp.value = "";
                if (pr) pr.value = "";
                if (fb) fb.textContent = `Added "${addedTitle.slice(0, 32)}" to Today's To-Do.`;
                const updated = getDailySummary();
                const vals = modalMount.querySelectorAll(".biku-summary-val");
                if (vals[2]) vals[2].textContent = String(updated.activeTasksCount);
            }
        });

        modalMount.querySelector("#biku-act-breathe")?.addEventListener("click", () => {
            playBikuSfx("toggle");
            launchQuickBreathing();
        });

        modalMount.querySelector("#biku-act-badges")?.addEventListener("click", () => {
            playBikuSfx("toggle");
            window.location.href = "achievements.html";
        });

        modalMount.querySelector("#biku-act-mix")?.addEventListener("click", () => {
            if (window.FocusFlowSleepAudio && summary.savedMixes[0]) {
                window.FocusFlowSleepAudio.applyMix(summary.savedMixes[0].layers || {});
                playBikuSfx("add");
                closeGuide();
            }
        });

        modalMount.querySelector("#biku-btn-min-edge")?.addEventListener("click", () => {
            playBikuSfx("close");
            closeGuide();
            if (typeof setMinimizedFn === "function") setMinimizedFn(true);
        });
    }

    function renderManualView(pageId) {
        activeHubView = "manual";
        modalStage = createRetroStage(modalMount, {
            embedded: false,
            onClose: closeGuide,
            onSwitchToSummary: renderSummaryView
        });
        modalStage.jumpToId(pageId === "achievements" ? "timer" : (pageId || detectPageId()));
    }

    function openGuide(pageId) {
        ensureModal();
        playBikuSfx("open");
        if (pageId) {
            renderManualView(pageId);
        } else {
            renderSummaryView();
        }
        modalBackdrop.classList.remove("hidden");
    }

    function closeGuide() {
        if (modalBackdrop) modalBackdrop.classList.add("hidden");
    }

    // ==========================================
    // FLOATING BIKU WITH STATUS RING, QUIET MODE & EDGE DOCK
    // ==========================================
    function mountFloatingBiku() {
        if (detectPageId() === "welcome") return;
        if (document.getElementById("biku-float-wrap")) return;

        const wrap = document.createElement("div");
        wrap.id = "biku-float-wrap";
        wrap.className = "biku-float-wrap is-side-right";
        wrap.innerHTML = `
            <button type="button" id="biku-float-btn" class="biku-float-btn" title="Open Daily Summary &amp; Guide" aria-label="Open Daily Summary and Guide" data-no-tap-sfx="1">
                <span class="biku-face-ring">
                    <img src="guideboyface.png" alt="Biku" class="biku-face-img" id="biku-float-face-img">
                </span>
                <span class="biku-float-badge" id="biku-float-badge">BIKU</span>
            </button>
            <button type="button" id="biku-edge-tab" class="biku-edge-tab" title="Expand Biku" aria-label="Expand Biku" data-no-tap-sfx="1">BIKU</button>
        `;
        document.body.appendChild(wrap);

        const faceBtn = document.getElementById("biku-float-btn");
        const edgeTab = document.getElementById("biku-edge-tab");
        const badgeEl = document.getElementById("biku-float-badge");
        bindFaceFallback(document.getElementById("biku-float-face-img"));

        let isMinimized = localStorage.getItem("ff_biku_minimized") === "1";

        function setMinimized(val) {
            isMinimized = Boolean(val);
            try { localStorage.setItem("ff_biku_minimized", isMinimized ? "1" : "0"); } catch (e) {}
            wrap.classList.toggle("is-minimized", isMinimized);
            applyDockedPosition();
        }
        setMinimizedFn = setMinimized;

        edgeTab.addEventListener("click", () => {
            playBikuSfx("toggle");
            setMinimized(false);
        });

        let statePos = { side: "right", yPct: 0.74 };
        try {
            const raw = JSON.parse(localStorage.getItem("ff_biku_pos_v2") || "null");
            if (raw && (raw.side === "left" || raw.side === "right") && typeof raw.yPct === "number") {
                statePos = raw;
            }
        } catch (e) {}

        function applyDockedPosition() {
            const h = (isMinimized ? edgeTab.offsetHeight : faceBtn.offsetHeight) || 72;
            const maxY = Math.max(76, window.innerHeight - h - 18);
            const yPx = Math.max(76, Math.min(maxY, Math.round(window.innerHeight * statePos.yPct)));
            wrap.classList.toggle("is-side-left", statePos.side === "left");
            wrap.classList.toggle("is-side-right", statePos.side === "right");
            wrap.style.top = `${yPx}px`;
            wrap.style.bottom = "auto";
            const edgeOffset = isMinimized ? "2px" : "12px";
            if (statePos.side === "left") {
                wrap.style.left = edgeOffset;
                wrap.style.right = "auto";
            } else {
                wrap.style.right = edgeOffset;
                wrap.style.left = "auto";
            }
        }

        function syncBikuStatus() {
            const focusing = isTimerActivelyRunning();
            wrap.classList.toggle("is-quiet-mode", focusing);
            wrap.classList.remove("state-focusing", "state-goal", "state-streak");

            if (focusing) {
                wrap.classList.add("state-focusing");
                if (badgeEl) badgeEl.textContent = "FOCUS";
                if (modalBackdrop && !modalBackdrop.classList.contains("hidden")) closeGuide();
                return;
            }

            const s = getDailySummary();
            if (s.goalReached || s.allHabitsDone) {
                wrap.classList.add("state-goal");
            } else if (s.streak > 0) {
                wrap.classList.add("state-streak");
            }
            if (badgeEl) badgeEl.textContent = "BIKU";
        }

        wrap.classList.toggle("is-minimized", isMinimized);
        applyDockedPosition();
        syncBikuStatus();

        window.addEventListener("resize", applyDockedPosition);
        new MutationObserver(syncBikuStatus).observe(document.body, {
            attributes: true,
            attributeFilter: ["class"]
        });
        setInterval(syncBikuStatus, 10000);

        let dragging = false;
        let moved = false;
        let downTime = 0;
        let startX = 0, startY = 0, origLeft = 0, origTop = 0;

        faceBtn.addEventListener("pointerdown", (e) => {
            if (e.button && e.button !== 0) return;
            dragging = true;
            moved = false;
            downTime = Date.now();
            startX = e.clientX;
            startY = e.clientY;
            const rect = wrap.getBoundingClientRect();
            origLeft = rect.left;
            origTop = rect.top;
            try { faceBtn.setPointerCapture(e.pointerId); } catch (err) {}
        });

        faceBtn.addEventListener("pointermove", (e) => {
            if (!dragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            const threshold = window.innerWidth >= 820 ? 18 : 12;
            if (!moved && Math.hypot(dx, dy) > threshold) {
                moved = true;
                wrap.classList.add("is-dragging");
            }
            if (moved) {
                const maxX = Math.max(10, window.innerWidth - (faceBtn.offsetWidth || 56) - 10);
                const maxY = Math.max(72, window.innerHeight - (faceBtn.offsetHeight || 72) - 14);
                const nx = Math.max(10, Math.min(maxX, origLeft + dx));
                const ny = Math.max(72, Math.min(maxY, origTop + dy));
                wrap.style.left = `${nx}px`;
                wrap.style.right = "auto";
                wrap.style.top = `${ny}px`;
            }
        });

        function finishPointer(e) {
            if (!dragging) return;
            dragging = false;
            wrap.classList.remove("is-dragging");
            try { faceBtn.releasePointerCapture(e.pointerId); } catch (err) {}

            const elapsed = Date.now() - downTime;
            const totalMove = Math.hypot(e.clientX - startX, e.clientY - startY);

            if (!moved || (elapsed < 240 && totalMove < 26)) {
                applyDockedPosition();
                openGuide();
            } else {
                const rect = wrap.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                statePos.side = centerX < window.innerWidth / 2 ? "left" : "right";
                statePos.yPct = Math.max(0.10, Math.min(0.86, rect.top / Math.max(1, window.innerHeight)));
                try { localStorage.setItem("ff_biku_pos_v2", JSON.stringify(statePos)); } catch (err) {}
                applyDockedPosition();
            }
        }

        faceBtn.addEventListener("pointerup", finishPointer);
        faceBtn.addEventListener("pointercancel", finishPointer);
    }

    // ==========================================
    // KEYBOARD SHORTCUTS
    // ==========================================
    let embeddedStageRef = null;

    document.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select") return;

        const isModalOpen = modalBackdrop && !modalBackdrop.classList.contains("hidden");
        if (e.key === "Escape" && isModalOpen) {
            playBikuSfx("close");
            closeGuide();
            return;
        }

        const activeStage = (isModalOpen && activeHubView === "manual") ? modalStage : embeddedStageRef;
        if (!activeStage) return;

        if (e.key === "ArrowRight") {
            e.preventDefault();
            activeStage.next();
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            activeStage.prev();
        }
    });

    injectBikuStyles();
    const welcomeMount = document.getElementById("welcome-biku-mount");
    if (welcomeMount) {
        embeddedStageRef = createRetroStage(welcomeMount, { embedded: true });
        embeddedStageRef.jumpToId("welcome");
    } else {
        mountFloatingBiku();
    }

    window.FocusFlowGuide = {
        open: openGuide,
        close: closeGuide,
        detectPageId
    };
})();
