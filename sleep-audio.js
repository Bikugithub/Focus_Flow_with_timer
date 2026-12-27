// ==========================================
// FOCUSFLOW SLEEP SOUNDSCAPE ENGINE (sleep-audio.js)
// 20 Built-In Non-Robotic Stereo Soundscapes • Warmth Bus (4.2kHz LP + Soft Limiter)
// Independent L/R 12s Buffers • Organic Non-Repeating Drift • Lock-Screen Media Session
// ==========================================
(function () {
    const SLEEP_GROUPS = [
        {
            id: "noise",
            title: "COLOR NOISES",
            tiles: [
                { id: "brown",  name: "Deep Brown",   icon: "🟤", defVol: 0.65 },
                { id: "pink",   name: "Velvet Pink",  icon: "🌸", defVol: 0.55 },
                { id: "green",  name: "Soft Green",   icon: "🌿", defVol: 0.55 },
                { id: "white",  name: "Warm White",   icon: "☁️", defVol: 0.42 },
                { id: "hearth", name: "Sub Hearth",   icon: "🌑", defVol: 0.60 }
            ]
        },
        {
            id: "water",
            title: "RAIN & WATER",
            tiles: [
                { id: "rain",        name: "Night Rain",     icon: "🌧️", defVol: 0.62 },
                { id: "window-rain", name: "Rain on Window", icon: "🪟", defVol: 0.58 },
                { id: "thunder",     name: "Distant Thunder",icon: "🌩️", defVol: 0.55 },
                { id: "ocean",       name: "Ocean Waves",    icon: "🌊", defVol: 0.62 },
                { id: "stream",      name: "Forest Stream",  icon: "💧", defVol: 0.55 }
            ]
        },
        {
            id: "cozy",
            title: "WIND & COZY ROOM",
            tiles: [
                { id: "breeze",    name: "Night Breeze",   icon: "🍃", defVol: 0.55 },
                { id: "fan",       name: "Ceiling Fan",    icon: "🌀", defVol: 0.52 },
                { id: "cabin",     name: "Airplane Cabin", icon: "✈️", defVol: 0.58 },
                { id: "train",     name: "Night Train",    icon: "🚆", defVol: 0.55 },
                { id: "fireplace", name: "Cozy Fireplace", icon: "🔥", defVol: 0.60 }
            ]
        },
        {
            id: "waves",
            title: "SLEEP WAVES & PADS",
            tiles: [
                { id: "delta",    name: "Delta 4Hz",     icon: "🌙", defVol: 0.45 },
                { id: "theta",    name: "Theta 6Hz",     icon: "✨", defVol: 0.45 },
                { id: "alpha",    name: "Alpha 10Hz",    icon: "🧘", defVol: 0.42 },
                { id: "cloud432", name: "432Hz Cloud",   icon: "☁️", defVol: 0.48 },
                { id: "bowl",     name: "Distant Bowl",  icon: "🔔", defVol: 0.50 }
            ]
        }
    ];

    const ALL_TILES = SLEEP_GROUPS.reduce((acc, g) => acc.concat(g.tiles), []);
    const TILE_MAP = {};
    ALL_TILES.forEach((t) => { TILE_MAP[t.id] = t; });

    const STARTER_MIXES = [
        {
            id: "monsoon",
            name: "Monsoon Night",
            layers: { rain: 0.68, thunder: 0.48, brown: 0.34 }
        },
        {
            id: "deep-cabin",
            name: "Deep Cabin",
            layers: { cabin: 0.62, brown: 0.42, delta: 0.35 }
        },
        {
            id: "midnight-train",
            name: "Midnight Train",
            layers: { train: 0.64, "window-rain": 0.50, hearth: 0.30 }
        },
        {
            id: "delta-drift",
            name: "Deep Delta Drift",
            layers: { ocean: 0.60, pink: 0.36, delta: 0.44, cloud432: 0.32 }
        }
    ];

    // ==========================================
    // SHARED WARM AUDIO CONTEXT + 4.2kHz LP + SOFT LIMITER + MEDIA SESSION
    // ==========================================
    let ctx = null;
    let masterGain = null;
    let warmthFilter = null;
    let compressor = null;
    let streamAudioEl = null;
    let usingMediaBridge = false;

    const bufferCache = new Map();
    const activeLayers = new Map(); // id -> { gainNode, nodes[], timers[], vol }
    let masterVolume = 0.80;
    let isPaused = false;
    let fadeMultiplier = 1.0;

    function ensureContext() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!ctx) {
            ctx = new AC();
            masterGain = ctx.createGain();
            masterGain.gain.value = masterVolume;

            // Master Warmth Low-Pass Filter (removes metallic high-frequency harshness)
            warmthFilter = ctx.createBiquadFilter();
            warmthFilter.type = "lowpass";
            warmthFilter.frequency.value = 4200;
            warmthFilter.Q.value = 0.65;

            // Soft Limiter / Compressor so stacking 4-5 layers stays balanced & velvety
            compressor = ctx.createDynamicsCompressor();
            compressor.threshold.value = -14;
            compressor.knee.value = 20;
            compressor.ratio.value = 3.5;
            compressor.attack.value = 0.01;
            compressor.release.value = 0.22;

            masterGain.connect(warmthFilter);
            warmthFilter.connect(compressor);
            compressor.connect(ctx.destination);

            setupMediaBridge();
        }
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        return ctx;
    }

    function setupMediaBridge() {
        if (usingMediaBridge || !ctx || typeof ctx.createMediaStreamDestination !== "function") return;
        try {
            const dest = ctx.createMediaStreamDestination();
            compressor.connect(dest);
            const el = document.createElement("audio");
            el.setAttribute("playsinline", "");
            el.srcObject = dest.stream;
            el.volume = 1.0;
            streamAudioEl = el;
            // Only disconnect direct destination once <audio> playback actually starts
            el.play().then(() => {
                try { compressor.disconnect(ctx.destination); } catch (e) {}
                usingMediaBridge = true;
                updateMediaSession();
            }).catch(() => {
                // Keep direct ctx.destination path if autoplay bridge is blocked
                usingMediaBridge = false;
            });
        } catch (e) {
            usingMediaBridge = false;
        }
    }

    function updateMediaSession() {
        if (!("mediaSession" in navigator)) return;
        const count = activeLayers.size;
        if (count === 0) {
            try { navigator.mediaSession.playbackState = "none"; } catch (e) {}
            return;
        }
        const names = Array.from(activeLayers.keys())
            .slice(0, 3)
            .map((id) => (TILE_MAP[id] ? TILE_MAP[id].name : id))
            .join(" + ");
        try {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: count > 3 ? `${names} +${count - 3}` : names,
                artist: "FocusFlow Sleep Sounds",
                album: "Zen Mode"
            });
            navigator.mediaSession.playbackState = isPaused ? "paused" : "playing";
            navigator.mediaSession.setActionHandler("play", () => {
                setPaused(false);
                if (typeof window.FocusFlowSleepUIUpdate === "function") window.FocusFlowSleepUIUpdate();
            });
            navigator.mediaSession.setActionHandler("pause", () => {
                setPaused(true);
                if (typeof window.FocusFlowSleepUIUpdate === "function") window.FocusFlowSleepUIUpdate();
            });
        } catch (e) {}
    }

    // 12-Second Independent Left/Right Stereo Noise Buffers (Cached)
    function getStereoNoiseBuffer(kind) {
        if (bufferCache.has(kind)) return bufferCache.get(kind);
        const c = ensureContext();
        const durSec = 12;
        const len = c.sampleRate * durSec;
        const buf = c.createBuffer(2, len, c.sampleRate);

        for (let ch = 0; ch < 2; ch++) {
            const out = buf.getChannelData(ch);
            if (kind === "brown") {
                let last = 0;
                for (let i = 0; i < len; i++) {
                    const white = Math.random() * 2 - 1;
                    last = (last + 0.022 * white) / 1.022;
                    out[i] = last * 3.5;
                }
            } else if (kind === "pink" || kind === "green") {
                // Paul Kellet's warm pink noise filter
                let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
                for (let i = 0; i < len; i++) {
                    const white = Math.random() * 2 - 1;
                    b0 = 0.99886 * b0 + white * 0.0555179;
                    b1 = 0.99332 * b1 + white * 0.0750759;
                    b2 = 0.96900 * b2 + white * 0.1538520;
                    b3 = 0.86650 * b3 + white * 0.3104856;
                    b4 = 0.55000 * b4 + white * 0.5329522;
                    b5 = -0.7616 * b5 - white * 0.0168980;
                    const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
                    b6 = white * 0.115926;
                    out[i] = pink;
                }
            } else {
                for (let i = 0; i < len; i++) {
                    out[i] = (Math.random() * 2 - 1) * 0.45;
                }
            }

            // Smooth 120ms crossfade at buffer seam for zero click on loop
            const seam = Math.min(Math.floor(c.sampleRate * 0.12), Math.floor(len * 0.05));
            for (let i = 0; i < seam; i++) {
                const t = i / seam;
                out[len - seam + i] = out[len - seam + i] * (1 - t) + out[i] * t;
            }
        }

        bufferCache.set(kind, buf);
        return buf;
    }

    function applyMasterGain(rampSec) {
        if (!ctx || !masterGain) return;
        const now = ctx.currentTime;
        const target = isPaused ? 0.0001 : Math.max(0.0001, masterVolume * fadeMultiplier);
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(target, now, rampSec || 0.08);
    }

    // ==========================================
    // 20 ORGANIC LAYER BUILDERS (ZERO HARSH SYNTHS)
    // ==========================================
    function buildTileLayer(id, initVol) {
        const c = ensureContext();
        if (!c) return null;
        if (streamAudioEl && streamAudioEl.paused && !isPaused) {
            streamAudioEl.play().catch(() => {});
        }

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
            // Randomize start offset so multiple noise layers never phase-align
            const offset = Math.random() * 10;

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
            src.start(0, offset);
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
                addSine(baseFreq, level * 0.55, -0.8);
                addSine(baseFreq + beatHz, level * 0.55, 0.8);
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

        // --- GROUP 1: COLOR NOISES ---
        if (id === "brown") {
            addNoise("brown", "lowpass", 340, 0.6, 0.72, 0.045, 35);
        } else if (id === "pink") {
            addNoise("pink", "lowpass", 1600, 0.5, 0.62, 0.055, 110);
        } else if (id === "green") {
            addNoise("green", "bandpass", 520, 0.65, 0.78, 0.06, 70);
        } else if (id === "white") {
            addNoise("white", "lowpass", 2800, 0.5, 0.34);
        } else if (id === "hearth") {
            addNoise("brown", "lowpass", 135, 0.8, 0.85, 0.032, 22);
            addSine(62, 0.09, 0, 0.07, 0.02);

        // --- GROUP 2: RAIN & WATER ---
        } else if (id === "rain") {
            addNoise("pink", "bandpass", 1150, 0.55, 0.56, 0.073, 140);
            addNoise("brown", "lowpass", 320, 0.7, 0.40, 0.041, 45);
        } else if (id === "window-rain") {
            addNoise("pink", "lowpass", 820, 0.7, 0.52, 0.061, 90);
            addNoise("brown", "lowpass", 220, 0.7, 0.34);
            // Soft glass-tap droplets at irregular organic intervals
            scheduleRandom(140, 620, () => {
                const t0 = c.currentTime;
                const osc = c.createOscillator();
                const g = c.createGain();
                osc.type = "sine";
                const f = 520 + Math.random() * 680;
                osc.frequency.setValueAtTime(f, t0);
                osc.frequency.exponentialRampToValueAtTime(f * 0.72, t0 + 0.055);
                g.gain.setValueAtTime(0.0001, t0);
                g.gain.exponentialRampToValueAtTime(0.035 + Math.random() * 0.03, t0 + 0.006);
                g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.065);
                osc.connect(g);
                g.connect(layerGain);
                osc.start(t0);
                osc.stop(t0 + 0.075);
            });
        } else if (id === "thunder") {
            // Soft continuous storm floor + randomized distant rolling rumbles
            addNoise("brown", "lowpass", 110, 0.7, 0.24);
            const rumbleSrc = c.createBufferSource();
            rumbleSrc.buffer = getStereoNoiseBuffer("brown");
            rumbleSrc.loop = true;
            const rFlt = c.createBiquadFilter();
            rFlt.type = "lowpass"; rFlt.frequency.value = 95;
            const rGain = c.createGain();
            rGain.gain.value = 0.0001;
            rumbleSrc.connect(rFlt); rFlt.connect(rGain); rGain.connect(layerGain);
            rumbleSrc.start();
            nodes.push(rumbleSrc, rFlt, rGain);

            const triggerRumble = () => {
                const t0 = c.currentTime;
                const peak = 0.55 + Math.random() * 0.35;
                rFlt.frequency.setValueAtTime(85 + Math.random() * 45, t0);
                rGain.gain.cancelScheduledValues(t0);
                rGain.gain.setValueAtTime(0.0001, t0);
                rGain.gain.linearRampToValueAtTime(peak, t0 + 1.1 + Math.random() * 0.6);
                rGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 5.2 + Math.random() * 2.4);
            };
            setTimeout(() => { if (activeLayers.has(id) && !isPaused) triggerRumble(); }, 900);
            scheduleRandom(9500, 18500, triggerRumble);
        } else if (id === "ocean") {
            // Dual irrational-ratio LFOs so wave swells never repeat identically
            const surf = addNoise("pink", "lowpass", 640, 0.65, 0.44, 0.089, 280);
            const lfo2 = c.createOscillator();
            const lg2 = c.createGain();
            lfo2.type = "sine"; lfo2.frequency.value = 0.037;
            lg2.gain.value = 0.16;
            lfo2.connect(lg2); lg2.connect(surf.g.gain);
            lfo2.start();
            nodes.push(lfo2, lg2);
            addNoise("brown", "lowpass", 240, 0.7, 0.42, 0.089, 70);
        } else if (id === "stream") {
            addNoise("pink", "bandpass", 920, 0.9, 0.48, 0.21, 210);
            addNoise("pink", "bandpass", 1850, 1.3, 0.22, 0.33, 290);
            addNoise("brown", "lowpass", 280, 0.7, 0.26);

        // --- GROUP 3: WIND & COZY ROOM ---
        } else if (id === "breeze") {
            addNoise("pink", "bandpass", 410, 1.4, 0.54, 0.071, 165);
            addNoise("brown", "lowpass", 230, 0.8, 0.26, 0.043, 55);
        } else if (id === "fan") {
            addNoise("brown", "lowpass", 270, 0.9, 0.58, 1.65, 0.04, "gain");
            addNoise("pink", "bandpass", 520, 1.2, 0.20, 0.08, 30);
        } else if (id === "cabin") {
            addNoise("brown", "lowpass", 190, 0.8, 0.74);
            addNoise("pink", "lowpass", 620, 0.6, 0.22);
            addSine(98, 0.055, 0);
        } else if (id === "train") {
            addNoise("brown", "lowpass", 210, 0.8, 0.60, 0.12, 25);
            // Soft rhythmic rail-joint pulse (low-passed noise burst, never metallic)
            const clackSrc = c.createBufferSource();
            clackSrc.buffer = getStereoNoiseBuffer("brown");
            clackSrc.loop = true;
            const cFlt = c.createBiquadFilter();
            cFlt.type = "bandpass"; cFlt.frequency.value = 180; cFlt.Q.value = 1.4;
            const cGain = c.createGain();
            cGain.gain.value = 0.0001;
            clackSrc.connect(cFlt); cFlt.connect(cGain); cGain.connect(layerGain);
            clackSrc.start();
            nodes.push(clackSrc, cFlt, cGain);

            scheduleRandom(1050, 1250, () => {
                const t0 = c.currentTime;
                cGain.gain.setValueAtTime(0.0001, t0);
                cGain.gain.linearRampToValueAtTime(0.45, t0 + 0.03);
                cGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);
                cGain.gain.setValueAtTime(0.0001, t0 + 0.22);
                cGain.gain.linearRampToValueAtTime(0.36, t0 + 0.25);
                cGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.36);
            });
        } else if (id === "fireplace") {
            addNoise("brown", "lowpass", 230, 0.7, 0.56, 0.27, 45);
            // Gentle random wood ember pops (short warm bandpass noise envelopes)
            scheduleRandom(160, 780, () => {
                const t0 = c.currentTime;
                const popSrc = c.createBufferSource();
                popSrc.buffer = getStereoNoiseBuffer("white");
                const pFlt = c.createBiquadFilter();
                pFlt.type = "bandpass";
                pFlt.frequency.value = 1100 + Math.random() * 1600;
                pFlt.Q.value = 2.2;
                const pGain = c.createGain();
                pGain.gain.setValueAtTime(0.0001, t0);
                pGain.gain.exponentialRampToValueAtTime(0.14 + Math.random() * 0.14, t0 + 0.004);
                pGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.022 + Math.random() * 0.02);
                popSrc.connect(pFlt); pFlt.connect(pGain); pGain.connect(layerGain);
                popSrc.start(t0, Math.random() * 8, 0.06);
            });

        // --- GROUP 4: SLEEP WAVES & PADS ---
        } else if (id === "delta") {
            addBinaural(128, 4.0, 0.28);
            addSine(64, 0.09, 0, 0.05, 0.02);
        } else if (id === "theta") {
            addBinaural(156, 6.0, 0.26);
            addSine(78, 0.08, 0, 0.06, 0.02);
        } else if (id === "alpha") {
            addBinaural(192, 10.0, 0.24);
            addSine(96, 0.07, 0, 0.08, 0.02);
        } else if (id === "cloud432") {
            // Pure sine harmonic chord cloud around 432Hz (zero harshness)
            addSine(108.0, 0.16, 0, 0.05, 0.03);
            addSine(216.0, 0.15, -0.35, 0.071, 0.03);
            addSine(324.0, 0.09, 0.35, 0.059, 0.02);
            addSine(432.0, 0.08, 0, 0.083, 0.02);
        } else if (id === "bowl") {
            addSine(174.0, 0.11, 0, 0.06, 0.02);
            const strikeBowl = () => {
                const t0 = c.currentTime;
                [[174, 0.22, 7.2], [348.8, 0.09, 5.8], [522.4, 0.045, 4.2]].forEach(([f, pk, dur]) => {
                    const osc = c.createOscillator();
                    const g = c.createGain();
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(f, t0);
                    g.gain.setValueAtTime(0.0001, t0);
                    g.gain.exponentialRampToValueAtTime(pk, t0 + 0.06);
                    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
                    osc.connect(g);
                    g.connect(layerGain);
                    osc.start(t0);
                    osc.stop(t0 + dur + 0.1);
                });
            };
            setTimeout(() => { if (activeLayers.has(id) && !isPaused) strikeBowl(); }, 350);
            scheduleRandom(8500, 14500, strikeBowl);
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

    // ==========================================
    // PUBLIC MIXER API
    // ==========================================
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
            updateMediaSession();
        }
    }

    function stopTile(id) {
        const layer = activeLayers.get(id);
        if (!layer) return;
        activeLayers.delete(id);
        teardownLayer(layer, 0.4);
        updateMediaSession();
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
        if (streamAudioEl) {
            if (isPaused) streamAudioEl.pause();
            else if (activeLayers.size > 0) streamAudioEl.play().catch(() => {});
        }
        applyMasterGain(0.2);
        updateMediaSession();
    }

    function clearAll(fadeSec) {
        Array.from(activeLayers.keys()).forEach((id) => {
            const layer = activeLayers.get(id);
            activeLayers.delete(id);
            teardownLayer(layer, fadeSec || 0.4);
        });
        fadeMultiplier = 1.0;
        isPaused = false;
        updateMediaSession();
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
