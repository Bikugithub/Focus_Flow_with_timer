// ==========================================
// FOCUSFLOW UNIFIED STAGE, HYBRID SCENES & GOAL CELEBRATION
// ==========================================
(function () {
    const TWO_HOURS = 7200; // 2-hour milestone in seconds

    const SCENES = {
        starfield: {
            name: "Starfield",
            stages: ["0–2h • Dawn Cosmos", "2–4h • Violet Drift", "4–6h • Deep Space", "6h+ • Aurora Gold"]
        },
        rain: {
            name: "Rain Glass",
            stages: ["0–2h • Amber Dusk", "2–4h • Midnight Rain", "4–6h • Stormy Teal", "6h+ • Quiet Dawn"]
        },
        horizon: {
            name: "Horizon",
            stages: ["0–2h • Morning Grid", "2–4h • Sunset Coral", "4–6h • Synth Violet", "6h+ • Midnight Neon"]
        },
        embers: {
            name: "Embers",
            stages: ["0–2h • Warm Hearth", "2–4h • Deep Amber", "4–6h • Starry Ash", "6h+ • Golden Glow"]
        },
        custom: {
            name: "Custom Clips",
            stages: ["0–2h • Clip 1", "2–4h • Clip 2", "4–6h • Clip 3", "6h+ • Clip 4"]
        }
    };

    const SVG_PLAY = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>`;
    const SVG_PAUSE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
    const SVG_EXPAND = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;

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

    function formatGoalLabel(mins) {
        const m = Math.max(10, Math.round(mins));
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
        return Math.max(10, parseInt(localStorage.getItem("ff_daily_goal") || "360", 10) || 360);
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
    // UNIFIED ENGINE STATE (POMODORO + FOCUS FLOW)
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
        scene: "starfield",       // starfield | rain | horizon | embers | custom
        overlayOpen: false,
        pillPos: null
    }, readJSON("ff_unified_engine", {}));

    if (!SCENES[engine.scene]) engine.scene = "starfield";
    if (!getLabelsList().includes(engine.label)) engine.label = getLabelsList()[0] || "Study";

    let previewStageOverride = null; // null = live 2-hour auto milestone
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
    // INJECT FULL-SCREEN STAGE, FLOATING PILL & GOAL CELEBRATION
    // ==========================================
    function injectGlobalUI() {
        if (document.getElementById("ff-fullscreen-stage")) return;

        // 1. Full-Screen Animated Stage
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

                <button type="button" id="ff-stage-fs" class="ff-stage-btn ff-icon-only" title="Fullscreen" aria-label="Fullscreen">${SVG_EXPAND}</button>
            </div>

            <!-- Milestone Stage Selector Strip -->
            <div class="ff-stage-milestone-bar">
                <button type="button" id="ff-stage-prev" class="ff-ms-arrow" aria-label="Previous Milestone">◀</button>
                <button type="button" id="ff-stage-badge" class="ff-ms-badge" title="Tap to reset to live milestone">0–2h • Dawn Cosmos</button>
                <button type="button" id="ff-stage-next" class="ff-ms-arrow" aria-label="Next Milestone">▶</button>
            </div>

            <!-- Main Focus HUD -->
            <div class="ff-stage-hud">
                <!-- Mode Switcher inside Stage -->
                <div class="ff-stage-mode-row" role="tablist" aria-label="Stage Clock Mode">
                    <button type="button" class="ff-stage-mode-btn active" data-stage-mode="pomodoro">Pomodoro</button>
                    <button type="button" class="ff-stage-mode-btn" data-stage-mode="flow">Focus Flow</button>
                </div>

                <!-- Pomodoro Timing Shifts -->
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

                <div class="ff-stage-actions">
                    <button type="button" id="ff-stage-toggle" class="btn-primary ff-act-btn">Start</button>
                    <button type="button" id="ff-stage-finish" class="btn-secondary ff-act-btn hidden">Finish &amp; Save</button>
                    <button type="button" id="ff-stage-reset" class="ff-stage-btn">Reset</button>
                </div>

                <!-- Compact Drawers: Ambience & Scene Picker -->
                <div class="ff-stage-dock">
                    <button type="button" id="ff-dock-ambience" class="ff-dock-btn">Ambience: Off</button>
                    <button type="button" id="ff-dock-scene" class="ff-dock-btn">Scene: Starfield</button>
                </div>

                <!-- Ambience Popover Drawer -->
                <div id="ff-drawer-ambience" class="ff-stage-drawer hidden">
                    <div class="ff-drawer-pills" id="ff-stage-amb-pills">
                        <button type="button" class="ff-drawer-pill active" data-amb="off">Off</button>
                        <button type="button" class="ff-drawer-pill" data-amb="rain">Rain</button>
                        <button type="button" class="ff-drawer-pill" data-amb="fire">Fire</button>
                        <button type="button" class="ff-drawer-pill" data-amb="river">River</button>
                        <button type="button" class="ff-drawer-pill" data-amb="wind">Wind</button>
                    </div>
                    <div class="ff-drawer-vol">
                        <span>Vol</span>
                        <input type="range" id="ff-stage-amb-vol" min="0" max="100" value="45" aria-label="Ambience Volume">
                    </div>
                </div>

                <!-- Scene Popover Drawer -->
                <div id="ff-drawer-scene" class="ff-stage-drawer hidden">
                    <div class="ff-drawer-pills" id="ff-stage-scene-pills">
                        <button type="button" class="ff-drawer-pill active" data-sc="starfield">Starfield</button>
                        <button type="button" class="ff-drawer-pill" data-sc="rain">Rain Glass</button>
                        <button type="button" class="ff-drawer-pill" data-sc="horizon">Horizon</button>
                        <button type="button" class="ff-drawer-pill" data-sc="embers">Embers</button>
                        <button type="button" class="ff-drawer-pill" data-sc="custom">Custom Clips</button>
                    </div>
                    <p id="ff-custom-hint" class="ff-custom-hint hidden">Place muted loops in scenes/stage-1.mp4 to stage-4.mp4 (falls back smoothly if missing).</p>
                </div>
            </div>
        `;

        // 2. Draggable Cross-Page Floating Pill (Crisp SVG Icons)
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

        // 3. Daily Goal Achievement Celebration Overlay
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
    // DRAGGABLE FLOATING PILL (NO MID-DRAG SNAP-BACK)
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
    // HYBRID BACKGROUND ENGINE (4 ATMOSPHERIC SCENES + CUSTOM CLIPS)
    // ==========================================
    let animRaf = null;
    let animTime = 0;
    let lastFrameTs = 0;

    const starField = Array.from({ length: 120 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        z: 0.25 + (i % 5) * 0.2,
        r: 0.9 + (i % 3) * 0.85,
        phase: Math.random() * Math.PI * 2
    }));

    const rainStreaks = Array.from({ length: 90 }, () => ({
        x: Math.random(),
        y: Math.random(),
        speed: 0.45 + Math.random() * 0.65,
        len: 14 + Math.random() * 26,
        alpha: 0.16 + Math.random() * 0.34
    }));

    const bokehOrbs = Array.from({ length: 14 }, (_, i) => ({
        x: 0.08 + ((i * 0.17) % 0.86),
        y: 0.12 + ((i * 0.23) % 0.65),
        r: 22 + (i % 5) * 14,
        phase: i * 1.1
    }));

    const emberParticles = Array.from({ length: 65 }, () => ({
        x: Math.random(),
        y: Math.random(),
        speed: 0.04 + Math.random() * 0.09,
        size: 1.5 + Math.random() * 3.2,
        drift: (Math.random() - 0.5) * 0.05,
        phase: Math.random() * Math.PI * 2
    }));

    function syncCustomClip(stageIdx) {
        if (engine.scene !== "custom") {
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
        const src = `scenes/stage-${stageIdx + 1}.mp4`;
        customVideoEl.src = src;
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

    function drawStarfield(ctx, w, h, stage, t) {
        const palettes = [
            ["#0e1b33", "#1e375a", "#8ecae6", "#ffd166"],
            ["#15112c", "#2d1f4f", "#c8b6ff", "#ffafcc"],
            ["#080c18", "#121c33", "#a2d2ff", "#bde0fe"],
            ["#0b191d", "#183a37", "#72f2c8", "#ffd166"]
        ];
        const [top, bot, starA, starB] = palettes[stage] || palettes[0];
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, top);
        grad.addColorStop(1, bot);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Subtle nebula glow
        const neb = ctx.createRadialGradient(w * 0.5, h * 0.36, 10, w * 0.5, h * 0.36, Math.max(w, h) * 0.55);
        neb.addColorStop(0, stage === 3 ? "rgba(114, 242, 200, 0.16)" : "rgba(180, 160, 255, 0.12)");
        neb.addColorStop(1, "transparent");
        ctx.fillStyle = neb;
        ctx.fillRect(0, 0, w, h);

        starField.forEach((s, idx) => {
            const x = ((s.x + t * 0.008 * s.z) % 1) * w;
            const y = ((s.y + t * 0.012 * s.z) % 1) * h;
            const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.8 + s.phase));
            ctx.fillStyle = idx % 4 === 0 ? starB : starA;
            ctx.globalAlpha = tw * 0.9;
            ctx.beginPath();
            ctx.arc(x, y, s.r, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;

        // Occasional shooting star
        const cycle = t % 7;
        if (cycle < 0.75) {
            const frac = cycle / 0.75;
            const sx = w * (0.15 + frac * 0.65);
            const sy = h * (0.14 + frac * 0.24);
            const lg = ctx.createLinearGradient(sx, sy, sx - 70, sy - 26);
            lg.addColorStop(0, "rgba(255,255,255,0.9)");
            lg.addColorStop(1, "rgba(255,255,255,0)");
            ctx.strokeStyle = lg;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx - 70, sy - 26);
            ctx.stroke();
        }
    }

    function drawRainGlass(ctx, w, h, stage, t) {
        const palettes = [
            ["#1d1726", "#3a252d", "rgba(255, 196, 112, 0.16)", "#ffd6a5"],
            ["#0c1624", "#172c42", "rgba(110, 210, 240, 0.15)", "#a8dadc"],
            ["#0c1d22", "#17373c", "rgba(114, 242, 200, 0.15)", "#9bf6ff"],
            ["#1a1d30", "#3a3758", "rgba(255, 209, 148, 0.16)", "#f1faee"]
        ];
        const [top, bot, bokehCol, dropCol] = palettes[stage] || palettes[0];
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, top);
        grad.addColorStop(1, bot);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Soft out-of-focus city bokeh lights
        bokehOrbs.forEach((b) => {
            const bx = b.x * w + Math.sin(t * 0.4 + b.phase) * 10;
            const by = b.y * h + Math.cos(t * 0.35 + b.phase) * 8;
            const rg = ctx.createRadialGradient(bx, by, 2, bx, by, b.r);
            rg.addColorStop(0, bokehCol);
            rg.addColorStop(1, "transparent");
            ctx.fillStyle = rg;
            ctx.beginPath();
            ctx.arc(bx, by, b.r, 0, Math.PI * 2);
            ctx.fill();
        });

        // Slanted rain streaks
        ctx.strokeStyle = dropCol;
        ctx.lineWidth = 1.3;
        rainStreaks.forEach((r) => {
            const ry = ((r.y + t * r.speed) % 1.15 - 0.08) * h;
            const rx = ((r.x - t * r.speed * 0.18 + 10) % 1) * w;
            ctx.globalAlpha = r.alpha;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx - r.len * 0.22, ry + r.len);
            ctx.stroke();
        });
        ctx.globalAlpha = 1;
    }

    function drawHorizon(ctx, w, h, stage, t) {
        const palettes = [
            ["#1e294a", "#4a6fa5", "#ffd166", "rgba(255, 209, 102, 0.38)"],
            ["#241432", "#8e3b5c", "#ff9e64", "rgba(255, 158, 100, 0.42)"],
            ["#140d28", "#43226b", "#ff70a6", "rgba(165, 139, 232, 0.45)"],
            ["#080d1a", "#142642", "#72f2c8", "rgba(114, 242, 200, 0.42)"]
        ];
        const [top, bot, sunCol, gridCol] = palettes[stage] || palettes[0];
        const hy = h * 0.52;

        const sky = ctx.createLinearGradient(0, 0, 0, hy);
        sky.addColorStop(0, top);
        sky.addColorStop(1, bot);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, hy);

        // Glowing horizon sun/orb with retro scan stripes
        const sunR = Math.min(w, h) * 0.14;
        const sg = ctx.createRadialGradient(w / 2, hy - sunR * 0.3, 4, w / 2, hy - sunR * 0.3, sunR * 1.7);
        sg.addColorStop(0, sunCol);
        sg.addColorStop(1, "transparent");
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, w, hy);

        ctx.save();
        ctx.beginPath();
        ctx.arc(w / 2, hy - sunR * 0.15, sunR, 0, Math.PI * 2);
        ctx.fillStyle = sunCol;
        ctx.fill();
        ctx.restore();

        // Perspective retro floor
        const floor = ctx.createLinearGradient(0, hy, 0, h);
        floor.addColorStop(0, "#12101f");
        floor.addColorStop(1, "#07070d");
        ctx.fillStyle = floor;
        ctx.fillRect(0, hy, w, h - hy);

        ctx.strokeStyle = gridCol;
        ctx.lineWidth = 1.3;

        // Horizontal moving perspective lines
        const speed = (t * 0.45) % 1;
        for (let i = 0; i < 14; i++) {
            const p = (i + speed) / 14;
            const y = hy + Math.pow(p, 2.2) * (h - hy);
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Radial perspective verticals
        for (let j = -8; j <= 8; j++) {
            ctx.beginPath();
            ctx.moveTo(w / 2 + j * 14, hy);
            ctx.lineTo(w / 2 + j * (w * 0.22), h);
            ctx.stroke();
        }
    }

    function drawEmbers(ctx, w, h, stage, t) {
        const palettes = [
            ["#1a110d", "#3d2214", "#ff9f43", "#ffd166"],
            ["#170d12", "#3b1721", "#ff6b6b", "#ffa552"],
            ["#11121c", "#26233b", "#c8b6ff", "#ffd166"],
            ["#17150d", "#3b3014", "#ffd166", "#fff3b0"]
        ];
        const [top, bot, colA, colB] = palettes[stage] || palettes[0];
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, top);
        grad.addColorStop(1, bot);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        const hearth = ctx.createRadialGradient(w * 0.5, h * 0.85, 10, w * 0.5, h * 0.85, Math.max(w, h) * 0.55);
        hearth.addColorStop(0, "rgba(255, 145, 70, 0.24)");
        hearth.addColorStop(1, "transparent");
        ctx.fillStyle = hearth;
        ctx.fillRect(0, 0, w, h);

        emberParticles.forEach((e, idx) => {
            const ey = ((e.y - t * e.speed) % 1 + 1) % 1;
            const ex = (e.x + Math.sin(t * 0.9 + e.phase) * 0.04 + 1) % 1;
            const alpha = Math.sin(ey * Math.PI) * 0.88;
            ctx.fillStyle = idx % 2 === 0 ? colA : colB;
            ctx.globalAlpha = Math.max(0.05, alpha);
            ctx.beginPath();
            ctx.arc(ex * w, ey * h, e.size, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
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

        const dpr = Math.min(1.75, window.devicePixelRatio || 1);
        const w = Math.max(300, Math.round(window.innerWidth * dpr));
        const h = Math.max(400, Math.round(window.innerHeight * dpr));
        if (stageCanvas.width !== w || stageCanvas.height !== h) {
            stageCanvas.width = w;
            stageCanvas.height = h;
        }

        const stIdx = getCurrentStageIndex();
        syncCustomClip(stIdx);

        if (engine.scene === "custom" && !customVideoFailed) {
            stageCtx.clearRect(0, 0, w, h);
        } else if (engine.scene === "rain") {
            drawRainGlass(stageCtx, w, h, stIdx, animTime);
        } else if (engine.scene === "horizon") {
            drawHorizon(stageCtx, w, h, stIdx, animTime);
        } else if (engine.scene === "embers") {
            drawEmbers(stageCtx, w, h, stIdx, animTime);
        } else {
            drawStarfield(stageCtx, w, h, stIdx, animTime);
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
    // GOAL ACHIEVEMENT CELEBRATION (CONFETTI + FANFARE)
    // ==========================================
    let celebRaf = null;
    let confettiPieces = [];

    function triggerGoalCelebration(goalMins, totalSec) {
        const tk = todayKey();
        localStorage.setItem("ff_goal_celebrated_date", tk);

        const titleEl = document.getElementById("ff-celeb-title");
        const totalEl = document.getElementById("ff-celeb-total");
        const streakEl = document.getElementById("ff-celeb-streak");
        if (titleEl) titleEl.textContent = `${formatGoalLabel(goalMins).toUpperCase()} GOAL ACHIEVED!`;
        if (totalEl) totalEl.textContent = formatHMS(totalSec);
        if (streakEl && typeof computeOverviewStats === "function" && typeof historyLog !== "undefined") {
            const st = computeOverviewStats(historyLog);
            streakEl.textContent = `${Math.max(1, st.streak)}d`;
        }

        if (typeof playGoalFanfare === "function") {
            playGoalFanfare();
        } else if (typeof playChime === "function") {
            playChime("harp");
        }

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
        const tk = todayKey();
        if (localStorage.getItem("ff_goal_celebrated_date") === tk) return;
        // Only trigger during an active/just-completed session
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
    // CORE CLOCK ACTIONS (POMODORO + FOCUS FLOW)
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
        if (engine.flowRunning) pauseFlow();
        engine.mode = "pomodoro";
        if (engine.pomoRunning) return;
        if (!engine.pomoLocked && engine.pomoRemaining <= 0) {
            engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        }
        engine.pomoRunning = true;
        engine.pomoLocked = true;
        engine.pomoEndTime = Date.now() + getPomoRemainingSec() * 1000;
        saveEngine();
        syncAllUI();
    }

    function pausePomo() {
        if (!engine.pomoRunning) return;
        engine.pomoRemaining = getPomoRemainingSec();
        engine.pomoRunning = false;
        engine.pomoEndTime = null;
        saveEngine();
        syncAllUI();
    }

    function resetPomo() {
        engine.pomoRunning = false;
        engine.pomoLocked = false;
        engine.pomoEndTime = null;
        engine.pomoRemaining = getPhaseFullSec(engine.pomoPhase);
        saveEngine();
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
        if (engine.pomoRunning) pausePomo();
        engine.mode = "flow";
        if (engine.flowRunning) return;
        engine.flowRunning = true;
        engine.flowStartedAt = Date.now();
        saveEngine();
        syncAllUI();
    }

    function pauseFlow() {
        if (!engine.flowRunning) return;
        engine.flowAccumSec = getFlowElapsedSec();
        engine.flowRunning = false;
        engine.flowStartedAt = null;
        saveEngine();
        syncAllUI();
    }

    function resetFlow() {
        engine.flowRunning = false;
        engine.flowStartedAt = null;
        engine.flowAccumSec = 0;
        saveEngine();
        syncAllUI();
    }

    async function finishAndSaveFlow() {
        const elapsed = getFlowElapsedSec();
        const mins = Math.floor(elapsed / 60);
        if (mins < 1) {
            const msg = document.getElementById("launch-status-msg");
            if (msg) {
                msg.textContent = "Focus for at least 1 minute before saving.";
                setTimeout(() => { msg.textContent = ""; }, 2600);
            } else {
                alert("Focus for at least 1 minute before saving.");
            }
            return;
        }
        resetFlow();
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
        if (engine.mode === "flow") resetFlow();
        else resetPomo();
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
        syncAllUI();
    }

    function closeStageOverlay(exitFullscreen) {
        engine.overlayOpen = false;
        previewStageOverride = null; // Always reset preview on exit
        openDrawer = null;
        saveEngine();
        stageOverlay.classList.add("hidden");
        document.body.classList.remove("stage-open");
        if (!customVideoEl.paused) customVideoEl.pause();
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
        const stIdx = getCurrentStageIndex();
        const sceneMeta = SCENES[engine.scene] || SCENES.starfield;
        const stageTitle = sceneMeta.stages[stIdx] + (previewStageOverride !== null ? " • Preview" : "");

        // 1. Home Launchpad
        const masterClockEl = document.getElementById("master-day-clock");
        if (masterClockEl) masterClockEl.textContent = masterStr;

        const homeMsBadge = document.getElementById("home-milestone-badge");
        if (homeMsBadge) homeMsBadge.textContent = `${["0–2h", "2–4h", "4–6h", "6h+"][getAutoStageIndex()]} STAGE`;

        const homeGoalText = document.getElementById("home-goal-text");
        const homeGoalFill = document.getElementById("home-goal-fill");
        if (homeGoalText) {
            const doneMins = Math.floor(masterSec / 60);
            homeGoalText.textContent = `${formatGoalLabel(doneMins)} / ${formatGoalLabel(goalMins)} goal`;
        }
        if (homeGoalFill) homeGoalFill.style.width = `${goalPct}%`;

        document.querySelectorAll(".goal-preset-btn").forEach((btn) => {
            const val = parseInt(btn.getAttribute("data-goal-mins"), 10);
            btn.classList.toggle("active", !isNaN(val) && val === goalMins);
        });

        document.querySelectorAll(".clock-tab[data-launch-mode]").forEach((btn) => {
            const active = btn.getAttribute("data-launch-mode") === engine.mode;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-selected", String(active));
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
        const badgeEl = document.getElementById("ff-stage-badge");
        const labelDotEl = document.getElementById("ff-stage-label-dot");
        const labelTextEl = document.getElementById("ff-stage-label-text");
        const stageClockEl = document.getElementById("ff-stage-clock");
        const stageStatusEl = document.getElementById("ff-stage-status");
        const stageToggleEl = document.getElementById("ff-stage-toggle");
        const stageFinishEl = document.getElementById("ff-stage-finish");
        const pomoShiftsEl = document.getElementById("ff-pomo-shifts");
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
        if (badgeEl) badgeEl.textContent = stageTitle;

        const lblCol = typeof window.getLabelColor === "function" ? window.getLabelColor(engine.label) : "#65a7d6";
        if (labelDotEl) labelDotEl.style.background = lblCol;
        if (labelTextEl) labelTextEl.textContent = engine.label || "Study";

        if (stageClockEl) stageClockEl.textContent = info.clockText;
        if (stageStatusEl) stageStatusEl.textContent = info.statusText;
        if (stageToggleEl) stageToggleEl.textContent = info.primaryBtnText;

        if (stageFinishEl) {
            const canFinish = engine.mode === "flow" && getFlowElapsedSec() >= 60;
            stageFinishEl.classList.toggle("hidden", !canFinish);
        }

        // Mode & Pomodoro shifts inside stage
        document.querySelectorAll(".ff-stage-mode-btn").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-stage-mode") === engine.mode);
        });
        if (pomoShiftsEl) {
            pomoShiftsEl.classList.toggle("hidden", engine.mode !== "pomodoro");
            pomoShiftsEl.classList.toggle("shifts-locked", engine.pomoRunning);
            pomoShiftsEl.querySelectorAll(".ff-shift-btn").forEach((b) => {
                b.classList.toggle("active", b.getAttribute("data-shift") === engine.pomoPhase);
            });
        }

        // Drawers
        document.getElementById("ff-drawer-ambience")?.classList.toggle("hidden", openDrawer !== "ambience");
        document.getElementById("ff-drawer-scene")?.classList.toggle("hidden", openDrawer !== "scene");
        document.getElementById("ff-custom-hint")?.classList.toggle("hidden", engine.scene !== "custom");

        if (dockSceneBtn) dockSceneBtn.textContent = `Scene: ${sceneMeta.name}`;
        if (dockAmbBtn && typeof window.getAmbientState === "function") {
            const amb = window.getAmbientState();
            const labelMap = { off: "Off", rain: "Rain", fire: "Fire", river: "River", wind: "Wind" };
            dockAmbBtn.textContent = `Ambience: ${labelMap[amb.type] || "Off"}`;
            document.querySelectorAll("#ff-stage-amb-pills .ff-drawer-pill").forEach((b) => {
                b.classList.toggle("active", b.getAttribute("data-amb") === amb.type);
            });
        }
        document.querySelectorAll("#ff-stage-scene-pills .ff-drawer-pill").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-sc") === engine.scene);
        });

        // 3. Draggable Floating Pill (only when stage is minimized AND a session is active/paused)
        const showPill = !engine.overlayOpen && info.started;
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
    // Home Launchpad
    document.querySelectorAll(".clock-tab[data-launch-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-launch-mode") === "flow" ? "flow" : "pomodoro";
            engine.mode = target;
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

    document.getElementById("ff-stage-fs")?.addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else if (stageOverlay.requestFullscreen) stageOverlay.requestFullscreen().catch(() => {});
    });

    // Stage Mode & Pomodoro Timing Shifts
    document.querySelectorAll(".ff-stage-mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-stage-mode") === "flow" ? "flow" : "pomodoro";
            if (target === engine.mode) return;
            if (engine.pomoRunning) pausePomo();
            if (engine.flowRunning) pauseFlow();
            engine.mode = target;
            saveEngine();
            syncAllUI();
        });
    });

    document.querySelectorAll(".ff-shift-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (engine.pomoRunning) return; // Lock shift while actively ticking
            const shift = btn.getAttribute("data-shift");
            if (!["focus", "short", "long"].includes(shift)) return;
            engine.pomoPhase = shift;
            engine.pomoLocked = false;
            engine.pomoRemaining = getPhaseFullSec(shift);
            saveEngine();
            syncAllUI();
        });
    });

    // Milestone preview arrows
    document.getElementById("ff-stage-prev")?.addEventListener("click", () => {
        previewStageOverride = getCurrentStageIndex() - 1;
        syncAllUI();
    });
    document.getElementById("ff-stage-next")?.addEventListener("click", () => {
        previewStageOverride = getCurrentStageIndex() + 1;
        syncAllUI();
    });
    document.getElementById("ff-stage-badge")?.addEventListener("click", () => {
        previewStageOverride = null;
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
            const amb = btn.getAttribute("data-amb") || "off";
            if (typeof window.startAmbientSound === "function") window.startAmbientSound(amb);
            syncAllUI();
        });
    });

    document.getElementById("ff-stage-amb-vol")?.addEventListener("input", (e) => {
        const v = Math.max(0, Math.min(1, Number(e.target.value) / 100));
        if (typeof window.setAmbientVolume === "function") window.setAmbientVolume(v);
    });

    document.querySelectorAll("#ff-stage-scene-pills .ff-drawer-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            const sc = btn.getAttribute("data-sc");
            if (!SCENES[sc]) return;
            engine.scene = sc;
            previewStageOverride = null;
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
        if (engine.pomoRunning && engine.pomoEndTime) {
            if (Date.now() >= engine.pomoEndTime) {
                completePomoBlock();
                return;
            }
        }
        checkGoalReached();
        syncAllUI();
    }, 500);

    // Boot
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
