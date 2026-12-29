// ==========================================
// FOCUSFLOW STAGE ENGINE (stopwatch.js — v56)
// Normal & Strict Modes (Strict Pomo 50/10 • Strict Flow Min 60m Lock)
// Timed To-Do Task Credit (Auto-logs Study Minutes to Armed Task via Focus ▶)
// Biku Co-Pilot Integration (launchFromBiku • Custom Sprint Durations)
// Tab-Safe Overlay Boot • 6-Stage Home Badge Sync • 4 Study Worlds
// ==========================================
(function () {
    const TWO_HOURS = 7200;
    const STRICT_POMO_FOCUS_SEC = 50 * 60;
    const STRICT_POMO_BREAK_SEC = 10 * 60;
    const STRICT_FLOW_MIN_SEC = 60 * 60;

    const WORLDS = {
        boy: {
            name: "Lone Boy",
            stages: [
                { short: "0–2h • Dawn",     title: "0–2h • Golden Meadow Dawn",    ambience: "dawn" },
                { short: "2–4h • Lakeside", title: "2–4h • Crimson Lakeside",      ambience: "lakeside" },
                { short: "4–6h • Rain",     title: "4–6h • Rainy Indigo Twilight", ambience: "rain" },
                { short: "6h+ • Aurora",    title: "6h+ • Starry Aurora Midnight", ambience: "midnight" }
            ]
        },
        train: {
            name: "Pixel Express",
            stages: [
                { short: "0–2h • Coast",    title: "0–2h • Sunlit Coastal Viaduct", ambience: "dawn" },
                { short: "2–4h • Sakura",   title: "2–4h • Sakura Sunset Valley",   ambience: "lakeside" },
                { short: "4–6h • Neon",     title: "4–6h • Neon Rain Metropolis",   ambience: "rain" },
                { short: "6h+ • Sky-Rail",  title: "6h+ • Starlight Sky-Rail",      ambience: "midnight" }
            ]
        },
        observatory: {
            name: "Observatory",
            stages: [
                { short: "0–2h • Terrace",  title: "0–2h • Sunlit Windmill Terrace", ambience: "dawn" },
                { short: "2–4h • Lanterns", title: "2–4h • Floating Lantern Dusk",   ambience: "lakeside" },
                { short: "4–6h • Arcane",   title: "4–6h • Rainy Arcane Tower",      ambience: "rain" },
                { short: "6h+ • Meteors",   title: "6h+ • Celestial Meteor Watch",   ambience: "midnight" }
            ]
        },
        custom: {
            name: "Custom Clips",
            stages: [
                { short: "0–2h • Clip 1", title: "0–2h • Custom Clip 1", ambience: "dawn" },
                { short: "2–4h • Clip 2", title: "2–4h • Custom Clip 2", ambience: "lakeside" },
                { short: "4–6h • Clip 3", title: "4–6h • Custom Clip 3", ambience: "rain" },
                { short: "6h+ • Clip 4",  title: "6h+ • Custom Clip 4",  ambience: "midnight" }
            ]
        }
    };

    const MILESTONE_TRACK_NAMES = {
        dawn: "Dawn Breeze (0–2h)",
        lakeside: "Lakeside (2–4h)",
        rain: "Rainfall (4–6h)",
        midnight: "Midnight (6h+)"
    };

    const MILESTONE_TRACK_SHORT = {
        dawn: "Dawn",
        lakeside: "Lakeside",
        rain: "Rain",
        midnight: "Midnight"
    };

    const HOME_STAGE_LABELS = [
        "0–2h STAGE",
        "2–4h STAGE",
        "4–6h STAGE",
        "6–8h STAGE",
        "8–10h STAGE",
        "10–12h+ STAGE"
    ];

    const SVG_PLAY = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>`;
    const SVG_PAUSE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
    const SVG_EXPAND = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
    const SVG_RESET = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>`;
    const SVG_VOL_ON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
    const SVG_VOL_OFF = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;

    const isHomePage = Boolean(document.getElementById("launchpad-card"));

    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) { return fallback; }
    }

    function writeJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function pad2(n) { return String(Math.floor(Math.max(0, n))).padStart(2, "0"); }

    function formatHMS(totalSec) {
        const s = Math.max(0, Math.floor(totalSec));
        return `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor((s % 3600) / 60))}:${pad2(s % 60)}`;
    }

    function formatMS(totalSec) {
        const s = Math.max(0, Math.floor(totalSec));
        return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
    }

    function formatDurationLabel(mins) {
        const m = Math.max(0, Math.floor(mins));
        const h = Math.floor(m / 60);
        const rem = m % 60;
        if (h === 0) return `${rem}m`;
        if (rem === 0) return `${h}h`;
        return `${h}h ${pad2(rem)}m`;
    }

    function todayKey() {
        if (typeof getLocalDateKey === "function") return getLocalDateKey();
        const d = new Date();
        return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }

    function getSettingsSafe() {
        if (typeof settings !== "undefined" && settings) return settings;
        return Object.assign({ focus: 25, short: 5, long: 15, sound: true, autoStart: false }, readJSON("ff_settings", {}));
    }

    function getLabelsList() {
        if (typeof sessionLabels !== "undefined" && Array.isArray(sessionLabels) && sessionLabels.length) return sessionLabels;
        return readJSON("ff_custom_labels", ["Study", "Coding", "Reading", "Work", "General"]);
    }

    function getDailyGoalMins() {
        if (typeof dailyGoalMins !== "undefined" && dailyGoalMins > 0) return dailyGoalMins;
        return Math.min(960, Math.max(10, parseInt(localStorage.getItem("ff_daily_goal") || "360", 10) || 360));
    }

    function setDailyGoalMins(newMins) {
        const val = Math.min(960, Math.max(10, parseInt(newMins, 10) || 360));
        localStorage.setItem("ff_daily_goal", String(val));
        if (typeof window.FocusFlowSetDailyGoal === "function") window.FocusFlowSetDailyGoal(val);
        syncAllUI();
    }

    const cfgInit = getSettingsSafe();
    let engine = Object.assign({
        mode: "pomodoro",
        strictMode: false,
        pomoPhase: "focus",
        pomoRemaining: cfgInit.focus * 60,
        pomoRunning: false,
        pomoLocked: false,
        pomoEndTime: null,
        customFocusMins: null,
        flowRunning: false,
        flowStartedAt: null,
        flowAccumSec: 0,
        label: getLabelsList()[0] || "Study",
        task: "",
        taskId: null,
        visualMode: "boy",
        ambienceMuted: false,
        ambienceVolume: 0.45,
        hudCompact: false,
        overlayOpen: false,
        pillPos: null
    }, readJSON("ff_unified_engine", {}));

    engine.strictMode = Boolean(engine.strictMode);
    if (engine.ambienceMode === "off") engine.ambienceMuted = true;
    delete engine.ambienceMode;

    if (!WORLDS[engine.visualMode]) engine.visualMode = "boy";
    if (!getLabelsList().includes(engine.label)) engine.label = getLabelsList()[0] || "Study";

    let previewStageOverride = null;
    let isDraggingPill = false;
    let openDrawer = null;
    let lastCustomStageLoaded = -1;
    let customVideoReady = false;
    let celebPausedClock = null;

    function saveEngine() { writeJSON("ff_unified_engine", engine); }

    function getPhaseFullSec(phase) {
        if (engine.strictMode) {
            return phase === "focus" ? STRICT_POMO_FOCUS_SEC : STRICT_POMO_BREAK_SEC;
        }
        const cfg = getSettingsSafe();
        if (phase === "short") return (Number(cfg.short) || 5) * 60;
        if (phase === "long") return (Number(cfg.long) || 15) * 60;
        if (engine.customFocusMins) return Math.max(1, Number(engine.customFocusMins)) * 60;
        return (Number(cfg.focus) || 25) * 60;
    }

    function getFlowElapsedSec() {
        let total = Math.max(0, Number(engine.flowAccumSec) || 0);
        if (engine.flowRunning && engine.flowStartedAt) {
            total += Math.max(0, Math.floor((Date.now() - engine.flowStartedAt) / 1000));
        }
        return total;
    }

    function getPomoRemainingSec() {
        if (engine.pomoRunning && engine.pomoEndTime) {
            return Math.max(0, Math.ceil((engine.pomoEndTime - Date.now()) / 1000));
        }
        return Math.max(0, Math.floor(Number(engine.pomoRemaining) || 0));
    }

    function isAnySessionLocked() {
        return Boolean(engine.pomoRunning || engine.pomoLocked || engine.flowRunning || getFlowElapsedSec() > 0);
    }

    function isStrictScreenLocked() {
        if (!engine.strictMode) return false;
        if (engine.mode === "pomodoro") {
            return Boolean(engine.pomoRunning || engine.pomoLocked);
        }
        return Boolean((engine.flowRunning || getFlowElapsedSec() > 0) && getFlowElapsedSec() < STRICT_FLOW_MIN_SEC);
    }

    function haltZenClockForStudy() {
        try {
            const zt = readJSON("ff_zen_timer_v1", null);
            if (zt && (zt.running || zt.started)) {
                zt.running = false;
                zt.started = false;
                zt.endTime = null;
                writeJSON("ff_zen_timer_v1", zt);
            }
        } catch (e) {}
        try {
            if (window.FocusFlowSleepAudio && typeof window.FocusFlowSleepAudio.clearAll === "function") {
                window.FocusFlowSleepAudio.clearAll(0.2);
            }
        } catch (e) {}
    }

    function syncZeroDistractionState() {
        const running = Boolean(engine.pomoRunning || engine.flowRunning);
        document.body.classList.toggle("timer-running", running);
    }

    // Consume task armed from To-Do & Habits page via "Focus ▶" (Home page only)
    if (isHomePage) {
        (function consumeArmedTodoTask() {
            const armed = readJSON("ff_armed_focus_task", null);
            if (!armed || !armed.title) return;
            try { localStorage.removeItem("ff_armed_focus_task"); } catch (e) {}
            if (isAnySessionLocked()) return;
            engine.taskId = armed.taskId != null ? armed.taskId : null;
            engine.task = String(armed.title).slice(0, 80);
            if (armed.label && getLabelsList().includes(armed.label)) {
                engine.label = armed.label;
            }
            saveEngine();
            const msg = document.getElementById("launch-status-msg");
            if (msg) {
                const estTag = armed.estMins > 0 ? ` (${formatDurationLabel(armed.estMins)} est.)` : "";
                msg.textContent = `Armed from To-Do: ${engine.task}${estTag}`;
                setTimeout(() => { msg.textContent = ""; }, 4500);
            }
        })();
    }

    // Credit completed study minutes back to the armed To-Do task
    function creditTaskLoggedMinutes(taskId, mins) {
        if (taskId == null || mins < 1) return;
        try {
            const list = readJSON("ff_todo_tasks_v1", []);
            if (!Array.isArray(list) || !list.length) return;
            const target = list.find((t) => t && String(t.id) === String(taskId));
            if (!target) return;
            target.loggedMins = Math.max(0, parseInt(target.loggedMins, 10) || 0) + mins;
            if (window.FocusFlowCloud && typeof window.FocusFlowCloud.saveField === "function") {
                window.FocusFlowCloud.saveField("todo_tasks", list);
            } else {
                writeJSON("ff_todo_tasks_v1", list);
            }
        } catch (e) {}
    }

    function getTodayLoggedSec() {
        const logs = (typeof historyLog !== "undefined" && Array.isArray(historyLog)) ? historyLog : readJSON("ff_history", []);
        const tk = todayKey();
        let mins = 0;
        for (let i = 0; i < logs.length; i++) {
            if (logs[i] && logs[i].date === tk) mins += Number(logs[i].minutes) || 0;
        }
        return mins * 60;
    }

    function getDailyMasterSec() {
        let total = getTodayLoggedSec() + getFlowElapsedSec();
        if (engine.pomoPhase === "focus" && (engine.pomoRunning || engine.pomoLocked)) {
            total += Math.max(0, getPhaseFullSec("focus") - getPomoRemainingSec());
        }
        return total;
    }

    function getAutoStageIndex() {
        return Math.min(3, Math.floor(getDailyMasterSec() / TWO_HOURS));
    }

    function getCurrentStageIndex() {
        if (isAnySessionLocked()) {
            previewStageOverride = null;
            return getAutoStageIndex();
        }
        if (previewStageOverride !== null) return ((previewStageOverride % 4) + 4) % 4;
        return getAutoStageIndex();
    }

    function getActiveSessionInfo() {
        const strictLocked = isStrictScreenLocked();
        if (engine.mode === "flow") {
            const sec = getFlowElapsedSec();
            const remLockMin = Math.max(1, Math.ceil((STRICT_FLOW_MIN_SEC - sec) / 60));
            return {
                mode: "flow",
                running: engine.flowRunning,
                started: sec > 0 || engine.flowRunning,
                sec,
                clockText: formatHMS(sec),
                statusText: strictLocked
                    ? `STRICT FLOW LOCKED • ${remLockMin}M LEFT`
                    : (engine.flowRunning ? "FLOWING" : (sec > 0 ? "PAUSED" : (engine.strictMode ? "STRICT FLOW • MIN 1H" : "READY TO FLOW"))),
                primaryBtnText: strictLocked
                    ? "Strict Locked 🔒"
                    : (engine.flowRunning ? "Pause" : (sec > 0 ? "Resume" : "Start"))
            };
        }
        const rem = getPomoRemainingSec();
        const phaseName = engine.pomoPhase === "focus" ? "FOCUS" : (engine.pomoPhase === "long" ? "LONG BREAK" : "SHORT BREAK");
        return {
            mode: "pomodoro",
            running: engine.pomoRunning,
            started: engine.pomoLocked || engine.pomoRunning,
            sec: rem,
            clockText: formatMS(rem),
            statusText: strictLocked
                ? `STRICT ${phaseName} LOCKED`
                : (engine.pomoRunning ? `${phaseName} ACTIVE` : (engine.pomoLocked ? "PAUSED" : (engine.strictMode ? `STRICT • 50M / 10M` : `READY • ${phaseName}`))),
            primaryBtnText: strictLocked
                ? "Strict Locked 🔒"
                : (engine.pomoRunning ? "Pause" : (engine.pomoLocked ? "Resume" : "Start"))
        };
    }

    function syncStageAudio(allowUnlock) {
        if (!window.FocusFlowAudio) return;
        const info = getActiveSessionInfo();
        const shouldPlay = engine.overlayOpen && !engine.ambienceMuted;
        if (!shouldPlay) {
            window.FocusFlowAudio.stop();
            return;
        }
        const stIdx = getCurrentStageIndex();
        const worldObj = WORLDS[engine.visualMode] || WORLDS.boy;
        const targetTrack = worldObj.stages[stIdx].ambience;
        window.FocusFlowAudio.setTrack(targetTrack, engine.ambienceVolume * (info.running ? 1 : 0.48), Boolean(allowUnlock));
    }

    window.addEventListener("pagehide", () => {
        if (engine.overlayOpen && !isStrictScreenLocked()) {
            engine.overlayOpen = false;
            saveEngine();
        }
    });

    window.addEventListener("beforeunload", (e) => {
        if (isStrictScreenLocked()) {
            e.preventDefault();
            e.returnValue = "Strict Mode is active. Finish your study block before leaving.";
            return e.returnValue;
        }
    });

    window.addEventListener("popstate", () => {
        if (isStrictScreenLocked()) {
            try { history.pushState({ ffStrictLock: true }, "", window.location.href); } catch (e) {}
            if (!engine.overlayOpen) openStageOverlay();
        }
    });

    // ==========================================
    // INJECT STAGE, PILL & GOAL CELEBRATION
    // ==========================================
    function injectGlobalUI() {
        if (document.getElementById("ff-fullscreen-stage")) return;

        const stageEl = document.createElement("div");
        stageEl.id = "ff-fullscreen-stage";
        stageEl.className = "ff-stage-overlay hidden";
        stageEl.setAttribute("role", "dialog");
        stageEl.setAttribute("aria-modal", "true");
        stageEl.setAttribute("aria-label", "Study Theme Stage");
        stageEl.innerHTML = `
            <canvas id="ff-stage-canvas"></canvas>
            <video id="ff-custom-video" class="ff-custom-video hidden" autoplay loop muted playsinline></video>

            <div class="ff-stage-header-wrap">
                <div class="ff-stage-top">
                    <button type="button" id="ff-stage-back" class="ff-stage-btn">← Back</button>
                    <div class="ff-stage-progress-box">
                        <div class="ff-stage-progress-top">
                            <span id="ff-stage-master" class="ff-hud-master">TODAY 00:00:00</span>
                            <span id="ff-stage-next-ms" class="ff-hud-next">NEXT 2H</span>
                        </div>
                        <div class="ff-ms-track"><div id="ff-ms-fill" class="ff-ms-fill" style="width: 0%;"></div></div>
                    </div>
                    <div class="ff-stage-top-actions">
                        <button type="button" id="ff-stage-mute" class="ff-stage-btn ff-icon-only" title="Mute or Unmute Soundscape" aria-label="Toggle Soundscape">${SVG_VOL_ON}</button>
                        <button type="button" id="ff-stage-fs" class="ff-stage-btn ff-icon-only" title="Fullscreen" aria-label="Fullscreen">${SVG_EXPAND}</button>
                    </div>
                </div>

                <div class="ff-stage-milestone-bar">
                    <button type="button" id="ff-stage-prev" class="ff-ms-arrow" aria-label="Preview Previous Milestone">◀</button>
                    <button type="button" id="ff-stage-badge" class="ff-ms-badge" title="Live 2-hour milestone">0–2h • Dawn</button>
                    <button type="button" id="ff-stage-next" class="ff-ms-arrow" aria-label="Preview Next Milestone">▶</button>
                </div>
            </div>

            <div class="ff-stage-hud" id="ff-stage-hud">
                <div class="ff-hud-collapse-bar">
                    <span class="ff-hud-mini-label"><span id="ff-stage-label-dot" class="ff-stage-dot"></span><span id="ff-stage-label-text">Study</span></span>
                    <button type="button" id="ff-hud-collapse-btn" class="ff-collapse-btn" aria-expanded="true">Fold ⌄</button>
                </div>

                <div class="ff-hud-collapsible-body" id="ff-hud-collapsible-body">
                    <div class="ff-stage-mode-row" id="ff-stage-mode-row" role="tablist" aria-label="Stage Clock Mode">
                        <button type="button" class="ff-stage-mode-btn active" data-stage-mode="pomodoro">Pomodoro</button>
                        <button type="button" class="ff-stage-mode-btn" data-stage-mode="flow">Focus Flow</button>
                    </div>

                    <div id="ff-pomo-shifts" class="ff-pomo-shifts" role="group" aria-label="Pomodoro Shifts">
                        <button type="button" class="ff-shift-btn active" data-shift="focus">Focus</button>
                        <button type="button" class="ff-shift-btn" data-shift="short">Short Break</button>
                        <button type="button" class="ff-shift-btn" data-shift="long">Long Break</button>
                    </div>

                    <div id="ff-stage-clock" class="ff-stage-clock">25:00</div>
                    <div id="ff-stage-status" class="ff-stage-status">READY • FOCUS</div>

                    <div id="ff-stage-actions" class="ff-stage-actions is-pomo">
                        <button type="button" id="ff-stage-toggle" class="btn-primary ff-act-btn">Start</button>
                        <button type="button" id="ff-stage-finish" class="btn-secondary ff-act-btn" disabled>Finish &amp; Save</button>
                        <button type="button" id="ff-stage-reset" class="ff-stage-btn ff-reset-icon-btn" title="Reset Session" aria-label="Reset Session">${SVG_RESET}</button>
                    </div>

                    <div class="ff-stage-dock">
                        <button type="button" id="ff-dock-ambience" class="ff-dock-btn">Audio: Dawn (Synced)</button>
                        <button type="button" id="ff-dock-scene" class="ff-dock-btn">World: Lone Boy</button>
                    </div>

                    <div id="ff-drawer-ambience" class="ff-stage-drawer hidden">
                        <div class="ff-audio-sync-row">
                            <span id="ff-audio-sync-label" class="ff-audio-sync-label">Milestone Sync: Dawn Breeze (0–2h)</span>
                            <button type="button" id="ff-drawer-mute-btn" class="ff-drawer-pill">Mute</button>
                        </div>
                        <div class="ff-drawer-vol">
                            <span>Vol</span>
                            <input type="range" id="ff-stage-amb-vol" min="0" max="100" value="45" aria-label="Soundscape Volume">
                            <span id="ff-stage-vol-pct">45%</span>
                        </div>
                        <p class="ff-custom-hint">Soundscape automatically transitions every 2 hours (0–2h • 2–4h • 4–6h • 6h+).</p>
                    </div>

                    <div id="ff-drawer-scene" class="ff-stage-drawer hidden">
                        <div class="ff-drawer-pills" id="ff-stage-scene-pills">
                            <button type="button" class="ff-drawer-pill active" data-sc="boy">Lone Boy</button>
                            <button type="button" class="ff-drawer-pill" data-sc="train">Pixel Express</button>
                            <button type="button" class="ff-drawer-pill" data-sc="observatory">Observatory</button>
                            <button type="button" class="ff-drawer-pill" data-sc="custom">Custom Clips</button>
                        </div>
                        <p id="ff-custom-hint" class="ff-custom-hint hidden">Place loops in scenes/stage-1.mp4 to stage-4.mp4 (stays on active world if missing).</p>
                    </div>
                </div>

                <div class="ff-hud-folded-row hidden" id="ff-hud-folded-row">
                    <strong id="ff-folded-clock" class="ff-folded-clock">25:00</strong>
                    <button type="button" id="ff-folded-toggle" class="btn-primary ff-folded-btn">Start</button>
                    <button type="button" id="ff-hud-expand-btn" class="ff-collapse-btn">Expand ⌃</button>
                </div>
            </div>
        `;

        const pillEl = document.createElement("div");
        pillEl.id = "ff-floating-pill";
        pillEl.className = "ff-floating-pill hidden";
        pillEl.innerHTML = `
            <span class="ff-pill-dot" id="ff-pill-dot"></span>
            <div class="ff-pill-main">
                <span class="ff-pill-tag" id="ff-pill-tag">POMO</span>
                <strong class="ff-pill-time" id="ff-pill-time">25:00</strong>
            </div>
            <button type="button" id="ff-pill-toggle" class="ff-pill-btn" aria-label="Pause or Resume">${SVG_PAUSE}</button>
            <button type="button" id="ff-pill-expand" class="ff-pill-btn" aria-label="Open Study Theme Stage">${SVG_EXPAND}</button>
        `;

        const celebEl = document.createElement("div");
        celebEl.id = "ff-goal-celebration";
        celebEl.className = "ff-celeb-overlay hidden";
        celebEl.innerHTML = `
            <canvas id="ff-celeb-canvas"></canvas>
            <div class="ff-celeb-card">
                <div class="ff-celeb-trophy" aria-hidden="true">
                    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                </div>
                <span class="ff-celeb-kicker">DAILY TARGET REACHED</span>
                <h2 id="ff-celeb-title" class="ff-celeb-title">6H GOAL COMPLETE</h2>
                <p id="ff-celeb-sub" class="ff-celeb-sub">You have completed your study target for today.</p>
                <div class="ff-celeb-stats">
                    <div class="ff-celeb-stat"><span>TODAY</span><strong id="ff-celeb-total">06:00:00</strong></div>
                    <div class="ff-celeb-stat"><span>STREAK</span><strong id="ff-celeb-streak">1d</strong></div>
                </div>
                <div class="ff-celeb-actions">
                    <button type="button" id="ff-celeb-keep" class="btn-primary">Continue Studying</button>
                    <button type="button" id="ff-celeb-done" class="btn-secondary">Save &amp; Finish</button>
                </div>
            </div>
        `;

        document.body.appendChild(stageEl);
        document.body.appendChild(pillEl);
        document.body.appendChild(celebEl);
    }

    injectGlobalUI();

    const stageOverlay = document.getElementById("ff-fullscreen-stage");
    const stageCanvas = document.getElementById("ff-stage-canvas");
    const stageCtx = stageCanvas.getContext("2d");
    const customVideoEl = document.getElementById("ff-custom-video");

    const floatingPill = document.getElementById("ff-floating-pill");
    const pillDot = document.getElementById("ff-pill-dot");
    const pillTag = document.getElementById("ff-pill-tag");
    const pillTime = document.getElementById("ff-pill-time");
    const pillToggleBtn = document.getElementById("ff-pill-toggle");
    const pillExpandBtn = document.getElementById("ff-pill-expand");

    const celebOverlay = document.getElementById("ff-goal-celebration");
    const celebCanvas = document.getElementById("ff-celeb-canvas");
    const celebCtx = celebCanvas.getContext("2d");

    function clampPillPosition(x, y) {
        const margin = 10;
        const rect = floatingPill.getBoundingClientRect();
        const pw = rect.width || 196;
        const ph = rect.height || 52;
        return {
            x: Math.min(Math.max(margin, window.innerWidth - pw - margin), Math.max(margin, x)),
            y: Math.min(Math.max(margin, window.innerHeight - ph - margin), Math.max(margin, y))
        };
    }

    function applyPillPosition() {
        if (isDraggingPill) return;
        if (!engine.pillPos) {
            floatingPill.style.left = `${Math.max(10, window.innerWidth - 216)}px`;
            floatingPill.style.top = `${Math.max(10, window.innerHeight - 78)}px`;
            return;
        }
        const c = clampPillPosition(engine.pillPos.x, engine.pillPos.y);
        floatingPill.style.left = `${c.x}px`;
        floatingPill.style.top = `${c.y}px`;
    }

    (function setupPillDragging() {
        let moved = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
        floatingPill.addEventListener("pointerdown", (e) => {
            if (e.target.closest("button")) return;
            isDraggingPill = true; moved = false;
            startX = e.clientX; startY = e.clientY;
            const rect = floatingPill.getBoundingClientRect();
            origLeft = rect.left; origTop = rect.top;
            floatingPill.setPointerCapture(e.pointerId);
            floatingPill.classList.add("is-dragging");
        });
        floatingPill.addEventListener("pointermove", (e) => {
            if (!isDraggingPill) return;
            const dx = e.clientX - startX, dy = e.clientY - startY;
            if (Math.hypot(dx, dy) > 6) moved = true;
            if (!moved) return;
            const c = clampPillPosition(origLeft + dx, origTop + dy);
            floatingPill.style.left = `${c.x}px`;
            floatingPill.style.top = `${c.y}px`;
        });
        function endDrag(e) {
            if (!isDraggingPill) return;
            isDraggingPill = false;
            floatingPill.classList.remove("is-dragging");
            try { floatingPill.releasePointerCapture(e.pointerId); } catch (err) {}
            if (moved) {
                const rect = floatingPill.getBoundingClientRect();
                engine.pillPos = { x: Math.round(rect.left), y: Math.round(rect.top) };
                saveEngine();
            } else {
                openStageOverlay();
            }
        }
        floatingPill.addEventListener("pointerup", endDrag);
        floatingPill.addEventListener("pointercancel", endDrag);
        window.addEventListener("resize", () => {
            if (!floatingPill.classList.contains("hidden")) applyPillPosition();
        });
    })();

    // ==========================================
    // PARALLAX ENGINE + MULTI-STOP LIGHTING + DETAILED OBSERVATORY
    // ==========================================
    let animRaf = null, animTime = 0, worldDist = 0, walkFactor = 0, walkPhase = 0, drawerLift = 0, lastFrameTs = 0;
    let renderedStageIdx = getCurrentStageIndex();
    let pendingStageIdx = renderedStageIdx;
    let transitionPhase = "none";
    let transitionAlpha = 0;

    const stars = Array.from({ length: 140 }, (_, i) => ({
        x: Math.random(), y: Math.random() * 0.56, r: 0.75 + (i % 4) * 0.45,
        phase: Math.random() * Math.PI * 2, tint: i % 5 === 0 ? "#ffe5b4" : (i % 7 === 0 ? "#a8dadc" : "#ffffff")
    }));
    const birds = Array.from({ length: 6 }, (_, i) => ({
        x: 0.1 + i * 0.14, y: 0.16 + (i % 3) * 0.055, speed: 0.024 + (i % 3) * 0.008, flap: i * 1.1, scale: 0.75 + (i % 3) * 0.2
    }));
    const rainLayers = [
        Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), sp: 0.52 + Math.random() * 0.2, len: 14, a: 0.22, w: 1.0 })),
        Array.from({ length: 68 }, () => ({ x: Math.random(), y: Math.random(), sp: 0.85 + Math.random() * 0.25, len: 23, a: 0.42, w: 1.35 })),
        Array.from({ length: 38 }, () => ({ x: Math.random(), y: Math.random(), sp: 1.22 + Math.random() * 0.32, len: 30, a: 0.65, w: 1.75 }))
    ];
    const splashes = Array.from({ length: 18 }, (_, i) => ({ x: (i * 0.058 + 0.02) % 1, phase: i * 0.37 }));
    const petals = Array.from({ length: 38 }, (_, i) => ({
        x: Math.random(), y: Math.random(), spX: 0.07 + Math.random() * 0.07, spY: 0.04 + Math.random() * 0.05, size: 3 + (i % 3) * 1.1, phase: Math.random() * Math.PI * 2
    }));
    const lanterns = Array.from({ length: 20 }, (_, i) => ({
        x: 0.06 + ((i * 0.19) % 0.88), y: Math.random(), sp: 0.018 + (i % 4) * 0.007, size: 5 + (i % 3) * 2.2, phase: i * 1.3
    }));

    const meadowGrass = Array.from({ length: 88 }, (_, i) => {
        const yFrac = 0.07 + Math.pow((i + 0.5) / 88, 1.12) * 0.80;
        return {
            x: ((i * 0.6180339887) % 1),
            yFrac,
            tall: (6.5 + (i % 5) * 2.0) * (0.65 + yFrac * 0.80),
            phase: i * 0.73
        };
    });

    const wildflowers = Array.from({ length: 94 }, (_, i) => {
        const yFrac = 0.09 + Math.pow((i + 0.35) / 94, 1.10) * 0.78;
        return {
            x: ((i * 0.3819660113 + 0.07) % 1),
            yFrac,
            hue: i % 4,
            phase: i * 0.91,
            scale: 0.62 + yFrac * 0.80,
            tall: (8 + (i % 4) * 2.8) * (0.65 + yFrac * 0.72)
        };
    });

    const groundPebbles = Array.from({ length: 32 }, (_, i) => ({
        x: (i * 0.037 + 0.01) % 1,
        yFrac: 0.08 + ((i * 19) % 75) / 100,
        w: 2.5 + (i % 4) * 1.8
    }));

    const subObservatories = [
        { xRatio: 0.13, yShift: 22, scale: 0.58, hillW: 0.17, hasScope: false },
        { xRatio: 0.84, yShift: 28, scale: 0.66, hillW: 0.20, hasScope: true },
        { xRatio: 0.94, yShift: 14, scale: 0.46, hillW: 0.15, hasScope: false }
    ];

    function drawSoftGlow(ctx, cx, cy, r, rgb, peakAlpha) {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0.00, `rgba(${rgb}, ${peakAlpha})`);
        g.addColorStop(0.22, `rgba(${rgb}, ${(peakAlpha * 0.58).toFixed(3)})`);
        g.addColorStop(0.50, `rgba(${rgb}, ${(peakAlpha * 0.22).toFixed(3)})`);
        g.addColorStop(0.78, `rgba(${rgb}, ${(peakAlpha * 0.06).toFixed(3)})`);
        g.addColorStop(1.00, `rgba(${rgb}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawTrueCrescent(ctx, cx, cy, r, col) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.24);
        drawSoftGlow(ctx, 0, 0, r * 3.4, "230, 244, 255", 0.34);

        const a0 = 0.32 * Math.PI, a1 = 1.68 * Math.PI;
        ctx.fillStyle = col || "#f6f9ff";
        ctx.beginPath();
        ctx.arc(0, 0, r, a0, a1, false);
        ctx.quadraticCurveTo(-r * 1.28, 0, r * Math.cos(a0), r * Math.sin(a0));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function drawRidge(ctx, w, baseY, amp, freq, offset, col, fillBottomY) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(0, fillBottomY);
        const step = Math.max(12, Math.floor(w / 48));
        for (let x = 0; x <= w + step; x += step) {
            const nx = (x + offset) * freq;
            const y = baseY - (Math.sin(nx) * 0.55 + Math.sin(nx * 2.1 + 1.4) * 0.3 + Math.cos(nx * 0.65) * 0.15) * amp;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(w, fillBottomY);
        ctx.closePath();
        ctx.fill();
    }

    function drawPineTreeline(ctx, w, baseY, offset, col, scale) {
        ctx.fillStyle = col;
        const spacing = 22 * scale;
        const startIdx = Math.floor(offset / spacing) - 2;
        const count = Math.ceil(w / spacing) + 5;
        for (let i = startIdx; i < startIdx + count; i++) {
            const x = i * spacing - offset;
            const hSeed = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
            const th = (22 + hSeed * 24) * scale;
            const tw = (10 + hSeed * 7) * scale;
            ctx.beginPath();
            ctx.moveTo(x, baseY - th);
            ctx.lineTo(x - tw * 0.55, baseY);
            ctx.lineTo(x + tw * 0.55, baseY);
            ctx.closePath();
            ctx.fill();
        }
    }

    function drawRainDrops(ctx, w, maxY, t, dpr) {
        rainLayers.forEach((layer) => {
            ctx.strokeStyle = "#d8f3ff";
            layer.forEach((r) => {
                const ry = ((r.y + t * r.sp) % 1.12 - 0.06) * (maxY + 42 * dpr);
                const rx = ((r.x - t * r.sp * 0.24 + 10) % 1) * w;
                ctx.globalAlpha = r.a;
                ctx.lineWidth = r.w * dpr;
                ctx.beginPath();
                ctx.moveTo(rx, ry);
                ctx.lineTo(rx - r.len * 0.24 * dpr, ry + r.len * dpr);
                ctx.stroke();
            });
        });
        ctx.globalAlpha = 1;
    }

    function drawStarsAndAurora(ctx, w, h, groundY, t, dpr, auroraBoost) {
        stars.forEach((s) => {
            const tw = 0.36 + 0.64 * Math.abs(Math.sin(t * 1.9 + s.phase));
            ctx.fillStyle = s.tint;
            ctx.globalAlpha = tw;
            ctx.beginPath();
            ctx.arc(s.x * w, s.y * h, s.r * dpr, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;

        if (auroraBoost > 0) {
            ctx.save();
            for (let ribbon = 0; ribbon < 2; ribbon++) {
                const baseY = groundY * (0.26 + ribbon * 0.15);
                const ag = ctx.createLinearGradient(0, baseY - 72 * dpr, 0, baseY + 60 * dpr);
                if (ribbon === 0) {
                    ag.addColorStop(0, "rgba(78, 242, 200, 0)");
                    ag.addColorStop(0.45, `rgba(78, 242, 200, ${(0.24 * auroraBoost).toFixed(2)})`);
                    ag.addColorStop(0.75, `rgba(105, 185, 255, ${(0.15 * auroraBoost).toFixed(2)})`);
                    ag.addColorStop(1, "rgba(168, 118, 255, 0)");
                } else {
                    ag.addColorStop(0, "rgba(168, 118, 255, 0)");
                    ag.addColorStop(0.5, `rgba(140, 218, 255, ${(0.20 * auroraBoost).toFixed(2)})`);
                    ag.addColorStop(1, "rgba(78, 242, 200, 0)");
                }
                ctx.fillStyle = ag;
                ctx.beginPath();
                ctx.moveTo(0, baseY + 62 * dpr);
                const step = Math.max(14, Math.floor(w / 32));
                for (let x = 0; x <= w + step; x += step) {
                    const wave = Math.sin(x * 0.0058 / dpr + t * (0.45 + ribbon * 0.18) + ribbon * 2) * 28 * dpr
                        + Math.cos(x * 0.01 / dpr - t * 0.3) * 12 * dpr;
                    ctx.lineTo(x, baseY + wave - 38 * dpr);
                }
                ctx.lineTo(w, baseY + 62 * dpr);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        }

        const shoot = t % 7.5;
        if (shoot < 0.72) {
            const f = shoot / 0.72;
            const sx = w * (0.16 + f * 0.56), sy = groundY * (0.14 + f * 0.28);
            const sg = ctx.createLinearGradient(sx, sy, sx - 68 * dpr, sy - 24 * dpr);
            sg.addColorStop(0, "rgba(255,255,255,0.95)");
            sg.addColorStop(1, "rgba(255,255,255,0)");
            ctx.strokeStyle = sg;
            ctx.lineWidth = 1.9 * dpr;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx - 68 * dpr, sy - 24 * dpr);
            ctx.stroke();
        }
    }

    function drawBoyScenery(ctx, w, h, groundY, stageIdx, t, dist) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));
        if (stageIdx === 0) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#1d2d50"); sky.addColorStop(0.38, "#6f4e7c"); sky.addColorStop(0.72, "#e07a5f"); sky.addColorStop(1, "#ffdfa8");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

            const sunX = w * 0.68, sunY = groundY * 0.56, sunR = Math.min(w, h) * 0.062;
            drawSoftGlow(ctx, sunX, sunY, sunR * 5.6, "255, 224, 155", 0.55);
            drawSoftGlow(ctx, sunX, sunY, sunR * 2.4, "255, 248, 220", 0.85);
            ctx.fillStyle = "#fff8dc"; ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2); ctx.fill();

            ctx.strokeStyle = "rgba(42, 30, 52, 0.65)"; ctx.lineWidth = 1.6 * dpr;
            birds.forEach((b) => {
                const bx = ((b.x - t * b.speed + 10) % 1.2 - 0.1) * w;
                const by = b.y * groundY + Math.sin(t * 2 + b.flap) * 6 * dpr;
                const wing = Math.sin(t * 6.5 + b.flap) * 4 * dpr * b.scale, span = 7 * dpr * b.scale;
                ctx.beginPath(); ctx.moveTo(bx - span, by - wing); ctx.quadraticCurveTo(bx - span * 0.4, by - 3 * dpr, bx, by); ctx.quadraticCurveTo(bx + span * 0.4, by - 3 * dpr, bx + span, by - wing); ctx.stroke();
            });

            drawRidge(ctx, w, groundY * 0.84, h * 0.08, 0.0032 / dpr, dist * 0.12, "#7f5b78", groundY + 10);
            drawRidge(ctx, w, groundY * 0.93, h * 0.055, 0.0048 / dpr, dist * 0.28, "#3e3c56", groundY + 10);
        } else if (stageIdx === 1) {
            const lakeTop = groundY * 0.74;
            const sky = ctx.createLinearGradient(0, 0, 0, lakeTop);
            sky.addColorStop(0, "#16112e"); sky.addColorStop(0.36, "#5c254d"); sky.addColorStop(0.74, "#c94f4c"); sky.addColorStop(1, "#f7a960");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, lakeTop);

            const sunX = w * 0.5, sunY = lakeTop - Math.min(w, h) * 0.02, sunR = Math.min(w, h) * 0.07;
            drawSoftGlow(ctx, sunX, sunY, sunR * 4.8, "255, 198, 128", 0.52);

            ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, lakeTop); ctx.clip();
            ctx.fillStyle = "#ffe5a3"; ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2); ctx.fill();
            ctx.restore();

            drawRidge(ctx, w, lakeTop, h * 0.06, 0.0036 / dpr, dist * 0.1, "#331a38", lakeTop + 4);
            drawPineTreeline(ctx, w, lakeTop + 2, dist * 0.22, "#1c1229", dpr * 0.85);

            const lakeGrad = ctx.createLinearGradient(0, lakeTop, 0, groundY);
            lakeGrad.addColorStop(0, "#8f3b52"); lakeGrad.addColorStop(0.55, "#3a2140"); lakeGrad.addColorStop(1, "#1e162e");
            ctx.fillStyle = lakeGrad; ctx.fillRect(0, lakeTop, w, groundY - lakeTop);

            for (let i = 0; i < 14; i++) {
                const frac = i / 14;
                const ry = lakeTop + 4 * dpr + frac * (groundY - lakeTop - 8 * dpr);
                const rw = (sunR * 1.85) * (1 - frac * 0.45) + Math.sin(t * 2.8 + i * 1.3) * 14 * dpr;
                const rx = sunX - rw / 2 + Math.sin(t * 1.9 + i) * 6 * dpr;
                ctx.fillStyle = `rgba(255, 210, 128, ${(0.5 - frac * 0.3).toFixed(2)})`;
                ctx.fillRect(rx, ry, rw, 2.2 * dpr);
            }
        } else if (stageIdx === 2) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#080f1f"); sky.addColorStop(0.55, "#152542"); sky.addColorStop(1, "#263f63");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, groundY + 10);
            drawRidge(ctx, w, groundY * 0.88, h * 0.065, 0.0038 / dpr, dist * 0.14, "#111e36", groundY + 8);
            drawPineTreeline(ctx, w, groundY + 2, dist * 0.3, "#0c1629", dpr * 0.95);
        } else {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#040814"); sky.addColorStop(0.52, "#0a1730"); sky.addColorStop(1, "#132c47");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, groundY + 10);
            drawStarsAndAurora(ctx, w, h, groundY, t, dpr, 1.1);
            drawTrueCrescent(ctx, w * 0.78, groundY * 0.28, Math.min(w, h) * 0.038, "#f4f8ff");
            drawRidge(ctx, w, groundY * 0.86, h * 0.085, 0.0034 / dpr, dist * 0.12, "#0d1f36", groundY + 10);
            drawRidge(ctx, w, groundY * 0.94, h * 0.048, 0.0052 / dpr, dist * 0.26, "#081221", groundY + 10);
        }

        const gnd = ctx.createLinearGradient(0, groundY, 0, h);
        gnd.addColorStop(0, stageIdx === 0 ? "#283542" : "#1b2434");
        gnd.addColorStop(0.32, "#121a28");
        gnd.addColorStop(1, "#080c14");
        ctx.fillStyle = gnd; ctx.fillRect(0, groundY, w, h - groundY);

        ctx.fillStyle = "rgba(255, 255, 255, 0.065)";
        ctx.fillRect(0, groundY - 1 * dpr, w, 24 * dpr);
        ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
        ctx.fillRect(0, groundY + 23 * dpr, w, 2 * dpr);

        ctx.fillStyle = "rgba(210, 225, 240, 0.08)";
        groundPebbles.forEach((p) => {
            const px = ((p.x - dist * 0.0014) % 1 + 1) % 1 * w;
            const py = groundY + p.yFrac * (h - groundY) * 0.65;
            ctx.fillRect(px, py, p.w * dpr, 1.6 * dpr);
        });

        if (stageIdx === 1 || stageIdx === 2) {
            const lSpace = 235 * dpr, lOff = (dist * 0.85) % lSpace;
            const lampRgb = stageIdx === 2 ? "172, 226, 255" : "255, 212, 132";
            for (let lx = -lSpace; lx < w + lSpace; lx += lSpace) {
                const px = lx - lOff, postH = (stageIdx === 2 ? 86 : 68) * dpr;
                ctx.fillStyle = "#0b101b";
                ctx.fillRect(px - 2 * dpr, groundY - postH, 4 * dpr, postH);
                ctx.fillRect(px - 2 * dpr, groundY - postH, 16 * dpr, 3 * dpr);
                const bx = px + 13 * dpr, by = groundY - postH + 4 * dpr;
                drawSoftGlow(ctx, bx, by, 74 * dpr, lampRgb, 0.42);
                ctx.fillStyle = stageIdx === 2 ? "#e2f7ff" : "#fff2c6";
                ctx.beginPath(); ctx.arc(bx, by, 3.2 * dpr, 0, Math.PI * 2); ctx.fill();

                ctx.save();
                ctx.scale(1, 0.32);
                drawSoftGlow(ctx, bx, (groundY + 14 * dpr) / 0.32, 56 * dpr, lampRgb, stageIdx === 2 ? 0.30 : 0.20);
                ctx.restore();
            }
        }

        if (stageIdx === 2) {
            drawRainDrops(ctx, w, groundY, t, dpr);
            ctx.strokeStyle = "rgba(195, 236, 255, 0.5)"; ctx.lineWidth = 1.3 * dpr;
            splashes.forEach((s) => {
                const cyc = (t * 2.4 + s.phase) % 1;
                const sx = ((s.x - dist * 0.0008) % 1 + 1) % 1 * w;
                const sy = groundY + (4 + (s.phase * 14) % 18) * dpr;
                ctx.globalAlpha = (1 - cyc) * 0.62;
                ctx.beginPath(); ctx.ellipse(sx, sy, cyc * 8 * dpr, cyc * 2.8 * dpr, 0, 0, Math.PI * 2); ctx.stroke();
            });
            ctx.globalAlpha = 1;
        }
    }

    function drawWalkingBoy(ctx, w, groundY, stageIdx, t) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));
        const scale = Math.min(1.28, Math.max(0.92, (w / dpr) / 410)) * dpr;
        const bx = w * 0.34;
        const bob = Math.abs(Math.sin(walkPhase)) * 3.0 * scale * walkFactor;
        const breathe = Math.sin(t * 2.0) * 1.1 * scale * (1 - walkFactor);
        const by = groundY - bob;
        const strideA = Math.sin(walkPhase) * 0.5 * walkFactor, strideB = -strideA;
        const armSwing = Math.sin(walkPhase) * 0.36 * walkFactor, lean = 0.07 * walkFactor;
        const silCol = "#0a0e17";
        const rimCol = stageIdx === 0 ? "rgba(255, 224, 158, 0.56)" : stageIdx === 1 ? "rgba(255, 186, 118, 0.52)" : stageIdx === 2 ? "rgba(168, 224, 255, 0.48)" : "rgba(114, 242, 200, 0.48)";

        ctx.save();
        ctx.translate(bx, by);
        ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
        ctx.beginPath(); ctx.ellipse(0, 2 * scale, 19 * scale, 4.2 * scale, 0, 0, Math.PI * 2); ctx.fill();

        const hipY = -27 * scale, shoulderY = -53 * scale + breathe;
        function drawLeg(angle, isBack) {
            ctx.save(); ctx.translate(0, hipY); ctx.rotate(angle);
            ctx.strokeStyle = isBack ? "#172033" : silCol; ctx.lineWidth = 7.8 * scale; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 14 * scale); ctx.stroke();
            ctx.translate(0, 14 * scale); ctx.rotate(angle < 0 ? -angle * 0.5 : 0.06 * walkFactor);
            ctx.lineWidth = 6.5 * scale; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(2 * scale, 13 * scale); ctx.stroke(); ctx.restore();
        }
        drawLeg(strideB, true);

        ctx.save(); ctx.translate(-7 * scale, shoulderY + 3 * scale); ctx.rotate(lean);
        ctx.fillStyle = "#182236"; ctx.beginPath(); ctx.roundRect(-10 * scale, 0, 13 * scale, 22 * scale, 5 * scale); ctx.fill(); ctx.restore();

        ctx.save(); ctx.translate(0, shoulderY); ctx.rotate(lean);
        ctx.fillStyle = silCol; ctx.beginPath();
        ctx.moveTo(-8 * scale, 0); ctx.lineTo(8 * scale, 0); ctx.lineTo(11 * scale, 29 * scale); ctx.lineTo(-10 * scale, 29 * scale);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = rimCol; ctx.lineWidth = 1.4 * scale;
        ctx.beginPath(); ctx.moveTo(8 * scale, 1 * scale); ctx.lineTo(11 * scale, 28 * scale); ctx.stroke(); ctx.restore();

        drawLeg(strideA, false);

        const scarfCol = stageIdx === 0 ? "#c87358" : stageIdx === 1 ? "#d49664" : stageIdx === 2 ? "#6f9ec7" : "#649e96";
        ctx.save(); ctx.translate(-2 * scale, shoulderY + 2 * scale);
        ctx.strokeStyle = scarfCol; ctx.lineWidth = 3.8 * scale; ctx.lineCap = "round";
        const idleSway = Math.sin(t * 1.8) * 1.8 * scale;
        const cpX = (-6 * (1 - walkFactor) - 14 * walkFactor) * scale;
        const cpY = (9 * (1 - walkFactor) + 2.5 * walkFactor) * scale + idleSway * 0.6;
        const endX = (-4 * (1 - walkFactor) - 25 * walkFactor) * scale + idleSway;
        const endY = (17 * (1 - walkFactor) + 5 * walkFactor) * scale + Math.cos(t * 3.6) * 3.8 * scale * walkFactor;
        ctx.beginPath();
        ctx.moveTo(5 * scale, 0);
        ctx.quadraticCurveTo(1 * scale, 2.2 * scale, -1 * scale, 2.2 * scale);
        ctx.quadraticCurveTo(cpX, cpY, endX, endY);
        ctx.stroke(); ctx.restore();

        ctx.save(); ctx.translate(2 * scale * lean * 4, shoulderY - 9 * scale);
        ctx.fillStyle = silCol; ctx.beginPath(); ctx.arc(0, 0, 8.4 * scale, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = rimCol; ctx.lineWidth = 1.3 * scale;
        ctx.beginPath(); ctx.arc(0, 0, 8.2 * scale, -0.7, 0.7); ctx.stroke(); ctx.restore();

        if (stageIdx === 2) {
            ctx.save(); ctx.translate(2 * scale, shoulderY + 3 * scale);
            ctx.strokeStyle = silCol; ctx.lineWidth = 5.4 * scale; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(9 * scale, 7 * scale); ctx.lineTo(11 * scale, -2 * scale); ctx.stroke();
            const ux = 10 * scale, uy = -27 * scale;
            ctx.strokeStyle = "#24344d"; ctx.lineWidth = 2.4 * scale;
            ctx.beginPath(); ctx.moveTo(ux, 3 * scale); ctx.lineTo(ux - 4 * scale, uy); ctx.stroke();
            ctx.fillStyle = "#121d33"; ctx.strokeStyle = "rgba(182, 232, 255, 0.65)"; ctx.lineWidth = 1.6 * scale;
            ctx.beginPath(); ctx.arc(ux - 4 * scale, uy + 14 * scale, 29 * scale, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.restore();
        } else {
            ctx.save(); ctx.translate(1 * scale, shoulderY + 2 * scale); ctx.rotate(lean - armSwing);
            ctx.strokeStyle = silCol; ctx.lineWidth = 5.4 * scale; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 21 * scale); ctx.stroke(); ctx.restore();
        }
        ctx.restore();
    }

    function drawTrainWorld(ctx, w, h, groundY, stageIdx, t, dist) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));
        const speedDist = dist * 2.2;

        if (stageIdx === 0) {
            const seaY = groundY * 0.74;
            const sky = ctx.createLinearGradient(0, 0, 0, seaY);
            sky.addColorStop(0, "#1c6e8c"); sky.addColorStop(0.55, "#65b8d6"); sky.addColorStop(1, "#e8f7fa");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, seaY);
            drawSoftGlow(ctx, w * 0.76, seaY * 0.34, Math.min(w, h) * 0.22, "255, 248, 214", 0.72);
            drawRidge(ctx, w, seaY, h * 0.055, 0.003 / dpr, speedDist * 0.08, "#3e7b8c", seaY + 4);
            const sea = ctx.createLinearGradient(0, seaY, 0, h);
            sea.addColorStop(0, "#248f9e"); sea.addColorStop(0.5, "#155469"); sea.addColorStop(1, "#0b2c3b");
            ctx.fillStyle = sea; ctx.fillRect(0, seaY, w, h - seaY);
        } else if (stageIdx === 1) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#26163b"); sky.addColorStop(0.45, "#9c3d68"); sky.addColorStop(0.8, "#eb7c6c"); sky.addColorStop(1, "#ffd29d");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
            drawRidge(ctx, w, groundY * 0.84, h * 0.08, 0.0032 / dpr, speedDist * 0.1, "#5c274d", h);
            drawRidge(ctx, w, groundY * 0.94, h * 0.06, 0.0045 / dpr, speedDist * 0.22, "#2e1633", h);
        } else if (stageIdx === 2) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#090c1a"); sky.addColorStop(0.6, "#161e3a"); sky.addColorStop(1, "#2a315e");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

            const farSpace = 62 * dpr, farStart = Math.floor((speedDist * 0.08) / farSpace) - 1, farCount = Math.ceil(w / farSpace) + 3;
            for (let i = farStart; i < farStart + farCount; i++) {
                const bx = i * farSpace - speedDist * 0.08;
                const seed = Math.abs(Math.sin(i * 41.13) * 43758.5453) % 1;
                const bh = (75 + seed * 120) * dpr, bw = (38 + seed * 18) * dpr;
                ctx.fillStyle = "#1a2242"; ctx.fillRect(bx, groundY - bh, bw, bh);
            }
            const haze1 = ctx.createLinearGradient(0, groundY - 120 * dpr, 0, groundY);
            haze1.addColorStop(0, "rgba(42, 49, 94, 0)"); haze1.addColorStop(1, "rgba(42, 49, 94, 0.45)");
            ctx.fillStyle = haze1; ctx.fillRect(0, groundY - 120 * dpr, w, 120 * dpr);

            const midSpace = 48 * dpr, midStart = Math.floor((speedDist * 0.18) / midSpace) - 1, midCount = Math.ceil(w / midSpace) + 3;
            for (let i = midStart; i < midStart + midCount; i++) {
                const bx = i * midSpace - speedDist * 0.18;
                const seed = Math.abs(Math.sin(i * 78.233) * 43758.5453) % 1;
                const bh = (46 + seed * 86) * dpr, bw = (28 + seed * 14) * dpr;
                ctx.fillStyle = "#10162c"; ctx.fillRect(bx, groundY - bh, bw, bh);
                ctx.fillStyle = i % 3 === 0 ? "#6fd9c8" : (i % 3 === 1 ? "#d97a96" : "#e8cf96");
                ctx.fillRect(bx, groundY - bh, bw, 2.2 * dpr);
                ctx.fillStyle = "rgba(255, 226, 156, 0.42)";
                for (let wy = groundY - bh + 10 * dpr; wy < groundY - 10 * dpr; wy += 12 * dpr) {
                    if ((Math.floor(wy) + i) % 2 === 0) ctx.fillRect(bx + 5 * dpr, wy, 4 * dpr, 5 * dpr);
                    if ((Math.floor(wy) + i) % 3 !== 0) ctx.fillRect(bx + bw - 9 * dpr, wy, 4 * dpr, 5 * dpr);
                }
            }
        } else {
            const sky = ctx.createLinearGradient(0, 0, 0, h);
            sky.addColorStop(0, "#050816"); sky.addColorStop(0.5, "#111b3e"); sky.addColorStop(1, "#1e2c56");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
            drawStarsAndAurora(ctx, w, h, groundY, t, dpr, 1.0);
            drawTrueCrescent(ctx, w * 0.78, groundY * 0.26, Math.min(w, h) * 0.036, "#f4f8ff");
            drawRidge(ctx, w, groundY * 0.94, h * 0.055, 0.0032 / dpr, speedDist * 0.07, "#162142", groundY + 10);
        }

        const deckH = 14 * dpr, spanW = 88 * dpr, spanOff = (speedDist * 0.85) % spanW;
        const archDepth = 64 * dpr;
        ctx.fillStyle = stageIdx === 0 ? "#243442" : "#151b2c";
        ctx.fillRect(0, groundY, w, deckH);

        const archGrad = ctx.createLinearGradient(0, groundY + deckH, 0, groundY + deckH + archDepth);
        archGrad.addColorStop(0, stageIdx === 0 ? "rgba(32, 46, 58, 0.94)" : "rgba(21, 27, 44, 0.94)");
        archGrad.addColorStop(0.75, stageIdx === 0 ? "rgba(26, 40, 52, 0.45)" : "rgba(18, 24, 40, 0.42)");
        archGrad.addColorStop(1, "rgba(18, 24, 40, 0)");
        ctx.fillStyle = archGrad;
        ctx.beginPath();
        ctx.moveTo(-spanW, groundY + deckH);
        ctx.lineTo(w + spanW, groundY + deckH);
        ctx.lineTo(w + spanW, groundY + deckH + archDepth);
        for (let ax = Math.ceil((w + spanW) / spanW) * spanW; ax >= -spanW; ax -= spanW) {
            const cx = ax - spanOff;
            const r = spanW * 0.36;
            ctx.lineTo(cx + r, groundY + deckH + archDepth);
            ctx.lineTo(cx + r, groundY + deckH + r * 0.65);
            ctx.arc(cx, groundY + deckH + r * 0.65, r, 0, Math.PI, true);
            ctx.lineTo(cx - r, groundY + deckH + archDepth);
        }
        ctx.closePath();
        ctx.fill();

        if (stageIdx === 3) {
            const cloudGrad = ctx.createLinearGradient(0, groundY + 28 * dpr, 0, h);
            cloudGrad.addColorStop(0, "rgba(180, 210, 255, 0)");
            cloudGrad.addColorStop(0.32, "rgba(180, 210, 255, 0.18)");
            cloudGrad.addColorStop(1, "rgba(14, 21, 44, 0.94)");
            ctx.fillStyle = cloudGrad;
            ctx.fillRect(0, groundY + 28 * dpr, w, h - groundY);
        }

        const carW = Math.min(115 * dpr, w * 0.27), carH = 30 * dpr, gap = 5 * dpr;
        const totalW = carW * 3 + gap * 2, startX = (w - totalW) * 0.5;
        const bounce = Math.sin(t * 20) * 0.7 * dpr * walkFactor;
        const ty = groundY - carH - 3 * dpr + bounce;

        for (let c = 0; c < 3; c++) {
            const cx = startX + c * (carW + gap), isLead = c === 2;
            ctx.fillStyle = stageIdx === 0 ? "#e8eef2" : "#1d2236";
            ctx.strokeStyle = "#090c14"; ctx.lineWidth = 2 * dpr;
            ctx.beginPath(); ctx.roundRect(cx, ty, carW, carH, isLead ? [4 * dpr, 12 * dpr, 3 * dpr, 3 * dpr] : 4 * dpr); ctx.fill(); ctx.stroke();
            ctx.fillStyle = stageIdx === 1 ? "#d97a96" : (stageIdx === 2 ? "#59b5a8" : "#c87a5b");
            ctx.fillRect(cx + 2 * dpr, ty + carH - 8 * dpr, carW - 4 * dpr, 3.5 * dpr);
            const winCount = 4, winW = (carW - 22 * dpr) / winCount - 4 * dpr;
            for (let wi = 0; wi < winCount; wi++) {
                ctx.fillStyle = "#ffe699";
                ctx.fillRect(cx + 9 * dpr + wi * (winW + 4.5 * dpr), ty + 6 * dpr, winW, 11 * dpr);
            }
        }

        if (stageIdx === 1) {
            ctx.fillStyle = "#e8a5b8";
            petals.forEach((p) => {
                const px = ((p.x - t * p.spX * (0.4 + walkFactor) + 10) % 1) * w;
                const py = ((p.y + t * p.spY) % 1) * (groundY + 50 * dpr);
                ctx.beginPath(); ctx.ellipse(px, py, p.size * dpr, p.size * 0.55 * dpr, t * 2 + p.phase, 0, Math.PI * 2); ctx.fill();
            });
        } else if (stageIdx === 2) {
            drawRainDrops(ctx, w, h, t, dpr);
        }
    }

    function drawObservatoryWorld(ctx, w, h, groundY, stageIdx, t) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));
        const sky = ctx.createLinearGradient(0, 0, 0, groundY);
        if (stageIdx === 0) {
            sky.addColorStop(0, "#2b527a"); sky.addColorStop(0.58, "#7ab3d6"); sky.addColorStop(1, "#ffebd2");
        } else if (stageIdx === 1) {
            sky.addColorStop(0, "#1c1233"); sky.addColorStop(0.45, "#7d2e46"); sky.addColorStop(0.82, "#db6b55"); sky.addColorStop(1, "#ffc27a");
        } else if (stageIdx === 2) {
            sky.addColorStop(0, "#0a0e1f"); sky.addColorStop(0.6, "#18223d"); sky.addColorStop(1, "#2a395e");
        } else {
            sky.addColorStop(0, "#040816"); sky.addColorStop(0.5, "#0d1b3b"); sky.addColorStop(1, "#1c335e");
        }
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

        if (stageIdx === 0) {
            const sx = w * 0.24, sy = groundY * 0.36, sr = Math.min(w, h) * 0.054;
            drawSoftGlow(ctx, sx, sy, sr * 5.2, "255, 240, 195", 0.58);
            ctx.fillStyle = "#fff8dc"; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
        } else if (stageIdx === 1) {
            lanterns.forEach((l) => {
                const ly = ((l.y - t * l.sp * (0.35 + walkFactor * 0.85)) % 1 + 1) % 1 * (groundY - 14 * dpr);
                const lx = l.x * w + Math.sin(t * 0.9 + l.phase) * 10 * dpr;
                drawSoftGlow(ctx, lx, ly, l.size * 4.5 * dpr, "255, 206, 118", 0.42);
                ctx.fillStyle = "#ffe29a";
                ctx.beginPath(); ctx.roundRect(lx - l.size * 0.5 * dpr, ly - l.size * 0.65 * dpr, l.size * dpr, l.size * 1.3 * dpr, 2 * dpr); ctx.fill();
            });
        } else if (stageIdx === 3) {
            drawStarsAndAurora(ctx, w, h, groundY, t, dpr, 1.35);
            drawTrueCrescent(ctx, w * 0.22, groundY * 0.25, Math.min(w, h) * 0.036, "#f4f8ff");
        }

        const farRidgeCol = stageIdx === 0 ? "#5a829e" : (stageIdx === 1 ? "#4f253c" : "#1f2e4d");
        drawRidge(ctx, w, groundY * 0.87, h * 0.068, 0.0034 / dpr, 40, farRidgeCol, groundY + 34 * dpr);
        const ridgeMist = ctx.createLinearGradient(0, groundY - 46 * dpr, 0, groundY + 14 * dpr);
        ridgeMist.addColorStop(0, "rgba(255, 255, 255, 0)");
        ridgeMist.addColorStop(1, stageIdx === 0 ? "rgba(255, 238, 212, 0.28)" : (stageIdx === 1 ? "rgba(255, 184, 128, 0.22)" : "rgba(110, 165, 215, 0.16)"));
        ctx.fillStyle = ridgeMist; ctx.fillRect(0, groundY - 46 * dpr, w, 60 * dpr);

        const hillCol = stageIdx === 0 ? "#385b52" : (stageIdx === 1 ? "#362034" : "#182738");
        const domeBodyCol = stageIdx === 0 ? "#3f5d75" : (stageIdx === 1 ? "#331e36" : "#253452");
        const domeRimCol = stageIdx === 0 ? "rgba(255, 245, 224, 0.36)" : "rgba(215, 232, 250, 0.32)";
        const brassCol = stageIdx === 0 ? "#e0b35a" : "#c99f52";

        subObservatories.forEach((sub) => {
            const ox = w * sub.xRatio;
            const oy = groundY - sub.yShift * dpr;
            const r = 24 * dpr * sub.scale;
            const hillSpan = Math.max(r * 4.2, w * sub.hillW);

            ctx.fillStyle = hillCol;
            ctx.beginPath();
            ctx.moveTo(ox - hillSpan, groundY + 36 * dpr);
            ctx.quadraticCurveTo(ox, oy - r * 0.10, ox + hillSpan, groundY + 36 * dpr);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = domeBodyCol;
            ctx.fillRect(ox - r * 0.9, oy - r * 0.25, r * 1.8, (groundY - oy) + 36 * dpr);

            ctx.fillStyle = domeRimCol;
            ctx.fillRect(ox - r * 1.0, oy - r * 0.30, r * 2.0, 2.2 * dpr);

            ctx.fillStyle = domeBodyCol;
            ctx.strokeStyle = domeRimCol;
            ctx.lineWidth = 1.2 * dpr;
            ctx.beginPath();
            ctx.arc(ox, oy - r * 0.25, r * 0.9, Math.PI, 0);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
            ctx.lineWidth = 1 * dpr;
            ctx.beginPath();
            ctx.ellipse(ox, oy - r * 0.25, r * 0.42, r * 0.88, 0, Math.PI, 0);
            ctx.stroke();

            ctx.fillStyle = brassCol;
            ctx.fillRect(ox - 0.8 * dpr, oy - r * 1.38, 1.6 * dpr, r * 0.26);
            ctx.beginPath();
            ctx.arc(ox, oy - r * 1.38, 1.8 * dpr, 0, Math.PI * 2);
            ctx.fill();

            if (sub.hasScope && stageIdx === 3) {
                ctx.fillStyle = "#0a1020";
                ctx.beginPath();
                ctx.roundRect(ox - r * 0.18, oy - r * 1.12, r * 0.44, r * 0.72, 2 * dpr);
                ctx.fill();

                ctx.save();
                ctx.translate(ox + r * 0.04, oy - r * 0.80);
                ctx.rotate(-0.62);
                ctx.fillStyle = "#7a9fc2";
                ctx.fillRect(-r * 0.12, -r * 0.16, r * 1.15, r * 0.30);
                ctx.fillStyle = "#b9d8f2";
                ctx.fillRect(r * 0.88, -r * 0.20, r * 0.18, r * 0.38);
                ctx.restore();
            } else {
                ctx.fillStyle = stageIdx >= 1 ? "#ffd685" : "#fff1c7";
                ctx.fillRect(ox - r * 0.16, oy - r * 0.76, r * 0.32, r * 0.42);
            }
        });

        const terr = ctx.createLinearGradient(0, groundY - 10 * dpr, 0, h);
        terr.addColorStop(0, stageIdx === 0 ? "#355e49" : (stageIdx === 1 ? "#2c2432" : "#182b30"));
        terr.addColorStop(0.45, stageIdx === 0 ? "#203b2e" : "#131e24");
        terr.addColorStop(1, "#080e13");
        ctx.fillStyle = terr;
        ctx.beginPath();
        ctx.moveTo(0, groundY + 6 * dpr);
        ctx.quadraticCurveTo(w * 0.5, groundY - 12 * dpr, w, groundY + 6 * dpr);
        ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

        const tx = w * 0.60, tw = Math.min(116 * dpr, w * 0.28), th = 98 * dpr;
        const obsBaseY = groundY + 10 * dpr;
        const obsWallCol = stageIdx === 0 ? "#304459" : (stageIdx === 1 ? "#2c1e36" : "#1e2c45");
        const obsWallHi  = stageIdx === 0 ? "#3f5873" : (stageIdx === 1 ? "#3e2b4a" : "#2b3e5e");
        const obsDomeCol = stageIdx === 0 ? "#26394d" : (stageIdx === 1 ? "#24172e" : "#172338");
        const obsRimCol  = stageIdx === 1 ? "rgba(255, 204, 148, 0.48)" : "rgba(215, 235, 250, 0.40)";

        ctx.fillStyle = "rgba(6, 12, 16, 0.42)";
        ctx.beginPath();
        ctx.ellipse(tx, obsBaseY + 3 * dpr, tw * 0.66, 6 * dpr, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = obsWallCol;
        ctx.fillRect(tx - tw / 2, groundY - th, tw, th + 10 * dpr);

        ctx.fillStyle = obsWallHi;
        ctx.fillRect(tx - tw / 2, groundY - th, tw * 0.26, th + 10 * dpr);

        ctx.strokeStyle = "rgba(8, 14, 22, 0.28)";
        ctx.lineWidth = 1.1 * dpr;
        const courseH = 12 * dpr;
        for (let row = 0; row * courseH < th; row++) {
            const cy = groundY - th + row * courseH;
            ctx.beginPath();
            ctx.moveTo(tx - tw / 2, cy);
            ctx.lineTo(tx + tw / 2, cy);
            ctx.stroke();

            const cols = 4;
            const offset = (row % 2) * (tw / (cols * 2));
            for (let c = 1; c < cols; c++) {
                const vx = tx - tw / 2 + c * (tw / cols) + offset - (tw / (cols * 2)) * 0.5;
                if (vx > tx - tw / 2 + 4 * dpr && vx < tx + tw / 2 - 4 * dpr) {
                    ctx.beginPath();
                    ctx.moveTo(vx, cy);
                    ctx.lineTo(vx, Math.min(obsBaseY, cy + courseH));
                    ctx.stroke();
                }
            }
        }

        ctx.fillStyle = obsDomeCol;
        ctx.fillRect(tx - tw * 0.56, obsBaseY - 7 * dpr, tw * 1.12, 7 * dpr);
        ctx.fillStyle = obsWallHi;
        ctx.fillRect(tx - tw * 0.60, obsBaseY - 2 * dpr, tw * 1.20, 4 * dpr);

        const balcY = groundY - th;
        ctx.fillStyle = obsWallHi;
        ctx.fillRect(tx - tw * 0.57, balcY - 3 * dpr, tw * 1.14, 4.5 * dpr);
        ctx.strokeStyle = obsRimCol;
        ctx.lineWidth = 1.2 * dpr;
        ctx.beginPath();
        ctx.moveTo(tx - tw * 0.55, balcY - 11 * dpr);
        ctx.lineTo(tx + tw * 0.55, balcY - 11 * dpr);
        ctx.stroke();
        for (let p = -5; p <= 5; p++) {
            const px = tx + (p / 5) * (tw * 0.53);
            ctx.beginPath();
            ctx.moveTo(px, balcY - 11 * dpr);
            ctx.lineTo(px, balcY - 3 * dpr);
            ctx.stroke();
        }

        const domeR = tw * 0.48;
        ctx.fillStyle = obsDomeCol;
        ctx.strokeStyle = obsRimCol;
        ctx.lineWidth = 1.6 * dpr;
        ctx.beginPath();
        ctx.arc(tx, balcY - 3 * dpr, domeR, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
        ctx.lineWidth = 1.1 * dpr;
        [0.24, 0.56, 0.82].forEach((frac) => {
            ctx.beginPath();
            ctx.ellipse(tx, balcY - 3 * dpr, domeR * frac, domeR, 0, Math.PI, 0);
            ctx.stroke();
        });

        ctx.fillStyle = "#0a101d";
        ctx.beginPath();
        ctx.roundRect(tx - domeR * 0.14, balcY - 3 * dpr - domeR * 0.94, domeR * 0.28, domeR * 0.92, 3 * dpr);
        ctx.fill();

        const finBaseY = balcY - 3 * dpr - domeR;
        ctx.fillStyle = brassCol;
        ctx.fillRect(tx - 1.3 * dpr, finBaseY - 15 * dpr, 2.6 * dpr, 15 * dpr);
        ctx.beginPath();
        ctx.arc(tx, finBaseY - 15 * dpr, 3.2 * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(tx - 9 * dpr, finBaseY - 9 * dpr, 18 * dpr, 1.8 * dpr);

        const winY = groundY - th + 24 * dpr;
        const winW = 24 * dpr, winH = 34 * dpr;
        drawSoftGlow(ctx, tx, winY + 16 * dpr, 58 * dpr, "255, 214, 128", 0.42);
        ctx.fillStyle = "#ffe094";
        ctx.beginPath();
        ctx.roundRect(tx - winW / 2, winY, winW, winH, [winW / 2, winW / 2, 2 * dpr, 2 * dpr]);
        ctx.fill();

        ctx.strokeStyle = obsDomeCol;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.roundRect(tx - winW / 2, winY, winW, winH, [winW / 2, winW / 2, 2 * dpr, 2 * dpr]);
        ctx.stroke();
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        ctx.moveTo(tx, winY); ctx.lineTo(tx, winY + winH);
        ctx.moveTo(tx - winW / 2, winY + winH * 0.48); ctx.lineTo(tx + winW / 2, winY + winH * 0.48);
        ctx.moveTo(tx - winW / 2, winY + winH * 0.76); ctx.lineTo(tx + winW / 2, winY + winH * 0.76);
        ctx.stroke();

        ctx.fillStyle = "#ffd685";
        ctx.fillRect(tx - tw * 0.36, winY + 10 * dpr, 4.5 * dpr, 12 * dpr);
        ctx.fillRect(tx + tw * 0.36 - 4.5 * dpr, winY + 10 * dpr, 4.5 * dpr, 12 * dpr);

        const wx = w * 0.25, wh = 84 * dpr;
        const wmBaseY = groundY + 8 * dpr;
        const wmCol = stageIdx === 0 ? "#dfd2be" : (stageIdx === 1 ? "#8a6870" : "#53647d");
        const wmCapCol = stageIdx === 0 ? "#5e4132" : (stageIdx === 1 ? "#3e2230" : "#253145");

        ctx.fillStyle = "rgba(6, 12, 16, 0.38)";
        ctx.beginPath();
        ctx.ellipse(wx, wmBaseY + 2 * dpr, 20 * dpr, 4.5 * dpr, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = wmCol;
        ctx.beginPath();
        ctx.moveTo(wx - 15 * dpr, wmBaseY);
        ctx.lineTo(wx - 7 * dpr, groundY - wh);
        ctx.lineTo(wx + 7 * dpr, groundY - wh);
        ctx.lineTo(wx + 15 * dpr, wmBaseY);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "rgba(20, 22, 28, 0.22)";
        ctx.lineWidth = 1.1 * dpr;
        for (let wy = groundY - wh + 14 * dpr; wy < wmBaseY - 6 * dpr; wy += 14 * dpr) {
            const frac = (wy - (groundY - wh)) / (wmBaseY - (groundY - wh));
            const halfW = (7 + frac * 8) * dpr;
            ctx.beginPath();
            ctx.moveTo(wx - halfW, wy);
            ctx.lineTo(wx + halfW, wy);
            ctx.stroke();
        }

        ctx.fillStyle = wmCapCol;
        ctx.beginPath();
        ctx.moveTo(wx - 10 * dpr, groundY - wh + 1 * dpr);
        ctx.lineTo(wx, groundY - wh - 14 * dpr);
        ctx.lineTo(wx + 10 * dpr, groundY - wh + 1 * dpr);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#ffdf8e";
        ctx.beginPath();
        ctx.roundRect(wx - 4 * dpr, wmBaseY - 14 * dpr, 8 * dpr, 14 * dpr, [4 * dpr, 4 * dpr, 0, 0]);
        ctx.fill();

        ctx.save();
        ctx.translate(wx, groundY - wh + 4 * dpr);
        ctx.rotate(worldDist * 0.022 + 0.4);
        const sailLen = 36 * dpr;
        const sailW = 8.5 * dpr;
        const sparCol = stageIdx === 0 ? "#423329" : "#d9e3f0";
        const clothCol = stageIdx === 0 ? "rgba(248, 240, 222, 0.75)" : "rgba(210, 226, 245, 0.34)";

        for (let b = 0; b < 4; b++) {
            ctx.rotate(Math.PI / 2);
            ctx.strokeStyle = sparCol;
            ctx.lineWidth = 2.2 * dpr;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -sailLen);
            ctx.stroke();

            ctx.fillStyle = clothCol;
            ctx.fillRect(1.5 * dpr, -sailLen + 2 * dpr, sailW, sailLen - 10 * dpr);

            ctx.strokeStyle = sparCol;
            ctx.lineWidth = 1.1 * dpr;
            ctx.strokeRect(1.5 * dpr, -sailLen + 2 * dpr, sailW, sailLen - 10 * dpr);
            for (let sy = -10 * dpr; sy > -sailLen + 4 * dpr; sy -= 6 * dpr) {
                ctx.beginPath();
                ctx.moveTo(1.5 * dpr, sy);
                ctx.lineTo(1.5 * dpr + sailW, sy);
                ctx.stroke();
            }
        }
        ctx.fillStyle = brassCol;
        ctx.beginPath(); ctx.arc(0, 0, 3.8 * dpr, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        const isDark = stageIdx >= 2;
        const meadowSpan = Math.max(90 * dpr, h - groundY);
        const grassColFar = isDark ? "#28534b" : "#3f7556";
        const grassColNear = isDark ? "#356e62" : "#53946c";

        function isInsideBuildingFootprint(px, py) {
            if (Math.abs(px - tx) < tw * 0.62 && py < obsBaseY + 12 * dpr) return true;
            if (Math.abs(px - wx) < 22 * dpr && py < wmBaseY + 10 * dpr) return true;
            return false;
        }

        meadowGrass.forEach((g) => {
            const gx = g.x * w;
            const curveOff = Math.sin(g.x * Math.PI) * -7 * dpr;
            const gy = groundY + 12 * dpr + curveOff + g.yFrac * meadowSpan;
            if (isInsideBuildingFootprint(gx, gy)) return;

            const sway = Math.sin(t * 2.0 + g.phase) * (2.0 + g.yFrac * 2.2) * dpr;
            ctx.strokeStyle = g.yFrac > 0.35 ? grassColNear : grassColFar;
            ctx.lineWidth = (1.1 + g.yFrac * 0.65) * dpr;
            ctx.beginPath();
            for (let b = -1; b <= 1; b++) {
                const spread = b * (3.0 + g.yFrac * 2.6) * dpr;
                ctx.moveTo(gx + b * 1.4 * dpr, gy);
                ctx.quadraticCurveTo(gx + spread * 0.45 + sway * 0.4, gy - g.tall * 0.55 * dpr, gx + spread + sway, gy - g.tall * dpr);
            }
            ctx.stroke();
        });

        const flowerCols = isDark
            ? ["#8ed9cc", "#b3c5f2", "#dfd4a9", "#9ec4d9"]
            : ["#f4a261", "#e9c46a", "#ee8f8a", "#f7ede2"];

        wildflowers.forEach((f) => {
            const fx = f.x * w;
            const curveOff = Math.sin(f.x * Math.PI) * -6 * dpr;
            const fy = groundY + 14 * dpr + curveOff + f.yFrac * meadowSpan;
            if (isInsideBuildingFootprint(fx, fy)) return;

            const sway = Math.sin(t * 2.1 + f.phase) * (2.2 + f.yFrac * 2.4) * dpr;
            const stemH = f.tall * dpr;

            ctx.strokeStyle = isDark ? "#336b60" : "#4b8764";
            ctx.lineWidth = (1.1 + f.yFrac * 0.55) * dpr;
            ctx.beginPath();
            ctx.moveTo(fx, fy);
            ctx.quadraticCurveTo(fx + sway * 0.5, fy - stemH * 0.55, fx + sway, fy - stemH);
            ctx.stroke();

            const bx = fx + sway, by = fy - stemH;
            const pr = 1.4 * f.scale * dpr;
            ctx.fillStyle = flowerCols[f.hue];
            ctx.beginPath();
            ctx.arc(bx - pr * 0.95, by + pr * 0.35, pr, 0, Math.PI * 2);
            ctx.arc(bx + pr * 0.95, by + pr * 0.35, pr, 0, Math.PI * 2);
            ctx.arc(bx, by - pr * 0.72, pr, 0, Math.PI * 2);
            ctx.fill();
        });

        if (stageIdx === 2) drawRainDrops(ctx, w, h, t, dpr);
    }

    function syncCustomClip(stageIdx) {
        if (engine.visualMode !== "custom") {
            customVideoReady = false;
            customVideoEl.classList.add("hidden");
            if (!customVideoEl.paused) customVideoEl.pause();
            lastCustomStageLoaded = -1;
            return;
        }
        if (lastCustomStageLoaded === stageIdx) {
            if (customVideoReady) {
                customVideoEl.classList.remove("hidden");
                if (customVideoEl.paused) customVideoEl.play().catch(() => {});
            }
            return;
        }
        lastCustomStageLoaded = stageIdx;
        customVideoReady = false;
        customVideoEl.classList.add("hidden");
        customVideoEl.src = `scenes/stage-${stageIdx + 1}.mp4`;
        customVideoEl.load();
        customVideoEl.play().then(() => {
            customVideoReady = true;
            customVideoEl.classList.remove("hidden");
        }).catch(() => {
            customVideoReady = false;
            customVideoEl.classList.add("hidden");
        });
    }

    customVideoEl.addEventListener("error", () => {
        customVideoReady = false;
        customVideoEl.classList.add("hidden");
    });

    function drawActiveWorld(ctx, w, h, groundY, stageIdx, t, dist) {
        if (engine.visualMode === "train") drawTrainWorld(ctx, w, h, groundY, stageIdx, t, dist);
        else if (engine.visualMode === "observatory") drawObservatoryWorld(ctx, w, h, groundY, stageIdx, t);
        else {
            drawBoyScenery(ctx, w, h, groundY, stageIdx, t, dist);
            drawWalkingBoy(ctx, w, groundY, stageIdx, t);
        }
    }

    function renderStageCanvas(ts) {
        if (!engine.overlayOpen || document.hidden) {
            animRaf = null; lastFrameTs = 0; return;
        }
        if (!lastFrameTs) lastFrameTs = ts;
        const dt = Math.min(0.05, Math.max(0.001, (ts - lastFrameTs) / 1000));
        lastFrameTs = ts;
        animTime += dt;

        const info = getActiveSessionInfo();
        const locked = isAnySessionLocked();
        const targetMotion = info.running ? 1 : (!locked && previewStageOverride !== null ? 0.35 : 0);
        walkFactor += (targetMotion - walkFactor) * Math.min(1, dt * 3.2);
        worldDist += dt * 52 * walkFactor;
        walkPhase += dt * 5.2 * walkFactor;

        const targetLift = openDrawer ? 1 : 0;
        drawerLift += (targetLift - drawerLift) * Math.min(1, dt * 7);

        const targetStage = getCurrentStageIndex();
        if (targetStage !== pendingStageIdx && transitionPhase === "none") {
            pendingStageIdx = targetStage;
            transitionPhase = "dip";
            transitionAlpha = 0;
        }

        if (transitionPhase === "dip") {
            transitionAlpha = Math.min(1, transitionAlpha + dt * 3.2);
            if (transitionAlpha >= 1) {
                renderedStageIdx = pendingStageIdx;
                transitionPhase = "rise";
                syncStageAudio(false);
            }
        } else if (transitionPhase === "rise") {
            transitionAlpha = Math.max(0, transitionAlpha - dt * 2.6);
            if (transitionAlpha <= 0) transitionPhase = "none";
        }

        const dpr = Math.min(1.75, window.devicePixelRatio || 1);
        const w = Math.max(300, Math.round(window.innerWidth * dpr));
        const h = Math.max(400, Math.round(window.innerHeight * dpr));
        if (stageCanvas.width !== w || stageCanvas.height !== h) {
            stageCanvas.width = w; stageCanvas.height = h;
        }

        syncCustomClip(renderedStageIdx);

        if (engine.visualMode === "custom" && customVideoReady) {
            stageCtx.clearRect(0, 0, w, h);
        } else {
            const isLandscape = w >= h * 1.15;
            const baseGround = engine.hudCompact
                ? (isLandscape ? h * 0.68 : h * 0.62)
                : (isLandscape ? h * 0.60 : h * 0.49);
            const groundY = baseGround - drawerLift * (h * 0.09);

            drawActiveWorld(stageCtx, w, h, groundY, renderedStageIdx, animTime, worldDist);
            if (transitionAlpha > 0) {
                stageCtx.fillStyle = `rgba(10, 14, 24, ${(transitionAlpha * 0.85).toFixed(3)})`;
                stageCtx.fillRect(0, 0, w, h);
            }
        }

        animRaf = requestAnimationFrame(renderStageCanvas);
    }

    function ensureCanvasLoop() {
        if (engine.overlayOpen && !document.hidden && !animRaf) {
            lastFrameTs = 0; animRaf = requestAnimationFrame(renderStageCanvas);
        }
    }
    document.addEventListener("visibilitychange", () => { if (!document.hidden) ensureCanvasLoop(); });

    // Goal Celebration
    let celebRaf = null, confettiPieces = [];
    function triggerGoalCelebration(goalMins, totalSec) {
        if (isStrictScreenLocked()) return;
        localStorage.setItem("ff_goal_celebrated_date", todayKey());
        celebPausedClock = null;
        if (engine.flowRunning) { celebPausedClock = "flow"; pauseFlow(); }
        else if (engine.pomoRunning) { celebPausedClock = "pomo"; pausePomo(); }

        document.getElementById("ff-celeb-title").textContent = `${formatDurationLabel(goalMins).toUpperCase()} GOAL COMPLETE`;
        document.getElementById("ff-celeb-total").textContent = formatHMS(totalSec);
        document.getElementById("ff-celeb-done").textContent = (engine.mode === "flow" && getFlowElapsedSec() >= 60) ? "Save & Finish" : "Done for Today";
        if (typeof computeOverviewStats === "function" && typeof historyLog !== "undefined") {
            document.getElementById("ff-celeb-streak").textContent = `${Math.max(1, computeOverviewStats(historyLog).streak)}d`;
        }
        if (typeof playGoalFanfare === "function") playGoalFanfare();
        else if (typeof playChime === "function") playChime("harp");

        const colors = ["#ffd166", "#72f2c8", "#ff70a6", "#65a7d6", "#a58be8", "#ffffff"];
        confettiPieces = Array.from({ length: 110 }, () => ({
            x: Math.random() * window.innerWidth, y: -20 - Math.random() * window.innerHeight * 0.6,
            vx: (Math.random() - 0.5) * 140, vy: 120 + Math.random() * 210, size: 6 + Math.random() * 7,
            rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 8, col: colors[Math.floor(Math.random() * colors.length)]
        }));

        celebOverlay.classList.remove("hidden");
        let lastTs = performance.now();
        function drawConfetti(now) {
            if (celebOverlay.classList.contains("hidden")) { celebRaf = null; return; }
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
            lastTs = now;
            if (celebCanvas.width !== window.innerWidth || celebCanvas.height !== window.innerHeight) {
                celebCanvas.width = window.innerWidth; celebCanvas.height = window.innerHeight;
            }
            celebCtx.clearRect(0, 0, celebCanvas.width, celebCanvas.height);
            confettiPieces.forEach((p) => {
                p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
                if (p.y > celebCanvas.height + 20) { p.y = -16; p.x = Math.random() * celebCanvas.width; }
                celebCtx.save(); celebCtx.translate(p.x, p.y); celebCtx.rotate(p.rot); celebCtx.fillStyle = p.col;
                celebCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65); celebCtx.restore();
            });
            celebRaf = requestAnimationFrame(drawConfetti);
        }
        if (!celebRaf) celebRaf = requestAnimationFrame(drawConfetti);
    }

    function checkGoalReached() {
        if (isStrictScreenLocked()) return;
        const goalMins = getDailyGoalMins();
        if (getDailyMasterSec() < goalMins * 60) return;
        if (localStorage.getItem("ff_goal_celebrated_date") === todayKey()) return;
        if (!engine.pomoRunning && !engine.flowRunning && !engine.overlayOpen) return;
        triggerGoalCelebration(goalMins, getDailyMasterSec());
    }

    document.getElementById("ff-celeb-keep")?.addEventListener("click", () => {
        celebOverlay.classList.add("hidden");
        if (celebPausedClock === "flow") startFlow();
        else if (celebPausedClock === "pomo") startPomo();
        celebPausedClock = null;
    });
    document.getElementById("ff-celeb-done")?.addEventListener("click", async () => {
        celebOverlay.classList.add("hidden");
        celebPausedClock = null;
        if (engine.mode === "flow" && getFlowElapsedSec() >= 60) await finishAndSaveFlow();
        else closeStageOverlay(true);
    });

    async function logSessionEntry(mins, fallbackTask) {
        const cleanMins = Math.floor(Number(mins) || 0);
        if (cleanMins < 1) return null;

        const entry = {
            id: Date.now(), date: todayKey(),
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            minutes: cleanMins, label: engine.label || "General",
            task: (engine.task || "").trim() || fallbackTask || "Focused Session"
        };
        let saved = entry;
        if (typeof addLogToCloud === "function") saved = await addLogToCloud(entry);
        if (typeof historyLog !== "undefined" && Array.isArray(historyLog)) { historyLog.unshift(saved); writeJSON("ff_history", historyLog); }
        else { const arr = readJSON("ff_history", []); arr.unshift(saved); writeJSON("ff_history", arr); }

        // Automatically credit logged study minutes to the armed To-Do task
        creditTaskLoggedMinutes(engine.taskId, cleanMins);

        if (typeof window.FocusFlowRefreshToday === "function") window.FocusFlowRefreshToday();
        if (typeof window.FocusFlowShowQuote === "function") window.FocusFlowShowQuote();
        checkGoalReached();
        return saved;
    }

    function engageStrictGuard() {
        if (!engine.strictMode) return;
        try { history.pushState({ ffStrictLock: true }, "", window.location.href); } catch (e) {}
        if (!document.fullscreenElement && stageOverlay.requestFullscreen) {
            stageOverlay.requestFullscreen().catch(() => {});
        }
    }

    function startPomo() {
        engine.mode = "pomodoro";
        if (engine.pomoRunning) return;
        haltZenClockForStudy();
        previewStageOverride = null;
        if (!engine.pomoLocked) {
            if (engine.strictMode) engine.pomoPhase = "focus";
            engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        } else if (engine.pomoRemaining <= 0) {
            engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        }
        engine.pomoRunning = true; engine.pomoLocked = true;
        engine.pomoEndTime = Date.now() + getPomoRemainingSec() * 1000;
        saveEngine();
        engageStrictGuard();
        syncZeroDistractionState();
        syncStageAudio(true);
        syncAllUI();
    }

    function pausePomo() {
        if (!engine.pomoRunning || isStrictScreenLocked()) return;
        engine.pomoRemaining = getPomoRemainingSec(); engine.pomoRunning = false; engine.pomoEndTime = null;
        saveEngine(); syncZeroDistractionState(); syncStageAudio(false); syncAllUI();
    }

    function resetPomo(skipConfirm) {
        if (!skipConfirm && isStrictScreenLocked()) return;
        const elapsed = getPhaseFullSec(engine.pomoPhase) - getPomoRemainingSec();
        if (!skipConfirm && engine.pomoLocked && elapsed >= 60 && !confirm("Reset this Pomodoro session?")) return;
        engine.pomoRunning = false; engine.pomoLocked = false; engine.pomoEndTime = null;
        engine.customFocusMins = null;
        engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        saveEngine(); syncZeroDistractionState(); syncStageAudio(false); syncAllUI();
    }

    async function completePomoBlock() {
        const completedPhase = engine.pomoPhase;
        const wasStrict = engine.strictMode;
        const cfg = getSettingsSafe();
        engine.pomoRunning = false; engine.pomoLocked = false; engine.pomoEndTime = null;
        if (typeof playChime === "function") playChime();
        if (completedPhase === "focus") {
            const focusMins = wasStrict ? 50 : (Number(engine.customFocusMins) || Number(cfg.focus) || 25);
            engine.customFocusMins = null;
            await logSessionEntry(focusMins, wasStrict ? "Strict Pomodoro (50m)" : "Pomodoro Session");
            engine.pomoPhase = "short";
        } else {
            engine.pomoPhase = "focus";
        }
        engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        saveEngine(); syncZeroDistractionState(); syncAllUI();
        if (wasStrict && completedPhase === "focus") {
            setTimeout(() => startPomo(), 900);
        } else if (!wasStrict && cfg.autoStart && celebOverlay.classList.contains("hidden")) {
            setTimeout(() => startPomo(), 900);
        }
    }

    function startFlow() {
        engine.mode = "flow";
        if (engine.flowRunning) return;
        haltZenClockForStudy();
        previewStageOverride = null;
        engine.flowRunning = true; engine.flowStartedAt = Date.now();
        saveEngine();
        engageStrictGuard();
        syncZeroDistractionState();
        syncStageAudio(true);
        syncAllUI();
    }

    function pauseFlow() {
        if (!engine.flowRunning || isStrictScreenLocked()) return;
        engine.flowAccumSec = getFlowElapsedSec(); engine.flowRunning = false; engine.flowStartedAt = null;
        saveEngine(); syncZeroDistractionState(); syncStageAudio(false); syncAllUI();
    }

    function resetFlow(skipConfirm) {
        if (!skipConfirm && isStrictScreenLocked()) return;
        if (!skipConfirm && getFlowElapsedSec() >= 60 && !confirm("Discard this Focus Flow session without saving?")) return;
        engine.flowRunning = false; engine.flowStartedAt = null; engine.flowAccumSec = 0;
        saveEngine(); syncZeroDistractionState(); syncStageAudio(false); syncAllUI();
    }

    async function finishAndSaveFlow() {
        const elapsed = getFlowElapsedSec();
        if (engine.strictMode && elapsed < STRICT_FLOW_MIN_SEC) return;
        if (elapsed < 60) return;
        const mins = Math.floor(elapsed / 60);
        const wasStrict = engine.strictMode;
        resetFlow(true);
        if (typeof playChime === "function") playChime();
        await logSessionEntry(mins, wasStrict ? "Strict Flow Session" : "Focus Flow Session");
        closeStageOverlay(false);
        const msg = document.getElementById("launch-status-msg");
        if (msg) { msg.textContent = `Saved ${mins} min under ${engine.label}.`; setTimeout(() => { msg.textContent = ""; }, 3500); }
        syncAllUI();
    }

    function toggleCurrentMode() {
        if (isStrictScreenLocked()) return;
        if (engine.mode === "flow") { if (engine.flowRunning) pauseFlow(); else startFlow(); }
        else { if (engine.pomoRunning) pausePomo(); else startPomo(); }
    }

    function resetCurrentMode() {
        if (isStrictScreenLocked()) return;
        if (engine.mode === "flow") resetFlow(false); else resetPomo(false);
    }

    function openStageOverlay() {
        engine.overlayOpen = true; saveEngine();
        stageOverlay.classList.remove("hidden"); floatingPill.classList.add("hidden");
        document.body.classList.add("stage-open");
        ensureCanvasLoop(); syncStageAudio(true); syncAllUI();
    }

    function closeStageOverlay(exitFullscreen) {
        if (isStrictScreenLocked()) return;
        engine.overlayOpen = false; previewStageOverride = null; openDrawer = null; saveEngine();
        stageOverlay.classList.add("hidden"); document.body.classList.remove("stage-open");
        if (!customVideoEl.paused) customVideoEl.pause();
        if (window.FocusFlowAudio) window.FocusFlowAudio.stop();
        if (exitFullscreen !== false && document.fullscreenElement) document.exitFullscreen().catch(() => {});
        syncAllUI();
    }

    function syncAllUI() {
        syncZeroDistractionState();
        const masterSec = getDailyMasterSec();
        const masterStr = formatHMS(masterSec);
        const goalMins = getDailyGoalMins();
        const goalPct = Math.min(100, Math.round((masterSec / (goalMins * 60)) * 100));
        const info = getActiveSessionInfo();
        const locked = isAnySessionLocked();
        const strictLocked = isStrictScreenLocked();
        const stIdx = getCurrentStageIndex();
        const worldObj = WORLDS[engine.visualMode] || WORLDS.boy;
        const stageInfo = worldObj.stages[stIdx];
        const trackKey = stageInfo.ambience;
        const badgeText = (!locked && previewStageOverride !== null) ? `${stageInfo.short} • Preview` : stageInfo.short;

        const masterClockEl = document.getElementById("master-day-clock");
        if (masterClockEl) masterClockEl.textContent = masterStr;

        const homeStageIdx = Math.min(5, Math.floor(masterSec / TWO_HOURS));
        const homeMsBadge = document.getElementById("home-milestone-badge");
        if (homeMsBadge) homeMsBadge.textContent = HOME_STAGE_LABELS[homeStageIdx];

        const homeStrictPill = document.getElementById("home-strict-pill");
        if (homeStrictPill) homeStrictPill.classList.toggle("hidden", !engine.strictMode);

        const homeGoalText = document.getElementById("home-goal-text");
        const homeGoalFill = document.getElementById("home-goal-fill");
        if (homeGoalText) homeGoalText.textContent = `${formatDurationLabel(Math.floor(masterSec / 60))} / ${formatDurationLabel(goalMins)} goal`;
        if (homeGoalFill) homeGoalFill.style.width = `${goalPct}%`;

        document.querySelectorAll(".goal-preset-btn").forEach((btn) => {
            btn.classList.toggle("active", parseInt(btn.getAttribute("data-goal-mins"), 10) === goalMins);
        });

        const modePill = document.getElementById("active-mode-pill");
        if (modePill) {
            const prefix = engine.strictMode ? "Strict" : "Normal";
            const kind = engine.mode === "flow" ? "Flow" : "Pomodoro";
            modePill.textContent = `${prefix} • ${kind}`;
        }
        const labelPill = document.getElementById("active-label-pill");
        if (labelPill) labelPill.textContent = engine.label || "Study";

        const pomoSub = document.getElementById("pomo-mode-sub");
        const flowSub = document.getElementById("flow-mode-sub");
        if (pomoSub) pomoSub.textContent = engine.strictMode ? "Locked 50m study + 10m break" : "Focus & break shifts";
        if (flowSub) flowSub.textContent = engine.strictMode ? "Locked minimum 1 hour study" : "Unbounded stopwatch";

        document.querySelectorAll(".strict-seg-btn").forEach((btn) => {
            const isStrictBtn = btn.getAttribute("data-strict-mode") === "strict";
            btn.classList.toggle("active", isStrictBtn === engine.strictMode);
            btn.disabled = locked;
        });

        const launchSwitcher = document.getElementById("launch-mode-switcher");
        if (launchSwitcher) launchSwitcher.classList.toggle("is-locked", locked);
        document.querySelectorAll(".mode-cascade-btn").forEach((btn) => {
            const active = btn.getAttribute("data-launch-mode") === engine.mode;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-selected", String(active));
            btn.disabled = locked;
        });

        const labelPickerEl = document.getElementById("label-picker");
        if (labelPickerEl) {
            labelPickerEl.classList.toggle("labels-locked", locked);
            labelPickerEl.querySelectorAll(".label-pill, .label-manage-tile").forEach((b) => { b.disabled = locked; });
        }

        const launchStartBtn = document.getElementById("btn-launch-start");
        if (launchStartBtn) {
            if (info.running) launchStartBtn.textContent = "Return to Study";
            else if (info.started) launchStartBtn.textContent = "Resume";
            else launchStartBtn.textContent = "Start";
        }

        const backBtn = document.getElementById("ff-stage-back");
        if (backBtn) {
            backBtn.disabled = strictLocked;
            backBtn.textContent = strictLocked ? "🔒 Strict" : "← Back";
        }

        document.getElementById("ff-stage-master").textContent = `TODAY ${masterStr}`;
        const msFillEl = document.getElementById("ff-ms-fill");
        const nextMsEl = document.getElementById("ff-stage-next-ms");
        if (msFillEl && nextMsEl) {
            const pct = masterSec >= TWO_HOURS * 3 ? 100 : Math.round(((masterSec % TWO_HOURS) / TWO_HOURS) * 100);
            msFillEl.style.width = `${pct}%`;
            nextMsEl.textContent = masterSec >= TWO_HOURS * 3 ? "MAX 6H+" : `NEXT ${(Math.floor(masterSec / TWO_HOURS) + 1) * 2}H`;
        }

        document.getElementById("ff-stage-prev")?.classList.toggle("hidden", locked);
        document.getElementById("ff-stage-next")?.classList.toggle("hidden", locked);
        document.getElementById("ff-stage-badge").textContent = badgeText;

        const muteBtn = document.getElementById("ff-stage-mute");
        if (muteBtn) {
            muteBtn.innerHTML = engine.ambienceMuted ? SVG_VOL_OFF : SVG_VOL_ON;
            muteBtn.classList.toggle("is-muted", engine.ambienceMuted);
        }

        const lblCol = typeof window.getLabelColor === "function" ? window.getLabelColor(engine.label) : "#c85a3a";
        document.getElementById("ff-stage-label-dot").style.background = lblCol;
        document.getElementById("ff-stage-label-text").textContent = engine.strictMode
            ? `${engine.label || "Study"} • STRICT`
            : (engine.label || "Study");
        document.getElementById("ff-stage-clock").textContent = info.clockText;
        document.getElementById("ff-stage-status").textContent = info.statusText;

        const stageToggleBtn = document.getElementById("ff-stage-toggle");
        const foldedToggleBtn = document.getElementById("ff-folded-toggle");
        if (stageToggleBtn) {
            stageToggleBtn.textContent = info.primaryBtnText;
            stageToggleBtn.disabled = strictLocked;
        }
        if (foldedToggleBtn) {
            foldedToggleBtn.textContent = info.primaryBtnText;
            foldedToggleBtn.disabled = strictLocked;
        }
        document.getElementById("ff-folded-clock").textContent = info.clockText;

        const resetBtn = document.getElementById("ff-stage-reset");
        if (resetBtn) resetBtn.disabled = strictLocked;

        const hudBody = document.getElementById("ff-hud-collapsible-body");
        const hudFolded = document.getElementById("ff-hud-folded-row");
        const collapseBtn = document.getElementById("ff-hud-collapse-btn");
        if (hudBody && hudFolded) {
            hudBody.classList.toggle("hidden", engine.hudCompact);
            hudFolded.classList.toggle("hidden", !engine.hudCompact);
        }
        if (collapseBtn) {
            collapseBtn.classList.toggle("hidden", engine.hudCompact);
            collapseBtn.setAttribute("aria-expanded", String(!engine.hudCompact));
        }

        const actionsEl = document.getElementById("ff-stage-actions");
        if (actionsEl) {
            actionsEl.classList.toggle("is-flow", engine.mode === "flow");
            actionsEl.classList.toggle("is-pomo", engine.mode !== "flow");
        }
        const finishBtn = document.getElementById("ff-stage-finish");
        if (finishBtn) {
            const elapsedFlow = getFlowElapsedSec();
            const minRequired = engine.strictMode ? STRICT_FLOW_MIN_SEC : 60;
            finishBtn.disabled = engine.mode !== "flow" || elapsedFlow < minRequired;
            if (engine.mode === "flow" && engine.strictMode && elapsedFlow < STRICT_FLOW_MIN_SEC) {
                const leftMin = Math.max(1, Math.ceil((STRICT_FLOW_MIN_SEC - elapsedFlow) / 60));
                finishBtn.textContent = `Lock (${leftMin}m)`;
            } else {
                finishBtn.textContent = "Finish & Save";
            }
        }

        const modeRowEl = document.getElementById("ff-stage-mode-row");
        if (modeRowEl) modeRowEl.classList.toggle("is-locked", locked);
        document.querySelectorAll(".ff-stage-mode-btn").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-stage-mode") === engine.mode);
            b.disabled = locked;
        });

        const pomoShiftsEl = document.getElementById("ff-pomo-shifts");
        if (pomoShiftsEl) {
            pomoShiftsEl.classList.toggle("hidden", engine.mode !== "pomodoro" || engine.strictMode);
            pomoShiftsEl.classList.toggle("shifts-locked", locked);
            pomoShiftsEl.querySelectorAll(".ff-shift-btn").forEach((b) => {
                b.classList.toggle("active", b.getAttribute("data-shift") === engine.pomoPhase);
                b.disabled = locked;
            });
        }

        document.getElementById("ff-drawer-ambience")?.classList.toggle("hidden", openDrawer !== "ambience");
        document.getElementById("ff-drawer-scene")?.classList.toggle("hidden", openDrawer !== "scene");
        document.getElementById("ff-custom-hint")?.classList.toggle("hidden", engine.visualMode !== "custom");
        document.getElementById("ff-dock-scene").textContent = `World: ${worldObj.name}`;
        document.getElementById("ff-dock-ambience").textContent = engine.ambienceMuted
            ? "Audio: Muted"
            : `Audio: ${MILESTONE_TRACK_SHORT[trackKey] || "Dawn"}`;

        const syncLbl = document.getElementById("ff-audio-sync-label");
        if (syncLbl) {
            syncLbl.textContent = engine.ambienceMuted
                ? "Audio Muted"
                : `Milestone Sync: ${MILESTONE_TRACK_NAMES[trackKey] || "Dawn Breeze (0–2h)"}`;
        }
        const drawerMuteBtn = document.getElementById("ff-drawer-mute-btn");
        if (drawerMuteBtn) {
            drawerMuteBtn.textContent = engine.ambienceMuted ? "Unmute" : "Mute";
            drawerMuteBtn.classList.toggle("active", engine.ambienceMuted);
        }

        document.querySelectorAll("#ff-stage-scene-pills .ff-drawer-pill").forEach((b) => b.classList.toggle("active", b.getAttribute("data-sc") === engine.visualMode));
        const volPct = Math.round(engine.ambienceVolume * 100);
        const volSlider = document.getElementById("ff-stage-amb-vol");
        if (volSlider) volSlider.value = String(volPct);
        const volPctEl = document.getElementById("ff-stage-vol-pct");
        if (volPctEl) volPctEl.textContent = `${volPct}%`;

        const showPill = !engine.overlayOpen && info.started && !isHomePage && !strictLocked;
        const wasHidden = floatingPill.classList.contains("hidden");
        floatingPill.classList.toggle("hidden", !showPill);
        if (showPill) {
            pillTag.textContent = engine.mode === "flow" ? "FLOW" : "POMO";
            pillTime.textContent = info.clockText;
            pillToggleBtn.innerHTML = info.running ? SVG_PAUSE : SVG_PLAY;
            pillDot.classList.toggle("is-running", info.running);
            if (wasHidden) applyPillPosition();
        }
    }

    // Event Wiring
    document.querySelectorAll(".strict-seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (isAnySessionLocked()) return;
            engine.strictMode = btn.getAttribute("data-strict-mode") === "strict";
            if (!engine.pomoLocked && !engine.pomoRunning) {
                engine.pomoPhase = "focus";
                engine.customFocusMins = null;
                engine.pomoRemaining = getPhaseFullSec("focus");
            }
            saveEngine(); syncAllUI();
        });
    });

    const strictInfoModal = document.getElementById("strict-info-modal");
    document.getElementById("btn-strict-info")?.addEventListener("click", (e) => {
        e.stopPropagation();
        strictInfoModal?.classList.remove("hidden");
    });
    document.getElementById("btn-close-strict-info")?.addEventListener("click", () => strictInfoModal?.classList.add("hidden"));
    document.getElementById("btn-strict-info-ok")?.addEventListener("click", () => strictInfoModal?.classList.add("hidden"));
    strictInfoModal?.addEventListener("click", (e) => {
        if (e.target === strictInfoModal) strictInfoModal.classList.add("hidden");
    });

    document.querySelectorAll(".mode-cascade-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (isAnySessionLocked()) return;
            engine.mode = btn.getAttribute("data-launch-mode") === "flow" ? "flow" : "pomodoro";
            if (engine.mode === "pomodoro" && !engine.pomoLocked && !engine.pomoRunning) {
                engine.customFocusMins = null;
                engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
            }
            saveEngine(); syncAllUI();
        });
    });

    document.querySelectorAll(".goal-preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const raw = btn.getAttribute("data-goal-mins");
            if (raw === "custom") {
                const parsed = parseInt(prompt("Set daily focus goal (minutes, e.g. 360 for 6h):", String(getDailyGoalMins())) || "", 10);
                if (parsed && parsed >= 10 && parsed <= 960) setDailyGoalMins(parsed);
            } else setDailyGoalMins(parseInt(raw, 10));
        });
    });

    const taskInput = document.getElementById("task-input");
    if (taskInput) {
        taskInput.value = engine.task || "";
        taskInput.addEventListener("input", () => {
            engine.task = taskInput.value;
            engine.taskId = null; // Unlink armed To-Do task if manually overwritten
            saveEngine();
        });
    }

    document.getElementById("btn-launch-start")?.addEventListener("click", () => {
        const info = getActiveSessionInfo();
        if (!info.running) { if (engine.mode === "flow") startFlow(); else startPomo(); }
        openStageOverlay();
    });
    document.getElementById("btn-launch-stage")?.addEventListener("click", openStageOverlay);

    document.getElementById("ff-stage-back")?.addEventListener("click", () => closeStageOverlay(true));
    document.getElementById("ff-stage-toggle")?.addEventListener("click", toggleCurrentMode);
    document.getElementById("ff-folded-toggle")?.addEventListener("click", toggleCurrentMode);
    document.getElementById("ff-stage-finish")?.addEventListener("click", finishAndSaveFlow);
    document.getElementById("ff-stage-reset")?.addEventListener("click", resetCurrentMode);

    document.getElementById("ff-hud-collapse-btn")?.addEventListener("click", () => {
        engine.hudCompact = true; openDrawer = null; saveEngine(); syncAllUI();
    });
    document.getElementById("ff-hud-expand-btn")?.addEventListener("click", () => {
        engine.hudCompact = false; saveEngine(); syncAllUI();
    });

    function toggleAudioMute() {
        engine.ambienceMuted = !engine.ambienceMuted;
        saveEngine(); syncStageAudio(true); syncAllUI();
    }

    document.getElementById("ff-stage-mute")?.addEventListener("click", toggleAudioMute);
    document.getElementById("ff-drawer-mute-btn")?.addEventListener("click", toggleAudioMute);

    document.getElementById("ff-stage-fs")?.addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else if (stageOverlay.requestFullscreen) stageOverlay.requestFullscreen().catch(() => {});
    });

    document.querySelectorAll(".ff-stage-mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (isAnySessionLocked()) return;
            engine.mode = btn.getAttribute("data-stage-mode") === "flow" ? "flow" : "pomodoro";
            saveEngine(); syncAllUI();
        });
    });

    document.querySelectorAll(".ff-shift-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (isAnySessionLocked() || engine.strictMode) return;
            const shift = btn.getAttribute("data-shift");
            if (!["focus", "short", "long"].includes(shift)) return;
            engine.pomoPhase = shift;
            engine.customFocusMins = null;
            engine.pomoRemaining = getPhaseFullSec(shift);
            saveEngine(); syncAllUI();
        });
    });

    document.getElementById("ff-stage-prev")?.addEventListener("click", () => {
        if (isAnySessionLocked()) return;
        previewStageOverride = getCurrentStageIndex() - 1; syncStageAudio(true); syncAllUI();
    });
    document.getElementById("ff-stage-next")?.addEventListener("click", () => {
        if (isAnySessionLocked()) return;
        previewStageOverride = getCurrentStageIndex() + 1; syncStageAudio(true); syncAllUI();
    });
    document.getElementById("ff-stage-badge")?.addEventListener("click", () => {
        if (isAnySessionLocked()) return;
        previewStageOverride = null; syncStageAudio(true); syncAllUI();
    });

    document.getElementById("ff-dock-ambience")?.addEventListener("click", () => { openDrawer = openDrawer === "ambience" ? null : "ambience"; syncAllUI(); });
    document.getElementById("ff-dock-scene")?.addEventListener("click", () => { openDrawer = openDrawer === "scene" ? null : "scene"; syncAllUI(); });

    document.getElementById("ff-stage-amb-vol")?.addEventListener("input", (e) => {
        const val = Math.max(0, Math.min(1, Number(e.target.value) / 100));
        engine.ambienceVolume = val;
        if (val > 0 && engine.ambienceMuted) engine.ambienceMuted = false;
        saveEngine(); syncStageAudio(true); syncAllUI();
    });

    document.querySelectorAll("#ff-stage-scene-pills .ff-drawer-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            const sc = btn.getAttribute("data-sc");
            if (!WORLDS[sc]) return;
            engine.visualMode = sc; saveEngine(); syncStageAudio(true); syncAllUI();
        });
    });

    pillToggleBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleCurrentMode(); });
    pillExpandBtn.addEventListener("click", (e) => { e.stopPropagation(); openStageOverlay(); });

    setInterval(() => {
        if (engine.pomoRunning && engine.pomoEndTime && Date.now() >= engine.pomoEndTime) { completePomoBlock(); return; }
        checkGoalReached(); syncAllUI();
    }, 500);

    if (engine.pomoRunning && engine.pomoEndTime && Date.now() >= engine.pomoEndTime) completePomoBlock();
    else if (!engine.pomoLocked && !engine.pomoRunning) engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);

    if (isStrictScreenLocked()) {
        openStageOverlay();
    } else if (isHomePage && engine.overlayOpen && (engine.pomoRunning || engine.flowRunning)) {
        openStageOverlay();
    } else {
        if (engine.overlayOpen) {
            engine.overlayOpen = false;
            saveEngine();
        }
        syncAllUI();
    }

    window.FocusFlowEngine = {
        openStage: openStageOverlay, closeStage: closeStageOverlay, syncAllUI,
        isLocked: isAnySessionLocked,
        isStrictLocked: isStrictScreenLocked,
        isRunning: () => Boolean(engine.pomoRunning || engine.flowRunning),
        getActiveLabel: () => engine.label,
        setActiveLabel: (lbl) => { if (isAnySessionLocked()) return; engine.label = lbl || "Study"; saveEngine(); syncAllUI(); },
        setTaskNote: (note) => {
            if (isAnySessionLocked()) return;
            engine.task = String(note || "").slice(0, 80);
            engine.taskId = null;
            if (taskInput) taskInput.value = engine.task;
            saveEngine();
        },
        launchFromBiku: (opts) => {
            const o = opts || {};
            if (isStrictScreenLocked()) {
                openStageOverlay();
                return { ok: false, message: "Strict Mode is currently locked." };
            }
            if (isAnySessionLocked()) {
                openStageOverlay();
                return { ok: true, message: "Opened your active study session." };
            }
            engine.mode = o.mode === "flow" ? "flow" : "pomodoro";
            engine.strictMode = Boolean(o.strictMode);
            if (o.task && o.task.title) {
                engine.task = String(o.task.title).slice(0, 80);
                engine.taskId = o.task.id != null ? o.task.id : null;
                if (o.task.label && getLabelsList().includes(o.task.label)) engine.label = o.task.label;
            } else if (o.fallbackTitle) {
                engine.task = String(o.fallbackTitle).slice(0, 80);
                engine.taskId = null;
            }
            if (taskInput) taskInput.value = engine.task || "";

            if (engine.mode === "flow") {
                engine.customFocusMins = null;
                saveEngine();
                startFlow();
            } else {
                engine.pomoPhase = "focus";
                const mins = engine.strictMode ? 50 : (parseInt(o.minutes, 10) || (Number(getSettingsSafe().focus) || 25));
                engine.customFocusMins = engine.strictMode ? null : mins;
                engine.pomoRemaining = mins * 60;
                engine.pomoLocked = true;
                saveEngine();
                startPomo();
            }
            openStageOverlay();
            return { ok: true, message: engine.strictMode ? "Strict Mode session started." : "Focus session started." };
        },
        onSettingsChanged: () => { if (!engine.pomoRunning && !engine.pomoLocked) { engine.customFocusMins = null; engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase); saveEngine(); } syncAllUI(); }
    };
})();
