// ==========================================
// FOCUSFLOW SLEEP SOUNDSCAPE ENGINE (sleep-audio.js)
// 20 Distinct Non-Robotic Stereo Soundscapes • Zero-Click Normalized 10s Buffers
// latencyHint: "playback" • 3.8kHz Warmth LP + Soft Limiter • Zero Stutter
// ==========================================
(function () {
    const SLEEP_GROUPS = [
        {
            id: "noise",
            title: "COLOR NOISES",
            note: "",
            tiles: [
                { id: "brown",  name: "Deep Brown",   icon: "🟤", defVol: 0.65 },
                { id: "pink",   name: "Velvet Pink",  icon: "🌸", defVol: 0.55 },
                { id: "green",  name: "Soft Green",   icon: "🌿", defVol: 0.55 },
                { id: "white",  name: "Warm White",   icon: "☁️", defVol: 0.40 },
                { id: "hearth", name: "Sub Hearth",   icon: "🌑", defVol: 0.60 }
            ]
        },
        {
            id: "water",
            title: "RAIN & WATER",
            note: "",
            tiles: [
                { id: "rain",        name: "Night Rain",      icon: "🌧️", defVol: 0.62 },
                { id: "window-rain", name: "Rain on Window",  icon: "🪟", defVol: 0.58 },
                { id: "thunder",     name: "Distant Thunder", icon: "🌩️", defVol: 0.55 },
                { id: "ocean",       name: "Ocean Waves",     icon: "🌊", defVol: 0.62 },
                { id: "stream",      name: "Forest Stream",   icon: "💧", defVol: 0.55 }
            ]
        },
        {
            id: "cozy",
            title: "WIND & COZY ROOM",
            note: "",
            tiles: [
                { id: "breeze",    name: "Night Breeze",   icon: "🍃", defVol: 0.55 },
                { id: "fan",       name: "Ceiling Fan",    icon: "🌀", defVol: 0.52 },
                { id: "cabin",     name: "Airplane Cabin", icon: "✈️", defVol: 0.58 },
                { id: "train",     name: "Night Train",    icon: "🚆", defVol: 0.56 },
                { id: "fireplace", name: "Cozy Fireplace", icon: "🔥", defVol: 0.60 }
            ]
        },
        {
            id: "waves",
            title: "SLEEP WAVES & PADS",
            note: "Best with earphones",
            tiles: [
                { id: "delta",    name: "Delta 4Hz",    icon: "🌙", defVol: 0.45 },
                { id: "theta",    name: "Theta 6Hz",    icon: "✨", defVol: 0.45 },
                { id: "alpha",    name: "Alpha 10Hz",   icon: "🧘", defVol: 0.42 },
                { id: "cloud432", name: "432Hz Cloud",  icon: "☁️", defVol: 0.48 },
                { id: "bowl",     name: "Distant Bowl", icon: "🔔", defVol: 0.50 }
            ]
        }
    ];

    const ALL_TILES = SLEEP_GROUPS.reduce((acc, g) => acc.concat(g.tiles), []);
    const TILE_MAP = {};
    ALL_TILES.forEach((t) => { TILE_MAP[t.id] = t; });

    const STARTER_MIXES = [
        { id: "monsoon",        name: "Monsoon Night",    layers: { rain: 0.66, thunder: 0.50, brown: 0.32 } },
        { id: "deep-cabin",     name: "Deep Cabin",       layers: { cabin: 0.60, brown: 0.38, delta: 0.38 } },
        { id: "midnight-train", name: "Midnight Train",   layers: { train: 0.64, "window-rain": 0.48, hearth: 0.28 } },
        { id: "delta-drift",    name: "Deep Delta Drift", layers: { ocean: 0.58, pink: 0.32, delta: 0.42, cloud432: 0.34 } }
    ];

    // ==========================================
    // DIRECT PLAYBACK AUDIO BUS (NO STUTTERING STREAM BRIDGE)
    // ==========================================
    let ctx = null;
    let masterGain = null;
    let warmthFilter = null;
    let compressor = null;

    const bufferCache = new Map();
    const activeLayers = new Map();
    let masterVolume = 0.80;
    let isPaused = false;
    let fadeMultiplier = 1.0;

    function ensureContext() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!ctx) {
            try {
                ctx = new AC({ latencyHint: "playback" });
            } catch (e) {
                ctx = new AC();
            }
            masterGain = ctx.createGain();
            masterGain.gain.value = masterVolume * 0.78;

            // Gentle warmth roll-off to eliminate harsh digital hiss
            warmthFilter = ctx.createBiquadFilter();
            warmthFilter.type = "lowpass";
            warmthFilter.frequency.value = 3800;
            warmthFilter.Q.value = 0.6;

            // Soft leveling limiter for clean headroom even at 100% master
            compressor = ctx.createDynamicsCompressor();
            compressor.threshold.value = -16;
            compressor.knee.value = 22;
            compressor.ratio.value = 3.0;
            compressor.attack.value = 0.015;
            compressor.release.value = 0.25;

            masterGain.connect(warmthFilter);
            warmthFilter.connect(compressor);
            compressor.connect(ctx.destination);
        }
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        return ctx;
    }

    // 10-Second Independent L/R Stereo Noise Buffers (DC-Blocked & Peak-Normalized)
    function getStereoNoiseBuffer(kind) {
        if (bufferCache.has(kind)) return bufferCache.get(kind);
        const c = ensureContext();
        const durSec = 10;
        const len = c.sampleRate * durSec;
        const buf = c.createBuffer(2, len, c.sampleRate);

        for (let ch = 0; ch < 2; ch++) {
            const out = buf.getChannelData(ch);
            if (kind === "brown") {
                let last = 0;
                for (let i = 0; i < len; i++) {
                    const white = Math.random() * 2 - 1;
                    // Leaky integrator prevents runaway DC drift
                    last = (last + 0.02 * white) * 0.996;
                    out[i] = last;
                }
            } else if (kind === "pink" || kind === "green") {
                let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
                for (let i = 0; i < len; i++) {
                    const white = Math.random() * 2 - 1;
                    b0 = 0.99886 * b0 + white * 0.0555179;
                    b1 = 0.99332 * b1 + white * 0.0750759;
                    b2 = 0.96900 * b2 + white * 0.1538520;
                    b3 = 0.86650 * b3 + white * 0.3104856;
                    b4 = 0.55000 * b4 + white * 0.5329522;
                    b5 = -0.7616 * b5 - white * 0.0168980;
                    out[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
                    b6 = white * 0.115926;
                }
            } else {
                for (let i = 0; i < len; i++) {
                    out[i] = Math.random() * 2 - 1;
                }
            }

            // 1. Remove DC offset so waveform sits centered at 0.0
            let sum = 0;
            for (let i = 0; i < len; i++) sum += out[i];
            const mean = sum / len;
            let peak = 0.0001;
            for (let i = 0; i < len; i++) {
                out[i] -= mean;
                const a = Math.abs(out[i]);
                if (a > peak) peak = a;
            }

            // 2. Peak-normalize cleanly to [-0.78, +0.78] (zero clipping ever)
            const norm = 0.78 / peak;
            for (let i = 0; i < len; i++) out[i] *= norm;

            // 3. Smooth 160ms cosine crossfade at loop seam for seamless playback
            const seam = Math.min(Math.floor(c.sampleRate * 0.16), Math.floor(len * 0.05));
            for (let i = 0; i < seam; i++) {
                const t = 0.5 - 0.5 * Math.cos((Math.PI * i) / seam);
                out[len - seam + i] = out[len - seam + i] * (1 - t) + out[i] * t;
            }
        }

        bufferCache.set(kind, buf);
        return buf;
    }

    function applyMasterGain(rampSec) {
        if (!ctx || !masterGain) return;
        const now = ctx.currentTime;
        const target = isPaused ? 0.0001 : Math.max(0.0001, masterVolume * 0.78 * fadeMultiplier);
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(target, now, rampSec || 0.08);
    }

    // ==========================================
    // 20 DISTINCT ORGANIC LAYER BUILDERS
    // ==========================================
    function buildTileLayer(id, initVol) {
        const c = ensureContext();
        if (!c) return null;

        const layerGain = c.createGain();
        const now = c.currentTime;
        layerGain.gain.setValueAtTime(0.0001, now);
        layerGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, initVol), now + 0.75);
        layerGain.connect(masterGain);

        const nodes = [layerGain];
        const timers = [];

        function addNoise(kind, filterType, freq, qVal, gainVal, lfoRate, lfoDepth, lfoTarget) {
            const src = c.createBufferSource();
            src.buffer = getStereoNoiseBuffer(kind);
            src.loop = true;

            const flt = c.createBiquadFilter();
            flt.type = filterType;
            flt.frequency.value = freq;
            if (qVal) flt.Q.value = qVal;

            const g = c.createGain();
            g.gain.value = gainVal;

            if (lfoRate && lfoDepth) {
                const lfo = c.createOscillator();
                const lg = c.createGain();
                lfo.type = "sine";
                lfo.frequency.value = lfoRate;
                lg.gain.value = lfoDepth;
                lfo.connect(lg);
                lg.connect(lfoTarget === "gain" ? g.gain : flt.frequency);
                lfo.start();
                nodes.push(lfo, lg);
            }

            src.connect(flt);
            flt.connect(g);
            g.connect(layerGain);
            src.start(0, Math.random() * 8);
            nodes.push(src, flt, g);
            return { src, flt, g };
        }

        function addSine(freq, gainVal, panVal, lfoRate, lfoDepth) {
            const osc = c.createOscillator();
            osc.type = "sine";
            osc.frequency.value = freq;
            const g = c.createGain();
            g.gain.value = gainVal;

            if (lfoRate && lfoDepth) {
                const lfo = c.createOscillator();
                const lg = c.createGain();
                lfo.type = "sine";
                lfo.frequency.value = lfoRate;
                lg.gain.value = lfoDepth;
                lfo.connect(lg);
                lg.connect(g.gain);
                lfo.start();
                nodes.push(lfo, lg);
            }

            osc.connect(g);
            if (typeof c.createStereoPanner === "function" && typeof panVal === "number") {
                const pan = c.createStereoPanner();
                pan.pan.value = panVal;
                g.connect(pan);
                pan.connect(layerGain);
                nodes.push(pan);
            } else {
                g.connect(layerGain);
            }
            osc.start();
            nodes.push(osc, g);
        }

        function addBinaural(baseFreq, beatHz, level) {
            // Soft warm noise cushion prevents harsh pulsing on phone speakers
            addNoise("brown", "lowpass", 220, 0.7, 0.08);
            if (typeof c.createChannelMerger === "function") {
                const merger = c.createChannelMerger(2);
                const oL = c.createOscillator();
                const oR = c.createOscillator();
                oL.type = "sine"; oL.frequency.value = baseFreq;
                oR.type = "sine"; oR.frequency.value = baseFreq + beatHz;
                const g = c.createGain();
                g.gain.value = level;
                oL.connect(merger, 0, 0);
                oR.connect(merger, 0, 1);
                merger.connect(g);
                g.connect(layerGain);
                oL.start(); oR.start();
                nodes.push(oL, oR, merger, g);
            } else {
                addSine(baseFreq, level * 0.5, -0.8);
                addSine(baseFreq + beatHz, level * 0.5, 0.8);
            }
        }

        function scheduleRandom(minMs, maxMs, fn) {
            let alive = true;
            let tid = null;
            function next() {
                if (!alive) return;
                const delay = minMs + Math.random() * (maxMs - minMs);
                tid = setTimeout(() => {
                    if (!alive) return;
                    if (ctx && ctx.state === "running" && !isPaused) fn();
                    next();
                }, delay);
            }
            next();
            timers.push(() => { alive = false; clearTimeout(tid); });
        }

        function spawnSoftNoiseTap(kind, freq, qVal, peak, durSec, panVal) {
            const t0 = c.currentTime;
            const src = c.createBufferSource();
            src.buffer = getStereoNoiseBuffer(kind);
            const flt = c.createBiquadFilter();
            flt.type = "bandpass";
            flt.frequency.value = freq;
            flt.Q.value = qVal;
            const g = c.createGain();
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(0.006, durSec * 0.2));
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + durSec);

            src.connect(flt);
            flt.connect(g);
            if (typeof c.createStereoPanner === "function" && typeof panVal === "number") {
                const pan = c.createStereoPanner();
                pan.pan.value = panVal;
                g.connect(pan);
                pan.connect(layerGain);
            } else {
                g.connect(layerGain);
            }
            src.start(t0, Math.random() * 8, durSec + 0.03);
        }

        // --- GROUP 1: COLOR NOISES ---
        if (id === "brown") {
            addNoise("brown", "lowpass", 280, 0.6, 0.72, 0.037, 26);
        } else if (id === "pink") {
            addNoise("pink", "lowpass", 1450, 0.5, 0.56, 0.049, 95);
        } else if (id === "green") {
            addNoise("green", "bandpass", 500, 0.7, 0.72, 0.053, 60);
        } else if (id === "white") {
            const w = addNoise("white", "lowpass", 2500, 0.5, 0.28);
            const hp = c.createBiquadFilter();
            hp.type = "highpass"; hp.frequency.value = 320;
            w.flt.disconnect(); w.flt.connect(hp); hp.connect(w.g);
            nodes.push(hp);
        } else if (id === "hearth") {
            addNoise("brown", "lowpass", 118, 0.8, 0.78, 0.029, 18);
            addSine(58, 0.06, 0, 0.06, 0.015);

        // --- GROUP 2: RAIN & WATER ---
        } else if (id === "rain") {
            addNoise("pink", "bandpass", 1220, 0.55, 0.48, 0.067, 130);
            addNoise("brown", "lowpass", 310, 0.7, 0.34, 0.041, 40);
            scheduleRandom(95, 290, () => {
                spawnSoftNoiseTap("white", 1500 + Math.random() * 1400, 3.0, 0.05 + Math.random() * 0.04, 0.026, (Math.random() - 0.5) * 1.4);
            });
        } else if (id === "window-rain") {
            // Muffled indoor rain + soft woody/glassy raindrop pats
            addNoise("pink", "lowpass", 680, 0.7, 0.44, 0.059, 75);
            addNoise("brown", "lowpass", 200, 0.7, 0.30);
            scheduleRandom(130, 480, () => {
                spawnSoftNoiseTap("pink", 650 + Math.random() * 550, 3.6, 0.09 + Math.random() * 0.06, 0.038, (Math.random() - 0.5) * 1.3);
            });
        } else if (id === "thunder") {
            addNoise("brown", "lowpass", 105, 0.7, 0.20);
            const rumbleSrc = c.createBufferSource();
            rumbleSrc.buffer = getStereoNoiseBuffer("brown");
            rumbleSrc.loop = true;
            const rFlt = c.createBiquadFilter();
            rFlt.type = "lowpass"; rFlt.frequency.value = 90;
            const rGain = c.createGain();
            rGain.gain.value = 0.0001;
            rumbleSrc.connect(rFlt); rFlt.connect(rGain); rGain.connect(layerGain);
            rumbleSrc.start(0, Math.random() * 6);
            nodes.push(rumbleSrc, rFlt, rGain);

            const triggerRumble = () => {
                const t0 = c.currentTime;
                const peak = 0.50 + Math.random() * 0.32;
                rFlt.frequency.setValueAtTime(75 + Math.random() * 45, t0);
                rGain.gain.cancelScheduledValues(t0);
                rGain.gain.setValueAtTime(0.0001, t0);
                rGain.gain.linearRampToValueAtTime(peak, t0 + 1.0 + Math.random() * 0.7);
                rGain.gain.linearRampToValueAtTime(peak * 0.42, t0 + 2.6);
                rGain.gain.linearRampToValueAtTime(peak * 0.65, t0 + 3.4);
                rGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 6.4 + Math.random() * 2.2);
            };
            setTimeout(() => { if (activeLayers.has(id) && !isPaused) triggerRumble(); }, 800);
            scheduleRandom(10000, 19000, triggerRumble);
        } else if (id === "ocean") {
            const surf = addNoise("pink", "lowpass", 580, 0.65, 0.40, 0.083, 250);
            const lfo2 = c.createOscillator();
            const lg2 = c.createGain();
            lfo2.type = "sine"; lfo2.frequency.value = 0.031;
            lg2.gain.value = 0.14;
            lfo2.connect(lg2); lg2.connect(surf.g.gain);
            lfo2.start();
            nodes.push(lfo2, lg2);
            addNoise("brown", "lowpass", 220, 0.7, 0.40, 0.083, 65);
        } else if (id === "stream") {
            // 3 distinct asynchronous bubbling water bands
            addNoise("pink", "bandpass", 480, 1.4, 0.36, 0.19, 120);
            addNoise("pink", "bandpass", 980, 1.7, 0.28, 0.31, 210);
            addNoise("pink", "bandpass", 1650, 2.0, 0.16, 0.43, 260);
            addNoise("brown", "lowpass", 240, 0.7, 0.22);

        // --- GROUP 3: WIND & COZY ROOM ---
        } else if (id === "breeze") {
            addNoise("pink", "bandpass", 320, 1.5, 0.44, 0.067, 130);
            addNoise("pink", "bandpass", 640, 1.8, 0.22, 0.043, 180);
            addNoise("brown", "lowpass", 200, 0.8, 0.22);
        } else if (id === "fan") {
            addNoise("brown", "lowpass", 240, 0.9, 0.50, 2.1, 0.035, "gain");
            addNoise("pink", "bandpass", 460, 1.3, 0.16);
            addSine(110, 0.035, 0);
            addSine(220, 0.015, 0);
        } else if (id === "cabin") {
            addNoise("brown", "lowpass", 165, 0.8, 0.66);
            addNoise("pink", "bandpass", 480, 0.8, 0.20);
            addSine(88, 0.04, 0);
        } else if (id === "train") {
            addNoise("brown", "lowpass", 190, 0.8, 0.52, 0.11, 22);
            const clackSrc = c.createBufferSource();
            clackSrc.buffer = getStereoNoiseBuffer("brown");
            clackSrc.loop = true;
            const cFlt = c.createBiquadFilter();
            cFlt.type = "bandpass"; cFlt.frequency.value = 145; cFlt.Q.value = 1.6;
            const cGain = c.createGain();
            cGain.gain.value = 0.0001;
            clackSrc.connect(cFlt); cFlt.connect(cGain); cGain.connect(layerGain);
            clackSrc.start(0, Math.random() * 5);
            nodes.push(clackSrc, cFlt, cGain);

            scheduleRandom(1080, 1240, () => {
                const t0 = c.currentTime;
                cGain.gain.setValueAtTime(0.0001, t0);
                cGain.gain.linearRampToValueAtTime(0.42, t0 + 0.025);
                cGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.13);
                cGain.gain.setValueAtTime(0.0001, t0 + 0.22);
                cGain.gain.linearRampToValueAtTime(0.32, t0 + 0.245);
                cGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.35);
            });
        } else if (id === "fireplace") {
            addNoise("brown", "lowpass", 210, 0.7, 0.52, 0.23, 38);
            scheduleRandom(140, 680, () => {
                spawnSoftNoiseTap("white", 1200 + Math.random() * 1700, 2.4, 0.12 + Math.random() * 0.12, 0.018 + Math.random() * 0.014, (Math.random() - 0.5) * 1.4);
            });

        // --- GROUP 4: SLEEP WAVES & PADS ---
        } else if (id === "delta") {
            addBinaural(128, 4.0, 0.14);
        } else if (id === "theta") {
            addBinaural(150, 6.0, 0.13);
        } else if (id === "alpha") {
            addBinaural(184, 10.0, 0.12);
        } else if (id === "cloud432") {
            addSine(108.0, 0.11, 0, 0.05, 0.02);
            addSine(216.0, 0.11, -0.35, 0.067, 0.02);
            addSine(324.0, 0.065, 0.35, 0.053, 0.015);
            addSine(432.0, 0.055, 0, 0.079, 0.015);
        } else if (id === "bowl") {
            addSine(174.0, 0.08, 0, 0.05, 0.015);
            const strikeBowl = () => {
                const t0 = c.currentTime;
                [[174, 0.18, 7.4], [348.8, 0.075, 5.8], [522.4, 0.035, 4.2]].forEach(([f, pk, dur]) => {
                    const osc = c.createOscillator();
                    const g = c.createGain();
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(f, t0);
                    g.gain.setValueAtTime(0.0001, t0);
                    g.gain.exponentialRampToValueAtTime(pk, t0 + 0.07);
                    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
                    osc.connect(g);
                    g.connect(layerGain);
                    osc.start(t0);
                    osc.stop(t0 + dur + 0.12);
                });
            };
            setTimeout(() => { if (activeLayers.has(id) && !isPaused) strikeBowl(); }, 350);
            scheduleRandom(9000, 15000, strikeBowl);
        }

        return { gainNode: layerGain, nodes, timers, vol: initVol };
    }

    function teardownLayer(layer, fadeSec) {
        if (!layer) return;
        layer.timers.forEach((stopFn) => { try { stopFn(); } catch (e) {} });
        const fade = fadeSec || 0.45;
        try {
            const now = ctx.currentTime;
            layer.gainNode.gain.cancelScheduledValues(now);
            layer.gainNode.gain.setValueAtTime(Math.max(0.0001, layer.gainNode.gain.value), now);
            layer.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + fade);
        } catch (e) {}
        setTimeout(() => {
            layer.nodes.forEach((n) => {
                try { if (n.stop) n.stop(); } catch (e) {}
                try { n.disconnect(); } catch (e) {}
            });
        }, Math.round((fade + 0.15) * 1000));
    }

    function startTile(id, vol) {
        if (!TILE_MAP[id]) return;
        const targetVol = typeof vol === "number" ? Math.max(0.05, Math.min(1, vol)) : TILE_MAP[id].defVol;
        if (activeLayers.has(id)) {
            setTileVolume(id, targetVol);
            return;
        }
        isPaused = false;
        fadeMultiplier = 1.0;
        const layer = buildTileLayer(id, targetVol);
        if (layer) {
            activeLayers.set(id, layer);
            applyMasterGain(0.12);
        }
    }

    function stopTile(id) {
        const layer = activeLayers.get(id);
        if (!layer) return;
        activeLayers.delete(id);
        teardownLayer(layer, 0.4);
    }

    function toggleTile(id) {
        if (activeLayers.has(id)) {
            stopTile(id);
            return false;
        }
        startTile(id);
        return true;
    }

    function setTileVolume(id, vol) {
        const layer = activeLayers.get(id);
        if (!layer || !ctx) return;
        const v = Math.max(0.02, Math.min(1, Number(vol) || 0.5));
        layer.vol = v;
        layer.gainNode.gain.setTargetAtTime(v, ctx.currentTime, 0.08);
    }

    function setMasterVolume(vol) {
        masterVolume = Math.max(0, Math.min(1, Number(vol) || 0));
        applyMasterGain(0.08);
    }

    function setFadeMultiplier(mult) {
        fadeMultiplier = Math.max(0, Math.min(1, Number(mult)));
        applyMasterGain(0.15);
    }

    function setPaused(paused) {
        isPaused = Boolean(paused);
        if (ctx && !isPaused && ctx.state === "suspended") ctx.resume().catch(() => {});
        applyMasterGain(0.2);
    }

    function clearAll(fadeSec) {
        Array.from(activeLayers.keys()).forEach((id) => {
            const layer = activeLayers.get(id);
            activeLayers.delete(id);
            teardownLayer(layer, fadeSec || 0.4);
        });
        fadeMultiplier = 1.0;
        isPaused = false;
    }

    function applyMix(layersObj) {
        clearAll(0.3);
        if (!layersObj || typeof layersObj !== "object") return;
        Object.entries(layersObj).forEach(([id, v]) => {
            if (TILE_MAP[id]) startTile(id, Number(v));
        });
    }

    function getSnapshot() {
        const layers = {};
        activeLayers.forEach((l, id) => { layers[id] = Number(l.vol.toFixed(2)); });
        return {
            layers,
            activeCount: activeLayers.size,
            masterVolume,
            isPaused
        };
    }

    window.addEventListener("beforeunload", () => clearAll(0.1));

    window.FocusFlowSleepAudio = {
        GROUPS: SLEEP_GROUPS,
        TILES: ALL_TILES,
        TILE_MAP,
        STARTER_MIXES,
        ensureContext,
        getStereoNoiseBuffer,
        startTile,
        stopTile,
        toggleTile,
        setTileVolume,
        setMasterVolume,
        setFadeMultiplier,
        setPaused,
        clearAll,
        applyMix,
        getSnapshot
    };
})();
