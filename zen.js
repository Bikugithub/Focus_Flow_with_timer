// ==========================================
// FOCUSFLOW MINDFULNESS ENGINE (zen.js — v29)
// 12 Pixel-Art Tree Species • High-End Continuous Growth Terrarium
// 10-Tree Paginated Living Grove • Automatic 4-Phase Native Sky • Cloud Sync
// ==========================================
(function () {
    if (!document.getElementById("zen-dial-card")) return;

    const PLANTS = [
        // 5 Existing Species
        { id: "clover",    name: "Clover",    fullName: "Sage Clover",    swatch: "#5fa366" },
        { id: "bonsai",    name: "Bonsai",    fullName: "Mocha Bonsai",   swatch: "#2f7d44" },
        { id: "sakura",    name: "Sakura",    fullName: "Sakura Tree",    swatch: "#e88da6" },
        { id: "pine",      name: "Pine",      fullName: "Alpine Pine",    swatch: "#2b6e5c" },
        { id: "lotus",     name: "Lotus",     fullName: "Moonlit Lotus",  swatch: "#6ca6d9" },
        // 7 New High-Visual Species
        { id: "maple",     name: "Maple",     fullName: "Crimson Maple",  swatch: "#d94b38" },
        { id: "willow",    name: "Willow",    fullName: "Weeping Willow", swatch: "#6eb87a" },
        { id: "bamboo",    name: "Bamboo",    fullName: "Jade Bamboo",    swatch: "#4da65a" },
        { id: "ginkgo",    name: "Ginkgo",    fullName: "Golden Ginkgo",  swatch: "#e8b93c" },
        { id: "wisteria",  name: "Wisteria",  fullName: "Violet Wisteria",swatch: "#9b72cf" },
        { id: "banyan",    name: "Banyan",    fullName: "Sacred Banyan",  swatch: "#3b7a48" },
        { id: "starlight", name: "Astral",    fullName: "Astral Crystal", swatch: "#4ce8ff" }
    ];

    const DEFAULT_COUNTS = PLANTS.reduce((acc, p) => { acc[p.id] = 0; return acc; }, {});
    const VALID_TONES = ["tibetan", "om", "temple", "crystal", "tanpura", "ocean", "rain", "flute", "forest", "silent"];
    const STAGE_NAMES = ["Seed", "Sprout", "Sapling", "Full Bloom"];
    const RING_CIRC = 2 * Math.PI * 108;
    const SECONDS_PER_BOX_CYCLE = 16;
    const AUTO_RETURN_MS = 3500;
    const GROVE_PAGE_SIZE = 10;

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

    function normalizeZenState(raw) {
        const z = Object.assign({
            selectedPlant: "pine",
            tone: "tibetan",
            volume: 0.80,
            counts: Object.assign({}, DEFAULT_COUNTS),
            trees: [],
            plotRange: "all",
            plotTag: "all",
            hideWithered: false,
            savedMixes: []
        }, raw || {});

        if (!PLANTS.some((p) => p.id === z.selectedPlant)) z.selectedPlant = "pine";
        if (!VALID_TONES.includes(z.tone)) z.tone = "tibetan";
        if (typeof z.volume !== "number" || isNaN(z.volume)) z.volume = 0.80;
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
    let previewStopTimer = null;
    let isShowingGardenPeek = false;
    let flipReturnTimer = null;
    let lastSeenStageIdx = 0;
    let grovePage = 0;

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
    // 1. WARM 10-TONE MEDITATION / BOX BREATHING AUDIO BUS
    // ==========================================
    let zCtx = null;
    let zWarmLP = null;
    let zComp = null;
    let activeBed = null;

    function getZenAudio() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!zCtx) {
            try { zCtx = new AC({ latencyHint: "playback" }); } catch (e) { zCtx = new AC(); }
            zWarmLP = zCtx.createBiquadFilter();
            zWarmLP.type = "lowpass";
            zWarmLP.frequency.value = 3800;
            zWarmLP.Q.value = 0.6;

            zComp = zCtx.createDynamicsCompressor();
            zComp.threshold.value = -16;
            zComp.knee.value = 22;
            zComp.ratio.value = 3.0;
            zComp.attack.value = 0.015;
            zComp.release.value = 0.25;

            zWarmLP.connect(zComp);
            zComp.connect(zCtx.destination);
        }
        if (zCtx.state === "suspended") zCtx.resume().catch(() => {});
        return { ctx: zCtx, out: zWarmLP };
    }

    const zenNoiseCache = new Map();
    function getWarmNoiseBuffer(ctx, kind) {
        if (zenNoiseCache.has(kind)) return zenNoiseCache.get(kind);
        const len = ctx.sampleRate * 10;
        const buf = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let ch = 0; ch < 2; ch++) {
            const out = buf.getChannelData(ch);
            if (kind === "brown") {
                let last = 0;
                for (let i = 0; i < len; i++) {
                    const w = Math.random() * 2 - 1;
                    last = (last + 0.02 * w) * 0.996;
                    out[i] = last;
                }
            } else {
                let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
                for (let i = 0; i < len; i++) {
                    const w = Math.random() * 2 - 1;
                    b0 = 0.99886 * b0 + w * 0.0555179;
                    b1 = 0.99332 * b1 + w * 0.0750759;
                    b2 = 0.96900 * b2 + w * 0.1538520;
                    b3 = 0.86650 * b3 + w * 0.3104856;
                    b4 = 0.55000 * b4 + w * 0.5329522;
                    b5 = -0.7616 * b5 - w * 0.0168980;
                    out[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
                    b6 = w * 0.115926;
                }
            }
            let sum = 0;
            for (let i = 0; i < len; i++) sum += out[i];
            const mean = sum / len;
            let peak = 0.0001;
            for (let i = 0; i < len; i++) {
                out[i] -= mean;
                const a = Math.abs(out[i]);
                if (a > peak) peak = a;
            }
            const norm = 0.78 / peak;
            for (let i = 0; i < len; i++) out[i] *= norm;
            const seam = Math.min(Math.floor(ctx.sampleRate * 0.16), Math.floor(len * 0.05));
            for (let i = 0; i < seam; i++) {
                const f = 0.5 - 0.5 * Math.cos((Math.PI * i) / seam);
                out[len - seam + i] = out[len - seam + i] * (1 - f) + out[i] * f;
            }
        }
        zenNoiseCache.set(kind, buf);
        return buf;
    }

    function stopZenSoundBed(fadeSec) {
        clearTimeout(previewStopTimer);
        if (!activeBed) return;
        const old = activeBed;
        activeBed = null;
        old.timers.forEach((stopFn) => { try { stopFn(); } catch (e) {} });
        const fade = fadeSec || 0.45;
        try {
            const now = old.ctx.currentTime;
            old.master.gain.cancelScheduledValues(now);
            old.master.gain.setValueAtTime(Math.max(0.0001, old.master.gain.value), now);
            old.master.gain.exponentialRampToValueAtTime(0.0001, now + fade);
        } catch (e) {}
        setTimeout(() => {
            old.nodes.forEach((n) => {
                try { if (n.stop) n.stop(); } catch (e) {}
                try { n.disconnect(); } catch (e) {}
            });
            try { old.master.disconnect(); } catch (e) {}
        }, Math.round((fade + 0.15) * 1000));
    }

    function startZenSoundBed(toneId) {
        stopZenSoundBed(0.35);
        if (!isGlobalSoundEnabled() || toneId === "silent" || zen.volume <= 0.01) return;
        const audio = getZenAudio();
        if (!audio) return;
        const { ctx, out } = audio;

        const master = ctx.createGain();
        const targetGain = Math.max(0.0001, Math.min(0.82, zen.volume * 0.78));
        const now = ctx.currentTime;
        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(targetGain, now + 0.85);
        master.connect(out);

        const nodes = [];
        const timers = [];

        function addSine(freq, gainVal, lfoRate, lfoDepth, panVal) {
            const osc = ctx.createOscillator();
            osc.type = "sine";
            osc.frequency.value = freq;
            const g = ctx.createGain();
            g.gain.value = gainVal;
            if (lfoRate && lfoDepth) {
                const lfo = ctx.createOscillator();
                const lg = ctx.createGain();
                lfo.type = "sine";
                lfo.frequency.value = lfoRate;
                lg.gain.value = lfoDepth;
                lfo.connect(lg);
                lg.connect(g.gain);
                lfo.start();
                nodes.push(lfo, lg);
            }
            osc.connect(g);
            if (typeof ctx.createStereoPanner === "function" && typeof panVal === "number") {
                const pan = ctx.createStereoPanner();
                pan.pan.value = panVal;
                g.connect(pan);
                pan.connect(master);
                nodes.push(pan);
            } else {
                g.connect(master);
            }
            osc.start();
            nodes.push(osc, g);
        }

        function addNoise(kind, filterType, freq, qVal, gainVal, lfoRate, lfoDepth) {
            const src = ctx.createBufferSource();
            src.buffer = getWarmNoiseBuffer(ctx, kind);
            src.loop = true;
            const flt = ctx.createBiquadFilter();
            flt.type = filterType;
            flt.frequency.value = freq;
            if (qVal) flt.Q.value = qVal;
            const g = ctx.createGain();
            g.gain.value = gainVal;
            if (lfoRate && lfoDepth) {
                const lfo = ctx.createOscillator();
                const lg = ctx.createGain();
                lfo.type = "sine";
                lfo.frequency.value = lfoRate;
                lg.gain.value = lfoDepth;
                lfo.connect(lg);
                lg.connect(flt.frequency);
                lfo.start();
                nodes.push(lfo, lg);
            }
            src.connect(flt);
            flt.connect(g);
            g.connect(master);
            src.start(0, Math.random() * 8);
            nodes.push(src, flt, g);
        }

        function strikeWarmSine(partials, dur) {
            if (ctx.state !== "running") return;
            const t0 = ctx.currentTime;
            partials.forEach(([freq, peak, mul]) => {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq, t0);
                g.gain.setValueAtTime(0.0001, t0);
                g.gain.exponentialRampToValueAtTime(peak, t0 + 0.06);
                g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * (mul || 1));
                osc.connect(g);
                g.connect(master);
                osc.start(t0);
                osc.stop(t0 + dur * (mul || 1) + 0.1);
            });
        }

        function schedRand(minMs, maxMs, fn) {
            let alive = true, tid = null;
            function loop() {
                if (!alive) return;
                tid = setTimeout(() => {
                    if (!alive) return;
                    if (ctx.state === "running") fn();
                    loop();
                }, minMs + Math.random() * (maxMs - minMs));
            }
            loop();
            timers.push(() => { alive = false; clearTimeout(tid); });
        }

        if (toneId === "tibetan") {
            addSine(174.0, 0.20, 0.14, 0.035, -0.2);
            addSine(175.1, 0.14, 0.11, 0.025, 0.2);
            addSine(522.0, 0.05, 0.19, 0.018, 0);
            const hit = () => strikeWarmSine([[174, 0.26, 1.0], [348.5, 0.10, 0.85], [522, 0.045, 0.65]], 7.0);
            hit();
            schedRand(7500, 12500, hit);
        } else if (toneId === "om") {
            addSine(68.05, 0.16, 0.06, 0.025, 0);
            addSine(136.1, 0.22, 0.08, 0.035, -0.25);
            addSine(136.6, 0.18, 0.07, 0.025, 0.25);
            addSine(272.2, 0.07, 0.11, 0.018, 0);
            addNoise("brown", "lowpass", 170, 0.8, 0.14);
        } else if (toneId === "temple") {
            addSine(146.83, 0.11, 0.08, 0.02, 0);
            const ring = () => strikeWarmSine([[146.83, 0.30, 1.1], [293.66, 0.13, 0.85], [440, 0.06, 0.65]], 7.2);
            ring();
            schedRand(8500, 14000, ring);
        } else if (toneId === "crystal") {
            addSine(108.0, 0.14, 0.05, 0.025, 0);
            addSine(216.0, 0.14, 0.07, 0.025, -0.3);
            addSine(324.0, 0.08, 0.06, 0.018, 0.3);
            addSine(432.0, 0.08, 0.09, 0.02, 0);
        } else if (toneId === "tanpura") {
            addSine(130.81, 0.14, 0.06, 0.02, 0);
            const seq = [196.0, 261.63, 261.63, 130.81];
            let idx = 0;
            const pluck = () => {
                const f = seq[idx % 4];
                idx++;
                strikeWarmSine([[f, 0.20, 1.0], [f * 2, 0.07, 0.72]], 3.6);
            };
            pluck();
            schedRand(1550, 1850, pluck);
        } else if (toneId === "ocean") {
            addNoise("pink", "lowpass", 580, 0.65, 0.42, 0.083, 230);
            addNoise("brown", "lowpass", 220, 0.7, 0.42, 0.059, 60);
        } else if (toneId === "rain") {
            addNoise("pink", "bandpass", 1120, 0.55, 0.50, 0.067, 125);
            addNoise("brown", "lowpass", 300, 0.7, 0.36, 0.041, 40);
        } else if (toneId === "flute") {
            addNoise("pink", "bandpass", 650, 1.8, 0.15, 0.08, 100);
            addSine(196.0, 0.10, 0.07, 0.02, 0);
            const scale = [293.66, 329.63, 392.0, 440.0, 329.63];
            let step = 0;
            const swell = () => {
                const f = scale[step % scale.length];
                step++;
                const t0 = ctx.currentTime;
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(f, t0);
                g.gain.setValueAtTime(0.0001, t0);
                g.gain.exponentialRampToValueAtTime(0.14, t0 + 1.1);
                g.gain.exponentialRampToValueAtTime(0.0001, t0 + 4.4);
                osc.connect(g); g.connect(master);
                osc.start(t0); osc.stop(t0 + 4.6);
            };
            swell();
            schedRand(4600, 6200, swell);
        } else if (toneId === "forest") {
            addNoise("pink", "bandpass", 380, 1.4, 0.44, 0.067, 135);
            addNoise("brown", "lowpass", 210, 0.8, 0.25, 0.043, 45);
        }

        activeBed = { ctx, master, nodes, timers, toneId };
    }

    function updateActiveBedVolume() {
        if (!activeBed) return;
        const target = Math.max(0.0001, Math.min(0.82, zen.volume * 0.78));
        try {
            activeBed.master.gain.setTargetAtTime(target, activeBed.ctx.currentTime, 0.12);
        } catch (e) {}
    }

    function playZenCue(kind) {
        if (!isGlobalSoundEnabled() || zen.volume <= 0.01) return;
        const audio = getZenAudio();
        if (!audio) return;
        const { ctx, out } = audio;
        const now = ctx.currentTime;
        const scaleVol = Math.max(0.25, zen.volume);

        function chime(freq, off, dur, peak) {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + off);
            g.gain.setValueAtTime(0.0001, now + off);
            g.gain.exponentialRampToValueAtTime((peak || 0.18) * scaleVol, now + off + 0.025);
            g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
            osc.connect(g);
            g.connect(out);
            osc.start(now + off);
            osc.stop(now + off + dur + 0.06);
        }

        if (kind === "click") chime(480, 0, 0.05, 0.07);
        else if (kind === "inhale") chime(396, 0, 0.55, 0.18);
        else if (kind === "hold") chime(432, 0, 0.36, 0.12);
        else if (kind === "exhale") chime(324, 0, 0.60, 0.18);
        else if (kind === "start") { chime(396, 0, 0.65, 0.22); chime(528, 0.14, 0.95, 0.18); }
        else if (kind === "wither") { chime(260, 0, 0.20, 0.16); chime(196, 0.12, 0.28, 0.14); }
        else if (kind === "bloom") { [396, 528, 660, 792].forEach((f, i) => chime(f, i * 0.15, 1.0, 0.20)); }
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
    // 2. 3D FLIP CARD CONTROLLER + 3.5S RETURN BAR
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
    // 3. GLITTERING BOX BREATHING + LIVING TERRARIUM RAF LOOP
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
    // 4. TIMER CONTROLS & SESSION LOGGING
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
            startZenSoundBed(zen.tone);
        } else if (timer.running) {
            timer.remainingSec = getRemainingSec();
            timer.running = false;
            timer.endTime = null;
            playZenCue("click");
            stopZenSoundBed(0.35);
        } else {
            timer.running = true;
            timer.endTime = Date.now() + getRemainingSec() * 1000;
            timer.breathBaseMs = Date.now();
            lastBreathPhaseIdx = -1;
            playZenCue("click");
            startZenSoundBed(zen.tone);
        }

        saveTimer();
        renderDialUI();
    }

    function completeZenSession() {
        stopZenSoundBed(0.5);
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
        stopZenSoundBed(0.3);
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
    // 5. MAIN DIAL, 12-TREE PICKER & 10-TREE LIVING GROVE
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

        const toneSel = document.getElementById("zen-tone-select");
        if (toneSel) toneSel.value = zen.tone;
        const volPct = Math.round(zen.volume * 100);
        const volSlider = document.getElementById("zen-vol-slider");
        if (volSlider) volSlider.value = String(volPct);
        const volPctEl = document.getElementById("zen-vol-pct");
        if (volPctEl) volPctEl.textContent = `${volPct}%`;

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

        if (groveCtrl) {
            groveCtrl.setTrees(pageSlice, (tr) => {
                if (!inspEl || !tr) return;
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
    }

    // ==========================================
    // 6. MODAL HELPERS & EVENT WIRING
    // ==========================================
    function openModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove("hidden");
        if (id === "zen-trees-modal") renderTreesModalGrid();
        if (id === "zen-articles-modal") renderTodayArticle();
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
        if (id === "zen-music-modal" && !timer.running) stopZenSoundBed(0.3);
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

    document.getElementById("zen-tone-select")?.addEventListener("change", (e) => {
        const val = e.target.value;
        if (!VALID_TONES.includes(val)) return;
        zen.tone = val;
        saveZen();
        if (timer.running) startZenSoundBed(zen.tone);
        else if (zen.tone === "silent") {
            stopZenSoundBed(0.2);
            playZenCue("inhale");
        } else {
            startZenSoundBed(zen.tone);
            previewStopTimer = setTimeout(() => { if (!timer.running) stopZenSoundBed(0.5); }, 4000);
        }
    });

    document.getElementById("zen-tone-preview")?.addEventListener("click", () => {
        if (activeBed && !timer.running) { stopZenSoundBed(0.3); return; }
        if (zen.tone === "silent") { playZenCue("start"); return; }
        startZenSoundBed(zen.tone);
        if (!timer.running) {
            previewStopTimer = setTimeout(() => { if (!timer.running) stopZenSoundBed(0.5); }, 4500);
        }
    });

    document.getElementById("zen-vol-slider")?.addEventListener("input", (e) => {
        zen.volume = Math.max(0, Math.min(1, Number(e.target.value) / 100));
        saveZen();
        const volPctEl = document.getElementById("zen-vol-pct");
        if (volPctEl) volPctEl.textContent = `${Math.round(zen.volume * 100)}%`;
        updateActiveBedVolume();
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
            saveZen();
            renderLivingGrove();
        });
    });

    document.querySelectorAll("#zen-plot-tags .todo-mini-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            playZenCue("click");
            zen.plotTag = btn.getAttribute("data-plot-tag") || "all";
            grovePage = 0;
            saveZen();
            renderLivingGrove();
        });
    });

    document.getElementById("btn-toggle-withered")?.addEventListener("click", () => {
        playZenCue("click");
        zen.hideWithered = !zen.hideWithered;
        grovePage = 0;
        saveZen();
        renderLivingGrove();
    });

    document.getElementById("btn-grove-prev")?.addEventListener("click", () => {
        if (grovePage <= 0) return;
        playZenCue("click");
        grovePage--;
        renderLivingGrove();
    });

    document.getElementById("btn-grove-next")?.addEventListener("click", () => {
        playZenCue("click");
        grovePage++;
        renderLivingGrove();
    });

    document.getElementById("btn-zen-banner-close")?.addEventListener("click", () => {
        document.getElementById("zen-banner")?.classList.add("hidden");
    });

    if (window.FocusFlowCloud && typeof window.FocusFlowCloud.onSynced === "function") {
        window.FocusFlowCloud.onSynced((data) => {
            if (data && data.zen_state && typeof data.zen_state === "object" && Object.keys(data.zen_state).length > 0) {
                zen = normalizeZenState(data.zen_state);
                renderAll();
            }
        });
    }

    window.addEventListener("beforeunload", () => {
        stopZenSoundBed(0.15);
        if (groveCtrl) groveCtrl.stop();
    });

    setInterval(() => {
        if (timer.running && timer.endTime && Date.now() >= timer.endTime) {
            completeZenSession();
            return;
        }
        if (timer.running) renderDialUI();
        else syncTimePhasePills();
    }, 500);

    if (timer.running && timer.endTime && Date.now() >= timer.endTime) {
        completeZenSession();
    }

    renderAll();
})();
