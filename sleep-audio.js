// ==========================================
// FOCUSFLOW SLEEP SOUNDSCAPE ENGINE (sleep-audio.js — v36)
// 20 Distinct Natural Stereo Soundscapes • Zero-Click Normalized 10s Buffers
// Polished Non-Metallic Rain • Stereo Rolling Thunder • 4-Beat Night Train
// latencyHint: "playback" • 6.4kHz Natural Air LP + Soft Limiter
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
                { id: "white",  name: "Warm White",   icon: "☁️", defVol: 0.38 },
                { id: "hearth", name: "Sub Hearth",   icon: "🌑", defVol: 0.60 }
            ]
        },
        {
            id: "water",
            title: "RAIN & WATER",
            note: "",
            tiles: [
                { id: "rain",        name: "Night Rain",      icon: "🌧️", defVol: 0.68 },
                { id: "window-rain", name: "Rain on Window",  icon: "🪟", defVol: 0.62 },
                { id: "thunder",     name: "Distant Thunder", icon: "🌩️", defVol: 0.60 },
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
                { id: "train",     name: "Night Train",    icon: "🚆", defVol: 0.62 },
                { id: "fireplace", name: "Cozy Fireplace", icon: "🔥", defVol: 0.62 }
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
        { id: "monsoon",        name: "Monsoon Night",    layers: { rain: 0.72, thunder: 0.56, brown: 0.28 } },
        { id: "midnight-train", name: "Midnight Train",   layers: { train: 0.68, "window-rain": 0.54, hearth: 0.24 } },
        { id: "cozy-hearth",    name: "Rain & Fireplace", layers: { "window-rain": 0.62, fireplace: 0.58, breeze: 0.26 } },
        { id: "delta-drift",    name: "Deep Delta Drift", layers: { ocean: 0.58, pink: 0.30, delta: 0.42, cloud432: 0.34 } }
    ];

    // ==========================================
    // DIRECT PLAYBACK AUDIO BUS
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
            masterGain.gain.value = masterVolume * 0.82;

            // Natural 6.4kHz ceiling preserves crisp rain & fire air while cutting harsh digital hiss
            warmthFilter = ctx.createBiquadFilter();
            warmthFilter.type = "lowpass";
            warmthFilter.frequency.value = 6400;
            warmthFilter.Q.value = 0.5;

            // Smooth mastering limiter for clean headroom across layered mixes
            compressor = ctx.createDynamicsCompressor();
            compressor.threshold.value = -15;
            compressor.knee.value = 20;
            compressor.ratio.value = 3.0;
            compressor.attack.value = 0.012;
            compressor.release.value = 0.24;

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

            // 1. Remove DC offset
            let sum = 0;
            for (let i = 0; i < len; i++) sum += out[i];
            const mean = sum / len;
            let peak = 0.0001;
            for (let i = 0; i < len; i++) {
                out[i] -= mean;
                const a = Math.abs(out[i]);
                if (a > peak) peak = a;
            }

            // 2. Peak-normalize to [-0.78, +0.78]
            const norm = 0.78 / peak;
            for (let i = 0; i < len; i++) out[i] *= norm;

            // 3. Seamless 160ms cosine loop crossfade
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
        const target = isPaused ? 0.0001 : Math.max(0.0001, masterVolume * 0.82 * fadeMultiplier);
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

        function addBandShapedNoise(kind, hpFreq, lpFreq, gainVal, lpLfoRate, lpLfoDepth) {
            const src = c.createBufferSource();
            src.buffer = getStereoNoiseBuffer(kind);
            src.loop = true;

            const hp = c.createBiquadFilter();
            hp.type = "highpass";
            hp.frequency.value = hpFreq;
            hp.Q.value = 0.55;

            const lp = c.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.value = lpFreq;
            lp.Q.value = 0.55;

            const g = c.createGain();
            g.gain.value = gainVal;

            if (lpLfoRate && lpLfoDepth) {
                const lfo = c.createOscillator();
                const lg = c.createGain();
                lfo.type = "sine";
                lfo.frequency.value = lpLfoRate;
                lg.gain.value = lpLfoDepth;
                lfo.connect(lg);
                lg.connect(lp.frequency);
                lfo.start();
                nodes.push(lfo, lg);
            }

            src.connect(hp);
            hp.connect(lp);
            lp.connect(g);
            g.connect(layerGain);
            src.start(0, Math.random() * 8);
            nodes.push(src, hp, lp, g);
            return { src, hp, lp, g };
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
            addNoise("brown", "lowpass", 210, 0.7, 0.08);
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

        // Low-Q organic noise droplet / pat (zero metallic ringing)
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
            g.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(0.004, durSec * 0.22));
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
            addNoise("brown", "lowpass", 290, 0.6, 0.72, 0.037, 28);
        } else if (id === "pink") {
            addNoise("pink", "lowpass", 1600, 0.5, 0.56, 0.049, 100);
        } else if (id === "green") {
            addNoise("green", "bandpass", 520, 0.7, 0.72, 0.053, 65);
        } else if (id === "white") {
            addBandShapedNoise("white", 320, 2900, 0.26);
        } else if (id === "hearth") {
            addNoise("brown", "lowpass", 120, 0.8, 0.78, 0.029, 18);
            addSine(58, 0.06, 0, 0.06, 0.015);

        // --- GROUP 2: RAIN & WATER (POLISHED NATURAL ACOUSTICS) ---
        } else if (id === "rain") {
            // 1. Wide natural outdoor rainfall curtain (bright & rainy, never metallic or dimmed)
            addBandShapedNoise("pink", 260, 4600, 0.48, 0.055, 580);
            // 2. Wet foliage & mid-body steady shower
            addBandShapedNoise("pink", 180, 1450, 0.30, 0.037, 190);
            // 3. Soft warm ground-patter bass cushion
            addNoise("brown", "lowpass", 310, 0.65, 0.24, 0.041, 35);
            // 4. Organic low-Q stereo raindrops falling on leaves & earth
            scheduleRandom(42, 145, () => {
                const f = 1250 + Math.random() * 2400;
                const q = 0.85 + Math.random() * 0.55; // Low Q = pure water patter, zero metal
                const pk = 0.048 + Math.random() * 0.055;
                const dur = 0.014 + Math.random() * 0.018;
                spawnSoftNoiseTap("pink", f, q, pk, dur, (Math.random() - 0.5) * 1.6);
            });
            // 5. Occasional heavier splash drop
            scheduleRandom(220, 620, () => {
                spawnSoftNoiseTap("white", 1800 + Math.random() * 1700, 1.0, 0.038 + Math.random() * 0.035, 0.022, (Math.random() - 0.5) * 1.5);
            });

        } else if (id === "window-rain") {
            // Cozy indoor shelter: outdoor rain softened by glass + distinct gentle glass-pane taps
            addBandShapedNoise("pink", 160, 1650, 0.46, 0.052, 220);
            addNoise("brown", "lowpass", 240, 0.7, 0.28, 0.033, 25);
            // Soft water beads pattering against window glass (low-Q, warm woody/glass resonance)
            scheduleRandom(75, 260, () => {
                const f = 780 + Math.random() * 1050;
                const q = 1.25 + Math.random() * 0.55;
                const pk = 0.075 + Math.random() * 0.065;
                const dur = 0.020 + Math.random() * 0.022;
                spawnSoftNoiseTap("pink", f, q, pk, dur, (Math.random() - 0.5) * 1.4);
            });
            // Occasional fast double-bead trickle on glass
            scheduleRandom(520, 1300, () => {
                const pan = (Math.random() - 0.5) * 1.2;
                spawnSoftNoiseTap("pink", 950 + Math.random() * 650, 1.4, 0.085, 0.024, pan);
                setTimeout(() => {
                    if (activeLayers.has(id) && !isPaused) {
                        spawnSoftNoiseTap("pink", 820 + Math.random() * 550, 1.4, 0.065, 0.022, pan);
                    }
                }, 70 + Math.random() * 60);
            });

        } else if (id === "thunder") {
            // Distant stormy air undertone
            addNoise("brown", "lowpass", 115, 0.7, 0.16);

            // Stereo rolling rumble voice
            const rumbleSrc = c.createBufferSource();
            rumbleSrc.buffer = getStereoNoiseBuffer("brown");
            rumbleSrc.loop = true;
            const rFlt = c.createBiquadFilter();
            rFlt.type = "lowpass";
            rFlt.frequency.value = 110;
            rFlt.Q.value = 0.75;
            const rGain = c.createGain();
            rGain.gain.value = 0.0001;

            // Distant atmospheric crack/snap layer
            const crackSrc = c.createBufferSource();
            crackSrc.buffer = getStereoNoiseBuffer("pink");
            crackSrc.loop = true;
            const cFlt = c.createBiquadFilter();
            cFlt.type = "bandpass";
            cFlt.frequency.value = 380;
            cFlt.Q.value = 0.85;
            const cGain = c.createGain();
            cGain.gain.value = 0.0001;

            const tPan = typeof c.createStereoPanner === "function" ? c.createStereoPanner() : null;
            rumbleSrc.connect(rFlt); rFlt.connect(rGain);
            crackSrc.connect(cFlt); cFlt.connect(cGain);
            if (tPan) {
                rGain.connect(tPan);
                cGain.connect(tPan);
                tPan.connect(layerGain);
                nodes.push(tPan);
            } else {
                rGain.connect(layerGain);
                cGain.connect(layerGain);
            }
            rumbleSrc.start(0, Math.random() * 6);
            crackSrc.start(0, Math.random() * 6);
            nodes.push(rumbleSrc, rFlt, rGain, crackSrc, cFlt, cGain);

            const triggerStormRoll = () => {
                const t0 = c.currentTime;
                const intensity = 0.62 + Math.random() * 0.38;
                const isCloser = Math.random() < 0.45;
                if (tPan) tPan.pan.setValueAtTime((Math.random() - 0.5) * 1.1, t0);

                // Soft distant crack at onset for closer rolls
                if (isCloser) {
                    cFlt.frequency.setValueAtTime(340 + Math.random() * 240, t0);
                    cGain.gain.cancelScheduledValues(t0);
                    cGain.gain.setValueAtTime(0.0001, t0);
                    cGain.gain.linearRampToValueAtTime(0.26 * intensity, t0 + 0.09);
                    cGain.gain.exponentialRampToValueAtTime(0.05 * intensity, t0 + 0.45);
                    cGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.45);
                }

                // Multi-peak rolling sub-bass thunder across the horizon
                rFlt.frequency.cancelScheduledValues(t0);
                rFlt.frequency.setValueAtTime(isCloser ? 165 : 120, t0);
                rFlt.frequency.exponentialRampToValueAtTime(62, t0 + 5.8);

                rGain.gain.cancelScheduledValues(t0);
                rGain.gain.setValueAtTime(0.0001, t0);
                rGain.gain.linearRampToValueAtTime(0.76 * intensity, t0 + (isCloser ? 0.45 : 1.05));
                rGain.gain.linearRampToValueAtTime(0.38 * intensity, t0 + 2.1);
                rGain.gain.linearRampToValueAtTime(0.62 * intensity, t0 + 2.95);
                rGain.gain.linearRampToValueAtTime(0.28 * intensity, t0 + 4.4);
                rGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 7.2 + Math.random() * 2.2);
            };
            setTimeout(() => { if (activeLayers.has(id) && !isPaused) triggerStormRoll(); }, 700);
            scheduleRandom(8500, 17500, triggerStormRoll);

        } else if (id === "ocean") {
            const surf = addNoise("pink", "lowpass", 680, 0.6, 0.42, 0.085, 290);
            const lfo2 = c.createOscillator();
            const lg2 = c.createGain();
            lfo2.type = "sine"; lfo2.frequency.value = 0.032;
            lg2.gain.value = 0.14;
            lfo2.connect(lg2); lg2.connect(surf.g.gain);
            lfo2.start();
            nodes.push(lfo2, lg2);
            // Soft receding sea-foam wash
            addNoise("pink", "bandpass", 1950, 0.75, 0.085, 0.085, 420);
            // Deep rolling undertow
            addNoise("brown", "lowpass", 220, 0.7, 0.40, 0.085, 65);

        } else if (id === "stream") {
            addNoise("pink", "bandpass", 520, 1.2, 0.34, 0.19, 130);
            addNoise("pink", "bandpass", 1120, 1.4, 0.26, 0.31, 220);
            addNoise("pink", "bandpass", 2100, 1.5, 0.14, 0.43, 280);
            addNoise("brown", "lowpass", 240, 0.7, 0.22);
            scheduleRandom(120, 380, () => {
                spawnSoftNoiseTap("pink", 1100 + Math.random() * 1400, 1.6, 0.045, 0.032, (Math.random() - 0.5) * 1.3);
            });

        // --- GROUP 3: WIND & COZY ROOM ---
        } else if (id === "breeze") {
            addNoise("pink", "bandpass", 340, 1.3, 0.44, 0.067, 140);
            addNoise("pink", "bandpass", 690, 1.5, 0.20, 0.043, 190);
            addNoise("brown", "lowpass", 200, 0.8, 0.22);

        } else if (id === "fan") {
            addNoise("brown", "lowpass", 240, 0.9, 0.50, 2.1, 0.035, "gain");
            addNoise("pink", "bandpass", 460, 1.3, 0.16);
            addSine(110, 0.035, 0);
            addSine(220, 0.015, 0);

        } else if (id === "cabin") {
            addNoise("brown", "lowpass", 168, 0.8, 0.66);
            addNoise("pink", "bandpass", 480, 0.8, 0.20);
            addSine(88, 0.04, 0);

        } else if (id === "train") {
            // 1. Warm sleeper-carriage low rumble
            addNoise("brown", "lowpass", 185, 0.75, 0.48, 0.12, 24);
            // 2. Soft rushing night air past the window
            addBandShapedNoise("pink", 260, 1180, 0.15, 0.09, 140);

            // 3. Authentic 4-beat bogie rail-joint rhythm (da-dum ... da-dum)
            const thumpSrc = c.createBufferSource();
            thumpSrc.buffer = getStereoNoiseBuffer("brown");
            thumpSrc.loop = true;
            const tFlt = c.createBiquadFilter();
            tFlt.type = "bandpass"; tFlt.frequency.value = 128; tFlt.Q.value = 1.15;
            const tGain = c.createGain();
            tGain.gain.value = 0.0001;
            thumpSrc.connect(tFlt); tFlt.connect(tGain); tGain.connect(layerGain);
            thumpSrc.start(0, Math.random() * 5);

            // Subtle steel-joint woody overtone
            const jointSrc = c.createBufferSource();
            jointSrc.buffer = getStereoNoiseBuffer("pink");
            jointSrc.loop = true;
            const jFlt = c.createBiquadFilter();
            jFlt.type = "bandpass"; jFlt.frequency.value = 640; jFlt.Q.value = 1.3;
            const jGain = c.createGain();
            jGain.gain.value = 0.0001;
            jointSrc.connect(jFlt); jFlt.connect(jGain); jGain.connect(layerGain);
            jointSrc.start(0, Math.random() * 5);

            nodes.push(thumpSrc, tFlt, tGain, jointSrc, jFlt, jGain);

            const hitAxle = (tAt, strength) => {
                tGain.gain.setValueAtTime(0.0001, tAt);
                tGain.gain.linearRampToValueAtTime(0.56 * strength, tAt + 0.018);
                tGain.gain.exponentialRampToValueAtTime(0.0001, tAt + 0.125);

                jGain.gain.setValueAtTime(0.0001, tAt);
                jGain.gain.linearRampToValueAtTime(0.11 * strength, tAt + 0.012);
                jGain.gain.exponentialRampToValueAtTime(0.0001, tAt + 0.075);
            };

            // Realistic sleeper-train cadence: Front bogie (2 axles) -> Rear bogie (2 axles)
            scheduleRandom(1820, 1980, () => {
                const t0 = c.currentTime;
                const v = 0.88 + Math.random() * 0.22;
                hitAxle(t0, 1.00 * v);
                hitAxle(t0 + 0.165, 0.78 * v);
                hitAxle(t0 + 0.560, 0.92 * v);
                hitAxle(t0 + 0.725, 0.72 * v);
            });

        } else if (id === "fireplace") {
            addNoise("brown", "lowpass", 215, 0.7, 0.50, 0.24, 42);
            addNoise("pink", "bandpass", 440, 0.9, 0.14, 0.35, 70);
            // Organic dry-wood crackles (low Q so they sound crisp & woody, not synthetic)
            scheduleRandom(110, 560, () => {
                spawnSoftNoiseTap("white", 1500 + Math.random() * 2400, 1.35, 0.10 + Math.random() * 0.11, 0.012 + Math.random() * 0.014, (Math.random() - 0.5) * 1.4);
            });
            // Occasional warm ember pop
            scheduleRandom(900, 2600, () => {
                spawnSoftNoiseTap("pink", 420 + Math.random() * 350, 1.4, 0.14, 0.028, (Math.random() - 0.5) * 1.0);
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
