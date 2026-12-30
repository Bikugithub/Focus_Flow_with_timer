// ==========================================
// FOCUSFLOW GARDEN SPACE ENGINE (zen.js — v58)
// 12 Pixel-Art Tree Species • Continuous Growth Terrarium • 10-Tree Living Grove
// Garden Space Audio Studio: Featured Mindfulness (Breathing, Meditation) + 4 Other Experiences
// 10 Curated Presets • Optional Minimal Visual Breathing Guide • Independent Mixer Controls
// Stale Tree Inspector Auto-Reset on Filter / Page Switch
// ==========================================
(function () {
    if (!document.getElementById("zen-dial-card")) return;

    const PLANTS = [
        { id: "clover",    name: "Clover",    fullName: "Sage Clover",    swatch: "#5fa366" },
        { id: "bonsai",    name: "Bonsai",    fullName: "Mocha Bonsai",   swatch: "#2f7d44" },
        { id: "sakura",    name: "Sakura",    fullName: "Sakura Tree",    swatch: "#e88da6" },
        { id: "pine",      name: "Pine",      fullName: "Alpine Pine",    swatch: "#2b6e5c" },
        { id: "lotus",     name: "Lotus",     fullName: "Moonlit Lotus",  swatch: "#6ca6d9" },
        { id: "maple",     name: "Maple",     fullName: "Crimson Maple",  swatch: "#d94b38" },
        { id: "willow",    name: "Willow",    fullName: "Weeping Willow", swatch: "#6eb87a" },
        { id: "bamboo",    name: "Bamboo",    fullName: "Jade Bamboo",    swatch: "#4da65a" },
        { id: "ginkgo",    name: "Ginkgo",    fullName: "Golden Ginkgo",  swatch: "#e8b93c" },
        { id: "wisteria",  name: "Wisteria",  fullName: "Violet Wisteria",swatch: "#9b72cf" },
        { id: "banyan",    name: "Banyan",    fullName: "Sacred Banyan",  swatch: "#3b7a48" },
        { id: "starlight", name: "Astral",    fullName: "Astral Crystal", swatch: "#4ce8ff" }
    ];

    const DEFAULT_COUNTS = PLANTS.reduce((acc, p) => { acc[p.id] = 0; return acc; }, {});
    const STAGE_NAMES = ["Seed", "Sprout", "Sapling", "Full Bloom"];
    const RING_CIRC = 2 * Math.PI * 108;
    const SECONDS_PER_BOX_CYCLE = 16;
    const AUTO_RETURN_MS = 3500;
    const GROVE_PAGE_SIZE = 10;

    // Optional silent visual breathing guide rhythms
    const GUIDE_RHYTHMS = {
        "4-4":     [{ label: "INHALE", sec: 4, scale: 1.75 }, { label: "EXHALE", sec: 4, scale: 0.92 }],
        "4-6":     [{ label: "INHALE", sec: 4, scale: 1.75 }, { label: "EXHALE", sec: 6, scale: 0.92 }],
        "4-4-4-4": [
            { label: "INHALE", sec: 4, scale: 1.75 },
            { label: "HOLD",   sec: 4, scale: 1.75 },
            { label: "EXHALE", sec: 4, scale: 0.92 },
            { label: "HOLD",   sec: 4, scale: 0.92 }
        ]
    };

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

    function normalizeZenState(raw) {
        const z = Object.assign({
            selectedPlant: "pine",
            volume: 0.80,
            smoothRepeat: true,
            counts: Object.assign({}, DEFAULT_COUNTS),
            trees: [],
            plotRange: "all",
            plotTag: "all",
            hideWithered: false,
            savedMixes: []
        }, raw || {});

        if (!PLANTS.some((p) => p.id === z.selectedPlant)) z.selectedPlant = "pine";
        if (typeof z.volume !== "number" || isNaN(z.volume)) z.volume = 0.80;
        z.smoothRepeat = z.smoothRepeat !== false;
        z.counts = Object.assign({}, DEFAULT_COUNTS, (z.counts && typeof z.counts === "object") ? z.counts : {});
        if (!Array.isArray(z.trees)) z.trees = [];
        if (!Array.isArray(z.savedMixes)) z.savedMixes = [];
        z.hideWithered = Boolean(z.hideWithered);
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

    if (timer.practice !== "meditation" && timer.practice !== "breathing") timer.practice = "meditation";
    timer.cycles = Math.min(20, Math.max(5, parseInt(timer.cycles, 10) || 10));
    timer.durationMins = Math.min(60, Math.max(3, parseInt(timer.durationMins, 10) || 10));

    let bannerTimer = null;
    let lastPreviewWitherUntil = 0;
    let lastBreathPhaseIdx = -1;
    let isShowingGardenPeek = false;
    let flipReturnTimer = null;
    let lastSeenStageIdx = 0;
    let grovePage = 0;
    let inspectedTreeId = null;

    // Garden Space Audio Studio state
    let selectedCategoryFilter = "all";
    let sessionFadeMins = 0;
    let sessionFadeEndAt = null;
    let breathGuideRhythm = "off";
    let breathGuideStartedAt = 0;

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
        if (timer.running && timer.endTime) {
            const remMs = Math.max(0, timer.endTime - Date.now());
            return Math.min(1, Math.max(0, (full * 1000 - remMs) / (full * 1000)));
        }
        return Math.min(1, Math.max(0, (full - getRemainingSec()) / full));
    }

    function getStageFromProgress(frac) {
        if (frac >= 0.90) return 3;
        if (frac >= 0.55) return 2;
        if (frac >= 0.25) return 1;
        return 0;
    }

    // ==========================================
    // 1. LIGHTWEIGHT CHIME CUES (START / BREATH / BLOOM)
    // ==========================================
    let cueCtx = null;

    function getCueAudio() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!cueCtx) {
            try { cueCtx = new AC({ latencyHint: "interactive" }); } catch (e) { cueCtx = new AC(); }
        }
        if (cueCtx.state === "suspended") cueCtx.resume().catch(() => {});
        return cueCtx;
    }

    function playZenCue(kind) {
        if (!isGlobalSoundEnabled() || zen.volume <= 0.01) return;
        const ctx = getCueAudio();
        if (!ctx) return;
        const now = ctx.currentTime;
        const scaleVol = Math.max(0.25, zen.volume);

        function chime(freq, off, dur, peak) {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + off);
            g.gain.setValueAtTime(0.0001, now + off);
            g.gain.exponentialRampToValueAtTime((peak || 0.16) * scaleVol, now + off + 0.025);
            g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(now + off);
            osc.stop(now + off + dur + 0.06);
        }

        if (kind === "click") chime(480, 0, 0.045, 0.06);
        else if (kind === "inhale") chime(396, 0, 0.52, 0.16);
        else if (kind === "hold") chime(432, 0, 0.34, 0.11);
        else if (kind === "exhale") chime(324, 0, 0.56, 0.16);
        else if (kind === "start") { chime(396, 0, 0.62, 0.20); chime(528, 0.14, 0.90, 0.16); }
        else if (kind === "wither") { chime(260, 0, 0.20, 0.14); chime(196, 0.12, 0.28, 0.12); }
        else if (kind === "bloom") { [396, 528, 660, 792].forEach((f, i) => chime(f, i * 0.14, 0.95, 0.18)); }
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
    // 2. GARDEN SPACE AUDIO STUDIO (sleep-audio.js v52)
    // ==========================================
    const SA = window.FocusFlowSleepAudio || null;
    const CAT_MAP = {};
    if (SA && Array.isArray(SA.CATEGORIES)) {
        SA.CATEGORIES.forEach((c) => { CAT_MAP[c.id] = c; });
    }

    if (SA) {
        SA.setMasterVolume(zen.volume);
        if (typeof SA.setSmoothRepeat === "function") SA.setSmoothRepeat(zen.smoothRepeat);
        if (typeof SA.onChange === "function") SA.onChange(() => syncMixerUI());
    }

    function buildCategoryHierarchyDOM() {
        if (!SA || !Array.isArray(SA.CATEGORIES)) return;
        const mindWrap = document.getElementById("gs-mindfulness-cats");
        const otherWrap = document.getElementById("gs-other-cats");
        const allBtn = document.getElementById("gs-btn-all-presets");
        if (!mindWrap || !otherWrap) return;

        mindWrap.innerHTML = "";
        otherWrap.innerHTML = "";

        SA.CATEGORIES.forEach((cat) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.role = "tab";
            btn.className = `gs-cat-btn${cat.featured ? " is-primary-cat" : ""}`;
            btn.style.setProperty("--cat-accent", cat.accent);
            btn.setAttribute("data-cat-id", cat.id);
            btn.setAttribute("data-no-tap-sfx", "1");
            btn.innerHTML = `<span class="gs-cat-dot" aria-hidden="true"></span><span>${cat.icon} ${esc(cat.name)}</span>`;
            btn.addEventListener("click", () => {
                selectedCategoryFilter = (selectedCategoryFilter === cat.id) ? "all" : cat.id;
                renderCategoryStates();
                renderPresetCards();
                syncOptionalBreathGuideVisibility();
            });

            if (cat.group === "mindfulness") mindWrap.appendChild(btn);
            else otherWrap.appendChild(btn);
        });

        allBtn?.addEventListener("click", () => {
            selectedCategoryFilter = "all";
            renderCategoryStates();
            renderPresetCards();
            syncOptionalBreathGuideVisibility();
        });

        renderCategoryStates();
    }

    function renderCategoryStates() {
        const allBtn = document.getElementById("gs-btn-all-presets");
        if (allBtn) allBtn.classList.toggle("active", selectedCategoryFilter === "all");

        document.querySelectorAll(".gs-cat-btn[data-cat-id]").forEach((btn) => {
            const act = btn.getAttribute("data-cat-id") === selectedCategoryFilter;
            btn.classList.toggle("active", act);
            btn.setAttribute("aria-selected", String(act));
        });
    }

    function syncOptionalBreathGuideVisibility() {
        const guideEl = document.getElementById("gs-breath-guide");
        if (!guideEl || !SA) return;
        const snap = SA.getSnapshot();
        const activePreset = snap.activePresetId ? SA.PRESET_MAP[snap.activePresetId] : null;
        const showGuide = selectedCategoryFilter === "breathing" || Boolean(activePreset && activePreset.supportsBreathGuide);
        guideEl.classList.toggle("hidden", !showGuide);
    }

    function tickOptionalBreathGuide() {
        const guideEl = document.getElementById("gs-breath-guide");
        const orbEl = document.getElementById("gs-breath-orb");
        const phaseEl = document.getElementById("gs-breath-phase");
        const subEl = document.getElementById("gs-breath-sub");
        if (!guideEl || guideEl.classList.contains("hidden") || !orbEl || !phaseEl) return;

        if (breathGuideRhythm === "off" || !GUIDE_RHYTHMS[breathGuideRhythm]) {
            orbEl.style.transform = "scale(1)";
            orbEl.style.opacity = "0.55";
            phaseEl.textContent = "VISUAL GUIDE OFF";
            if (subEl) subEl.textContent = "Optional silent visual pace for breathing awareness.";
            return;
        }

        const steps = GUIDE_RHYTHMS[breathGuideRhythm];
        const totalSec = steps.reduce((s, st) => s + st.sec, 0);
        const elapsed = ((Date.now() - breathGuideStartedAt) / 1000) % totalSec;

        let acc = 0;
        let cur = steps[0];
        let rem = cur.sec;
        for (let i = 0; i < steps.length; i++) {
            if (elapsed < acc + steps[i].sec) {
                cur = steps[i];
                rem = Math.max(1, Math.ceil(acc + steps[i].sec - elapsed));
                break;
            }
            acc += steps[i].sec;
        }

        orbEl.style.transform = `scale(${cur.scale})`;
        orbEl.style.opacity = cur.scale > 1.2 ? "0.95" : "0.68";
        phaseEl.textContent = `${cur.label} • ${rem}s`;
        if (subEl) subEl.textContent = `Silent visual rhythm (${breathGuideRhythm}) — follow comfortably or turn Off anytime.`;
    }

    document.querySelectorAll("#gs-breath-rhythms .gs-rhythm-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            breathGuideRhythm = btn.getAttribute("data-rhythm") || "off";
            breathGuideStartedAt = Date.now();
            document.querySelectorAll("#gs-breath-rhythms .gs-rhythm-btn").forEach((b) => {
                b.classList.toggle("active", b === btn);
            });
            tickOptionalBreathGuide();
        });
    });

    function buildOptionalAddonPills(preset, snap) {
        const pills = [];
        const opts = preset.options || {};

        if (preset.optional13Hz) {
            const id13 = preset.optional13Hz.id;
            const on13 = Boolean(snap.layers[id13]);
            pills.push({
                id: id13,
                vol: preset.optional13Hz.level,
                label: on13 ? "13 Hz File: ON" : "+ 13 Hz File (Off)",
                active: on13
            });
        }
        if (opts.alpha) {
            const on = Boolean(snap.layers.alpha);
            pills.push({ id: "alpha", vol: 0.20, label: on ? "Alpha: ON" : "+ Alpha", active: on });
        }
        if (opts.theta) {
            const on = Boolean(snap.layers.theta);
            pills.push({ id: "theta", vol: 0.20, label: on ? "Theta: ON" : "+ Theta", active: on });
        }
        if (opts.cloud432) {
            const on = Boolean(snap.layers.cloud432);
            const lvl = opts.cloud432 === "optional-subtle" ? 0.14 : 0.18;
            pills.push({ id: "cloud432", vol: lvl, label: on ? "432 Hz: ON" : "+ 432 Hz", active: on });
        }
        if (opts.bowl) {
            const on = Boolean(snap.layers.bowl);
            const lvl = opts.bowl === "optional-subtle" ? 0.15 : 0.20;
            pills.push({ id: "bowl", vol: lvl, label: on ? "Bowl: ON" : "+ Bowl", active: on });
        }
        return pills;
    }

    function renderPresetCards() {
        const grid = document.getElementById("gs-presets-grid");
        if (!grid || !SA || !Array.isArray(SA.PRESETS)) return;
        const snap = SA.getSnapshot();

        const list = selectedCategoryFilter === "all"
            ? SA.PRESETS
            : SA.PRESETS.filter((p) => p.category === selectedCategoryFilter);

        grid.innerHTML = "";

        list.forEach((preset) => {
            const cat = CAT_MAP[preset.category] || { name: preset.category, icon: "✦", accent: "#6aa86f", featured: false };
            const isCurrent = snap.activePresetId === preset.id && snap.activeCount > 0;
            const isPlaying = isCurrent && !snap.isPaused;

            const card = document.createElement("article");
            card.className = `gs-preset-card${cat.featured ? " is-featured-card" : ""}${isCurrent ? " is-active" : ""}`;
            card.style.setProperty("--cat-accent", cat.accent);

            const layerPillsHTML = Object.entries(preset.layers).map(([tid, vol]) => {
                const meta = SA.TILE_MAP[tid];
                const nm = meta ? meta.name : tid;
                return `<span class="gs-layer-pill">${esc(nm)} ${Math.round(vol * 100)}%</span>`;
            }).join("");

            const optPills = buildOptionalAddonPills(preset, snap);
            const showOptsRow = isCurrent && optPills.length > 0;

            card.innerHTML = `
                <div class="gs-preset-top">
                    <div class="gs-preset-titles">
                        <span class="gs-preset-cat-tag">${cat.icon} ${esc(cat.name.toUpperCase())} • ${preset.num}</span>
                        <h3 class="gs-preset-name">${esc(preset.name)}</h3>
                    </div>
                    <button type="button" class="gs-preset-play-btn" data-no-tap-sfx="1" aria-pressed="${isPlaying}">
                        ${isPlaying ? "⏸ Pause" : (isCurrent ? "▶ Resume" : "▶ Play")}
                    </button>
                </div>
                <p class="gs-preset-purpose">${esc(preset.purpose)}</p>
                <p class="gs-preset-desc">${esc(preset.description)}</p>
                <div class="gs-preset-layers">${layerPillsHTML}</div>
                ${showOptsRow ? `
                    <div class="gs-preset-opt-row">
                        <span>Optional:</span>
                        <div class="mix-preset-row">
                            ${optPills.map((op) => `<button type="button" class="gs-opt-toggle-btn${op.active ? " active" : ""}" data-opt-id="${op.id}" data-opt-vol="${op.vol}" data-no-tap-sfx="1">${esc(op.label)}</button>`).join("")}
                        </div>
                    </div>
                ` : ""}
            `;

            card.querySelector(".gs-preset-play-btn")?.addEventListener("click", () => {
                SA.togglePreset(preset.id);
                syncMixerUI();
            });

            card.querySelectorAll(".gs-opt-toggle-btn").forEach((optBtn) => {
                optBtn.addEventListener("click", () => {
                    const oid = optBtn.getAttribute("data-opt-id");
                    const ovol = Number(optBtn.getAttribute("data-opt-vol")) || 0.16;
                    const curSnap = SA.getSnapshot();
                    if (curSnap.layers[oid]) {
                        SA.stopTile(oid, 1.4, true);
                    } else {
                        SA.startTile(oid, ovol, 2.2, true);
                    }
                    syncMixerUI();
                });
            });

            grid.appendChild(card);
        });
    }

    function buildSoundscapeGroupsDOM() {
        const container = document.getElementById("mix-groups-container");
        if (!container || !SA) return;
        container.innerHTML = "";

        SA.GROUPS.forEach((group) => {
            const sec = document.createElement("div");
            sec.className = "mix-group";

            const head = document.createElement("div");
            head.className = "mix-group-head";
            head.innerHTML = `
                <span class="mix-sec-kicker">${group.title}</span>
                ${group.note ? `<span class="mix-group-note">${group.note}</span>` : ""}
            `;
            sec.appendChild(head);

            const grid = document.createElement("div");
            grid.className = "mix-tiles-grid";

            group.tiles.forEach((tile) => {
                const card = document.createElement("div");
                card.className = "mix-tile";
                card.setAttribute("data-tile-id", tile.id);
                card.setAttribute("role", "button");
                card.setAttribute("tabindex", "0");
                card.setAttribute("aria-pressed", "false");
                card.setAttribute("data-no-tap-sfx", "1");

                const defPct = Math.round(tile.defVol * 100);
                card.innerHTML = `
                    <div class="mix-tile-top">
                        <span class="mix-tile-ico" aria-hidden="true">${tile.icon}</span>
                        <span class="mix-tile-name">${esc(tile.name)}</span>
                    </div>
                    <div class="mix-tile-slider-wrap">
                        <input type="range" class="mix-tile-vol" min="5" max="100" value="${defPct}" aria-label="${esc(tile.name)} volume" data-no-tap-sfx="1">
                        <span class="mix-tile-pct">${defPct}%</span>
                    </div>
                `;

                const slider = card.querySelector(".mix-tile-vol");
                const pctEl = card.querySelector(".mix-tile-pct");

                const toggleThisTile = () => {
                    SA.toggleTile(tile.id);
                    syncMixerUI();
                };

                card.addEventListener("click", (e) => {
                    if (e.target.closest(".mix-tile-slider-wrap")) return;
                    toggleThisTile();
                });

                card.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleThisTile();
                    }
                });

                slider.addEventListener("click", (e) => e.stopPropagation());
                slider.addEventListener("input", (e) => {
                    e.stopPropagation();
                    const v = Number(e.target.value) / 100;
                    if (pctEl) pctEl.textContent = `${Math.round(v * 100)}%`;
                    const snap = SA.getSnapshot();
                    if (!snap.layers[tile.id]) {
                        SA.startTile(tile.id, v, 1.2, false);
                    } else {
                        SA.setTileVolume(tile.id, v, 0.12);
                    }
                    syncMixerUI();
                });

                grid.appendChild(card);
            });

            sec.appendChild(grid);
            container.appendChild(sec);
        });
    }

    function renderSavedMixes() {
        if (!SA) return;
        const savedList = document.getElementById("mix-saved-list");
        if (!savedList) return;
        savedList.innerHTML = "";

        if (!zen.savedMixes.length) {
            savedList.innerHTML = `<span class="mix-empty-note">No saved mixes yet — customize any soundscape and tap "+ Save Mix".</span>`;
            return;
        }

        zen.savedMixes.forEach((m, idx) => {
            const wrap = document.createElement("div");
            wrap.className = "mix-saved-chip-wrap";

            const loadBtn = document.createElement("button");
            loadBtn.type = "button";
            loadBtn.className = "mix-preset-chip";
            loadBtn.setAttribute("data-no-tap-sfx", "1");
            loadBtn.textContent = m.name || `Mix ${idx + 1}`;
            loadBtn.addEventListener("click", () => {
                SA.applyMix(m.layers || {}, null, 3.5);
                syncMixerUI();
            });

            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "mix-saved-del";
            delBtn.setAttribute("aria-label", `Delete ${m.name || "mix"}`);
            delBtn.textContent = "✕";
            delBtn.addEventListener("click", () => {
                zen.savedMixes.splice(idx, 1);
                saveZen();
                renderSavedMixes();
            });

            wrap.appendChild(loadBtn);
            wrap.appendChild(delBtn);
            savedList.appendChild(wrap);
        });
    }

    function syncSessionTimerUI() {
        document.querySelectorAll("#mix-sleep-timer-group .mix-timer-btn").forEach((b) => {
            b.classList.toggle("active", parseInt(b.getAttribute("data-sleep-mins"), 10) === sessionFadeMins);
        });
        const statusEl = document.getElementById("mix-timer-status");
        if (!statusEl) return;
        if (!sessionFadeEndAt || sessionFadeMins <= 0) {
            statusEl.textContent = "Off";
            return;
        }
        const remSec = Math.max(0, Math.ceil((sessionFadeEndAt - Date.now()) / 1000));
        statusEl.textContent = `${pad2(Math.floor(remSec / 60))}:${pad2(remSec % 60)} left`;
    }

    function tickSessionTimer() {
        if (!SA || !sessionFadeEndAt || sessionFadeMins <= 0) return;
        const snap = SA.getSnapshot();
        if (snap.activeCount === 0 || snap.isPaused) return;

        const remSec = (sessionFadeEndAt - Date.now()) / 1000;
        if (remSec <= 0) {
            SA.clearAll(0.6);
            sessionFadeMins = 0;
            sessionFadeEndAt = null;
            syncMixerUI();
            showBanner("AUDIO TIMER", "Garden Space audio faded out gently.");
            return;
        }
        if (remSec <= 30) {
            SA.setFadeMultiplier(Math.max(0.02, remSec / 30));
        }
        syncSessionTimerUI();
    }

    function syncMixerUI() {
        if (!SA) return;
        const snap = SA.getSnapshot();
        const activeCount = snap.activeCount;

        const dockBadge = document.getElementById("zen-music-count-badge");
        const musicTile = document.getElementById("btn-open-music");
        if (dockBadge) {
            dockBadge.textContent = String(activeCount);
            dockBadge.classList.toggle("hidden", activeCount === 0);
        }
        if (musicTile) {
            musicTile.classList.toggle("is-music-playing", activeCount > 0 && !snap.isPaused);
        }

        const pill = document.getElementById("mix-active-pill");
        if (pill) {
            const pName = snap.activePresetId && SA.PRESET_MAP[snap.activePresetId] ? SA.PRESET_MAP[snap.activePresetId].name : "";
            pill.textContent = activeCount > 0
                ? `${pName ? `${pName.toUpperCase()} • ` : ""}${activeCount} ACTIVE${snap.isPaused ? " (PAUSED)" : ""}`
                : "0 ACTIVE";
        }

        const playPauseBtn = document.getElementById("btn-mix-playpause");
        const repeatBtn = document.getElementById("btn-mix-repeat");
        const saveBtn = document.getElementById("btn-mix-save");
        const clearBtn = document.getElementById("btn-mix-clear");

        if (playPauseBtn) {
            playPauseBtn.disabled = activeCount === 0;
            playPauseBtn.textContent = snap.isPaused ? "▶ Resume" : "⏸ Pause";
        }
        if (repeatBtn) {
            const on = Boolean(zen.smoothRepeat);
            repeatBtn.textContent = on ? "🔁 Seamless Loop: ON" : "🔁 Seamless Loop: OFF";
            repeatBtn.setAttribute("aria-pressed", String(on));
            repeatBtn.classList.toggle("btn-primary", on);
            repeatBtn.classList.toggle("btn-mini", !on);
        }
        if (saveBtn) saveBtn.disabled = activeCount === 0;
        if (clearBtn) clearBtn.disabled = activeCount === 0;

        const mSlider = document.getElementById("mix-master-vol");
        const mPct = document.getElementById("mix-master-vol-pct");
        const pctVal = Math.round(zen.volume * 100);
        if (mSlider) mSlider.value = String(pctVal);
        if (mPct) mPct.textContent = `${pctVal}%`;

        document.querySelectorAll("#mix-groups-container .mix-tile").forEach((card) => {
            const id = card.getAttribute("data-tile-id");
            const isActive = Object.prototype.hasOwnProperty.call(snap.layers, id);
            card.classList.toggle("active", isActive);
            card.setAttribute("aria-pressed", String(isActive));
            if (isActive) {
                const vPct = Math.round(snap.layers[id] * 100);
                const sl = card.querySelector(".mix-tile-vol");
                const pLbl = card.querySelector(".mix-tile-pct");
                if (sl && document.activeElement !== sl) sl.value = String(vPct);
                if (pLbl) pLbl.textContent = `${vPct}%`;
            }
        });

        const np = document.getElementById("mix-now-playing");
        if (np) {
            if (activeCount === 0) {
                np.innerHTML = `<span class="mix-empty-note">Select a curated Garden Space preset below or fine-tune individual layers.</span>`;
            } else {
                np.innerHTML = "";
                Object.entries(snap.layers).forEach(([id, v]) => {
                    const meta = SA.TILE_MAP[id];
                    if (!meta) return;
                    const chip = document.createElement("span");
                    chip.className = "mix-np-chip";
                    chip.innerHTML = `${meta.icon} ${esc(meta.name)} <b>${Math.round(v * 100)}%</b> <button type="button" class="mix-np-x" aria-label="Turn off ${esc(meta.name)}">✕</button>`;
                    chip.querySelector(".mix-np-x")?.addEventListener("click", () => {
                        SA.stopTile(id, 1.0, false);
                        syncMixerUI();
                    });
                    np.appendChild(chip);
                });
            }
        }

        renderPresetCards();
        syncOptionalBreathGuideVisibility();
        syncSessionTimerUI();
    }

    document.getElementById("btn-mix-playpause")?.addEventListener("click", () => {
        if (!SA) return;
        const snap = SA.getSnapshot();
        if (snap.activeCount === 0) return;
        SA.setPaused(!snap.isPaused);
        syncMixerUI();
    });

    document.getElementById("btn-mix-repeat")?.addEventListener("click", () => {
        if (!SA) return;
        zen.smoothRepeat = !zen.smoothRepeat;
        if (typeof SA.setSmoothRepeat === "function") SA.setSmoothRepeat(zen.smoothRepeat);
        saveZen();
        syncMixerUI();
    });

    document.getElementById("btn-mix-clear")?.addEventListener("click", () => {
        if (!SA) return;
        SA.clearAll(1.2);
        sessionFadeMins = 0;
        sessionFadeEndAt = null;
        syncMixerUI();
    });

    document.getElementById("btn-mix-save")?.addEventListener("click", () => {
        if (!SA) return;
        const snap = SA.getSnapshot();
        if (snap.activeCount === 0) return;
        const name = (prompt("Name your custom Garden Space mix:", `My Mix ${zen.savedMixes.length + 1}`) || "").trim();
        if (!name) return;
        zen.savedMixes.unshift({
            id: `mix_${Date.now()}`,
            name: name.slice(0, 28),
            layers: Object.assign({}, snap.layers)
        });
        if (zen.savedMixes.length > 12) zen.savedMixes.length = 12;
        saveZen();
        renderSavedMixes();
        showBanner("MIX SAVED", `Saved "${name.slice(0, 28)}" to Garden Space.`);
    });

    document.getElementById("mix-master-vol")?.addEventListener("input", (e) => {
        zen.volume = Math.max(0, Math.min(1, Number(e.target.value) / 100));
        saveZen();
        if (SA) SA.setMasterVolume(zen.volume);
        const mPct = document.getElementById("mix-master-vol-pct");
        if (mPct) mPct.textContent = `${Math.round(zen.volume * 100)}%`;
    });

    document.querySelectorAll("#mix-sleep-timer-group .mix-timer-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const mins = parseInt(btn.getAttribute("data-sleep-mins"), 10) || 0;
            sessionFadeMins = mins;
            sessionFadeEndAt = mins > 0 ? Date.now() + mins * 60 * 1000 : null;
            if (SA) SA.setFadeMultiplier(1.0);
            syncSessionTimerUI();
        });
    });

    // ==========================================
    // 3. 3D FLIP CARD CONTROLLER + 3.5S RETURN BAR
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
    // 4. GLITTERING BOX BREATHING + LIVING TERRARIUM RAF LOOP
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
    const treeCtx = treeCanvas ? treeCanvas.getContext("2d") : null;
    let lastRafTs = 0;

    function renderZenFrame(ts) {
        if (!lastRafTs) lastRafTs = ts;
        const dt = Math.min(0.05, Math.max(0.001, (ts - lastRafTs) / 1000));
        lastRafTs = ts;
        const t = ts / 1000;

        if (treeCtx && window.FocusFlowZenGarden) {
            const frac = getProgressFraction();
            const isWitherPreview = Date.now() < lastPreviewWitherUntil && !timer.started;
            const stageIdx = timer.started ? getStageFromProgress(frac) : 0;
            treeCtx.clearRect(0, 0, treeCanvas.width, treeCanvas.height);
            window.FocusFlowZenGarden.drawTerrariumTree(
                treeCtx,
                zen.selectedPlant,
                stageIdx,
                t,
                isWitherPreview,
                treeCanvas.width,
                frac,
                timer.running
            );
        }

        renderBoxBreathing(Date.now(), t, dt);
        requestAnimationFrame(renderZenFrame);
    }
    requestAnimationFrame(renderZenFrame);

    // ==========================================
    // 5. TIMER CONTROLS & SESSION LOGGING
    // ==========================================
    function startOrToggleZen() {
        if (!timer.running && window.FocusFlowEngine && typeof window.FocusFlowEngine.isRunning === "function" && window.FocusFlowEngine.isRunning()) {
            showBanner("STUDY TIMER ACTIVE", "Pause your Study Timer first so both clocks don't run at once.");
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
        if (tag === "breathing") triggerGardenPeek("Full Bloom! Planted in Living Grove.");
        showBanner("ZEN BLOOMED", `${plantObj.fullName} [${tagLabel}] planted in your Living Grove.`);
        renderAll();
    }

    function giveUpZen() {
        if (!confirm("Leave this session early? Your growing plant will wither in your Zen Garden.")) return;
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
        showBanner("PLANT WITHERED", `Ended ${tagLabel} early. A dry twig was placed in your Zen Garden.`);
        renderAll();
    }

    // ==========================================
    // 6. MAIN DIAL, 12-TREE PICKER & 10-TREE LIVING GROVE
    // ==========================================
    const groveCanvas = document.getElementById("zen-grove-canvas");
    const groveCtrl = (groveCanvas && window.FocusFlowZenGarden)
        ? window.FocusFlowZenGarden.createGroveController(groveCanvas)
        : null;

    function syncTimePhasePills() {
        if (!window.FocusFlowZenGarden) return;
        const ph = window.FocusFlowZenGarden.getTimePhase();
        const txt = `${ph.icon} ${ph.label}`;
        const p1 = document.getElementById("zen-sky-phase-pill");
        const p2 = document.getElementById("zen-garden-time-pill");
        if (p1) p1.textContent = txt;
        if (p2) p2.textContent = txt;
    }

    function renderDialUI() {
        syncTimePhasePills();
        const isBreathing = timer.practice === "breathing";
        const plantObj = PLANTS.find((p) => p.id === zen.selectedPlant) || PLANTS[0];

        const pDot = document.getElementById("zen-active-plant-dot");
        const pName = document.getElementById("zen-active-plant-name");
        const pPill = document.getElementById("zen-active-plant-pill");
        if (pDot) pDot.style.background = plantObj.swatch;
        if (pName) pName.textContent = plantObj.fullName;
        if (pPill) pPill.disabled = timer.started;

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
        if (stagePill) stagePill.textContent = `STAGE ${stageIdx + 1} • ${STAGE_NAMES[stageIdx].toUpperCase()}`;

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
            if (!timer.started) primaryBtn.textContent = isBreathing ? `Start ${timer.cycles} Cycles` : "Plant & Meditate";
            else primaryBtn.textContent = timer.running ? "Pause" : "Resume";
        }
        document.getElementById("btn-zen-giveup")?.classList.toggle("hidden", !timer.started);

        const totalBloomed = zen.trees.filter((tr) => tr && tr.status !== "withered").length;
        const badgeEl = document.getElementById("zen-garden-count-badge");
        if (badgeEl) badgeEl.textContent = String(totalBloomed);
    }

    function renderTreesModalGrid() {
        const grid = document.getElementById("zen-trees-grid");
        if (!grid) return;
        grid.style.maxHeight = "62vh";
        grid.style.overflowY = "auto";
        grid.style.paddingRight = "2px";
        grid.innerHTML = "";

        PLANTS.forEach((p) => {
            const count = Number(zen.counts[p.id]) || 0;
            const isSel = zen.selectedPlant === p.id;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `zen-tree-card-btn ${isSel ? "active" : ""}`;
            btn.disabled = timer.started;

            const iconCv = document.createElement("canvas");
            iconCv.width = 56;
            iconCv.height = 56;
            iconCv.className = "zen-tree-card-cv";
            if (window.FocusFlowZenGarden) {
                window.FocusFlowZenGarden.drawMiniPlantIcon(iconCv.getContext("2d"), p.id, 56);
            }

            btn.appendChild(iconCv);
            const meta = document.createElement("div");
            meta.className = "zen-tree-card-meta";
            meta.innerHTML = `<strong>${p.fullName}</strong><span>×${count} bloomed</span>`;
            btn.appendChild(meta);

            btn.addEventListener("click", () => {
                if (timer.started) return;
                playZenCue("click");
                zen.selectedPlant = p.id;
                saveZen();
                renderDialUI();
                renderTreesModalGrid();
                closeModal("zen-trees-modal");
            });
            grid.appendChild(btn);
        });
    }

    function renderTodayArticle() {
        if (!window.FocusFlowArticles || typeof window.FocusFlowArticles.getTodayArticle !== "function") return;
        const info = window.FocusFlowArticles.getTodayArticle();
        const art = info.article;

        const dEl = document.getElementById("zen-article-date");
        const dayEl = document.getElementById("zen-article-day");
        const tagEl = document.getElementById("zen-article-tag");
        const srcEl = document.getElementById("zen-article-source");
        const ttlEl = document.getElementById("zen-article-title");
        const bodyEl = document.getElementById("zen-article-body");
        const takeEl = document.getElementById("zen-article-takeaway");

        if (dEl) dEl.textContent = info.dateBadge;
        if (dayEl) dayEl.textContent = `DAY ${info.dayNumber} / ${info.totalDays}`;
        if (tagEl) tagEl.textContent = art.tag;
        if (srcEl) srcEl.textContent = art.source || "";
        if (ttlEl) ttlEl.textContent = art.title;
        if (bodyEl) bodyEl.innerHTML = art.body.map((p) => `<p>${p}</p>`).join("");
        if (takeEl) takeEl.textContent = `“${art.takeaway}”`;
    }

    function getFilteredTrees() {
        const today = dateKey();
        let list = zen.trees.slice();
        if (zen.plotRange === "today") {
            list = list.filter((tr) => tr && tr.date === today);
        } else if (zen.plotRange === "week") {
            const valid = new Set();
            for (let i = 0; i < 7; i++) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                valid.add(dateKey(d));
            }
            list = list.filter((tr) => tr && valid.has(tr.date));
        }
        if (zen.plotTag !== "all") {
            list = list.filter((tr) => tr && tr.tag === zen.plotTag);
        }
        if (zen.hideWithered) {
            list = list.filter((tr) => tr && tr.status !== "withered");
        }
        return list;
    }

    function renderLivingGrove() {
        syncTimePhasePills();
        document.querySelectorAll("#zen-plot-ranges .todo-mini-filter").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-plot-range") === zen.plotRange);
        });
        document.querySelectorAll("#zen-plot-tags .todo-mini-filter").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-plot-tag") === zen.plotTag);
        });
        const hideBtn = document.getElementById("btn-toggle-withered");
        if (hideBtn) {
            hideBtn.classList.toggle("active", zen.hideWithered);
            hideBtn.textContent = zen.hideWithered ? "Withered Hidden" : "Hide Withered";
        }

        const list = getFilteredTrees();
        const bloomed = list.filter((x) => x.status !== "withered").length;
        const withered = list.filter((x) => x.status === "withered").length;
        const totalMins = list.reduce((s, x) => s + (Number(x.minutes) || 0), 0);
        const rangeWord = zen.plotRange === "today" ? "today" : (zen.plotRange === "week" ? "this week" : "all time");

        const sumEl = document.getElementById("zen-plot-summary");
        const minsEl = document.getElementById("zen-plot-mins");
        const inspEl = document.getElementById("zen-tree-inspector");

        if (sumEl) sumEl.textContent = `${bloomed} bloomed${withered > 0 ? ` • ${withered} withered` : ""} (${rangeWord})`;
        if (minsEl) minsEl.textContent = `${totalMins}m calm`;

        const totalPages = Math.max(1, Math.ceil(list.length / GROVE_PAGE_SIZE));
        if (grovePage >= totalPages) grovePage = totalPages - 1;
        if (grovePage < 0) grovePage = 0;

        const startIdx = grovePage * GROVE_PAGE_SIZE;
        const pageSlice = list.slice(startIdx, startIdx + GROVE_PAGE_SIZE);

        const prevBtn = document.getElementById("btn-grove-prev");
        const nextBtn = document.getElementById("btn-grove-next");
        const pageLbl = document.getElementById("zen-grove-page-label");
        if (prevBtn) prevBtn.disabled = grovePage <= 0;
        if (nextBtn) nextBtn.disabled = grovePage >= totalPages - 1;
        if (pageLbl) {
            pageLbl.textContent = list.length === 0
                ? "Grove 1 / 1 (Empty)"
                : `Grove ${grovePage + 1} / ${totalPages} • Trees ${startIdx + 1}–${startIdx + pageSlice.length} of ${list.length}`;
        }

        // Clear stale inspector text whenever the view is empty or no longer contains the selected tree
        if (inspEl) {
            if (pageSlice.length === 0) {
                inspectedTreeId = null;
                inspEl.textContent = "No trees in this view yet. Complete a session to plant one!";
            } else if (!inspectedTreeId || !pageSlice.some((tr) => tr && tr.id === inspectedTreeId)) {
                inspectedTreeId = null;
                inspEl.textContent = "Tap any tree in your Living Grove to inspect its session details.";
            }
        }

        if (groveCtrl) {
            groveCtrl.setTrees(pageSlice, (tr) => {
                if (!inspEl || !tr) return;
                inspectedTreeId = tr.id;
                const pObj = PLANTS.find((p) => p.id === tr.plantId) || PLANTS[0];
                const detail = tr.tag === "breathing"
                    ? `Box Breathing${tr.cycles ? ` • ${tr.cycles} cycles` : ""} (${tr.durationSec ? formatMinSec(tr.durationSec) : `${tr.minutes}m`})`
                    : `Meditation • ${tr.minutes}m`;
                inspEl.textContent = tr.status === "withered"
                    ? `Withered ${pObj.name} [${tr.tag === "breathing" ? "Box Breathing" : "Meditation"}] • ${tr.date} ${tr.time || ""}`
                    : `${pObj.fullName} [${detail}] • ${tr.date} ${tr.time || ""}`;
            });
        }
    }

    function renderAll() {
        renderDialUI();
        renderTreesModalGrid();
        renderTodayArticle();
        renderLivingGrove();
        renderSavedMixes();
        syncMixerUI();
    }

    // ==========================================
    // 7. MODAL HELPERS & EVENT WIRING
    // ==========================================
    function openModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove("hidden");
        if (id === "zen-trees-modal") renderTreesModalGrid();
        if (id === "zen-articles-modal") renderTodayArticle();
        if (id === "zen-music-modal") {
            renderSavedMixes();
            syncMixerUI();
            tickOptionalBreathGuide();
        }
        if (id === "zen-garden-modal") {
            renderLivingGrove();
            if (groveCtrl) groveCtrl.start();
        }
    }

    function closeModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.add("hidden");
        if (id === "zen-garden-modal" && groveCtrl) groveCtrl.stop();
    }

    ["zen-trees-modal", "zen-music-modal", "zen-articles-modal", "zen-garden-modal"].forEach((mid) => {
        const mEl = document.getElementById(mid);
        mEl?.addEventListener("click", (e) => {
            if (e.target === mEl) closeModal(mid);
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        ["zen-trees-modal", "zen-music-modal", "zen-articles-modal", "zen-garden-modal"].forEach((mid) => {
            const mEl = document.getElementById(mid);
            if (mEl && !mEl.classList.contains("hidden")) closeModal(mid);
        });
    });

    document.getElementById("btn-open-trees")?.addEventListener("click", () => { playZenCue("click"); openModal("zen-trees-modal"); });
    document.getElementById("zen-active-plant-pill")?.addEventListener("click", () => { if (!timer.started) { playZenCue("click"); openModal("zen-trees-modal"); } });
    document.getElementById("btn-close-trees")?.addEventListener("click", () => closeModal("zen-trees-modal"));

    document.getElementById("btn-open-music")?.addEventListener("click", () => { playZenCue("click"); openModal("zen-music-modal"); });
    document.getElementById("btn-close-music")?.addEventListener("click", () => closeModal("zen-music-modal"));

    document.getElementById("btn-open-articles")?.addEventListener("click", () => { playZenCue("click"); openModal("zen-articles-modal"); });
    document.getElementById("btn-close-articles")?.addEventListener("click", () => closeModal("zen-articles-modal"));

    document.getElementById("btn-open-garden")?.addEventListener("click", () => { playZenCue("click"); openModal("zen-garden-modal"); });
    document.getElementById("btn-close-garden")?.addEventListener("click", () => closeModal("zen-garden-modal"));

    document.querySelectorAll(".zen-practice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (timer.started) return;
            playZenCue("click");
            const nextMode = btn.getAttribute("data-practice");
            if (nextMode !== "meditation" && nextMode !== "breathing") return;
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
        if (timer.practice !== "breathing" || e.target.closest("button")) return;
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

    document.querySelectorAll("#zen-plot-ranges .todo-mini-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            playZenCue("click");
            zen.plotRange = btn.getAttribute("data-plot-range") || "all";
            grovePage = 0;
            inspectedTreeId = null;
            saveZen();
            renderLivingGrove();
        });
    });

    document.querySelectorAll("#zen-plot-tags .todo-mini-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            playZenCue("click");
            zen.plotTag = btn.getAttribute("data-plot-tag") || "all";
            grovePage = 0;
            inspectedTreeId = null;
            saveZen();
            renderLivingGrove();
        });
    });

    document.getElementById("btn-toggle-withered")?.addEventListener("click", () => {
        playZenCue("click");
        zen.hideWithered = !zen.hideWithered;
        grovePage = 0;
        inspectedTreeId = null;
        saveZen();
        renderLivingGrove();
    });

    document.getElementById("btn-grove-prev")?.addEventListener("click", () => {
        if (grovePage <= 0) return;
        playZenCue("click");
        grovePage--;
        inspectedTreeId = null;
        renderLivingGrove();
    });

    document.getElementById("btn-grove-next")?.addEventListener("click", () => {
        playZenCue("click");
        grovePage++;
        inspectedTreeId = null;
        renderLivingGrove();
    });

    document.getElementById("btn-zen-banner-close")?.addEventListener("click", () => {
        document.getElementById("zen-banner")?.classList.add("hidden");
    });

    if (window.FocusFlowCloud && typeof window.FocusFlowCloud.onSynced === "function") {
        window.FocusFlowCloud.onSynced((data) => {
            if (data && data.zen_state && typeof data.zen_state === "object" && Object.keys(data.zen_state).length > 0) {
                zen = normalizeZenState(data.zen_state);
                if (SA) {
                    SA.setMasterVolume(zen.volume);
                    if (typeof SA.setSmoothRepeat === "function") SA.setSmoothRepeat(zen.smoothRepeat);
                }
                renderAll();
            }
        });
    }

    window.addEventListener("beforeunload", () => {
        if (groveCtrl) groveCtrl.stop();
    });

    setInterval(() => {
        if (timer.running && timer.endTime && Date.now() >= timer.endTime) {
            completeZenSession();
            return;
        }
        if (timer.running) renderDialUI();
        else syncTimePhasePills();
        tickSessionTimer();
        tickOptionalBreathGuide();
    }, 500);

    if (timer.running && timer.endTime && Date.now() >= timer.endTime) {
        completeZenSession();
    }

    buildCategoryHierarchyDOM();
    buildSoundscapeGroupsDOM();
    renderAll();
})();
