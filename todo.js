// ==========================================
// FOCUSFLOW GARDEN MODE ENGINE (todo.js)
// Forest-Style Circular Blooming Timer (Countdown + Focus Flow)
// 5 Pixel-Art Species × 4 Stages (+ Withered) • Today's Task • Visual Grass Plot
// ==========================================
(function () {
    if (!document.getElementById("gd-dial-card")) return;

    // Modular Plant Registry — add future retro flowers here
    const PLANTS = [
        { id: "clover", name: "Clover", fullName: "Sage Clover",   swatch: "#5fa366", leaf: "#4d8f55", hi: "#8cd184", bloom: "#f7f5e1" },
        { id: "bonsai", name: "Bonsai", fullName: "Mocha Bonsai",  swatch: "#2f7d44", leaf: "#2d7540", hi: "#6bbd68", bloom: "#9e6b47" },
        { id: "sakura", name: "Sakura", fullName: "Sakura Tree",   swatch: "#e88da6", leaf: "#f09cb3", hi: "#ffd1de", bloom: "#ffb3c8" },
        { id: "pine",   name: "Pine",   fullName: "Alpine Pine",   swatch: "#2b6e5c", leaf: "#225c4c", hi: "#4e9980", bloom: "#85c7ae" },
        { id: "lotus",  name: "Lotus",  fullName: "Moonlit Lotus", swatch: "#6ca6d9", leaf: "#4f965d", hi: "#f5a6bc", bloom: "#ffd4e0" }
    ];

    const STAGE_NAMES = ["Seed", "Sprout", "Sapling", "Full Bloom"];
    const RING_CIRC = 2 * Math.PI * 108; // 678.584

    // Safe Helpers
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
        if (typeof escapeHTML === "function") return escapeHTML(str);
        return String(str || "")
            .replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function pad2(n) { return String(Math.floor(Math.max(0, n))).padStart(2, "0"); }

    function dateKey(dateObj) {
        if (typeof getLocalDateKey === "function") return getLocalDateKey(dateObj);
        const d = dateObj ? new Date(dateObj) : new Date();
        return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }

    function getLabelsList() {
        if (typeof sessionLabels !== "undefined" && Array.isArray(sessionLabels) && sessionLabels.length) return sessionLabels;
        return readJSON("ff_custom_labels", ["Study", "Coding", "Reading", "Work", "General"]);
    }

    function getLblColor(lbl) {
        if (typeof window.getLabelColor === "function") return window.getLabelColor(lbl);
        return "#5f7a6a";
    }

    function isSoundEnabled() {
        if (typeof settings !== "undefined" && settings) return Boolean(settings.sound);
        const s = readJSON("ff_settings", { sound: true });
        return s.sound !== false;
    }

    // Pure Web Audio Micro-SFX
    let gdAudioCtx = null;
    function playSFX(kind) {
        if (!isSoundEnabled()) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!gdAudioCtx) gdAudioCtx = new AC();
        if (gdAudioCtx.state === "suspended") gdAudioCtx.resume().catch(() => {});
        const now = gdAudioCtx.currentTime;

        function tone(freq, off, dur, wave, peak) {
            const osc = gdAudioCtx.createOscillator();
            const g = gdAudioCtx.createGain();
            osc.type = wave || "sine";
            osc.frequency.setValueAtTime(freq, now + off);
            g.gain.setValueAtTime(0.0001, now + off);
            g.gain.exponentialRampToValueAtTime(peak || 0.1, now + off + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
            osc.connect(g);
            g.connect(gdAudioCtx.destination);
            osc.start(now + off);
            osc.stop(now + off + dur + 0.04);
        }

        if (kind === "click") {
            tone(520, 0, 0.05, "triangle", 0.045);
        } else if (kind === "plant") {
            tone(440, 0, 0.09, "triangle", 0.09);
            tone(659.25, 0.06, 0.14, "sine", 0.09);
        } else if (kind === "check") {
            tone(587.33, 0, 0.10, "triangle", 0.10);
            tone(880, 0.055, 0.16, "sine", 0.09);
        } else if (kind === "wither") {
            tone(290, 0, 0.14, "triangle", 0.09);
            tone(220, 0.11, 0.22, "sine", 0.08);
        } else if (kind === "bloom") {
            [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
                tone(f, i * 0.09, i === 3 ? 0.52 : 0.22, "triangle", 0.13);
            });
        }
    }

    // ==========================================
    // PERSISTENT FOREST & TIMER STATE
    // ==========================================
    let forest = Object.assign({
        selectedPlant: "clover",
        counts: { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 },
        trees: [], // { id, plantId, date, time, minutes, task, label, status: "bloomed"|"withered", stage: 0..3 }
        tasks: [], // { id, title, label, done }
        plotRange: "today"
    }, readJSON("ff_forest_v1", {}));

    // Migrate any one-time tasks from previous ff_garden_v1 if forest.tasks is empty
    if (!forest.tasks.length) {
        const legacy = readJSON("ff_garden_v1", null);
        if (legacy && Array.isArray(legacy.items) && legacy.items.length) {
            forest.tasks = legacy.items.map((it) => ({
                id: it.id || Date.now(),
                title: String(it.title || "Study Task").slice(0, 68),
                label: it.label || "",
                done: Boolean(it.done)
            }));
        }
        if (legacy && legacy.collection) {
            PLANTS.forEach((p) => {
                forest.counts[p.id] = Math.max(Number(forest.counts[p.id]) || 0, Number(legacy.collection[p.id]) || 0);
            });
        }
    }

    if (!PLANTS.some((p) => p.id === forest.selectedPlant)) forest.selectedPlant = "clover";
    if (!forest.counts || typeof forest.counts !== "object") forest.counts = { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 };
    if (!Array.isArray(forest.trees)) forest.trees = [];
    if (!Array.isArray(forest.tasks)) forest.tasks = [];

    let timer = Object.assign({
        mode: "countdown", // countdown | flow
        durationMins: 25,
        label: getLabelsList()[0] || "Study",
        linkedTaskId: null,
        running: false,
        started: false,
        endTime: null,
        remainingSec: 25 * 60,
        flowStartedAt: null,
        flowAccumSec: 0
    }, readJSON("ff_garden_timer_v1", {}));

    if (!getLabelsList().includes(timer.label)) timer.label = getLabelsList()[0] || "Study";

    let undoPayload = null;
    let undoTimer = null;
    let bannerTimer = null;
    let lastPreviewWitherUntil = 0;

    function saveForest() { writeJSON("ff_forest_v1", forest); }
    function saveTimer() { writeJSON("ff_garden_timer_v1", timer); }

    function getLinkedTask() {
        if (!timer.linkedTaskId) return null;
        return forest.tasks.find((t) => t.id === timer.linkedTaskId) || null;
    }

    function getRemainingSec() {
        if (timer.mode !== "countdown") return 0;
        if (timer.running && timer.endTime) {
            return Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000));
        }
        return Math.max(0, Math.floor(Number(timer.remainingSec) || timer.durationMins * 60));
    }

    function getFlowElapsedSec() {
        let total = Math.max(0, Number(timer.flowAccumSec) || 0);
        if (timer.running && timer.flowStartedAt) {
            total += Math.max(0, Math.floor((Date.now() - timer.flowStartedAt) / 1000));
        }
        return total;
    }

    function getProgressFraction() {
        if (!timer.started) return 0;
        if (timer.mode === "countdown") {
            const full = Math.max(60, timer.durationMins * 60);
            const rem = getRemainingSec();
            return Math.min(1, Math.max(0, (full - rem) / full));
        }
        // Flow mode reaches 100% Full Bloom at 25 minutes
        return Math.min(1, getFlowElapsedSec() / (25 * 60));
    }

    function getStageFromProgress(frac) {
        if (frac >= 0.90) return 3;
        if (frac >= 0.55) return 2;
        if (frac >= 0.25) return 1;
        return 0;
    }

    function showBanner(tag, text) {
        const el = document.getElementById("gd-banner");
        const tagEl = document.getElementById("gd-banner-tag");
        const txtEl = document.getElementById("gd-banner-text");
        if (!el || !tagEl || !txtEl) return;
        tagEl.textContent = tag;
        txtEl.textContent = text;
        el.classList.remove("hidden");
        clearTimeout(bannerTimer);
        bannerTimer = setTimeout(() => el.classList.add("hidden"), 5200);
    }

    // ==========================================
    // CRISP RETRO PIXEL-ART SPRITE RENDERER
    // (All 5 Species × 4 Stages + Withered Twig)
    // ==========================================
    function px(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawPixelTree(ctx, plantId, stageIdx, t, isWithered, size) {
        // Virtual 40x40 retro pixel grid scaled crisply to canvas
        const u = size / 40;
        ctx.save();
        ctx.imageSmoothingEnabled = false;

        // Soft Retro Sky + Grass Backdrop inside circular viewport
        px(ctx, 0, 0, size, size * 0.72, "#d8e9d7");
        px(ctx, 0, size * 0.62, size, size * 0.14, "#e6efe0");
        // Gentle moving retro clouds
        const cloudShift = ((t * 1.4) % 46) - 6;
        px(ctx, (6 + cloudShift * 0.4) * u, 6 * u, 7 * u, 2 * u, "#f6f8ee");
        px(ctx, (7 + cloudShift * 0.4) * u, 5 * u, 5 * u, 1 * u, "#f6f8ee");
        px(ctx, (24 + ((cloudShift * 0.3 + 12) % 44 - 6)) * u, 9 * u, 6 * u, 2 * u, "#f6f8ee");
        // Warm retro sun
        px(ctx, 7 * u, 6 * u, 4 * u, 4 * u, "#f6d776");
        px(ctx, 8 * u, 5 * u, 2 * u, 6 * u, "#f6d776");
        px(ctx, 6 * u, 7 * u, 6 * u, 2 * u, "#f6d776");

        // Grass ground strip
        px(ctx, 0, 30 * u, size, 10 * u, "#7aa85c");
        px(ctx, 0, 33 * u, size, 7 * u, "#5e8c49");
        for (let gx = 1; gx < 39; gx += 3) {
            px(ctx, gx * u, 29 * u, 1 * u, 2 * u, gx % 2 === 0 ? "#8ec06b" : "#5e8c49");
        }

        // Soil Mound or Lotus Pond Base
        const isLotusPond = plantId === "lotus" && stageIdx >= 1 && !isWithered;
        if (isLotusPond) {
            const pondW = stageIdx === 3 ? 26 : (stageIdx === 2 ? 22 : 16);
            const pondX = 20 - pondW / 2;
            px(ctx, pondX * u, 30 * u, pondW * u, 5 * u, "#4c95b8");
            px(ctx, (pondX + 2) * u, 31 * u, (pondW - 4) * u, 3 * u, "#74bdd9");
            // Animated water ripple pixel
            const rip = Math.sin(t * 3.2) > 0 ? 1 : 0;
            px(ctx, (pondX + 4 + rip) * u, 32 * u, 4 * u, 1 * u, "#d4f2ff");
            px(ctx, (pondX + pondW - 8 - rip) * u, 33 * u, 3 * u, 1 * u, "#d4f2ff");
        } else {
            px(ctx, 11 * u, 31 * u, 18 * u, 3 * u, "#6e472d");
            px(ctx, 13 * u, 30 * u, 14 * u, 2 * u, "#85583a");
            px(ctx, 15 * u, 29 * u, 10 * u, 1 * u, "#966646");
        }

        const sway = Math.round(Math.sin(t * 2.4) * 0.6);

        // WITHERED TWIG (Give Up Early)
        if (isWithered) {
            px(ctx, 19 * u, 21 * u, 2 * u, 9 * u, "#5c4a3d");
            px(ctx, 16 * u, 23 * u, 3 * u, 1 * u, "#5c4a3d");
            px(ctx, 15 * u, 22 * u, 2 * u, 1 * u, "#4a3b30");
            px(ctx, 21 * u, 24 * u, 3 * u, 1 * u, "#5c4a3d");
            px(ctx, 23 * u, 22 * u, 2 * u, 2 * u, "#4a3b30");
            px(ctx, 14 * u, 30 * u, 2 * u, 1 * u, "#8c7456");
            px(ctx, 24 * u, 31 * u, 2 * u, 1 * u, "#8c7456");
            ctx.restore();
            return;
        }

        // STAGE 1: SEED (All 5 Species)
        if (stageIdx === 0) {
            if (plantId === "bonsai") {
                px(ctx, 18 * u, 27 * u, 4 * u, 3 * u, "#8c5b32");
                px(ctx, 19 * u, 27 * u, 2 * u, 1 * u, "#c4945e");
            } else if (plantId === "sakura") {
                px(ctx, 17 * u, 27 * u, 2 * u, 3 * u, "#d9b47e");
                px(ctx, 21 * u, 27 * u, 2 * u, 3 * u, "#d9b47e");
            } else if (plantId === "pine") {
                px(ctx, 16 * u, 27 * u, 3 * u, 2 * u, "#7d502e");
                px(ctx, 21 * u, 27 * u, 3 * u, 2 * u, "#9c6b43");
            } else {
                px(ctx, 17 * u, 27 * u, 2 * u, 2 * u, "#5c3b24");
                px(ctx, 21 * u, 27 * u, 2 * u, 2 * u, "#5c3b24");
            }
            ctx.restore();
            return;
        }

        // STAGE 2: SPROUT (All 5 Species)
        if (stageIdx === 1) {
            if (plantId === "sakura") {
                px(ctx, 19 * u, 25 * u, 2 * u, 5 * u, "#6e4238");
                px(ctx, (15 + sway) * u, 23 * u, 4 * u, 2 * u, "#d9758b");
                px(ctx, (21 + sway) * u, 23 * u, 4 * u, 2 * u, "#f09cb3");
            } else if (plantId === "pine") {
                px(ctx, 19 * u, 24 * u, 2 * u, 6 * u, "#357355");
                px(ctx, (16 + sway) * u, 23 * u, 2 * u, 4 * u, "#4c9670");
                px(ctx, (22 + sway) * u, 23 * u, 2 * u, 4 * u, "#4c9670");
            } else if (plantId === "lotus") {
                px(ctx, 19 * u, 25 * u, 2 * u, 6 * u, "#3e7849");
                px(ctx, (17 + sway) * u, 22 * u, 6 * u, 3 * u, "#69b86c");
                px(ctx, (18 + sway) * u, 21 * u, 4 * u, 1 * u, "#99db8e");
            } else {
                px(ctx, 19 * u, 25 * u, 2 * u, 5 * u, "#477d48");
                px(ctx, (15 + sway) * u, 23 * u, 4 * u, 2 * u, "#63ad5c");
                px(ctx, (21 + sway) * u, 23 * u, 4 * u, 2 * u, "#8bd173");
            }
            ctx.restore();
            return;
        }

        // STAGE 3: SAPLING
        if (stageIdx === 2) {
            if (plantId === "clover") {
                px(ctx, 19 * u, 21 * u, 2 * u, 9 * u, "#3c7544");
                px(ctx, 15 * u, 24 * u, 2 * u, 6 * u, "#3c7544");
                px(ctx, 23 * u, 24 * u, 2 * u, 6 * u, "#3c7544");
                // Clover leaves
                [[19, 18], [16, 20], [22, 20], [14, 23], [24, 23]].forEach(([cx, cy]) => {
                    px(ctx, (cx + sway) * u, cy * u, 3 * u, 3 * u, "#57a65c");
                    px(ctx, (cx + sway) * u, cy * u, 2 * u, 1 * u, "#8cd984");
                });
            } else if (plantId === "bonsai") {
                px(ctx, 18 * u, 22 * u, 4 * u, 8 * u, "#784f32");
                px(ctx, 15 * u, 23 * u, 4 * u, 2 * u, "#784f32");
                px(ctx, 21 * u, 21 * u, 4 * u, 2 * u, "#784f32");
                px(ctx, (12 + sway) * u, 19 * u, 7 * u, 4 * u, "#387d43");
                px(ctx, (16 + sway) * u, 16 * u, 9 * u, 5 * u, "#4b9952");
                px(ctx, (22 + sway) * u, 19 * u, 6 * u, 4 * u, "#387d43");
                px(ctx, (18 + sway) * u, 16 * u, 5 * u, 2 * u, "#7dcc74");
            } else if (plantId === "sakura") {
                px(ctx, 19 * u, 21 * u, 2 * u, 9 * u, "#664033");
                px(ctx, 14 * u, 20 * u, 5 * u, 2 * u, "#664033");
                px(ctx, 21 * u, 19 * u, 5 * u, 2 * u, "#664033");
                [[13, 18], [18, 16], [24, 17], [16, 21], [22, 21]].forEach(([cx, cy]) => {
                    px(ctx, (cx + sway) * u, cy * u, 4 * u, 3 * u, "#f099b0");
                    px(ctx, (cx + 1 + sway) * u, cy * u, 2 * u, 1 * u, "#ffd6e2");
                });
            } else if (plantId === "pine") {
                px(ctx, 19 * u, 25 * u, 2 * u, 5 * u, "#63412b");
                px(ctx, (14 + sway) * u, 23 * u, 12 * u, 3 * u, "#256651");
                px(ctx, (16 + sway) * u, 19 * u, 8 * u, 4 * u, "#338064");
                px(ctx, (18 + sway) * u, 16 * u, 4 * u, 3 * u, "#4ea382");
            } else {
                // Lotus sapling: lily pads + pink bud
                px(ctx, 12 * u, 28 * u, 7 * u, 3 * u, "#529954");
                px(ctx, 22 * u, 29 * u, 6 * u, 2 * u, "#64ad61");
                px(ctx, 19 * u, 21 * u, 2 * u, 10 * u, "#3f7a49");
                px(ctx, (18 + sway) * u, 17 * u, 4 * u, 5 * u, "#ed8ca6");
                px(ctx, (19 + sway) * u, 16 * u, 2 * u, 2 * u, "#ffd1de");
            }
            ctx.restore();
            return;
        }

        // STAGE 4: FULL BLOOM (Mature Trees & Flowers)
        if (plantId === "clover") {
            // Lush clover bush + white clover blossoms
            px(ctx, 9 * u, 21 * u, 22 * u, 10 * u, "#2c6b39");
            px(ctx, 11 * u, 18 * u, 18 * u, 11 * u, "#438f4d");
            px(ctx, 13 * u, 16 * u, 14 * u, 9 * u, "#62b363");
            [[13, 18], [19, 15], [25, 19], [16, 23], [22, 24]].forEach(([fx, fy]) => {
                px(ctx, (fx + sway) * u, fy * u, 3 * u, 3 * u, "#f7f4dc");
                px(ctx, (fx + 1 + sway) * u, (fy + 1) * u, 1 * u, 1 * u, "#e8d27d");
            });
        } else if (plantId === "bonsai") {
            // Terracotta Bonsai Pot
            px(ctx, 13 * u, 27 * u, 14 * u, 4 * u, "#8f5d3e");
            px(ctx, 12 * u, 26 * u, 16 * u, 2 * u, "#ad7450");
            // Sculpted curved trunk
            px(ctx, 19 * u, 21 * u, 4 * u, 6 * u, "#6e472d");
            px(ctx, 16 * u, 18 * u, 5 * u, 4 * u, "#6e472d");
            px(ctx, 19 * u, 14 * u, 4 * u, 5 * u, "#6e472d");
            // Layered moss pads
            px(ctx, (8 + sway) * u, 17 * u, 10 * u, 4 * u, "#2b6e39");
            px(ctx, (10 + sway) * u, 16 * u, 7 * u, 2 * u, "#5fb562");
            px(ctx, (13 + sway) * u, 10 * u, 14 * u, 5 * u, "#378544");
            px(ctx, (15 + sway) * u, 9 * u, 10 * u, 2 * u, "#78cc70");
            px(ctx, (22 + sway) * u, 16 * u, 10 * u, 4 * u, "#2b6e39");
            px(ctx, (24 + sway) * u, 15 * u, 7 * u, 2 * u, "#5fb562");
        } else if (plantId === "sakura") {
            // Sturdy trunk & branches
            px(ctx, 18 * u, 20 * u, 4 * u, 11 * u, "#5e3a2d");
            px(ctx, 17 * u, 28 * u, 6 * u, 3 * u, "#5e3a2d");
            px(ctx, 13 * u, 18 * u, 6 * u, 2 * u, "#5e3a2d");
            px(ctx, 21 * u, 17 * u, 6 * u, 2 * u, "#5e3a2d");
            // Full pink canopy
            px(ctx, (8 + sway) * u, 12 * u, 24 * u, 8 * u, "#e3819c");
            px(ctx, (11 + sway) * u, 8 * u, 18 * u, 10 * u, "#f5a2b8");
            px(ctx, (14 + sway) * u, 7 * u, 12 * u, 5 * u, "#ffd4e0");
            // Animated drifting sakura petals
            const p1y = 19 + ((t * 4) % 10);
            const p2y = 18 + ((t * 3.2 + 5) % 11);
            px(ctx, (11 + Math.sin(t * 2) * 2) * u, p1y * u, 2 * u, 1 * u, "#ffb8cc");
            px(ctx, (27 + Math.cos(t * 2.2) * 2) * u, p2y * u, 2 * u, 1 * u, "#ffd4e0");
        } else if (plantId === "pine") {
            px(ctx, 18 * u, 26 * u, 4 * u, 5 * u, "#5e3c26");
            px(ctx, (8 + sway) * u, 23 * u, 24 * u, 4 * u, "#1c4f41");
            px(ctx, (11 + sway) * u, 18 * u, 18 * u, 5 * u, "#256652");
            px(ctx, (14 + sway) * u, 13 * u, 12 * u, 5 * u, "#328067");
            px(ctx, (17 + sway) * u, 8 * u, 6 * u, 5 * u, "#4ea385");
            px(ctx, (19 + sway) * u, 6 * u, 2 * u, 3 * u, "#79c7aa");
        } else {
            // Full Blooming Lotus Pond
            px(ctx, 8 * u, 27 * u, 10 * u, 4 * u, "#448c4d");
            px(ctx, 10 * u, 28 * u, 6 * u, 2 * u, "#66b368");
            px(ctx, 23 * u, 28 * u, 9 * u, 3 * u, "#448c4d");
            px(ctx, 16 * u, 29 * u, 8 * u, 3 * u, "#55a15a");
            // Side bud
            px(ctx, 14 * u, 22 * u, 1 * u, 6 * u, "#387042");
            px(ctx, (13 + sway) * u, 19 * u, 3 * u, 4 * u, "#f099b0");
            // Main Lotus Flower
            px(ctx, 21 * u, 21 * u, 2 * u, 8 * u, "#387042");
            px(ctx, (16 + sway) * u, 17 * u, 12 * u, 5 * u, "#e884a0");
            px(ctx, (18 + sway) * u, 14 * u, 8 * u, 6 * u, "#f7aec2");
            px(ctx, (20 + sway) * u, 12 * u, 4 * u, 5 * u, "#ffe0ea");
            px(ctx, (21 + sway) * u, 16 * u, 2 * u, 2 * u, "#f7d979");
        }

        // Subtle golden sparkle on Full Bloom
        if (Math.sin(t * 4) > 0.35) {
            px(ctx, 11 * u, 10 * u, 1.5 * u, 1.5 * u, "#fff6c2");
            px(ctx, 28 * u, 12 * u, 1.5 * u, 1.5 * u, "#fff6c2");
        }

        ctx.restore();
    }

    // ==========================================
    // LIVE CANVAS LOOP FOR THE CIRCULAR DIAL
    // ==========================================
    const treeCanvas = document.getElementById("gd-tree-canvas");
    const treeCtx = treeCanvas.getContext("2d");
    let animRaf = null;

    function renderDialCanvas(ts) {
        const t = ts / 1000;
        const frac = getProgressFraction();
        const isWitherPreview = Date.now() < lastPreviewWitherUntil && !timer.started;
        const stageIdx = timer.started ? getStageFromProgress(frac) : 0;

        treeCtx.clearRect(0, 0, treeCanvas.width, treeCanvas.height);
        drawPixelTree(treeCtx, forest.selectedPlant, stageIdx, t, isWitherPreview, treeCanvas.width);
        animRaf = requestAnimationFrame(renderDialCanvas);
    }
    animRaf = requestAnimationFrame(renderDialCanvas);

    // ==========================================
    // SHARED SESSION LOGGING & TREE PLANTING
    // ==========================================
    async function logGardenSession(mins, plantId, stageIdx) {
        const cleanMins = Math.floor(Number(mins) || 0);
        if (cleanMins < 1) return;

        const linked = getLinkedTask();
        const plantObj = PLANTS.find((p) => p.id === plantId) || PLANTS[0];
        const taskTitle = linked ? linked.title : `Grew ${plantObj.fullName}`;
        const label = (linked && linked.label) ? linked.label : (timer.label || "Study");
        const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

        // 1. Log to unified ff_history (feeds Analytics, Reports & Daily Master Clock)
        const entry = {
            id: Date.now(),
            date: dateKey(),
            time: nowStr,
            minutes: cleanMins,
            label,
            task: taskTitle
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

        // 2. Plant tree in Garden Plot
        forest.trees.unshift({
            id: Date.now() + 1,
            plantId,
            date: dateKey(),
            time: nowStr,
            minutes: cleanMins,
            task: taskTitle,
            label,
            status: "bloomed",
            stage: stageIdx
        });
        forest.counts[plantId] = (Number(forest.counts[plantId]) || 0) + 1;

        // 3. Auto-complete linked task if attached
        if (linked && !linked.done) {
            linked.done = true;
        }
        timer.linkedTaskId = null;

        saveForest();
        saveTimer();
        playSFX("bloom");
        showBanner("TREE BLOOMED!", `${plantObj.fullName} (${cleanMins}m) planted in your Garden${linked ? ` • Completed "${linked.title}"` : ""}.`);
        renderAll();
    }

    function plantWitheredTwig() {
        const linked = getLinkedTask();
        const plantObj = PLANTS.find((p) => p.id === forest.selectedPlant) || PLANTS[0];
        forest.trees.unshift({
            id: Date.now(),
            plantId: forest.selectedPlant,
            date: dateKey(),
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            minutes: 0,
            task: linked ? linked.title : `Abandoned ${plantObj.name}`,
            label: timer.label || "Study",
            status: "withered",
            stage: 0
        });
        lastPreviewWitherUntil = Date.now() + 3200;
        saveForest();
        playSFX("wither");
        showBanner("TREE WITHERED", `Session abandoned early. A dry twig was left in today's garden.`);
    }

    // ==========================================
    // TIMER CONTROLS (COUNTDOWN + FOCUS FLOW)
    // ==========================================
    function startOrToggleTimer() {
        if (timer.mode === "countdown") {
            if (!timer.started) {
                timer.started = true;
                timer.running = true;
                timer.remainingSec = timer.durationMins * 60;
                timer.endTime = Date.now() + timer.remainingSec * 1000;
                playSFX("plant");
            } else if (timer.running) {
                timer.remainingSec = getRemainingSec();
                timer.running = false;
                timer.endTime = null;
                playSFX("click");
            } else {
                timer.running = true;
                timer.endTime = Date.now() + getRemainingSec() * 1000;
                playSFX("click");
            }
        } else {
            // Focus Flow
            if (!timer.started) {
                timer.started = true;
                timer.running = true;
                timer.flowAccumSec = 0;
                timer.flowStartedAt = Date.now();
                playSFX("plant");
            } else if (timer.running) {
                timer.flowAccumSec = getFlowElapsedSec();
                timer.running = false;
                timer.flowStartedAt = null;
                playSFX("click");
            } else {
                timer.running = true;
                timer.flowStartedAt = Date.now();
                playSFX("click");
            }
        }
        saveTimer();
        renderDialUI();
        renderSpeciesStrip();
    }

    async function completeCountdown() {
        const mins = timer.durationMins;
        const plantId = forest.selectedPlant;
        timer.running = false;
        timer.started = false;
        timer.endTime = null;
        timer.remainingSec = timer.durationMins * 60;
        saveTimer();
        await logGardenSession(mins, plantId, 3);
    }

    async function finishFlowAndPlant() {
        const elapsed = getFlowElapsedSec();
        if (elapsed < 60) return;
        const mins = Math.floor(elapsed / 60);
        const stage = getStageFromProgress(getProgressFraction());
        const plantId = forest.selectedPlant;

        timer.running = false;
        timer.started = false;
        timer.flowStartedAt = null;
        timer.flowAccumSec = 0;
        saveTimer();
        await logGardenSession(mins, plantId, Math.max(1, stage));
    }

    function giveUpSession() {
        const isFlow = timer.mode === "flow";
        const msg = isFlow
            ? "Discard this Focus Flow session without planting a tree?"
            : "Give up early? Your growing tree will wither in today's garden.";
        if (!confirm(msg)) return;

        if (!isFlow) plantWitheredTwig();
        else playSFX("wither");

        timer.running = false;
        timer.started = false;
        timer.endTime = null;
        timer.remainingSec = timer.durationMins * 60;
        timer.flowStartedAt = null;
        timer.flowAccumSec = 0;
        saveTimer();
        renderAll();
    }

    // ==========================================
    // UI RENDERERS
    // ==========================================
    function populateLabels() {
        const labels = getLabelsList();
        const dialSel = document.getElementById("gd-label-select");
        if (dialSel) {
            dialSel.innerHTML = labels.map((l) => `<option value="${esc(l)}">${esc(l)}</option>`).join("");
            if (!labels.includes(timer.label)) timer.label = labels[0] || "Study";
            dialSel.value = timer.label;
        }
        const taskSel = document.getElementById("gd-task-label");
        if (taskSel) {
            const prev = taskSel.value;
            taskSel.innerHTML = `<option value="">No Subject Tag</option>` + labels.map((l) =>
                `<option value="${esc(l)}">${esc(l)}</option>`
            ).join("");
            if (labels.includes(prev)) taskSel.value = prev;
        }
    }

    function renderDialUI() {
        const frac = getProgressFraction();
        const stageIdx = timer.started ? getStageFromProgress(frac) : 0;

        // Ring stroke offset
        const ringEl = document.getElementById("gd-ring-fill");
        if (ringEl) {
            const offset = RING_CIRC * (1 - frac);
            ringEl.style.strokeDashoffset = String(offset.toFixed(2));
        }

        // Stage badge
        const stagePill = document.getElementById("gd-stage-pill");
        if (stagePill) {
            stagePill.textContent = `Stage ${stageIdx + 1} • ${STAGE_NAMES[stageIdx]}`;
        }

        // Clock display
        const clockEl = document.getElementById("gd-clock-display");
        if (clockEl) {
            if (timer.mode === "countdown") {
                const rem = timer.started ? getRemainingSec() : timer.durationMins * 60;
                clockEl.textContent = `${pad2(Math.floor(rem / 60))}:${pad2(rem % 60)}`;
            } else {
                const el = getFlowElapsedSec();
                clockEl.textContent = `${pad2(Math.floor(el / 3600))}:${pad2(Math.floor((el % 3600) / 60))}:${pad2(el % 60)}`;
            }
        }

        // Mode tabs & label lock
        document.querySelectorAll(".gd-mode-btn").forEach((b) => {
            const act = b.getAttribute("data-gd-mode") === timer.mode;
            b.classList.toggle("active", act);
            b.setAttribute("aria-selected", String(act));
            b.disabled = timer.started;
        });
        const dialSel = document.getElementById("gd-label-select");
        if (dialSel) dialSel.disabled = timer.started;

        // Duration controls (Countdown + Idle only)
        const durBox = document.getElementById("gd-duration-controls");
        if (durBox) durBox.classList.toggle("hidden", timer.mode !== "countdown" || timer.started);

        document.querySelectorAll(".gd-dur-btn").forEach((b) => {
            b.classList.toggle("active", parseInt(b.getAttribute("data-mins"), 10) === timer.durationMins);
        });
        const slider = document.getElementById("gd-dur-slider");
        if (slider) slider.value = String(timer.durationMins);

        // Linked task pill
        const linked = getLinkedTask();
        const linkTxt = document.getElementById("gd-linked-task-text");
        const unlinkBtn = document.getElementById("btn-gd-unlink");
        const linkBar = document.getElementById("gd-linked-task-bar");
        if (linked && linkTxt) {
            linkTxt.textContent = `Growing for: ${linked.title}`;
            linkBar?.classList.add("is-linked");
            unlinkBtn?.classList.toggle("hidden", timer.started);
        } else if (linkTxt) {
            linkTxt.textContent = "Tap a task below to grow it, or plant freely";
            linkBar?.classList.remove("is-linked");
            unlinkBtn?.classList.add("hidden");
        }

        // Action buttons
        const primaryBtn = document.getElementById("btn-gd-primary");
        const finishBtn = document.getElementById("btn-gd-finish");
        const giveUpBtn = document.getElementById("btn-gd-giveup");

        if (primaryBtn) {
            if (!timer.started) primaryBtn.textContent = "Plant Seed";
            else primaryBtn.textContent = timer.running ? "Pause" : "Resume";
        }
        if (finishBtn) {
            const showFinish = timer.mode === "flow" && timer.started;
            finishBtn.classList.toggle("hidden", !showFinish);
            finishBtn.disabled = getFlowElapsedSec() < 60;
        }
        if (giveUpBtn) {
            giveUpBtn.classList.toggle("hidden", !timer.started);
            giveUpBtn.textContent = timer.mode === "flow" ? "Discard" : "Give Up";
        }
    }

    function renderSpeciesStrip() {
        const strip = document.getElementById("gd-species-strip");
        if (!strip) return;
        strip.innerHTML = "";
        PLANTS.forEach((p) => {
            const count = Number(forest.counts[p.id]) || 0;
            const isSel = forest.selectedPlant === p.id;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `gd-species-tile ${isSel ? "active" : ""}`;
            btn.disabled = timer.started;
            btn.setAttribute("role", "radio");
            btn.setAttribute("aria-checked", String(isSel));
            btn.innerHTML = `
                <span class="gd-species-dot" style="background:${p.swatch}"></span>
                <span class="gd-species-name">${p.name}</span>
                <span class="gd-species-count">×${count}</span>
            `;
            btn.addEventListener("click", () => {
                if (timer.started || forest.selectedPlant === p.id) return;
                playSFX("click");
                forest.selectedPlant = p.id;
                saveForest();
                renderSpeciesStrip();
            });
            strip.appendChild(btn);
        });
    }

    function renderTasksPanel() {
        const listEl = document.getElementById("gd-task-list");
        const countPill = document.getElementById("gd-task-count-pill");
        const clearBtn = document.getElementById("btn-gd-clear-done");
        if (!listEl) return;

        const doneCount = forest.tasks.filter((t) => t.done).length;
        if (countPill) countPill.textContent = `${doneCount} / ${forest.tasks.length}`;
        if (clearBtn) clearBtn.classList.toggle("hidden", doneCount === 0);

        if (!forest.tasks.length) {
            listEl.innerHTML = `<p class="muted-text todo-empty-msg">No tasks yet. Add a study task above, then tap it to grow a tree for it.</p>`;
            return;
        }

        listEl.innerHTML = "";
        forest.tasks.forEach((task) => {
            const isLinked = timer.linkedTaskId === task.id && !task.done;
            const col = task.label ? getLblColor(task.label) : "";
            const row = document.createElement("div");
            row.className = `gd-task-row ${task.done ? "is-done" : ""} ${isLinked ? "is-linked" : ""}`;
            row.innerHTML = `
                <input type="checkbox" class="garden-check" ${task.done ? "checked" : ""} aria-label="Toggle ${esc(task.title)}">
                <button type="button" class="gd-task-body" title="${task.done ? "" : "Tap to link this task to the blooming timer"}">
                    <span class="gd-task-title">${esc(task.title)}</span>
                    <span class="gd-task-meta">
                        ${task.label ? `<span class="td-subject-chip" style="--chip-col:${col}">${esc(task.label)}</span>` : ""}
                        ${isLinked ? `<span class="gd-linked-chip">LINKED</span>` : ""}
                    </span>
                </button>
                <button type="button" class="garden-del-btn" aria-label="Delete task">✕</button>
            `;

            row.querySelector(".garden-check").addEventListener("change", () => {
                task.done = !task.done;
                if (task.done && timer.linkedTaskId === task.id) timer.linkedTaskId = null;
                playSFX("check");
                saveForest();
                saveTimer();
                renderDialUI();
                renderTasksPanel();
            });

            row.querySelector(".gd-task-body").addEventListener("click", () => {
                if (task.done || timer.started) return;
                playSFX("click");
                timer.linkedTaskId = timer.linkedTaskId === task.id ? null : task.id;
                if (timer.linkedTaskId && task.label && getLabelsList().includes(task.label)) {
                    timer.label = task.label;
                    const dialSel = document.getElementById("gd-label-select");
                    if (dialSel) dialSel.value = timer.label;
                }
                saveTimer();
                renderDialUI();
                renderTasksPanel();
            });

            row.querySelector(".garden-del-btn").addEventListener("click", () => {
                const idx = forest.tasks.findIndex((x) => x.id === task.id);
                if (idx === -1) return;
                const removed = forest.tasks.splice(idx, 1)[0];
                if (timer.linkedTaskId === task.id) timer.linkedTaskId = null;
                undoPayload = { task: removed, idx };
                playSFX("click");
                saveForest();
                saveTimer();
                renderDialUI();
                renderTasksPanel();

                const toast = document.getElementById("gd-undo-toast");
                const msg = document.getElementById("gd-undo-msg");
                if (toast && msg) {
                    msg.textContent = `Removed "${removed.title.slice(0, 24)}"`;
                    toast.classList.remove("hidden");
                    clearTimeout(undoTimer);
                    undoTimer = setTimeout(() => {
                        toast.classList.add("hidden");
                        undoPayload = null;
                    }, 3800);
                }
            });

            listEl.appendChild(row);
        });
    }

    function filterTreesByRange() {
        const today = dateKey();
        if (forest.plotRange === "today") {
            return forest.trees.filter((tr) => tr.date === today);
        }
        if (forest.plotRange === "week") {
            const validDates = new Set();
            for (let i = 0; i < 7; i++) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                validDates.add(dateKey(d));
            }
            return forest.trees.filter((tr) => validDates.has(tr.date));
        }
        return forest.trees.slice(0, 48);
    }

    function renderGardenPlot() {
        const grid = document.getElementById("gd-meadow-grid");
        const sumEl = document.getElementById("gd-plot-summary");
        const minsEl = document.getElementById("gd-plot-mins");
        const inspEl = document.getElementById("gd-tree-inspector");
        if (!grid) return;

        document.querySelectorAll(".gd-plot-tabs .todo-mini-filter").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-plot-range") === forest.plotRange);
        });

        const list = filterTreesByRange();
        const bloomed = list.filter((x) => x.status !== "withered").length;
        const withered = list.filter((x) => x.status === "withered").length;
        const totalMins = list.reduce((s, x) => s + (Number(x.minutes) || 0), 0);

        const rangeWord = forest.plotRange === "today" ? "today" : (forest.plotRange === "week" ? "this week" : "all time");
        if (sumEl) {
            sumEl.textContent = `${bloomed} bloomed${withered > 0 ? ` • ${withered} withered` : ""} (${rangeWord})`;
        }
        if (minsEl) minsEl.textContent = `${totalMins}m grown`;

        if (!list.length) {
            grid.innerHTML = `<div class="gd-meadow-empty">Plant your first seed above to populate your ${rangeWord} garden plot.</div>`;
            return;
        }

        grid.innerHTML = "";
        list.forEach((tr) => {
            const cell = document.createElement("button");
            cell.type = "button";
            cell.className = `gd-plot-cell ${tr.status === "withered" ? "is-withered" : ""}`;
            const mini = document.createElement("canvas");
            mini.width = 64;
            mini.height = 64;
            mini.className = "gd-plot-sprite";
            const mctx = mini.getContext("2d");
            drawPixelTree(mctx, tr.plantId, tr.stage ?? 3, 0.5, tr.status === "withered", 64);
            cell.appendChild(mini);

            cell.addEventListener("click", () => {
                playSFX("click");
                const pObj = PLANTS.find((p) => p.id === tr.plantId) || PLANTS[0];
                if (inspEl) {
                    inspEl.textContent = tr.status === "withered"
                        ? `Withered ${pObj.name} • ${tr.date} ${tr.time || ""} • "${tr.task}"`
                        : `${pObj.fullName} (${tr.minutes}m • ${tr.label}) • ${tr.date} ${tr.time || ""} • "${tr.task}"`;
                }
            });
            grid.appendChild(cell);
        });
    }

    function renderAll() {
        renderDialUI();
        renderSpeciesStrip();
        renderTasksPanel();
        renderGardenPlot();
    }

    // ==========================================
    // EVENT WIRING & TICK LOOP
    // ==========================================
    document.querySelectorAll(".gd-mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (timer.started) return;
            playSFX("click");
            timer.mode = btn.getAttribute("data-gd-mode") === "flow" ? "flow" : "countdown";
            saveTimer();
            renderDialUI();
        });
    });

    document.getElementById("gd-label-select")?.addEventListener("change", (e) => {
        if (timer.started) return;
        timer.label = e.target.value;
        saveTimer();
    });

    document.querySelectorAll(".gd-dur-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (timer.started) return;
            playSFX("click");
            timer.durationMins = parseInt(btn.getAttribute("data-mins"), 10) || 25;
            timer.remainingSec = timer.durationMins * 60;
            saveTimer();
            renderDialUI();
        });
    });

    document.getElementById("gd-dur-slider")?.addEventListener("input", (e) => {
        if (timer.started) return;
        timer.durationMins = Math.min(120, Math.max(10, parseInt(e.target.value, 10) || 25));
        timer.remainingSec = timer.durationMins * 60;
        saveTimer();
        renderDialUI();
    });

    document.getElementById("btn-gd-primary")?.addEventListener("click", startOrToggleTimer);
    document.getElementById("btn-gd-finish")?.addEventListener("click", finishFlowAndPlant);
    document.getElementById("btn-gd-giveup")?.addEventListener("click", giveUpSession);

    document.getElementById("btn-gd-unlink")?.addEventListener("click", () => {
        if (timer.started) return;
        timer.linkedTaskId = null;
        saveTimer();
        renderDialUI();
        renderTasksPanel();
    });

    document.getElementById("gd-task-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("gd-task-input");
        const lbl = document.getElementById("gd-task-label");
        const title = (inp && inp.value || "").trim();
        if (!title) return;
        playSFX("click");
        const newTask = {
            id: Date.now(),
            title,
            label: (lbl && lbl.value) || "",
            done: false
        };
        forest.tasks.unshift(newTask);
        // Auto-link if idle and nothing is linked yet
        if (!timer.started && !timer.linkedTaskId) {
            timer.linkedTaskId = newTask.id;
            if (newTask.label && getLabelsList().includes(newTask.label)) {
                timer.label = newTask.label;
                const dialSel = document.getElementById("gd-label-select");
                if (dialSel) dialSel.value = timer.label;
            }
            saveTimer();
        }
        inp.value = "";
        saveForest();
        renderDialUI();
        renderTasksPanel();
    });

    document.getElementById("btn-gd-clear-done")?.addEventListener("click", () => {
        forest.tasks = forest.tasks.filter((t) => !t.done);
        playSFX("click");
        saveForest();
        renderTasksPanel();
    });

    document.querySelectorAll(".gd-plot-tabs .todo-mini-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            playSFX("click");
            forest.plotRange = btn.getAttribute("data-plot-range") || "today";
            saveForest();
            renderGardenPlot();
        });
    });

    document.getElementById("btn-gd-undo")?.addEventListener("click", () => {
        if (!undoPayload) return;
        playSFX("click");
        forest.tasks.splice(Math.min(undoPayload.idx, forest.tasks.length), 0, undoPayload.task);
        undoPayload = null;
        clearTimeout(undoTimer);
        document.getElementById("gd-undo-toast")?.classList.add("hidden");
        saveForest();
        renderTasksPanel();
    });

    document.getElementById("btn-gd-banner-close")?.addEventListener("click", () => {
        document.getElementById("gd-banner")?.classList.add("hidden");
    });

    // Live 500ms tick loop
    setInterval(() => {
        if (timer.mode === "countdown" && timer.running && timer.endTime && Date.now() >= timer.endTime) {
            completeCountdown();
            return;
        }
        if (timer.running) renderDialUI();
    }, 500);

    // Handle completion if user returned after countdown finished
    if (timer.mode === "countdown" && timer.running && timer.endTime && Date.now() >= timer.endTime) {
        completeCountdown();
    }

    populateLabels();
    renderAll();

    if (typeof authReady !== "undefined" && authReady && typeof authReady.then === "function") {
        authReady.then(() => {
            populateLabels();
            renderAll();
        });
    }
})();
