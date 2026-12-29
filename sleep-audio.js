// ==========================================
// FOCUSFLOW GARDEN SPACE AUDIO ENGINE (sleep-audio.js — v53)
// 15 Flagship Harmonic Presets (Strict 1-Melody Rule • Zero Key Clashing)
// Perceptual Logarithmic Gain Curve (Math.pow(v, 1.8)) • Gentle -6dB Limiter
// 15 Verified MP3 Assets • 4s A/B Crossfades • Mutual Frequency Guards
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
    // 2. VERIFIED AUDIO ASSET LIBRARY (15 MP3s + INDEPENDENT CONTROLS)
    // ------------------------------------------
    const AUDIO_GROUPS = [
        {
            id: "nature",
            title: "NATURE & ENVIRONMENTS (MP3)",
            note: "Seamless 4s crossfade loop • Original audio preserved",
            tiles: [
                { id: "mp3-ocean",           name: "Ocean Waves",             icon: "🌊", defVol: 0.60, type: "mp3", src: "audio/ocean-waves.mp3" },
                { id: "mp3-underwater",      name: "Underwater Loop",         icon: "🫧", defVol: 0.55, type: "mp3", src: "audio/underwater-loop.mp3" },
                { id: "mp3-mountain-forest", name: "Mountain Forest",         icon: "🌲", defVol: 0.60, type: "mp3", src: "audio/mountain-forest-high-quality.mp3" },
                { id: "mp3-cuckoo-crickets", name: "Cuckoo, Wind & Crickets", icon: "🌿", defVol: 0.45, type: "mp3", src: "audio/cuckoo-wind-and-crickets-for-deep-relaxation.mp3" },
                { id: "mp3-rainy-window",    name: "Rainy Window",            icon: "🪟", defVol: 0.60, type: "mp3", src: "audio/rainy-window.mp3" },
                { id: "mp3-rainforest",      name: "Rain & Rainforest",       icon: "🌧️", defVol: 0.55, type: "mp3", src: "audio/rain-sound-and-rainforest.mp3" }
            ]
        },
        {
            id: "acoustic",
            title: "ACOUSTIC & ATMOSPHERIC (MP3)",
            note: "Use 1 melodic lead at a time for pure harmony",
            tiles: [
                { id: "mp3-ambient-calm", name: "Pure Ambient Calm",          icon: "✨", defVol: 0.60, type: "mp3", src: "audio/pure-ambient-calm.mp3" },
                { id: "mp3-pad",          name: "Pad Sound",                  icon: "🌌", defVol: 0.55, type: "mp3", src: "audio/pad_sound.mp3" },
                { id: "mp3-flute",        name: "Flute",                      icon: "🪈", defVol: 0.55, type: "mp3", src: "audio/flute.mp3" },
                { id: "mp3-piano",        name: "Piano",                      icon: "🎹", defVol: 0.58, type: "mp3", src: "audio/piano.mp3" },
                { id: "mp3-guitar",       name: "Folk Guitar",                icon: "🎸", defVol: 0.58, type: "mp3", src: "audio/folk-guitar.mp3" },
                { id: "mp3-ethereal",     name: "Ethereal Voice",             icon: "🕊️", defVol: 0.58, type: "mp3", src: "audio/ethereal-voice.mp3" },
                { id: "mp3-arabian",      name: "Arabian Desert",             icon: "🏜️", defVol: 0.62, type: "mp3", src: "audio/arabian-desert.mp3" },
                { id: "mp3-bubble",       name: "Exotic Bubble",              icon: "🔮", defVol: 0.28, type: "mp3", src: "audio/exotic-bubble.mp3" },
                { id: "mp3-binaural13",   name: "13 Hz Ocean (Experimental)", icon: "🎧", defVol: 0.25, type: "mp3", isBinauralFile: true, src: "audio/purebinaural-13-hz-with-ocean-waves.mp3" }
            ]
        },
        {
            id: "tonal-atmos",
            title: "OPTIONAL TONAL & ATMOSPHERIC LAYERS",
            note: "Not brainwave generators • Independent ON/OFF",
            tiles: [
                { id: "cloud432", name: "432 Hz Tonal Layer",   icon: "☁️", defVol: 0.30, type: "tonal", roleLabel: "Tonal Frequency" },
                { id: "bowl",     name: "Distant Singing Bowl", icon: "🔔", defVol: 0.32, type: "atmos", roleLabel: "Atmospheric Layer" }
            ]
        },
        {
            id: "frequencies",
            title: "OPTIONAL FREQUENCY GENERATORS (BINAURAL)",
            note: "Mutually exclusive (only one active at a time) • Always optional",
            tiles: [
                { id: "alpha", name: "Alpha (10 Hz)", icon: "〰️", defVol: 0.32, type: "binaural", freqHz: 10 },
                { id: "theta", name: "Theta (6 Hz)",  icon: "〰️", defVol: 0.32, type: "binaural", freqHz: 6 },
                { id: "delta", name: "Delta (4 Hz)",  icon: "〰️", defVol: 0.32, type: "binaural", freqHz: 4, disabledInPresets: true }
            ]
        }
    ];

    const ALL_TILES = AUDIO_GROUPS.reduce((acc, g) => acc.concat(g.tiles), []);
    const TILE_MAP = {};
    ALL_TILES.forEach((t) => { TILE_MAP[t.id] = t; });

    const MUTUAL_BINAURAL_IDS = new Set(["alpha", "theta", "delta", "mp3-binaural13"]);

    // ------------------------------------------
    // 3. 15 FLAGSHIP HARMONIC PRESETS (MAX 1 MELODY PER PRESET)
    // ------------------------------------------
    const GARDEN_PRESETS = [
        // CATEGORY 01: BREATHING (Featured Mindfulness — 3)
        {
            id: "ocean-breath",
            num: "01",
            category: "breathing",
            name: "Ocean Breath",
            purpose: "Rhythmic coastal waves for natural breathing awareness",
            description: "Crisp ocean surf supported by a soft underwater swell—clean, open, and deeply refreshing.",
            supportsBreathGuide: true,
            layers: {
                "mp3-ocean": 0.65,
                "mp3-underwater": 0.28
            },
            options: { alpha: false, theta: false, delta: false, cloud432: "optional-subtle", bowl: false }
        },
        {
            id: "forest-breath",
            num: "02",
            category: "breathing",
            name: "Forest Breath",
            purpose: "Fresh woodland air for unhurried breathing exercises",
            description: "Steady mountain forest breeze paired with distant birdsong and gentle crickets.",
            supportsBreathGuide: true,
            layers: {
                "mp3-mountain-forest": 0.65,
                "mp3-cuckoo-crickets": 0.30
            },
            options: { alpha: false, theta: false, delta: false, cloud432: "optional-subtle", bowl: false }
        },
        {
            id: "flute-breeze",
            num: "03",
            category: "breathing",
            name: "Flute & Breeze",
            purpose: "Soft melodic pacing for calm, mindful breathing",
            description: "Airy bamboo flute floating gently above a quiet mountain forest backdrop.",
            supportsBreathGuide: true,
            layers: {
                "mp3-flute": 0.58,
                "mp3-mountain-forest": 0.32
            },
            options: { alpha: false, theta: false, delta: false, cloud432: "optional-subtle", bowl: false }
        },

        // CATEGORY 02: MEDITATION (Featured Mindfulness — 3)
        {
            id: "ethereal-temple",
            num: "04",
            category: "meditation",
            name: "Ethereal Temple",
            purpose: "Spacious stillness for seated meditation",
            description: "Pure ethereal vocal atmosphere resting over soft, distant ocean waves.",
            supportsBreathGuide: false,
            layers: {
                "mp3-ethereal": 0.62,
                "mp3-ocean": 0.26
            },
            options: { alpha: false, theta: "optional", delta: false, cloud432: "optional-subtle", bowl: "optional-subtle" }
        },
        {
            id: "quiet-sanctuary",
            num: "05",
            category: "meditation",
            name: "Quiet Sanctuary",
            purpose: "Grounded, uncluttered ambience for mindfulness practice",
            description: "Warm ambient calm balanced with subtle mountain forest air and zero musical distractions.",
            supportsBreathGuide: false,
            layers: {
                "mp3-ambient-calm": 0.66,
                "mp3-mountain-forest": 0.26
            },
            options: { alpha: false, theta: "optional", delta: false, cloud432: "optional-subtle", bowl: "optional-gentle" }
        },
        {
            id: "warm-horizon",
            num: "06",
            category: "meditation",
            name: "Warm Horizon",
            purpose: "Deeply steady atmospheric pad for quiet contemplation",
            description: "Smooth harmonic pad tucked behind soft rain on glass for effortless inward stillness.",
            supportsBreathGuide: false,
            layers: {
                "mp3-pad": 0.60,
                "mp3-rainy-window": 0.28
            },
            options: { alpha: false, theta: "optional", delta: false, cloud432: "optional-subtle", bowl: "optional-gentle" }
        },

        // CATEGORY 03: MINDFUL ESCAPE (2)
        {
            id: "arabian-desert-escape",
            num: "07",
            category: "mindful-escape",
            name: "Arabian Desert Escape",
            purpose: "Immersive desert horizon for imaginative calm",
            description: "Signature Arabian desert atmosphere with a whisper of exotic shimmer—clear and uncrowded.",
            supportsBreathGuide: false,
            layers: {
                "mp3-arabian": 0.68,
                "mp3-bubble": 0.18
            },
            options: { alpha: false, theta: "optional", delta: false, cloud432: "optional", bowl: "optional" }
        },
        {
            id: "subaquatic-explorer",
            num: "08",
            category: "mindful-escape",
            name: "Subaquatic Explorer",
            purpose: "Peaceful underwater world for imaginative escape",
            description: "Spacious underwater current, gentle surface waves, and light rising bubbles.",
            supportsBreathGuide: false,
            layers: {
                "mp3-underwater": 0.62,
                "mp3-ocean": 0.30,
                "mp3-bubble": 0.22
            },
            options: { alpha: false, theta: "optional", delta: false, cloud432: "optional-subtle", bowl: "optional" }
        },

        // CATEGORY 04: LIGHT RELAXATION (2)
        {
            id: "acoustic-cabin",
            num: "09",
            category: "light-relaxation",
            name: "Acoustic Cabin",
            purpose: "Warm daytime break between study or work blocks",
            description: "Natural folk guitar accompanied by a quiet woodland breeze—refreshing, never sleepy.",
            supportsBreathGuide: false,
            layers: {
                "mp3-guitar": 0.65,
                "mp3-mountain-forest": 0.28
            },
            options: { alpha: "optional", theta: "optional", delta: false, cloud432: "optional-subtle", bowl: false }
        },
        {
            id: "coastal-piano",
            num: "10",
            category: "light-relaxation",
            name: "Coastal Piano",
            purpose: "Light mental unwinding with classic acoustic warmth",
            description: "Clear solo piano notes drifting alongside calm, steady ocean waves.",
            supportsBreathGuide: false,
            layers: {
                "mp3-piano": 0.64,
                "mp3-ocean": 0.30
            },
            options: { alpha: "optional", theta: "optional", delta: false, cloud432: "optional-subtle", bowl: false }
        },

        // CATEGORY 05: FOCUS (3)
        {
            id: "rainy-desk-piano",
            num: "11",
            category: "focus",
            name: "Rainy Desk Piano",
            purpose: "Reading, writing, and everyday calm studying",
            description: "Steady rain on the windowpane with soft, understated piano tucked gently behind it.",
            supportsBreathGuide: false,
            layers: {
                "mp3-rainy-window": 0.60,
                "mp3-piano": 0.38
            },
            options: { alpha: "optional", theta: false, delta: false, cloud432: "optional", bowl: false }
        },
        {
            id: "rainforest-flute",
            num: "12",
            category: "focus",
            name: "Rainforest Flute",
            purpose: "Sustained calm attention with organic texture",
            description: "Consistent rainforest rainfall paired with light, unhurried bamboo flute.",
            supportsBreathGuide: false,
            layers: {
                "mp3-rainforest": 0.58,
                "mp3-flute": 0.36
            },
            options: { alpha: "optional", theta: false, delta: false, cloud432: "optional", bowl: false }
        },
        {
            id: "meadow-guitar",
            num: "13",
            category: "focus",
            name: "Meadow Guitar",
            purpose: "Relaxed study flow with gentle acoustic rhythm",
            description: "Warm acoustic guitar framed by distant evening wind and soft crickets.",
            supportsBreathGuide: false,
            layers: {
                "mp3-guitar": 0.54,
                "mp3-cuckoo-crickets": 0.32
            },
            options: { alpha: "optional", theta: false, delta: false, cloud432: "optional", bowl: false }
        },

        // CATEGORY 06: CONCENTRATION (2)
        {
            id: "pure-rain-study",
            num: "14",
            category: "concentration",
            name: "Pure Rain Study",
            purpose: "Zero-melody acoustic masking for deep reading & problem solving",
            description: "Clean window rain layered with subtle distant rainforest—steady, neutral, and distraction-free.",
            supportsBreathGuide: false,
            layers: {
                "mp3-rainy-window": 0.62,
                "mp3-rainforest": 0.30
            },
            options: { alpha: "optional", theta: false, delta: false, cloud432: false, bowl: false }
        },
        {
            id: "precision-concentration",
            num: "15",
            category: "concentration",
            name: "Precision Concentration",
            purpose: "Minimal experimental soundscape for longer analytical work",
            description: "Clean ambient stillness over soft window rain. Optional 13 Hz file stays OFF by default.",
            supportsBreathGuide: false,
            layers: {
                "mp3-ambient-calm": 0.58,
                "mp3-rainy-window": 0.32
            },
            optional13Hz: {
                id: "mp3-binaural13",
                level: 0.25,
                note: "Optional 13 Hz ocean file (OFF by default; stereo binaural properties unverified)."
            },
            options: { alpha: false, theta: false, delta: false, cloud432: false, bowl: false }
        }
    ];

    const PRESET_MAP = {};
    GARDEN_PRESETS.forEach((p) => { PRESET_MAP[p.id] = p; });

    // ==========================================
    // 4. WEB AUDIO DUAL-BUS ENGINE (PERCEPTUAL GAIN + GENTLE LIMITER)
    // ==========================================
    let ctx = null;
    let masterGain = null;
    let mp3Bus = null;
    let synthBus = null;
    let synthWarmFilter = null;
    let limiter = null;

    const activeLayers = new Map();
    const changeListeners = new Set();

    let masterVolume = 0.80;
    let isPaused = false;
    let smoothRepeat = true;
    let fadeMultiplier = 1.0;
    let activePresetId = null;

    // Logarithmic perceptual curve: 65% sits clearly in front, 28% sits softly behind
    function toPerceptualGain(v) {
        const clamped = Math.max(0, Math.min(1, Number(v) || 0));
        return Math.max(0.0001, Math.pow(clamped, 1.8));
    }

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
            masterGain.gain.value = toPerceptualGain(masterVolume);

            // Gentle safety limiter only (never squashes foreground vs background dynamics)
            limiter = ctx.createDynamicsCompressor();
            limiter.threshold.value = -6;
            limiter.knee.value = 12;
            limiter.ratio.value = 2.0;
            limiter.attack.value = 0.01;
            limiter.release.value = 0.25;

            mp3Bus = ctx.createGain();
            mp3Bus.gain.value = 1.0;
            mp3Bus.connect(masterGain);

            synthWarmFilter = ctx.createBiquadFilter();
            synthWarmFilter.type = "lowpass";
            synthWarmFilter.frequency.value = 1500;
            synthWarmFilter.Q.value = 0.55;

            synthBus = ctx.createGain();
            synthBus.gain.value = 1.0;
            synthBus.connect(synthWarmFilter);
            synthWarmFilter.connect(masterGain);

            masterGain.connect(limiter);
            limiter.connect(ctx.destination);
        }
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        return ctx;
    }

    function applyMasterGain(rampSec) {
        if (!ctx || !masterGain) return;
        const now = ctx.currentTime;
        const target = isPaused
            ? 0.0001
            : Math.max(0.0001, toPerceptualGain(masterVolume) * fadeMultiplier);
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
        layerGain.gain.linearRampToValueAtTime(toPerceptualGain(initVol), now + ramp);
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
        layerGain.gain.linearRampToValueAtTime(toPerceptualGain(initVol), now + ramp);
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
            addBinaural(184, 10.0, 0.22);
        } else if (id === "theta") {
            addBinaural(150, 6.0, 0.22);
        } else if (id === "delta") {
            addBinaural(128, 4.0, 0.22);
        } else if (id === "cloud432") {
            addSine(108.0, 0.14, 0, 0.045, 0.02);
            addSine(216.0, 0.12, -0.35, 0.06, 0.018);
            addSine(432.0, 0.065, 0.35, 0.052, 0.012);
        } else if (id === "bowl") {
            const bowlFilter = c.createBiquadFilter();
            bowlFilter.type = "lowpass";
            bowlFilter.frequency.value = 950;
            bowlFilter.Q.value = 0.5;
            bowlFilter.connect(layerGain);
            nodes.push(bowlFilter);

            const strikeDistantBowl = () => {
                const t0 = c.currentTime;
                [[174, 0.24, 9.5], [348.4, 0.065, 7.2]].forEach(([f, pk, dur]) => {
                    const osc = c.createOscillator();
                    const g = c.createGain();
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(f, t0);
                    g.gain.setValueAtTime(0.0001, t0);
                    g.gain.linearRampToValueAtTime(pk, t0 + 0.28);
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
                stopTile(otherId, 1.5, true);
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
        layer.gainNode.gain.setTargetAtTime(toPerceptualGain(v), now, smoothSec || 0.12);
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

    function applyMix(layersObj, presetId, crossfadeSec) {
        const cf = crossfadeSec != null ? crossfadeSec : 3.5;
        if (!layersObj || typeof layersObj !== "object") {
            clearAll(cf);
            return;
        }

        stopCompetingAudio();
        isPaused = false;
        fadeMultiplier = 1.0;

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

        Array.from(activeLayers.keys()).forEach((id) => {
            if (!Object.prototype.hasOwnProperty.call(cleanLayers, id)) {
                stopTile(id, cf, true);
            }
        });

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
