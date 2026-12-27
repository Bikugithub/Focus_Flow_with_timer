// ==========================================
// FOCUSFLOW ZEN MODE ENGINE (zen.js)
// 10 Realistic Compressor-Boosted Meditation Tones (Meditation + Box Breathing)
// Glittering 5-20 Cycle Box Breathing Canvas • Today-Only 1->62 Daily Read • Zen Garden
// ==========================================
(function () {
    if (!document.getElementById("zen-dial-card")) return;

    const PLANTS = [
        { id: "clover", name: "Clover", fullName: "Sage Clover",   swatch: "#5fa366" },
        { id: "bonsai", name: "Bonsai", fullName: "Mocha Bonsai",  swatch: "#2f7d44" },
        { id: "sakura", name: "Sakura", fullName: "Sakura Tree",   swatch: "#e88da6" },
        { id: "pine",   name: "Pine",   fullName: "Alpine Pine",   swatch: "#2b6e5c" },
        { id: "lotus",  name: "Lotus",  fullName: "Moonlit Lotus", swatch: "#6ca6d9" }
    ];

    const VALID_TONES = ["tibetan", "om", "temple", "crystal", "tanpura", "ocean", "rain", "flute", "forest", "silent"];
    const STAGE_NAMES = ["Seed", "Sprout", "Sapling", "Full Bloom"];
    const RING_CIRC = 2 * Math.PI * 108;
    const SECONDS_PER_BOX_CYCLE = 16; // 4s Inhale + 4s Hold + 4s Exhale + 4s Hold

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

    // ==========================================
    // PERSISTENT ZEN STATE
    // ==========================================
    let zen = Object.assign({
        selectedPlant: "lotus",
        tone: "tibetan",
        volume: 0.80,
        counts: { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 },
        trees: [],
        plotRange: "today",
        plotTag: "all"
    }, readJSON("ff_zen_v1", {}));

    if (!PLANTS.some((p) => p.id === zen.selectedPlant)) zen.selectedPlant = "lotus";
    if (!VALID_TONES.includes(zen.tone)) zen.tone = "tibetan";
    if (typeof zen.volume !== "number" || isNaN(zen.volume)) zen.volume = 0.80;
    if (!zen.counts || typeof zen.counts !== "object") zen.counts = { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 };
    if (!Array.isArray(zen.trees)) zen.trees = [];

    let timer = Object.assign({
        practice: "meditation", // meditation | breathing
        durationMins: 10,
        cycles: 10, // 5 to 20 cycles for Box Breathing
        running: false,
        started: false,
        endTime: null,
        remainingSec: 10 * 60,
        breathBaseMs: 0
    }, readJSON("ff_zen_timer_v1", {}));

    if (!["meditation", "breathing"].includes(timer.practice)) timer.practice = "meditation";
    timer.cycles = Math.min(20, Math.max(5, parseInt(timer.cycles, 10) || 10));
    timer.durationMins = Math.min(60, Math.max(3, parseInt(timer.durationMins, 10) || 10));

    let bannerTimer = null;
    let lastPreviewWitherUntil = 0;
    let lastBreathPhaseIdx = -1;
    let previewStopTimer = null;

    function saveZen() { writeJSON("ff_zen_v1", zen); }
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
    // 10 REALISTIC, LOUDER (COMPRESSOR-BALANCED) MEDITATION TONES
    // ==========================================
    let zCtx = null;
    let zComp = null;
    let activeBed = null;

    function getZenAudio() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!zCtx) {
            zCtx = new AC();
            zComp = zCtx.createDynamicsCompressor();
            zComp.threshold.value = -16;
            zComp.knee.value = 18;
            zComp.ratio.value = 4;
            zComp.attack.value = 0.008;
            zComp.release.value = 0.18;
            zComp.connect(zCtx.destination);
        }
        if (zCtx.state === "suspended") zCtx.resume().catch(() => {});
        return { ctx: zCtx, out: zComp };
    }

    function makeNoiseBuffer(ctx, kind) {
        const len = ctx.sampleRate * 4;
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, last = 0;
        for (let i = 0; i < len; i++) {
            const w = Math.random() * 2 - 1;
            if (kind === "brown") {
                last = (last + 0.025 * w) / 1.025;
                data[i] = last * 3.6;
            } else {
                b0 = 0.997 * b0 + w * 0.029;
                b1 = 0.985 * b1 + w * 0.032;
                b2 = 0.950 * b2 + w * 0.048;
                data[i] = (b0 + b1 + b2 + w * 0.016) * 1.6;
            }
        }
        return buf;
    }

    function stopZenSoundBed(fadeSec) {
        clearTimeout(previewStopTimer);
        if (!activeBed) return;
        const old = activeBed;
        activeBed = null;
        old.timers.forEach((id) => clearInterval(id));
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
        const boostedTarget = Math.max(0.0001, Math.min(1.15, zen.volume * 0.95));
        const now = ctx.currentTime;
        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(boostedTarget, now + 0.85);
        master.connect(out);

        const nodes = [];
        const timers = [];

        function addOsc(freq, wave, gainVal, detuneVal, lfoRate, lfoDepth) {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = wave || "sine";
            osc.frequency.value = freq;
            if (detuneVal) osc.detune.value = detuneVal;
            g.gain.value = gainVal;
            if (lfoRate && lfoDepth) {
                const lfo = ctx.createOscillator();
                const lg = ctx.createGain();
                lfo.frequency.value = lfoRate;
                lg.gain.value = lfoDepth;
                lfo.connect(lg);
                lg.connect(g.gain);
                lfo.start();
                nodes.push(lfo, lg);
            }
            osc.connect(g);
            g.connect(master);
            osc.start();
            nodes.push(osc, g);
            return { osc, g };
        }

        function strikePartials(partials, dur) {
            if (ctx.state !== "running") return;
            const t0 = ctx.currentTime;
            partials.forEach(([freq, peak, wave, decayMul]) => {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = wave || "sine";
                osc.frequency.setValueAtTime(freq, t0);
                g.gain.setValueAtTime(0.0001, t0);
                g.gain.exponentialRampToValueAtTime(peak, t0 + 0.03);
                g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * (decayMul || 1));
                osc.connect(g);
                g.connect(master);
                osc.start(t0);
                osc.stop(t0 + dur * (decayMul || 1) + 0.08);
            });
        }

        function addNoise(kind, filterType, freq, qVal, gainVal, lfoRate, lfoDepth) {
            const src = ctx.createBufferSource();
            src.buffer = makeNoiseBuffer(ctx, kind);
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
            src.start();
            nodes.push(src, flt, g);
        }

        if (toneId === "tibetan") {
            // 1. Tibetan Singing Bowl: rich warm overtone shimmer + soft periodic rim strike
            addOsc(196.0, "sine", 0.28, 0, 0.35, 0.05);
            addOsc(197.4, "sine", 0.20, 0);
            addOsc(542.0, "sine", 0.11, 0, 0.52, 0.03);
            addOsc(988.0, "triangle", 0.04, 0);
            const strike = () => strikePartials([[196, 0.34, "sine", 1], [542, 0.16, "sine", 0.85], [988, 0.08, "sine", 0.65]], 6.2);
            strike();
            timers.push(setInterval(strike, 6800));
        } else if (toneId === "om") {
            // 2. Deep Om Drone: resonant 136.1Hz vocal-formant bed
            const src1 = ctx.createOscillator();
            const src2 = ctx.createOscillator();
            src1.type = "sawtooth"; src1.frequency.value = 136.1;
            src2.type = "triangle"; src2.frequency.value = 68.05;
            const f1 = ctx.createBiquadFilter();
            f1.type = "bandpass"; f1.frequency.value = 410; f1.Q.value = 2.6;
            const f2 = ctx.createBiquadFilter();
            f2.type = "lowpass"; f2.frequency.value = 520;
            const g1 = ctx.createGain(); g1.gain.value = 0.42;
            const g2 = ctx.createGain(); g2.gain.value = 0.34;
            src1.connect(f1); f1.connect(g1); g1.connect(master);
            src2.connect(f2); f2.connect(g2); g2.connect(master);
            src1.start(); src2.start();
            nodes.push(src1, src2, f1, f2, g1, g2);
            addOsc(272.2, "sine", 0.12, 3, 0.22, 0.03);
        } else if (toneId === "temple") {
            // 3. Temple Bell: deep bronze strike + warm resonant bed
            addOsc(146.83, "sine", 0.14, 0, 0.2, 0.03);
            const ring = () => strikePartials([
                [146.83, 0.44, "sine", 1.1],
                [293.66, 0.22, "triangle", 0.9],
                [440.0,  0.14, "sine", 0.72],
                [715.0,  0.07, "sine", 0.45]
            ], 6.4);
            ring();
            timers.push(setInterval(ring, 7000));
        } else if (toneId === "crystal") {
            // 4. Crystal Bowl (432Hz): glassy pure harmonic sustain
            addOsc(432.0, "sine", 0.26, 0, 0.42, 0.04);
            addOsc(433.6, "sine", 0.18, 0);
            addOsc(864.0, "sine", 0.09, 0, 0.65, 0.025);
            addOsc(216.0, "sine", 0.16, 0);
        } else if (toneId === "tanpura") {
            // 5. Warm Tanpura Drone: classic 4-string meditative pluck cycle (Pa-Sa-Sa-sa)
            addOsc(130.81, "sine", 0.18, 0);
            const notes = [196.0, 261.63, 261.63, 130.81];
            let idx = 0;
            const pluck = () => {
                const f = notes[idx % 4];
                idx++;
                strikePartials([[f, 0.28, "sawtooth", 0.55], [f * 2, 0.14, "triangle", 0.75], [f, 0.24, "sine", 1.0]], 2.8);
            };
            pluck();
            timers.push(setInterval(pluck, 1250));
        } else if (toneId === "ocean") {
            // 6. Soft Ocean Waves: rhythmic surf swell
            addNoise("brown", "lowpass", 420, 0.7, 0.62, 0.13, 240);
            addNoise("pink", "bandpass", 780, 0.8, 0.22, 0.13, 260);
        } else if (toneId === "rain") {
            // 7. Gentle Monsoon Rain: steady soft rainfall + warm bed
            addNoise("pink", "bandpass", 1120, 0.6, 0.52, 0.09, 140);
            addNoise("brown", "lowpass", 340, 0.7, 0.46, 0.12, 65);
            timers.push(setInterval(() => {
                strikePartials([[1550 + Math.random() * 850, 0.045, "sine", 1]], 0.16);
            }, 620));
        } else if (toneId === "flute") {
            // 8. Bamboo Flute Pad: airy pentatonic phrases + soft breath bed
            addNoise("pink", "bandpass", 920, 2.2, 0.14, 0.18, 120);
            addOsc(261.63, "sine", 0.14, 0, 0.25, 0.03);
            const scale = [392.0, 440.0, 523.25, 587.33, 659.25, 523.25];
            let step = 0;
            const blow = () => {
                const f = scale[step % scale.length];
                step++;
                if (ctx.state !== "running") return;
                const t0 = ctx.currentTime;
                const osc = ctx.createOscillator();
                const flt = ctx.createBiquadFilter();
                const g = ctx.createGain();
                osc.type = "triangle";
                osc.frequency.setValueAtTime(f, t0);
                flt.type = "lowpass"; flt.frequency.value = 1400;
                g.gain.setValueAtTime(0.0001, t0);
                g.gain.exponentialRampToValueAtTime(0.24, t0 + 0.55);
                g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.4);
                osc.connect(flt); flt.connect(g); g.connect(master);
                osc.start(t0); osc.stop(t0 + 3.5);
            };
            blow();
            timers.push(setInterval(blow, 3700));
        } else if (toneId === "forest") {
            // 9. Night Forest Breeze: soft wind + gentle distant cricket pulses
            addNoise("pink", "bandpass", 460, 1.0, 0.42, 0.14, 150);
            addNoise("brown", "lowpass", 240, 0.8, 0.28);
            timers.push(setInterval(() => {
                strikePartials([[3950, 0.045, "sine", 1], [4120, 0.03, "sine", 0.8]], 0.14);
                setTimeout(() => strikePartials([[3950, 0.04, "sine", 1]], 0.14), 170);
            }, 2400));
        }

        activeBed = { ctx, master, nodes, timers, toneId };
    }

    function updateActiveBedVolume() {
        if (!activeBed) return;
        const target = Math.max(0.0001, Math.min(1.15, zen.volume * 0.95));
        try {
            activeBed.master.gain.setTargetAtTime(target, activeBed.ctx.currentTime, 0.12);
        } catch (e) {}
    }

    // Crisp Louder Zen Chimes (Start, Breath Phase Cue, Bloom, Wither)
    function playZenCue(kind) {
        if (!isGlobalSoundEnabled() || zen.volume <= 0.01) return;
        const audio = getZenAudio();
        if (!audio) return;
        const { ctx, out } = audio;
        const now = ctx.currentTime;
        const scaleVol = Math.max(0.25, zen.volume);

        function chime(freq, off, dur, wave, peak) {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = wave || "sine";
            osc.frequency.setValueAtTime(freq, now + off);
            g.gain.setValueAtTime(0.0001, now + off);
            g.gain.exponentialRampToValueAtTime((peak || 0.22) * scaleVol, now + off + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
            osc.connect(g);
            g.connect(out);
            osc.start(now + off);
            osc.stop(now + off + dur + 0.05);
        }

        if (kind === "click") {
            chime(500, 0, 0.05, "triangle", 0.10);
        } else if (kind === "inhale") {
            chime(396, 0, 0.50, "sine", 0.24);
        } else if (kind === "hold") {
            chime(440, 0, 0.34, "sine", 0.18);
        } else if (kind === "exhale") {
            chime(330, 0, 0.55, "sine", 0.24);
        } else if (kind === "start") {
            chime(396, 0, 0.65, "sine", 0.28);
            chime(528, 0.12, 0.9, "sine", 0.24);
        } else if (kind === "wither") {
            chime(260, 0, 0.18, "triangle", 0.22);
            chime(196, 0.12, 0.26, "sine", 0.20);
        } else if (kind === "bloom") {
            [396, 528, 660, 792].forEach((f, i) => chime(f, i * 0.14, 0.95, "sine", 0.26));
        }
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
    // PIXEL-ART TREE SPRITE RENDERER (5 SPECIES × 4 STAGES + WITHERED)
    // ==========================================
    function px(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawPixelTree(ctx, plantId, stageIdx, t, isWithered, size) {
        const u = size / 40;
        ctx.save();
        ctx.imageSmoothingEnabled = false;

        px(ctx, 0, 0, size, size * 0.72, "#d8e9d7");
        px(ctx, 0, size * 0.62, size, size * 0.14, "#e6efe0");
        const cloudShift = ((t * 1.3) % 46) - 6;
        px(ctx, (6 + cloudShift * 0.4) * u, 6 * u, 7 * u, 2 * u, "#f6f8ee");
        px(ctx, (7 + cloudShift * 0.4) * u, 5 * u, 5 * u, 1 * u, "#f6f8ee");
        px(ctx, (24 + ((cloudShift * 0.3 + 12) % 44 - 6)) * u, 9 * u, 6 * u, 2 * u, "#f6f8ee");
        px(ctx, 7 * u, 6 * u, 4 * u, 4 * u, "#f6d776");
        px(ctx, 8 * u, 5 * u, 2 * u, 6 * u, "#f6d776");
        px(ctx, 6 * u, 7 * u, 6 * u, 2 * u, "#f6d776");

        px(ctx, 0, 30 * u, size, 10 * u, "#7aa85c");
        px(ctx, 0, 33 * u, size, 7 * u, "#5e8c49");
        for (let gx = 1; gx < 39; gx += 3) {
            px(ctx, gx * u, 29 * u, 1 * u, 2 * u, gx % 2 === 0 ? "#8ec06b" : "#5e8c49");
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
            px(ctx, 11 * u, 31 * u, 18 * u, 3 * u, "#6e472d");
            px(ctx, 13 * u, 30 * u, 14 * u, 2 * u, "#85583a");
            px(ctx, 15 * u, 29 * u, 10 * u, 1 * u, "#966646");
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
                px(ctx, 12 * u, 28 * u, 7 * u, 3 * u, "#529954");
                px(ctx, 22 * u, 29 * u, 6 * u, 2 * u, "#64ad61");
                px(ctx, 19 * u, 21 * u, 2 * u, 10 * u, "#3f7a49");
                px(ctx, (18 + sway) * u, 17 * u, 4 * u, 5 * u, "#ed8ca6");
                px(ctx, (19 + sway) * u, 16 * u, 2 * u, 2 * u, "#ffd1de");
            }
            ctx.restore();
            return;
        }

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
        } else {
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
        }

        if (Math.sin(t * 4) > 0.35) {
            px(ctx, 11 * u, 10 * u, 1.5 * u, 1.5 * u, "#fff6c2");
            px(ctx, 28 * u, 12 * u, 1.5 * u, 1.5 * u, "#fff6c2");
        }
        ctx.restore();
    }

    // ==========================================
    // GLITTERING 4-4-4-4 BOX BREATHING CANVAS ENGINE
    // ==========================================
    const boxCanvas = document.getElementById("zen-box-canvas");
    const boxCtx = boxCanvas ? boxCanvas.getContext("2d") : null;
    const boxPhaseEl = document.getElementById("zen-box-phase");
    const boxCountEl = document.getElementById("zen-box-count");

    const trailParticles = [];
    const burstSparks = [];
    const ambientGlitter = Array.from({ length: 24 }, (_, i) => ({
        angle: (Math.PI * 2 * i) / 24,
        dist: 0.35 + (i % 5) * 0.14,
        phase: i * 0.85,
        size: 2 + (i % 3)
    }));

    function spawnCornerBurst(x, y, accent) {
        for (let i = 0; i < 10; i++) {
            const a = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
            const sp = 0.7 + Math.random() * 1.4;
            burstSparks.push({
                x, y,
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp,
                life: 1.0,
                size: i % 2 === 0 ? 3.5 : 2.5,
                col: i % 2 === 0 ? accent : "#ffe38f"
            });
        }
    }

    function renderBoxBreathing(nowMs, t) {
        if (!boxCtx || timer.practice !== "breathing") return;
        const w = boxCanvas.width;
        const h = boxCanvas.height;
        const cs = getComputedStyle(document.documentElement);
        const accent = cs.getPropertyValue("--accent").trim() || "#c85a3a";
        const borderCol = cs.getPropertyValue("--border").trim() || "#485d50";
        const surf2 = cs.getPropertyValue("--surface-2").trim() || "#d8e1d4";

        boxCtx.clearRect(0, 0, w, h);

        const pad = 28;
        const side = w - pad * 2;
        const x0 = pad, y0 = pad, x1 = pad + side, y1 = pad + side;
        const cx = w / 2, cy = h / 2;

        // Outer track square
        boxCtx.strokeStyle = surf2;
        boxCtx.lineWidth = 7;
        boxCtx.strokeRect(x0, y0, side, side);

        // Glowing corner anchors
        const corners = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
        corners.forEach(([kx, ky]) => {
            boxCtx.fillStyle = borderCol;
            boxCtx.fillRect(kx - 4, ky - 4, 8, 8);
        });

        let phaseIdx = 0;
        let phaseFrac = 0;
        let lungFill = 0.50; // Keeps inner border clear of READY / INHALE text
        let dotX = x0, dotY = y0;

        if (timer.running) {
            const elapsedSec = Math.max(0, (nowMs - (timer.breathBaseMs || nowMs)) / 1000);
            const cycleSec = elapsedSec % SECONDS_PER_BOX_CYCLE;
            phaseIdx = Math.floor(cycleSec / 4); // 0:Inhale, 1:Hold, 2:Exhale, 3:Hold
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
                dotX = x0 + side * phaseFrac;
                dotY = y0;
                lungFill = 0.48 + phaseFrac * 0.42; // Expands smoothly
            } else if (phaseIdx === 1) {
                dotX = x1;
                dotY = y0 + side * phaseFrac;
                lungFill = 0.90 + Math.sin(t * 5) * 0.015; // Calm shimmer hold
            } else if (phaseIdx === 2) {
                dotX = x1 - side * phaseFrac;
                dotY = y1;
                lungFill = 0.90 - phaseFrac * 0.42; // Contracts smoothly
            } else {
                dotX = x0;
                dotY = y1 - side * phaseFrac;
                lungFill = 0.48 + Math.sin(t * 4) * 0.01;
            }

            // Emit comet stardust trail behind the orb
            if (Math.random() < 0.72) {
                trailParticles.push({
                    x: dotX + (Math.random() - 0.5) * 5,
                    y: dotY + (Math.random() - 0.5) * 5,
                    vx: (Math.random() - 0.5) * 0.35,
                    vy: (Math.random() - 0.5) * 0.35,
                    life: 1.0,
                    size: Math.random() < 0.5 ? 3 : 2,
                    col: Math.random() < 0.45 ? "#ffe38f" : accent
                });
            }

            // Concentric breath aura rings
            boxCtx.save();
            const auraR = (side * 0.32) * lungFill;
            const grd = boxCtx.createRadialGradient(cx, cy, 4, cx, cy, auraR * 1.45);
            grd.addColorStop(0, "rgba(255, 227, 143, 0.24)");
            grd.addColorStop(0.55, "rgba(255, 227, 143, 0.08)");
            grd.addColorStop(1, "rgba(255, 227, 143, 0)");
            boxCtx.fillStyle = grd;
            boxCtx.beginPath();
            boxCtx.arc(cx, cy, auraR * 1.45, 0, Math.PI * 2);
            boxCtx.fill();
            boxCtx.restore();

            // Active progress perimeter trace
            boxCtx.save();
            boxCtx.strokeStyle = accent;
            boxCtx.lineWidth = 7;
            boxCtx.lineCap = "square";
            boxCtx.shadowColor = accent;
            boxCtx.shadowBlur = 10;
            boxCtx.beginPath();
            boxCtx.moveTo(x0, y0);
            if (phaseIdx === 0) {
                boxCtx.lineTo(dotX, dotY);
            } else if (phaseIdx === 1) {
                boxCtx.lineTo(x1, y0); boxCtx.lineTo(dotX, dotY);
            } else if (phaseIdx === 2) {
                boxCtx.lineTo(x1, y0); boxCtx.lineTo(x1, y1); boxCtx.lineTo(dotX, dotY);
            } else {
                boxCtx.lineTo(x1, y0); boxCtx.lineTo(x1, y1); boxCtx.lineTo(x0, y1); boxCtx.lineTo(dotX, dotY);
            }
            boxCtx.stroke();
            boxCtx.restore();
        } else {
            lastBreathPhaseIdx = -1;
            if (boxPhaseEl) boxPhaseEl.textContent = timer.started ? "PAUSED" : "READY";
            if (boxCountEl) boxCountEl.textContent = "4";
        }

        // Living Ambient Glitter Particles (drift inward on Inhale, shimmer on Hold, drift outward on Exhale)
        ambientGlitter.forEach((g) => {
            const twinkle = 0.25 + 0.75 * Math.abs(Math.sin(t * 3.1 + g.phase));
            let radial = g.dist;
            if (timer.running) {
                if (phaseIdx === 0) radial = Math.max(0.28, g.dist * (1.15 - phaseFrac * 0.45));
                else if (phaseIdx === 2) radial = Math.min(0.95, g.dist * (0.70 + phaseFrac * 0.45));
            }
            const gx = cx + Math.cos(g.angle + t * 0.25) * (side * 0.48 * radial);
            const gy = cy + Math.sin(g.angle + t * 0.25) * (side * 0.48 * radial);
            boxCtx.fillStyle = g.phase % 1.5 > 0.75 ? "#ffe38f" : accent;
            boxCtx.globalAlpha = twinkle * (timer.running ? 0.85 : 0.35);
            boxCtx.fillRect(Math.round(gx), Math.round(gy), g.size, g.size);
        });
        boxCtx.globalAlpha = 1;

        // Expanding / contracting inner breathing square (always clears center text)
        const innerSide = (side - 20) * lungFill;
        const ix = (w - innerSide) / 2;
        const iy = (h - innerSide) / 2;
        boxCtx.save();
        boxCtx.globalAlpha = 0.16;
        boxCtx.fillStyle = accent;
        boxCtx.fillRect(ix, iy, innerSide, innerSide);
        boxCtx.globalAlpha = 0.75;
        boxCtx.strokeStyle = accent;
        boxCtx.lineWidth = 2;
        boxCtx.strokeRect(ix, iy, innerSide, innerSide);
        boxCtx.restore();

        // Update & draw comet trail particles
        for (let i = trailParticles.length - 1; i >= 0; i--) {
            const p = trailParticles[i];
            p.x += p.vx; p.y += p.vy; p.life -= 0.032;
            if (p.life <= 0) { trailParticles.splice(i, 1); continue; }
            boxCtx.globalAlpha = p.life;
            boxCtx.fillStyle = p.col;
            boxCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        }

        // Update & draw corner burst sparks
        for (let i = burstSparks.length - 1; i >= 0; i--) {
            const s = burstSparks[i];
            s.x += s.vx; s.y += s.vy; s.life -= 0.028;
            if (s.life <= 0) { burstSparks.splice(i, 1); continue; }
            boxCtx.globalAlpha = s.life;
            boxCtx.fillStyle = s.col;
            boxCtx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
        }
        boxCtx.globalAlpha = 1;

        // Glowing tracer orb
        if (timer.running) {
            boxCtx.save();
            boxCtx.shadowColor = "#ffe38f";
            boxCtx.shadowBlur = 14;
            boxCtx.fillStyle = accent;
            boxCtx.beginPath();
            boxCtx.arc(dotX, dotY, 8.5, 0, Math.PI * 2);
            boxCtx.fill();
            boxCtx.fillStyle = "#fff8dc";
            boxCtx.beginPath();
            boxCtx.arc(dotX, dotY, 3.6, 0, Math.PI * 2);
            boxCtx.fill();
            boxCtx.restore();
        }
    }

    // Live Animation Loop
    const treeCanvas = document.getElementById("zen-tree-canvas");
    const treeCtx = treeCanvas.getContext("2d");

    function renderZenFrame(ts) {
        const t = ts / 1000;
        const frac = getProgressFraction();
        const isWitherPreview = Date.now() < lastPreviewWitherUntil && !timer.started;
        const stageIdx = timer.started ? getStageFromProgress(frac) : 0;

        treeCtx.clearRect(0, 0, treeCanvas.width, treeCanvas.height);
        drawPixelTree(treeCtx, zen.selectedPlant, stageIdx, t, isWitherPreview, treeCanvas.width);
        renderBoxBreathing(Date.now(), t);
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
        renderSpeciesStrip();
    }

    function completeZenSession() {
        stopZenSoundBed(0.5);
        const totalSec = getTotalTargetSec();
        const minsRounded = Math.max(1, Math.round(totalSec / 60));
        const plantId = zen.selectedPlant;
        const tag = timer.practice;
        const cyclesDone = tag === "breathing" ? timer.cycles : null;
        const plantObj = PLANTS.find((p) => p.id === plantId) || PLANTS[0];
        const tagLabel = tag === "breathing" ? `Box Breathing • ${cyclesDone}× (${formatMinSec(totalSec)})` : `Meditation • ${timer.durationMins}m`;

        timer.running = false;
        timer.started = false;
        timer.endTime = null;
        timer.remainingSec = getTotalTargetSec();
        lastBreathPhaseIdx = -1;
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
        showBanner("ZEN BLOOMED", `${plantObj.fullName} [${tagLabel}] planted in your Zen Garden.`);
        renderAll();
    }

    function giveUpZen() {
        if (!confirm("Leave this Zen session early? Your growing plant will wither in today's Zen Garden.")) return;
        stopZenSoundBed(0.3);
        const tagLabel = timer.practice === "breathing" ? "Box Breathing" : "Meditation";

        zen.trees.unshift({
            id: Date.now(),
            plantId: zen.selectedPlant,
            tag: timer.practice,
            cycles: timer.practice === "breathing" ? timer.cycles : null,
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
        saveTimer();

        playZenCue("wither");
        showBanner("PLANT WITHERED", `Ended ${tagLabel} early. A dry twig was placed in today's Zen Garden.`);
        renderAll();
    }

    // ==========================================
    // UI RENDERERS
    // ==========================================
    function renderDialUI() {
        const frac = getProgressFraction();
        const stageIdx = timer.started ? getStageFromProgress(frac) : 0;
        const isBreathing = timer.practice === "breathing";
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

        const visualStage = document.getElementById("zen-visual-stage");
        const boxPanel = document.getElementById("zen-box-panel");
        boxPanel?.classList.toggle("hidden", !isBreathing);
        visualStage?.classList.toggle("has-box", isBreathing);

        document.querySelectorAll(".zen-practice-btn").forEach((b) => {
            const act = b.getAttribute("data-practice") === timer.practice;
            b.classList.toggle("active", act);
            b.setAttribute("aria-selected", String(act));
            b.disabled = timer.started;
        });

        // Audio bar sync
        const toneSel = document.getElementById("zen-tone-select");
        if (toneSel) toneSel.value = zen.tone;
        const volPct = Math.round(zen.volume * 100);
        const volSlider = document.getElementById("zen-vol-slider");
        if (volSlider) volSlider.value = String(volPct);
        const volPctEl = document.getElementById("zen-vol-pct");
        if (volPctEl) volPctEl.textContent = `${volPct}%`;

        // Duration / Cycle controls (idle only)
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
            if (!timer.started) primaryBtn.textContent = isBreathing ? `Begin ${timer.cycles} Cycles` : "Begin & Plant";
            else primaryBtn.textContent = timer.running ? "Pause" : "Resume";
        }
        document.getElementById("btn-zen-giveup")?.classList.toggle("hidden", !timer.started);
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
                if (timer.started || zen.selectedPlant === p.id) return;
                playZenCue("click");
                zen.selectedPlant = p.id;
                saveZen();
                renderSpeciesStrip();
            });
            strip.appendChild(btn);
        });
    }

    // Today-Only Article Renderer (from standalone articles.js, 1 -> 62 auto-cycle)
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
        renderSpeciesStrip();
        renderTodayArticle();
        renderZenGardenPlot();
    }

    // ==========================================
    // EVENT WIRING & TICK LOOP
    // ==========================================
    document.querySelectorAll(".zen-practice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (timer.started) return;
            playZenCue("click");
            timer.practice = btn.getAttribute("data-practice") === "breathing" ? "breathing" : "meditation";
            timer.remainingSec = getTotalTargetSec();
            saveTimer();
            renderDialUI();
        });
    });

    document.getElementById("zen-tone-select")?.addEventListener("change", (e) => {
        const val = e.target.value;
        if (!VALID_TONES.includes(val)) return;
        zen.tone = val;
        saveZen();
        if (timer.running) startZenSoundBed(zen.tone);
        else {
            // Brief 4-second audition when switching tones while idle
            if (zen.tone === "silent") {
                stopZenSoundBed(0.2);
                playZenCue("inhale");
            } else {
                startZenSoundBed(zen.tone);
                previewStopTimer = setTimeout(() => {
                    if (!timer.running) stopZenSoundBed(0.5);
                }, 4000);
            }
        }
    });

    document.getElementById("zen-tone-preview")?.addEventListener("click", () => {
        if (activeBed && !timer.running) {
            stopZenSoundBed(0.3);
            return;
        }
        if (zen.tone === "silent") {
            playZenCue("start");
            return;
        }
        startZenSoundBed(zen.tone);
        if (!timer.running) {
            previewStopTimer = setTimeout(() => {
                if (!timer.running) stopZenSoundBed(0.5);
            }, 4500);
        }
    });

    document.getElementById("zen-vol-slider")?.addEventListener("input", (e) => {
        zen.volume = Math.max(0, Math.min(1, Number(e.target.value) / 100));
        saveZen();
        const volPctEl = document.getElementById("zen-vol-pct");
        if (volPctEl) volPctEl.textContent = `${Math.round(zen.volume * 100)}%`;
        updateActiveBedVolume();
    });

    // Meditation duration presets & slider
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

    // Box Breathing 5-20 cycle presets & slider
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

    window.addEventListener("beforeunload", () => stopZenSoundBed(0.15));

    // Live 500ms tick loop
    setInterval(() => {
        if (timer.running && timer.endTime && Date.now() >= timer.endTime) {
            completeZenSession();
            return;
        }
        if (timer.running) renderDialUI();
    }, 500);

    if (timer.running && timer.endTime && Date.now() >= timer.endTime) {
        completeZenSession();
    }

    renderAll();
})();
