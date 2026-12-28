// ==========================================
// FOCUSFLOW SOUNDSCAPE ENGINE (sleep-audio.js — v38)
// Real Acoustic MP3s + Special Soundscapes + Pure Sleep Waves & Pads
// Dual-Deck A/B 3.5s Crossfade Smooth Repeat (Never-Ending Seamless Loop)
// ==========================================
(function () {
    const SLEEP_GROUPS = [
        {
            id: "acoustic",
            title: "REAL ACOUSTIC (MP3)",
            note: "Lazy-loaded • Smooth crossfade loop",
            tiles: [
                { id: "mp3-piano",        name: "Peaceful Piano",   icon: "🎹", defVol: 0.72, type: "mp3", src: "audio/piano.mp3" },
                { id: "mp3-guitar",       name: "Folk Guitar",      icon: "🎸", defVol: 0.70, type: "mp3", src: "audio/folk-guitar.mp3" },
                { id: "mp3-flute",        name: "Bamboo Flute",     icon: "🪈", defVol: 0.65, type: "mp3", src: "audio/flute.mp3" },
                { id: "mp3-ocean",        name: "Ocean Waves HD",   icon: "🌊", defVol: 0.72, type: "mp3", src: "audio/ocean-waves.mp3" },
                { id: "mp3-pad",          name: "Warm Ambient Pad", icon: "🌌", defVol: 0.65, type: "mp3", src: "audio/pad_sound.mp3" },
                { id: "mp3-rainy-window", name: "Rainy Window",     icon: "🪟", defVol: 0.70, type: "mp3", src: "audio/rainy-window.mp3" }
            ]
        },
        {
            id: "special",
            title: "SPECIAL SOUNDSCAPES",
            note: "Signature atmospheric journeys",
            tiles: [
                { id: "mp3-arabian", name: "Arabian Desert Magic", icon: "🏜️", defVol: 0.68, type: "mp3", src: "audio/arabian-desert.mp3" },
                { id: "mp3-bubble",  name: "Exotic Bubble",        icon: "🫧", defVol: 0.65, type: "mp3", src: "audio/exotic-bubble.mp3" }
            ]
        },
        {
            id: "waves",
            title: "SLEEP WAVES & PADS",
            note: "Best with earphones",
            tiles: [
                { id: "delta",    name: "Delta 4Hz",    icon: "🌙", defVol: 0.45, type: "wave" },
                { id: "theta",    name: "Theta 6Hz",    icon: "✨", defVol: 0.45, type: "wave" },
                { id: "alpha",    name: "Alpha 10Hz",   icon: "🧘", defVol: 0.42, type: "wave" },
                { id: "cloud432", name: "432Hz Cloud",  icon: "☁️", defVol: 0.48, type: "wave" },
                { id: "bowl",     name: "Distant Bowl", icon: "🔔", defVol: 0.50, type: "wave" }
            ]
        }
    ];

    const ALL_TILES = SLEEP_GROUPS.reduce((acc, g) => acc.concat(g.tiles), []);
    const TILE_MAP = {};
    ALL_TILES.forEach((t) => { TILE_MAP[t.id] = t; });

    const STARTER_MIXES = [
        { id: "piano-rain",     name: "Piano & Rain",     layers: { "mp3-piano": 0.64, "mp3-rainy-window": 0.68 } },
        { id: "desert-magic",   name: "Desert Magic",     layers: { "mp3-arabian": 0.68, "mp3-pad": 0.34, theta: 0.36 } },
        { id: "coastal-guitar", name: "Coastal Guitar",   layers: { "mp3-ocean": 0.66, "mp3-guitar": 0.58 } },
        { id: "delta-drift",    name: "Deep Delta Drift", layers: { "mp3-rainy-window": 0.56, delta: 0.42, cloud432: 0.34 } }
    ];

    // ==========================================
    // CLEAN DUAL-BUS AUDIO ENGINE
    // ==========================================
    let ctx = null;
    let masterGain = null;
    let mp3Bus = null;
    let waveBus = null;
    let compressor = null;

    const activeLayers = new Map();
    const changeListeners = new Set();

    let masterVolume = 0.80;
    let isPaused = false;
    let smoothRepeat = true;
    let fadeMultiplier = 1.0;

    function notifyChange() {
        changeListeners.forEach((fn) => {
            try { fn(); } catch (e) {}
        });
    }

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
            masterGain.gain.value = masterVolume * 0.85;

            compressor = ctx.createDynamicsCompressor();
            compressor.threshold.value = -14;
            compressor.knee.value = 18;
            compressor.ratio.value = 2.8;
            compressor.attack.value = 0.012;
            compressor.release.value = 0.24;

            mp3Bus = ctx.createGain();
            mp3Bus.gain.value = 1.0;
            mp3Bus.connect(masterGain);

            waveBus = ctx.createGain();
            waveBus.gain.value = 1.0;
            waveBus.connect(masterGain);

            masterGain.connect(compressor);
            compressor.connect(ctx.destination);
        }
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        return ctx;
    }

    function applyMasterGain(rampSec) {
        if (!ctx || !masterGain) return;
        const now = ctx.currentTime;
        const target = isPaused ? 0.0001 : Math.max(0.0001, masterVolume * 0.85 * fadeMultiplier);
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(target, now, rampSec || 0.08);
    }

    // ==========================================
    // DUAL-DECK A/B SMOOTH CROSSFADE MP3 PLAYER
    // ==========================================
    function buildMp3Layer(tile, initVol) {
        const c = ensureContext();
        if (!c) return null;

        const layerGain = c.createGain();
        const now = c.currentTime;
        layerGain.gain.setValueAtTime(0.0001, now);
        layerGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, initVol), now + 0.85);
        layerGain.connect(mp3Bus);

        function createDeck() {
            const el = new Audio();
            el.src = tile.src;
            el.loop = false; // Handled smoothly via A/B crossfade
            el.preload = "auto";
            el.crossOrigin = "anonymous";

            const srcNode = c.createMediaElementSource(el);
            const deckGain = c.createGain();
            deckGain.gain.value = 0.0001;
            srcNode.connect(deckGain);
            deckGain.connect(layerGain);

            return { el, srcNode, deckGain };
        }

        const decks = [createDeck(), createDeck()];
        let activeIdx = 0;
        let isCrossfading = false;
        let alive = true;
        const timers = [];

        // Start Deck A at full layer level
        decks[0].deckGain.gain.setValueAtTime(1.0, now);
        decks[0].el.play().catch((err) => {
            console.warn("MP3 playback error for", tile.src, err);
        });

        // Silently prime Deck B inside the user tap so Android never blocks crossfade playback
        decks[1].el.muted = true;
        decks[1].el.play().then(() => {
            if (!alive) return;
            decks[1].el.pause();
            decks[1].el.currentTime = 0;
            decks[1].el.muted = false;
        }).catch(() => {
            decks[1].el.muted = false;
        });

        function handleTrackEnded(idx) {
            if (!alive || idx !== activeIdx) return;
            if (!smoothRepeat) {
                stopTile(tile.id);
                notifyChange();
            } else if (!isCrossfading) {
                // Fallback restart if timer missed the crossfade window
                const d = decks[activeIdx];
                d.el.currentTime = 0;
                d.deckGain.gain.setValueAtTime(1.0, c.currentTime);
                d.el.play().catch(() => {});
            }
        }

        decks[0].el.addEventListener("ended", () => handleTrackEnded(0));
        decks[1].el.addEventListener("ended", () => handleTrackEnded(1));

        // Monitor playback position for smooth 3.5s A/B crossfade
        const pollId = setInterval(() => {
            if (!alive || isPaused || !smoothRepeat || isCrossfading) return;
            const cur = decks[activeIdx];
            const dur = cur.el.duration;
            if (!dur || !isFinite(dur) || dur < 4) return;

            const cfSec = Math.min(3.5, dur * 0.25);
            const remaining = dur - cur.el.currentTime;

            if (remaining <= cfSec && remaining > 0.15) {
                isCrossfading = true;
                const nextIdx = 1 - activeIdx;
                const next = decks[nextIdx];
                const t0 = c.currentTime;

                next.el.muted = false;
                next.el.currentTime = 0;
                next.deckGain.gain.cancelScheduledValues(t0);
                next.deckGain.gain.setValueAtTime(0.0001, t0);
                next.deckGain.gain.linearRampToValueAtTime(1.0, t0 + cfSec);

                cur.deckGain.gain.cancelScheduledValues(t0);
                cur.deckGain.gain.setValueAtTime(Math.max(0.0001, cur.deckGain.gain.value), t0);
                cur.deckGain.gain.linearRampToValueAtTime(0.0001, t0 + cfSec);

                next.el.play().catch(() => {});

                const finishTid = setTimeout(() => {
                    if (!alive) return;
                    try {
                        cur.el.pause();
                        cur.el.currentTime = 0;
                    } catch (e) {}
                    activeIdx = nextIdx;
                    isCrossfading = false;
                }, Math.round((cfSec + 0.18) * 1000));
                timers.push(() => clearTimeout(finishTid));
            }
        }, 220);

        timers.push(() => {
            alive = false;
            clearInterval(pollId);
        });

        return {
            type: "mp3",
            decks,
            getActiveDeck: () => decks[activeIdx],
            gainNode: layerGain,
            nodes: [
                decks[0].srcNode, decks[0].deckGain,
                decks[1].srcNode, decks[1].deckGain,
                layerGain
            ],
            timers,
            vol: initVol
        };
    }

    // ==========================================
    // PURE SINE SLEEP WAVES & PADS (ZERO STATIC NOISE)
    // ==========================================
    function buildWaveLayer(id, initVol) {
        const c = ensureContext();
        if (!c) return null;

        const layerGain = c.createGain();
        const now = c.currentTime;
        layerGain.gain.setValueAtTime(0.0001, now);
        layerGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, initVol), now + 0.85);
        layerGain.connect(waveBus);

        const nodes = [layerGain];
        const timers = [];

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

        if (id === "delta") {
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
            const initTid = setTimeout(() => { if (activeLayers.has(id) && !isPaused) strikeBowl(); }, 350);
            timers.push(() => clearTimeout(initTid));
            scheduleRandom(9000, 15000, strikeBowl);
        }

        return { type: "wave", gainNode: layerGain, nodes, timers, vol: initVol };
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
            if (layer.decks) {
                layer.decks.forEach((d) => {
                    try {
                        d.el.pause();
                        d.el.removeAttribute("src");
                        d.el.load();
                    } catch (e) {}
                });
            }
            layer.nodes.forEach((n) => {
                try { if (n.stop) n.stop(); } catch (e) {}
                try { n.disconnect(); } catch (e) {}
            });
        }, Math.round((fade + 0.15) * 1000));
    }

    function startTile(id, vol) {
        const tile = TILE_MAP[id];
        if (!tile) return;
        const targetVol = typeof vol === "number" ? Math.max(0.05, Math.min(1, vol)) : tile.defVol;
        if (activeLayers.has(id)) {
            setTileVolume(id, targetVol);
            return;
        }
        isPaused = false;
        fadeMultiplier = 1.0;
        const layer = tile.type === "mp3" ? buildMp3Layer(tile, targetVol) : buildWaveLayer(id, targetVol);
        if (layer) {
            activeLayers.set(id, layer);
            applyMasterGain(0.12);
        }
    }

    function stopTile(id) {
        const layer = activeLayers.get(id);
        if (!layer) return;
        activeLayers.delete(id);
        teardownLayer(layer, 0.45);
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

    function setSmoothRepeat(enabled) {
        smoothRepeat = Boolean(enabled);
    }

    function getSmoothRepeat() {
        return smoothRepeat;
    }

    function setFadeMultiplier(mult) {
        fadeMultiplier = Math.max(0, Math.min(1, Number(mult)));
        applyMasterGain(0.15);
    }

    function setPaused(paused) {
        isPaused = Boolean(paused);
        if (ctx && !isPaused && ctx.state === "suspended") ctx.resume().catch(() => {});
        applyMasterGain(0.2);

        activeLayers.forEach((layer) => {
            if (!layer.decks) return;
            if (isPaused) {
                setTimeout(() => {
                    if (isPaused && layer.decks) {
                        layer.decks.forEach((d) => { try { d.el.pause(); } catch (e) {} });
                    }
                }, 220);
            } else {
                const activeDeck = layer.getActiveDeck();
                if (activeDeck) activeDeck.el.play().catch(() => {});
            }
        });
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
            isPaused,
            smoothRepeat
        };
    }

    function onChange(fn) {
        if (typeof fn === "function") changeListeners.add(fn);
        return () => changeListeners.delete(fn);
    }

    window.addEventListener("beforeunload", () => clearAll(0.1));

    window.FocusFlowSleepAudio = {
        GROUPS: SLEEP_GROUPS,
        TILES: ALL_TILES,
        TILE_MAP,
        STARTER_MIXES,
        ensureContext,
        startTile,
        stopTile,
        toggleTile,
        setTileVolume,
        setMasterVolume,
        setSmoothRepeat,
        getSmoothRepeat,
        setFadeMultiplier,
        setPaused,
        clearAll,
        applyMix,
        getSnapshot,
        onChange
    };
})();
