(function () {
    const TWO_HOURS = 7200; // 2-hour milestone in seconds

    const SCENE_META = {
        mole: {
            name: "Mole Dig",
            stages: [
                "0–2h • Backyard Soil",
                "2–4h • Underground Metro",
                "4–6h • Fossil Bedrock",
                "6h+ • Magma Core"
            ]
        },
        bus: {
            name: "Bus Stop",
            stages: [
                "0–2h • Dusk Drizzle",
                "2–4h • Midnight Rain",
                "4–6h • First Flurries",
                "6h+ • Quiet Snowfall"
            ]
        },
        cabin: {
            name: "Lakeside Cabin",
            stages: [
                "0–2h • Bright Morning",
                "2–4h • Red Sunset",
                "4–6h • Violet Blue Hour",
                "6h+ • Starry Night"
            ]
        },
        camp: {
            name: "Roadside Camp",
            stages: [
                "5–8 AM • Dawn Mist",
                "8 AM–5 PM • Sunny Day",
                "5–8 PM • Sunset Glow",
                "8 PM–12 AM • Starry Campfire",
                "12–5 AM • Deep Midnight"
            ]
        }
    };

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

    function todayKey() {
        if (typeof getLocalDateKey === "function") return getLocalDateKey();
        const d = new Date();
        return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }

    function getLabelsList() {
        if (typeof sessionLabels !== "undefined" && Array.isArray(sessionLabels) && sessionLabels.length) {
            return sessionLabels;
        }
        return readJSON("ff_custom_labels", ["Study", "Coding", "Reading", "Work", "General"]);
    }

    // ==========================================
    // PERSISTENT FLOW & STAGE STATE
    // ==========================================
    let flowState = Object.assign({
        isRunning: false,
        startedAt: null,
        accumulatedSec: 0,
        label: getLabelsList()[0] || "Study",
        task: ""
    }, readJSON("ff_flow_state", {}));

    let stageUI = Object.assign({
        activeClock: "pomodoro", // pomodoro | flow
        scene: "mole",           // mole | bus | cabin | camp
        overlayOpen: false,
        pillPos: null
    }, readJSON("ff_stage_ui", {}));

    if (!SCENE_META[stageUI.scene]) stageUI.scene = "mole";
    let previewStageOverride = null; // null = AUTO

    function saveFlowState() { writeJSON("ff_flow_state", flowState); }
    function saveStageUI() { writeJSON("ff_stage_ui", stageUI); }

    function getFlowElapsedSec() {
        let total = Math.max(0, Number(flowState.accumulatedSec) || 0);
        if (flowState.isRunning && flowState.startedAt) {
            total += Math.max(0, Math.floor((Date.now() - flowState.startedAt) / 1000));
        }
        return total;
    }

    function getPomodoroState() {
        const st = readJSON("ff_timer_state", null);
        if (!st) return null;
        if (st.isRunning && st.endTime) {
            st.remainingSeconds = Math.max(0, Math.ceil((st.endTime - Date.now()) / 1000));
        }
        return st;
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

        const pomo = getPomodoroState();
        if (pomo && pomo.mode === "focus" && (pomo.isRunning || pomo.isLocked)) {
            const cfg = (typeof settings !== "undefined" && settings) ? settings : readJSON("ff_settings", { focus: 25 });
            const fullSec = (Number(cfg.focus) || 25) * 60;
            const elapsed = Math.max(0, fullSec - (Number(pomo.remainingSeconds) || 0));
            total += elapsed;
        }
        return total;
    }

    function getAutoStageIndex(sceneId) {
        if (sceneId === "camp") {
            const hr = new Date().getHours();
            if (hr >= 5 && hr < 8) return 0;
            if (hr >= 8 && hr < 17) return 1;
            if (hr >= 17 && hr < 20) return 2;
            if (hr >= 20) return 3;
            return 4;
        }
        const masterSec = getDailyMasterSec();
        return Math.min(3, Math.floor(masterSec / TWO_HOURS));
    }

    function getCurrentStageIndex() {
        const meta = SCENE_META[stageUI.scene] || SCENE_META.mole;
        if (previewStageOverride !== null) {
            return ((previewStageOverride % meta.stages.length) + meta.stages.length) % meta.stages.length;
        }
        return getAutoStageIndex(stageUI.scene);
    }

    function getActiveClockContext() {
        const pomo = getPomodoroState();
        const flowSec = getFlowElapsedSec();

        if (flowState.isRunning) {
            return { type: "flow", running: true, active: true, sec: flowSec, label: flowState.label || "Study", status: "FLOWING" };
        }
        if (pomo && pomo.isRunning) {
            const stText = pomo.mode === "focus" ? "FOCUSING" : (pomo.mode === "long" ? "LONG BREAK" : "SHORT BREAK");
            return { type: "pomodoro", running: true, active: true, sec: pomo.remainingSeconds, label: pomo.label || "Study", status: stText, pomoMode: pomo.mode };
        }
        if (stageUI.activeClock === "flow" || flowSec > 0) {
            return { type: "flow", running: false, active: flowSec > 0, sec: flowSec, label: flowState.label || "Study", status: flowSec > 0 ? "PAUSED" : "READY TO FLOW" };
        }
        if (pomo) {
            return { type: "pomodoro", running: false, active: Boolean(pomo.isLocked), sec: pomo.remainingSeconds, label: pomo.label || "Study", status: pomo.isLocked ? "PAUSED" : "READY", pomoMode: pomo.mode };
        }
        return { type: "flow", running: false, active: false, sec: 0, label: flowState.label || "Study", status: "READY" };
    }

    // ==========================================
    // GLOBAL FULL-SCREEN STAGE + FLOATING PILL DOM
    // ==========================================
    function injectGlobalUI() {
        if (document.getElementById("ff-fullscreen-stage")) return;

        const stageEl = document.createElement("div");
        stageEl.id = "ff-fullscreen-stage";
        stageEl.className = "ff-stage-overlay hidden";
        stageEl.setAttribute("role", "dialog");
        stageEl.setAttribute("aria-modal", "true");
        stageEl.setAttribute("aria-label", "Full-Screen Focus Stage");
        stageEl.innerHTML = `
            <canvas id="ff-stage-canvas" width="180" height="320"></canvas>
            <div class="ff-stage-top">
                <button type="button" id="ff-stage-back" class="ff-stage-btn">← Back</button>
                <div class="ff-stage-scenes" id="ff-stage-scenes">
                    <button type="button" class="ff-scene-chip" data-scene="mole">Mole</button>
                    <button type="button" class="ff-scene-chip" data-scene="bus">Bus</button>
                    <button type="button" class="ff-scene-chip" data-scene="cabin">Cabin</button>
                    <button type="button" class="ff-scene-chip" data-scene="camp">Camp</button>
                </div>
                <button type="button" id="ff-stage-fs" class="ff-stage-btn" title="Browser Fullscreen" aria-label="Browser Fullscreen">⛶</button>
            </div>

            <div class="ff-stage-milestone-bar">
                <button type="button" id="ff-stage-prev" class="ff-ms-arrow" aria-label="Previous Stage">◀</button>
                <button type="button" id="ff-stage-badge" class="ff-ms-badge" title="Tap to return to Auto milestone">0–2h • Backyard Soil</button>
                <button type="button" id="ff-stage-next" class="ff-ms-arrow" aria-label="Next Stage">▶</button>
            </div>

            <div class="ff-stage-hud">
                <div class="ff-hud-top-row">
                    <span id="ff-stage-mode-chip" class="ff-hud-chip">FOCUS FLOW • Study</span>
                    <span id="ff-stage-master" class="ff-hud-master">TODAY 00:00:00</span>
                </div>
                <div id="ff-stage-clock" class="ff-stage-clock">00:00:00</div>
                <div id="ff-stage-status" class="ff-stage-status">READY</div>
                <div class="ff-stage-actions">
                    <button type="button" id="ff-stage-toggle" class="btn-primary ff-act-btn">Pause</button>
                    <button type="button" id="ff-stage-finish" class="btn-secondary ff-act-btn hidden">Finish &amp; Save</button>
                    <button type="button" id="ff-stage-reset" class="ff-stage-btn" title="Reset">Reset</button>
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
                <span class="ff-pill-tag" id="ff-pill-tag">FLOW</span>
                <strong class="ff-pill-time" id="ff-pill-time">00:00:00</strong>
            </div>
            <button type="button" id="ff-pill-toggle" class="ff-pill-btn" title="Pause or Resume" aria-label="Pause or Resume">⏸</button>
            <button type="button" id="ff-pill-expand" class="ff-pill-btn" title="Open Full-Screen Stage" aria-label="Open Full-Screen Stage">⤢</button>
        `;

        document.body.appendChild(stageEl);
        document.body.appendChild(pillEl);
    }

    injectGlobalUI();

    const stageOverlay = document.getElementById("ff-fullscreen-stage");
    const stageCanvas = document.getElementById("ff-stage-canvas");
    const stageCtx = stageCanvas.getContext("2d");
    stageCtx.imageSmoothingEnabled = false;

    const floatingPill = document.getElementById("ff-floating-pill");
    const pillDot = document.getElementById("ff-pill-dot");
    const pillTag = document.getElementById("ff-pill-tag");
    const pillTime = document.getElementById("ff-pill-time");
    const pillToggleBtn = document.getElementById("ff-pill-toggle");
    const pillExpandBtn = document.getElementById("ff-pill-expand");

    // ==========================================
    // DRAGGABLE FLOATING PILL (POINTER EVENTS)
    // ==========================================
    function clampPillPosition(x, y) {
        const margin = 10;
        const rect = floatingPill.getBoundingClientRect();
        const pw = rect.width || 195;
        const ph = rect.height || 52;
        const maxX = Math.max(margin, window.innerWidth - pw - margin);
        const maxY = Math.max(margin, window.innerHeight - ph - margin);
        return {
            x: Math.min(maxX, Math.max(margin, x)),
            y: Math.min(maxY, Math.max(margin, y))
        };
    }

    function applyPillPosition() {
        if (!stageUI.pillPos) {
            const x = Math.max(10, window.innerWidth - 215);
            const y = Math.max(10, window.innerHeight - 78);
            floatingPill.style.left = `${x}px`;
            floatingPill.style.top = `${y}px`;
            return;
        }
        const c = clampPillPosition(stageUI.pillPos.x, stageUI.pillPos.y);
        floatingPill.style.left = `${c.x}px`;
        floatingPill.style.top = `${c.y}px`;
    }

    (function setupPillDragging() {
        let dragging = false;
        let moved = false;
        let startX = 0, startY = 0;
        let origLeft = 0, origTop = 0;

        floatingPill.addEventListener("pointerdown", (e) => {
            if (e.target.closest("button")) return;
            dragging = true;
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
            if (!dragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (Math.hypot(dx, dy) > 6) moved = true;
            if (!moved) return;
            const clamped = clampPillPosition(origLeft + dx, origTop + dy);
            floatingPill.style.left = `${clamped.x}px`;
            floatingPill.style.top = `${clamped.y}px`;
        });

        function endDrag(e) {
            if (!dragging) return;
            dragging = false;
            floatingPill.classList.remove("is-dragging");
            try { floatingPill.releasePointerCapture(e.pointerId); } catch (err) {}
            if (moved) {
                const rect = floatingPill.getBoundingClientRect();
                stageUI.pillPos = { x: Math.round(rect.left), y: Math.round(rect.top) };
                saveStageUI();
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
    // 60FPS PIXEL-ART SCENE RENDERER (180x320)
    // ==========================================
    const PW = 180;
    const PH = 320;
    let animRaf = null;
    let animTime = 0;
    let lastFrameTs = 0;

    // Pre-generated particle seeds for zero GC stutter
    const drops = Array.from({ length: 48 }, (_, i) => ({
        x: (i * 37) % PW,
        y: (i * 53) % PH,
        speed: 45 + (i % 5) * 18,
        len: 5 + (i % 4) * 2
    }));

    const stars = Array.from({ length: 42 }, (_, i) => ({
        x: (i * 29 + 11) % PW,
        y: (i * 19 + 8) % 160,
        phase: i * 0.9
    }));

    const embers = Array.from({ length: 24 }, (_, i) => ({
        x: 20 + ((i * 23) % (PW - 40)),
        y: PH - ((i * 17) % 140),
        speed: 14 + (i % 4) * 7
    }));

    function rect(x, y, w, h, col) {
        stageCtx.fillStyle = col;
        stageCtx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawMoleScene(stage, t) {
        // 0: Backyard Soil, 1: Underground Metro, 2: Fossil Bedrock, 3: Magma Core
        const palettes = [
            { bg: "#5d3a24", wall: "#472a18", shaft: "#2b1a10", stripe: "#6f472c" },
            { bg: "#3a404d", wall: "#2a2f3a", shaft: "#181b22", stripe: "#4d5566" },
            { bg: "#2e2b38", wall: "#211e29", shaft: "#14121a", stripe: "#403c4f" },
            { bg: "#2a1215", wall: "#1d0a0c", shaft: "#120608", stripe: "#4a1b1f" }
        ];
        const pal = palettes[stage] || palettes[0];
        const scroll = Math.floor(t * 28) % 24;

        rect(0, 0, PW, PH, pal.bg);

        // Moving geological strata lines
        for (let y = -24; y < PH + 24; y += 24) {
            rect(0, y - scroll, PW, 4, pal.stripe);
        }

        // Top surface grass in Stage 0
        if (stage === 0) {
            rect(0, 0, PW, 54, "#88c9f2");
            rect(0, 48, PW, 10, "#4ea854");
            rect(0, 56, PW, 6, "#377d3b");
            // Clouds
            const cx = Math.floor((t * 8) % (PW + 40)) - 20;
            rect(cx, 18, 22, 6, "#ffffff");
            rect(cx + 4, 14, 12, 4, "#ffffff");
        }

        // Stage 1: Passing underground subway train windows behind shaft
        if (stage === 1) {
            rect(0, 88, PW, 36, "#1f242d");
            const tx = Math.floor((t * 70) % (PW + 140)) - 120;
            rect(tx, 94, 110, 22, "#58687a");
            for (let i = 0; i < 5; i++) {
                rect(tx + 8 + i * 20, 99, 12, 9, "#ffe082");
            }
        }

        // Stage 2: Fossils & crystals embedded in rock
        if (stage === 2) {
            const fy1 = (90 - scroll + PH) % PH;
            const fy2 = (200 - scroll + PH) % PH;
            rect(18, fy1, 14, 4, "#e6dfd3");
            rect(16, fy1 - 2, 4, 8, "#e6dfd3");
            rect(30, fy1 - 2, 4, 8, "#e6dfd3");
            rect(142, fy2, 6, 12, "#6ee7e7");
            rect(148, fy2 + 4, 5, 8, "#4cc9f0");
        }

        // Stage 3: Glowing magma pools & rising embers
        if (stage === 3) {
            const glow = Math.sin(t * 4) > 0 ? "#ff7b00" : "#ff9e00";
            rect(0, PH - 44, PW, 44, "#d62828");
            rect(0, PH - 44, PW, 8, glow);
            embers.forEach((e) => {
                const ey = ((e.y - t * e.speed) % PH + PH) % PH;
                rect(e.x, ey, 3, 3, ey > PH - 100 ? "#ffd166" : "#ff6b35");
            });
        }

        // Central vertical tunnel shaft
        rect(58, stage === 0 ? 54 : 0, 64, PH, pal.wall);
        rect(64, stage === 0 ? 54 : 0, 52, PH, pal.shaft);

        // Pixel Mole with helmet + animated drill
        const mx = 74;
        const my = 128 + (Math.floor(t * 14) % 2);
        // Helmet
        rect(mx + 6, my, 20, 6, "#ffd166");
        rect(mx + 12, my - 2, 8, 3, "#fff3b0");
        // Mole body
        rect(mx + 4, my + 6, 24, 20, "#6d5959");
        rect(mx + 8, my + 12, 16, 12, "#b59b8e");
        // Eyes / glowing visor in magma stage
        if (stage === 3) {
            rect(mx + 9, my + 10, 14, 4, "#4cc9f0");
        } else {
            rect(mx + 10, my + 11, 3, 3, "#111111");
            rect(mx + 19, my + 11, 3, 3, "#111111");
            rect(mx + 14, my + 14, 4, 3, "#e07a5f");
        }
        // Spinning silver drill
        const drillFlip = Math.floor(t * 18) % 2;
        rect(mx + 8, my + 26, 16, 5, "#adb5bd");
        rect(mx + 10, my + 31, 12, 5, drillFlip ? "#dee2e6" : "#868e96");
        rect(mx + 12, my + 36, 8, 5, drillFlip ? "#868e96" : "#dee2e6");
        rect(mx + 14, my + 41, 4, 4, "#f8f9fa");

        // Flying pixel dirt chips
        for (let i = 0; i < 6; i++) {
            const phase = (t * 2.6 + i * 0.45) % 1;
            const side = i % 2 === 0 ? -1 : 1;
            const dx = mx + 16 + side * (6 + phase * 18);
            const dy = my + 40 - phase * 22 + phase * phase * 18;
            rect(dx, dy, 3, 3, stage === 3 ? "#ff9e00" : "#c9a27c");
        }
    }

    function drawBusScene(stage, t) {
        // 0: Dusk Drizzle, 1: Midnight Rain, 2: First Flurries, 3: Quiet Snowfall
        const skies = ["#2b2d5c", "#12182b", "#182b3a", "#0d212b"];
        const lampGlow = stage < 2 ? "rgba(255, 196, 94, 0.22)" : "rgba(116, 224, 232, 0.22)";
        const bulbCol = stage < 2 ? "#ffd166" : "#90f1ef";

        rect(0, 0, PW, PH, skies[stage] || skies[0]);

        // Distant city skyline silhouettes
        const buildings = [
            [6, 120, 26, 95], [34, 138, 22, 77], [60, 112, 30, 103],
            [94, 130, 28, 85], [126, 118, 24, 97], [152, 136, 28, 79]
        ];
        buildings.forEach(([x, y, w, h], idx) => {
            rect(x, y, w, h, "#0e1320");
            // Warm lit windows
            for (let wy = y + 8; wy < y + h - 14; wy += 12) {
                if ((idx + wy) % 3 !== 0) rect(x + 5, wy, 4, 5, stage < 2 ? "#f4c95d" : "#80ced7");
                if ((idx + wy) % 2 === 0) rect(x + w - 9, wy, 4, 5, "#f4c95d");
            }
        });

        // Road & sidewalk
        rect(0, 212, PW, 14, stage >= 2 ? "#8da3b0" : "#3a404f");
        rect(0, 226, PW, 94, "#1b2029");
        for (let rx = 8; rx < PW; rx += 28) rect(rx, 254, 14, 3, "#5a6375");

        // Bus Stop Shelter
        rect(28, 152, 92, 6, "#252b38"); // roof
        if (stage >= 2) rect(28, 149, 92, 4, "#e8f7fa"); // snow on roof
        rect(32, 158, 5, 54, "#323a4c");
        rect(112, 158, 5, 54, "#323a4c");
        rect(37, 162, 75, 42, "rgba(180, 220, 240, 0.14)"); // glass
        // Bench
        rect(48, 196, 52, 5, "#8d5b4c");
        rect(52, 201, 4, 11, "#252b38");
        rect(92, 201, 4, 11, "#252b38");

        // Streetlamp & soft glow cone
        rect(144, 118, 4, 94, "#2c3445");
        rect(130, 118, 18, 4, "#2c3445");
        rect(130, 122, 8, 4, bulbCol);
        stageCtx.fillStyle = lampGlow;
        stageCtx.beginPath();
        stageCtx.moveTo(134, 126);
        stageCtx.lineTo(96, 224);
        stageCtx.lineTo(172, 224);
        stageCtx.closePath();
        stageCtx.fill();

        // Weather particles: Rain (0-1) vs Snow (2-3)
        if (stage < 2) {
            const count = stage === 0 ? 28 : 48;
            for (let i = 0; i < count; i++) {
                const d = drops[i];
                const ry = (d.y + t * d.speed * 1.9) % PH;
                const rx = (d.x - t * 22 + PW * 10) % PW;
                rect(rx, ry, 1, d.len, stage === 0 ? "#8ecae6" : "#a8dadc");
            }
            // Puddle ripples
            const rip = Math.floor((t * 12) % 10);
            rect(118 - rip, 236, rip * 2, 2, "rgba(255,209,102,0.5)");
        } else {
            const count = stage === 2 ? 26 : 48;
            for (let i = 0; i < count; i++) {
                const d = drops[i];
                const sy = (d.y + t * (d.speed * 0.45)) % PH;
                const sx = (d.x + Math.sin(t * 1.5 + i) * 10 + PW) % PW;
                rect(sx, sy, stage === 3 && i % 3 === 0 ? 3 : 2, 2, "#edf6f9");
            }
        }
    }

    function drawCabinScene(stage, t) {
        // 0: Morning, 1: Sunset, 2: Blue Hour, 3: Starry Night
        const skyTop = ["#6cc4f4", "#c94c4c", "#2d2a6e", "#0c1329"][stage] || "#6cc4f4";
        const skyBot = ["#d8f3ff", "#f7a072", "#69529e", "#1d2d50"][stage] || "#d8f3ff";
        const lakeCol = ["#4aa3df", "#a84a54", "#312e6b", "#13223e"][stage] || "#4aa3df";
        const pineCol = ["#265947", "#2b1d2e", "#181a36", "#0b1320"][stage] || "#265947";

        rect(0, 0, PW, 90, skyTop);
        rect(0, 90, PW, 74, skyBot);

        // Stars in stages 2 & 3
        if (stage >= 2) {
            stars.forEach((s) => {
                const tw = Math.sin(t * 3 + s.phase) > 0.1;
                if (tw) rect(s.x, s.y, 2, 2, "#fff8d6");
            });
        }

        // Sun / Moon
        if (stage === 0) rect(126, 36, 20, 20, "#fff3b0");
        else if (stage === 1) rect(80, 118, 22, 22, "#ffd166");
        else if (stage === 3) {
            rect(130, 34, 16, 16, "#fff8d6");
            rect(136, 34, 12, 12, skyTop);
        }

        // Clouds in Morning & Sunset
        if (stage < 2) {
            const cCol = stage === 0 ? "#ffffff" : "#ffd8be";
            const cx1 = Math.floor((t * 6) % (PW + 40)) - 20;
            rect(cx1, 46, 30, 8, cCol);
            rect(cx1 + 6, 40, 16, 6, cCol);
        }

        // Pine forest treeline
        for (let px = -6; px < PW; px += 18) {
            const h = 24 + ((px * 7) % 18);
            rect(px + 6, 164 - h, 6, h, pineCol);
            rect(px + 2, 164 - h + 8, 14, h - 8, pineCol);
        }

        // Shimmering Lake
        rect(0, 164, PW, 68, lakeCol);
        for (let i = 0; i < 7; i++) {
            const lx = 24 + ((i * 25 + Math.floor(t * 8)) % (PW - 48));
            const ly = 172 + i * 8;
            rect(lx, ly, 14, 2, stage === 1 ? "#ffd166" : "rgba(255,255,255,0.45)");
        }

        // Cozy Wooden Window Frame & Desk Sill
        rect(0, 0, PW, 14, "#3b2820");
        rect(0, 0, 12, PH, "#3b2820");
        rect(PW - 12, 0, 12, PH, "#3b2820");
        rect(87, 0, 6, 232, "#3b2820");
        rect(0, 228, PW, 92, "#2b1c17");
        rect(0, 228, PW, 6, "#5c3d2e");

        // Warm Desk Lamp on right side (lights up in stages 2 & 3)
        rect(136, 204, 16, 4, "#8d99ae");
        rect(142, 186, 4, 18, "#8d99ae");
        rect(132, 174, 24, 12, stage >= 2 ? "#ffd166" : "#6c757d");
        if (stage >= 2) {
            stageCtx.fillStyle = "rgba(255, 209, 102, 0.22)";
            stageCtx.fillRect(114, 186, 56, 46);
        }
    }

    function drawCampScene(stage, t) {
        // 0: Dawn, 1: Day, 2: Sunset, 3: Starry Campfire, 4: Midnight
        const topCols = ["#e8998d", "#56b4e9", "#9b4dca", "#101b36", "#070b18"];
        const botCols = ["#ffe5b4", "#bde8ff", "#ff8c61", "#203354", "#111930"];
        const groundCols = ["#466b4d", "#4c8b52", "#3a4a3f", "#182624", "#0e1718"];

        rect(0, 0, PW, 110, topCols[stage] || topCols[1]);
        rect(0, 110, PW, 90, botCols[stage] || botCols[1]);

        if (stage >= 3) {
            stars.forEach((s) => {
                if (Math.sin(t * 2.8 + s.phase) > 0.05) rect(s.x, s.y, 2, 2, "#fff8d6");
            });
        }

        // Mountain silhouette
        for (let i = 0; i < 5; i++) {
            const mx = i * 44 - 10;
            rect(mx + 14, 148, 22, 52, stage >= 3 ? "#131c31" : "#4b6b7a");
            rect(mx + 4, 164, 42, 36, stage >= 3 ? "#131c31" : "#4b6b7a");
        }

        // Ground meadow
        rect(0, 198, PW, 122, groundCols[stage] || groundCols[1]);

        // Retro Campervan
        const vx = 22, vy = 166;
        rect(vx, vy, 68, 34, "#4aa39a");
        rect(vx, vy, 68, 14, "#f4f1de");
        rect(vx + 8, vy + 5, 16, 10, stage >= 3 ? "#ffd166" : "#a8dadc");
        rect(vx + 30, vy + 5, 18, 10, stage >= 3 ? "#ffd166" : "#a8dadc");
        rect(vx + 54, vy + 6, 10, 10, "#264653");
        // Wheels
        rect(vx + 10, vy + 30, 12, 10, "#1d1e26");
        rect(vx + 46, vy + 30, 12, 10, "#1d1e26");
        rect(vx + 13, vy + 33, 6, 4, "#adb5bd");
        rect(vx + 49, vy + 33, 6, 4, "#adb5bd");

        // Campfire (lit from Sunset through Midnight)
        const fx = 124, fy = 202;
        rect(fx - 6, fy + 8, 24, 5, "#5c3d2e"); // logs
        if (stage >= 2) {
            const fl = Math.floor(t * 10) % 2;
            const big = stage === 3 || stage === 2;
            rect(fx, fy - (big ? 8 : 2) + fl, 12, big ? 16 : 10, "#ff6b35");
            rect(fx + 3, fy - (big ? 4 : 0) - fl, 6, big ? 10 : 6, "#ffd166");
            // Rising sparks
            for (let i = 0; i < 4; i++) {
                const sp = (t * 1.4 + i * 0.25) % 1;
                rect(fx + 5 + Math.sin(t * 4 + i) * 5, fy - 8 - sp * 34, 2, 2, "#ffd166");
            }
        }
    }

    function renderStageCanvas(ts) {
        if (!stageUI.overlayOpen || document.hidden) {
            animRaf = null;
            lastFrameTs = 0;
            return;
        }
        if (!lastFrameTs) lastFrameTs = ts;
        const dt = Math.min(0.05, Math.max(0.001, (ts - lastFrameTs) / 1000));
        lastFrameTs = ts;
        animTime += dt;

        const stIdx = getCurrentStageIndex();
        if (stageUI.scene === "mole") drawMoleScene(stIdx, animTime);
        else if (stageUI.scene === "bus") drawBusScene(stIdx, animTime);
        else if (stageUI.scene === "cabin") drawCabinScene(stIdx, animTime);
        else drawCampScene(stIdx, animTime);

        animRaf = requestAnimationFrame(renderStageCanvas);
    }

    function ensureCanvasLoop() {
        if (stageUI.overlayOpen && !document.hidden && !animRaf) {
            lastFrameTs = 0;
            animRaf = requestAnimationFrame(renderStageCanvas);
        }
    }

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) ensureCanvasLoop();
    });

    // ==========================================
    // FOCUS FLOW ACTIONS (START / PAUSE / FINISH / RESET)
    // ==========================================
    function pausePomodoroIfRunning() {
        const pomo = getPomodoroState();
        if (!pomo || !pomo.isRunning) return;
        const btn = document.getElementById("btn-start-pause");
        if (btn) {
            btn.click();
        } else {
            pomo.isRunning = false;
            pomo.endTime = null;
            writeJSON("ff_timer_state", pomo);
        }
    }

    function startFlow() {
        if (flowState.isRunning) return;
        pausePomodoroIfRunning();
        flowState.isRunning = true;
        flowState.startedAt = Date.now();
        stageUI.activeClock = "flow";
        saveFlowState();
        saveStageUI();
        openStageOverlay();
        syncAllUI();
    }

    function pauseFlow() {
        if (!flowState.isRunning) return;
        flowState.accumulatedSec = getFlowElapsedSec();
        flowState.isRunning = false;
        flowState.startedAt = null;
        saveFlowState();
        syncAllUI();
    }

    function resetFlow() {
        flowState.isRunning = false;
        flowState.startedAt = null;
        flowState.accumulatedSec = 0;
        saveFlowState();
        syncAllUI();
    }

    async function finishAndSaveFlow() {
        const elapsed = getFlowElapsedSec();
        const mins = Math.floor(elapsed / 60);
        const msgEl = document.getElementById("flow-save-msg");

        if (mins < 1) {
            const warn = "Focus for at least 1 minute before saving.";
            if (msgEl) {
                msgEl.textContent = warn;
                setTimeout(() => { if (msgEl.textContent === warn) msgEl.textContent = ""; }, 2600);
            } else {
                alert(warn);
            }
            return;
        }

        const entry = {
            id: Date.now(),
            date: todayKey(),
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            minutes: mins,
            label: flowState.label || "Study",
            task: (flowState.task || "").trim() || "Focus Flow Session"
        };

        resetFlow();
        closeStageOverlay(false);

        if (typeof playChime === "function") playChime();

        let saved = entry;
        if (typeof addLogToCloud === "function") {
            saved = await addLogToCloud(entry);
        }
        if (typeof historyLog !== "undefined" && Array.isArray(historyLog)) {
            historyLog.unshift(saved);
            writeJSON("ff_history", historyLog);
        } else {
            const arr = readJSON("ff_history", []);
            arr.unshift(saved);
            writeJSON("ff_history", arr);
        }

        if (typeof window.FocusFlowRefreshToday === "function") {
            window.FocusFlowRefreshToday();
        }
        if (msgEl) {
            msgEl.textContent = `Saved ${mins} min under ${entry.label}.`;
            setTimeout(() => { msgEl.textContent = ""; }, 3000);
        }
        syncAllUI();
    }

    // ==========================================
    // STAGE OPEN / MINIMIZE & CROSS-PAGE CONTROLS
    // ==========================================
    function openStageOverlay() {
        stageUI.overlayOpen = true;
        saveStageUI();
        stageOverlay.classList.remove("hidden");
        floatingPill.classList.add("hidden");
        document.body.classList.add("stage-open");
        ensureCanvasLoop();
        syncAllUI();
    }

    function closeStageOverlay(exitFullscreen) {
        stageUI.overlayOpen = false;
        saveStageUI();
        stageOverlay.classList.add("hidden");
        document.body.classList.remove("stage-open");
        if (exitFullscreen !== false && document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        }
        syncAllUI();
    }

    function toggleActiveClock() {
        const ctxInfo = getActiveClockContext();
        if (ctxInfo.type === "flow") {
            if (flowState.isRunning) pauseFlow();
            else startFlow();
            return;
        }
        const pomoBtn = document.getElementById("btn-start-pause");
        if (pomoBtn) {
            pomoBtn.click();
        } else {
            const pomo = getPomodoroState();
            if (!pomo) return;
            if (pomo.isRunning) {
                pomo.isRunning = false;
                pomo.endTime = null;
            } else {
                pomo.isRunning = true;
                pomo.isLocked = true;
                pomo.endTime = Date.now() + (pomo.remainingSeconds || 1500) * 1000;
            }
            writeJSON("ff_timer_state", pomo);
        }
        syncAllUI();
    }

    function resetActiveClock() {
        const ctxInfo = getActiveClockContext();
        if (ctxInfo.type === "flow") {
            resetFlow();
            return;
        }
        const resetBtn = document.getElementById("btn-reset");
        if (resetBtn) {
            resetBtn.click();
        } else {
            const pomo = getPomodoroState();
            if (pomo) {
                const cfg = readJSON("ff_settings", { focus: 25, short: 5, long: 15 });
                pomo.isRunning = false;
                pomo.isLocked = false;
                pomo.endTime = null;
                pomo.remainingSeconds = (pomo.mode === "short" ? cfg.short : pomo.mode === "long" ? cfg.long : cfg.focus) * 60;
                writeJSON("ff_timer_state", pomo);
            }
        }
        syncAllUI();
    }

    function setScene(sceneId) {
        if (!SCENE_META[sceneId]) return;
        stageUI.scene = sceneId;
        previewStageOverride = null;
        saveStageUI();
        syncAllUI();
    }

    // ==========================================
    // MASTER SYNC & BACKGROUND POMODORO WATCHER
    // ==========================================
    async function checkCrossPagePomodoroCompletion() {
        // On index.html, script.js handles Pomodoro completion
        if (document.getElementById("timer-display")) return;
        const pomo = getPomodoroState();
        if (!pomo || !pomo.isRunning || !pomo.endTime) return;
        if (Date.now() < pomo.endTime) return;

        const cfg = readJSON("ff_settings", { focus: 25, short: 5, long: 15 });
        pomo.isRunning = false;
        pomo.isLocked = false;
        pomo.endTime = null;

        if (typeof playChime === "function") playChime();

        if (pomo.mode === "focus") {
            const entry = {
                id: Date.now(),
                date: todayKey(),
                time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                minutes: Number(cfg.focus) || 25,
                label: pomo.label || "General",
                task: (pomo.task || "").trim() || "Focused Session"
            };
            let saved = entry;
            if (typeof addLogToCloud === "function") saved = await addLogToCloud(entry);
            const arr = (typeof historyLog !== "undefined" && Array.isArray(historyLog)) ? historyLog : readJSON("ff_history", []);
            arr.unshift(saved);
            writeJSON("ff_history", arr);
            pomo.mode = pomo.preferredBreak || "short";
        } else {
            pomo.mode = "focus";
        }
        pomo.remainingSeconds = (pomo.mode === "short" ? cfg.short : pomo.mode === "long" ? cfg.long : cfg.focus) * 60;
        writeJSON("ff_timer_state", pomo);
    }

    function syncAllUI() {
        const masterSec = getDailyMasterSec();
        const masterStr = formatHMS(masterSec);
        const ctxInfo = getActiveClockContext();
        const meta = SCENE_META[stageUI.scene] || SCENE_META.mole;
        const stIdx = getCurrentStageIndex();
        const stageTitle = meta.stages[stIdx] + (previewStageOverride !== null ? " (Preview)" : "");

        // 1. Home screen Master Strip & Flow Pane
        const masterClockEl = document.getElementById("master-day-clock");
        if (masterClockEl) masterClockEl.textContent = masterStr;

        const flowDisp = document.getElementById("flow-display");
        const flowStat = document.getElementById("flow-status");
        const flowStartBtn = document.getElementById("flow-btn-start");
        const flowFinishBtn = document.getElementById("flow-btn-finish");
        const flowMilestonePill = document.getElementById("flow-milestone-pill");

        if (flowDisp) {
            const fSec = getFlowElapsedSec();
            flowDisp.textContent = formatHMS(fSec);
            if (flowStat) flowStat.textContent = flowState.isRunning ? `FLOWING • ${(flowState.label || "Study").toUpperCase()}` : (fSec > 0 ? "PAUSED" : "READY TO FLOW");
            if (flowStartBtn) flowStartBtn.textContent = flowState.isRunning ? "Pause Flow" : (fSec > 0 ? "Resume Flow" : "Start Flow");
            if (flowFinishBtn) flowFinishBtn.disabled = fSec < 60;
            if (flowMilestonePill) flowMilestonePill.textContent = stageTitle;
        }

        // Sync scene pills (home + stage)
        document.querySelectorAll("[data-sw-scene]").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-sw-scene") === stageUI.scene);
        });
        document.querySelectorAll("#ff-stage-scenes .ff-scene-chip").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-scene") === stageUI.scene);
        });

        // 2. Full-Screen Stage HUD
        const badgeEl = document.getElementById("ff-stage-badge");
        const modeChipEl = document.getElementById("ff-stage-mode-chip");
        const stageMasterEl = document.getElementById("ff-stage-master");
        const stageClockEl = document.getElementById("ff-stage-clock");
        const stageStatusEl = document.getElementById("ff-stage-status");
        const stageToggleEl = document.getElementById("ff-stage-toggle");
        const stageFinishEl = document.getElementById("ff-stage-finish");

        if (badgeEl) badgeEl.textContent = stageTitle;
        if (modeChipEl) modeChipEl.textContent = `${ctxInfo.type === "flow" ? "FOCUS FLOW" : "POMODORO"} • ${ctxInfo.label}`;
        if (stageMasterEl) stageMasterEl.textContent = `TODAY ${masterStr}`;
        if (stageClockEl) stageClockEl.textContent = ctxInfo.type === "flow" ? formatHMS(ctxInfo.sec) : formatMS(ctxInfo.sec);
        if (stageStatusEl) stageStatusEl.textContent = ctxInfo.status;
        if (stageToggleEl) stageToggleEl.textContent = ctxInfo.running ? "Pause" : "Resume";
        if (stageFinishEl) {
            const showFinish = ctxInfo.type === "flow" && ctxInfo.sec >= 60;
            stageFinishEl.classList.toggle("hidden", !showFinish);
        }

        // 3. Draggable Floating Pill (only when active & stage minimized)
        const showPill = !stageUI.overlayOpen && ctxInfo.active;
        floatingPill.classList.toggle("hidden", !showPill);
        if (showPill) {
            pillTag.textContent = ctxInfo.type === "flow" ? "FLOW" : "POMO";
            pillTime.textContent = ctxInfo.type === "flow" ? formatHMS(ctxInfo.sec) : formatMS(ctxInfo.sec);
            pillToggleBtn.textContent = ctxInfo.running ? "⏸" : "▶";
            pillDot.classList.toggle("is-running", ctxInfo.running);
            applyPillPosition();
        }
    }

    // ==========================================
    // WIRE HOME SCREEN & STAGE CONTROLS
    // ==========================================
    function populateFlowLabels() {
        const sel = document.getElementById("flow-label-select");
        if (!sel) return;
        const labels = getLabelsList();
        if (!labels.includes(flowState.label)) flowState.label = labels[0] || "Study";
        sel.innerHTML = labels.map((l) => `<option value="${l.replace(/"/g, "&quot;")}">${l}</option>`).join("");
        sel.value = flowState.label;
    }

    function switchHomeTab(tab) {
        stageUI.activeClock = tab === "flow" ? "flow" : "pomodoro";
        saveStageUI();
        document.querySelectorAll(".clock-tab").forEach((b) => {
            const active = b.getAttribute("data-clock-tab") === stageUI.activeClock;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
        });
        document.getElementById("pomodoro-pane")?.classList.toggle("hidden", stageUI.activeClock !== "pomodoro");
        document.getElementById("flow-pane")?.classList.toggle("hidden", stageUI.activeClock !== "flow");
        syncAllUI();
    }

    // Home tabs
    document.querySelectorAll(".clock-tab").forEach((btn) => {
        btn.addEventListener("click", () => switchHomeTab(btn.getAttribute("data-clock-tab")));
    });

    // Home Flow controls
    const flowLabelSel = document.getElementById("flow-label-select");
    if (flowLabelSel) {
        populateFlowLabels();
        flowLabelSel.addEventListener("change", () => {
            flowState.label = flowLabelSel.value;
            saveFlowState();
            syncAllUI();
        });
    }

    const flowTaskInp = document.getElementById("flow-task-input");
    if (flowTaskInp) {
        flowTaskInp.value = flowState.task || "";
        flowTaskInp.addEventListener("input", () => {
            flowState.task = flowTaskInp.value;
            saveFlowState();
        });
    }

    document.getElementById("flow-btn-start")?.addEventListener("click", () => {
        if (flowState.isRunning) pauseFlow();
        else startFlow();
    });
    document.getElementById("flow-btn-finish")?.addEventListener("click", finishAndSaveFlow);
    document.getElementById("flow-btn-reset")?.addEventListener("click", resetFlow);
    document.getElementById("flow-btn-stage")?.addEventListener("click", openStageOverlay);
    document.getElementById("btn-open-stage-util")?.addEventListener("click", openStageOverlay);

    // Auto-open Full-Screen Stage when Pomodoro START is clicked
    document.getElementById("btn-start-pause")?.addEventListener("click", () => {
        setTimeout(() => {
            const pomo = getPomodoroState();
            if (pomo && pomo.isRunning) {
                if (flowState.isRunning) pauseFlow();
                stageUI.activeClock = "pomodoro";
                saveStageUI();
                openStageOverlay();
            } else {
                syncAllUI();
            }
        }, 30);
    });

    // Scene pickers
    document.querySelectorAll("[data-sw-scene]").forEach((btn) => {
        btn.addEventListener("click", () => setScene(btn.getAttribute("data-sw-scene")));
    });
    document.querySelectorAll("#ff-stage-scenes .ff-scene-chip").forEach((btn) => {
        btn.addEventListener("click", () => setScene(btn.getAttribute("data-scene")));
    });

    // Stage milestone preview arrows & Auto reset
    document.getElementById("ff-stage-prev")?.addEventListener("click", () => {
        const cur = getCurrentStageIndex();
        previewStageOverride = cur - 1;
        syncAllUI();
    });
    document.getElementById("ff-stage-next")?.addEventListener("click", () => {
        const cur = getCurrentStageIndex();
        previewStageOverride = cur + 1;
        syncAllUI();
    });
    document.getElementById("ff-stage-badge")?.addEventListener("click", () => {
        previewStageOverride = null;
        syncAllUI();
    });

    // Stage & Pill action buttons
    document.getElementById("ff-stage-back")?.addEventListener("click", () => closeStageOverlay(true));
    document.getElementById("ff-stage-toggle")?.addEventListener("click", toggleActiveClock);
    document.getElementById("ff-stage-finish")?.addEventListener("click", finishAndSaveFlow);
    document.getElementById("ff-stage-reset")?.addEventListener("click", resetActiveClock);
    document.getElementById("ff-stage-fs")?.addEventListener("click", () => {
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        } else if (stageOverlay.requestFullscreen) {
            stageOverlay.requestFullscreen().catch(() => {});
        }
    });

    pillToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleActiveClock();
    });
    pillExpandBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openStageOverlay();
    });

    // Boot
    if (document.getElementById("main-clock-switcher")) {
        switchHomeTab(stageUI.activeClock);
    }
    if (stageUI.overlayOpen) {
        openStageOverlay();
    } else {
        syncAllUI();
    }

    setInterval(() => {
        checkCrossPagePomodoroCompletion();
        syncAllUI();
    }, 500);

    window.FocusFlowEngine = {
        openStage: openStageOverlay,
        closeStage: closeStageOverlay,
        populateFlowLabels,
        syncAllUI
    };
})();
