// ==========================================
// FOCUSFLOW STAGE ENGINE: 3 POLISHED +2h WORLDS,
// COLLAPSIBLE MOBILE HUD, STRICT LOCK & AUTO-SYNC AUDIO
// ==========================================
(function () {
    const TWO_HOURS = 7200;

    const WORLDS = {
        boy: {
            name: "Lone Boy",
            stages: [
                { short: "0–2h • Dawn",     title: "0–2h • Golden Meadow Dawn",    ambience: "dawn" },
                { short: "2–4h • Lakeside", "title": "2–4h • Crimson Lakeside",      ambience: "lakeside" },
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
        pomoPhase: "focus",
        pomoRemaining: cfgInit.focus * 60,
        pomoRunning: false,
        pomoLocked: false,
        pomoEndTime: null,
        flowRunning: false,
        flowStartedAt: null,
        flowAccumSec: 0,
        label: getLabelsList()[0] || "Study",
        task: "",
        visualMode: "boy",
        ambienceMode: "auto",
        ambienceMuted: false,
        ambienceVolume: 0.45,
        hudCompact: false,
        overlayOpen: false,
        pillPos: null
    }, readJSON("ff_unified_engine", {}));

    if (!WORLDS[engine.visualMode]) engine.visualMode = "boy";
    if (!AMBIENCE_LABELS[engine.ambienceMode]) engine.ambienceMode = "auto";
    if (!getLabelsList().includes(engine.label)) engine.label = getLabelsList()[0] || "Study";

    let previewStageOverride = null;
    let isDraggingPill = false;
    let openDrawer = null;
    let lastCustomStageLoaded = -1;
    let customVideoReady = false;
    let celebPausedClock = null;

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
        const targetTrack = engine.ambienceMode === "auto" ? worldObj.stages[stIdx].ambience : engine.ambienceMode;
        window.FocusFlowAudio.setTrack(targetTrack, engine.ambienceVolume * (info.running ? 1 : 0.48), Boolean(allowUnlock));
    }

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
                    <div class="ff-ms-track"><div id="ff-ms-fill" class="ff-ms-fill" style="width: 0%;"></div></div>
                </div>
                <div class="ff-stage-top-actions">
                    <button type="button" id="ff-stage-mute" class="ff-stage-btn ff-icon-only" title="Toggle Soundscape" aria-label="Toggle Soundscape">${SVG_VOL_ON}</button>
                    <button type="button" id="ff-stage-fs" class="ff-stage-btn ff-icon-only" title="Fullscreen" aria-label="Fullscreen">${SVG_EXPAND}</button>
                </div>
            </div>

            <div class="ff-stage-milestone-bar">
                <button type="button" id="ff-stage-prev" class="ff-ms-arrow" aria-label="Preview Previous Milestone">◀</button>
                <button type="button" id="ff-stage-badge" class="ff-ms-badge" title="Live 2-hour milestone">0–2h • Dawn</button>
                <button type="button" id="ff-stage-next" class="ff-ms-arrow" aria-label="Preview Next Milestone">▶</button>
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
                        <p id="ff-custom-hint" class="ff-custom-hint hidden">Place loops in scenes/stage-1.mp4 to stage-4.mp4 (stays on active world if missing).</p>
                    </div>
                </div>

                <!-- Slim Folded Bar (Mobile/Desktop when collapsed) -->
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
            <button type="button" id="ff-pill-expand" class="ff-pill-btn" aria-label="Open Focus Stage">${SVG_EXPAND}</button>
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
                <span class="ff-celeb-kicker">DAILY MILESTONE UNLOCKED</span>
                <h2 id="ff-celeb-title" class="ff-celeb-title">6H GOAL ACHIEVED!</h2>
                <p id="ff-celeb-sub" class="ff-celeb-sub">You stayed locked in and crushed your target for today.</p>
                <div class="ff-celeb-stats">
                    <div class="ff-celeb-stat"><span>TODAY</span><strong id="ff-celeb-total">06:00:00</strong></div>
                    <div class="ff-celeb-stat"><span>STREAK</span><strong id="ff-celeb-streak">1d</strong></div>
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

    // Draggable Floating Pill (non-home pages only)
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
    // PARALLAX ENGINE + SMOOTH ATMOSPHERE DIP TRANSITIONS
    // ==========================================
    let animRaf = null, animTime = 0, worldDist = 0, walkFactor = 0, walkPhase = 0, drawerLift = 0, lastFrameTs = 0;
    let renderedStageIdx = getCurrentStageIndex();
    let pendingStageIdx = renderedStageIdx;
    let transitionPhase = "none"; // none | dip | rise
    let transitionAlpha = 0;

    const stars = Array.from({ length: 135 }, (_, i) => ({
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
    const lanterns = Array.from({ length: 22 }, (_, i) => ({
        x: 0.06 + ((i * 0.19) % 0.88), y: Math.random(), sp: 0.02 + (i % 4) * 0.008, size: 4.5 + (i % 3) * 2.2, phase: i * 1.3
    }));
    const wildflowers = Array.from({ length: 28 }, (_, i) => ({
        x: (i * 0.038 + 0.015) % 1,
        yOff: 6 + (i % 5) * 7,
        hue: i % 3,
        phase: i * 0.85
    }));
    const subObservatories = [
        { xRatio: 0.14, yRatio: 0.84, scale: 0.42 },
        { xRatio: 0.86, yRatio: 0.80, scale: 0.50 },
        { xRatio: 0.93, yRatio: 0.90, scale: 0.34 }
    ];

    function drawTrueCrescent(ctx, cx, cy, r, col) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.24);
        const glow = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 3.0);
        glow.addColorStop(0, "rgba(235, 246, 255, 0.32)");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, r * 3.0, 0, Math.PI * 2);
        ctx.fill();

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
                const ag = ctx.createLinearGradient(0, baseY - 62 * dpr, 0, baseY + 52 * dpr);
                if (ribbon === 0) {
                    ag.addColorStop(0, "rgba(78, 242, 200, 0)");
                    ag.addColorStop(0.5, "rgba(78, 242, 200, 0.22)");
                    ag.addColorStop(1, "rgba(168, 118, 255, 0)");
                } else {
                    ag.addColorStop(0, "rgba(168, 118, 255, 0)");
                    ag.addColorStop(0.5, "rgba(130, 215, 255, 0.16)");
                    ag.addColorStop(1, "rgba(78, 242, 200, 0)");
                }
                ctx.fillStyle = ag;
                ctx.beginPath();
                ctx.moveTo(0, baseY + 58 * dpr);
                const step = Math.max(14, Math.floor(w / 32));
                for (let x = 0; x <= w + step; x += step) {
                    const wave = Math.sin(x * 0.006 / dpr + t * (0.45 + ribbon * 0.2) + ribbon * 2) * 26 * dpr;
                    ctx.lineTo(x, baseY + wave - 32 * dpr);
                }
                ctx.lineTo(w, baseY + 58 * dpr);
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

    // WORLD 1: WALKING LONE BOY
    function drawBoyScenery(ctx, w, h, groundY, stageIdx, t, dist) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));
        if (stageIdx === 0) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#1d2d50"); sky.addColorStop(0.38, "#6f4e7c"); sky.addColorStop(0.72, "#e07a5f"); sky.addColorStop(1, "#ffdfa8");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

            const sunX = w * 0.68, sunY = groundY * 0.56, sunR = Math.min(w, h) * 0.064;
            for (let r = 0; r < 4; r++) {
                ctx.save();
                ctx.translate(sunX, sunY);
                ctx.rotate(-0.6 + r * 0.28 + Math.sin(t * 0.22 + r) * 0.03);
                const rg = ctx.createLinearGradient(0, 0, 0, h * 0.6);
                rg.addColorStop(0, "rgba(255, 232, 168, 0.14)"); rg.addColorStop(1, "transparent");
                ctx.fillStyle = rg;
                ctx.beginPath(); ctx.moveTo(-sunR * 0.4, 0); ctx.lineTo(sunR * 0.4, 0); ctx.lineTo(sunR * 2.4, h * 0.6); ctx.lineTo(-sunR * 2.4, h * 0.6); ctx.closePath(); ctx.fill();
                ctx.restore();
            }
            const bloom = ctx.createRadialGradient(sunX, sunY, sunR * 0.15, sunX, sunY, sunR * 5.2);
            bloom.addColorStop(0, "rgba(255, 248, 220, 0.92)"); bloom.addColorStop(0.3, "rgba(255, 214, 130, 0.35)"); bloom.addColorStop(1, "transparent");
            ctx.fillStyle = bloom; ctx.fillRect(0, 0, w, groundY + 60);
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

            const sunX = w * 0.5, sunY = lakeTop - Math.min(w, h) * 0.022, sunR = Math.min(w, h) * 0.072;
            const bloom = ctx.createRadialGradient(sunX, sunY, sunR * 0.15, sunX, sunY, sunR * 4.5);
            bloom.addColorStop(0, "rgba(255, 232, 165, 0.9)"); bloom.addColorStop(0.4, "rgba(247, 138, 86, 0.32)"); bloom.addColorStop(1, "transparent");
            ctx.fillStyle = bloom; ctx.fillRect(0, 0, w, lakeTop);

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
                ctx.fillStyle = `rgba(255, 210, 128, ${(0.52 - frac * 0.32).toFixed(2)})`;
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
            drawStarsAndAurora(ctx, w, h, groundY, t, dpr, true);
            drawTrueCrescent(ctx, w * 0.78, groundY * 0.28, Math.min(w, h) * 0.038, "#f4f8ff");
            drawRidge(ctx, w, groundY * 0.86, h * 0.085, 0.0034 / dpr, dist * 0.12, "#0d1f36", groundY + 10);
            drawRidge(ctx, w, groundY * 0.94, h * 0.048, 0.0052 / dpr, dist * 0.26, "#081221", groundY + 10);
        }

        // Layered foreground terrain (eliminates empty dark void)
        const gnd = ctx.createLinearGradient(0, groundY, 0, h);
        gnd.addColorStop(0, "#1d2635"); gnd.addColorStop(0.45, "#111824"); gnd.addColorStop(1, "#080c14");
        ctx.fillStyle = gnd; ctx.fillRect(0, groundY, w, h - groundY);

        // Soft path band
        ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
        ctx.fillRect(0, groundY - 2 * dpr, w, 18 * dpr);

        if (stageIdx === 1 || stageIdx === 2) {
            const lSpace = 230 * dpr, lOff = (dist * 0.85) % lSpace;
            for (let lx = -lSpace; lx < w + lSpace; lx += lSpace) {
                const px = lx - lOff, postH = (stageIdx === 2 ? 84 : 66) * dpr;
                ctx.fillStyle = "#0a0e18";
                ctx.fillRect(px - 2 * dpr, groundY - postH, 4 * dpr, postH);
                ctx.fillRect(px - 2 * dpr, groundY - postH, 16 * dpr, 3 * dpr);
                const bx = px + 13 * dpr, by = groundY - postH + 4 * dpr;
                const lg = ctx.createRadialGradient(bx, by, 1, bx, by, 54 * dpr);
                lg.addColorStop(0, stageIdx === 2 ? "rgba(182, 232, 255, 0.82)" : "rgba(255, 224, 130, 0.82)");
                lg.addColorStop(1, "transparent");
                ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(bx, by, 54 * dpr, 0, Math.PI * 2); ctx.fill();
            }
        }

        if (stageIdx === 2) {
            drawRainDrops(ctx, w, groundY, t, dpr);
            ctx.strokeStyle = "rgba(195, 236, 255, 0.55)"; ctx.lineWidth = 1.3 * dpr;
            splashes.forEach((s) => {
                const cyc = (t * 2.4 + s.phase) % 1;
                const sx = ((s.x - dist * 0.0008) % 1 + 1) % 1 * w;
                const sy = groundY + (4 + (s.phase * 14) % 18) * dpr;
                ctx.globalAlpha = (1 - cyc) * 0.65;
                ctx.beginPath(); ctx.ellipse(sx, sy, cyc * 8 * dpr, cyc * 2.8 * dpr, 0, 0, Math.PI * 2); ctx.stroke();
            });
            ctx.globalAlpha = 1;
        }
    }

    function drawWalkingBoy(ctx, w, groundY, stageIdx, t) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));
        const scale = Math.min(1.24, Math.max(0.88, (w / dpr) / 420)) * dpr;
        const bx = w * 0.34;
        const bob = Math.abs(Math.sin(walkPhase)) * 3.2 * scale * walkFactor;
        const breathe = Math.sin(t * 2.0) * 1.1 * scale * (1 - walkFactor);
        const by = groundY - bob;
        const strideA = Math.sin(walkPhase) * 0.52 * walkFactor, strideB = -strideA;
        const armSwing = Math.sin(walkPhase) * 0.38 * walkFactor, lean = 0.08 * walkFactor;
        const silCol = "#0a0e17";
        const rimCol = stageIdx === 0 ? "rgba(255, 224, 158, 0.58)" : stageIdx === 1 ? "rgba(255, 186, 118, 0.54)" : stageIdx === 2 ? "rgba(168, 224, 255, 0.5)" : "rgba(114, 242, 200, 0.5)";

        ctx.save();
        ctx.translate(bx, by);
        ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
        ctx.beginPath(); ctx.ellipse(0, 2 * scale, 18 * scale, 4 * scale, 0, 0, Math.PI * 2); ctx.fill();

        const hipY = -27 * scale, shoulderY = -53 * scale + breathe;
        function drawLeg(angle, isBack) {
            ctx.save(); ctx.translate(0, hipY); ctx.rotate(angle);
            ctx.strokeStyle = isBack ? "#151d2e" : silCol; ctx.lineWidth = 7.4 * scale; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 14 * scale); ctx.stroke();
            ctx.translate(0, 14 * scale); ctx.rotate(angle < 0 ? -angle * 0.5 : 0.06 * walkFactor);
            ctx.lineWidth = 6.2 * scale; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(2 * scale, 13 * scale); ctx.stroke(); ctx.restore();
        }
        drawLeg(strideB, true);

        // Backpack
        ctx.save(); ctx.translate(-7 * scale, shoulderY + 3 * scale); ctx.rotate(lean);
        ctx.fillStyle = "#161f30"; ctx.beginPath(); ctx.roundRect(-10 * scale, 0, 12 * scale, 22 * scale, 5 * scale); ctx.fill(); ctx.restore();

        // Fuller coat/torso
        ctx.save(); ctx.translate(0, shoulderY); ctx.rotate(lean);
        ctx.fillStyle = silCol; ctx.beginPath();
        ctx.moveTo(-7 * scale, 0); ctx.lineTo(8 * scale, 0); ctx.lineTo(10 * scale, 28 * scale); ctx.lineTo(-9 * scale, 28 * scale);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = rimCol; ctx.lineWidth = 1.4 * scale;
        ctx.beginPath(); ctx.moveTo(8 * scale, 1 * scale); ctx.lineTo(10 * scale, 27 * scale); ctx.stroke(); ctx.restore();

        drawLeg(strideA, false);

        // Natural draping scarf (never a neon rod)
        const scarfCol = stageIdx === 0 ? "#c86d51" : stageIdx === 1 ? "#d99b66" : stageIdx === 2 ? "#6aa4d6" : "#64b8a6";
        ctx.save(); ctx.translate(-2 * scale, shoulderY + 2 * scale);
        ctx.strokeStyle = scarfCol; ctx.lineWidth = 4.2 * scale; ctx.lineCap = "round";
        const idleSway = Math.sin(t * 2.0) * 2.2 * scale;
        const cpX = (-5 * (1 - walkFactor) - 13 * walkFactor) * scale;
        const cpY = (11 * (1 - walkFactor) + 3 * walkFactor) * scale + idleSway;
        const endX = (-7 * (1 - walkFactor) - 25 * walkFactor) * scale + idleSway * 0.8;
        const endY = (20 * (1 - walkFactor) + 6 * walkFactor) * scale + Math.cos(t * 3.8) * 4 * scale * walkFactor;
        ctx.beginPath(); ctx.moveTo(5 * scale, 0); ctx.lineTo(0, 1.5 * scale); ctx.quadraticCurveTo(cpX, cpY, endX, endY); ctx.stroke(); ctx.restore();

        // Head + hood silhouette
        ctx.save(); ctx.translate(2 * scale * lean * 4, shoulderY - 9 * scale);
        ctx.fillStyle = silCol; ctx.beginPath(); ctx.arc(0, 0, 8.2 * scale, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = rimCol; ctx.lineWidth = 1.3 * scale;
        ctx.beginPath(); ctx.arc(0, 0, 8.0 * scale, -0.7, 0.7); ctx.stroke(); ctx.restore();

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

    // WORLD 2: PIXEL EXPRESS (ARCHED VIADUCT, NO JAIL BARS)
    function drawTrainWorld(ctx, w, h, groundY, stageIdx, t, dist) {
        const dpr = Math.max(1, w / Math.max(320, window.innerWidth));
        const speedDist = dist * 2.2;

        if (stageIdx === 0) {
            const seaY = groundY * 0.74;
            const sky = ctx.createLinearGradient(0, 0, 0, seaY);
            sky.addColorStop(0, "#1c6e8c"); sky.addColorStop(0.55, "#65b8d6"); sky.addColorStop(1, "#e8f7fa");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, seaY);
            const bloom = ctx.createRadialGradient(w * 0.76, seaY * 0.34, 4, w * 0.76, seaY * 0.34, Math.min(w, h) * 0.22);
            bloom.addColorStop(0, "rgba(255, 248, 214, 0.92)"); bloom.addColorStop(1, "transparent");
            ctx.fillStyle = bloom; ctx.fillRect(0, 0, w, seaY);
            drawRidge(ctx, w, seaY, h * 0.055, 0.003 / dpr, speedDist * 0.08, "#3e7b8c", seaY + 4);
            const sea = ctx.createLinearGradient(0, seaY, 0, h);
            sea.addColorStop(0, "#248f9e"); sea.addColorStop(1, "#0b2c3b");
            ctx.fillStyle = sea; ctx.fillRect(0, seaY, w, h - seaY);
        } else if (stageIdx === 1) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#26163b"); sky.addColorStop(0.45, "#9c3d68"); sky.addColorStop(0.8, "#eb7c6c"); sky.addColorStop(1, "#ffd29d");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
            drawRidge(ctx, w, groundY * 0.84, h * 0.08, 0.0032 / dpr, speedDist * 0.1, "#5c274d", h);
            drawRidge(ctx, w, groundY * 0.94, h * 0.06, 0.0045 / dpr, speedDist * 0.22, "#2e1633", h);
        } else if (stageIdx === 2) {
            const sky = ctx.createLinearGradient(0, 0, 0, groundY);
            sky.addColorStop(0, "#090c1a"); sky.addColorStop(0.6, "#161d38"); sky.addColorStop(1, "#262854");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
            const bSpace = 48 * dpr, bStart = Math.floor((speedDist * 0.18) / bSpace) - 1, bCount = Math.ceil(w / bSpace) + 3;
            for (let i = bStart; i < bStart + bCount; i++) {
                const bx = i * bSpace - speedDist * 0.18;
                const seed = Math.abs(Math.sin(i * 78.233) * 43758.5453) % 1;
                const bh = (50 + seed * 95) * dpr, bw = (30 + seed * 14) * dpr;
                ctx.fillStyle = "#0e1326"; ctx.fillRect(bx, groundY - bh, bw, bh);
                ctx.fillStyle = i % 3 === 0 ? "#5ef2d6" : (i % 3 === 1 ? "#ff70a6" : "#ffd166");
                ctx.fillRect(bx, groundY - bh, bw, 2.2 * dpr);
            }
            const mist = ctx.createLinearGradient(0, groundY - 24 * dpr, 0, groundY + 12 * dpr);
            mist.addColorStop(0, "rgba(22, 29, 56, 0)"); mist.addColorStop(1, "rgba(22, 29, 56, 0.72)");
            ctx.fillStyle = mist; ctx.fillRect(0, groundY - 24 * dpr, w, 36 * dpr);
        } else {
            const sky = ctx.createLinearGradient(0, 0, 0, h);
            sky.addColorStop(0, "#050714"); sky.addColorStop(0.5, "#111a3d"); sky.addColorStop(1, "#1e2a54");
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
            drawStarsAndAurora(ctx, w, h, groundY, t, dpr, true);
            drawTrueCrescent(ctx, w * 0.78, groundY * 0.26, Math.min(w, h) * 0.036, "#f4f8ff");
        }

        // Arched Viaduct (fades into mist/clouds—no full-height jail bars)
        const deckH = 14 * dpr, spanW = 92 * dpr, spanOff = (speedDist * 0.85) % spanW;
        ctx.fillStyle = "#141a29";
        ctx.fillRect(0, groundY, w, deckH);
        const archFade = ctx.createLinearGradient(0, groundY + deckH, 0, groundY + 130 * dpr);
        archFade.addColorStop(0, "rgba(20, 26, 41, 0.92)");
        archFade.addColorStop(1, "rgba(20, 26, 41, 0)");
        ctx.fillStyle = archFade;
        for (let ax = -spanW; ax < w + spanW; ax += spanW) {
            const x = ax - spanOff;
            ctx.fillRect(x, groundY + deckH, 16 * dpr, 115 * dpr);
        }

        // Soft cloud bank below bridge in Stage 3
        if (stageIdx === 3) {
            const cloudGrad = ctx.createLinearGradient(0, groundY + 36 * dpr, 0, h);
            cloudGrad.addColorStop(0, "rgba(180, 210, 255, 0.0)");
            cloudGrad.addColorStop(0.35, "rgba(180, 210, 255, 0.22)");
            cloudGrad.addColorStop(1, "rgba(15, 22, 46, 0.92)");
            ctx.fillStyle = cloudGrad;
            ctx.fillRect(0, groundY + 36 * dpr, w, h - groundY);
        }

        // 3-Car Study Train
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

    // WORLD 3: SKYLINE OBSERVATORY (WITH 3 NEIGHBORING DOMES + GRASSES + NON-CLASHING FLOWERS)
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
            sky.addColorStop(0, "#030612"); sky.addColorStop(0.5, "#0b1530"); sky.addColorStop(1, "#182a52");
        }
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

        if (stageIdx === 0) {
            const sx = w * 0.24, sy = groundY * 0.36, sr = Math.min(w, h) * 0.056;
            const g = ctx.createRadialGradient(sx, sy, sr * 0.15, sx, sy, sr * 4.8);
            g.addColorStop(0, "rgba(255, 248, 215, 0.92)"); g.addColorStop(0.35, "rgba(255, 232, 175, 0.28)"); g.addColorStop(1, "transparent");
            ctx.fillStyle = g; ctx.fillRect(0, 0, w, groundY);
            ctx.fillStyle = "#fff8dc"; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
        } else if (stageIdx === 1) {
            lanterns.forEach((l) => {
                const ly = ((l.y - t * l.sp * (0.35 + walkFactor * 0.85)) % 1 + 1) % 1 * (groundY - 14 * dpr);
                const lx = l.x * w + Math.sin(t * 0.9 + l.phase) * 10 * dpr;
                ctx.fillStyle = "rgba(255, 210, 120, 0.72)";
                ctx.beginPath(); ctx.roundRect(lx - l.size * 0.5 * dpr, ly - l.size * 0.65 * dpr, l.size * dpr, l.size * 1.3 * dpr, 2 * dpr); ctx.fill();
            });
        } else if (stageIdx === 3) {
            drawStarsAndAurora(ctx, w, h, groundY, t, dpr, false);
            drawTrueCrescent(ctx, w * 0.22, groundY * 0.25, Math.min(w, h) * 0.036, "#f4f8ff");
        }

        // Distant ridge
        drawRidge(ctx, w, groundY * 0.88, h * 0.065, 0.0034 / dpr, 40, stageIdx === 0 ? "#4e7694" : "#1a243d", groundY + 12);

        // 3 smaller neighboring observatories on terraced ridges
        subObservatories.forEach((sub, idx) => {
            const ox = w * sub.xRatio, oy = groundY - (1 - sub.yRatio) * 120 * dpr;
            const r = 24 * dpr * sub.scale;
            ctx.fillStyle = stageIdx === 0 ? "#36536b" : "#1b253d";
            ctx.fillRect(ox - r * 0.85, oy - r * 0.3, r * 1.7, r * 1.2);
            ctx.beginPath(); ctx.arc(ox, oy - r * 0.3, r * 0.85, Math.PI, 0); ctx.fill();
            ctx.fillStyle = stageIdx >= 1 ? "rgba(255, 214, 130, 0.75)" : "rgba(255, 240, 200, 0.45)";
            ctx.fillRect(ox - r * 0.16, oy - r * 0.75, r * 0.32, r * 0.42);
            if (idx === 1 && stageIdx === 3) {
                ctx.strokeStyle = "#8ab4d6"; ctx.lineWidth = 2 * dpr;
                ctx.beginPath(); ctx.moveTo(ox, oy - r * 1.05); ctx.lineTo(ox + r * 0.9, oy - r * 1.55); ctx.stroke();
            }
        });

        // Terrace meadow ground
        const terr = ctx.createLinearGradient(0, groundY, 0, h);
        terr.addColorStop(0, stageIdx === 0 ? "#2d4c3e" : "#162426");
        terr.addColorStop(1, "#091014");
        ctx.fillStyle = terr; ctx.fillRect(0, groundY, w, h - groundY);

        // Main Observatory Tower (distinct slate-bronze silhouette with rim light)
        const tx = w * 0.60, tw = Math.min(108 * dpr, w * 0.27), th = 94 * dpr;
        ctx.fillStyle = "#1c2436";
        ctx.strokeStyle = "rgba(220, 235, 245, 0.25)"; ctx.lineWidth = 1.4 * dpr;
        ctx.fillRect(tx - tw / 2, groundY - th, tw, th + 6 * dpr);
        ctx.beginPath(); ctx.arc(tx, groundY - th, tw * 0.46, Math.PI, 0); ctx.fill(); ctx.stroke();

        ctx.fillStyle = "#ffd97d";
        ctx.beginPath(); ctx.roundRect(tx - 11 * dpr, groundY - th + 24 * dpr, 22 * dpr, 32 * dpr, [11 * dpr, 11 * dpr, 2 * dpr, 2 * dpr]); ctx.fill();

        // Windmill with clearly separated light-stone tower
        const wx = w * 0.27, wh = 80 * dpr;
        ctx.fillStyle = stageIdx === 0 ? "#d8cbb8" : "#4b556b";
        ctx.beginPath();
        ctx.moveTo(wx - 13 * dpr, groundY); ctx.lineTo(wx - 5 * dpr, groundY - wh); ctx.lineTo(wx + 5 * dpr, groundY - wh); ctx.lineTo(wx + 13 * dpr, groundY);
        ctx.closePath(); ctx.fill();
        ctx.save(); ctx.translate(wx, groundY - wh + 6 * dpr); ctx.rotate(worldDist * 0.024 + 0.4);
        ctx.strokeStyle = stageIdx === 0 ? "#3c322a" : "#cfd8e3"; ctx.lineWidth = 2.6 * dpr;
        for (let b = 0; b < 4; b++) {
            ctx.rotate(Math.PI / 2);
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -32 * dpr); ctx.stroke();
        }
        ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.arc(0, 0, 3.6 * dpr, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Swaying grasses & vibrant wildflowers (cool/moonlit in Rain & Midnight so zero sky clash)
        const isDark = stageIdx >= 2;
        const flowerCols = isDark
            ? ["#9be7d8", "#b8c7ff", "#e8d6a8"]
            : ["#f4a261", "#e9c46a", "#f28482"];

        wildflowers.forEach((f) => {
            const fx = f.x * w;
            const fy = groundY + f.yOff * dpr;
            const sway = Math.sin(t * 2.2 + f.phase) * 3.5 * dpr;
            ctx.strokeStyle = isDark ? "#3b7a6b" : "#4f8a68";
            ctx.lineWidth = 1.6 * dpr;
            ctx.beginPath(); ctx.moveTo(fx, fy + 10 * dpr); ctx.quadraticCurveTo(fx + sway * 0.5, fy + 4 * dpr, fx + sway, fy); ctx.stroke();
            ctx.fillStyle = flowerCols[f.hue];
            ctx.beginPath(); ctx.arc(fx + sway, fy, 2.7 * dpr, 0, Math.PI * 2); ctx.fill();
        });

        if (stageIdx === 2) drawRainDrops(ctx, w, h, t, dpr);
    }

    // Seamless Custom Clips (no black flash)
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
                : (isLandscape ? h * 0.60 : h * 0.48);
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
        localStorage.setItem("ff_goal_celebrated_date", todayKey());
        celebPausedClock = null;
        if (engine.flowRunning) { celebPausedClock = "flow"; pauseFlow(); }
        else if (engine.pomoRunning) { celebPausedClock = "pomo"; pausePomo(); }

        document.getElementById("ff-celeb-title").textContent = `${formatDurationLabel(goalMins).toUpperCase()} GOAL ACHIEVED!`;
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

    // Core Clock Actions
    async function logSessionEntry(mins, fallbackTask) {
        const entry = {
            id: Date.now(), date: todayKey(),
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            minutes: Math.max(1, Math.round(mins)), label: engine.label || "General",
            task: (engine.task || "").trim() || fallbackTask || "Focused Session"
        };
        let saved = entry;
        if (typeof addLogToCloud === "function") saved = await addLogToCloud(entry);
        if (typeof historyLog !== "undefined" && Array.isArray(historyLog)) { historyLog.unshift(saved); writeJSON("ff_history", historyLog); }
        else { const arr = readJSON("ff_history", []); arr.unshift(saved); writeJSON("ff_history", arr); }
        if (typeof window.FocusFlowRefreshToday === "function") window.FocusFlowRefreshToday();
        if (typeof window.FocusFlowShowQuote === "function") window.FocusFlowShowQuote();
        checkGoalReached();
        return saved;
    }

    function startPomo() {
        engine.mode = "pomodoro";
        if (engine.pomoRunning) return;
        previewStageOverride = null;
        if (!engine.pomoLocked && engine.pomoRemaining <= 0) engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        engine.pomoRunning = true; engine.pomoLocked = true;
        engine.pomoEndTime = Date.now() + getPomoRemainingSec() * 1000;
        saveEngine(); syncStageAudio(true); syncAllUI();
    }

    function pausePomo() {
        if (!engine.pomoRunning) return;
        engine.pomoRemaining = getPomoRemainingSec(); engine.pomoRunning = false; engine.pomoEndTime = null;
        saveEngine(); syncStageAudio(false); syncAllUI();
    }

    function resetPomo(skipConfirm) {
        const elapsed = getPhaseFullSec(engine.pomoPhase) - getPomoRemainingSec();
        if (!skipConfirm && engine.pomoLocked && elapsed >= 60 && !confirm("Reset this Pomodoro session?")) return;
        engine.pomoRunning = false; engine.pomoLocked = false; engine.pomoEndTime = null;
        engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        saveEngine(); syncStageAudio(false); syncAllUI();
    }

    async function completePomoBlock() {
        const completedPhase = engine.pomoPhase, cfg = getSettingsSafe();
        engine.pomoRunning = false; engine.pomoLocked = false; engine.pomoEndTime = null;
        if (typeof playChime === "function") playChime();
        if (completedPhase === "focus") {
            await logSessionEntry(Number(cfg.focus) || 25, "Pomodoro Session");
            engine.pomoPhase = "short";
        } else engine.pomoPhase = "focus";
        engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        saveEngine(); syncAllUI();
        if (cfg.autoStart && celebOverlay.classList.contains("hidden")) setTimeout(() => startPomo(), 900);
    }

    function startFlow() {
        engine.mode = "flow";
        if (engine.flowRunning) return;
        previewStageOverride = null;
        engine.flowRunning = true; engine.flowStartedAt = Date.now();
        saveEngine(); syncStageAudio(true); syncAllUI();
    }

    function pauseFlow() {
        if (!engine.flowRunning) return;
        engine.flowAccumSec = getFlowElapsedSec(); engine.flowRunning = false; engine.flowStartedAt = null;
        saveEngine(); syncStageAudio(false); syncAllUI();
    }

    function resetFlow(skipConfirm) {
        if (!skipConfirm && getFlowElapsedSec() >= 60 && !confirm("Discard this Focus Flow session without saving?")) return;
        engine.flowRunning = false; engine.flowStartedAt = null; engine.flowAccumSec = 0;
        saveEngine(); syncStageAudio(false); syncAllUI();
    }

    async function finishAndSaveFlow() {
        const mins = Math.floor(getFlowElapsedSec() / 60);
        if (mins < 1) return;
        resetFlow(true);
        if (typeof playChime === "function") playChime();
        await logSessionEntry(mins, "Focus Flow Session");
        closeStageOverlay(false);
        const msg = document.getElementById("launch-status-msg");
        if (msg) { msg.textContent = `Saved ${mins} min under ${engine.label}.`; setTimeout(() => { msg.textContent = ""; }, 3000); }
        syncAllUI();
    }

    function toggleCurrentMode() {
        if (engine.mode === "flow") { if (engine.flowRunning) pauseFlow(); else startFlow(); }
        else { if (engine.pomoRunning) pausePomo(); else startPomo(); }
    }

    function resetCurrentMode() {
        if (engine.mode === "flow") resetFlow(false); else resetPomo(false);
    }

    function openStageOverlay() {
        engine.overlayOpen = true; saveEngine();
        stageOverlay.classList.remove("hidden"); floatingPill.classList.add("hidden");
        document.body.classList.add("stage-open");
        ensureCanvasLoop(); syncStageAudio(true); syncAllUI();
    }

    function closeStageOverlay(exitFullscreen) {
        engine.overlayOpen = false; previewStageOverride = null; openDrawer = null; saveEngine();
        stageOverlay.classList.add("hidden"); document.body.classList.remove("stage-open");
        if (!customVideoEl.paused) customVideoEl.pause();
        if (window.FocusFlowAudio) window.FocusFlowAudio.stop();
        if (exitFullscreen !== false && document.fullscreenElement) document.exitFullscreen().catch(() => {});
        syncAllUI();
    }

    function syncAllUI() {
        const masterSec = getDailyMasterSec();
        const masterStr = formatHMS(masterSec);
        const goalMins = getDailyGoalMins();
        const goalPct = Math.min(100, Math.round((masterSec / (goalMins * 60)) * 100));
        const info = getActiveSessionInfo();
        const locked = isAnySessionLocked();
        const stIdx = getCurrentStageIndex();
        const worldObj = WORLDS[engine.visualMode] || WORLDS.boy;
        const stageInfo = worldObj.stages[stIdx];
        const badgeText = (!locked && previewStageOverride !== null) ? `${stageInfo.short} • Preview` : stageInfo.short;

        const masterClockEl = document.getElementById("master-day-clock");
        if (masterClockEl) masterClockEl.textContent = masterStr;
        const homeMsBadge = document.getElementById("home-milestone-badge");
        if (homeMsBadge) homeMsBadge.textContent = `${["0–2h", "2–4h", "4–6h", "6h+"][getAutoStageIndex()]} STAGE`;

        const homeGoalText = document.getElementById("home-goal-text");
        const homeGoalFill = document.getElementById("home-goal-fill");
        if (homeGoalText) homeGoalText.textContent = `${formatDurationLabel(Math.floor(masterSec / 60))} / ${formatDurationLabel(goalMins)} goal`;
        if (homeGoalFill) homeGoalFill.style.width = `${goalPct}%`;

        document.querySelectorAll(".goal-preset-btn").forEach((btn) => {
            btn.classList.toggle("active", parseInt(btn.getAttribute("data-goal-mins"), 10) === goalMins);
        });

        const modePill = document.getElementById("active-mode-pill");
        if (modePill) modePill.textContent = engine.mode === "flow" ? "Flow" : "Pomodoro";
        const labelPill = document.getElementById("active-label-pill");
        if (labelPill) labelPill.textContent = engine.label || "Study";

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
            if (info.running) launchStartBtn.textContent = "Return";
            else if (info.started) launchStartBtn.textContent = "Resume";
            else launchStartBtn.textContent = "Start";
        }

        // Stage HUD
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
            const isMuted = engine.ambienceMuted || engine.ambienceMode === "off";
            muteBtn.innerHTML = isMuted ? SVG_VOL_OFF : SVG_VOL_ON;
            muteBtn.classList.toggle("is-muted", isMuted);
        }

        const lblCol = typeof window.getLabelColor === "function" ? window.getLabelColor(engine.label) : "#5f7a6a";
        document.getElementById("ff-stage-label-dot").style.background = lblCol;
        document.getElementById("ff-stage-label-text").textContent = engine.label || "Study";
        document.getElementById("ff-stage-clock").textContent = info.clockText;
        document.getElementById("ff-stage-status").textContent = info.statusText;
        document.getElementById("ff-stage-toggle").textContent = info.primaryBtnText;

        document.getElementById("ff-folded-clock").textContent = info.clockText;
        document.getElementById("ff-folded-toggle").textContent = info.primaryBtnText;

        const hudBody = document.getElementById("ff-hud-collapsible-body");
        const hudFolded = document.getElementById("ff-hud-folded-row");
        const collapseBtn = document.getElementById("ff-hud-collapse-btn");
        if (hudBody && hudFolded) {
            hudBody.classList.toggle("hidden", engine.hudCompact);
            hudFolded.classList.toggle("hidden", !engine.hudCompact);
        }
        if (collapseBtn) collapseBtn.setAttribute("aria-expanded", String(!engine.hudCompact));

        const actionsEl = document.getElementById("ff-stage-actions");
        if (actionsEl) {
            actionsEl.classList.toggle("is-flow", engine.mode === "flow");
            actionsEl.classList.toggle("is-pomo", engine.mode !== "flow");
        }
        const finishBtn = document.getElementById("ff-stage-finish");
        if (finishBtn) finishBtn.disabled = engine.mode !== "flow" || getFlowElapsedSec() < 60;

        const modeRowEl = document.getElementById("ff-stage-mode-row");
        if (modeRowEl) modeRowEl.classList.toggle("is-locked", locked);
        document.querySelectorAll(".ff-stage-mode-btn").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-stage-mode") === engine.mode);
            b.disabled = locked;
        });

        const pomoShiftsEl = document.getElementById("ff-pomo-shifts");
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
        document.getElementById("ff-dock-scene").textContent = `World: ${worldObj.name}`;
        document.getElementById("ff-dock-ambience").textContent = `Audio: ${engine.ambienceMuted ? "Muted" : (AMBIENCE_LABELS[engine.ambienceMode] || "Auto-Sync")}`;

        document.querySelectorAll("#ff-stage-amb-pills .ff-drawer-pill").forEach((b) => b.classList.toggle("active", b.getAttribute("data-amb") === engine.ambienceMode));
        document.querySelectorAll("#ff-stage-scene-pills .ff-drawer-pill").forEach((b) => b.classList.toggle("active", b.getAttribute("data-sc") === engine.visualMode));
        const volSlider = document.getElementById("ff-stage-amb-vol");
        if (volSlider) volSlider.value = String(Math.round(engine.ambienceVolume * 100));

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

    // Event Wiring
    document.querySelectorAll(".mode-cascade-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (isAnySessionLocked()) return;
            engine.mode = btn.getAttribute("data-launch-mode") === "flow" ? "flow" : "pomodoro";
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
        taskInput.addEventListener("input", () => { engine.task = taskInput.value; saveEngine(); });
    }

    document.getElementById("btn-launch-start")?.addEventListener("click", () => {
        const info = getActiveSessionInfo();
        if (!info.running) { if (engine.mode === "flow") startFlow(); else startPomo(); }
        openStageOverlay();
    });
    document.getElementById("btn-launch-stage")?.addEventListener("click", openStageOverlay);
    document.getElementById("btn-open-stage-util")?.addEventListener("click", openStageOverlay);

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

    document.getElementById("ff-stage-mute")?.addEventListener("click", () => {
        if (engine.ambienceMode === "off") { engine.ambienceMode = "auto"; engine.ambienceMuted = false; }
        else engine.ambienceMuted = !engine.ambienceMuted;
        saveEngine(); syncStageAudio(true); syncAllUI();
    });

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
            if (isAnySessionLocked()) return;
            const shift = btn.getAttribute("data-shift");
            if (!["focus", "short", "long"].includes(shift)) return;
            engine.pomoPhase = shift; engine.pomoRemaining = getPhaseFullSec(shift);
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

    document.querySelectorAll("#ff-stage-amb-pills .ff-drawer-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            const amb = btn.getAttribute("data-amb") || "auto";
            engine.ambienceMode = amb; engine.ambienceMuted = amb === "off";
            saveEngine(); syncStageAudio(true); syncAllUI();
        });
    });

    document.getElementById("ff-stage-amb-vol")?.addEventListener("input", (e) => {
        engine.ambienceVolume = Math.max(0, Math.min(1, Number(e.target.value) / 100));
        saveEngine(); syncStageAudio(true);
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

    if (engine.overlayOpen) openStageOverlay(); else syncAllUI();

    window.FocusFlowEngine = {
        openStage: openStageOverlay, closeStage: closeStageOverlay, syncAllUI,
        isLocked: isAnySessionLocked,
        getActiveLabel: () => engine.label,
        setActiveLabel: (lbl) => { if (isAnySessionLocked()) return; engine.label = lbl || "Study"; saveEngine(); syncAllUI(); },
        onSettingsChanged: () => { if (!engine.pomoRunning && !engine.pomoLocked) { engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase); saveEngine(); } syncAllUI(); }
    };
})();
