// ==========================================
// FOCUSFLOW GARDEN SPACE AUDIO ENGINE (sleep-audio.js — v52)
// 15 Verified MP3 Assets + Separated Tonal, Atmospheric & Frequency Controls
// 10 Handpicked Garden Space Presets (Featured: Breathing & Meditation First)
// 3.5s–4s Smooth Crossfades • Zero Duplicate Instances • Mutual Frequency Guards
// ==========================================
(function () {
    // ------------------------------------------
    // 1. CATEGORY HIERARCHY (FEATURED MINDFULNESS FIRST)
    // ------------------------------------------
    const GARDEN_CATEGORIES = [
        {
            id: "breathing",
            group: "mindfulness",
            featured: true,
            name: "Breathing",
            icon: "🌬️",
            accent: "#3fa796",
            tagline: "Calm awareness & gentle breathing support"
        },
        {
            id: "meditation",
            group: "mindfulness",
            featured: true,
            name: "Meditation",
            icon: "🪷",
            accent: "#8e7cc3",
            tagline: "Spacious stillness for sitting mindfulness"
        },
        {
            id: "mindful-escape",
            group: "other",
            featured: false,
            name: "Mindful Escape",
            icon: "🧭",
            accent: "#d48c46",
            tagline: "Immersive environments for imaginative calm"
        },
        {
            id: "light-relaxation",
            group: "other",
            featured: false,
            name: "Light Relaxation",
            icon: "🍃",
            accent: "#6aa86f",
            tagline: "Refreshing acoustic breaks between tasks"
        },
        {
            id: "focus",
            group: "other",
            featured: false,
            name: "Focus",
            icon: "📖",
            accent: "#4e89ae",
            tagline: "Steady ambience for reading, writing & study"
        },
        {
            id: "concentration",
            group: "other",
            featured: false,
            name: "Concentration",
            icon: "🎯",
            accent: "#607d8b",
            tagline: "Minimal, stable soundscapes for analytical work"
        }
    ];

    // ------------------------------------------
    // 2. AUDIO ASSET LIBRARY (15 VERIFIED MP3s + INDEPENDENT CONTROLS)
    // ------------------------------------------
    const AUDIO_GROUPS = [
        {
            id: "nature",
            title: "NATURE & ENVIRONMENTS (MP3)",
            note: "Seamless 4s crossfade loop • Original audio preserved",
            tiles: [
                { id: "mp3-ocean",           name: "Ocean Waves",              icon: "🌊", defVol: 0.35, type: "mp3", src: "audio/ocean-waves.mp3" },
                { id: "mp3-underwater",      name: "Underwater Loop",          icon: "🫧", defVol: 0.30, type: "mp3", src: "audio/underwater-loop.mp3" },
                { id: "mp3-mountain-forest", name: "Mountain Forest",          icon: "🌲", defVol: 0.35, type: "mp3", src: "audio/mountain-forest-high-quality.mp3" },
                { id: "mp3-cuckoo-crickets", name: "Cuckoo, Wind & Crickets",  icon: "🌿", defVol: 0.25, type: "mp3", src: "audio/cuckoo-wind-and-crickets-for-deep-relaxation.mp3" },
                { id: "mp3-rainy-window",    name: "Rainy Window",             icon: "🪟", defVol: 0.30, type: "mp3", src: "audio/rainy-window.mp3" },
                { id: "mp3-rainforest",      name: "Rain & Rainforest",        icon: "🌧️", defVol: 0.25, type: "mp3", src: "audio/rain-sound-and-rainforest.mp3" }
            ]
        },
        {
            id: "acoustic",
            title: "ACOUSTIC & ATMOSPHERIC (MP3)",
            note: "Warm tonal & spatial layers",
            tiles: [
                { id: "mp3-ambient-calm", name: "Pure Ambient Calm", icon: "✨", defVol: 0.25, type: "mp3", src: "audio/pure-ambient-calm.mp3" },
                { id: "mp3-pad",          name: "Pad Sound",         icon: "🌌", defVol: 0.20, type: "mp3", src: "audio/pad_sound.mp3" },
                { id: "mp3-flute",        name: "Flute",             icon: "🪈", defVol: 0.15, type: "mp3", src: "audio/flute.mp3" },
                { id: "mp3-piano",        name: "Piano",             icon: "🎹", defVol: 0.25, type: "mp3", src: "audio/piano.mp3" },
                { id: "mp3-guitar",       name: "Folk Guitar",       icon: "🎸", defVol: 0.25, type: "mp3", src: "audio/folk-guitar.mp3" },
                { id: "mp3-ethereal",     name: "Ethereal Voice",    icon: "🕊️", defVol: 0.15, type: "mp3", src: "audio/ethereal-voice.mp3" },
                { id: "mp3-arabian",      name: "Arabian Desert",    icon: "🏜️", defVol: 0.25, type: "mp3", src: "audio/arabian-desert.mp3" },
                { id: "mp3-bubble",       name: "Exotic Bubble",     icon: "🔮", defVol: 0.15, type: "mp3", src: "audio/exotic-bubble.mp3" },
                { id: "mp3-binaural13",   name: "13 Hz Ocean (Experimental)", icon: "🎧", defVol: 0.10, type: "mp3", isBinauralFile: true, src: "audio/purebinaural-13-hz-with-ocean-waves.mp3" }
            ]
        },
        {
            id: "tonal-atmos",
            title: "OPTIONAL TONAL & ATMOSPHERIC LAYERS",
            note: "Not brainwave generators • Independent ON/OFF",
            tiles: [
                { id: "cloud432", name: "432 Hz Tonal Layer",    icon: "☁️", defVol: 0.18, type: "tonal", roleLabel: "Tonal Frequency" },
                { id: "bowl",     name: "Distant Singing Bowl",  icon: "🔔", defVol: 0.20, type: "atmos", roleLabel: "Atmospheric Layer" }
            ]
        },
        {
            id: "frequencies",
            title: "OPTIONAL FREQUENCY GENERATORS (BINAURAL)",
            note: "Mutually exclusive (only one active at a time) • Always optional",
            tiles: [
                { id: "alpha", name: "Alpha (10 Hz)", icon: "〰️", defVol: 0.22, type: "binaural", freqHz: 10 },
                { id: "theta", name: "Theta (6 Hz)",  icon: "〰️", defVol: 0.22, type: "binaural", freqHz: 6 },
                { id: "delta", name: "Delta (4 Hz)",  icon: "〰️", defVol: 0.22, type: "binaural", freqHz: 4, disabledInPresets: true }
            ]
        }
    ];

    const ALL_TILES = AUDIO_GROUPS.reduce((acc, g) => acc.concat(g.tiles), []);
    const TILE_MAP = {};
    ALL_TILES.forEach((t) => { TILE_MAP[t.id] = t; });

    // Mutually exclusive binaural group (never overlap Alpha, Theta, Delta, or 13Hz MP3)
    const MUTUAL_BINAURAL_IDS = new Set(["alpha", "theta", "delta", "mp3-binaural13"]);

    // ------------------------------------------
    // 3. EXACTLY 10 CURATED GARDEN SPACE PRESETS
    // (Delta is OFF in all 10; Alpha & Theta never auto-activate together)
    // ------------------------------------------
    const GARDEN_PRESETS = [
        // CATEGORY 01: BREATHING (Featured Mindfulness)
        {
            id: "ocean-breath",
            num: "01",
            category: "breathing",
            name: "Ocean Breath",
            purpose: "Breathing awareness & gentle breathing exercises",
            description: "Gentle ocean waves, spacious underwater ambience, and soft atmospheric textures for a refreshing pace.",
            supportsBreathGuide: true,
            layers: {
                "mp3-ocean": 0.35,
                "mp3-underwater": 0.20,
                "mp3-ambient-calm": 0.20,
                "mp3-pad": 0.15,
                "mp3-flute": 0.10
            },
            options: {
                alpha: false,
                theta: false,
                delta: false,
                cloud432: "optional-subtle",
                bowl: false
            }
        },
        {
            id: "forest-breath",
            num: "02",
            category: "breathing",
            name: "Forest Breath",
            purpose: "Natural breathing awareness in a peaceful forest",
            description: "Fresh mountain air, subtle birdsong, natural wind, and soft woodland textures.",
            supportsBreathGuide: true,
            layers: {
                "mp3-mountain-forest": 0.35,
                "mp3-cuckoo-crickets": 0.25,
                "mp3-ambient-calm": 0.20,
                "mp3-pad": 0.10,
                "mp3-flute": 0.10
            },
            options: {
                alpha: false,
                theta: false,
                delta: false,
                cloud432: "optional-subtle",
                bowl: false
            }
        },

        // CATEGORY 02: MEDITATION (Featured Mindfulness)
        {
            id: "ethereal-temple",
            num: "03",
            category: "meditation",
            name: "Ethereal Temple",
            purpose: "Dedicated meditation soundscape for peaceful stillness",
            description: "Soft, spacious, ethereal textures designed for unhurried mindfulness without abrupt shifts.",
            supportsBreathGuide: false,
            layers: {
                "mp3-ambient-calm": 0.30,
                "mp3-pad": 0.25,
                "mp3-flute": 0.15,
                "mp3-ethereal": 0.10,
                "mp3-ocean": 0.10,
                "mp3-arabian": 0.10
            },
            options: {
                alpha: false,
                theta: "optional",
                delta: false,
                cloud432: "optional-subtle",
                bowl: "optional-subtle"
            }
        },
        {
            id: "quiet-temple-meditation",
            num: "04",
            category: "meditation",
            name: "Quiet Temple Meditation",
            purpose: "Warm, immersive environment for sitting meditation",
            description: "Grounded ambient textures and gentle wind instruments with zero dramatic musical changes.",
            supportsBreathGuide: false,
            layers: {
                "mp3-pad": 0.25,
                "mp3-ambient-calm": 0.25,
                "mp3-flute": 0.15,
                "mp3-arabian": 0.15,
                "mp3-ethereal": 0.10,
                "mp3-ocean": 0.10
            },
            options: {
                alpha: false,
                theta: "optional",
                delta: false,
                cloud432: "optional-subtle",
                bowl: "optional-gentle"
            }
        },

        // CATEGORY 03: MINDFUL ESCAPE
        {
            id: "arabian-desert-escape",
            num: "05",
            category: "mindful-escape",
            name: "Arabian Desert Escape",
            purpose: "Immersive environmental exploration & imaginative calm",
            description: "Warm, mysterious desert horizon layered with subtle flute and spacious ambient air.",
            supportsBreathGuide: false,
            layers: {
                "mp3-arabian": 0.35,
                "mp3-flute": 0.20,
                "mp3-pad": 0.15,
                "mp3-ambient-calm": 0.15,
                "mp3-ethereal": 0.10,
                "mp3-bubble": 0.05
            },
            options: {
                alpha: false,
                theta: "optional",
                delta: false,
                cloud432: "optional",
                bowl: "optional"
            }
        },
        {
            id: "subaquatic-explorer",
            num: "06",
            category: "mindful-escape",
            name: "Subaquatic Explorer",
            purpose: "Peaceful underwater world for imaginative escape",
            description: "Gentle underwater motion, floating bubbles, and refreshing aquatic ambience—calm without drowsiness.",
            supportsBreathGuide: false,
            layers: {
                "mp3-underwater": 0.35,
                "mp3-ocean": 0.25,
                "mp3-bubble": 0.15,
                "mp3-pad": 0.15,
                "mp3-ambient-calm": 0.10
            },
            options: {
                alpha: false,
                theta: "optional",
                delta: false,
                cloud432: "optional-subtle",
                bowl: "optional"
            }
        },

        // CATEGORY 04: LIGHT RELAXATION
        {
            id: "gentle-acoustic-reset",
            num: "07",
            category: "light-relaxation",
            name: "Gentle Acoustic Reset",
            purpose: "Short refreshing break between tasks & mental unwinding",
            description: "Warm folk guitar and piano resting inside natural forest ambience for a light daytime reset.",
            supportsBreathGuide: false,
            layers: {
                "mp3-guitar": 0.25,
                "mp3-piano": 0.25,
                "mp3-mountain-forest": 0.15,
                "mp3-ambient-calm": 0.15,
                "mp3-flute": 0.10,
                "mp3-pad": 0.10
            },
            options: {
                alpha: "optional",
                theta: "optional",
                delta: false,
                cloud432: "optional-subtle",
                bowl: false
            }
        },

        // CATEGORY 05: FOCUS
        {
            id: "rainy-desk-focus",
            num: "08",
            category: "focus",
            name: "Rainy Desk Focus",
            purpose: "Reading, everyday studying, writing & calm attention",
            description: "Cozy rainy afternoon at the desk with understated piano and steady rain acoustics.",
            supportsBreathGuide: false,
            layers: {
                "mp3-rainy-window": 0.30,
                "mp3-piano": 0.20,
                "mp3-ambient-calm": 0.20,
                "mp3-rainforest": 0.15,
                "mp3-pad": 0.10,
                "mp3-mountain-forest": 0.05
            },
            options: {
                alpha: "optional",
                theta: false,
                delta: false,
                cloud432: "optional",
                bowl: false
            }
        },
        {
            id: "forest-focus",
            num: "09",
            category: "focus",
            name: "Forest Focus",
            purpose: "Maintaining attention during study & work without distractions",
            description: "Immersive mountain forest soundscape with steady natural wind and minimal acoustic support.",
            supportsBreathGuide: false,
            layers: {
                "mp3-mountain-forest": 0.40,
                "mp3-cuckoo-crickets": 0.20,
                "mp3-ambient-calm": 0.15,
                "mp3-pad": 0.15,
                "mp3-guitar": 0.10
            },
            options: {
                alpha: "optional",
                theta: false,
                delta: false,
                cloud432: "optional",
                bowl: false
            }
        },

        // CATEGORY 06: CONCENTRATION
        {
            id: "precision-concentration",
            num: "10",
            category: "concentration",
            name: "Precision Concentration",
            purpose: "Minimal experimental soundscape for longer analytical work",
            description: "Clean, stable, minimal ambience without distracting changes. Optional 13 Hz track stays OFF by default.",
            supportsBreathGuide: false,
            layers: {
                "mp3-ambient-calm": 0.25,
                "mp3-mountain-forest": 0.20,
                "mp3-piano": 0.20,
                "mp3-pad": 0.15,
                "mp3-guitar": 0.10
            },
            optional13Hz: {
                id: "mp3-binaural13",
                level: 0.10,
                note: "Optional 13 Hz ocean file (OFF by default; stereo binaural properties unverified)."
            },
            options: {
                alpha: false,
                theta: false,
                delta: false,
                cloud432: false,
                bowl: false
            }
        }
    ];

    const PRESET_MAP = {};
    GARDEN_PRESETS.forEach((p) => { PRESET_MAP[p.id] = p; });

    // ==========================================
    // 4. WEB AUDIO DUAL-BUS ENGINE (SMOOTH 3.5–4s FADES, ZERO DUPLICATES)
    // ==========================================
    let ctx = null;
    let masterGain = null;
    let mp3Bus = null;
    let synthBus = null;
    let synthWarmFilter = null;
    let compressor = null;

    const activeLayers = new Map(); // id -> layerObj
    const changeListeners = new Set();

    let masterVolume = 0.80;
    let isPaused = false;
    let smoothRepeat = true;
    let fadeMultiplier = 1.0;
    let activePresetId = null;

    function notifyChange() {
        changeListeners.forEach((fn) => {
            try { fn(); } catch (e) {}
        });
    }

    function stopCompetingAudio() {
        try {
            if (window.FocusFlowASMR && typeof window.FocusFlowASMR.stopAll === "function") {
                window.FocusFlowASMR.stopAll(0.6);
            }
        } catch (e) {}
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
            masterGain.gain.value = masterVolume * 0.90;

            compressor = ctx.createDynamicsCompressor();
            compressor.threshold.value = -16;
            compressor.knee.value = 24;
            compressor.ratio.value = 2.8;
            compressor.attack.value = 0.018;
            compressor.release.value = 0.30;

            mp3Bus = ctx.createGain();
            mp3Bus.gain.value = 1.0;
            mp3Bus.connect(masterGain);

            // Warm low-pass filter on all tonal/atmospheric/binaural layers
            synthWarmFilter = ctx.createBiquadFilter();
            synthWarmFilter.type = "lowpass";
            synthWarmFilter.frequency.value = 1600;
            synthWarmFilter.Q.value = 0.55;

            synthBus = ctx.createGain();
            synthBus.gain.value = 1.0;
            synthBus.connect(synthWarmFilter);
            synthWarmFilter.connect(masterGain);

            masterGain.connect(compressor);
            compressor.connect(ctx.destination);
        }
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        return ctx;
    }

    // Intelligent headroom scaling so 5–6 layered presets stay warm, full, and distortion-free
    function getAutoHeadroomScale() {
        const count = Math.max(1, activeLayers.size);
        // Preset percentages sum near ~1.0, so gentle lift for multi-layer mixes without clipping
        let sumVol = 0;
        activeLayers.forEach((l) => { sumVol += (l.vol || 0); });
        if (sumVol <= 0.01) return 1.0;
        if (sumVol > 1.35) return 1.35 / sumVol;
        if (count >= 4 && sumVol <= 1.05) return 1.18;
        return 1.0;
    }

    function applyMasterGain(rampSec) {
        if (!ctx || !masterGain) return;
        const now = ctx.currentTime;
        const headroom = getAutoHeadroomScale();
        const target = isPaused
            ? 0.0001
            : Math.max(0.0001, masterVolume * 0.92 * fadeMultiplier * headroom);
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(target, now, rampSec || 0.14);
    }

    // ------------------------------------------
    // DUAL-DECK A/B 4s CROSSFADE MP3 PLAYER
    // ------------------------------------------
    function buildMp3Layer(tile, initVol, fadeInSec) {
        const c = ensureContext();
        if (!c) return null;

        const ramp = Math.max(0.4, Number(fadeInSec) || 3.2);
        const layerGain = c.createGain();
        const now = c.currentTime;
        layerGain.gain.setValueAtTime(0.0001, now);
        layerGain.gain.linearRampToValueAtTime(Math.max(0.0001, initVol), now + ramp);
        layerGain.connect(mp3Bus);

        function createDeck() {
            const el = new Audio();
            el.src = tile.src;
            el.loop = false;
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

        decks[0].deckGain.gain.setValueAtTime(1.0, now);
        decks[0].el.play().catch((err) => {
            console.warn("Garden Space audio load error:", tile.src, err);
        });

        // Silently prime Deck B inside user gesture for seamless mobile crossfades
        decks[1].el.muted = true;
        decks[1].el.play().then(() => {
            if (!alive) return;
            decks[1].el.pause();
            decks[1].el.currentTime = 0;
            decks[1].el.muted = false;
        }).catch(() => {
            decks[1].el.muted = false;
        });

        function handleEnded(idx) {
            if (!alive || idx !== activeIdx) return;
            if (!smoothRepeat) {
                stopTile(tile.id, 1.0);
                notifyChange();
            } else if (!isCrossfading) {
                const d = decks[activeIdx];
                d.el.currentTime = 0;
                d.deckGain.gain.setValueAtTime(1.0, c.currentTime);
                d.el.play().catch(() => {});
            }
        }

        decks[0].el.addEventListener("ended", () => handleEnded(0));
        decks[1].el.addEventListener("ended", () => handleEnded(1));

        // 4.0s seamless A/B crossfade loop monitor
        const pollId = setInterval(() => {
            if (!alive || isPaused || !smoothRepeat || isCrossfading) return;
            const cur = decks[activeIdx];
            const dur = cur.el.duration;
            if (!dur || !isFinite(dur) || dur < 5) return;

            const cfSec = Math.min(4.0, dur * 0.25);
            const remaining = dur - cur.el.currentTime;

            if (remaining <= cfSec && remaining > 0.18) {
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
                }, Math.round((cfSec + 0.2) * 1000));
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

    // ------------------------------------------
    // WARM TONAL, ATMOSPHERIC & BINAURAL LAYERS
    // ------------------------------------------
    function buildSynthLayer(id, initVol, fadeInSec) {
        const c = ensureContext();
        if (!c) return null;

        const ramp = Math.max(0.5, Number(fadeInSec) || 3.0);
        const layerGain = c.createGain();
        const now = c.currentTime;
        layerGain.gain.setValueAtTime(0.0001, now);
        layerGain.gain.linearRampToValueAtTime(Math.max(0.0001, initVol), now + ramp);
        layerGain.connect(synthBus);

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

                // Subtle slow breathing so oscillators feel warm, never rigid or robotic
                const lfo = c.createOscillator();
                const lg = c.createGain();
                lfo.type = "sine";
                lfo.frequency.value = 0.065;
                lg.gain.value = level * 0.12;
                lfo.connect(lg);
                lg.connect(g.gain);
                lfo.start();

                oL.connect(merger, 0, 0);
                oR.connect(merger, 0, 1);
                merger.connect(g);
                g.connect(layerGain);
                oL.start(); oR.start();
                nodes.push(oL, oR, merger, g, lfo, lg);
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

        if (id === "alpha") {
            addBinaural(184, 10.0, 0.14);
        } else if (id === "theta") {
            addBinaural(150, 6.0, 0.14);
        } else if (id === "delta") {
            addBinaural(128, 4.0, 0.14);
        } else if (id === "cloud432") {
            // Subtle, warm 432 Hz tonal layer (not a brainwave)
            addSine(108.0, 0.09, 0, 0.045, 0.016);
            addSine(216.0, 0.08, -0.35, 0.06, 0.014);
            addSine(432.0, 0.045, 0.35, 0.052, 0.01);
        } else if (id === "bowl") {
            // Distant Singing Bowl: soft filtered atmospheric layer, never metallic or sharp
            const bowlFilter = c.createBiquadFilter();
            bowlFilter.type = "lowpass";
            bowlFilter.frequency.value = 980;
            bowlFilter.Q.value = 0.5;
            bowlFilter.connect(layerGain);
            nodes.push(bowlFilter);

            const strikeDistantBowl = () => {
                const t0 = c.currentTime;
                // Slow soft attack (0.24s) removes harsh metallic transient
                [[174, 0.15, 9.5], [348.4, 0.045, 7.2]].forEach(([f, pk, dur]) => {
                    const osc = c.createOscillator();
                    const g = c.createGain();
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(f, t0);
                    g.gain.setValueAtTime(0.0001, t0);
                    g.gain.linearRampToValueAtTime(pk, t0 + 0.26);
                    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
                    osc.connect(g);
                    g.connect(bowlFilter);
                    osc.start(t0);
                    osc.stop(t0 + dur + 0.15);
                });
            };
            const initTid = setTimeout(() => { if (activeLayers.has(id) && !isPaused) strikeDistantBowl(); }, 900);
            timers.push(() => clearTimeout(initTid));
            scheduleRandom(14000, 22000, strikeDistantBowl);
        }

        return { type: "synth", gainNode: layerGain, nodes, timers, vol: initVol };
    }

    function teardownLayer(layer, fadeSec) {
        if (!layer) return;
        layer.timers.forEach((stopFn) => { try { stopFn(); } catch (e) {} });
        const fade = Math.max(0.25, Number(fadeSec) || 1.2);
        try {
            const now = ctx.currentTime;
            layer.gainNode.gain.cancelScheduledValues(now);
            layer.gainNode.gain.setValueAtTime(Math.max(0.0001, layer.gainNode.gain.value), now);
            layer.gainNode.gain.linearRampToValueAtTime(0.0001, now + fade);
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
        }, Math.round((fade + 0.22) * 1000));
    }

    // ------------------------------------------
    // 5. LAYER & PRESET PLAYBACK CONTROLS
    // ------------------------------------------
    function enforceMutualBinaural(incomingId) {
        if (!MUTUAL_BINAURAL_IDS.has(incomingId)) return;
        MUTUAL_BINAURAL_IDS.forEach((otherId) => {
            if (otherId !== incomingId && activeLayers.has(otherId)) {
                stopTile(otherId, 1.5);
            }
        });
    }

    function startTile(id, vol, fadeInSec, keepPresetTag) {
        const tile = TILE_MAP[id];
        if (!tile) return;
        stopCompetingAudio();
        enforceMutualBinaural(id);

        const targetVol = typeof vol === "number" ? Math.max(0.02, Math.min(1, vol)) : tile.defVol;
        if (!keepPresetTag) activePresetId = null;

        if (activeLayers.has(id)) {
            setTileVolume(id, targetVol, fadeInSec ? fadeInSec * 0.45 : 0.25);
            return;
        }

        isPaused = false;
        fadeMultiplier = 1.0;
        const fade = fadeInSec != null ? fadeInSec : 1.4;
        const layer = tile.type === "mp3"
            ? buildMp3Layer(tile, targetVol, fade)
            : buildSynthLayer(id, targetVol, fade);

        if (layer) {
            activeLayers.set(id, layer);
            applyMasterGain(0.18);
        }
    }

    function stopTile(id, fadeOutSec, keepPresetTag) {
        const layer = activeLayers.get(id);
        if (!layer) return;
        if (!keepPresetTag) activePresetId = null;
        activeLayers.delete(id);
        teardownLayer(layer, fadeOutSec != null ? fadeOutSec : 1.0);
        applyMasterGain(0.2);
    }

    function toggleTile(id) {
        if (activeLayers.has(id)) {
            stopTile(id, 1.0, false);
            return false;
        }
        startTile(id, undefined, 1.4, false);
        return true;
    }

    function setTileVolume(id, vol, smoothSec) {
        const layer = activeLayers.get(id);
        if (!layer || !ctx) return;
        const v = Math.max(0.02, Math.min(1, Number(vol) || 0.2));
        layer.vol = v;
        const now = ctx.currentTime;
        layer.gainNode.gain.cancelScheduledValues(now);
        layer.gainNode.gain.setTargetAtTime(v, now, smoothSec || 0.12);
        applyMasterGain(0.18);
    }

    function setMasterVolume(vol) {
        masterVolume = Math.max(0, Math.min(1, Number(vol) || 0));
        applyMasterGain(0.10);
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
        applyMasterGain(0.35);

        activeLayers.forEach((layer) => {
            if (!layer.decks) return;
            if (isPaused) {
                setTimeout(() => {
                    if (isPaused && layer.decks) {
                        layer.decks.forEach((d) => { try { d.el.pause(); } catch (e) {} });
                    }
                }, 420);
            } else {
                const activeDeck = layer.getActiveDeck();
                if (activeDeck) activeDeck.el.play().catch(() => {});
            }
        });
    }

    function clearAll(fadeSec) {
        activePresetId = null;
        const fade = fadeSec != null ? fadeSec : 1.2;
        Array.from(activeLayers.keys()).forEach((id) => {
            const layer = activeLayers.get(id);
            activeLayers.delete(id);
            teardownLayer(layer, fade);
        });
        fadeMultiplier = 1.0;
        isPaused = false;
    }

    // Smooth 3.5s crossfade into a preset or custom layer map (zero duplicate instances)
    function applyMix(layersObj, presetId, crossfadeSec) {
        const cf = crossfadeSec != null ? crossfadeSec : 3.5;
        if (!layersObj || typeof layersObj !== "object") {
            clearAll(cf);
            return;
        }

        stopCompetingAudio();
        isPaused = false;
        fadeMultiplier = 1.0;

        // Guarantee Delta is never auto-activated in any preset, and Alpha/Theta never overlap
        const cleanLayers = {};
        let binauralSeen = false;
        Object.entries(layersObj).forEach(([id, v]) => {
            if (!TILE_MAP[id]) return;
            if (presetId && id === "delta") return;
            if (MUTUAL_BINAURAL_IDS.has(id)) {
                if (binauralSeen) return;
                binauralSeen = true;
            }
            cleanLayers[id] = Math.max(0.02, Math.min(1, Number(v) || TILE_MAP[id].defVol));
        });

        // 1. Fade out layers not in target mix
        Array.from(activeLayers.keys()).forEach((id) => {
            if (!Object.prototype.hasOwnProperty.call(cleanLayers, id)) {
                stopTile(id, cf, true);
            }
        });

        // 2. Smoothly ramp existing shared layers OR fade in new layers
        Object.entries(cleanLayers).forEach(([id, targetVol]) => {
            if (activeLayers.has(id)) {
                const layer = activeLayers.get(id);
                if (layer.decks) {
                    const ad = layer.getActiveDeck();
                    if (ad && ad.el.paused) ad.el.play().catch(() => {});
                }
                setTileVolume(id, targetVol, cf * 0.35);
            } else {
                startTile(id, targetVol, cf, true);
            }
        });

        activePresetId = presetId || null;
        applyMasterGain(0.25);
        notifyChange();
    }

    function togglePreset(presetId) {
        const preset = PRESET_MAP[presetId];
        if (!preset) return;
        if (activePresetId === presetId && activeLayers.size > 0) {
            setPaused(!isPaused);
            notifyChange();
            return;
        }
        applyMix(preset.layers, preset.id, 3.5);
    }

    function getSnapshot() {
        const layers = {};
        activeLayers.forEach((l, id) => { layers[id] = Number(l.vol.toFixed(2)); });
        return {
            layers,
            activeCount: activeLayers.size,
            activePresetId,
            masterVolume,
            isPaused,
            smoothRepeat
        };
    }

    function onChange(fn) {
        if (typeof fn === "function") changeListeners.add(fn);
        return () => changeListeners.delete(fn);
    }

    window.addEventListener("beforeunload", () => clearAll(0.15));

    window.FocusFlowSleepAudio = {
        CATEGORIES: GARDEN_CATEGORIES,
        PRESETS: GARDEN_PRESETS,
        PRESET_MAP,
        GROUPS: AUDIO_GROUPS,
        TILES: ALL_TILES,
        TILE_MAP,
        STARTER_MIXES: GARDEN_PRESETS,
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
        togglePreset,
        getSnapshot,
        onChange
    };
})();
