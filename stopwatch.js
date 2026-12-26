// ==========================================
// FOCUSFLOW STAGE ENGINE: 3 PARALLAX WORLDS,
// STRICT SESSION LOCK, AUTO-SYNC AUDIO & GOAL CELEBRATION
// ==========================================
(function () {
    const TWO_HOURS = 7200; // 2-hour milestone in seconds

    const WORLDS = {
        boy: {
            name: "Lone Boy",
            stages: [
                { title: "0–2h • Golden Meadow Dawn",    ambience: "dawn" },
                { title: "2–4h • Crimson Lakeside",      ambience: "lakeside" },
                { title: "4–6h • Rainy Indigo Twilight", ambience: "rain" },
                { title: "6h+ • Starry Aurora Midnight", ambience: "midnight" }
            ]
        },
        train: {
            name: "Pixel Express",
            stages: [
                { title: "0–2h • Sunlit Coastal Viaduct", ambience: "dawn" },
                { title: "2–4h • Sakura Sunset Valley",   ambience: "lakeside" },
                { title: "4–6h • Neon Rain Metropolis",   ambience: "rain" },
                { title: "6h+ • Starlight Sky-Rail",      ambience: "midnight" }
            ]
        },
        observatory: {
            name: "Observatory",
            stages: [
                { title: "0–2h • Sunlit Windmill Terrace", ambience: "dawn" },
                { title: "2–4h • Floating Lantern Dusk",   ambience: "lakeside" },
                { title: "4–6h • Rainy Arcane Tower",      ambience: "rain" },
                { title: "6h+ • Celestial Meteor Watch",   ambience: "midnight" }
            ]
        },
        custom: {
            name: "Custom Clips",
            stages: [
                { title: "0–2h • Custom Clip 1", ambience: "dawn" },
                { title: "2–4h • Custom Clip 2", ambience: "lakeside" },
                { title: "4–6h • Custom Clip 3", ambience: "rain" },
                { title: "6h+ • Custom Clip 4",  ambience: "midnight" }
            ]
        }
    };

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
        visualMode: "boy",        // boy | train | observatory | custom
        ambienceMode: "auto",     // auto | dawn | lakeside | rain | midnight | off
        ambienceMuted: false,
        ambienceVolume: 0.45,
        overlayOpen: false,
        pillPos: null
    }, readJSON("ff_unified_engine", {}));

    if (!WORLDS[engine.visualMode]) engine.visualMode = "boy";
    if (!AMBIENCE_LABELS[engine.ambienceMode]) engine.ambienceMode = "auto";
    if (!getLabelsList().includes(engine.label)) engine.label = getLabelsList()[0] || "Study";

    let previewStageOverride = null; // Strictly idle-only
    let isDraggingPill = false;
    let openDrawer = null; // null | "ambience" | "scene"
    let lastCustomStageLoaded = -1;
    let customVideoReady = false;
    let celebPausedClock = null; // "pomo" | "flow" | null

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
        const worldObj = WORLDS[engine.visualMode] || WORLDS.boy;
        const targetTrack = engine.ambienceMode === "auto"
            ? worldObj.stages[stIdx].ambience
            : engine.ambienceMode;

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

            <div class="ff-stage-milestone-bar">
                <button type="button" id="ff-stage-prev" class="ff-ms-arrow" aria-label="Preview Previous Milestone">◀</button>
                <button type="button" id="ff-stage-badge" class="ff-ms-badge" title="Live 2-hour milestone">0–2h • Golden Meadow Dawn</button>
                <button type="button" id="ff-stage-next" class="ff-ms-arrow" aria-label="Preview Next Milestone">▶</button>
            </div>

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

                <div id="ff-stage-actions" class="ff-stage-actions is-pomo">
                    <button type="button" id="ff-stage-toggle" class="btn-primary ff-act-btn">Start</button>
                    <button type="button" id="ff-stage-finish" class="btn-secondary ff-act-btn" disabled>Finish &amp; Save</button>
                    <button type="button" id="ff-stage-reset" class="ff-stage-btn ff-reset-icon-btn" title="Reset Session" aria-label="Reset Session">${SVG_RESET}</button>
                </div>

                <div class="ff-stage-dock">
                    <button type="button" id="ff-dock-ambience" class="ff-dock-btn">Audio: Auto-Sync</button>
                    <button type="button" id="ff-dock-scene" class="ff-dock-btn">World: Lone Boy</button>
                </div>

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

                <div id="ff-drawer-scene" class="ff-stage-drawer hidden">
                    <div class="ff-drawer-pills" id="ff-stage-scene-pills">
                        <button type="button" class="ff-drawer-pill active" data-sc="boy">Lone Boy</button>
                        <button type="button" class="ff-drawer-pill" data-sc="train">Pixel Express</button>
                        <button type="button" class="ff-drawer-pill" data-sc="observatory">Observatory</button>
                        <button type="button" class="ff-drawer-pill" data-sc="custom">Custom Clips</button>
                    </div>
                    <p id="ff-custom-hint" class="ff-custom-hint hidden">Place loops in scenes/stage-1.mp4 to stage-4.mp4 (stays on Lone Boy if missing).</p>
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
    // SHARED PARALLAX ENGINE & PROCEDURAL SEEDS
    // ==========================================
    let animRaf = null;
    let animTime = 0;
    let worldDist = 0;
    let walkFactor = 0; // 0 (paused/idle) <-> 1 (active/moving)
    let walkPhase = 0;
    let drawerLift = 0; // Smoothly lifts horizon when drawer opens
    let lastFrameTs = 0;

    let renderedStageIdx = getCurrentStageIndex();
    let prevStageIdx = renderedStageIdx;
    let stageFade = 1;

    const stars = Array.from({ length: 135 }, (_, i) => ({
        x: Math.random(),
        y: Math.random() * 0.56,
        r: 0.75 + (i % 4) * 0.45,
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
        Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), sp: 0.52 + Math.random() * 0.22, len: 14, a: 0.22, w: 1.0 })),
        Array.from({ length: 72 }, () => ({ x: Math.random(), y: Math.random(), sp: 0.85 + Math.random() * 0.26, len: 23, a: 0.42, w: 1.35 })),
        Array.from({ length: 42 }, () => ({ x: Math.random(), y: Math.random(), sp: 1.24 + Math.random() * 0.35, len: 32, a: 0.68, w: 1.85 }))
    ];

    const splashes = Array.from({ length: 20 }, (_, i) => ({
        x: (i * 0.053 + 0.02) % 1,
        phase: i * 0.37
    }));

    const petals = Array.from({ length: 42 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        spX: 0.08 + Math.random() * 0.08,
        spY: 0.04 + Math.random() * 0.05,
        size: 3 + (i % 4) * 1.2,
        phase: Math.random() * Math.PI * 2
    }));

    const lanterns = Array.from({ length: 24 }, (_, i) => ({
        x: 0.06 + ((i * 0.19) % 0.88),
        y: Math.random(),
        sp: 0.022 + (i % 4) * 0.009,
        size: 5 + (i % 3) * 2.5,
        phase: i * 1.3
    }));

    const fireflies = Array.from({ length: 26 }, (_, i) => ({
        x: Math.random(),
        y: 0.4 + Math.random() * 0.24,
        phase: i * 0.9
    }));

    function drawTrueCrescent(ctx, cx, cy, r, col) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.24);
        const glow = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 3.1);
        glow.addColorStop(0, "rgba(235, 246, 255, 0.34)");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, r * 3.1, 0, Math.PI * 2);
        ctx.fill();

        const a0 = 0.32 * Math.PI;
        const a1 = 1.68 * Math.PI;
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

    function drawStarsAndAurora(ctx, w, h, groundY, t, dpr, includeAurora) {
        stars.forEach((s) => {
            const tw = 0.34 + 0.66 * Math.abs(Math.sin(t * 1.9 + s.phase));
            ctx.fillStyle = s.tint;
            ctx.globalAlpha = tw;
            ctx.beginPath();
            ctx.arc(s.x * w, s.y * h, s.r * dpr, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;

        if (includeAurora) {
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
        }

        // Periodic shooting star
        const shoot = t % 7.5;
        if (shoot < 0.72) {
            const f = shoot / 0.72;
            const sx = w * (0.16 + f * 0.56);
            const sy = groundY * (0.14 + f * 0.28);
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

    // ==========================================
    // WORLD 1: WALKING LONE BOY
    // ==========================================
    function drawBoyScenery(ctx, w, h, groundY, stageIdx, t, dist) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));

        if (stageIdx === 0) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#1d2d50");
            sky.addColorStop(0.38, "#6f4e7c");
            sky.addColorStop(0.72, "#e07a5f");
            sky.addColorStop(1, "#ffdfa8");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, h);

            const sunX = w * 0.68;
            const sunY = groundY * 0.56;
            const sunR = Math.min(w, h) * 0.068;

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

            drawRidge(ctx, w, groundY * 0.84, h * 0.08, 0.0032 / dpr, dist * 0.12, "#7f5b78", groundY + 10);
            const mist = ctx.createLinearGradient(0, groundY * 0.72, 0, groundY);
            mist.addColorStop(0, "rgba(255, 224, 178, 0)");
            mist.addColorStop(1, "rgba(255, 224, 178, 0.35)");
            ctx.fillStyle = mist;
            ctx.fillRect(0, groundY * 0.72, w, groundY * 0.28);
            drawRidge(ctx, w, groundY * 0.93, h * 0.055, 0.0048 / dpr, dist * 0.28, "#3e3c56", groundY + 10);

            const gnd = ctx.createLinearGradient(0, groundY, 0, h);
            gnd.addColorStop(0, "#1d2633");
            gnd.addColorStop(1, "#0d131a");
            ctx.fillStyle = gnd;
            ctx.fillRect(0, groundY, w, h - groundY);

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

        if (stageIdx === 1) {
            const lakeTop = groundY * 0.74;
            const sky = ctx.createLinearGradient(0, 0, 0, lakeTop);
            sky.addColorStop(0, "#16112e");
            sky.addColorStop(0.36, "#5c254d");
            sky.addColorStop(0.74, "#c94f4c");
            sky.addColorStop(1, "#f7a960");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, lakeTop);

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

            drawRidge(ctx, w, lakeTop, h * 0.06, 0.0036 / dpr, dist * 0.1, "#331a38", lakeTop + 4);
            drawPineTreeline(ctx, w, lakeTop + 2, dist * 0.22, "#1c1229", dpr * 0.85);

            const lakeGrad = ctx.createLinearGradient(0, lakeTop, 0, groundY);
            lakeGrad.addColorStop(0, "#8f3b52");
            lakeGrad.addColorStop(0.55, "#3a2140");
            lakeGrad.addColorStop(1, "#1e162e");
            ctx.fillStyle = lakeGrad;
            ctx.fillRect(0, lakeTop, w, groundY - lakeTop);

            for (let i = 0; i < 14; i++) {
                const frac = i / 14;
                const ry = lakeTop + 4 * dpr + frac * (groundY - lakeTop - 8 * dpr);
                const rw = (sunR * 1.9) * (1 - frac * 0.45) + Math.sin(t * 2.8 + i * 1.3) * 14 * dpr;
                const rx = sunX - rw / 2 + Math.sin(t * 1.9 + i) * 6 * dpr;
                ctx.fillStyle = `rgba(255, 210, 128, ${(0.55 - frac * 0.35).toFixed(2)})`;
                ctx.fillRect(rx, ry, rw, 2.2 * dpr);
            }

            const gnd = ctx.createLinearGradient(0, groundY, 0, h);
            gnd.addColorStop(0, "#191326");
            gnd.addColorStop(1, "#0b0812");
            ctx.fillStyle = gnd;
            ctx.fillRect(0, groundY, w, h - groundY);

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

        if (stageIdx === 2) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#080f1f");
            sky.addColorStop(0.55, "#152542");
            sky.addColorStop(1, "#263f63");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, h);

            drawRidge(ctx, w, groundY * 0.88, h * 0.065, 0.0038 / dpr, dist * 0.14, "#111e36", groundY + 8);
            drawPineTreeline(ctx, w, groundY + 2, dist * 0.3, "#0c1629", dpr * 0.95);

            const road = ctx.createLinearGradient(0, groundY, 0, h);
            road.addColorStop(0, "#111b2e");
            road.addColorStop(0.3, "#0b1220");
            road.addColorStop(1, "#060a12");
            ctx.fillStyle = road;
            ctx.fillRect(0, groundY, w, h - groundY);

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
                const cone = ctx.createLinearGradient(bx, by, bx, groundY + 12 * dpr);
                cone.addColorStop(0, "rgba(182, 232, 255, 0.32)");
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

                const ref = ctx.createRadialGradient(bx, groundY + 14 * dpr, 2, bx, groundY + 14 * dpr, 40 * dpr);
                ref.addColorStop(0, "rgba(160, 224, 255, 0.28)");
                ref.addColorStop(1, "transparent");
                ctx.fillStyle = ref;
                ctx.fillRect(bx - 40 * dpr, groundY, 80 * dpr, 34 * dpr);
            }

            drawRainDrops(ctx, w, groundY, t, dpr);

            ctx.strokeStyle = "rgba(195, 236, 255, 0.52)";
            ctx.lineWidth = 1.3 * dpr;
            splashes.forEach((s) => {
                const cycle = (t * 2.4 + s.phase) % 1;
                const sx = ((s.x - dist * 0.0008) % 1 + 1) % 1 * w;
                const sy = groundY + (3 + (s.phase * 11) % 16) * dpr;
                const rad = cycle * 8 * dpr;
                ctx.globalAlpha = (1 - cycle) * 0.65;
                ctx.beginPath();
                ctx.ellipse(sx, sy, rad, rad * 0.34, 0, 0, Math.PI * 2);
                ctx.stroke();
            });
            ctx.globalAlpha = 1;
            return;
        }

        // Stage 3: Starry Aurora Midnight
        const sky = ctx.createLinearGradient(0, 0, 0, groundY);
        sky.addColorStop(0, "#040814");
        sky.addColorStop(0.52, "#0a1730");
        sky.addColorStop(1, "#132c47");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        drawStarsAndAurora(ctx, w, h, groundY, t, dpr, true);
        drawTrueCrescent(ctx, w * 0.78, groundY * 0.28, Math.min(w, h) * 0.038, "#f4f8ff");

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
            const a = 0.22 + 0.68 * Math.abs(Math.sin(t * 1.8 + f.phase));
            ctx.fillStyle = `rgba(114, 242, 200, ${a.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(fx, fy, 1.9 * dpr, 0, Math.PI * 2);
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
            : stageIdx === 2 ? "rgba(168, 224, 255, 0.48)"
            : "rgba(114, 242, 200, 0.48)";

        ctx.save();
        ctx.translate(bx, by);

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

        // Torso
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
        ctx.strokeStyle = rimCol;
        ctx.lineWidth = 1.3 * scale;
        ctx.beginPath();
        ctx.moveTo(7 * scale, 1 * scale);
        ctx.lineTo(8 * scale, 26 * scale);
        ctx.stroke();
        ctx.restore();

        drawLeg(strideA, false);

        // Scarf: naturally drapes downward when idle, streams behind when walking
        const scarfCol = stageIdx === 0 ? "#e07a5f"
            : stageIdx === 1 ? "#f2b880"
            : stageIdx === 2 ? "#74c0fc"
            : "#72f2c8";
        ctx.save();
        ctx.translate(-2 * scale, shoulderY + 2 * scale);
        ctx.strokeStyle = scarfCol;
        ctx.lineWidth = 4.2 * scale;
        ctx.lineCap = "round";

        const idleSway = Math.sin(t * 2.2) * 2.5 * scale;
        const walkWave1 = Math.sin(t * 5.0) * 4.5 * scale;
        const walkWave2 = Math.cos(t * 4.2 + 1.1) * 6.0 * scale;

        const cpX = (-6 * (1 - walkFactor) - 13 * walkFactor) * scale;
        const cpY = (10 * (1 - walkFactor) + 3 * walkFactor) * scale + idleSway * (1 - walkFactor) + walkWave1 * walkFactor;
        const endX = (-9 * (1 - walkFactor) - 27 * walkFactor) * scale + idleSway * (1 - walkFactor);
        const endY = (19 * (1 - walkFactor) + 6 * walkFactor) * scale + walkWave2 * walkFactor;

        ctx.beginPath();
        ctx.moveTo(5 * scale, 0);
        ctx.lineTo(0, 1.5 * scale);
        ctx.quadraticCurveTo(cpX, cpY, endX, endY);
        ctx.stroke();
        ctx.restore();

        // Head
        ctx.save();
        ctx.translate(2 * scale * lean * 4, shoulderY - 9 * scale);
        ctx.fillStyle = silCol;
        ctx.beginPath();
        ctx.arc(0, 0, 7.6 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = rimCol;
        ctx.lineWidth = 1.3 * scale;
        ctx.beginPath();
        ctx.arc(0, 0, 7.5 * scale, -0.7, 0.7);
        ctx.stroke();
        ctx.restore();

        // Front arm & comfortable sheltering umbrella in Rainy Twilight
        if (stageIdx === 2) {
            ctx.save();
            ctx.translate(2 * scale, shoulderY + 3 * scale);
            ctx.strokeStyle = silCol;
            ctx.lineWidth = 4.8 * scale;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(9 * scale, 7 * scale);
            ctx.lineTo(11 * scale, -2 * scale);
            ctx.stroke();

            const ux = 10 * scale;
            const uy = -28 * scale;
            ctx.strokeStyle = "#1b263b";
            ctx.lineWidth = 2.2 * scale;
            ctx.beginPath();
            ctx.moveTo(ux, 3 * scale);
            ctx.lineTo(ux - 4 * scale, uy);
            ctx.stroke();

            ctx.fillStyle = "#101a2e";
            ctx.strokeStyle = "rgba(182, 232, 255, 0.65)";
            ctx.lineWidth = 1.6 * scale;
            ctx.beginPath();
            ctx.arc(ux - 4 * scale, uy + 14 * scale, 28 * scale, Math.PI * 1.05, Math.PI * 1.95);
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

    // ==========================================
    // WORLD 2: PIXEL EXPRESS (MIDNIGHT STUDY TRAIN)
    // ==========================================
    function drawTrainWorld(ctx, w, h, groundY, stageIdx, t, dist) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));
        const speedDist = dist * 2.4;

        // 1. Sky & Environment per +2h Stage
        if (stageIdx === 0) {
            // Sunlit Coastal Viaduct
            const seaY = groundY * 0.72;
            const sky = ctx.createLinearGradient(0, 0, 0, seaY);
            sky.addColorStop(0, "#1c6e8c");
            sky.addColorStop(0.55, "#65b8d6");
            sky.addColorStop(1, "#e8f7fa");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, seaY);

            // Warm sun
            ctx.fillStyle = "#fff8d6";
            ctx.beginPath();
            ctx.arc(w * 0.76, seaY * 0.34, Math.min(w, h) * 0.055, 0, Math.PI * 2);
            ctx.fill();

            drawRidge(ctx, w, seaY, h * 0.06, 0.003 / dpr, speedDist * 0.08, "#3e7b8c", seaY + 4);

            // Sparkling ocean
            const sea = ctx.createLinearGradient(0, seaY, 0, h);
            sea.addColorStop(0, "#248f9e");
            sea.addColorStop(0.5, "#175e73");
            sea.addColorStop(1, "#0d3545");
            ctx.fillStyle = sea;
            ctx.fillRect(0, seaY, w, h - seaY);

            ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
            for (let i = 0; i < 18; i++) {
                const sx = ((i * 89 - speedDist * 0.25) % w + w) % w;
                const sy = seaY + 8 * dpr + (i % 6) * 14 * dpr;
                ctx.fillRect(sx, sy, 20 * dpr, 2 * dpr);
            }
        } else if (stageIdx === 1) {
            // Sakura Sunset Valley
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#26163b");
            sky.addColorStop(0.45, "#9c3d68");
            sky.addColorStop(0.8, "#eb7c6c");
            sky.addColorStop(1, "#ffd29d");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = "#ffe5b4";
            ctx.beginPath();
            ctx.arc(w * 0.28, groundY * 0.52, Math.min(w, h) * 0.07, 0, Math.PI * 2);
            ctx.fill();

            drawRidge(ctx, w, groundY * 0.84, h * 0.08, 0.0032 / dpr, speedDist * 0.1, "#5c274d", h);
            drawRidge(ctx, w, groundY * 0.94, h * 0.06, 0.0045 / dpr, speedDist * 0.22, "#2e1633", h);
        } else if (stageIdx === 2) {
            // Neon Rain Metropolis
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#090c1a");
            sky.addColorStop(0.6, "#161d38");
            sky.addColorStop(1, "#262854");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, h);

            // Distant neon skyline
            const bSpace = 44 * dpr;
            const bOff = (speedDist * 0.2) % bSpace;
            const bStart = Math.floor((speedDist * 0.2) / bSpace) - 1;
            const bCount = Math.ceil(w / bSpace) + 3;
            for (let i = bStart; i < bStart + bCount; i++) {
                const bx = i * bSpace - speedDist * 0.2;
                const seed = Math.abs(Math.sin(i * 78.233) * 43758.5453) % 1;
                const bh = (55 + seed * 115) * dpr;
                const bw = (28 + (seed * 14)) * dpr;
                ctx.fillStyle = "#0e1326";
                ctx.fillRect(bx, groundY - bh, bw, bh + 120 * dpr);
                // Neon roof accent
                ctx.fillStyle = i % 3 === 0 ? "#5ef2d6" : (i % 3 === 1 ? "#ff70a6" : "#ffd166");
                ctx.fillRect(bx, groundY - bh, bw, 2.5 * dpr);
                // Lit windows
                ctx.fillStyle = "rgba(255, 224, 130, 0.45)";
                for (let wy = groundY - bh + 10 * dpr; wy < groundY - 12 * dpr; wy += 12 * dpr) {
                    if ((Math.floor(wy) + i) % 2 === 0) ctx.fillRect(bx + 5 * dpr, wy, 4 * dpr, 5 * dpr);
                    if ((Math.floor(wy) + i) % 3 !== 0) ctx.fillRect(bx + bw - 9 * dpr, wy, 4 * dpr, 5 * dpr);
                }
            }
        } else {
            // Starlight Sky-Rail
            const sky = ctx.createLinearGradient(0, 0, 0, h);
            sky.addColorStop(0, "#050714");
            sky.addColorStop(0.5, "#111a3d");
            sky.addColorStop(1, "#1e2a54");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, h);

            drawStarsAndAurora(ctx, w, h, groundY, t, dpr, true);
            drawTrueCrescent(ctx, w * 0.78, groundY * 0.26, Math.min(w, h) * 0.036, "#f4f8ff");

            // Illuminated cloud sea below viaduct
            const cSpace = 90 * dpr;
            const cOff = (speedDist * 0.35) % cSpace;
            ctx.fillStyle = "rgba(180, 210, 255, 0.14)";
            for (let cx = -cSpace; cx < w + cSpace; cx += cSpace) {
                ctx.beginPath();
                ctx.arc(cx - cOff, groundY + 46 * dpr, 58 * dpr, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // 2. Viaduct Bridge & Passing Arches
        const deckH = 14 * dpr;
        ctx.fillStyle = stageIdx === 0 ? "#243442" : "#121524";
        ctx.fillRect(0, groundY, w, deckH);
        ctx.fillStyle = stageIdx === 2 ? "#5ef2d6" : "rgba(255,255,255,0.22)";
        ctx.fillRect(0, groundY, w, 2 * dpr);

        const pillarSpace = 110 * dpr;
        const pOff = (speedDist * 0.9) % pillarSpace;
        ctx.fillStyle = stageIdx === 0 ? "#1b2833" : "#0b0d17";
        for (let px = -pillarSpace; px < w + pillarSpace; px += pillarSpace) {
            const x = px - pOff;
            ctx.fillRect(x, groundY + deckH, 18 * dpr, h - groundY);
            // Overhead catenary poles
            ctx.fillRect(x + 6 * dpr, groundY - 58 * dpr, 3 * dpr, 58 * dpr);
        }
        // Overhead wire
        ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
        ctx.lineWidth = 1.2 * dpr;
        ctx.beginPath();
        ctx.moveTo(0, groundY - 52 * dpr);
        ctx.lineTo(w, groundY - 52 * dpr);
        ctx.stroke();

        // 3. Sleek Retro 3-Car Study Train
        const carW = Math.min(115 * dpr, w * 0.27);
        const carH = 30 * dpr;
        const gap = 5 * dpr;
        const totalW = carW * 3 + gap * 2;
        const startX = (w - totalW) * 0.5;
        const bounce = Math.sin(t * 22) * 0.8 * dpr * walkFactor;
        const ty = groundY - carH - 3 * dpr + bounce;

        // Warm under-glow & headlight cone
        const headX = startX + totalW;
        const hl = ctx.createLinearGradient(headX, ty + carH * 0.6, headX + 110 * dpr, ty + carH);
        hl.addColorStop(0, "rgba(255, 240, 175, 0.55)");
        hl.addColorStop(1, "rgba(255, 240, 175, 0)");
        ctx.fillStyle = hl;
        ctx.beginPath();
        ctx.moveTo(headX, ty + carH * 0.45);
        ctx.lineTo(headX + 115 * dpr, ty + carH * 0.1);
        ctx.lineTo(headX + 115 * dpr, groundY + 6 * dpr);
        ctx.lineTo(headX, ty + carH * 0.85);
        ctx.closePath();
        ctx.fill();

        for (let c = 0; c < 3; c++) {
            const cx = startX + c * (carW + gap);
            const isLead = c === 2;
            ctx.fillStyle = stageIdx === 0 ? "#e8eef2" : "#1d2236";
            ctx.strokeStyle = "#090c14";
            ctx.lineWidth = 2 * dpr;
            ctx.beginPath();
            ctx.roundRect(cx, ty, carW, carH, isLead ? [4 * dpr, 12 * dpr, 3 * dpr, 3 * dpr] : 4 * dpr);
            ctx.fill();
            ctx.stroke();

            // Accent stripe
            ctx.fillStyle = stageIdx === 1 ? "#ff70a6" : (stageIdx === 2 ? "#5ef2d6" : "#e07a5f");
            ctx.fillRect(cx + 2 * dpr, ty + carH - 8 * dpr, carW - 4 * dpr, 3.5 * dpr);

            // Warm glowing passenger windows
            const winCount = 4;
            const winW = (carW - 22 * dpr) / winCount - 4 * dpr;
            for (let wi = 0; wi < winCount; wi++) {
                const wx = cx + 9 * dpr + wi * (winW + 4.5 * dpr);
                ctx.fillStyle = "#ffe699";
                ctx.fillRect(wx, ty + 6 * dpr, winW, 11 * dpr);
            }

            // Wheels / bogies
            ctx.fillStyle = "#0a0d14";
            ctx.fillRect(cx + 12 * dpr, ty + carH, 16 * dpr, 4 * dpr);
            ctx.fillRect(cx + carW - 28 * dpr, ty + carH, 16 * dpr, 4 * dpr);
        }

        // Foreground weather particles (Sakura petals in Stage 1, Rain in Stage 2)
        if (stageIdx === 1) {
            ctx.fillStyle = "#ffb3c6";
            petals.forEach((p) => {
                const px = ((p.x - t * p.spX * (0.4 + walkFactor) + 10) % 1) * w;
                const py = ((p.y + t * p.spY) % 1) * (groundY + 60 * dpr);
                ctx.save();
                ctx.translate(px, py);
                ctx.rotate(t * 2 + p.phase);
                ctx.beginPath();
                ctx.ellipse(0, 0, p.size * dpr, p.size * 0.55 * dpr, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });
        } else if (stageIdx === 2) {
            drawRainDrops(ctx, w, h, t, dpr);
        }
    }

    // ==========================================
    // WORLD 3: SKYLINE OBSERVATORY (ROOFTOP SANCTUARY)
    // ==========================================
    function drawObservatoryWorld(ctx, w, h, groundY, stageIdx, t) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));

        // 1. Sky
        const sky = ctx.createLinearGradient(0, 0, 0, groundY);
        if (stageIdx === 0) {
            sky.addColorStop(0, "#24476e");
            sky.addColorStop(0.55, "#6aa8d6");
            sky.addColorStop(1, "#ffebd2");
        } else if (stageIdx === 1) {
            sky.addColorStop(0, "#1c1233");
            sky.addColorStop(0.45, "#7d2e46");
            sky.addColorStop(0.82, "#db6b55");
            sky.addColorStop(1, "#ffc27a");
        } else if (stageIdx === 2) {
            sky.addColorStop(0, "#0a0e1f");
            sky.addColorStop(0.6, "#18223d");
            sky.addColorStop(1, "#2a395e");
        } else {
            sky.addColorStop(0, "#030612");
            sky.addColorStop(0.5, "#0b1530");
            sky.addColorStop(1, "#182a52");
        }
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Occasional soft distant lightning in Stage 2
        if (stageIdx === 2) {
            const flash = Math.sin(t * 0.9) > 0.985 ? 0.22 : 0;
            if (flash > 0) {
                ctx.fillStyle = `rgba(210, 235, 255, ${flash})`;
                ctx.fillRect(0, 0, w, groundY);
            }
        }

        // Celestial bodies & atmosphere
        if (stageIdx === 0) {
            const sx = w * 0.26, sy = groundY * 0.38, sr = Math.min(w, h) * 0.06;
            const g = ctx.createRadialGradient(sx, sy, sr * 0.3, sx, sy, sr * 3.5);
            g.addColorStop(0, "rgba(255, 248, 215, 0.9)");
            g.addColorStop(1, "transparent");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, groundY);
            ctx.fillStyle = "#fff8dc";
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
        } else if (stageIdx === 1) {
            // Rising warm sky lanterns
            lanterns.forEach((l) => {
                const ly = ((l.y - t * l.sp * (0.35 + walkFactor * 0.9)) % 1 + 1) % 1 * (groundY - 12 * dpr);
                const lx = l.x * w + Math.sin(t * 0.9 + l.phase) * 12 * dpr;
                const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, l.size * 3.2 * dpr);
                lg.addColorStop(0, "rgba(255, 224, 130, 0.7)");
                lg.addColorStop(1, "transparent");
                ctx.fillStyle = lg;
                ctx.beginPath();
                ctx.arc(lx, ly, l.size * 3.2 * dpr, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#ffd166";
                ctx.beginPath();
                ctx.roundRect(lx - l.size * 0.55 * dpr, ly - l.size * 0.7 * dpr, l.size * 1.1 * dpr, l.size * 1.4 * dpr, 2 * dpr);
                ctx.fill();
            });
        } else if (stageIdx === 3) {
            drawStarsAndAurora(ctx, w, h, groundY, t, dpr, false);
            drawTrueCrescent(ctx, w * 0.24, groundY * 0.26, Math.min(w, h) * 0.038, "#f4f8ff");
        }

        // Distant hills
        drawRidge(ctx, w, groundY * 0.9, h * 0.06, 0.0035 / dpr, 40, stageIdx === 0 ? "#476a85" : "#121629", groundY + 10);

        // Rooftop terrace floor
        const terr = ctx.createLinearGradient(0, groundY, 0, h);
        terr.addColorStop(0, "#151929");
        terr.addColorStop(1, "#070910");
        ctx.fillStyle = terr;
        ctx.fillRect(0, groundY, w, h - groundY);

        // Cozy Sanctuary Tower Silhouette (Right-of-center)
        const tx = w * 0.62;
        const tw = Math.min(110 * dpr, w * 0.28);
        const th = 96 * dpr;
        ctx.fillStyle = "#0e1220";
        ctx.fillRect(tx - tw / 2, groundY - th, tw, th + 10 * dpr);

        // Observatory Dome on top of tower
        ctx.beginPath();
        ctx.arc(tx, groundY - th, tw * 0.46, Math.PI, 0);
        ctx.fill();

        // Telescope silhouette in Stage 3 (Midnight)
        if (stageIdx === 3) {
            ctx.save();
            ctx.translate(tx - 6 * dpr, groundY - th - tw * 0.36);
            ctx.rotate(-0.62 + Math.sin(t * 0.25) * 0.06 * walkFactor);
            ctx.fillStyle = "#1b243d";
            ctx.fillRect(0, -4 * dpr, 38 * dpr, 8 * dpr);
            // Subtle starlight beam
            const beam = ctx.createLinearGradient(36 * dpr, 0, 150 * dpr, 0);
            beam.addColorStop(0, "rgba(114, 242, 200, 0.22)");
            beam.addColorStop(1, "transparent");
            ctx.fillStyle = beam;
            ctx.beginPath();
            ctx.moveTo(36 * dpr, -3 * dpr);
            ctx.lineTo(155 * dpr, -28 * dpr);
            ctx.lineTo(155 * dpr, 28 * dpr);
            ctx.lineTo(36 * dpr, 3 * dpr);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        // Warm glowing arched study window
        const winW = 24 * dpr;
        const winH = 34 * dpr;
        const winY = groundY - th + 24 * dpr;
        const wGlow = ctx.createRadialGradient(tx, winY + winH / 2, 4, tx, winY + winH / 2, 54 * dpr);
        wGlow.addColorStop(0, "rgba(255, 214, 120, 0.45)");
        wGlow.addColorStop(1, "transparent");
        ctx.fillStyle = wGlow;
        ctx.beginPath();
        ctx.arc(tx, winY + winH / 2, 54 * dpr, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffd97d";
        ctx.beginPath();
        ctx.roundRect(tx - winW / 2, winY, winW, winH, [winW / 2, winW / 2, 2 * dpr, 2 * dpr]);
        ctx.fill();
        ctx.strokeStyle = "#0e1220";
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.moveTo(tx, winY);
        ctx.lineTo(tx, winY + winH);
        ctx.moveTo(tx - winW / 2, winY + winH * 0.55);
        ctx.lineTo(tx + winW / 2, winY + winH * 0.55);
        ctx.stroke();

        // Wooden Windmill on left side of terrace (turns while focusing!)
        const wx = w * 0.26;
        const wh = 82 * dpr;
        ctx.fillStyle = "#111626";
        ctx.beginPath();
        ctx.moveTo(wx - 12 * dpr, groundY);
        ctx.lineTo(wx - 4 * dpr, groundY - wh);
        ctx.lineTo(wx + 4 * dpr, groundY - wh);
        ctx.lineTo(wx + 12 * dpr, groundY);
        ctx.closePath();
        ctx.fill();

        ctx.save();
        ctx.translate(wx, groundY - wh + 6 * dpr);
        ctx.rotate(worldDist * 0.025 + 0.4);
        ctx.strokeStyle = "#1c2338";
        ctx.lineWidth = 2.6 * dpr;
        for (let b = 0; b < 4; b++) {
            ctx.rotate(Math.PI / 2);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -34 * dpr);
            ctx.stroke();
            ctx.fillStyle = "rgba(255, 240, 210, 0.25)";
            ctx.fillRect(2 * dpr, -32 * dpr, 9 * dpr, 22 * dpr);
        }
        ctx.fillStyle = "#ffd166";
        ctx.beginPath();
        ctx.arc(0, 0, 3.5 * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (stageIdx === 2) {
            drawRainDrops(ctx, w, h, t, dpr);
        }
    }

    // ==========================================
    // SEAMLESS CUSTOM CLIPS (NO BLACK FLASH)
    // ==========================================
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
        if (engine.visualMode === "train") {
            drawTrainWorld(ctx, w, h, groundY, stageIdx, t, dist);
        } else if (engine.visualMode === "observatory") {
            drawObservatoryWorld(ctx, w, h, groundY, stageIdx, t);
        } else {
            drawBoyScenery(ctx, w, h, groundY, stageIdx, t, dist);
            drawWalkingBoy(ctx, w, groundY, stageIdx, t);
        }
    }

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

        const targetLift = openDrawer ? 1 : 0;
        drawerLift += (targetLift - drawerLift) * Math.min(1, dt * 7);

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

        if (engine.visualMode === "custom" && customVideoReady) {
            stageCtx.clearRect(0, 0, w, h);
        } else {
            // Lift horizon smoothly when Audio/World drawer opens so character is never buried
            const baseGround = h > w ? h * 0.50 : h * 0.60;
            const groundY = baseGround - drawerLift * (h * 0.11);

            if (stageFade < 1 && prevStageIdx !== renderedStageIdx) {
                drawActiveWorld(stageCtx, w, h, groundY, prevStageIdx, animTime, worldDist);
                stageCtx.save();
                stageCtx.globalAlpha = stageFade;
                drawActiveWorld(stageCtx, w, h, groundY, renderedStageIdx, animTime, worldDist);
                stageCtx.restore();
            } else {
                drawActiveWorld(stageCtx, w, h, groundY, renderedStageIdx, animTime, worldDist);
            }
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
    // GOAL ACHIEVEMENT CELEBRATION (AUTO-PAUSE & CLEAN SAVE)
    // ==========================================
    let celebRaf = null;
    let confettiPieces = [];

    function triggerGoalCelebration(goalMins, totalSec) {
        localStorage.setItem("ff_goal_celebrated_date", todayKey());

        // Freeze active timer cleanly while celebrating
        celebPausedClock = null;
        if (engine.flowRunning) {
            celebPausedClock = "flow";
            pauseFlow();
        } else if (engine.pomoRunning) {
            celebPausedClock = "pomo";
            pausePomo();
        }

        const titleEl = document.getElementById("ff-celeb-title");
        const totalEl = document.getElementById("ff-celeb-total");
        const streakEl = document.getElementById("ff-celeb-streak");
        const doneBtn = document.getElementById("ff-celeb-done");
        if (titleEl) titleEl.textContent = `${formatDurationLabel(goalMins).toUpperCase()} GOAL ACHIEVED!`;
        if (totalEl) totalEl.textContent = formatHMS(totalSec);
        if (doneBtn) {
            doneBtn.textContent = (engine.mode === "flow" && getFlowElapsedSec() >= 60)
                ? "Save & Finish"
                : "Done for Today";
        }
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
        if (celebPausedClock === "flow") startFlow();
        else if (celebPausedClock === "pomo") startPomo();
        celebPausedClock = null;
    });

    document.getElementById("ff-celeb-done")?.addEventListener("click", async () => {
        celebOverlay.classList.add("hidden");
        celebPausedClock = null;
        if (engine.mode === "flow" && getFlowElapsedSec() >= 60) {
            await finishAndSaveFlow();
        } else {
            closeStageOverlay(true);
        }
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
        previewStageOverride = null;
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

        if (cfg.autoStart && celebOverlay.classList.contains("hidden")) {
            setTimeout(() => startPomo(), 900);
        }
    }

    function startFlow() {
        engine.mode = "flow";
        if (engine.flowRunning) return;
        previewStageOverride = null;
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
        const worldObj = WORLDS[engine.visualMode] || WORLDS.boy;
        const stageTitle = worldObj.stages[stIdx].title + (!locked && previewStageOverride !== null ? " • Preview" : "");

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

        // Strict lock on Home Session Labels while active/paused
        const labelPickerEl = document.getElementById("label-picker");
        if (labelPickerEl) {
            labelPickerEl.classList.toggle("labels-locked", locked);
            labelPickerEl.querySelectorAll(".label-pill, #btn-manage-labels").forEach((b) => {
                b.disabled = locked;
            });
        }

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

        if (actionsEl) {
            actionsEl.classList.toggle("is-flow", engine.mode === "flow");
            actionsEl.classList.toggle("is-pomo", engine.mode !== "flow");
        }
        if (stageFinishEl) {
            stageFinishEl.disabled = engine.mode !== "flow" || getFlowElapsedSec() < 60;
        }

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

        document.getElementById("ff-drawer-ambience")?.classList.toggle("hidden", openDrawer !== "ambience");
        document.getElementById("ff-drawer-scene")?.classList.toggle("hidden", openDrawer !== "scene");
        document.getElementById("ff-custom-hint")?.classList.toggle("hidden", engine.visualMode !== "custom");

        if (dockSceneBtn) dockSceneBtn.textContent = `World: ${worldObj.name}`;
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

        // 3. Smart Floating Pill (Non-home pages only)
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
            if (!WORLDS[sc]) return;
            engine.visualMode = sc;
            saveEngine();
            syncStageAudio(true);
            syncAllUI();
        });
    });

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
        isLocked: isAnySessionLocked,
        getActiveLabel: () => engine.label,
        setActiveLabel: (lbl) => {
            if (isAnySessionLocked()) return;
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
