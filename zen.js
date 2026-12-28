// ==========================================
// FOCUSFLOW ZEN MODE ENGINE (zen.js — SIMPLIFIED 2-MODE EDITION)
// Meditation & 3D Flippable Box Breathing • 10 Pixel-Art Trees
// Unified 20-Tile Soundscape Engine (sleep-audio.js) • 5s Benefit Ticker
// Live Cross-Device Supabase Sync (Zen Garden Trees, Counts & Saved Mixes)
// ==========================================
(function () {
    if (!document.getElementById("zen-dial-card")) return;

    const PLANTS = [
        { id: "clover",    name: "Clover",    fullName: "Sage Clover",    swatch: "#5fa366" },
        { id: "bonsai",    name: "Bonsai",    fullName: "Mocha Bonsai",   swatch: "#2f7d44" },
        { id: "sakura",    name: "Sakura",    fullName: "Sakura Tree",    swatch: "#e88da6" },
        { id: "pine",      name: "Pine",      fullName: "Alpine Pine",    swatch: "#2b6e5c" },
        { id: "lotus",     name: "Lotus",     fullName: "Moonlit Lotus",  swatch: "#6ca6d9" },
        { id: "bamboo",    name: "Bamboo",    fullName: "Zen Bamboo",     swatch: "#77b85c" },
        { id: "maple",     name: "Maple",     fullName: "Autumn Maple",   swatch: "#d9603b" },
        { id: "willow",    name: "Willow",    fullName: "Weeping Willow", swatch: "#5a9c7a" },
        { id: "sunflower", name: "Sunflower", fullName: "Golden Sun",     swatch: "#e8b93c" },
        { id: "cactus",    name: "Cactus",    fullName: "Desert Bloom",   swatch: "#4b9468" }
    ];

    const MEDITATION_BENEFITS = [
        "Just 5 minutes of quiet breathing lowers cortisol and sharpens focus.",
        "Regular meditation thickens gray matter tied to memory and learning.",
        "Box breathing activates the vagus nerve to calm a racing heart fast.",
        "Mindful pauses reduce attention residue between tough study blocks.",
        "Slow exhalations shift your nervous system from fight-or-flight to calm.",
        "Daily stillness strengthens emotional regulation during exam pressure.",
        "Ten minutes of meditation can restore mental clarity like a short nap.",
        "Focusing on a single breath trains the exact muscle needed for deep work.",
        "Steady 4-4-4-4 breathing balances carbon dioxide and clears brain fog.",
        "Brief meditation breaks improve working memory and problem-solving speed.",
        "Observing thoughts without reacting builds resilience against self-doubt.",
        "Quiet daily practice improves sleep quality and overnight memory storage.",
        "Meditation quiets the brain's worry loop so you return to tasks lighter.",
        "Consistent breathing rituals lower resting blood pressure over time.",
        "A calm 3-minute reset before studying doubles retention in the next hour.",
        "Mindfulness widens the gap between distraction and your conscious choice."
    ];

    const STAGE_NAMES = ["Seed", "Sprout", "Sapling", "Full Bloom"];
    const RING_CIRC = 2 * Math.PI * 108;
    const SECONDS_PER_BOX_CYCLE = 16;
    const AUTO_RETURN_MS = 3500;

    function readJSON(key, fb) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fb;
        } catch (e) { return fb; }
    }

    function writeJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function pad2(n) { return String(Math.floor(Math.max(0, n))).padStart(2, "0"); }

    function formatMinSec(sec) {
        const s = Math.max(0, Math.floor(sec));
        const m = Math.floor(s / 60);
        const r = s % 60;
        return r === 0 ? `${m}m` : `${m}m ${pad2(r)}s`;
    }

    function dateKey(dateObj) {
        if (typeof getLocalDateKey === "function") return getLocalDateKey(dateObj);
        const d = dateObj ? new Date(dateObj) : new Date();
        return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }

    function isGlobalSoundEnabled() {
        if (typeof settings !== "undefined" && settings) return Boolean(settings.sound);
        const s = readJSON("ff_settings", { sound: true });
        return s.sound !== false;
    }

    function defaultCountsMap() {
        const m = {};
        PLANTS.forEach((p) => { m[p.id] = 0; });
        return m;
    }

    function normalizeZenState(raw) {
        const z = Object.assign({
            selectedPlant: "lotus",
            counts: defaultCountsMap(),
            trees: [],
            plotRange: "today",
            plotTag: "all",
            savedMixes: []
        }, raw || {});

        if (!PLANTS.some((p) => p.id === z.selectedPlant)) z.selectedPlant = "lotus";
        z.counts = Object.assign(defaultCountsMap(), (z.counts && typeof z.counts === "object") ? z.counts : {});
        if (!Array.isArray(z.trees)) z.trees = [];
        if (!Array.isArray(z.savedMixes)) z.savedMixes = [];
        return z;
    }

    let zen = normalizeZenState(readJSON("ff_zen_v1", {}));

    let timer = Object.assign({
        practice: "meditation",
        durationMins: 10,
        cycles: 10,
        running: false,
        started: false,
        endTime: null,
        remainingSec: 10 * 60,
        breathBaseMs: 0
    }, readJSON("ff_zen_timer_v1", {}));

    // Only 2 modes exist now: meditation | breathing
    if (!["meditation", "breathing"].includes(timer.practice)) timer.practice = "meditation";
    timer.cycles = Math.min(20, Math.max(5, parseInt(timer.cycles, 10) || 10));
    timer.durationMins = Math.min(60, Math.max(3, parseInt(timer.durationMins, 10) || 10));

    let bannerTimer = null;
    let lastPreviewWitherUntil = 0;
    let lastBreathPhaseIdx = -1;

    let isShowingGardenPeek = false;
    let flipReturnTimer = null;
    let lastSeenStageIdx = 0;

    let audioFadeMins = 0;
    let audioFadeEndTime = null;

    function saveZen() {
        if (window.FocusFlowCloud && typeof window.FocusFlowCloud.saveField === "function") {
            window.FocusFlowCloud.saveField("zen_state", zen);
        } else {
            writeJSON("ff_zen_v1", zen);
        }
    }
    function saveTimer() { writeJSON("ff_zen_timer_v1", timer); }

    function getTotalTargetSec() {
        return timer.practice === "breathing"
            ? timer.cycles * SECONDS_PER_BOX_CYCLE
            : timer.durationMins * 60;
    }

    function getRemainingSec() {
        if (timer.running && timer.endTime) {
            return Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000));
        }
        return Math.max(0, Math.floor(Number(timer.remainingSec) || getTotalTargetSec()));
    }

    function getProgressFraction() {
        if (!timer.started) return 0;
        const full = Math.max(16, getTotalTargetSec());
        return Math.min(1, Math.max(0, (full - getRemainingSec()) / full));
    }

    function getStageFromProgress(frac) {
        if (frac >= 0.90) return 3;
        if (frac >= 0.55) return 2;
        if (frac >= 0.25) return 1;
        return 0;
    }

    // ==========================================
    // LIGHTWEIGHT BREATH & SESSION CHIMES ONLY
    // (All ambient soundscapes handled by sleep-audio.js)
    // ==========================================
    let cueCtx = null;
    function playZenCue(kind) {
        if (!isGlobalSoundEnabled()) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!cueCtx) {
            try { cueCtx = new AC({ latencyHint: "playback" }); } catch (e) { cueCtx = new AC(); }
        }
        if (cueCtx.state === "suspended") cueCtx.resume().catch(() => {});

        const now = cueCtx.currentTime;
        function chime(freq, off, dur, peak) {
            const osc = cueCtx.createOscillator();
            const g = cueCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + off);
            g.gain.setValueAtTime(0.0001, now + off);
            g.gain.exponentialRampToValueAtTime(peak || 0.14, now + off + 0.025);
            g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
            osc.connect(g);
            g.connect(cueCtx.destination);
            osc.start(now + off);
            osc.stop(now + off + dur + 0.06);
        }

        if (kind === "click") chime(480, 0, 0.05, 0.06);
        else if (kind === "inhale") chime(396, 0, 0.5, 0.14);
        else if (kind === "hold") chime(432, 0, 0.32, 0.09);
        else if (kind === "exhale") chime(324, 0, 0.55, 0.14);
        else if (kind === "start") { chime(396, 0, 0.6, 0.16); chime(528, 0.14, 0.85, 0.14); }
        else if (kind === "wither") { chime(260, 0, 0.2, 0.13); chime(196, 0.12, 0.28, 0.11); }
        else if (kind === "bloom") { [396, 528, 660, 792].forEach((f, i) => chime(f, i * 0.15, 0.95, 0.16)); }
    }

    function showBanner(tag, text) {
        const el = document.getElementById("zen-banner");
        const tagEl = document.getElementById("zen-banner-tag");
        const txtEl = document.getElementById("zen-banner-text");
        if (!el || !tagEl || !txtEl) return;
        tagEl.textContent = tag;
        txtEl.textContent = text;
        el.classList.remove("hidden");
        clearTimeout(bannerTimer);
        bannerTimer = setTimeout(() => el.classList.add("hidden"), 5200);
    }

    // ==========================================
    // 5-SECOND RANDOM BENEFIT TICKER
    // ==========================================
    (function initBenefitTicker() {
        const el = document.getElementById("zen-benefit-text");
        if (!el || !MEDITATION_BENEFITS.length) return;
        let lastIdx = Math.floor(Math.random() * MEDITATION_BENEFITS.length);
        el.textContent = MEDITATION_BENEFITS[lastIdx];

        setInterval(() => {
            let nextIdx = lastIdx;
            if (MEDITATION_BENEFITS.length > 1) {
                while (nextIdx === lastIdx) {
                    nextIdx = Math.floor(Math.random() * MEDITATION_BENEFITS.length);
                }
            }
            lastIdx = nextIdx;
            el.classList.add("is-fading");
            setTimeout(() => {
                el.textContent = MEDITATION_BENEFITS[nextIdx];
                el.classList.remove("is-fading");
            }, 340);
        }, 5000);
    })();

    // ==========================================
    // MODAL CONTROLLER (Trees | Music | Articles | Garden)
    // ==========================================
    const MODAL_IDS = ["zen-modal-trees", "zen-modal-music", "zen-modal-articles", "zen-modal-garden"];

    function openModal(id) {
        playZenCue("click");
        MODAL_IDS.forEach((mId) => {
            document.getElementById(mId)?.classList.toggle("hidden", mId !== id);
        });
        if (id === "zen-modal-trees") renderSpeciesStrip();
        else if (id === "zen-modal-music") renderSoundscapeUI();
        else if (id === "zen-modal-articles") renderTodayArticle();
        else if (id === "zen-modal-garden") renderZenGardenPlot();
    }

    function closeAllModals() {
        MODAL_IDS.forEach((mId) => document.getElementById(mId)?.classList.add("hidden"));
    }

    document.getElementById("btn-open-trees")?.addEventListener("click", () => openModal("zen-modal-trees"));
    document.getElementById("btn-open-music")?.addEventListener("click", () => openModal("zen-modal-music"));
    document.getElementById("btn-open-articles")?.addEventListener("click", () => openModal("zen-modal-articles"));
    document.getElementById("btn-open-garden")?.addEventListener("click", () => openModal("zen-modal-garden"));

    document.querySelectorAll(".zen-modal-close").forEach((btn) => {
        btn.addEventListener("click", closeAllModals);
    });

    MODAL_IDS.forEach((mId) => {
        document.getElementById(mId)?.addEventListener("click", (e) => {
            if (e.target && e.target.id === mId) closeAllModals();
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeAllModals();
    });

    // ==========================================
    // 60-90FPS 3D FLIP CARD CONTROLLER + 3.5S VISUAL RETURN BAR
    // ==========================================
    const flipCardEl = document.getElementById("zen-flip-card");
    const flipBtnEl = document.getElementById("btn-zen-flip");
    const flipHintEl = document.getElementById("zen-flip-hint");
    const flipTrackEl = document.getElementById("zen-flip-timer-track");
    const flipFillEl = document.getElementById("zen-flip-timer-fill");

    function stopReturnBar() {
        if (flipTrackEl) flipTrackEl.classList.add("hidden");
        if (flipFillEl) {
            flipFillEl.classList.remove("is-draining");
            flipFillEl.style.width = "100%";
        }
    }

    function startReturnBar() {
        if (!flipTrackEl || !flipFillEl) return;
        flipTrackEl.classList.remove("hidden");
        flipFillEl.classList.remove("is-draining");
        flipFillEl.style.width = "100%";
        void flipFillEl.offsetWidth;
        flipFillEl.classList.add("is-draining");
    }

    function applyFlipCardFace() {
        if (!flipCardEl) return;
        const showGarden = timer.practice === "meditation" || isShowingGardenPeek;
        flipCardEl.classList.toggle("is-garden-face", showGarden);
        if (flipBtnEl) {
            flipBtnEl.textContent = isShowingGardenPeek ? "↻ Back to Box" : "↻ Peek Garden (3.5s)";
        }
    }

    function triggerGardenPeek(reasonText) {
        if (timer.practice !== "breathing") return;
        clearTimeout(flipReturnTimer);
        isShowingGardenPeek = true;
        if (flipHintEl && reasonText) flipHintEl.textContent = reasonText;
        applyFlipCardFace();
        startReturnBar();

        flipReturnTimer = setTimeout(() => {
            isShowingGardenPeek = false;
            if (flipHintEl) flipHintEl.textContent = "Auto-peeks on plant growth";
            stopReturnBar();
            applyFlipCardFace();
        }, AUTO_RETURN_MS);
    }

    function toggleManualFlip() {
        if (timer.practice !== "breathing") return;
        playZenCue("click");
        if (isShowingGardenPeek) {
            clearTimeout(flipReturnTimer);
            isShowingGardenPeek = false;
            if (flipHintEl) flipHintEl.textContent = "Auto-peeks on plant growth";
            stopReturnBar();
            applyFlipCardFace();
        } else {
            triggerGardenPeek("Returning to box in 3.5s...");
        }
    }

    // ==========================================
    // PIXEL-ART TREE SPRITE RENDERER (10 SPECIES × 4 STAGES + WITHERED)
    // ==========================================
    function px(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawPixelTree(ctx, plantId, stageIdx, t, isWithered, size) {
        const u = size / 40;
        ctx.save();
        ctx.imageSmoothingEnabled = false;

        // Sky & backdrop
        const isDesert = plantId === "cactus";
        px(ctx, 0, 0, size, size * 0.72, isDesert ? "#f3e3c2" : "#d8e9d7");
        px(ctx, 0, size * 0.62, size, size * 0.14, isDesert ? "#f7ebd0" : "#e6efe0");

        const cloudShift = ((t * 1.3) % 46) - 6;
        px(ctx, (6 + cloudShift * 0.4) * u, 6 * u, 7 * u, 2 * u, "#f6f8ee");
        px(ctx, (7 + cloudShift * 0.4) * u, 5 * u, 5 * u, 1 * u, "#f6f8ee");
        px(ctx, (24 + ((cloudShift * 0.3 + 12) % 44 - 6)) * u, 9 * u, 6 * u, 2 * u, "#f6f8ee");
        px(ctx, 7 * u, 6 * u, 4 * u, 4 * u, "#f6d776");
        px(ctx, 8 * u, 5 * u, 2 * u, 6 * u, "#f6d776");
        px(ctx, 6 * u, 7 * u, 6 * u, 2 * u, "#f6d776");

        // Ground
        px(ctx, 0, 30 * u, size, 10 * u, isDesert ? "#d6b06b" : "#7aa85c");
        px(ctx, 0, 33 * u, size, 7 * u, isDesert ? "#bd9551" : "#5e8c49");
        if (!isDesert) {
            for (let gx = 1; gx < 39; gx += 3) {
                px(ctx, gx * u, 29 * u, 1 * u, 2 * u, gx % 2 === 0 ? "#8ec06b" : "#5e8c49");
            }
        }

        const isLotusPond = plantId === "lotus" && stageIdx >= 1 && !isWithered;
        if (isLotusPond) {
            const pondW = stageIdx === 3 ? 26 : (stageIdx === 2 ? 22 : 16);
            const pondX = 20 - pondW / 2;
            px(ctx, pondX * u, 30 * u, pondW * u, 5 * u, "#4c95b8");
            px(ctx, (pondX + 2) * u, 31 * u, (pondW - 4) * u, 3 * u, "#74bdd9");
            const rip = Math.sin(t * 3.0) > 0 ? 1 : 0;
            px(ctx, (pondX + 4 + rip) * u, 32 * u, 4 * u, 1 * u, "#d4f2ff");
            px(ctx, (pondX + pondW - 8 - rip) * u, 33 * u, 3 * u, 1 * u, "#d4f2ff");
        } else {
            px(ctx, 11 * u, 31 * u, 18 * u, 3 * u, isDesert ? "#a67d3d" : "#6e472d");
            px(ctx, 13 * u, 30 * u, 14 * u, 2 * u, isDesert ? "#bd904a" : "#85583a");
            px(ctx, 15 * u, 29 * u, 10 * u, 1 * u, isDesert ? "#cf9f55" : "#966646");
        }

        const sway = Math.round(Math.sin(t * 2.2) * 0.6);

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

        // STAGE 0: SEED
        if (stageIdx === 0) {
            if (plantId === "bonsai" || plantId === "maple") {
                px(ctx, 18 * u, 27 * u, 4 * u, 3 * u, "#8c5b32");
                px(ctx, 19 * u, 27 * u, 2 * u, 1 * u, "#c4945e");
            } else if (plantId === "sakura" || plantId === "sunflower") {
                px(ctx, 17 * u, 27 * u, 2 * u, 3 * u, "#d9b47e");
                px(ctx, 21 * u, 27 * u, 2 * u, 3 * u, "#d9b47e");
            } else if (plantId === "pine" || plantId === "willow") {
                px(ctx, 16 * u, 27 * u, 3 * u, 2 * u, "#7d502e");
                px(ctx, 21 * u, 27 * u, 3 * u, 2 * u, "#9c6b43");
            } else if (plantId === "bamboo" || plantId === "cactus") {
                px(ctx, 18 * u, 26 * u, 4 * u, 3 * u, "#558c47");
                px(ctx, 19 * u, 26 * u, 2 * u, 1 * u, "#8cd173");
            } else {
                px(ctx, 17 * u, 27 * u, 2 * u, 2 * u, "#5c3b24");
                px(ctx, 21 * u, 27 * u, 2 * u, 2 * u, "#5c3b24");
            }
            ctx.restore();
            return;
        }

        // STAGE 1: SPROUT
        if (stageIdx === 1) {
            if (plantId === "sakura") {
                px(ctx, 19 * u, 25 * u, 2 * u, 5 * u, "#6e4238");
                px(ctx, (15 + sway) * u, 23 * u, 4 * u, 2 * u, "#d9758b");
                px(ctx, (21 + sway) * u, 23 * u, 4 * u, 2 * u, "#f09cb3");
            } else if (plantId === "maple") {
                px(ctx, 19 * u, 25 * u, 2 * u, 5 * u, "#6e4232");
                px(ctx, (15 + sway) * u, 23 * u, 4 * u, 2 * u, "#d9603b");
                px(ctx, (21 + sway) * u, 23 * u, 4 * u, 2 * u, "#f08c4f");
            } else if (plantId === "pine") {
                px(ctx, 19 * u, 24 * u, 2 * u, 6 * u, "#357355");
                px(ctx, (16 + sway) * u, 23 * u, 2 * u, 4 * u, "#4c9670");
                px(ctx, (22 + sway) * u, 23 * u, 2 * u, 4 * u, "#4c9670");
            } else if (plantId === "lotus") {
                px(ctx, 19 * u, 25 * u, 2 * u, 6 * u, "#3e7849");
                px(ctx, (17 + sway) * u, 22 * u, 6 * u, 3 * u, "#69b86c");
                px(ctx, (18 + sway) * u, 21 * u, 4 * u, 1 * u, "#99db8e");
            } else if (plantId === "bamboo") {
                px(ctx, 19 * u, 22 * u, 2 * u, 8 * u, "#6cb054");
                px(ctx, 19 * u, 25 * u, 2 * u, 1 * u, "#a4db88");
                px(ctx, (21 + sway) * u, 23 * u, 3 * u, 1 * u, "#89cf6d");
            } else if (plantId === "cactus") {
                px(ctx, 18 * u, 23 * u, 4 * u, 7 * u, "#418a5b");
                px(ctx, 19 * u, 24 * u, 1 * u, 5 * u, "#61b07b");
            } else if (plantId === "sunflower") {
                px(ctx, 19 * u, 24 * u, 2 * u, 6 * u, "#4a8c44");
                px(ctx, (16 + sway) * u, 23 * u, 3 * u, 2 * u, "#6cb85c");
                px(ctx, (19 + sway) * u, 22 * u, 2 * u, 2 * u, "#e8b93c");
            } else {
                px(ctx, 19 * u, 25 * u, 2 * u, 5 * u, "#477d48");
                px(ctx, (15 + sway) * u, 23 * u, 4 * u, 2 * u, "#63ad5c");
                px(ctx, (21 + sway) * u, 23 * u, 4 * u, 2 * u, "#8bd173");
            }
            ctx.restore();
            return;
        }

        // STAGE 2: SAPLING
        if (stageIdx === 2) {
            if (plantId === "clover") {
                px(ctx, 19 * u, 21 * u, 2 * u, 9 * u, "#3c7544");
                px(ctx, 15 * u, 24 * u, 2 * u, 6 * u, "#3c7544");
                px(ctx, 23 * u, 24 * u, 2 * u, 6 * u, "#3c7544");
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
            } else if (plantId === "lotus") {
                px(ctx, 12 * u, 28 * u, 7 * u, 3 * u, "#529954");
                px(ctx, 22 * u, 29 * u, 6 * u, 2 * u, "#64ad61");
                px(ctx, 19 * u, 21 * u, 2 * u, 10 * u, "#3f7a49");
                px(ctx, (18 + sway) * u, 17 * u, 4 * u, 5 * u, "#ed8ca6");
                px(ctx, (19 + sway) * u, 16 * u, 2 * u, 2 * u, "#ffd1de");
            } else if (plantId === "bamboo") {
                px(ctx, 16 * u, 16 * u, 2 * u, 14 * u, "#5c9e47");
                px(ctx, 21 * u, 18 * u, 2 * u, 12 * u, "#6cb054");
                [20, 24, 27].forEach((ny) => {
                    px(ctx, 16 * u, ny * u, 2 * u, 1 * u, "#b0e394");
                    px(ctx, 21 * u, (ny + 1) * u, 2 * u, 1 * u, "#b0e394");
                });
                px(ctx, (12 + sway) * u, 17 * u, 4 * u, 2 * u, "#78bd5e");
                px(ctx, (23 + sway) * u, 19 * u, 4 * u, 2 * u, "#78bd5e");
            } else if (plantId === "maple") {
                px(ctx, 19 * u, 21 * u, 2 * u, 9 * u, "#613d2c");
                px(ctx, (13 + sway) * u, 18 * u, 14 * u, 5 * u, "#cc4c2d");
                px(ctx, (15 + sway) * u, 15 * u, 10 * u, 4 * u, "#e87038");
                px(ctx, (17 + sway) * u, 14 * u, 6 * u, 2 * u, "#f5a04c");
            } else if (plantId === "willow") {
                px(ctx, 18 * u, 20 * u, 4 * u, 10 * u, "#694d38");
                px(ctx, (12 + sway) * u, 16 * u, 16 * u, 4 * u, "#4f8f6b");
                [12, 16, 22, 26].forEach((vx) => {
                    px(ctx, (vx + sway) * u, 20 * u, 2 * u, 6 * u, "#6ab388");
                });
            } else if (plantId === "sunflower") {
                px(ctx, 19 * u, 18 * u, 2 * u, 12 * u, "#448540");
                px(ctx, 15 * u, 23 * u, 4 * u, 2 * u, "#5ca353");
                px(ctx, 21 * u, 21 * u, 4 * u, 2 * u, "#5ca353");
                px(ctx, (17 + sway) * u, 14 * u, 6 * u, 6 * u, "#f0c23c");
                px(ctx, (19 + sway) * u, 16 * u, 2 * u, 2 * u, "#633d1f");
            } else {
                px(ctx, 18 * u, 18 * u, 4 * u, 12 * u, "#3c8556");
                px(ctx, 14 * u, 22 * u, 4 * u, 2 * u, "#3c8556");
                px(ctx, 14 * u, 19 * u, 2 * u, 4 * u, "#4ea36b");
                px(ctx, 22 * u, 21 * u, 4 * u, 2 * u, "#3c8556");
                px(ctx, 24 * u, 18 * u, 2 * u, 4 * u, "#4ea36b");
            }
            ctx.restore();
            return;
        }

        // STAGE 3: FULL BLOOM
        if (plantId === "clover") {
            px(ctx, 9 * u, 21 * u, 22 * u, 10 * u, "#2c6b39");
            px(ctx, 11 * u, 18 * u, 18 * u, 11 * u, "#438f4d");
            px(ctx, 13 * u, 16 * u, 14 * u, 9 * u, "#62b363");
            [[13, 18], [19, 15], [25, 19], [16, 23], [22, 24]].forEach(([fx, fy]) => {
                px(ctx, (fx + sway) * u, fy * u, 3 * u, 3 * u, "#f7f4dc");
                px(ctx, (fx + 1 + sway) * u, (fy + 1) * u, 1 * u, 1 * u, "#e8d27d");
            });
        } else if (plantId === "bonsai") {
            px(ctx, 13 * u, 27 * u, 14 * u, 4 * u, "#8f5d3e");
            px(ctx, 12 * u, 26 * u, 16 * u, 2 * u, "#ad7450");
            px(ctx, 19 * u, 21 * u, 4 * u, 6 * u, "#6e472d");
            px(ctx, 16 * u, 18 * u, 5 * u, 4 * u, "#6e472d");
            px(ctx, 19 * u, 14 * u, 4 * u, 5 * u, "#6e472d");
            px(ctx, (8 + sway) * u, 17 * u, 10 * u, 4 * u, "#2b6e39");
            px(ctx, (10 + sway) * u, 16 * u, 7 * u, 2 * u, "#5fb562");
            px(ctx, (13 + sway) * u, 10 * u, 14 * u, 5 * u, "#378544");
            px(ctx, (15 + sway) * u, 9 * u, 10 * u, 2 * u, "#78cc70");
            px(ctx, (22 + sway) * u, 16 * u, 10 * u, 4 * u, "#2b6e39");
            px(ctx, (24 + sway) * u, 15 * u, 7 * u, 2 * u, "#5fb562");
        } else if (plantId === "sakura") {
            px(ctx, 18 * u, 20 * u, 4 * u, 11 * u, "#5e3a2d");
            px(ctx, 17 * u, 28 * u, 6 * u, 3 * u, "#5e3a2d");
            px(ctx, 13 * u, 18 * u, 6 * u, 2 * u, "#5e3a2d");
            px(ctx, 21 * u, 17 * u, 6 * u, 2 * u, "#5e3a2d");
            px(ctx, (8 + sway) * u, 12 * u, 24 * u, 8 * u, "#e3819c");
            px(ctx, (11 + sway) * u, 8 * u, 18 * u, 10 * u, "#f5a2b8");
            px(ctx, (14 + sway) * u, 7 * u, 12 * u, 5 * u, "#ffd4e0");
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
        } else if (plantId === "lotus") {
            px(ctx, 8 * u, 27 * u, 10 * u, 4 * u, "#448c4d");
            px(ctx, 10 * u, 28 * u, 6 * u, 2 * u, "#66b368");
            px(ctx, 23 * u, 28 * u, 9 * u, 3 * u, "#448c4d");
            px(ctx, 16 * u, 29 * u, 8 * u, 3 * u, "#55a15a");
            px(ctx, 14 * u, 22 * u, 1 * u, 6 * u, "#387042");
            px(ctx, (13 + sway) * u, 19 * u, 3 * u, 4 * u, "#f099b0");
            px(ctx, 21 * u, 21 * u, 2 * u, 8 * u, "#387042");
            px(ctx, (16 + sway) * u, 17 * u, 12 * u, 5 * u, "#e884a0");
            px(ctx, (18 + sway) * u, 14 * u, 8 * u, 6 * u, "#f7aec2");
            px(ctx, (20 + sway) * u, 12 * u, 4 * u, 5 * u, "#ffe0ea");
            px(ctx, (21 + sway) * u, 16 * u, 2 * u, 2 * u, "#f7d979");
        } else if (plantId === "bamboo") {
            [[13, 10], [19, 8], [25, 11]].forEach(([bx, by], idx) => {
                px(ctx, bx * u, by * u, 3 * u, (31 - by) * u, idx === 1 ? "#6cb054" : "#51913e");
                for (let ny = by + 4; ny < 30; ny += 5) {
                    px(ctx, bx * u, ny * u, 3 * u, 1 * u, "#b5e899");
                }
            });
            [[8, 12], [15, 9], [23, 10], [27, 14], [10, 18], [26, 20]].forEach(([lx, ly]) => {
                px(ctx, (lx + sway) * u, ly * u, 5 * u, 2 * u, "#78bd5e");
                px(ctx, (lx + 1 + sway) * u, (ly - 1) * u, 3 * u, 1 * u, "#a4db88");
            });
        } else if (plantId === "maple") {
            px(ctx, 18 * u, 20 * u, 4 * u, 11 * u, "#593524");
            px(ctx, 14 * u, 19 * u, 5 * u, 2 * u, "#593524");
            px(ctx, 21 * u, 18 * u, 5 * u, 2 * u, "#593524");
            px(ctx, (8 + sway) * u, 12 * u, 24 * u, 9 * u, "#b83b22");
            px(ctx, (10 + sway) * u, 8 * u, 20 * u, 9 * u, "#d95b30");
            px(ctx, (13 + sway) * u, 7 * u, 14 * u, 5 * u, "#f28e3d");
            px(ctx, (16 + sway) * u, 9 * u, 6 * u, 3 * u, "#f7bc54");
            const ly = 20 + ((t * 3.5) % 10);
            px(ctx, (12 + Math.sin(t * 2) * 2) * u, ly * u, 2 * u, 1 * u, "#f28e3d");
        } else if (plantId === "willow") {
            px(ctx, 17 * u, 18 * u, 6 * u, 13 * u, "#614734");
            px(ctx, (7 + sway) * u, 10 * u, 26 * u, 7 * u, "#3c7a57");
            px(ctx, (10 + sway) * u, 7 * u, 20 * u, 6 * u, "#569c74");
            [8, 12, 16, 22, 26, 30].forEach((vx, i) => {
                const len = i % 2 === 0 ? 11 : 9;
                px(ctx, (vx + sway) * u, 16 * u, 2 * u, len * u, i % 2 === 0 ? "#6ab388" : "#88cca2");
            });
        } else if (plantId === "sunflower") {
            px(ctx, 19 * u, 17 * u, 3 * u, 14 * u, "#3c7d38");
            px(ctx, 13 * u, 23 * u, 6 * u, 3 * u, "#549e4b");
            px(ctx, 22 * u, 21 * u, 6 * u, 3 * u, "#549e4b");
            px(ctx, (13 + sway) * u, 7 * u, 14 * u, 12 * u, "#f2b82e");
            px(ctx, (11 + sway) * u, 9 * u, 18 * u, 8 * u, "#ffd659");
            px(ctx, (16 + sway) * u, 10 * u, 8 * u, 6 * u, "#5e3719");
            px(ctx, (18 + sway) * u, 11 * u, 4 * u, 4 * u, "#7d4b24");
        } else {
            px(ctx, 17 * u, 12 * u, 6 * u, 19 * u, "#357a4f");
            px(ctx, 19 * u, 13 * u, 2 * u, 17 * u, "#4fa36b");
            px(ctx, 11 * u, 20 * u, 6 * u, 3 * u, "#357a4f");
            px(ctx, 11 * u, 14 * u, 3 * u, 7 * u, "#449460");
            px(ctx, 23 * u, 18 * u, 6 * u, 3 * u, "#357a4f");
            px(ctx, 26 * u, 13 * u, 3 * u, 6 * u, "#449460");
            // Desert blossom on top
            px(ctx, (18 + sway) * u, 9 * u, 4 * u, 3 * u, "#f06e8c");
            px(ctx, (19 + sway) * u, 8 * u, 2 * u, 2 * u, "#ffd166");
        }

        if (Math.sin(t * 4) > 0.35) {
            px(ctx, 11 * u, 10 * u, 1.5 * u, 1.5 * u, "#fff6c2");
            px(ctx, 28 * u, 12 * u, 1.5 * u, 1.5 * u, "#fff6c2");
        }
        ctx.restore();
    }

    // ==========================================
    // dt-SYNCED 60-90FPS GLITTERING BOX BREATHING CANVAS
    // ==========================================
    const boxCanvas = document.getElementById("zen-box-canvas");
    const boxCtx = boxCanvas ? boxCanvas.getContext("2d") : null;
    const boxPhaseEl = document.getElementById("zen-box-phase");
    const boxCountEl = document.getElementById("zen-box-count");

    const trailParticles = [];
    const burstSparks = [];
    let emitAccum = 0;

    const starGlints = Array.from({ length: 22 }, (_, i) => ({
        angle: (Math.PI * 2 * i) / 22,
        orbit: 0.62 + (i % 4) * 0.11,
        phase: i * 1.13,
        size: 3.2 + (i % 3) * 1.4,
        speed: (i % 2 === 0 ? 1 : -1) * (0.18 + (i % 3) * 0.06)
    }));

    function drawFourPointStar(ctx, x, y, r, col, alpha) {
        if (alpha <= 0.02 || r <= 0.5) return;
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.fillStyle = col;
        ctx.translate(x, y);
        ctx.beginPath();
        const inner = r * 0.28;
        for (let i = 0; i < 8; i++) {
            const rad = i % 2 === 0 ? r : inner;
            const a = (Math.PI * i) / 4;
            if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function spawnCornerBurst(x, y, accent) {
        for (let i = 0; i < 12; i++) {
            const a = (Math.PI * 2 * i) / 12 + (Math.random() * 0.25);
            const sp = 42 + Math.random() * 68;
            burstSparks.push({
                x, y,
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp,
                life: 1.0,
                size: i % 2 === 0 ? 5.2 : 3.6,
                col: i % 2 === 0 ? "#ffe99e" : accent
            });
        }
    }

    function renderBoxBreathing(nowMs, t, dt) {
        if (!boxCtx || timer.practice !== "breathing") return;
        const w = boxCanvas.width;
        const h = boxCanvas.height;
        const cs = getComputedStyle(document.documentElement);
        const accent = cs.getPropertyValue("--accent").trim() || "#c85a3a";
        const borderCol = cs.getPropertyValue("--border").trim() || "#485d50";
        const surf = cs.getPropertyValue("--surface").trim() || "#f5f8f3";
        const surf2 = cs.getPropertyValue("--surface-2").trim() || "#d8e1d4";

        boxCtx.clearRect(0, 0, w, h);

        const pad = 30;
        const side = w - pad * 2;
        const x0 = pad, y0 = pad, x1 = pad + side, y1 = pad + side;
        const cx = w / 2, cy = h / 2;

        boxCtx.strokeStyle = surf2;
        boxCtx.lineWidth = 7;
        boxCtx.strokeRect(x0, y0, side, side);

        const corners = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
        corners.forEach(([kx, ky]) => {
            boxCtx.fillStyle = borderCol;
            boxCtx.fillRect(kx - 4, ky - 4, 8, 8);
        });

        let phaseIdx = 0;
        let phaseFrac = 0;
        let lungFill = 0.56;
        let dotX = x0, dotY = y0;

        if (timer.running) {
            const elapsedSec = Math.max(0, (nowMs - (timer.breathBaseMs || nowMs)) / 1000);
            const cycleSec = elapsedSec % SECONDS_PER_BOX_CYCLE;
            phaseIdx = Math.floor(cycleSec / 4);
            phaseFrac = (cycleSec % 4) / 4;

            if (phaseIdx !== lastBreathPhaseIdx) {
                lastBreathPhaseIdx = phaseIdx;
                const [kx, ky] = corners[phaseIdx];
                spawnCornerBurst(kx, ky, accent);
                if (phaseIdx === 0) playZenCue("inhale");
                else if (phaseIdx === 2) playZenCue("exhale");
                else playZenCue("hold");
            }

            const countNum = Math.min(4, Math.floor(cycleSec % 4) + 1);
            const names = ["INHALE", "HOLD", "EXHALE", "HOLD"];
            if (boxPhaseEl) boxPhaseEl.textContent = names[phaseIdx];
            if (boxCountEl) boxCountEl.textContent = String(countNum);

            if (phaseIdx === 0) {
                dotX = x0 + side * phaseFrac; dotY = y0;
                lungFill = 0.56 + phaseFrac * 0.36;
            } else if (phaseIdx === 1) {
                dotX = x1; dotY = y0 + side * phaseFrac;
                lungFill = 0.92 + Math.sin(t * 5.2) * 0.015;
            } else if (phaseIdx === 2) {
                dotX = x1 - side * phaseFrac; dotY = y1;
                lungFill = 0.92 - phaseFrac * 0.36;
            } else {
                dotX = x0; dotY = y1 - side * phaseFrac;
                lungFill = 0.56 + Math.sin(t * 4.0) * 0.01;
            }

            emitAccum += dt * 48;
            while (emitAccum >= 1) {
                emitAccum -= 1;
                trailParticles.push({
                    x: dotX + (Math.random() - 0.5) * 6,
                    y: dotY + (Math.random() - 0.5) * 6,
                    vx: (Math.random() - 0.5) * 18,
                    vy: (Math.random() - 0.5) * 18,
                    life: 1.0,
                    size: Math.random() < 0.5 ? 4.2 : 2.8,
                    col: Math.random() < 0.5 ? "#ffe99e" : accent
                });
            }

            boxCtx.save();
            boxCtx.strokeStyle = accent;
            boxCtx.lineWidth = 7;
            boxCtx.lineCap = "square";
            boxCtx.shadowColor = accent;
            boxCtx.shadowBlur = 12;
            boxCtx.beginPath();
            boxCtx.moveTo(x0, y0);
            if (phaseIdx === 0) boxCtx.lineTo(dotX, dotY);
            else if (phaseIdx === 1) { boxCtx.lineTo(x1, y0); boxCtx.lineTo(dotX, dotY); }
            else if (phaseIdx === 2) { boxCtx.lineTo(x1, y0); boxCtx.lineTo(x1, y1); boxCtx.lineTo(dotX, dotY); }
            else { boxCtx.lineTo(x1, y0); boxCtx.lineTo(x1, y1); boxCtx.lineTo(x0, y1); boxCtx.lineTo(dotX, dotY); }
            boxCtx.stroke();
            boxCtx.restore();
        } else {
            lastBreathPhaseIdx = -1;
            if (boxPhaseEl) boxPhaseEl.textContent = timer.started ? "PAUSED" : "READY";
            if (boxCountEl) boxCountEl.textContent = "4";
        }

        const haloR = (side * 0.44) * lungFill;
        const grd = boxCtx.createRadialGradient(cx, cy, 42, cx, cy, Math.max(46, haloR * 1.15));
        grd.addColorStop(0, "rgba(255, 233, 158, 0.26)");
        grd.addColorStop(0.6, "rgba(255, 233, 158, 0.08)");
        grd.addColorStop(1, "rgba(255, 233, 158, 0)");
        boxCtx.fillStyle = grd;
        boxCtx.beginPath();
        boxCtx.arc(cx, cy, Math.max(46, haloR * 1.15), 0, Math.PI * 2);
        boxCtx.fill();

        const innerSide = (side - 18) * lungFill;
        const ix = (w - innerSide) / 2;
        const iy = (h - innerSide) / 2;
        boxCtx.save();
        boxCtx.globalAlpha = 0.14;
        boxCtx.fillStyle = accent;
        boxCtx.fillRect(ix, iy, innerSide, innerSide);
        boxCtx.globalAlpha = 0.72;
        boxCtx.strokeStyle = accent;
        boxCtx.lineWidth = 2;
        boxCtx.strokeRect(ix, iy, innerSide, innerSide);
        boxCtx.restore();

        starGlints.forEach((g) => {
            const twinkle = 0.22 + 0.78 * Math.abs(Math.sin(t * 2.8 + g.phase));
            let rNorm = g.orbit;
            if (timer.running) {
                if (phaseIdx === 0) rNorm = Math.max(0.56, g.orbit * (1.08 - phaseFrac * 0.20));
                else if (phaseIdx === 2) rNorm = Math.min(0.98, g.orbit * (0.86 + phaseFrac * 0.22));
            }
            const distPx = Math.max(50, side * 0.48 * rNorm);
            const ang = g.angle + t * g.speed;
            const gx = cx + Math.cos(ang) * distPx;
            const gy = cy + Math.sin(ang) * distPx;
            drawFourPointStar(boxCtx, gx, gy, g.size * (0.7 + twinkle * 0.45), g.phase % 2 > 1 ? "#ffe99e" : accent, twinkle * (timer.running ? 0.92 : 0.42));
        });

        boxCtx.save();
        boxCtx.fillStyle = surf;
        boxCtx.globalAlpha = 0.88;
        boxCtx.beginPath();
        boxCtx.arc(cx, cy, 43, 0, Math.PI * 2);
        boxCtx.fill();
        boxCtx.globalAlpha = 0.65;
        boxCtx.strokeStyle = accent;
        boxCtx.lineWidth = 2;
        boxCtx.beginPath();
        boxCtx.arc(cx, cy, 43, 0, Math.PI * 2);
        boxCtx.stroke();
        boxCtx.restore();

        for (let i = trailParticles.length - 1; i >= 0; i--) {
            const p = trailParticles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.life -= dt * 1.85;
            if (p.life <= 0) { trailParticles.splice(i, 1); continue; }
            drawFourPointStar(boxCtx, p.x, p.y, p.size * p.life, p.col, p.life);
        }

        for (let i = burstSparks.length - 1; i >= 0; i--) {
            const s = burstSparks[i];
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            s.vx *= Math.pow(0.25, dt);
            s.vy *= Math.pow(0.25, dt);
            s.life -= dt * 1.45;
            if (s.life <= 0) { burstSparks.splice(i, 1); continue; }
            drawFourPointStar(boxCtx, s.x, s.y, s.size * (0.5 + s.life * 0.6), s.col, s.life);
        }

        if (timer.running) {
            boxCtx.save();
            boxCtx.shadowColor = "#ffe99e";
            boxCtx.shadowBlur = 16;
            boxCtx.fillStyle = accent;
            boxCtx.beginPath();
            boxCtx.arc(dotX, dotY, 9, 0, Math.PI * 2);
            boxCtx.fill();
            boxCtx.fillStyle = "#fffbe6";
            boxCtx.beginPath();
            boxCtx.arc(dotX, dotY, 4, 0, Math.PI * 2);
            boxCtx.fill();
            boxCtx.restore();
        }
    }

    const treeCanvas = document.getElementById("zen-tree-canvas");
    const treeCtx = treeCanvas.getContext("2d");
    let lastRafTs = 0;

    function renderZenFrame(ts) {
        if (!lastRafTs) lastRafTs = ts;
        const dt = Math.min(0.05, Math.max(0.001, (ts - lastRafTs) / 1000));
        lastRafTs = ts;
        const t = ts / 1000;

        const frac = getProgressFraction();
        const isWitherPreview = Date.now() < lastPreviewWitherUntil && !timer.started;
        const stageIdx = timer.started ? getStageFromProgress(frac) : 0;

        treeCtx.clearRect(0, 0, treeCanvas.width, treeCanvas.height);
        drawPixelTree(treeCtx, zen.selectedPlant, stageIdx, t, isWitherPreview, treeCanvas.width);
        renderBoxBreathing(Date.now(), t, dt);

        requestAnimationFrame(renderZenFrame);
    }
    requestAnimationFrame(renderZenFrame);

    // ==========================================
    // TIMER CONTROLS & ZEN GARDEN LOGGING
    // ==========================================
    function startOrToggleZen() {
        if (!timer.running && window.FocusFlowEngine && typeof window.FocusFlowEngine.isRunning === "function" && window.FocusFlowEngine.isRunning()) {
            showBanner("STUDY TIMER ACTIVE", "Pause your Animated Study Timer first so both clocks don't run at once.");
            return;
        }

        if (!timer.started) {
            timer.started = true;
            timer.running = true;
            timer.remainingSec = getTotalTargetSec();
            timer.endTime = Date.now() + timer.remainingSec * 1000;
            timer.breathBaseMs = Date.now();
            lastBreathPhaseIdx = -1;
            lastSeenStageIdx = 0;
            isShowingGardenPeek = false;
            clearTimeout(flipReturnTimer);
            stopReturnBar();
            playZenCue("start");
        } else if (timer.running) {
            timer.remainingSec = getRemainingSec();
            timer.running = false;
            timer.endTime = null;
            playZenCue("click");
        } else {
            timer.running = true;
            timer.endTime = Date.now() + getRemainingSec() * 1000;
            timer.breathBaseMs = Date.now();
            lastBreathPhaseIdx = -1;
            playZenCue("click");
        }

        saveTimer();
        renderDialUI();
        renderSpeciesStrip();
    }

    function completeZenSession() {
        const totalSec = getTotalTargetSec();
        const minsRounded = Math.max(1, Math.round(totalSec / 60));
        const plantId = zen.selectedPlant;
        const tag = timer.practice === "breathing" ? "breathing" : "meditation";
        const cyclesDone = tag === "breathing" ? timer.cycles : null;
        const plantObj = PLANTS.find((p) => p.id === plantId) || PLANTS[0];
        const tagLabel = tag === "breathing" ? `Box Breathing • ${cyclesDone}× (${formatMinSec(totalSec)})` : `Meditation • ${timer.durationMins}m`;

        timer.running = false;
        timer.started = false;
        timer.endTime = null;
        timer.remainingSec = getTotalTargetSec();
        lastBreathPhaseIdx = -1;
        lastSeenStageIdx = 0;
        saveTimer();

        zen.trees.unshift({
            id: Date.now(),
            plantId,
            tag,
            cycles: cyclesDone,
            durationSec: totalSec,
            date: dateKey(),
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            minutes: minsRounded,
            status: "bloomed",
            stage: 3
        });
        zen.counts[plantId] = (Number(zen.counts[plantId]) || 0) + 1;
        saveZen();

        playZenCue("bloom");
        if (tag === "breathing") triggerGardenPeek("Full Bloom! Planted in Zen Garden.");
        showBanner("ZEN BLOOMED", `${plantObj.fullName} [${tagLabel}] planted in your Zen Garden.`);
        renderAll();
    }

    function giveUpZen() {
        if (!confirm("Leave this Zen session early? Your growing plant will wither in today's Zen Garden.")) return;
        const tag = timer.practice === "breathing" ? "breathing" : "meditation";
        const tagLabel = tag === "breathing" ? "Box Breathing" : "Meditation";

        zen.trees.unshift({
            id: Date.now(),
            plantId: zen.selectedPlant,
            tag,
            cycles: tag === "breathing" ? timer.cycles : null,
            durationSec: 0,
            date: dateKey(),
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            minutes: 0,
            status: "withered",
            stage: 0
        });
        lastPreviewWitherUntil = Date.now() + 3200;
        saveZen();

        timer.running = false;
        timer.started = false;
        timer.endTime = null;
        timer.remainingSec = getTotalTargetSec();
        lastBreathPhaseIdx = -1;
        lastSeenStageIdx = 0;
        saveTimer();

        playZenCue("wither");
        showBanner("PLANT WITHERED", `Ended ${tagLabel} early. A dry twig was placed in today's Zen Garden.`);
        renderAll();
    }

    // ==========================================
    // UNIFIED 20-TILE SOUNDSCAPE MIXER UI (sleep-audio.js)
    // ==========================================
    const soundEngine = window.FocusFlowSleepAudio;

    function renderMixesRow() {
        const row = document.getElementById("sleep-mixes-row");
        if (!row || !soundEngine) return;
        row.innerHTML = "";

        soundEngine.STARTER_MIXES.forEach((mix) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "sleep-mix-chip";
            btn.textContent = mix.name;
            btn.addEventListener("click", () => {
                soundEngine.applyMix(mix.layers);
                renderSoundscapeUI();
            });
            row.appendChild(btn);
        });

        zen.savedMixes.forEach((mix, idx) => {
            const wrap = document.createElement("span");
            wrap.className = "sleep-mix-custom-wrap";
            wrap.innerHTML = `
                <button type="button" class="sleep-mix-chip is-saved">${mix.name}</button>
                <button type="button" class="sleep-mix-del" title="Delete saved mix" aria-label="Delete ${mix.name}">✕</button>
            `;
            wrap.querySelector(".sleep-mix-chip").addEventListener("click", () => {
                soundEngine.applyMix(mix.layers);
                renderSoundscapeUI();
            });
            wrap.querySelector(".sleep-mix-del").addEventListener("click", () => {
                zen.savedMixes.splice(idx, 1);
                saveZen();
                renderMixesRow();
            });
            row.appendChild(wrap);
        });
    }

    function renderSoundGroups() {
        const container = document.getElementById("sleep-groups-container");
        if (!container || !soundEngine) return;
        const snap = soundEngine.getSnapshot();
        container.innerHTML = "";

        soundEngine.GROUPS.forEach((grp) => {
            const sec = document.createElement("div");
            sec.className = "sleep-group-block";
            const noteHTML = grp.note ? `<span class="sleep-group-note">${grp.note}</span>` : "";
            sec.innerHTML = `<div class="sleep-group-head"><span class="sleep-group-title">${grp.title}</span>${noteHTML}</div><div class="sleep-tile-grid"></div>`;
            const grid = sec.querySelector(".sleep-tile-grid");

            grp.tiles.forEach((tile) => {
                const isActive = Object.prototype.hasOwnProperty.call(snap.layers, tile.id);
                const curVol = isActive ? Math.round(snap.layers[tile.id] * 100) : Math.round(tile.defVol * 100);

                const card = document.createElement("div");
                card.className = `sleep-tile ${isActive ? "is-active" : ""}`;
                card.innerHTML = `
                    <button type="button" class="sleep-tile-btn" aria-pressed="${isActive}">
                        <span class="sleep-tile-icon" aria-hidden="true">${tile.icon}</span>
                        <span class="sleep-tile-name">${tile.name}</span>
                    </button>
                    <div class="sleep-tile-slider-wrap ${isActive ? "" : "hidden"}">
                        <input type="range" class="sleep-tile-vol" min="5" max="100" value="${curVol}" aria-label="${tile.name} volume">
                    </div>
                `;

                card.querySelector(".sleep-tile-btn").addEventListener("click", () => {
                    soundEngine.toggleTile(tile.id);
                    renderSoundscapeUI();
                });

                card.querySelector(".sleep-tile-vol").addEventListener("input", (e) => {
                    soundEngine.setTileVolume(tile.id, Number(e.target.value) / 100);
                });

                grid.appendChild(card);
            });

            container.appendChild(sec);
        });
    }

    function updateAudioTimerReadout() {
        const el = document.getElementById("sleep-timer-readout");
        if (!el) return;
        if (!audioFadeEndTime || audioFadeMins === 0) {
            el.textContent = "No Timer (∞)";
            return;
        }
        const remSec = Math.max(0, Math.ceil((audioFadeEndTime - Date.now()) / 1000));
        if (remSec <= 30 && remSec > 0) {
            el.textContent = `Fading out • ${remSec}s`;
        } else {
            el.textContent = `Stops in ${pad2(Math.floor(remSec / 60))}:${pad2(remSec % 60)}`;
        }
    }

    function renderSoundscapeUI() {
        if (!soundEngine) return;
        const snap = soundEngine.getSnapshot();

        // Update Music button badge on main screen
        const musicBtn = document.getElementById("btn-open-music");
        const musicBadge = document.getElementById("zen-music-badge");
        const isPlayingAny = snap.activeCount > 0 && !snap.isPaused;
        if (musicBtn) musicBtn.classList.toggle("has-active", isPlayingAny);
        if (musicBadge) {
            musicBadge.classList.toggle("hidden", snap.activeCount === 0);
            musicBadge.textContent = snap.isPaused ? "❚❚" : String(snap.activeCount);
        }

        const playBtn = document.getElementById("btn-sleep-playpause");
        const saveBtn = document.getElementById("btn-sleep-save-mix");
        const clearBtn = document.getElementById("btn-sleep-clear");

        if (playBtn) {
            playBtn.disabled = snap.activeCount === 0;
            playBtn.textContent = snap.activeCount === 0 ? "Tap Sounds Below" : (snap.isPaused ? "Resume Mix" : "Pause Mix");
        }
        if (saveBtn) saveBtn.disabled = snap.activeCount === 0;
        if (clearBtn) clearBtn.disabled = snap.activeCount === 0;

        const mVol = Math.round(snap.masterVolume * 100);
        const mSlider = document.getElementById("sleep-master-vol");
        const mPct = document.getElementById("sleep-master-pct");
        if (mSlider) mSlider.value = String(mVol);
        if (mPct) mPct.textContent = `${mVol}%`;

        const activeStrip = document.getElementById("sleep-active-strip");
        if (activeStrip) {
            const keys = Object.keys(snap.layers);
            activeStrip.classList.toggle("hidden", keys.length === 0);
            if (keys.length) {
                activeStrip.innerHTML = `<span class="hb-swatch-label">NOW PLAYING:</span> ` + keys.map((id) => {
                    const tObj = soundEngine.TILE_MAP[id];
                    return `<span class="garden-stage-tag">${tObj ? `${tObj.icon} ${tObj.name}` : id}</span>`;
                }).join(" ");
            }
        }

        renderMixesRow();
        renderSoundGroups();
        updateAudioTimerReadout();
    }

    // ==========================================
    // MAIN ZEN DIAL UI RENDERER
    // ==========================================
    function renderDialUI() {
        const isBreathing = timer.practice === "breathing";
        const activePlant = PLANTS.find((p) => p.id === zen.selectedPlant) || PLANTS[0];

        const plantDot = document.getElementById("zen-active-plant-dot");
        const plantName = document.getElementById("zen-active-plant-name");
        if (plantDot) plantDot.style.background = activePlant.swatch;
        if (plantName) plantName.textContent = activePlant.fullName;

        document.querySelectorAll(".zen-practice-btn").forEach((b) => {
            const act = b.getAttribute("data-practice") === timer.practice;
            b.classList.toggle("active", act);
            b.setAttribute("aria-selected", String(act));
            b.disabled = timer.started && !act;
        });

        const frac = getProgressFraction();
        const stageIdx = timer.started ? getStageFromProgress(frac) : 0;

        if (isBreathing && timer.running && stageIdx > lastSeenStageIdx) {
            lastSeenStageIdx = stageIdx;
            triggerGardenPeek(`Evolved to ${STAGE_NAMES[stageIdx]}!`);
        }

        const totalSec = getTotalTargetSec();
        const rem = timer.started ? getRemainingSec() : totalSec;

        const ringEl = document.getElementById("zen-ring-fill");
        if (ringEl) ringEl.style.strokeDashoffset = String((RING_CIRC * (1 - frac)).toFixed(2));

        const stagePill = document.getElementById("zen-stage-pill");
        if (stagePill) stagePill.textContent = `Stage ${stageIdx + 1} • ${STAGE_NAMES[stageIdx]}`;

        const clockEl = document.getElementById("zen-clock-display");
        if (clockEl) clockEl.textContent = `${pad2(Math.floor(rem / 60))}:${pad2(rem % 60)}`;

        const cyclePill = document.getElementById("zen-cycle-pill");
        if (cyclePill) {
            cyclePill.classList.toggle("hidden", !isBreathing);
            if (isBreathing) {
                const elapsed = Math.max(0, totalSec - rem);
                const curCycle = timer.started ? Math.min(timer.cycles, Math.floor(elapsed / SECONDS_PER_BOX_CYCLE) + 1) : 0;
                cyclePill.textContent = `CYCLE ${curCycle} / ${timer.cycles}`;
            }
        }

        const subEl = document.getElementById("zen-session-sub");
        if (subEl) {
            subEl.textContent = isBreathing
                ? `Complete ${timer.cycles} full boxes (${formatMinSec(totalSec)}) as your plant blooms.`
                : "Sit comfortably, soften your focus, and let your seed bloom.";
        }

        document.getElementById("zen-flip-bar")?.classList.toggle("hidden", !isBreathing);
        applyFlipCardFace();

        document.getElementById("zen-med-controls")?.classList.toggle("hidden", timer.started || isBreathing);
        document.getElementById("zen-box-controls")?.classList.toggle("hidden", timer.started || !isBreathing);

        document.querySelectorAll(".zen-dur-btn").forEach((b) => {
            b.classList.toggle("active", parseInt(b.getAttribute("data-mins"), 10) === timer.durationMins);
        });
        const medSlider = document.getElementById("zen-dur-slider");
        if (medSlider) medSlider.value = String(timer.durationMins);

        document.querySelectorAll(".zen-cycle-btn").forEach((b) => {
            b.classList.toggle("active", parseInt(b.getAttribute("data-cycles"), 10) === timer.cycles);
        });
        const cycSlider = document.getElementById("zen-cycle-slider");
        if (cycSlider) cycSlider.value = String(timer.cycles);
        const cycDurLbl = document.getElementById("zen-cycle-duration-label");
        if (cycDurLbl) cycDurLbl.textContent = `${timer.cycles} cycles = ${formatMinSec(timer.cycles * SECONDS_PER_BOX_CYCLE)} (1 cycle = 16s box)`;

        const primaryBtn = document.getElementById("btn-zen-primary");
        if (primaryBtn) {
            if (!timer.started) primaryBtn.textContent = isBreathing ? "Plant & Breathe" : "Plant & Meditate";
            else primaryBtn.textContent = timer.running ? "Pause" : "Resume";
        }
        document.getElementById("btn-zen-giveup")?.classList.toggle("hidden", !timer.started);

        // Update Garden badge with total bloomed trees
        const totalBloomed = Object.values(zen.counts).reduce((s, n) => s + (Number(n) || 0), 0);
        const gBadge = document.getElementById("zen-garden-badge");
        if (gBadge) {
            gBadge.classList.toggle("hidden", totalBloomed === 0);
            gBadge.textContent = String(totalBloomed);
        }
    }

    function renderSpeciesStrip() {
        const strip = document.getElementById("zen-species-strip");
        if (!strip) return;
        strip.innerHTML = "";
        PLANTS.forEach((p) => {
            const count = Number(zen.counts[p.id]) || 0;
            const isSel = zen.selectedPlant === p.id;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `zen-tree-card-btn ${isSel ? "active" : ""}`;
            btn.disabled = timer.started;
            btn.setAttribute("role", "radio");
            btn.setAttribute("aria-checked", String(isSel));

            const thumb = document.createElement("canvas");
            thumb.width = 64;
            thumb.height = 64;
            thumb.className = "zen-tree-thumb";
            drawPixelTree(thumb.getContext("2d"), p.id, 3, 0.4, false, 64);

            const nameSpan = document.createElement("span");
            nameSpan.className = "gd-species-name";
            nameSpan.textContent = p.name;

            const countSpan = document.createElement("span");
            countSpan.className = "gd-species-count";
            countSpan.textContent = `×${count}`;

            btn.appendChild(thumb);
            btn.appendChild(nameSpan);
            btn.appendChild(countSpan);

            btn.addEventListener("click", () => {
                if (timer.started) return;
                playZenCue("click");
                zen.selectedPlant = p.id;
                saveZen();
                renderDialUI();
                renderSpeciesStrip();
                closeAllModals();
            });
            strip.appendChild(btn);
        });
    }

    function renderTodayArticle() {
        if (!window.FocusFlowArticles || typeof window.FocusFlowArticles.getTodayArticle !== "function") return;
        const info = window.FocusFlowArticles.getTodayArticle();
        const art = info.article;

        document.getElementById("zen-article-date").textContent = info.dateBadge;
        document.getElementById("zen-article-day").textContent = `DAY ${info.dayNumber} / ${info.totalDays}`;
        document.getElementById("zen-article-tag").textContent = art.tag;
        document.getElementById("zen-article-source").textContent = art.source || "";
        document.getElementById("zen-article-title").textContent = art.title;
        document.getElementById("zen-article-body").innerHTML = art.body.map((p) => `<p>${p}</p>`).join("");
        document.getElementById("zen-article-takeaway").textContent = `“${art.takeaway}”`;
    }

    function filterZenTrees() {
        const today = dateKey();
        let list = zen.trees;
        if (zen.plotRange === "today") {
            list = list.filter((tr) => tr.date === today);
        } else if (zen.plotRange === "week") {
            const valid = new Set();
            for (let i = 0; i < 7; i++) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                valid.add(dateKey(d));
            }
            list = list.filter((tr) => valid.has(tr.date));
        } else {
            list = list.slice(0, 48);
        }
        if (zen.plotTag !== "all") {
            list = list.filter((tr) => tr.tag === zen.plotTag);
        }
        return list;
    }

    function renderZenGardenPlot() {
        const grid = document.getElementById("zen-meadow-grid");
        const sumEl = document.getElementById("zen-plot-summary");
        const minsEl = document.getElementById("zen-plot-mins");
        const inspEl = document.getElementById("zen-tree-inspector");
        if (!grid) return;

        document.querySelectorAll("#zen-plot-ranges .todo-mini-filter").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-plot-range") === zen.plotRange);
        });
        document.querySelectorAll("#zen-plot-tags .todo-mini-filter").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-plot-tag") === zen.plotTag);
        });

        const list = filterZenTrees();
        const bloomed = list.filter((x) => x.status !== "withered").length;
        const withered = list.filter((x) => x.status === "withered").length;
        const totalMins = list.reduce((s, x) => s + (Number(x.minutes) || 0), 0);
        const rangeWord = zen.plotRange === "today" ? "today" : (zen.plotRange === "week" ? "this week" : "all time");

        if (sumEl) {
            sumEl.textContent = `${bloomed} bloomed${withered > 0 ? ` • ${withered} withered` : ""} (${rangeWord})`;
        }
        if (minsEl) minsEl.textContent = `${totalMins}m calm`;

        if (!list.length) {
            grid.innerHTML = `<div class="gd-meadow-empty">Complete a Meditation or Box Breathing session to populate your Zen Garden.</div>`;
            return;
        }

        grid.innerHTML = "";
        list.forEach((tr) => {
            const tagShort = tr.tag === "breathing" ? (tr.cycles ? `BOX ${tr.cycles}×` : "BOX") : "MED";
            const cell = document.createElement("button");
            cell.type = "button";
            cell.className = `gd-plot-cell zen-plot-cell ${tr.status === "withered" ? "is-withered" : ""}`;

            const mini = document.createElement("canvas");
            mini.width = 64;
            mini.height = 64;
            mini.className = "gd-plot-sprite";
            drawPixelTree(mini.getContext("2d"), tr.plantId, tr.stage ?? 3, 0.5, tr.status === "withered", 64);

            const badge = document.createElement("span");
            badge.className = `zen-cell-tag tag-${tr.tag || "meditation"}`;
            badge.textContent = tagShort;

            cell.appendChild(mini);
            cell.appendChild(badge);

            cell.addEventListener("click", () => {
                playZenCue("click");
                const pObj = PLANTS.find((p) => p.id === tr.plantId) || PLANTS[0];
                const detail = tr.tag === "breathing"
                    ? `Box Breathing${tr.cycles ? ` • ${tr.cycles} cycles` : ""} (${tr.durationSec ? formatMinSec(tr.durationSec) : `${tr.minutes}m`})`
                    : `Meditation • ${tr.minutes}m`;
                if (inspEl) {
                    inspEl.textContent = tr.status === "withered"
                        ? `Withered ${pObj.name} [${tr.tag === "breathing" ? "Box Breathing" : "Meditation"}] • ${tr.date} ${tr.time || ""}`
                        : `${pObj.fullName} [${detail}] • ${tr.date} ${tr.time || ""}`;
                }
            });
            grid.appendChild(cell);
        });
    }

    function renderAll() {
        renderDialUI();
        renderSoundscapeUI();
        renderSpeciesStrip();
        renderTodayArticle();
        renderZenGardenPlot();
    }

    // Live Cloud Sync Pull Listener
    if (window.FocusFlowCloud && typeof window.FocusFlowCloud.onSynced === "function") {
        window.FocusFlowCloud.onSynced((data) => {
            if (data && data.zen_state && typeof data.zen_state === "object" && Object.keys(data.zen_state).length > 0) {
                zen = normalizeZenState(data.zen_state);
                renderAll();
            }
        });
    }

    // ==========================================
    // EVENT WIRING
    // ==========================================
    document.querySelectorAll(".zen-practice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (timer.started) return;
            playZenCue("click");
            const nextMode = btn.getAttribute("data-practice");
            if (!["meditation", "breathing"].includes(nextMode)) return;
            timer.practice = nextMode;
            isShowingGardenPeek = false;
            clearTimeout(flipReturnTimer);
            stopReturnBar();
            timer.remainingSec = getTotalTargetSec();
            saveTimer();
            renderDialUI();
        });
    });

    document.getElementById("btn-zen-flip")?.addEventListener("click", toggleManualFlip);
    document.getElementById("zen-flip-scene")?.addEventListener("click", (e) => {
        if (timer.practice !== "breathing") return;
        if (e.target.closest("button")) return;
        toggleManualFlip();
    });

    document.querySelectorAll(".zen-dur-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (timer.started) return;
            playZenCue("click");
            timer.durationMins = parseInt(btn.getAttribute("data-mins"), 10) || 10;
            timer.remainingSec = getTotalTargetSec();
            saveTimer();
            renderDialUI();
        });
    });

    document.getElementById("zen-dur-slider")?.addEventListener("input", (e) => {
        if (timer.started) return;
        timer.durationMins = Math.min(60, Math.max(3, parseInt(e.target.value, 10) || 10));
        timer.remainingSec = getTotalTargetSec();
        saveTimer();
        renderDialUI();
    });

    document.querySelectorAll(".zen-cycle-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (timer.started) return;
            playZenCue("click");
            timer.cycles = Math.min(20, Math.max(5, parseInt(btn.getAttribute("data-cycles"), 10) || 10));
            timer.remainingSec = getTotalTargetSec();
            saveTimer();
            renderDialUI();
        });
    });

    document.getElementById("zen-cycle-slider")?.addEventListener("input", (e) => {
        if (timer.started) return;
        timer.cycles = Math.min(20, Math.max(5, parseInt(e.target.value, 10) || 10));
        timer.remainingSec = getTotalTargetSec();
        saveTimer();
        renderDialUI();
    });

    document.getElementById("btn-zen-primary")?.addEventListener("click", startOrToggleZen);
    document.getElementById("btn-zen-giveup")?.addEventListener("click", giveUpZen);

    document.getElementById("btn-sleep-playpause")?.addEventListener("click", () => {
        if (!soundEngine) return;
        const snap = soundEngine.getSnapshot();
        soundEngine.setPaused(!snap.isPaused);
        renderSoundscapeUI();
    });

    document.getElementById("btn-sleep-clear")?.addEventListener("click", () => {
        if (!soundEngine) return;
        soundEngine.clearAll(0.35);
        audioFadeMins = 0;
        audioFadeEndTime = null;
        document.querySelectorAll(".sleep-tm-btn").forEach((b) =>
            b.classList.toggle("active", b.getAttribute("data-sleep-mins") === "0")
        );
        renderSoundscapeUI();
    });

    document.getElementById("btn-sleep-save-mix")?.addEventListener("click", () => {
        if (!soundEngine) return;
        const snap = soundEngine.getSnapshot();
        if (snap.activeCount === 0) return;
        const name = (prompt("Name your custom soundscape mix (e.g. Rainy Focus):", "My Zen Mix") || "").trim().slice(0, 26);
        if (!name) return;
        zen.savedMixes.unshift({ id: Date.now(), name, layers: snap.layers });
        if (zen.savedMixes.length > 8) zen.savedMixes.pop();
        saveZen();
        renderMixesRow();
        showBanner("MIX SAVED", `Saved "${name}" to your One-Tap Mixes.`);
    });

    document.getElementById("sleep-master-vol")?.addEventListener("input", (e) => {
        if (!soundEngine) return;
        const pct = Number(e.target.value);
        soundEngine.setMasterVolume(pct / 100);
        const pctEl = document.getElementById("sleep-master-pct");
        if (pctEl) pctEl.textContent = `${pct}%`;
    });

    document.querySelectorAll(".sleep-tm-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const mins = parseInt(btn.getAttribute("data-sleep-mins"), 10) || 0;
            audioFadeMins = mins;
            audioFadeEndTime = mins > 0 ? Date.now() + mins * 60000 : null;
            if (soundEngine) soundEngine.setFadeMultiplier(1.0);
            document.querySelectorAll(".sleep-tm-btn").forEach((b) => b.classList.toggle("active", b === btn));
            updateAudioTimerReadout();
        });
    });

    document.querySelectorAll("#zen-plot-ranges .todo-mini-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            playZenCue("click");
            zen.plotRange = btn.getAttribute("data-plot-range") || "today";
            saveZen();
            renderZenGardenPlot();
        });
    });

    document.querySelectorAll("#zen-plot-tags .todo-mini-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            playZenCue("click");
            zen.plotTag = btn.getAttribute("data-plot-tag") || "all";
            saveZen();
            renderZenGardenPlot();
        });
    });

    document.getElementById("btn-zen-banner-close")?.addEventListener("click", () => {
        document.getElementById("zen-banner")?.classList.add("hidden");
    });

    setInterval(() => {
        if (timer.running && timer.endTime && Date.now() >= timer.endTime) {
            completeZenSession();
            return;
        }
        if (timer.running) renderDialUI();

        if (audioFadeEndTime && soundEngine) {
            const remMs = audioFadeEndTime - Date.now();
            if (remMs <= 0) {
                soundEngine.clearAll(0.4);
                audioFadeEndTime = null;
                audioFadeMins = 0;
                document.querySelectorAll(".sleep-tm-btn").forEach((b) =>
                    b.classList.toggle("active", b.getAttribute("data-sleep-mins") === "0")
                );
                renderSoundscapeUI();
                showBanner("AUDIO FADED OUT", "Your soundscape faded out peacefully.");
            } else {
                if (remMs <= 30000) {
                    soundEngine.setFadeMultiplier(Math.max(0.02, remMs / 30000));
                }
                updateAudioTimerReadout();
            }
        }
    }, 500);

    if (timer.running && timer.endTime && Date.now() >= timer.endTime) {
        completeZenSession();
    }

    renderAll();
})();
