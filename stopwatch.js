// ==========================================
// FOCUSFLOW STAGE ENGINE: WALKING LONE BOY,
// STRICT SESSION LOCK, AUTO-SYNC AUDIO & GOAL CELEBRATION
// ==========================================
(function () {
    const TWO_HOURS = 7200; // 2-hour milestone in seconds

    const STAGES = [
        { title: "0–2h • Golden Meadow Dawn",    ambience: "dawn" },
        { title: "2–4h • Crimson Lakeside",      ambience: "lakeside" },
        { title: "4–6h • Rainy Indigo Twilight", ambience: "rain" },
        { title: "6h+ • Starry Aurora Midnight", ambience: "midnight" }
    ];

    const AMBIENCE_LABELS = {
        auto: "Auto-Sync",
        dawn: "Dawn Breeze",
        lakeside: "Lakeside",
        rain: "Rainfall",
        midnight: "Midnight",
        off: "Muted"
    };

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
        } catch (e) {
            return fallback;
        }
    }

    function writeJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function pad2(n) { return String(Math.floor(Math.max(0, n))).padStart(2, "0"); }

    function formatHMS(totalSec) {
        const s = Math.max(0, Math.floor(totalSec));
        const h = Math.floor(s / 3600);
        const m = Math.floor((s % 3600) / 60);
        const sec = s % 60;
        return `${pad2(h)}:${pad2(m)}:${pad2(sec)}`;
    }

    function formatMS(totalSec) {
        const s = Math.max(0, Math.floor(totalSec));
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${pad2(m)}:${pad2(sec)}`;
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
        if (typeof sessionLabels !== "undefined" && Array.isArray(sessionLabels) && sessionLabels.length) {
            return sessionLabels;
        }
        return readJSON("ff_custom_labels", ["Study", "Coding", "Reading", "Work", "General"]);
    }

    function getDailyGoalMins() {
        if (typeof dailyGoalMins !== "undefined" && dailyGoalMins > 0) return dailyGoalMins;
        return Math.min(960, Math.max(10, parseInt(localStorage.getItem("ff_daily_goal") || "360", 10) || 360));
    }

    function setDailyGoalMins(newMins) {
        const val = Math.min(960, Math.max(10, parseInt(newMins, 10) || 360));
        localStorage.setItem("ff_daily_goal", String(val));
        if (typeof window.FocusFlowSetDailyGoal === "function") {
            window.FocusFlowSetDailyGoal(val);
        }
        syncAllUI();
    }

    // ==========================================
    // UNIFIED ENGINE STATE
    // ==========================================
    const cfgInit = getSettingsSafe();
    let engine = Object.assign({
        mode: "pomodoro",         // pomodoro | flow
        pomoPhase: "focus",       // focus | short | long
        pomoRemaining: cfgInit.focus * 60,
        pomoRunning: false,
        pomoLocked: false,
        pomoEndTime: null,
        flowRunning: false,
        flowStartedAt: null,
        flowAccumSec: 0,
        label: getLabelsList()[0] || "Study",
        task: "",
        visualMode: "boy",        // boy | custom
        ambienceMode: "auto",     // auto | dawn | lakeside | rain | midnight | off
        ambienceMuted: false,
        ambienceVolume: 0.45,
        overlayOpen: false,
        pillPos: null
    }, readJSON("ff_unified_engine", {}));

    if (engine.visualMode !== "boy" && engine.visualMode !== "custom") engine.visualMode = "boy";
    if (!AMBIENCE_LABELS[engine.ambienceMode]) engine.ambienceMode = "auto";
    if (!getLabelsList().includes(engine.label)) engine.label = getLabelsList()[0] || "Study";

    let previewStageOverride = null; // Only permitted while completely idle
    let isDraggingPill = false;
    let openDrawer = null; // null | "ambience" | "scene"
    let lastCustomStageLoaded = -1;
    let customVideoFailed = false;

    function saveEngine() { writeJSON("ff_unified_engine", engine); }

    function getPhaseFullSec(phase) {
        const cfg = getSettingsSafe();
        if (phase === "short") return (Number(cfg.short) || 5) * 60;
        if (phase === "long") return (Number(cfg.long) || 15) * 60;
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

    function getTodayLoggedSec() {
        const logs = (typeof historyLog !== "undefined" && Array.isArray(historyLog))
            ? historyLog
            : readJSON("ff_history", []);
        const tk = todayKey();
        let mins = 0;
        for (let i = 0; i < logs.length; i++) {
            if (logs[i] && logs[i].date === tk) mins += Number(logs[i].minutes) || 0;
        }
        return mins * 60;
    }

    function getDailyMasterSec() {
        let total = getTodayLoggedSec();
        total += getFlowElapsedSec();
        if (engine.pomoPhase === "focus" && (engine.pomoRunning || engine.pomoLocked)) {
            const full = getPhaseFullSec("focus");
            total += Math.max(0, full - getPomoRemainingSec());
        }
        return total;
    }

    function getAutoStageIndex() {
        return Math.min(3, Math.floor(getDailyMasterSec() / TWO_HOURS));
    }

    function getCurrentStageIndex() {
        // Strict lock: never allow preview once a session has started
        if (isAnySessionLocked()) {
            previewStageOverride = null;
            return getAutoStageIndex();
        }
        if (previewStageOverride !== null) {
            return ((previewStageOverride % 4) + 4) % 4;
        }
        return getAutoStageIndex();
    }

    function getActiveSessionInfo() {
        if (engine.mode === "flow") {
            const sec = getFlowElapsedSec();
            return {
                mode: "flow",
                running: engine.flowRunning,
                started: sec > 0 || engine.flowRunning,
                sec,
                clockText: formatHMS(sec),
                statusText: engine.flowRunning ? "FLOWING" : (sec > 0 ? "PAUSED" : "READY TO FLOW"),
                primaryBtnText: engine.flowRunning ? "Pause" : (sec > 0 ? "Resume" : "Start")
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
            statusText: engine.pomoRunning ? `${phaseName} ACTIVE` : (engine.pomoLocked ? "PAUSED" : `READY • ${phaseName}`),
            primaryBtnText: engine.pomoRunning ? "Pause" : (engine.pomoLocked ? "Resume" : "Start")
        };
    }

    // ==========================================
    // AUTO-SYNCED AMBIENCE BRIDGE
    // ==========================================
    function syncStageAudio(allowUnlock) {
        if (!window.FocusFlowAudio) return;
        const info = getActiveSessionInfo();
        const shouldPlay = engine.overlayOpen && !engine.ambienceMuted && engine.ambienceMode !== "off";

        if (!shouldPlay) {
            window.FocusFlowAudio.stop();
            return;
        }

        const stIdx = getCurrentStageIndex();
        const targetTrack = engine.ambienceMode === "auto"
            ? STAGES[stIdx].ambience
            : engine.ambienceMode;

        // Gentle ducking (50% volume) while paused/idle; full volume while running
        const effectiveVol = engine.ambienceVolume * (info.running ? 1 : 0.48);
        window.FocusFlowAudio.setTrack(targetTrack, effectiveVol, Boolean(allowUnlock));
    }

    // ==========================================
    // INJECT FULL-SCREEN STAGE, FLOATING PILL & GOAL CELEBRATION
    // ==========================================
    function injectGlobalUI() {
        if (document.getElementById("ff-fullscreen-stage")) return;

        const stageEl = document.createElement("div");
        stageEl.id = "ff-fullscreen-stage";
        stageEl.className = "ff-stage-overlay hidden";
        stageEl.setAttribute("role", "dialog");
        stageEl.setAttribute("aria-modal", "true");
        stageEl.setAttribute("aria-label", "Focus Stage");
        stageEl.innerHTML = `
            <canvas id="ff-stage-canvas"></canvas>
            <video id="ff-custom-video" class="ff-custom-video hidden" autoplay loop muted playsinline></video>

            <!-- Top HUD -->
            <div class="ff-stage-top">
                <button type="button" id="ff-stage-back" class="ff-stage-btn">← Back</button>

                <div class="ff-stage-progress-box">
                    <div class="ff-stage-progress-top">
                        <span id="ff-stage-master" class="ff-hud-master">TODAY 00:00:00</span>
                        <span id="ff-stage-next-ms" class="ff-hud-next">NEXT 2H</span>
                    </div>
                    <div class="ff-ms-track">
                        <div id="ff-ms-fill" class="ff-ms-fill" style="width: 0%;"></div>
                    </div>
                </div>

                <div class="ff-stage-top-actions">
                    <button type="button" id="ff-stage-mute" class="ff-stage-btn ff-icon-only" title="Toggle Soundscape" aria-label="Toggle Soundscape">${SVG_VOL_ON}</button>
                    <button type="button" id="ff-stage-fs" class="ff-stage-btn ff-icon-only" title="Fullscreen" aria-label="Fullscreen">${SVG_EXPAND}</button>
                </div>
            </div>

            <!-- Milestone Strip (Arrows auto-hide when session is active) -->
            <div class="ff-stage-milestone-bar">
                <button type="button" id="ff-stage-prev" class="ff-ms-arrow" aria-label="Preview Previous Milestone">◀</button>
                <button type="button" id="ff-stage-badge" class="ff-ms-badge" title="Live 2-hour milestone">0–2h • Golden Meadow Dawn</button>
                <button type="button" id="ff-stage-next" class="ff-ms-arrow" aria-label="Preview Next Milestone">▶</button>
            </div>

            <!-- Main Focus HUD -->
            <div class="ff-stage-hud">
                <div class="ff-stage-mode-row" id="ff-stage-mode-row" role="tablist" aria-label="Stage Clock Mode">
                    <button type="button" class="ff-stage-mode-btn active" data-stage-mode="pomodoro">Pomodoro</button>
                    <button type="button" class="ff-stage-mode-btn" data-stage-mode="flow">Focus Flow</button>
                </div>

                <div id="ff-pomo-shifts" class="ff-pomo-shifts" role="group" aria-label="Pomodoro Shifts">
                    <button type="button" class="ff-shift-btn active" data-shift="focus">Focus</button>
                    <button type="button" class="ff-shift-btn" data-shift="short">Short Break</button>
                    <button type="button" class="ff-shift-btn" data-shift="long">Long Break</button>
                </div>

                <div class="ff-stage-label-line">
                    <span id="ff-stage-label-dot" class="ff-stage-dot"></span>
                    <span id="ff-stage-label-text">Study</span>
                </div>

                <div id="ff-stage-clock" class="ff-stage-clock">25:00</div>
                <div id="ff-stage-status" class="ff-stage-status">READY • FOCUS</div>

                <!-- Zero-Jump Fixed Action Bar -->
                <div id="ff-stage-actions" class="ff-stage-actions is-pomo">
                    <button type="button" id="ff-stage-toggle" class="btn-primary ff-act-btn">Start</button>
                    <button type="button" id="ff-stage-finish" class="btn-secondary ff-act-btn" disabled>Finish &amp; Save</button>
                    <button type="button" id="ff-stage-reset" class="ff-stage-btn ff-reset-icon-btn" title="Reset Session" aria-label="Reset Session">${SVG_RESET}</button>
                </div>

                <div class="ff-stage-dock">
                    <button type="button" id="ff-dock-ambience" class="ff-dock-btn">Audio: Auto-Sync</button>
                    <button type="button" id="ff-dock-scene" class="ff-dock-btn">World: Lone Boy</button>
                </div>

                <!-- Ambience Drawer -->
                <div id="ff-drawer-ambience" class="ff-stage-drawer hidden">
                    <div class="ff-drawer-pills" id="ff-stage-amb-pills">
                        <button type="button" class="ff-drawer-pill active" data-amb="auto">Auto-Sync</button>
                        <button type="button" class="ff-drawer-pill" data-amb="dawn">Dawn</button>
                        <button type="button" class="ff-drawer-pill" data-amb="lakeside">Lakeside</button>
                        <button type="button" class="ff-drawer-pill" data-amb="rain">Rain</button>
                        <button type="button" class="ff-drawer-pill" data-amb="midnight">Midnight</button>
                        <button type="button" class="ff-drawer-pill" data-amb="off">Off</button>
                    </div>
                    <div class="ff-drawer-vol">
                        <span>Vol</span>
                        <input type="range" id="ff-stage-amb-vol" min="0" max="100" value="45" aria-label="Soundscape Volume">
                    </div>
                </div>

                <!-- World / Scene Drawer -->
                <div id="ff-drawer-scene" class="ff-stage-drawer hidden">
                    <div class="ff-drawer-pills" id="ff-stage-scene-pills">
                        <button type="button" class="ff-drawer-pill active" data-sc="boy">Walking Lone Boy</button>
                        <button type="button" class="ff-drawer-pill" data-sc="custom">Custom Clips</button>
                    </div>
                    <p id="ff-custom-hint" class="ff-custom-hint hidden">Place muted loops in scenes/stage-1.mp4 to stage-4.mp4 (falls back to Walking Lone Boy if missing).</p>
                </div>
            </div>
        `;

        const pillEl = document.createElement("div");
        pillEl.id = "ff-floating-pill";
        pillEl.className = "ff-floating-pill hidden";
        pillEl.setAttribute("aria-label", "Active Focus Timer");
        pillEl.innerHTML = `
            <span class="ff-pill-dot" id="ff-pill-dot"></span>
            <div class="ff-pill-main">
                <span class="ff-pill-tag" id="ff-pill-tag">POMO</span>
                <strong class="ff-pill-time" id="ff-pill-time">25:00</strong>
            </div>
            <button type="button" id="ff-pill-toggle" class="ff-pill-btn" title="Pause or Resume" aria-label="Pause or Resume">${SVG_PAUSE}</button>
            <button type="button" id="ff-pill-expand" class="ff-pill-btn" title="Open Focus Stage" aria-label="Open Focus Stage">${SVG_EXPAND}</button>
        `;

        const celebEl = document.createElement("div");
        celebEl.id = "ff-goal-celebration";
        celebEl.className = "ff-celeb-overlay hidden";
        celebEl.setAttribute("role", "dialog");
        celebEl.setAttribute("aria-modal", "true");
        celebEl.innerHTML = `
            <canvas id="ff-celeb-canvas"></canvas>
            <div class="ff-celeb-card">
                <div class="ff-celeb-trophy" aria-hidden="true">
                    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                </div>
                <span class="ff-celeb-kicker">DAILY MILESTONE UNLOCKED</span>
                <h2 id="ff-celeb-title" class="ff-celeb-title">6H GOAL ACHIEVED!</h2>
                <p id="ff-celeb-sub" class="ff-celeb-sub">You stayed locked in and crushed your target for today.</p>
                <div class="ff-celeb-stats">
                    <div class="ff-celeb-stat">
                        <span>TODAY</span>
                        <strong id="ff-celeb-total">06:00:00</strong>
                    </div>
                    <div class="ff-celeb-stat">
                        <span>STREAK</span>
                        <strong id="ff-celeb-streak">1d</strong>
                    </div>
                </div>
                <div class="ff-celeb-actions">
                    <button type="button" id="ff-celeb-keep" class="btn-primary">Keep Flowing</button>
                    <button type="button" id="ff-celeb-done" class="btn-secondary">Done for Today</button>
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

    // ==========================================
    // DRAGGABLE FLOATING PILL (NON-HOME PAGES ONLY)
    // ==========================================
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
            const x = Math.max(10, window.innerWidth - 216);
            const y = Math.max(10, window.innerHeight - 78);
            floatingPill.style.left = `${x}px`;
            floatingPill.style.top = `${y}px`;
            return;
        }
        const c = clampPillPosition(engine.pillPos.x, engine.pillPos.y);
        floatingPill.style.left = `${c.x}px`;
        floatingPill.style.top = `${c.y}px`;
    }

    (function setupPillDragging() {
        let moved = false;
        let startX = 0, startY = 0;
        let origLeft = 0, origTop = 0;

        floatingPill.addEventListener("pointerdown", (e) => {
            if (e.target.closest("button")) return;
            isDraggingPill = true;
            moved = false;
            startX = e.clientX;
            startY = e.clientY;
            const rect = floatingPill.getBoundingClientRect();
            origLeft = rect.left;
            origTop = rect.top;
            floatingPill.setPointerCapture(e.pointerId);
            floatingPill.classList.add("is-dragging");
        });

        floatingPill.addEventListener("pointermove", (e) => {
            if (!isDraggingPill) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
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
    // WALKING LONE BOY — 4-LAYER PARALLAX ENGINE
    // ==========================================
    let animRaf = null;
    let animTime = 0;
    let worldDist = 0;
    let walkFactor = 0; // Smoothly lerps 0 (idle) <-> 1 (walking)
    let walkPhase = 0;
    let lastFrameTs = 0;

    let renderedStageIdx = getCurrentStageIndex();
    let prevStageIdx = renderedStageIdx;
    let stageFade = 1; // 0..1 crossfade progress

    // Procedural seeds
    const stars = Array.from({ length: 130 }, (_, i) => ({
        x: Math.random(),
        y: Math.random() * 0.56,
        r: 0.7 + (i % 4) * 0.45,
        phase: Math.random() * Math.PI * 2,
        tint: i % 5 === 0 ? "#ffe5b4" : (i % 7 === 0 ? "#a8dadc" : "#ffffff")
    }));

    const birds = Array.from({ length: 6 }, (_, i) => ({
        x: 0.1 + i * 0.14,
        y: 0.16 + (i % 3) * 0.055,
        speed: 0.024 + (i % 3) * 0.008,
        flap: i * 1.1,
        scale: 0.75 + (i % 3) * 0.2
    }));

    const rainLayers = [
        // Far mist rain
        Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), sp: 0.48 + Math.random() * 0.2, len: 12, a: 0.14, w: 0.9 })),
        // Mid-ground rain
        Array.from({ length: 65 }, () => ({ x: Math.random(), y: Math.random(), sp: 0.78 + Math.random() * 0.25, len: 20, a: 0.28, w: 1.2 })),
        // Crisp foreground drops
        Array.from({ length: 35 }, () => ({ x: Math.random(), y: Math.random(), sp: 1.15 + Math.random() * 0.35, len: 28, a: 0.48, w: 1.6 }))
    ];

    const splashes = Array.from({ length: 18 }, (_, i) => ({
        x: (i * 0.061 + 0.03) % 1,
        phase: i * 0.37
    }));

    const fireflies = Array.from({ length: 24 }, (_, i) => ({
        x: Math.random(),
        y: 0.42 + Math.random() * 0.22,
        phase: i * 0.9,
        sp: 0.015 + Math.random() * 0.02
    }));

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
            const th = (24 + hSeed * 26) * scale;
            const tw = (11 + hSeed * 7) * scale;
            ctx.beginPath();
            ctx.moveTo(x, baseY - th);
            ctx.lineTo(x - tw * 0.55, baseY);
            ctx.lineTo(x + tw * 0.55, baseY);
            ctx.closePath();
            ctx.fill();
        }
    }

    function drawSceneryLayer(ctx, w, h, groundY, stageIdx, t, dist) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));

        // ================= STAGE 0: GOLDEN MEADOW DAWN =================
        if (stageIdx === 0) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#1d2d50");
            sky.addColorStop(0.38, "#6f4e7c");
            sky.addColorStop(0.72, "#e07a5f");
            sky.addColorStop(1, "#ffdfa8");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, h);

            // Multi-ring atmospheric rising sun + diagonal god-rays
            const sunX = w * 0.68;
            const sunY = groundY * 0.58;
            const sunR = Math.min(w, h) * 0.068;

            ctx.save();
            for (let r = 0; r < 5; r++) {
                const ang = -0.75 + r * 0.24 + Math.sin(t * 0.25 + r) * 0.03;
                ctx.save();
                ctx.translate(sunX, sunY);
                ctx.rotate(ang);
                const rg = ctx.createLinearGradient(0, 0, 0, h * 0.65);
                rg.addColorStop(0, "rgba(255, 232, 168, 0.16)");
                rg.addColorStop(1, "rgba(255, 232, 168, 0)");
                ctx.fillStyle = rg;
                ctx.beginPath();
                ctx.moveTo(-sunR * 0.45, 0);
                ctx.lineTo(sunR * 0.45, 0);
                ctx.lineTo(sunR * 2.4, h * 0.65);
                ctx.lineTo(-sunR * 2.4, h * 0.65);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            }
            ctx.restore();

            const bloom = ctx.createRadialGradient(sunX, sunY, sunR * 0.3, sunX, sunY, sunR * 4.2);
            bloom.addColorStop(0, "rgba(255, 248, 220, 0.95)");
            bloom.addColorStop(0.25, "rgba(255, 214, 130, 0.55)");
            bloom.addColorStop(0.6, "rgba(240, 140, 95, 0.16)");
            bloom.addColorStop(1, "transparent");
            ctx.fillStyle = bloom;
            ctx.fillRect(0, 0, w, groundY + 60);

            ctx.fillStyle = "#fff8dc";
            ctx.beginPath();
            ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
            ctx.fill();

            // Gliding distant birds
            ctx.strokeStyle = "rgba(42, 30, 52, 0.65)";
            ctx.lineWidth = 1.6 * dpr;
            birds.forEach((b) => {
                const bx = ((b.x - t * b.speed + 10) % 1.2 - 0.1) * w;
                const by = b.y * groundY + Math.sin(t * 2 + b.flap) * 6 * dpr;
                const wing = Math.sin(t * 6.5 + b.flap) * 4 * dpr * b.scale;
                const span = 7 * dpr * b.scale;
                ctx.beginPath();
                ctx.moveTo(bx - span, by - wing);
                ctx.quadraticCurveTo(bx - span * 0.4, by - 3 * dpr, bx, by);
                ctx.quadraticCurveTo(bx + span * 0.4, by - 3 * dpr, bx + span, by - wing);
                ctx.stroke();
            });

            // Parallax ridges + morning mist
            drawRidge(ctx, w, groundY * 0.84, h * 0.08, 0.0032 / dpr, dist * 0.12, "#7f5b78", groundY + 10);
            const mist = ctx.createLinearGradient(0, groundY * 0.72, 0, groundY);
            mist.addColorStop(0, "rgba(255, 224, 178, 0)");
            mist.addColorStop(1, "rgba(255, 224, 178, 0.35)");
            ctx.fillStyle = mist;
            ctx.fillRect(0, groundY * 0.72, w, groundY * 0.28);

            drawRidge(ctx, w, groundY * 0.93, h * 0.055, 0.0048 / dpr, dist * 0.28, "#3e3c56", groundY + 10);

            // Meadow ground
            const gnd = ctx.createLinearGradient(0, groundY, 0, h);
            gnd.addColorStop(0, "#1d2633");
            gnd.addColorStop(1, "#0d131a");
            ctx.fillStyle = gnd;
            ctx.fillRect(0, groundY, w, h - groundY);

            // Swaying grass blades along path edge
            ctx.strokeStyle = "#2b3847";
            ctx.lineWidth = 1.6 * dpr;
            const gStep = 14 * dpr;
            const gOff = (dist * 0.9) % gStep;
            for (let gx = -gStep; gx < w + gStep; gx += gStep) {
                const sway = Math.sin(t * 2.4 + gx * 0.04) * 4 * dpr;
                const gh = (7 + ((Math.round(gx) * 7) % 8)) * dpr;
                ctx.beginPath();
                ctx.moveTo(gx - gOff, groundY + 2 * dpr);
                ctx.quadraticCurveTo(gx - gOff + sway * 0.5, groundY - gh * 0.5, gx - gOff + sway, groundY - gh);
                ctx.stroke();
            }
            return;
        }

        // ================= STAGE 1: CRIMSON LAKESIDE SUNSET =================
        if (stageIdx === 1) {
            const lakeTop = groundY * 0.74;
            const sky = ctx.createLinearGradient(0, 0, 0, lakeTop);
            sky.addColorStop(0, "#16112e");
            sky.addColorStop(0.36, "#5c254d");
            sky.addColorStop(0.74, "#c94f4c");
            sky.addColorStop(1, "#f7a960");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, lakeTop);

            // Setting sun on the horizon
            const sunX = w * 0.5;
            const sunY = lakeTop - Math.min(w, h) * 0.025;
            const sunR = Math.min(w, h) * 0.078;
            const bloom = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 3.6);
            bloom.addColorStop(0, "rgba(255, 232, 165, 0.92)");
            bloom.addColorStop(0.35, "rgba(247, 138, 86, 0.48)");
            bloom.addColorStop(1, "transparent");
            ctx.fillStyle = bloom;
            ctx.fillRect(0, 0, w, lakeTop);

            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, w, lakeTop);
            ctx.clip();
            ctx.fillStyle = "#ffe5a3";
            ctx.beginPath();
            ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // Far shore mountains & pine silhouettes
            drawRidge(ctx, w, lakeTop, h * 0.06, 0.0036 / dpr, dist * 0.1, "#331a38", lakeTop + 4);
            drawPineTreeline(ctx, w, lakeTop + 2, dist * 0.22, "#1c1229", dpr * 0.85);

            // Calm shimmering lake band
            const lakeGrad = ctx.createLinearGradient(0, lakeTop, 0, groundY);
            lakeGrad.addColorStop(0, "#8f3b52");
            lakeGrad.addColorStop(0.55, "#3a2140");
            lakeGrad.addColorStop(1, "#1e162e");
            ctx.fillStyle = lakeGrad;
            ctx.fillRect(0, lakeTop, w, groundY - lakeTop);

            // Shimmering sun reflection column
            const rows = 14;
            for (let i = 0; i < rows; i++) {
                const frac = i / rows;
                const ry = lakeTop + 4 * dpr + frac * (groundY - lakeTop - 8 * dpr);
                const rw = (sunR * 1.9) * (1 - frac * 0.45) + Math.sin(t * 2.8 + i * 1.3) * 14 * dpr;
                const rx = sunX - rw / 2 + Math.sin(t * 1.9 + i) * 6 * dpr;
                ctx.fillStyle = `rgba(255, 210, 128, ${(0.55 - frac * 0.35).toFixed(2)})`;
                ctx.fillRect(rx, ry, rw, 2.2 * dpr);
            }

            // Lakeside boardwalk / path
            const gnd = ctx.createLinearGradient(0, groundY, 0, h);
            gnd.addColorStop(0, "#191326");
            gnd.addColorStop(1, "#0b0812");
            ctx.fillStyle = gnd;
            ctx.fillRect(0, groundY, w, h - groundY);

            // Passing warm roadside lanterns
            const lSpace = 220 * dpr;
            const lOff = (dist * 0.82) % lSpace;
            for (let lx = -lSpace; lx < w + lSpace; lx += lSpace) {
                const px = lx - lOff;
                const postH = 68 * dpr;
                ctx.fillStyle = "#120d1c";
                ctx.fillRect(px - 2 * dpr, groundY - postH, 4 * dpr, postH);
                ctx.fillRect(px - 2 * dpr, groundY - postH, 14 * dpr, 3 * dpr);

                const bulbX = px + 11 * dpr;
                const bulbY = groundY - postH + 5 * dpr;
                const lg = ctx.createRadialGradient(bulbX, bulbY, 1, bulbX, bulbY, 52 * dpr);
                lg.addColorStop(0, "rgba(255, 224, 130, 0.85)");
                lg.addColorStop(0.35, "rgba(255, 174, 82, 0.28)");
                lg.addColorStop(1, "transparent");
                ctx.fillStyle = lg;
                ctx.beginPath();
                ctx.arc(bulbX, bulbY, 52 * dpr, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#fff3c4";
                ctx.beginPath();
                ctx.arc(bulbX, bulbY, 3.2 * dpr, 0, Math.PI * 2);
                ctx.fill();
            }
            return;
        }

        // ================= STAGE 2: RAINY INDIGO TWILIGHT =================
        if (stageIdx === 2) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#080f1f");
            sky.addColorStop(0.55, "#152542");
            sky.addColorStop(1, "#263f63");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, h);

            drawRidge(ctx, w, groundY * 0.88, h * 0.065, 0.0038 / dpr, dist * 0.14, "#111e36", groundY + 8);
            drawPineTreeline(ctx, w, groundY + 2, dist * 0.3, "#0c1629", dpr * 0.95);

            // Wet twilight road
            const road = ctx.createLinearGradient(0, groundY, 0, h);
            road.addColorStop(0, "#111b2e");
            road.addColorStop(0.3, "#0b1220");
            road.addColorStop(1, "#060a12");
            ctx.fillStyle = road;
            ctx.fillRect(0, groundY, w, h - groundY);

            // Passing streetlamps + volumetric cones + wet ground reflections
            const lSpace = 240 * dpr;
            const lOff = (dist * 0.85) % lSpace;
            for (let lx = -lSpace; lx < w + lSpace; lx += lSpace) {
                const px = lx - lOff;
                const postH = 88 * dpr;
                ctx.fillStyle = "#080d18";
                ctx.fillRect(px - 2.2 * dpr, groundY - postH, 4.4 * dpr, postH);
                ctx.fillRect(px - 2 * dpr, groundY - postH, 18 * dpr, 3.2 * dpr);

                const bx = px + 14 * dpr;
                const by = groundY - postH + 4 * dpr;

                // Soft volumetric rain-lit cone
                const cone = ctx.createLinearGradient(bx, by, bx, groundY + 12 * dpr);
                cone.addColorStop(0, "rgba(182, 232, 255, 0.28)");
                cone.addColorStop(1, "rgba(182, 232, 255, 0)");
                ctx.fillStyle = cone;
                ctx.beginPath();
                ctx.moveTo(bx - 5 * dpr, by);
                ctx.lineTo(bx + 5 * dpr, by);
                ctx.lineTo(bx + 46 * dpr, groundY + 12 * dpr);
                ctx.lineTo(bx - 46 * dpr, groundY + 12 * dpr);
                ctx.closePath();
                ctx.fill();

                ctx.fillStyle = "#d8f5ff";
                ctx.beginPath();
                ctx.arc(bx, by, 3.6 * dpr, 0, Math.PI * 2);
                ctx.fill();

                // Wet road reflection streak
                const ref = ctx.createRadialGradient(bx, groundY + 14 * dpr, 2, bx, groundY + 14 * dpr, 38 * dpr);
                ref.addColorStop(0, "rgba(160, 224, 255, 0.24)");
                ref.addColorStop(1, "transparent");
                ctx.fillStyle = ref;
                ctx.fillRect(bx - 40 * dpr, groundY, 80 * dpr, 34 * dpr);
            }

            // 3 Depth Layers of Slanted Rain
            rainLayers.forEach((layer) => {
                ctx.strokeStyle = "#cdeeff";
                layer.forEach((r) => {
                    const ry = ((r.y + t * r.sp) % 1.12 - 0.06) * (groundY + 40 * dpr);
                    const rx = ((r.x - t * r.sp * 0.22 + 10) % 1) * w;
                    ctx.globalAlpha = r.a;
                    ctx.lineWidth = r.w * dpr;
                    ctx.beginPath();
                    ctx.moveTo(rx, ry);
                    ctx.lineTo(rx - r.len * 0.24 * dpr, ry + r.len * dpr);
                    ctx.stroke();
                });
            });
            ctx.globalAlpha = 1;

            // Micro-splashes hitting the wet path
            ctx.strokeStyle = "rgba(195, 236, 255, 0.42)";
            ctx.lineWidth = 1.2 * dpr;
            splashes.forEach((s) => {
                const cycle = (t * 2.2 + s.phase) % 1;
                const sx = ((s.x - dist * 0.0008) % 1 + 1) % 1 * w;
                const sy = groundY + (3 + (s.phase * 11) % 16) * dpr;
                const rad = cycle * 7 * dpr;
                ctx.globalAlpha = (1 - cycle) * 0.55;
                ctx.beginPath();
                ctx.ellipse(sx, sy, rad, rad * 0.32, 0, 0, Math.PI * 2);
                ctx.stroke();
            });
            ctx.globalAlpha = 1;
            return;
        }

        // ================= STAGE 3: STARRY AURORA MIDNIGHT =================
        const sky = ctx.createLinearGradient(0, 0, 0, groundY);
        sky.addColorStop(0, "#040814");
        sky.addColorStop(0.52, "#0a1730");
        sky.addColorStop(1, "#132c47");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Twinkling multi-tint starfield
        stars.forEach((s) => {
            const tw = 0.32 + 0.68 * Math.abs(Math.sin(t * 1.9 + s.phase));
            ctx.fillStyle = s.tint;
            ctx.globalAlpha = tw;
            ctx.beginPath();
            ctx.arc(s.x * w, s.y * h, s.r * dpr, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;

        // Undulating Aurora Borealis Curtains
        ctx.save();
        for (let ribbon = 0; ribbon < 2; ribbon++) {
            const baseY = groundY * (0.28 + ribbon * 0.14);
            const ag = ctx.createLinearGradient(0, baseY - 65 * dpr, 0, baseY + 55 * dpr);
            if (ribbon === 0) {
                ag.addColorStop(0, "rgba(78, 242, 200, 0)");
                ag.addColorStop(0.45, "rgba(78, 242, 200, 0.24)");
                ag.addColorStop(0.75, "rgba(88, 178, 255, 0.14)");
                ag.addColorStop(1, "rgba(168, 118, 255, 0)");
            } else {
                ag.addColorStop(0, "rgba(168, 118, 255, 0)");
                ag.addColorStop(0.5, "rgba(130, 215, 255, 0.18)");
                ag.addColorStop(1, "rgba(78, 242, 200, 0)");
            }
            ctx.fillStyle = ag;
            ctx.beginPath();
            ctx.moveTo(0, baseY + 60 * dpr);
            const step = Math.max(14, Math.floor(w / 32));
            for (let x = 0; x <= w + step; x += step) {
                const wave = Math.sin(x * 0.006 / dpr + t * (0.45 + ribbon * 0.2) + ribbon * 2) * 28 * dpr
                    + Math.cos(x * 0.011 / dpr - t * 0.35) * 14 * dpr;
                ctx.lineTo(x, baseY + wave - 35 * dpr);
            }
            ctx.lineTo(w, baseY + 60 * dpr);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        // Crisp Crescent Moon with soft halo
        const mx = w * 0.78;
        const my = groundY * 0.28;
        const mr = Math.min(w, h) * 0.036;
        const mGlow = ctx.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 3.2);
        mGlow.addColorStop(0, "rgba(235, 246, 255, 0.38)");
        mGlow.addColorStop(1, "transparent");
        ctx.fillStyle = mGlow;
        ctx.beginPath();
        ctx.arc(mx, my, mr * 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#f4f8ff";
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#081226";
        ctx.beginPath();
        ctx.arc(mx + mr * 0.42, my - mr * 0.14, mr * 0.88, 0, Math.PI * 2);
        ctx.fill();

        // Occasional shooting star
        const shoot = t % 8.5;
        if (shoot < 0.7) {
            const f = shoot / 0.7;
            const sx = w * (0.18 + f * 0.52);
            const sy = groundY * (0.16 + f * 0.28);
            const sg = ctx.createLinearGradient(sx, sy, sx - 64 * dpr, sy - 22 * dpr);
            sg.addColorStop(0, "rgba(255,255,255,0.95)");
            sg.addColorStop(1, "rgba(255,255,255,0)");
            ctx.strokeStyle = sg;
            ctx.lineWidth = 1.8 * dpr;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx - 64 * dpr, sy - 22 * dpr);
            ctx.stroke();
        }

        // Alpine ridges + midnight ground + gentle glowing motes
        drawRidge(ctx, w, groundY * 0.86, h * 0.085, 0.0034 / dpr, dist * 0.12, "#0d1f36", groundY + 10);
        drawRidge(ctx, w, groundY * 0.94, h * 0.048, 0.0052 / dpr, dist * 0.26, "#081221", groundY + 10);

        const gnd = ctx.createLinearGradient(0, groundY, 0, h);
        gnd.addColorStop(0, "#091321");
        gnd.addColorStop(1, "#04080f");
        ctx.fillStyle = gnd;
        ctx.fillRect(0, groundY, w, h - groundY);

        fireflies.forEach((f) => {
            const fx = ((f.x - dist * 0.0004 + Math.sin(t * 0.7 + f.phase) * 0.015) % 1 + 1) % 1 * w;
            const fy = groundY - (10 + ((f.phase * 19) % 44)) * dpr + Math.sin(t * 1.4 + f.phase) * 6 * dpr;
            const a = 0.2 + 0.65 * Math.abs(Math.sin(t * 1.8 + f.phase));
            ctx.fillStyle = `rgba(114, 242, 200, ${a.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(fx, fy, 1.8 * dpr, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    function drawWalkingBoy(ctx, w, groundY, stageIdx, t) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));
        const scale = Math.min(1.22, Math.max(0.85, (w / dpr) / 420)) * dpr;
        const bx = w * 0.34;
        const bob = Math.abs(Math.sin(walkPhase)) * 3.2 * scale * walkFactor;
        const breathe = Math.sin(t * 2.1) * 1.1 * scale * (1 - walkFactor);
        const by = groundY - bob;

        const strideA = Math.sin(walkPhase) * 0.56 * walkFactor;
        const strideB = -strideA;
        const armSwing = Math.sin(walkPhase) * 0.42 * walkFactor;
        const lean = 0.09 * walkFactor;

        const silCol = "#090c14";
        const rimCol = stageIdx === 0 ? "rgba(255, 224, 158, 0.55)"
            : stageIdx === 1 ? "rgba(255, 186, 118, 0.52)"
            : stageIdx === 2 ? "rgba(168, 224, 255, 0.42)"
            : "rgba(114, 242, 200, 0.45)";

        ctx.save();
        ctx.translate(bx, by);

        // Soft ground contact shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
        ctx.beginPath();
        ctx.ellipse(0, 2 * scale, 16 * scale, 3.6 * scale, 0, 0, Math.PI * 2);
        ctx.fill();

        const hipY = -28 * scale;
        const shoulderY = -53 * scale + breathe;

        function drawLeg(angle, isBack) {
            ctx.save();
            ctx.translate(0, hipY);
            ctx.rotate(angle);
            ctx.strokeStyle = isBack ? "#131926" : silCol;
            ctx.lineWidth = 6.2 * scale;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, 15 * scale);
            ctx.stroke();

            // Lower leg slight knee bend on backswing
            ctx.translate(0, 15 * scale);
            const kneeBend = angle < 0 ? -angle * 0.55 : 0.08 * walkFactor;
            ctx.rotate(kneeBend);
            ctx.lineWidth = 5.2 * scale;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(1.5 * scale, 13 * scale);
            ctx.stroke();
            ctx.restore();
        }

        // Back leg & back arm
        drawLeg(strideB, true);
        ctx.save();
        ctx.translate(0, shoulderY);
        ctx.rotate(lean + armSwing);
        ctx.strokeStyle = "#131926";
        ctx.lineWidth = 4.6 * scale;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 21 * scale);
        ctx.stroke();
        ctx.restore();

        // Backpack
        ctx.save();
        ctx.translate(-7 * scale, shoulderY + 4 * scale);
        ctx.rotate(lean);
        ctx.fillStyle = "#141b29";
        ctx.beginPath();
        ctx.roundRect(-9 * scale, 0, 11 * scale, 20 * scale, 4 * scale);
        ctx.fill();
        ctx.restore();

        // Torso / Coat silhouette
        ctx.save();
        ctx.translate(0, shoulderY);
        ctx.rotate(lean);
        ctx.fillStyle = silCol;
        ctx.beginPath();
        ctx.moveTo(-6 * scale, 0);
        ctx.lineTo(7 * scale, 0);
        ctx.lineTo(8 * scale, 27 * scale);
        ctx.lineTo(-8 * scale, 27 * scale);
        ctx.closePath();
        ctx.fill();
        // Subtle atmospheric rim light on front edge
        ctx.strokeStyle = rimCol;
        ctx.lineWidth = 1.3 * scale;
        ctx.beginPath();
        ctx.moveTo(7 * scale, 1 * scale);
        ctx.lineTo(8 * scale, 26 * scale);
        ctx.stroke();
        ctx.restore();

        // Front leg
        drawLeg(strideA, false);

        // Physics-swaying scarf trailing behind
        const scarfCol = stageIdx === 0 ? "#e07a5f"
            : stageIdx === 1 ? "#f2b880"
            : stageIdx === 2 ? "#74c0fc"
            : "#72f2c8";
        ctx.save();
        ctx.translate(-3 * scale, shoulderY + 2 * scale);
        ctx.strokeStyle = scarfCol;
        ctx.lineWidth = 4.2 * scale;
        ctx.lineCap = "round";
        const wind = 1 + walkFactor * 0.9;
        const w1 = Math.sin(t * 4.5) * 3.5 * scale * wind;
        const w2 = Math.cos(t * 3.8 + 1.2) * 5.2 * scale * wind;
        ctx.beginPath();
        ctx.moveTo(6 * scale, 0);
        ctx.lineTo(0, 1 * scale);
        ctx.quadraticCurveTo(-11 * scale, 3 * scale + w1, -22 * scale - walkFactor * 6 * scale, 6 * scale + w2);
        ctx.stroke();
        ctx.restore();

        // Head
        ctx.save();
        ctx.translate(2 * scale * lean * 4, shoulderY - 9 * scale);
        ctx.fillStyle = silCol;
        ctx.beginPath();
        ctx.arc(0, 0, 7.6 * scale, 0, Math.PI * 2);
        ctx.fill();
        // Rim highlight on face/forehead
        ctx.strokeStyle = rimCol;
        ctx.lineWidth = 1.3 * scale;
        ctx.beginPath();
        ctx.arc(0, 0, 7.5 * scale, -0.7, 0.7);
        ctx.stroke();
        ctx.restore();

        // Front arm (holds umbrella during Stage 2 Rainy Twilight)
        if (stageIdx === 2) {
            ctx.save();
            ctx.translate(2 * scale, shoulderY + 3 * scale);
            ctx.strokeStyle = silCol;
            ctx.lineWidth = 4.8 * scale;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(10 * scale, 6 * scale);
            ctx.lineTo(12 * scale, -3 * scale);
            ctx.stroke();

            // Umbrella shaft & arched canopy
            const ux = 12 * scale;
            const uy = -34 * scale;
            ctx.strokeStyle = "#1b263b";
            ctx.lineWidth = 2.2 * scale;
            ctx.beginPath();
            ctx.moveTo(ux, 3 * scale);
            ctx.lineTo(ux - 2 * scale, uy);
            ctx.stroke();

            ctx.fillStyle = "#10192b";
            ctx.strokeStyle = "rgba(182, 232, 255, 0.55)";
            ctx.lineWidth = 1.5 * scale;
            ctx.beginPath();
            ctx.arc(ux - 2 * scale, uy + 14 * scale, 26 * scale, Math.PI * 1.08, Math.PI * 1.92);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        } else {
            ctx.save();
            ctx.translate(1 * scale, shoulderY + 2 * scale);
            ctx.rotate(lean - armSwing);
            ctx.strokeStyle = silCol;
            ctx.lineWidth = 4.8 * scale;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, 21 * scale);
            ctx.stroke();
            ctx.restore();
        }

        ctx.restore();
    }

    function syncCustomClip(stageIdx) {
        if (engine.visualMode !== "custom") {
            customVideoEl.classList.add("hidden");
            if (!customVideoEl.paused) customVideoEl.pause();
            lastCustomStageLoaded = -1;
            return;
        }
        if (lastCustomStageLoaded === stageIdx && !customVideoFailed) {
            customVideoEl.classList.remove("hidden");
            if (customVideoEl.paused) customVideoEl.play().catch(() => {});
            return;
        }
        lastCustomStageLoaded = stageIdx;
        customVideoFailed = false;
        customVideoEl.src = `scenes/stage-${stageIdx + 1}.mp4`;
        customVideoEl.load();
        customVideoEl.play().then(() => {
            customVideoFailed = false;
            customVideoEl.classList.remove("hidden");
        }).catch(() => {
            customVideoFailed = true;
            customVideoEl.classList.add("hidden");
        });
    }

    customVideoEl.addEventListener("error", () => {
        customVideoFailed = true;
        customVideoEl.classList.add("hidden");
    });

    function renderStageCanvas(ts) {
        if (!engine.overlayOpen || document.hidden) {
            animRaf = null;
            lastFrameTs = 0;
            return;
        }
        if (!lastFrameTs) lastFrameTs = ts;
        const dt = Math.min(0.05, Math.max(0.001, (ts - lastFrameTs) / 1000));
        lastFrameTs = ts;
        animTime += dt;

        const info = getActiveSessionInfo();
        const targetWalk = info.running ? 1 : 0;
        walkFactor += (targetWalk - walkFactor) * Math.min(1, dt * 3.5);
        worldDist += dt * 52 * walkFactor;
        walkPhase += dt * 5.2 * walkFactor;

        const targetStage = getCurrentStageIndex();
        if (targetStage !== renderedStageIdx) {
            prevStageIdx = renderedStageIdx;
            renderedStageIdx = targetStage;
            stageFade = 0;
            syncStageAudio(false);
        }
        if (stageFade < 1) {
            stageFade = Math.min(1, stageFade + dt * 0.9);
        }

        const dpr = Math.min(1.75, window.devicePixelRatio || 1);
        const w = Math.max(300, Math.round(window.innerWidth * dpr));
        const h = Math.max(400, Math.round(window.innerHeight * dpr));
        if (stageCanvas.width !== w || stageCanvas.height !== h) {
            stageCanvas.width = w;
            stageCanvas.height = h;
        }

        syncCustomClip(renderedStageIdx);

        if (engine.visualMode === "custom" && !customVideoFailed) {
            stageCtx.clearRect(0, 0, w, h);
        } else {
            // Keep boy clearly above the bottom HUD on portrait phones & desktop
            const groundY = h > w ? h * 0.53 : h * 0.62;
            if (stageFade < 1 && prevStageIdx !== renderedStageIdx) {
                drawSceneryLayer(stageCtx, w, h, groundY, prevStageIdx, animTime, worldDist);
                stageCtx.save();
                stageCtx.globalAlpha = stageFade;
                drawSceneryLayer(stageCtx, w, h, groundY, renderedStageIdx, animTime, worldDist);
                stageCtx.restore();
            } else {
                drawSceneryLayer(stageCtx, w, h, groundY, renderedStageIdx, animTime, worldDist);
            }
            drawWalkingBoy(stageCtx, w, groundY, renderedStageIdx, animTime);
        }

        animRaf = requestAnimationFrame(renderStageCanvas);
    }

    function ensureCanvasLoop() {
        if (engine.overlayOpen && !document.hidden && !animRaf) {
            lastFrameTs = 0;
            animRaf = requestAnimationFrame(renderStageCanvas);
        }
    }

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) ensureCanvasLoop();
    });

    // ==========================================
    // GOAL ACHIEVEMENT CELEBRATION
    // ==========================================
    let celebRaf = null;
    let confettiPieces = [];

    function triggerGoalCelebration(goalMins, totalSec) {
        localStorage.setItem("ff_goal_celebrated_date", todayKey());

        const titleEl = document.getElementById("ff-celeb-title");
        const totalEl = document.getElementById("ff-celeb-total");
        const streakEl = document.getElementById("ff-celeb-streak");
        if (titleEl) titleEl.textContent = `${formatDurationLabel(goalMins).toUpperCase()} GOAL ACHIEVED!`;
        if (totalEl) totalEl.textContent = formatHMS(totalSec);
        if (streakEl && typeof computeOverviewStats === "function" && typeof historyLog !== "undefined") {
            const st = computeOverviewStats(historyLog);
            streakEl.textContent = `${Math.max(1, st.streak)}d`;
        }

        if (typeof playGoalFanfare === "function") playGoalFanfare();
        else if (typeof playChime === "function") playChime("harp");

        const colors = ["#ffd166", "#72f2c8", "#ff70a6", "#65a7d6", "#a58be8", "#ffffff"];
        confettiPieces = Array.from({ length: 110 }, () => ({
            x: Math.random() * window.innerWidth,
            y: -20 - Math.random() * window.innerHeight * 0.6,
            vx: (Math.random() - 0.5) * 140,
            vy: 120 + Math.random() * 210,
            size: 6 + Math.random() * 7,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 8,
            col: colors[Math.floor(Math.random() * colors.length)]
        }));

        celebOverlay.classList.remove("hidden");
        let lastTs = performance.now();

        function drawConfetti(now) {
            if (celebOverlay.classList.contains("hidden")) {
                celebRaf = null;
                return;
            }
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
            lastTs = now;
            if (celebCanvas.width !== window.innerWidth || celebCanvas.height !== window.innerHeight) {
                celebCanvas.width = window.innerWidth;
                celebCanvas.height = window.innerHeight;
            }
            celebCtx.clearRect(0, 0, celebCanvas.width, celebCanvas.height);

            confettiPieces.forEach((p) => {
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.rot += p.vr * dt;
                if (p.y > celebCanvas.height + 20) {
                    p.y = -16;
                    p.x = Math.random() * celebCanvas.width;
                }
                celebCtx.save();
                celebCtx.translate(p.x, p.y);
                celebCtx.rotate(p.rot);
                celebCtx.fillStyle = p.col;
                celebCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
                celebCtx.restore();
            });
            celebRaf = requestAnimationFrame(drawConfetti);
        }
        if (!celebRaf) celebRaf = requestAnimationFrame(drawConfetti);
    }

    function checkGoalReached() {
        const goalMins = getDailyGoalMins();
        const masterSec = getDailyMasterSec();
        if (masterSec < goalMins * 60) return;
        if (localStorage.getItem("ff_goal_celebrated_date") === todayKey()) return;
        if (!engine.pomoRunning && !engine.flowRunning && !engine.overlayOpen) return;
        triggerGoalCelebration(goalMins, masterSec);
    }

    document.getElementById("ff-celeb-keep")?.addEventListener("click", () => {
        celebOverlay.classList.add("hidden");
    });
    document.getElementById("ff-celeb-done")?.addEventListener("click", () => {
        celebOverlay.classList.add("hidden");
        if (engine.flowRunning) pauseFlow();
        if (engine.pomoRunning) pausePomo();
        closeStageOverlay(true);
    });

    // ==========================================
    // CORE CLOCK ACTIONS (STRICT STATE MACHINE)
    // ==========================================
    async function logSessionEntry(mins, fallbackTask) {
        const entry = {
            id: Date.now(),
            date: todayKey(),
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            minutes: Math.max(1, Math.round(mins)),
            label: engine.label || "General",
            task: (engine.task || "").trim() || fallbackTask || "Focused Session"
        };
        let saved = entry;
        if (typeof addLogToCloud === "function") saved = await addLogToCloud(entry);

        if (typeof historyLog !== "undefined" && Array.isArray(historyLog)) {
            historyLog.unshift(saved);
            writeJSON("ff_history", historyLog);
        } else {
            const arr = readJSON("ff_history", []);
            arr.unshift(saved);
            writeJSON("ff_history", arr);
        }

        if (typeof window.FocusFlowRefreshToday === "function") window.FocusFlowRefreshToday();
        if (typeof window.FocusFlowShowQuote === "function") window.FocusFlowShowQuote();
        checkGoalReached();
        return saved;
    }

    function startPomo() {
        engine.mode = "pomodoro";
        if (engine.pomoRunning) return;
        previewStageOverride = null; // Lock preview on start
        if (!engine.pomoLocked && engine.pomoRemaining <= 0) {
            engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        }
        engine.pomoRunning = true;
        engine.pomoLocked = true;
        engine.pomoEndTime = Date.now() + getPomoRemainingSec() * 1000;
        saveEngine();
        syncStageAudio(true);
        syncAllUI();
    }

    function pausePomo() {
        if (!engine.pomoRunning) return;
        engine.pomoRemaining = getPomoRemainingSec();
        engine.pomoRunning = false;
        engine.pomoEndTime = null;
        saveEngine();
        syncStageAudio(false);
        syncAllUI();
    }

    function resetPomo(skipConfirm) {
        const elapsed = getPhaseFullSec(engine.pomoPhase) - getPomoRemainingSec();
        if (!skipConfirm && engine.pomoLocked && elapsed >= 60) {
            if (!confirm("Reset this Pomodoro session? Unsaved progress will be lost.")) return;
        }
        engine.pomoRunning = false;
        engine.pomoLocked = false;
        engine.pomoEndTime = null;
        engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        saveEngine();
        syncStageAudio(false);
        syncAllUI();
    }

    async function completePomoBlock() {
        const completedPhase = engine.pomoPhase;
        const cfg = getSettingsSafe();
        engine.pomoRunning = false;
        engine.pomoLocked = false;
        engine.pomoEndTime = null;

        if (typeof playChime === "function") playChime();

        if (completedPhase === "focus") {
            await logSessionEntry(Number(cfg.focus) || 25, "Pomodoro Session");
            engine.pomoPhase = "short";
        } else {
            engine.pomoPhase = "focus";
        }

        engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        saveEngine();
        syncAllUI();

        if (cfg.autoStart) {
            setTimeout(() => startPomo(), 900);
        }
    }

    function startFlow() {
        engine.mode = "flow";
        if (engine.flowRunning) return;
        previewStageOverride = null; // Lock preview on start
        engine.flowRunning = true;
        engine.flowStartedAt = Date.now();
        saveEngine();
        syncStageAudio(true);
        syncAllUI();
    }

    function pauseFlow() {
        if (!engine.flowRunning) return;
        engine.flowAccumSec = getFlowElapsedSec();
        engine.flowRunning = false;
        engine.flowStartedAt = null;
        saveEngine();
        syncStageAudio(false);
        syncAllUI();
    }

    function resetFlow(skipConfirm) {
        const elapsed = getFlowElapsedSec();
        if (!skipConfirm && elapsed >= 60) {
            if (!confirm("Discard this Focus Flow session without saving?")) return;
        }
        engine.flowRunning = false;
        engine.flowStartedAt = null;
        engine.flowAccumSec = 0;
        saveEngine();
        syncStageAudio(false);
        syncAllUI();
    }

    async function finishAndSaveFlow() {
        const elapsed = getFlowElapsedSec();
        const mins = Math.floor(elapsed / 60);
        if (mins < 1) return;
        resetFlow(true);
        if (typeof playChime === "function") playChime();
        await logSessionEntry(mins, "Focus Flow Session");
        closeStageOverlay(false);
        const msg = document.getElementById("launch-status-msg");
        if (msg) {
            msg.textContent = `Saved ${mins} min under ${engine.label}.`;
            setTimeout(() => { msg.textContent = ""; }, 3000);
        }
        syncAllUI();
    }

    function toggleCurrentMode() {
        if (engine.mode === "flow") {
            if (engine.flowRunning) pauseFlow();
            else startFlow();
        } else {
            if (engine.pomoRunning) pausePomo();
            else startPomo();
        }
    }

    function resetCurrentMode() {
        if (engine.mode === "flow") resetFlow(false);
        else resetPomo(false);
    }

    // ==========================================
    // STAGE OPEN / CLOSE
    // ==========================================
    function openStageOverlay() {
        engine.overlayOpen = true;
        saveEngine();
        stageOverlay.classList.remove("hidden");
        floatingPill.classList.add("hidden");
        document.body.classList.add("stage-open");
        ensureCanvasLoop();
        syncStageAudio(true);
        syncAllUI();
    }

    function closeStageOverlay(exitFullscreen) {
        engine.overlayOpen = false;
        previewStageOverride = null;
        openDrawer = null;
        saveEngine();
        stageOverlay.classList.add("hidden");
        document.body.classList.remove("stage-open");
        if (!customVideoEl.paused) customVideoEl.pause();
        if (window.FocusFlowAudio) window.FocusFlowAudio.stop();
        if (exitFullscreen !== false && document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        }
        syncAllUI();
    }

    // ==========================================
    // MASTER UI SYNC
    // ==========================================
    function syncAllUI() {
        const masterSec = getDailyMasterSec();
        const masterStr = formatHMS(masterSec);
        const goalMins = getDailyGoalMins();
        const goalPct = Math.min(100, Math.round((masterSec / (goalMins * 60)) * 100));
        const info = getActiveSessionInfo();
        const locked = isAnySessionLocked();
        const stIdx = getCurrentStageIndex();
        const stageTitle = STAGES[stIdx].title + (!locked && previewStageOverride !== null ? " • Preview" : "");

        // 1. Home Launchpad
        const masterClockEl = document.getElementById("master-day-clock");
        if (masterClockEl) masterClockEl.textContent = masterStr;

        const homeMsBadge = document.getElementById("home-milestone-badge");
        if (homeMsBadge) homeMsBadge.textContent = `${["0–2h", "2–4h", "4–6h", "6h+"][getAutoStageIndex()]} STAGE`;

        const homeGoalText = document.getElementById("home-goal-text");
        const homeGoalFill = document.getElementById("home-goal-fill");
        if (homeGoalText) {
            const doneMins = Math.floor(masterSec / 60);
            homeGoalText.textContent = `${formatDurationLabel(doneMins)} / ${formatDurationLabel(goalMins)} goal`;
        }
        if (homeGoalFill) homeGoalFill.style.width = `${goalPct}%`;

        document.querySelectorAll(".goal-preset-btn").forEach((btn) => {
            const val = parseInt(btn.getAttribute("data-goal-mins"), 10);
            btn.classList.toggle("active", !isNaN(val) && val === goalMins);
        });

        const launchSwitcher = document.getElementById("launch-mode-switcher");
        if (launchSwitcher) launchSwitcher.classList.toggle("is-locked", locked);
        document.querySelectorAll(".clock-tab[data-launch-mode]").forEach((btn) => {
            const active = btn.getAttribute("data-launch-mode") === engine.mode;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-selected", String(active));
            btn.disabled = locked;
        });

        const launchStartBtn = document.getElementById("btn-launch-start");
        if (launchStartBtn) {
            if (info.running) launchStartBtn.textContent = "Return to Active Session";
            else if (info.started) launchStartBtn.textContent = "Resume Focus Session";
            else launchStartBtn.textContent = engine.mode === "flow" ? "Start Focus Flow" : "Start Pomodoro";
        }

        // 2. Full-Screen Stage HUD
        const stageMasterEl = document.getElementById("ff-stage-master");
        const stageNextMsEl = document.getElementById("ff-stage-next-ms");
        const msFillEl = document.getElementById("ff-ms-fill");
        const prevArrowEl = document.getElementById("ff-stage-prev");
        const nextArrowEl = document.getElementById("ff-stage-next");
        const badgeEl = document.getElementById("ff-stage-badge");
        const muteBtn = document.getElementById("ff-stage-mute");
        const modeRowEl = document.getElementById("ff-stage-mode-row");
        const pomoShiftsEl = document.getElementById("ff-pomo-shifts");
        const labelDotEl = document.getElementById("ff-stage-label-dot");
        const labelTextEl = document.getElementById("ff-stage-label-text");
        const stageClockEl = document.getElementById("ff-stage-clock");
        const stageStatusEl = document.getElementById("ff-stage-status");
        const actionsEl = document.getElementById("ff-stage-actions");
        const stageToggleEl = document.getElementById("ff-stage-toggle");
        const stageFinishEl = document.getElementById("ff-stage-finish");
        const dockSceneBtn = document.getElementById("ff-dock-scene");
        const dockAmbBtn = document.getElementById("ff-dock-ambience");

        if (stageMasterEl) stageMasterEl.textContent = `TODAY ${masterStr}`;
        if (msFillEl && stageNextMsEl) {
            const withinBlock = masterSec % TWO_HOURS;
            const nextHr = (Math.floor(masterSec / TWO_HOURS) + 1) * 2;
            const pct = masterSec >= TWO_HOURS * 3 ? 100 : Math.round((withinBlock / TWO_HOURS) * 100);
            msFillEl.style.width = `${pct}%`;
            stageNextMsEl.textContent = masterSec >= TWO_HOURS * 3 ? "MAX 6H+" : `NEXT ${nextHr}H`;
        }

        // Strict preview lock: hide arrows once active
        prevArrowEl?.classList.toggle("hidden", locked);
        nextArrowEl?.classList.toggle("hidden", locked);
        if (badgeEl) badgeEl.textContent = stageTitle;

        if (muteBtn) {
            const isMuted = engine.ambienceMuted || engine.ambienceMode === "off";
            muteBtn.innerHTML = isMuted ? SVG_VOL_OFF : SVG_VOL_ON;
            muteBtn.classList.toggle("is-muted", isMuted);
        }

        const lblCol = typeof window.getLabelColor === "function" ? window.getLabelColor(engine.label) : "#65a7d6";
        if (labelDotEl) labelDotEl.style.background = lblCol;
        if (labelTextEl) labelTextEl.textContent = engine.label || "Study";

        if (stageClockEl) stageClockEl.textContent = info.clockText;
        if (stageStatusEl) stageStatusEl.textContent = info.statusText;
        if (stageToggleEl) stageToggleEl.textContent = info.primaryBtnText;

        // Zero-jump fixed action bar
        if (actionsEl) {
            actionsEl.classList.toggle("is-flow", engine.mode === "flow");
            actionsEl.classList.toggle("is-pomo", engine.mode !== "flow");
        }
        if (stageFinishEl) {
            stageFinishEl.disabled = engine.mode !== "flow" || getFlowElapsedSec() < 60;
        }

        // Strict Mode & Break Locking (stays locked even when paused!)
        if (modeRowEl) modeRowEl.classList.toggle("is-locked", locked);
        document.querySelectorAll(".ff-stage-mode-btn").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-stage-mode") === engine.mode);
            b.disabled = locked;
        });

        if (pomoShiftsEl) {
            pomoShiftsEl.classList.toggle("hidden", engine.mode !== "pomodoro");
            pomoShiftsEl.classList.toggle("shifts-locked", locked);
            pomoShiftsEl.querySelectorAll(".ff-shift-btn").forEach((b) => {
                b.classList.toggle("active", b.getAttribute("data-shift") === engine.pomoPhase);
                b.disabled = locked;
            });
        }

        // Drawers
        document.getElementById("ff-drawer-ambience")?.classList.toggle("hidden", openDrawer !== "ambience");
        document.getElementById("ff-drawer-scene")?.classList.toggle("hidden", openDrawer !== "scene");
        document.getElementById("ff-custom-hint")?.classList.toggle("hidden", engine.visualMode !== "custom");

        if (dockSceneBtn) {
            dockSceneBtn.textContent = engine.visualMode === "custom" ? "World: Custom Clips" : "World: Lone Boy";
        }
        if (dockAmbBtn) {
            const label = engine.ambienceMuted ? "Muted" : (AMBIENCE_LABELS[engine.ambienceMode] || "Auto-Sync");
            dockAmbBtn.textContent = `Audio: ${label}`;
        }

        document.querySelectorAll("#ff-stage-amb-pills .ff-drawer-pill").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-amb") === engine.ambienceMode);
        });
        document.querySelectorAll("#ff-stage-scene-pills .ff-drawer-pill").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-sc") === engine.visualMode);
        });

        const volSlider = document.getElementById("ff-stage-amb-vol");
        if (volSlider) volSlider.value = String(Math.round(engine.ambienceVolume * 100));

        // 3. Smart Floating Pill (Hidden on index.html so it never blocks Launchpad buttons)
        const showPill = !engine.overlayOpen && info.started && !isHomePage;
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

    // ==========================================
    // EVENT WIRING
    // ==========================================
    document.querySelectorAll(".clock-tab[data-launch-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (isAnySessionLocked()) return;
            engine.mode = btn.getAttribute("data-launch-mode") === "flow" ? "flow" : "pomodoro";
            saveEngine();
            syncAllUI();
        });
    });

    document.querySelectorAll(".goal-preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const raw = btn.getAttribute("data-goal-mins");
            if (raw === "custom") {
                const input = prompt("Set daily focus goal (minutes, e.g. 360 for 6h):", String(getDailyGoalMins()));
                const parsed = parseInt(input || "", 10);
                if (parsed && parsed >= 10 && parsed <= 960) setDailyGoalMins(parsed);
            } else {
                setDailyGoalMins(parseInt(raw, 10));
            }
        });
    });

    const taskInput = document.getElementById("task-input");
    if (taskInput) {
        taskInput.value = engine.task || "";
        taskInput.addEventListener("input", () => {
            engine.task = taskInput.value;
            saveEngine();
        });
    }

    document.getElementById("btn-launch-start")?.addEventListener("click", () => {
        const info = getActiveSessionInfo();
        if (!info.running) {
            if (engine.mode === "flow") startFlow();
            else startPomo();
        }
        openStageOverlay();
    });

    document.getElementById("btn-launch-stage")?.addEventListener("click", openStageOverlay);
    document.getElementById("btn-open-stage-util")?.addEventListener("click", openStageOverlay);

    // Stage Controls
    document.getElementById("ff-stage-back")?.addEventListener("click", () => closeStageOverlay(true));
    document.getElementById("ff-stage-toggle")?.addEventListener("click", toggleCurrentMode);
    document.getElementById("ff-stage-finish")?.addEventListener("click", finishAndSaveFlow);
    document.getElementById("ff-stage-reset")?.addEventListener("click", resetCurrentMode);

    document.getElementById("ff-stage-mute")?.addEventListener("click", () => {
        if (engine.ambienceMode === "off") {
            engine.ambienceMode = "auto";
            engine.ambienceMuted = false;
        } else {
            engine.ambienceMuted = !engine.ambienceMuted;
        }
        saveEngine();
        syncStageAudio(true);
        syncAllUI();
    });

    document.getElementById("ff-stage-fs")?.addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else if (stageOverlay.requestFullscreen) stageOverlay.requestFullscreen().catch(() => {});
    });

    // Stage Mode & Pomodoro Shifts (strictly locked when active or paused)
    document.querySelectorAll(".ff-stage-mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (isAnySessionLocked()) return;
            engine.mode = btn.getAttribute("data-stage-mode") === "flow" ? "flow" : "pomodoro";
            saveEngine();
            syncAllUI();
        });
    });

    document.querySelectorAll(".ff-shift-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (isAnySessionLocked()) return;
            const shift = btn.getAttribute("data-shift");
            if (!["focus", "short", "long"].includes(shift)) return;
            engine.pomoPhase = shift;
            engine.pomoRemaining = getPhaseFullSec(shift);
            saveEngine();
            syncAllUI();
        });
    });

    // Milestone preview arrows (strictly idle-only)
    document.getElementById("ff-stage-prev")?.addEventListener("click", () => {
        if (isAnySessionLocked()) return;
        previewStageOverride = getCurrentStageIndex() - 1;
        syncStageAudio(true);
        syncAllUI();
    });
    document.getElementById("ff-stage-next")?.addEventListener("click", () => {
        if (isAnySessionLocked()) return;
        previewStageOverride = getCurrentStageIndex() + 1;
        syncStageAudio(true);
        syncAllUI();
    });
    document.getElementById("ff-stage-badge")?.addEventListener("click", () => {
        if (isAnySessionLocked()) return;
        previewStageOverride = null;
        syncStageAudio(true);
        syncAllUI();
    });

    // Drawers
    document.getElementById("ff-dock-ambience")?.addEventListener("click", () => {
        openDrawer = openDrawer === "ambience" ? null : "ambience";
        syncAllUI();
    });
    document.getElementById("ff-dock-scene")?.addEventListener("click", () => {
        openDrawer = openDrawer === "scene" ? null : "scene";
        syncAllUI();
    });

    document.querySelectorAll("#ff-stage-amb-pills .ff-drawer-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            const amb = btn.getAttribute("data-amb") || "auto";
            engine.ambienceMode = amb;
            engine.ambienceMuted = amb === "off";
            saveEngine();
            syncStageAudio(true);
            syncAllUI();
        });
    });

    document.getElementById("ff-stage-amb-vol")?.addEventListener("input", (e) => {
        engine.ambienceVolume = Math.max(0, Math.min(1, Number(e.target.value) / 100));
        saveEngine();
        syncStageAudio(true);
    });

    document.querySelectorAll("#ff-stage-scene-pills .ff-drawer-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            const sc = btn.getAttribute("data-sc");
            if (sc !== "boy" && sc !== "custom") return;
            engine.visualMode = sc;
            saveEngine();
            syncAllUI();
        });
    });

    // Floating Pill Buttons
    pillToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleCurrentMode();
    });
    pillExpandBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openStageOverlay();
    });

    // ==========================================
    // TICK LOOP & PUBLIC HOOKS
    // ==========================================
    setInterval(() => {
        if (engine.pomoRunning && engine.pomoEndTime && Date.now() >= engine.pomoEndTime) {
            completePomoBlock();
            return;
        }
        checkGoalReached();
        syncAllUI();
    }, 500);

    if (engine.pomoRunning && engine.pomoEndTime && Date.now() >= engine.pomoEndTime) {
        completePomoBlock();
    } else if (!engine.pomoLocked && !engine.pomoRunning) {
        engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
    }

    if (engine.overlayOpen) {
        openStageOverlay();
    } else {
        syncAllUI();
    }

    window.FocusFlowEngine = {
        openStage: openStageOverlay,
        closeStage: closeStageOverlay,
        syncAllUI,
        getActiveLabel: () => engine.label,
        setActiveLabel: (lbl) => {
            engine.label = lbl || "Study";
            saveEngine();
            syncAllUI();
        },
        onSettingsChanged: () => {
            if (!engine.pomoRunning && !engine.pomoLocked) {
                engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
                saveEngine();
            }
            syncAllUI();
        }
    };
})();
