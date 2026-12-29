// ==========================================
// FOCUSFLOW BIKU ACCOUNTABILITY & STUDY COACH ENGINE (biku-engine.js — v57)
// Reads Real Normalized Snapshot (ff_history, ff_todo_tasks_v1, ff_habits_v1,
// ff_zen_v1, ff_day_off_v1, ff_daily_goal, ff_unified_engine)
// 6 Priority Rules • Grip-Loss Audits • Goal Tracks & Evidence-Based Study Coach
// 9-Scenario Problem Solver • Local PWA Guardian Notifications • Cross-Page Command Bus
// ==========================================
(function () {
    if (window.FocusFlowBikuEngine && window.FocusFlowBikuEngine.__v57) return;

    const KEYS = {
        PROACTIVE: "ff_biku_proactive_v1",
        SETTINGS: "ff_biku_settings_v1",
        COMMAND: "ff_biku_command_v1",
        LAST_ACTION: "ff_biku_last_action_v1",
        GUARDIAN: "ff_biku_guardian_v1"
    };

    const MAX_DAYOFFS_PER_MONTH = 7;
    const GUARDIAN_MAX_DAILY = 3;
    const GUARDIAN_INACTIVITY_MS = 3 * 3600000; // 3 hours

    // ------------------------------------------
    // 1. SAFE LOCAL STORAGE & TIME HELPERS
    // ------------------------------------------
    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return parsed !== null && parsed !== undefined ? parsed : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function writeJSON(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }

    function pad2(n) {
        return String(Math.floor(Math.max(0, n))).padStart(2, "0");
    }

    function localDateKey(dateObj) {
        if (typeof getLocalDateKey === "function") return getLocalDateKey(dateObj);
        const d = dateObj ? new Date(dateObj) : new Date();
        return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }

    function offsetDateKey(daysDelta) {
        const d = new Date();
        d.setDate(d.getDate() + daysDelta);
        return localDateKey(d);
    }

    function currentPageName() {
        const file = (window.location.pathname || "").toLowerCase().split("/").pop() || "index.html";
        return file || "index.html";
    }

    function getTimeWindow(hour) {
        if (hour >= 22 || hour < 5) return "late_night";
        if (hour >= 20) return "night";
        if (hour >= 17) return "evening";
        if (hour >= 12) return "midday";
        return "morning";
    }

    function parseLogEndMins(entry) {
        if (entry && entry.time) {
            const cleaned = String(entry.time).trim().toUpperCase();
            const m = cleaned.match(/(\d{1,2}):(\d{2})(?:\s*(AM|PM))?/);
            if (m) {
                let h = parseInt(m[1], 10);
                const mm = parseInt(m[2], 10);
                const ap = m[3];
                if (ap === "PM" && h < 12) h += 12;
                if (ap === "AM" && h === 12) h = 0;
                return (h * 60 + mm) % 1440;
            }
        }
        if (entry && entry.created_at) {
            const dt = new Date(entry.created_at);
            if (!isNaN(dt.getTime())) return dt.getHours() * 60 + dt.getMinutes();
        }
        return null;
    }

    function getLogTimestampMs(entry) {
        if (entry && entry.created_at) {
            const t = new Date(entry.created_at).getTime();
            if (!isNaN(t)) return t;
        }
        if (entry && entry.date) {
            const endM = parseLogEndMins(entry);
            const parts = String(entry.date).split("-").map(Number);
            if (parts.length === 3 && endM !== null) {
                const dt = new Date(parts[0], parts[1] - 1, parts[2], Math.floor(endM / 60), endM % 60, 0);
                if (!isNaN(dt.getTime())) return dt.getTime();
            }
        }
        return 0;
    }

    function formatMins(mins) {
        const m = Math.max(0, Math.round(Number(mins) || 0));
        const h = Math.floor(m / 60);
        const r = m % 60;
        if (h === 0) return `${r}m`;
        return r === 0 ? `${h}h` : `${h}h ${r}m`;
    }

    // ------------------------------------------
    // 2. GOAL TRACKS & EVIDENCE-BASED STUDY COACH
    // ------------------------------------------
    const GOAL_TRACKS = {
        competitive: {
            id: "competitive",
            name: "Competitive Exams",
            short: "Banking / SSC / PSC / UPSC",
            recommendedMode: "Strict Pomodoro (50m/10m) for Quant/Mocks; 25m sprints for GK/Vocab.",
            starterHabits: [
                { title: "20m Error-Log & Mock Review", color: "#d9924c" },
                { title: "15m Blank-Page Active Recall", color: "#5f9e75" }
            ],
            phases: {
                foundation: "Focus 70% on core concepts and 30% on chapter-wise PYQs. Build an error notebook from Day 1.",
                revision: "Flip to 50% timed sectional mocks + 50% targeted revision of weak accuracy areas.",
                final: "No brand-new books. Run full-length mocks at exam time, audit mistakes immediately, and protect sleep."
            }
        },
        medical: {
            id: "medical",
            name: "Medical / Doctor",
            short: "NEET / Pre-Med / MBBS",
            recommendedMode: "25–50m Active Recall blocks paired with 1-3-7-14 spaced revision.",
            starterHabits: [
                { title: "Blank-Page Diagram & Pathway Recall", color: "#5b90b8" },
                { title: "Daily Spaced Flashcard Review", color: "#5f9e75" }
            ],
            phases: {
                foundation: "Master core NCERT/standard mechanisms first. After every chapter, draw pathways from memory.",
                revision: "Drill high-yield exceptions, assertion-reason traps, and timed MCQ sets daily.",
                final: "Strict 1-3-7 rapid recall cycles on volatile facts and zero late-night cramming."
            }
        },
        engineering: {
            id: "engineering",
            name: "Engineering & Tech",
            short: "JEE / GATE / Coding",
            recommendedMode: "Strict Flow (60m+) for deep problem solving and debugging.",
            starterHabits: [
                { title: "Solve 5 Unseen Problems Without Hints", color: "#8d73b8" },
                { title: "Feynman Note on 1 Tough Concept", color: "#5b90b8" }
            ],
            phases: {
                foundation: "Derive formulas instead of memorizing them. Code or solve from scratch without looking at solutions.",
                revision: "Use interleaved mixed-topic sets so you practice recognizing which method applies.",
                final: "Simulate timed exam pressure and review only your recurring conceptual error log."
            }
        },
        boards: {
            id: "boards",
            name: "Board / University",
            short: "School / College Semesters",
            recommendedMode: "25/5 Pomodoro for reading & writing answers; 50/10 for past papers.",
            starterHabits: [
                { title: "Write 2 Past-Paper Answers Timed", color: "#d97592" },
                { title: "15m End-of-Day Summary Recall", color: "#5f9e75" }
            ],
            phases: {
                foundation: "Rank chapters by exam weight. Attack high-weight, low-confidence chapters during peak energy.",
                revision: "Practice writing structured answers under time limits instead of passively re-reading notes.",
                final: "Run 3-year past papers under exam timing and lock down definitions and diagrams."
            }
        },
        deepwork: {
            id: "deepwork",
            name: "Deep Work & Skills",
            short: "Career / Projects / Mastery",
            recommendedMode: "Strict Flow (60m) for maker work; 25m sprints to beat procrastination.",
            starterHabits: [
                { title: "First 60m on #1 Output Before Checking Phone", color: "#d46a5a" },
                { title: "Daily Shutdown & Next-Day #1 Pick", color: "#5f9e75" }
            ],
            phases: {
                foundation: "Measure daily output, not passive consumption. Ship one small concrete piece every day.",
                revision: "Tighten feedback loops: test your skill in real conditions and log every bottleneck.",
                final: "Cut low-impact busywork and protect your prime morning block for the #1 deliverable."
            }
        }
    };

    const STUDY_METHODS = [
        {
            name: "Blank-Page Active Recall",
            detail: "Study a section once, close the book/tab, and write everything you remember on blank paper. Re-open only to fill the gaps."
        },
        {
            name: "1-3-7-14-30 Spaced Repetition",
            detail: "Review new material on Day 1, Day 3, Day 7, Day 14, and Day 30. Spaced retrieval locks memory far better than one long cram."
        },
        {
            name: "Error-Log Discipline",
            detail: "Tag every wrong mock question as Concept Gap, Misread, or Speed Slip. Fix the top repeating error before taking the next mock."
        },
        {
            name: "Interleaved Practice",
            detail: "Switch between 2–3 problem types in a session instead of repeating one easy pattern on autopilot."
        },
        {
            name: "Feynman Explanation",
            detail: "Explain a tough topic in 3 plain sentences without jargon. Wherever your explanation gets fuzzy is the exact gap to re-study."
        }
    ];

    function getBikuSettings() {
        const raw = readJSON(KEYS.SETTINGS, {});
        const goalTrack = GOAL_TRACKS[raw.goalTrack] ? raw.goalTrack : "competitive";
        return {
            goalTrack,
            targetDate: typeof raw.targetDate === "string" ? raw.targetDate : "",
            strictness: raw.strictness === "gentle" ? "gentle" : "firm"
        };
    }

    function saveBikuSettings(patch) {
        const next = Object.assign(getBikuSettings(), patch || {});
        writeJSON(KEYS.SETTINGS, next);
        return next;
    }

    // ------------------------------------------
    // 3. NORMALIZED SNAPSHOT (ZERO SCHEMA DUPLICATION)
    // ------------------------------------------
    function computeStreakExact(logs, dayOffMap) {
        if (typeof computeOverviewStats === "function" && typeof historyLog !== "undefined" && logs === historyLog) {
            return computeOverviewStats(logs).streak;
        }
        const dateSet = new Set();
        (logs || []).forEach((item) => {
            if (item && item.date && Number(item.minutes) > 0) dateSet.add(item.date);
        });

        let streak = 0;
        const cursor = new Date();
        const todayStr = localDateKey(cursor);
        if (!dateSet.has(todayStr) && !dayOffMap[todayStr]) {
            cursor.setDate(cursor.getDate() - 1);
        }
        for (let i = 0; i < 730; i++) {
            const k = localDateKey(cursor);
            if (dateSet.has(k)) {
                streak++;
                cursor.setDate(cursor.getDate() - 1);
            } else if (dayOffMap[k]) {
                cursor.setDate(cursor.getDate() - 1);
            } else {
                break;
            }
        }
        return streak;
    }

    function computeContinuousStudyMins(todayLogs) {
        const intervals = [];
        (todayLogs || []).forEach((item) => {
            const mins = Math.max(0, Number(item.minutes) || 0);
            if (mins <= 0) return;
            const endM = parseLogEndMins(item);
            if (endM === null) return;
            const startM = Math.max(0, endM - mins);
            intervals.push({ start: startM, end: endM, mins });
        });

        if (!intervals.length) return 0;
        intervals.sort((a, b) => a.start - b.start);

        let maxStretch = 0;
        let curEnd = intervals[0].end;
        let curSum = intervals[0].mins;

        for (let i = 1; i < intervals.length; i++) {
            const iv = intervals[i];
            if (iv.start - curEnd <= 10) {
                curEnd = Math.max(curEnd, iv.end);
                curSum += iv.mins;
            } else {
                maxStretch = Math.max(maxStretch, curSum);
                curEnd = iv.end;
                curSum = iv.mins;
            }
        }
        maxStretch = Math.max(maxStretch, curSum);
        return Math.round(maxStretch);
    }

    function computeHabitStreak(historyMap) {
        if (!historyMap || typeof historyMap !== "object") return 0;
        const today = localDateKey();
        const yest = offsetDateKey(-1);
        let startOff = null;
        if (historyMap[today]) startOff = 0;
        else if (historyMap[yest]) startOff = -1;
        else return 0;

        let cnt = 0;
        for (let i = 0; i < 400; i++) {
            if (historyMap[offsetDateKey(startOff - i)]) cnt++;
            else break;
        }
        return cnt;
    }

    function getSnapshot() {
        const now = new Date();
        const nowMs = now.getTime();
        const hour = now.getHours();
        const today = localDateKey(now);
        const yesterday = offsetDateKey(-1);
        const monthPrefix = today.slice(0, 7) + "-";

        const logs = (typeof historyLog !== "undefined" && Array.isArray(historyLog))
            ? historyLog
            : readJSON("ff_history", []);
        const validLogs = Array.isArray(logs) ? logs.filter((x) => x && x.date) : [];
        const todayLogs = validLogs.filter((x) => x.date === today && Number(x.minutes) > 0);
        const yesterdayLogs = validLogs.filter((x) => x.date === yesterday && Number(x.minutes) > 0);
        const todayMins = todayLogs.reduce((s, x) => s + (Number(x.minutes) || 0), 0);
        const yesterdayMins = yesterdayLogs.reduce((s, x) => s + (Number(x.minutes) || 0), 0);
        const continuousStudyMins = computeContinuousStudyMins(todayLogs);

        let latestLogMs = 0;
        todayLogs.forEach((x) => {
            const ts = getLogTimestampMs(x);
            if (ts > latestLogMs) latestLogMs = ts;
        });

        const weekKeys = new Set();
        for (let i = 0; i < 7; i++) weekKeys.add(offsetDateKey(-i));
        const weekSubjectMins = {};
        validLogs.forEach((x) => {
            if (weekKeys.has(x.date) && Number(x.minutes) > 0) {
                const lbl = x.label || "General";
                weekSubjectMins[lbl] = (weekSubjectMins[lbl] || 0) + Number(x.minutes);
            }
        });

        const goalMins = Math.min(960, Math.max(10, parseInt(localStorage.getItem("ff_daily_goal") || "360", 10) || 360));
        const dayOffMap = readJSON("ff_day_off_v1", {}) || {};
        const isDayOffToday = Boolean(dayOffMap[today]);
        const isDayOffYesterday = Boolean(dayOffMap[yesterday]);
        const monthDayOffsUsed = Object.keys(dayOffMap).filter((k) => k.startsWith(monthPrefix) && dayOffMap[k]).length;
        const streak = computeStreakExact(validLogs, dayOffMap);

        const eng = readJSON("ff_unified_engine", {});
        const timerRunning = Boolean(
            (window.FocusFlowEngine && typeof window.FocusFlowEngine.isRunning === "function" && window.FocusFlowEngine.isRunning()) ||
            eng.pomoRunning ||
            eng.flowRunning
        );
        const timerLocked = Boolean(
            (window.FocusFlowEngine && typeof window.FocusFlowEngine.isLocked === "function" && window.FocusFlowEngine.isLocked()) ||
            eng.pomoLocked ||
            eng.flowRunning ||
            (Number(eng.flowAccumSec) || 0) > 0
        );

        const rawTasks = readJSON("ff_todo_tasks_v1", []);
        const tasks = Array.isArray(rawTasks) ? rawTasks : [];
        const openTasks = tasks.filter((t) => t && !t.done);
        const prio1Tasks = openTasks.filter((t) => Number(t.priority) === 1);
        const topTask = prio1Tasks[0] || openTasks[0] || null;

        let urgentPrio1 = null;
        prio1Tasks.forEach((t) => {
            if (!t.deadlineAt) return;
            const dl = Number(t.deadlineAt);
            if (isNaN(dl)) return;
            if (!urgentPrio1 || dl < Number(urgentPrio1.deadlineAt)) {
                urgentPrio1 = t;
            }
        });

        let urgentPrio1State = null;
        if (urgentPrio1) {
            const diffMs = Number(urgentPrio1.deadlineAt) - nowMs;
            if (diffMs <= 0) {
                urgentPrio1State = { task: urgentPrio1, overdue: true, hoursLeft: 0 };
            } else if (diffMs < 3 * 3600000) {
                urgentPrio1State = { task: urgentPrio1, overdue: false, hoursLeft: diffMs / 3600000 };
            }
        }

        const habitStore = readJSON("ff_habits_v1", { habits: [] });
        const habits = Array.isArray(habitStore.habits) ? habitStore.habits : [];
        const pendingHabits = habits.filter((h) => h && !(h.history && h.history[today])).map((h) => ({
            id: h.id,
            title: h.title || "Daily Habit",
            streak: computeHabitStreak(h.history)
        }));
        const atRiskHabit = pendingHabits.slice().sort((a, b) => b.streak - a.streak)[0] || null;

        const zenStore = readJSON("ff_zen_v1", { trees: [] });
        const zenTrees = Array.isArray(zenStore.trees) ? zenStore.trees : [];
        const todayZenBloomed = zenTrees.filter((tr) => tr && tr.date === today && tr.status !== "withered").length;
        const todayZenWithered = zenTrees.filter((tr) => tr && tr.date === today && tr.status === "withered").length;

        const bikuSettings = getBikuSettings();
        const track = GOAL_TRACKS[bikuSettings.goalTrack] || GOAL_TRACKS.competitive;
        let daysToTarget = null;
        let goalPhase = "foundation";
        if (bikuSettings.targetDate) {
            const targetDt = new Date(`${bikuSettings.targetDate}T23:59:59`);
            if (!isNaN(targetDt.getTime())) {
                daysToTarget = Math.ceil((targetDt.getTime() - nowMs) / 86400000);
                if (daysToTarget <= 30) goalPhase = "final";
                else if (daysToTarget <= 90) goalPhase = "revision";
            }
        }

        return {
            now,
            nowMs,
            hour,
            today,
            yesterday,
            timeWindow: getTimeWindow(hour),
            page: currentPageName(),
            todayMins,
            yesterdayMins,
            latestLogMs,
            goalMins,
            remainingGoalMins: Math.max(0, goalMins - todayMins),
            goalPct: Math.min(100, Math.round((todayMins / goalMins) * 100)),
            todaySessions: todayLogs.length,
            continuousStudyMins,
            streak,
            isDayOffToday,
            isDayOffYesterday,
            monthDayOffsUsed,
            timerRunning,
            timerLocked,
            openTasks,
            prio1Tasks,
            topTask,
            urgentPrio1State,
            habits,
            pendingHabits,
            atRiskHabit,
            todayZenBloomed,
            todayZenWithered,
            weekSubjectMins,
            bikuSettings,
            goalTrack: track,
            daysToTarget,
            goalPhase
        };
    }

    // ------------------------------------------
    // 4. LOCAL PWA GUARDIAN NOTIFICATIONS (ZERO BACKEND)
    // ------------------------------------------
    const GUARDIAN_INACTIVITY_MSGS = [
        {
            title: "Biku • 3 Hours Unlogged",
            body: "3 hours slipped by without a focus block. Don't let today's momentum drift—start a 25m sprint now."
        },
        {
            title: "Biku • Grip Check",
            body: "You've been away from study for over 3 hours. Pick your #1 task and put 10–25 minutes on the clock."
        },
        {
            title: "Biku • Accountability Check",
            body: "Waiting for the perfect mood won't finish your target. Open FocusFlow and lock in one clean session."
        }
    ];

    const GUARDIAN_MISSED_DAY_MSGS = [
        {
            title: "Biku • Yesterday Went Blank",
            body: "Zero study was logged yesterday and no Day Off was marked. Don't turn one missed day into two—start today's first block."
        },
        {
            title: "Biku • Reset Your Grip",
            body: "You skipped yesterday completely. Break the gap right now with a focused morning sprint."
        }
    ];

    function getGuardianState() {
        const raw = readJSON(KEYS.GUARDIAN, {});
        const supported = typeof Notification !== "undefined";
        const permission = supported ? Notification.permission : "unsupported";
        return {
            supported,
            permission,
            enabled: Boolean(raw.enabled) && permission === "granted",
            lastActivityAt: Number(raw.lastActivityAt) || 0,
            lastNotifiedAt: Number(raw.lastNotifiedAt) || 0,
            dailyDate: String(raw.dailyDate || ""),
            dailyCount: Number(raw.dailyCount) || 0,
            lastMissedDayDate: String(raw.lastMissedDayDate || "")
        };
    }

    function saveGuardianPatch(patch) {
        const cur = readJSON(KEYS.GUARDIAN, {});
        const next = Object.assign({}, cur, patch || {});
        writeJSON(KEYS.GUARDIAN, next);
        return getGuardianState();
    }

    async function showLocalOSNotification(title, body, tag) {
        if (typeof Notification === "undefined" || Notification.permission !== "granted") {
            return false;
        }
        const options = {
            body: body || "",
            icon: "./guideboyface.png",
            badge: "./icon.svg",
            tag: tag || "biku-guardian",
            renotify: true,
            data: { url: "./index.html" }
        };
        try {
            if ("serviceWorker" in navigator) {
                const reg = await navigator.serviceWorker.getRegistration();
                if (reg && typeof reg.showNotification === "function") {
                    await reg.showNotification(title, options);
                    return true;
                }
            }
        } catch (e) {}

        try {
            const n = new Notification(title, options);
            n.onclick = () => {
                try { window.focus(); } catch (e) {}
                n.close();
            };
            return true;
        } catch (e) {
            return false;
        }
    }

    async function setGuardianEnabled(enable) {
        if (!enable) {
            saveGuardianPatch({ enabled: false });
            return { ok: true, enabled: false, message: "Guardian PWA alerts turned off." };
        }
        if (typeof Notification === "undefined") {
            return { ok: false, enabled: false, message: "This browser does not support PWA notifications." };
        }
        let perm = Notification.permission;
        if (perm === "default") {
            try { perm = await Notification.requestPermission(); } catch (e) { perm = "denied"; }
        }
        if (perm !== "granted") {
            saveGuardianPatch({ enabled: false });
            return { ok: false, enabled: false, message: "Notification permission blocked. Allow notifications in browser site settings." };
        }

        const now = Date.now();
        saveGuardianPatch({
            enabled: true,
            lastActivityAt: now
        });
        return { ok: true, enabled: true, message: "Guardian PWA alerts enabled (3h inactivity & missed-day watch)." };
    }

    async function sendTestGuardianNotification() {
        const g = getGuardianState();
        if (!g.supported) return { ok: false, message: "Notifications are not supported in this browser." };
        if (g.permission !== "granted") {
            const res = await setGuardianEnabled(true);
            if (!res.ok) return res;
        }
        const ok = await showLocalOSNotification(
            "Biku • Guardian Active",
            "Local PWA alerts are working. I'll step in if 3+ hours pass unlogged or a full study day slips (silent on Days Off & 10 PM–7 AM).",
            "biku-guardian-test"
        );
        return ok
            ? { ok: true, message: "Test alert sent! Check your notification bar." }
            : { ok: false, message: "Could not display notification on this device." };
    }

    async function evaluateGuardianTick(snap) {
        const g = getGuardianState();
        if (!g.enabled) return false;

        const s = snap || getSnapshot();
        const nowMs = s.nowMs;

        // Keep activity anchor fresh whenever user is actively studying or logged a newer session
        const latestAnchor = Math.max(g.lastActivityAt, s.latestLogMs);
        if (s.timerRunning) {
            if (nowMs - g.lastActivityAt > 30000) {
                saveGuardianPatch({ lastActivityAt: nowMs });
            }
            return false;
        }
        if (s.latestLogMs > g.lastActivityAt) {
            saveGuardianPatch({ lastActivityAt: s.latestLogMs });
        }

        // 1. Night Quiet Hours (10 PM – 7 AM)
        if (s.hour >= 22 || s.hour < 7) return false;

        // 2. Day Off Protection
        if (s.isDayOffToday) return false;

        // 3. Daily Cap (max 3/day) & 3-hour cooldown between alerts
        const countToday = g.dailyDate === s.today ? g.dailyCount : 0;
        if (countToday >= GUARDIAN_MAX_DAILY) return false;
        if (g.lastNotifiedAt > 0 && nowMs - g.lastNotifiedAt < GUARDIAN_INACTIVITY_MS) return false;

        let chosen = null;
        let isMissedDay = false;

        // 4. Full-Day Missed Alert (8 AM – 12 PM, yesterday blank & not Day Off, today 0m)
        if (
            s.hour >= 8 &&
            s.hour < 12 &&
            s.todayMins === 0 &&
            s.yesterdayMins === 0 &&
            !s.isDayOffYesterday &&
            g.lastMissedDayDate !== s.today
        ) {
            chosen = GUARDIAN_MISSED_DAY_MSGS[Math.floor(Math.random() * GUARDIAN_MISSED_DAY_MSGS.length)];
            isMissedDay = true;
        }

        // 5. 3+ Hours Inactivity Alert (10 AM – 10 PM)
        if (!chosen && s.hour >= 10 && s.hour < 22) {
            if (latestAnchor > 0 && nowMs - latestAnchor >= GUARDIAN_INACTIVITY_MS) {
                chosen = GUARDIAN_INACTIVITY_MSGS[Math.floor(Math.random() * GUARDIAN_INACTIVITY_MSGS.length)];
            } else if (latestAnchor === 0) {
                saveGuardianPatch({ lastActivityAt: nowMs });
            }
        }

        if (!chosen) return false;

        const sent = await showLocalOSNotification(chosen.title, chosen.body, isMissedDay ? "biku-missed-day" : "biku-inactivity");
        if (sent) {
            const patch = {
                dailyDate: s.today,
                dailyCount: countToday + 1,
                lastNotifiedAt: nowMs
            };
            if (isMissedDay) patch.lastMissedDayDate = s.today;
            saveGuardianPatch(patch);
        }
        return sent;
    }

    // ------------------------------------------
    // 5. ACCOUNTABILITY ENGINE (6 STRICT PRIORITY RULES)
    // ------------------------------------------
    function evaluateAccountability(snap) {
        const s = snap || getSnapshot();

        if (s.hour >= 22 && !s.timerRunning) {
            return {
                id: "late_night",
                tone: "wind-down",
                badge: "LATE-NIGHT PROTECTION",
                title: "Close your study day",
                message: "It's after 10 PM. No new heavy study session tonight. Close your study day and move to Sleep Space.",
                primaryAction: { label: "Start Sleep Journey", cmd: "open_sleep_journey", payload: { journeyId: "tingle_drift" } },
                secondaryAction: { label: "Activate Bedside Dim", cmd: "open_sleep_journey", payload: { journeyId: "tingle_drift", dim: true } }
            };
        }

        if (s.urgentPrio1State) {
            const { task, overdue, hoursLeft } = s.urgentPrio1State;
            const timeTag = overdue ? "OVERDUE" : `${Math.max(1, Math.ceil(hoursLeft * 60))}m LEFT`;
            return {
                id: "priority1_deadline",
                tone: "urgent",
                badge: `PRIORITY #1 • ${timeTag}`,
                title: overdue ? `Overdue #1: ${task.title}` : `Deadline Soon: ${task.title}`,
                message: overdue
                    ? `Your #1 priority ("${task.title}") is overdue. Switching to another low-priority task won't solve this. Start with the task that matters.`
                    : `Your #1 task ("${task.title}") is approaching its deadline. Give it your next focused block. Don't switch to easier tasks.`,
                primaryAction: { label: "Focus on #1 Now", cmd: "start_timer", payload: { mode: "pomodoro", strictMode: false, task } },
                secondaryAction: { label: "Focus #1 — Strict Mode", cmd: "start_timer", payload: { mode: "pomodoro", strictMode: true, task } }
            };
        }

        if (s.continuousStudyMins >= 120 && !s.timerRunning) {
            return {
                id: "study_overload",
                tone: "calm",
                badge: `OVERLOAD • ${formatMins(s.continuousStudyMins)} STRETCH`,
                title: "Reset your attention first",
                message: "You have been studying for a long stretch. Stop pushing another block. Reset your attention first.",
                primaryAction: { label: "Box Breathing × 5", cmd: "open_box_breathing", payload: { cycles: 5 } },
                secondaryAction: { label: "Play Ocean Breath", cmd: "play_zen_preset", payload: { presetId: "ocean-breath" } }
            };
        }

        if (s.todayMins >= 60 && s.hour >= 15 && s.todayZenBloomed === 0) {
            return {
                id: "missing_mindfulness",
                tone: "calm",
                badge: "MINDFULNESS MISSING",
                title: "Protect your retention",
                message: "You've invested time in studying today, but haven't logged a mindfulness session. Take a short reset before continuing.",
                primaryAction: { label: "Play Acoustic Cabin", cmd: "play_zen_preset", payload: { presetId: "acoustic-cabin" } },
                secondaryAction: { label: "Start Meditation", cmd: "open_meditation", payload: {} }
            };
        }

        if (s.hour >= 18 && s.hour < 22 && s.streak > 0 && s.todayMins === 0 && !s.isDayOffToday) {
            return {
                id: "streak_at_risk",
                tone: "streak",
                badge: `STREAK AT RISK • ${s.streak}D`,
                title: `Protect your ${s.streak}-day streak`,
                message: `Your ${s.streak}-day streak is at risk. One qualifying action is still pending. Decide now.`,
                primaryAction: { label: "10m Streak Saver", cmd: "start_timer", payload: { mode: "pomodoro", minutes: 10, strictMode: false, fallbackTitle: "10m Streak Saver" } },
                secondaryAction: { label: `Check Day Off (${s.monthDayOffsUsed}/${MAX_DAYOFFS_PER_MONTH} mo)`, cmd: "open_page", payload: { href: "analytics.html#dwa-card" } }
            };
        }

        if (s.hour >= 13 && s.hour < 22 && s.todayMins === 0 && !s.isDayOffToday && !s.timerRunning) {
            return {
                id: "zero_progress",
                tone: "urgent",
                badge: "ZERO PROGRESS TODAY",
                title: "Break the inertia now",
                message: "No study has been logged today. Stop postponing the first session. Choose one task and begin.",
                primaryAction: { label: "Start 25m Sprint Now", cmd: "start_timer", payload: { mode: "pomodoro", minutes: 25, strictMode: false, task: s.topTask } },
                secondaryAction: s.topTask ? { label: "Strict Mode on #1", cmd: "start_timer", payload: { mode: "pomodoro", strictMode: true, task: s.topTask } } : null
            };
        }

        const goalNote = s.todayMins >= s.goalMins
            ? `Daily target (${formatMins(s.goalMins)}) hit. Keep pace steady and protect recovery.`
            : (s.topTask
                ? `Next up: ${s.topTask.priority ? `#${s.topTask.priority} ` : ""}${s.topTask.title}. ${formatMins(s.remainingGoalMins)} left for today's goal.`
                : `You have logged ${formatMins(s.todayMins)} today. Lock in your next study block when ready.`);

        return {
            id: "calm",
            tone: s.streak > 0 ? "streak" : "calm",
            badge: s.streak > 0 ? `ON TRACK • ${s.streak}D STREAK` : "STEADY STATE",
            title: s.todayMins >= s.goalMins ? "Target achieved today" : "All systems steady",
            message: goalNote,
            primaryAction: s.topTask
                ? { label: "Focus on Top Task", cmd: "start_timer", payload: { mode: "pomodoro", strictMode: false, task: s.topTask } }
                : { label: "Start 25m Sprint", cmd: "start_timer", payload: { mode: "pomodoro", minutes: 25, strictMode: false } },
            secondaryAction: null
        };
    }

    function buildGripLossAudits(snap) {
        const s = snap || getSnapshot();
        const notes = [];

        if (s.yesterdayMins === 0 && !s.isDayOffYesterday && s.todayMins === 0 && !s.isDayOffToday) {
            notes.push("Yesterday went completely blank without a Day Off. Break the gap with your first block today.");
        }

        if (s.atRiskHabit && s.atRiskHabit.streak >= 2) {
            notes.push(`Habit grip: "${s.atRiskHabit.title}" (${s.atRiskHabit.streak}d streak) is still unchecked today.`);
        } else if (s.pendingHabits.length === 1 && s.habits.length > 1) {
            notes.push(`1 habit away from a Perfect Day: "${s.pendingHabits[0].title}".`);
        }

        if (s.todayZenWithered > 0) {
            notes.push(`Mindfulness grip: ${s.todayZenWithered} tree${s.todayZenWithered === 1 ? "" : "s"} withered today. Pick a shorter session and finish it cleanly.`);
        }

        if (s.prio1Tasks.length > 0 && s.prio1Tasks[0].estMins > 0 && s.prio1Tasks[0].loggedMins === 0) {
            notes.push(`Task grip: #1 "${s.prio1Tasks[0].title}" has 0m logged against its ${formatMins(s.prio1Tasks[0].estMins)} estimate.`);
        }

        if (s.daysToTarget !== null && s.daysToTarget > 0) {
            notes.push(`${s.goalTrack.name}: ${s.daysToTarget} day${s.daysToTarget === 1 ? "" : "s"} left (${s.goalPhase.toUpperCase()} phase). ${s.goalTrack.phases[s.goalPhase]}`);
        }

        const customLabels = readJSON("ff_custom_labels", []);
        if (Array.isArray(customLabels) && customLabels.length >= 3 && Object.keys(s.weekSubjectMins).length > 0) {
            const untouched = customLabels.filter((l) => !s.weekSubjectMins[l]);
            if (untouched.length > 0 && untouched.length <= 2) {
                notes.push(`Subject balance: ${untouched.join(", ")} had 0m logged in the last 7 days.`);
            }
        }

        return notes;
    }

    function getVisualState(snap, diagnosis) {
        const s = snap || getSnapshot();
        if (s.timerRunning) return "timer_silent";
        const d = diagnosis || evaluateAccountability(s);
        if (d.id === "late_night" || s.hour >= 22) return "wind_down";
        if (d.id === "priority1_deadline" || d.id === "zero_progress") return "urgent";
        if (d.id === "streak_at_risk" || s.streak >= 1) return "streak";
        return "calm";
    }

    // ------------------------------------------
    // 6. ANTI-SPAM PROACTIVE WINDOW GUARD (ff_biku_proactive_v1)
    // ------------------------------------------
    function hasShownWindowToday(dateStr, winName) {
        const store = readJSON(KEYS.PROACTIVE, {});
        return Boolean(store && store[dateStr] && store[dateStr][winName]);
    }

    function markWindowShown(dateStr, winName) {
        const store = readJSON(KEYS.PROACTIVE, {});
        const next = {};
        Object.keys(store).sort().slice(-4).forEach((k) => { next[k] = store[k]; });
        if (!next[dateStr] || typeof next[dateStr] !== "object") next[dateStr] = {};
        next[dateStr][winName] = true;
        writeJSON(KEYS.PROACTIVE, next);
    }

    function shouldShowProactivePopup(snap, diagnosis) {
        const s = snap || getSnapshot();
        if (s.timerRunning) return false;
        if (s.page === "welcome.html") return false;
        const d = diagnosis || evaluateAccountability(s);
        if (d.id === "calm") return false;
        if (hasShownWindowToday(s.today, s.timeWindow)) return false;
        return true;
    }

    // ------------------------------------------
    // 7. QUICK PROBLEM SOLVER (9 USER-BASED SCENARIOS)
    // ------------------------------------------
    const PROBLEM_OPTIONS = [
        { id: "cant_start",       label: "Can't start" },
        { id: "overwhelmed",      label: "Overwhelmed by tasks" },
        { id: "distracted",       label: "Distracted" },
        { id: "low_energy",       label: "Low energy" },
        { id: "behind_schedule",  label: "Behind on schedule" },
        { id: "forgetting",       label: "Forgetting what I study" },
        { id: "mock_stuck",       label: "Mock scores stuck" },
        { id: "syllabus_backlog", label: "Syllabus backlog" },
        { id: "cant_sleep",       label: "Can't sleep" }
    ];

    function solveProblem(problemId, snap) {
        const s = snap || getSnapshot();
        const isLate = s.hour >= 22;

        if (problemId === "cant_sleep" || (isLate && problemId !== "low_energy")) {
            return {
                title: isLate && problemId !== "cant_sleep" ? "Late-Night Override (After 10 PM)" : "Wind Down Properly",
                message: "Stop trying to solve tomorrow tonight. Open Sleep Space, lower the display brightness, and start a quiet ASMR journey.",
                steps: [
                    "Put your study notes away—sleep consolidates what you already learned.",
                    "Start an Auto-Flow Sleep Journey and turn on a 30m fade-out timer.",
                    "Tap ☽ Dim so the screen stays dark beside your bed."
                ],
                action: { label: "Open Sleep Space", cmd: "open_sleep_journey", payload: { journeyId: "tingle_drift" } }
            };
        }

        if (problemId === "cant_start") {
            const targetName = s.topTask ? `"${s.topTask.title}"` : "one single topic";
            return {
                title: "Break Resistance in 10 Minutes",
                message: `Don't plan the entire day. Choose ${targetName} and give it 10 minutes of undivided attention.`,
                steps: [
                    "Shrink the bar: commit to only 10 minutes—starting is 80% of the battle.",
                    "Close every tab except your study material.",
                    "Once 10 minutes finish, decide if you want to roll into a full 25m block."
                ],
                action: { label: "Start 10m Starter", cmd: "start_timer", payload: { mode: "pomodoro", minutes: 10, strictMode: false, task: s.topTask, fallbackTitle: "10m Ignition Sprint" } }
            };
        }

        if (problemId === "overwhelmed") {
            const tTitle = s.topTask ? s.topTask.title : "your single highest-impact task";
            return {
                title: "Cut the Noise to #1",
                message: `You have ${s.openTasks.length} open task${s.openTasks.length === 1 ? "" : "s"}. Don't attempt everything. Start with #1: ${tTitle}.`,
                steps: [
                    "Ignore tasks #2 and below for the next 25 minutes.",
                    "Break #1 into one concrete sub-step you can finish in one sitting.",
                    "Log the minutes directly onto #1 so you see real progress."
                ],
                action: { label: "Focus on #1 Now", cmd: "start_timer", payload: { mode: "pomodoro", strictMode: false, task: s.topTask } }
            };
        }

        if (problemId === "distracted") {
            return {
                title: "Lock Out Distractions",
                message: "Switch to Strict Mode for one focused block. Put the phone aside and keep only the current subject open.",
                steps: [
                    "Strict Pomodoro locks a clean 50m study + 10m break cycle.",
                    "Pair with Pure Rain Study (zero melody) if background noise breaks your focus.",
                    "Write down distracting thoughts on scratch paper instead of opening new tabs."
                ],
                action: { label: "Launch Strict Mode", cmd: "start_timer", payload: { mode: "pomodoro", strictMode: true, task: s.topTask } }
            };
        }

        if (problemId === "low_energy") {
            const presetId = s.todayMins >= 90 ? "ocean-breath" : "acoustic-cabin";
            const presetName = presetId === "ocean-breath" ? "Ocean Breath" : "Acoustic Cabin";
            return {
                title: "Reset Before Pushing Again",
                message: `Don't force another difficult session. Take a short reset with ${presetName}.`,
                steps: [
                    "Step away from the screen for 5 minutes and drink water.",
                    "Run 5 cycles of Box Breathing or listen to a calm Garden Space preset.",
                    "Return with a lighter task (revision or flashcards) instead of heavy new chapters."
                ],
                action: { label: `Play ${presetName}`, cmd: "play_zen_preset", payload: { presetId } }
            };
        }

        if (problemId === "behind_schedule") {
            return {
                title: "Recover Your Daily Target",
                message: `Your daily goal is ${formatMins(s.goalMins)}. You've completed ${formatMins(s.todayMins)}. You have ${formatMins(s.remainingGoalMins)} remaining.`,
                steps: [
                    `Stop chasing lost morning hours—focus on the next ${Math.min(50, Math.max(25, s.remainingGoalMins))} minutes.`,
                    "Cut passive reading and switch directly to high-yield active recall or PYQs.",
                    "Protect your consistency rather than burning out."
                ],
                action: { label: "Start 25m Recovery Sprint", cmd: "start_timer", payload: { mode: "pomodoro", minutes: 25, strictMode: false, task: s.topTask } }
            };
        }

        if (problemId === "forgetting") {
            return {
                title: "Fix Retention: Active Recall + 1-3-7",
                message: `Passive re-reading creates an illusion of mastery. For ${s.goalTrack.name}, force retrieval without looking at notes.`,
                steps: [
                    "Close your book/PDF right after reading a page and write key points on blank paper.",
                    "Schedule quick 10-minute recall checks on Day 1, Day 3, and Day 7.",
                    "Explain the hardest concept aloud in 3 simple sentences (Feynman test)."
                ],
                action: { label: "Start 25m Recall Block", cmd: "start_timer", payload: { mode: "pomodoro", minutes: 25, strictMode: false, fallbackTitle: "Blank-Page Active Recall" } }
            };
        }

        if (problemId === "mock_stuck") {
            return {
                title: "Break the Mock Score Plateau",
                message: "Taking more mocks without auditing mistakes only repeats the same score. Fix your top 2 error patterns first.",
                steps: [
                    "Sort your last mock's wrong & skipped questions into: Concept Gap, Speed Slip, or Silly Misread.",
                    "Spend today's next block drilling ONLY the highest-frequency weak topic.",
                    "Re-attempt every missed question 48 hours later without seeing the solution."
                ],
                action: { label: "Start 25m Error-Log Audit", cmd: "start_timer", payload: { mode: "pomodoro", minutes: 25, strictMode: false, fallbackTitle: "Mock Error-Log Audit" } }
            };
        }

        return {
            title: "Triage Syllabus Backlog (80/20 Rule)",
            message: `For ${s.goalTrack.name}, don't try to finish every chapter equally. Attack the highest-weightage chapters first.`,
            steps: [
                "List your pending chapters and mark the top 3 that appear most often in past papers.",
                "Finish those 3 using focused 25–50m sprints before touching low-weight topics.",
                s.goalTrack.phases[s.goalPhase]
            ],
            action: { label: "Add #1 Priority Chapter", cmd: "open_page", payload: { href: "todo.html" } }
        };
    }

    // ------------------------------------------
    // 8. CROSS-PAGE COMMAND BUS & ACTION BRIDGE
    // ------------------------------------------
    function writeCommandEnvelope(action, payload) {
        const now = Date.now();
        const env = {
            id: `cmd_${now}_${Math.random().toString(36).slice(2, 7)}`,
            action,
            payload: payload || {},
            createdAt: now,
            expiresAt: now + 25000,
            consumed: false
        };
        writeJSON(KEYS.COMMAND, env);
        return env;
    }

    function recordLastAction(action, ok, detail) {
        writeJSON(KEYS.LAST_ACTION, {
            action,
            ok: Boolean(ok),
            detail: String(detail || ""),
            at: Date.now()
        });
    }

    function addTaskDirect(title, priority, deadlineDay, deadlineTime) {
        const cleanTitle = String(title || "").trim().slice(0, 72);
        if (!cleanTitle) return { ok: false, message: "Enter a task title first." };

        let deadlineAt = null;
        if (deadlineDay === "today" || deadlineDay === "tomorrow") {
            const parts = String(deadlineTime || "21:00").split(":").map(Number);
            const hh = isNaN(parts[0]) ? 21 : Math.min(23, Math.max(0, parts[0]));
            const mm = isNaN(parts[1]) ? 0 : Math.min(59, Math.max(0, parts[1]));
            const d = new Date();
            if (deadlineDay === "tomorrow") d.setDate(d.getDate() + 1);
            d.setHours(hh, mm, 0, 0);
            if (deadlineDay === "today" && d.getTime() <= Date.now()) {
                return { ok: false, message: "Pick a future time for Today, or choose Tomorrow." };
            }
            deadlineAt = d.getTime();
        }

        const prioNum = parseInt(priority, 10);
        const cleanPrio = (!isNaN(prioNum) && prioNum >= 1 && prioNum <= 99) ? prioNum : null;

        const list = readJSON("ff_todo_tasks_v1", []);
        const tasks = Array.isArray(list) ? list : [];
        const newTask = {
            id: Date.now(),
            title: cleanTitle,
            priority: cleanPrio,
            label: "",
            estMins: 0,
            loggedMins: 0,
            deadlineAt,
            done: false
        };
        tasks.unshift(newTask);
        writeJSON("ff_todo_tasks_v1", tasks);
        recordLastAction("add_task", true, cleanTitle);

        if (currentPageName() === "todo.html") {
            window.location.reload();
        }
        return { ok: true, message: `Added "${cleanTitle}"${cleanPrio ? ` (#${cleanPrio})` : ""}.` };
    }

    function completeHabitDirect(habitId) {
        const store = readJSON("ff_habits_v1", null);
        if (!store || !Array.isArray(store.habits)) return { ok: false, message: "No habits found." };
        const habit = store.habits.find((h) => h && String(h.id) === String(habitId));
        if (!habit) return { ok: false, message: "Habit not found." };

        const today = localDateKey();
        if (!habit.history || typeof habit.history !== "object") habit.history = {};
        habit.history[today] = true;

        if (!store.perfectDates || typeof store.perfectDates !== "object") store.perfectDates = {};
        const allDone = store.habits.length > 0 && store.habits.every((h) => h.history && h.history[today]);
        if (allDone) store.perfectDates[today] = true;

        const curPerfect = computeHabitStreak(store.perfectDates);
        if (curPerfect > (Number(store.bestStreak) || 0)) store.bestStreak = curPerfect;

        writeJSON("ff_habits_v1", store);
        recordLastAction("complete_habit", true, habit.title);

        if (currentPageName() === "todo.html") {
            window.location.reload();
        }
        return { ok: true, message: `Completed "${habit.title}" for today.` };
    }

    function applyGoalStarterHabits(trackId) {
        const track = GOAL_TRACKS[trackId] || GOAL_TRACKS.competitive;
        const store = readJSON("ff_habits_v1", {
            habits: [],
            perfectDates: {},
            bestStreak: 0,
            selectedColor: "#5f9e75"
        });
        if (!Array.isArray(store.habits)) store.habits = [];

        let added = 0;
        track.starterHabits.forEach((sh, i) => {
            const exists = store.habits.some((h) => h && String(h.title || "").toLowerCase() === sh.title.toLowerCase());
            if (!exists) {
                store.habits.unshift({
                    id: Date.now() + i + 1,
                    title: sh.title,
                    color: sh.color || "#5f9e75",
                    history: {}
                });
                added++;
            }
        });

        if (added > 0) {
            writeJSON("ff_habits_v1", store);
            recordLastAction("apply_goal_habits", true, `${added} habits for ${track.name}`);
            if (currentPageName() === "todo.html") window.location.reload();
            return { ok: true, message: `Added ${added} ${track.name} habit${added === 1 ? "" : "s"} to To-Do & Habits.` };
        }
        return { ok: true, message: `${track.name} starter habits are already in your list.` };
    }

    function executeCommand(cmd, payload) {
        const p = payload || {};
        const page = currentPageName();

        if (cmd === "open_page") {
            if (p.href) window.location.href = p.href;
            return { ok: true, message: "Opening page..." };
        }

        if (cmd === "start_timer") {
            saveGuardianPatch({ lastActivityAt: Date.now() });
            if (window.FocusFlowEngine && typeof window.FocusFlowEngine.launchFromBiku === "function" && page === "index.html") {
                const res = window.FocusFlowEngine.launchFromBiku(p);
                recordLastAction(cmd, res && res.ok, res && res.message);
                return res || { ok: true, message: "Study Timer launched." };
            }
            writeCommandEnvelope("start_timer", p);
            window.location.href = "index.html";
            return { ok: true, message: "Opening Study Timer..." };
        }

        if (cmd === "play_zen_preset") {
            if (page === "zen.html" && window.FocusFlowSleepAudio && typeof window.FocusFlowSleepAudio.togglePreset === "function") {
                const snap = window.FocusFlowSleepAudio.getSnapshot();
                if (snap.activePresetId !== p.presetId || snap.isPaused) {
                    window.FocusFlowSleepAudio.applyMix(
                        window.FocusFlowSleepAudio.PRESET_MAP[p.presetId]?.layers,
                        p.presetId,
                        2.5
                    );
                }
                document.getElementById("btn-open-music")?.click();
                recordLastAction(cmd, true, p.presetId);
                return { ok: true, message: "Playing Garden Space preset." };
            }
            writeCommandEnvelope("play_zen_preset", p);
            window.location.href = "zen.html";
            return { ok: true, message: "Opening Garden Space..." };
        }

        if (cmd === "open_box_breathing") {
            if (page === "zen.html") {
                document.querySelector('.zen-practice-btn[data-practice="breathing"]')?.click();
                const cyc = p.cycles || 5;
                const cycBtn = document.querySelector(`.zen-cycle-btn[data-cycles="${cyc}"]`);
                if (cycBtn) cycBtn.click();
                recordLastAction(cmd, true, `Box Breathing ${cyc}x`);
                return { ok: true, message: `Box Breathing (${cyc} cycles) ready.` };
            }
            writeCommandEnvelope("open_box_breathing", p);
            window.location.href = "zen.html";
            return { ok: true, message: "Opening Box Breathing..." };
        }

        if (cmd === "open_meditation") {
            if (page === "zen.html") {
                document.querySelector('.zen-practice-btn[data-practice="meditation"]')?.click();
                recordLastAction(cmd, true, "Meditation");
                return { ok: true, message: "Meditation studio ready." };
            }
            writeCommandEnvelope("open_meditation", p);
            window.location.href = "zen.html";
            return { ok: true, message: "Opening Meditation..." };
        }

        if (cmd === "open_sleep_journey") {
            if (page === "sleep-space.html" && window.FocusFlowASMR) {
                window.FocusFlowASMR.open();
                if (p.journeyId) window.FocusFlowASMR.startJourney(p.journeyId);
                if (p.dim) document.getElementById("btn-asmr-dim")?.click();
                recordLastAction(cmd, true, p.journeyId || "sleep-space");
                return { ok: true, message: p.dim ? "Sleep Space Bedside Dim active." : "Sleep Journey started." };
            }
            writeCommandEnvelope("open_sleep_journey", p);
            window.location.href = "sleep-space.html";
            return { ok: true, message: "Opening Sleep Space..." };
        }

        if (cmd === "add_task") {
            return addTaskDirect(p.title, p.priority, p.deadlineDay, p.deadlineTime);
        }

        if (cmd === "complete_habit") {
            return completeHabitDirect(p.habitId);
        }

        if (cmd === "apply_goal_habits") {
            return applyGoalStarterHabits(p.trackId);
        }

        return { ok: false, message: "Unknown command." };
    }

    function consumePendingCommand() {
        const env = readJSON(KEYS.COMMAND, null);
        if (!env || env.consumed || !env.action) return null;
        if (Date.now() > Number(env.expiresAt || 0)) {
            try { localStorage.removeItem(KEYS.COMMAND); } catch (e) {}
            return null;
        }

        const page = currentPageName();
        const matchesPage =
            (env.action === "start_timer" && page === "index.html") ||
            ((env.action === "play_zen_preset" || env.action === "open_box_breathing" || env.action === "open_meditation") && page === "zen.html") ||
            (env.action === "open_sleep_journey" && page === "sleep-space.html");

        if (!matchesPage) return null;

        env.consumed = true;
        writeJSON(KEYS.COMMAND, env);

        setTimeout(() => {
            executeCommand(env.action, env.payload);
        }, 260);
        return env;
    }

    window.FocusFlowBikuBridge = {
        execute: executeCommand,
        addTask: addTaskDirect,
        completeHabit: completeHabitDirect,
        applyGoalStarterHabits,
        consumePendingCommand
    };

    window.FocusFlowBikuEngine = {
        __v57: true,
        KEYS,
        GOAL_TRACKS,
        STUDY_METHODS,
        PROBLEM_OPTIONS,
        getSettings: getBikuSettings,
        saveSettings: saveBikuSettings,
        getSnapshot,
        evaluateAccountability,
        buildGripLossAudits,
        getVisualState,
        shouldShowProactivePopup,
        markWindowShown,
        solveProblem,
        formatMins,
        getGuardianState,
        setGuardianEnabled,
        sendTestGuardianNotification,
        evaluateGuardianTick
    };
})();
