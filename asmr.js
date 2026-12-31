// ==========================================
// FOCUSFLOW SLEEP SPACE — ADVANCED ASMR PLAYER (asmr.js — v68)
// Pure 100% Original Volume (1.0 Unity Gain • Zero Mixers • Zero Volume Sliders)
// Auto Full-Screen Distraction-Free Player with 5s Idle Control Dimming
// High Tingles Pure-Original Vault (9 Flagship Tracks in asmr/) — Future-Proof Array
// Classic Triggers (11 Tracks in sleep-asmr/) with Personal ASMR Intelligence & Smart Flow
// Track-Specific Reactive 60fps Canvas Visualizers (Read-Only AnalyserNode)
// ==========================================
(function () {
    if (window.FocusFlowASMR && window.FocusFlowASMR.__v68) return;

    // ------------------------------------------
    // 1. HIGH TINGLES PURE-ORIGINAL VAULT (asmr/)
    // Add future flagship tracks by appending one object here.
    // ------------------------------------------
    const HIGH_TINGLES_TRACKS = [
        {
            id: "ht_brain_massage",
            name: "Brain Massage",
            section: "high_tingles",
            cat: "Deep Tingles",
            tag: "Pure Original • Deep Relief",
            dur: "20:00",
            icon: "✦",
            viz: "massage",
            file: "asmr/brain_massasge.mp3"
        },
        {
            id: "ht_brain_simulations",
            name: "Brain Simulations",
            section: "high_tingles",
            cat: "Neural Tingles",
            tag: "Pure Original • Intensive",
            dur: "22:42",
            icon: "✧",
            viz: "synapse",
            file: "asmr/brain_simulations.mp3"
        },
        {
            id: "ht_super_mix",
            name: "Super Mix High Tingles",
            section: "high_tingles",
            cat: "Multi-Trigger",
            tag: "Pure Original • Best-of-Best",
            dur: "11:33",
            icon: "★",
            viz: "aurora",
            file: "asmr/super_mix_high_tingles.mp3"
        },
        {
            id: "ht_melting_tapping",
            name: "Melting Tapping",
            section: "high_tingles",
            cat: "Tapping",
            tag: "Pure Original • Hypnotic",
            dur: "08:48",
            icon: "◎",
            viz: "ripples",
            file: "asmr/melting_tapping.mp3"
        },
        {
            id: "ht_high_detailed_scratching",
            name: "High Detailed Scratching",
            section: "high_tingles",
            cat: "Scratching",
            tag: "Pure Original • Crisp Detail",
            dur: "04:35",
            icon: "❖",
            viz: "scratch_detail",
            file: "asmr/high_detailed_scratching.mp3"
        },
        {
            id: "ht_cozy_scratching",
            name: "Cozy Scratching",
            section: "high_tingles",
            cat: "Scratching",
            tag: "Pure Original • Warm Cozy",
            dur: "02:31",
            icon: "✦",
            viz: "scratch",
            file: "asmr/cozy_scratching.mp3"
        },
        {
            id: "ht_rock_salts",
            name: "Rock Salts",
            section: "high_tingles",
            cat: "Crisp Crunch",
            tag: "Pure Original • Crystal",
            dur: "03:05",
            icon: "◈",
            viz: "crystals",
            file: "asmr/rock_salts.mp3"
        },
        {
            id: "ht_mouth_clicking",
            name: "Tktktk Clicking & Shooooop",
            section: "high_tingles",
            cat: "Mouth Sounds",
            tag: "Pure Original • Binaural",
            dur: "21:24",
            icon: "☽",
            viz: "mouth_waves",
            file: "asmr/mouth_Sounds_Tktktk_Clicking_Shooooop.mp3"
        },
        {
            id: "ht_relaxing_sleepy",
            name: "Relaxing Sleepy Tingly Triggers",
            section: "high_tingles",
            cat: "Sleep Triggers",
            tag: "Pure Original • Deep Sleep",
            dur: "16:00",
            icon: "⋆",
            viz: "bokeh",
            file: "asmr/relaxing_Sleepy_Tingly_Triggers.mp3"
        }
    ];

    // ------------------------------------------
    // 2. CLASSIC TRIGGERS LIBRARY (sleep-asmr/)
    // ------------------------------------------
    const CLASSIC_TRACKS = [
        { id: "brushing",       name: "Binaural Brushing",  section: "classic", cat: "Brushing & Foam",   icon: "✦", viz: "ribbons",     file: "sleep-asmr/asmr-binaural-brushing.mp3" },
        { id: "foam",           name: "Sensory Foam",       section: "classic", cat: "Brushing & Foam",   icon: "☁", viz: "bokeh",       file: "sleep-asmr/asmr-sensory-foam.mp3" },
        { id: "paper",          name: "Crumpling Paper",    section: "classic", cat: "Brushing & Foam",   icon: "✧", viz: "crystals",    file: "sleep-asmr/asmr-crumpling-paper.mp3" },
        { id: "ribbon",         name: "Ribbon Box Tapping", section: "classic", cat: "Tapping & Tactile", icon: "⋆", viz: "ripples",     file: "sleep-asmr/asmr-ribbon-box-tapping.mp3" },
        { id: "plastic",        name: "Plastic Tapping",    section: "classic", cat: "Tapping & Tactile", icon: "✦", viz: "ripples",     file: "sleep-asmr/asmr-plastic-tapping.mp3" },
        { id: "container",      name: "Plastic Container",  section: "classic", cat: "Tapping & Tactile", icon: "✧", viz: "ripples",     file: "sleep-asmr/asmr-plastic-container-tapping.mp3" },
        { id: "buttons",        name: "Touching Buttons",   section: "classic", cat: "Tapping & Tactile", icon: "⋆", viz: "synapse",     file: "sleep-asmr/asmr-touching-buttons.mp3" },
        { id: "loud_tap",       name: "Deep Wood & Taps",   section: "classic", cat: "Tapping & Tactile", icon: "✦", viz: "ripples",     file: "sleep-asmr/asmr-loud-tapping.mp3" },
        { id: "delicate_mouth", name: "Delicate Wet Mouth", section: "classic", cat: "Soft Mouth Sounds", icon: "☽", viz: "mouth_waves", file: "sleep-asmr/asmr-delicate-wet-mouth-sounds.mp3" },
        { id: "marshmallow",    name: "Marshmallow Mouth",  section: "classic", cat: "Soft Mouth Sounds", icon: "☽", viz: "mouth_waves", file: "sleep-asmr/asmr-marshmallow-mouth-sounds.mp3" },
        { id: "normal_mouth",   name: "Gentle Wet Mouth",   section: "classic", cat: "Soft Mouth Sounds", icon: "☽", viz: "mouth_waves", file: "sleep-asmr/asmr-normal-wet-mouth-sounds.mp3" }
    ];

    const ALL_TRACKS = HIGH_TINGLES_TRACKS.concat(CLASSIC_TRACKS);
    const TRACK_MAP = {};
    ALL_TRACKS.forEach((t) => { TRACK_MAP[t.id] = t; });

    // ------------------------------------------
    // 3. PERSONAL ASMR INTELLIGENCE (100% OFFLINE LOCAL STATE)
    // ------------------------------------------
    const INTEL_KEY = "ff_asmr_intel_v1";

    function loadIntel() {
        try {
            const raw = JSON.parse(localStorage.getItem(INTEL_KEY) || "{}");
            return {
                favs: Array.isArray(raw.favs) ? raw.favs : [],
                scores: raw.scores && typeof raw.scores === "object" ? raw.scores : {},
                recent: Array.isArray(raw.recent) ? raw.recent : []
            };
        } catch (e) {
            return { favs: [], scores: {}, recent: [] };
        }
    }

    let intel = loadIntel();

    function saveIntel() {
        try { localStorage.setItem(INTEL_KEY, JSON.stringify(intel)); } catch (e) {}
    }

    function isFav(id) {
        return intel.favs.includes(id);
    }

    function toggleFav(id) {
        if (!id) return false;
        if (intel.favs.includes(id)) {
            intel.favs = intel.favs.filter((x) => x !== id);
            intel.scores[id] = Math.max(-5, (intel.scores[id] || 0) - 2);
        } else {
            intel.favs.push(id);
            intel.scores[id] = (intel.scores[id] || 0) + 4;
        }
        saveIntel();
        renderAllUI();
        return isFav(id);
    }

    function recordListenOutcome(trackId, playedSec, totalDur) {
        if (!trackId || playedSec < 2) return;
        const prev = intel.scores[trackId] || 0;
        if ((totalDur > 0 && playedSec / totalDur >= 0.6) || playedSec >= 120) {
            intel.scores[trackId] = Math.min(30, prev + 2);
        } else if (playedSec < 15 && totalDur > 30) {
            intel.scores[trackId] = Math.max(-8, prev - 1);
        }
        intel.recent = [trackId].concat(intel.recent.filter((x) => x !== trackId)).slice(0, 8);
        saveIntel();
    }

    function getTodayStudyMins() {
        try {
            const d = new Date();
            const tk = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
            const logs = JSON.parse(localStorage.getItem("ff_history") || "[]");
            return logs.reduce((sum, x) => sum + (x && x.date === tk ? (Number(x.minutes) || 0) : 0), 0);
        } catch (e) {
            return 0;
        }
    }

    function getTonightRecommendation() {
        const hr = new Date().getHours();
        const studyMins = getTodayStudyMins();
        const isDeepNight = hr >= 23 || hr < 5;

        // Heavy study day decompression pick
        if (studyMins >= 240) {
            return {
                track: TRACK_MAP["ht_brain_massage"],
                reason: `Heavy Study Decompression (${Math.round(studyMins / 60)}h studied today)`
            };
        }

        // Highest-scored favorite if user has trained intelligence
        const rankedFavs = intel.favs
            .map((id) => TRACK_MAP[id])
            .filter(Boolean)
            .sort((a, b) => (intel.scores[b.id] || 0) - (intel.scores[a.id] || 0));
        if (rankedFavs.length) {
            return {
                track: rankedFavs[0],
                reason: isDeepNight ? "Your Deep-Night Favorite" : "Top Tingle Match for You"
            };
        }

        // Time-of-night smart default
        if (isDeepNight) {
            return {
                track: TRACK_MAP["ht_relaxing_sleepy"],
                reason: "Late-Night Deep Sleep Pick"
            };
        }
        return {
            track: TRACK_MAP["ht_super_mix"],
            reason: "Evening Tingle Unwind Pick"
        };
    }

    function pickNextSmartClassic(currentTrack) {
        const curId = currentTrack ? currentTrack.id : "";
        const curCat = currentTrack ? currentTrack.cat : "";
        const hr = new Date().getHours();
        const isDeepNight = hr >= 23 || hr < 5;

        // Prefer a different category to prevent tingle immunity
        let pool = CLASSIC_TRACKS.filter((t) => t.id !== curId && t.cat !== curCat);
        if (!pool.length) pool = CLASSIC_TRACKS.filter((t) => t.id !== curId);

        pool.sort((a, b) => {
            const scoreA = (intel.scores[a.id] || 0)
                + (isFav(a.id) ? 3 : 0)
                + (isDeepNight && a.cat !== "Tapping & Tactile" ? 1.5 : 0)
                - (intel.recent.indexOf(a.id) === 0 ? 4 : 0);
            const scoreB = (intel.scores[b.id] || 0)
                + (isFav(b.id) ? 3 : 0)
                + (isDeepNight && b.cat !== "Tapping & Tactile" ? 1.5 : 0)
                - (intel.recent.indexOf(b.id) === 0 ? 4 : 0);
            return scoreB - scoreA;
        });

        // Pick from top 3 to keep nights fresh
        const top = pool.slice(0, Math.min(3, pool.length));
        return top[Math.floor(Math.random() * top.length)] || CLASSIC_TRACKS[0];
    }

    // ------------------------------------------
    // 4. PURE 100% ORIGINAL AUDIO ENGINE + READ-ONLY ANALYSER
    // ------------------------------------------
    const audioEl = new Audio();
    audioEl.preload = "auto";
    audioEl.volume = 1.0; // Strictly 100% original fidelity

    let analyserCtx = null;
    let analyserNode = null;
    let freqData = null;
    let analyserWired = false;

    function wireReadOnlyAnalyser() {
        if (analyserWired) {
            if (analyserCtx && analyserCtx.state === "suspended") {
                analyserCtx.resume().catch(() => {});
            }
            return;
        }
        try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            analyserCtx = new AC();
            const src = analyserCtx.createMediaElementSource(audioEl);
            analyserNode = analyserCtx.createAnalyser();
            analyserNode.fftSize = 128;
            analyserNode.smoothingTimeConstant = 0.84;
            // Pure unity passthrough: zero GainNode, zero DynamicsCompressor
            src.connect(analyserNode);
            analyserNode.connect(analyserCtx.destination);
            freqData = new Uint8Array(analyserNode.frequencyBinCount);
            analyserWired = true;
        } catch (e) {
            analyserWired = false;
        }
    }

    let currentTrack = null;
    let isPlaying = false;
    let loopOne = false;
    let smartFlow = true; // Active ONLY for Classic Triggers; disabled for High Tingles
    let activeFilter = "all";
    let stageOpen = false;
    let dimMode = false;
    let isScrubbing = false;
    let listenStartedAt = 0;

    let sleepEndTime = null;
    let sleepTotalMins = 0;
    let idleTimer = null;
    let clockTimer = null;

    function stopOtherAppAudio() {
        try {
            if (window.FocusFlowSleepAudio && typeof window.FocusFlowSleepAudio.clearAll === "function") {
                window.FocusFlowSleepAudio.clearAll(0.4);
            }
        } catch (e) {}
        try {
            if (window.FocusFlowAudio && typeof window.FocusFlowAudio.stop === "function") {
                window.FocusFlowAudio.stop();
            }
        } catch (e) {}
    }

    function playTrack(trackId, openFullscreenStage) {
        const next = TRACK_MAP[trackId];
        if (!next) return;

        // Record outcome of previous track
        if (currentTrack && listenStartedAt > 0) {
            const elapsed = (Date.now() - listenStartedAt) / 1000;
            recordListenOutcome(currentTrack.id, elapsed, audioEl.duration || 0);
        }

        stopOtherAppAudio();

        const isSame = currentTrack && currentTrack.id === next.id;
        currentTrack = next;

        if (!isSame) {
            audioEl.src = next.file;
            audioEl.currentTime = 0;
        }

        // Pure 1.0 original volume (sleep timer only fades in final 30s)
        audioEl.volume = getSleepFadeMultiplier();
        wireReadOnlyAnalyser();

        audioEl.play().then(() => {
            isPlaying = true;
            listenStartedAt = Date.now();
            if (openFullscreenStage !== false) openStage();
            else renderAllUI();
            resetIdleTimer();
        }).catch(() => {
            isPlaying = false;
            if (openFullscreenStage !== false) openStage();
            else renderAllUI();
        });

        renderAllUI();
    }

    function togglePlayPause() {
        if (!currentTrack) {
            const rec = getTonightRecommendation();
            playTrack(rec.track.id, true);
            return;
        }
        if (audioEl.paused) {
            stopOtherAppAudio();
            wireReadOnlyAnalyser();
            audioEl.volume = getSleepFadeMultiplier();
            audioEl.play().then(() => {
                isPlaying = true;
                listenStartedAt = Date.now();
                resetIdleTimer();
                renderAllUI();
            }).catch(() => {});
        } else {
            audioEl.pause();
            isPlaying = false;
            clearIdleTimer();
            renderAllUI();
        }
    }

    function stopAll() {
        if (currentTrack && listenStartedAt > 0) {
            const elapsed = (Date.now() - listenStartedAt) / 1000;
            recordListenOutcome(currentTrack.id, elapsed, audioEl.duration || 0);
            listenStartedAt = 0;
        }
        audioEl.pause();
        try { audioEl.currentTime = 0; } catch (e) {}
        isPlaying = false;
        currentTrack = null;
        sleepEndTime = null;
        sleepTotalMins = 0;
        clearIdleTimer();
        closeStage();
        renderAllUI();
    }

    function stepTrack(delta) {
        if (!currentTrack) {
            playTrack(HIGH_TINGLES_TRACKS[0].id, true);
            return;
        }

        // High Tingles Vault: Strictly sequential pure original, zero smart mix
        if (currentTrack.section === "high_tingles") {
            const idx = HIGH_TINGLES_TRACKS.findIndex((t) => t.id === currentTrack.id);
            const nextIdx = (idx + delta + HIGH_TINGLES_TRACKS.length) % HIGH_TINGLES_TRACKS.length;
            playTrack(HIGH_TINGLES_TRACKS[nextIdx].id, stageOpen);
            return;
        }

        // Classic Triggers: Smart Flow anti-tingle-immunity when moving forward
        if (delta > 0 && smartFlow) {
            const nextSmart = pickNextSmartClassic(currentTrack);
            playTrack(nextSmart.id, stageOpen);
            return;
        }

        const idx = CLASSIC_TRACKS.findIndex((t) => t.id === currentTrack.id);
        const nextIdx = (idx + delta + CLASSIC_TRACKS.length) % CLASSIC_TRACKS.length;
        playTrack(CLASSIC_TRACKS[nextIdx].id, stageOpen);
    }

    function getSleepFadeMultiplier() {
        if (!sleepEndTime) return 1.0;
        const remMs = sleepEndTime - Date.now();
        if (remMs <= 0) return 0;
        if (remMs < 30000) return Math.max(0, remMs / 30000);
        return 1.0;
    }

    function setSleepTimer(mins) {
        const m = parseInt(mins, 10) || 0;
        if (m <= 0) {
            sleepEndTime = null;
            sleepTotalMins = 0;
            audioEl.volume = 1.0;
        } else {
            sleepTotalMins = m;
            sleepEndTime = Date.now() + m * 60000;
        }
        renderAllUI();
    }

    audioEl.addEventListener("ended", () => {
        if (!currentTrack) return;
        recordListenOutcome(currentTrack.id, audioEl.duration || 180, audioEl.duration || 180);
        listenStartedAt = 0;

        if (loopOne) {
            intel.scores[currentTrack.id] = Math.min(30, (intel.scores[currentTrack.id] || 0) + 1);
            saveIntel();
            audioEl.currentTime = 0;
            audioEl.volume = getSleepFadeMultiplier();
            audioEl.play().catch(() => {});
            listenStartedAt = Date.now();
            return;
        }
        stepTrack(1);
    });

    audioEl.addEventListener("timeupdate", () => {
        if (sleepEndTime) {
            const mult = getSleepFadeMultiplier();
            if (mult <= 0) {
                stopAll();
                return;
            }
            audioEl.volume = mult;
        } else if (audioEl.volume !== 1.0) {
            audioEl.volume = 1.0;
        }
        updateScrubUI();
    });

    audioEl.addEventListener("loadedmetadata", updateScrubUI);

    // ------------------------------------------
    // 5. FULL-SCREEN STAGE, AUTO-IDLE CHROME & OLED DIM
    // ------------------------------------------
    function clearIdleTimer() {
        if (idleTimer) {
            clearTimeout(idleTimer);
            idleTimer = null;
        }
        document.getElementById("asmr-player-chrome")?.classList.remove("is-idle");
    }

    function resetIdleTimer() {
        clearIdleTimer();
        if (!stageOpen || !isPlaying || dimMode) return;
        idleTimer = setTimeout(() => {
            if (stageOpen && isPlaying && !dimMode && !isScrubbing) {
                document.getElementById("asmr-player-chrome")?.classList.add("is-idle");
            }
        }, 5000);
    }

    function openStage() {
        const overlay = document.getElementById("asmr-player-overlay");
        if (!overlay) return;
        stageOpen = true;
        dimMode = false;
        overlay.classList.remove("hidden", "is-dimmed");
        document.getElementById("asmr-dim-overlay")?.classList.add("hidden");
        document.body.classList.add("asmr-stage-open");
        renderAllUI();
        startVisualLoop();
        resetIdleTimer();
    }

    function closeStage() {
        const overlay = document.getElementById("asmr-player-overlay");
        if (!overlay) return;
        stageOpen = false;
        dimMode = false;
        clearIdleTimer();
        overlay.classList.add("hidden");
        overlay.classList.remove("is-dimmed");
        document.getElementById("asmr-dim-overlay")?.classList.add("hidden");
        document.body.classList.remove("asmr-stage-open");
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        }
        renderAllUI();
    }

    function toggleDimMode(forceVal) {
        const overlay = document.getElementById("asmr-player-overlay");
        if (!overlay || !stageOpen) return;
        dimMode = forceVal !== undefined ? Boolean(forceVal) : !dimMode;
        overlay.classList.toggle("is-dimmed", dimMode);
        document.getElementById("asmr-dim-overlay")?.classList.toggle("hidden", !dimMode);
        if (dimMode) clearIdleTimer();
        else resetIdleTimer();
        updateLiveClock();
    }

    // ------------------------------------------
    // 6. TRACK-SPECIFIC REACTIVE 60FPS CANVAS VISUALIZERS
    // ------------------------------------------
    const skyStars = Array.from({ length: 78 }, (_, i) => ({
        x: (i * 0.6180339887) % 1,
        y: (i * 0.3819660113) % 0.92,
        r: i % 6 === 0 ? 1.8 : (i % 3 === 0 ? 1.2 : 0.8),
        ph: i * 1.17,
        sp: 0.65 + (i % 5) * 0.22,
        tint: i % 5 === 0 ? "#ffe9b8" : (i % 7 === 0 ? "#a9d6ff" : "#f4f8ff")
    }));

    const bokehOrbs = Array.from({ length: 26 }, (_, i) => ({
        x: (i * 0.371) % 1,
        y: (i * 0.719) % 1,
        r: 14 + (i % 5) * 10,
        sp: 0.012 + (i % 4) * 0.005,
        ph: i * 0.85,
        hue: i % 2 === 0 ? "rgba(255, 224, 152," : "rgba(138, 186, 255,"
    }));

    const ripples = [];
    let lastRippleTs = 0;
    let vizRaf = null;
    let vizStartTs = 0;

    function getAudioEnergy() {
        if (analyserWired && analyserNode && freqData && isPlaying) {
            analyserNode.getByteFrequencyData(freqData);
            let low = 0, mid = 0, high = 0;
            const n = freqData.length;
            const t1 = Math.floor(n * 0.25);
            const t2 = Math.floor(n * 0.65);
            for (let i = 0; i < n; i++) {
                const v = freqData[i] / 255;
                if (i < t1) low += v;
                else if (i < t2) mid += v;
                else high += v;
            }
            const l = low / Math.max(1, t1);
            const m = mid / Math.max(1, t2 - t1);
            const h = high / Math.max(1, n - t2);
            const total = l * 0.4 + m * 0.35 + h * 0.25;
            if (total > 0.01) return { low: l, mid: m, high: h, total };
        }
        // Smooth organic fallback when paused or audio stream has silent pauses
        const s = performance.now() / 1000;
        const base = isPlaying ? 0.28 : 0.08;
        return {
            low: base + Math.sin(s * 1.4) * 0.1,
            mid: base + Math.cos(s * 1.9) * 0.1,
            high: base + Math.sin(s * 2.7) * 0.1,
            total: base + Math.sin(s * 1.6) * 0.08
        };
    }

    function drawHeroSky(canvas, t) {
        const ctx = canvas.getContext("2d");
        const dpr = Math.min(1.75, window.devicePixelRatio || 1);
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(200, Math.round(rect.width * dpr));
        const h = Math.max(140, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
        }
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "#040711");
        sky.addColorStop(0.55, "#091124");
        sky.addColorStop(1, "#101b36");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 46; i++) {
            const s = skyStars[i];
            ctx.fillStyle = s.tint;
            ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(t * s.sp + s.ph));
            ctx.beginPath();
            ctx.arc(s.x * w, s.y * h, s.r * dpr, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function drawTrackVisualizer(canvas, t) {
        const ctx = canvas.getContext("2d");
        const dpr = Math.min(1.75, window.devicePixelRatio || 1);
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(240, Math.round(rect.width * dpr));
        const h = Math.max(240, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
        }

        const energy = getAudioEnergy();
        const mode = currentTrack ? currentTrack.viz : "aurora";
        const cx = w * 0.5;
        const cy = h * 0.44;

        // Deep OLED backdrop
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#03050d");
        bg.addColorStop(0.55, "#070e20");
        bg.addColorStop(1, "#040712");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Subtle starfield base in all modes
        for (let i = 0; i < skyStars.length; i++) {
            const s = skyStars[i];
            ctx.fillStyle = s.tint;
            ctx.globalAlpha = (0.14 + 0.45 * Math.abs(Math.sin(t * s.sp + s.ph))) * (dimMode ? 0.35 : 1);
            ctx.beginPath();
            ctx.arc(s.x * w, s.y * h, s.r * dpr, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (dimMode) return;

        if (mode === "massage") {
            // Concentric velvet warmth waves expanding softly from center
            for (let i = 0; i < 6; i++) {
                const cyc = (t * 0.16 + i / 6) % 1;
                const rad = (24 + cyc * Math.min(w, h) * 0.46) * (1 + energy.low * 0.16);
                const alpha = Math.sin(cyc * Math.PI) * (0.34 + energy.total * 0.32);
                ctx.strokeStyle = i % 2 === 0 ? `rgba(255, 214, 138, ${alpha.toFixed(3)})` : `rgba(182, 148, 255, ${alpha.toFixed(3)})`;
                ctx.lineWidth = (2.5 + energy.low * 3.5) * dpr;
                ctx.beginPath();
                ctx.arc(cx, cy, rad, 0, Math.PI * 2);
                ctx.stroke();
            }
        } else if (mode === "synapse") {
            // Neural constellation nodes gently pulsing & linking
            const nodes = [];
            for (let i = 0; i < 20; i++) {
                const ang = (i / 20) * Math.PI * 2 + t * 0.14;
                const dist = Math.min(w, h) * (0.14 + (i % 4) * 0.085);
                const nx = cx + Math.cos(ang + Math.sin(t * 0.6 + i) * 0.25) * dist;
                const ny = cy + Math.sin(ang + Math.cos(t * 0.5 + i) * 0.25) * dist * 0.78;
                nodes.push({ x: nx, y: ny });
            }
            ctx.lineWidth = 1.1 * dpr;
            for (let i = 0; i < nodes.length; i++) {
                const next = nodes[(i + 3) % nodes.length];
                ctx.strokeStyle = `rgba(126, 214, 255, ${(0.12 + energy.high * 0.32).toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(nodes[i].x, nodes[i].y);
                ctx.lineTo(next.x, next.y);
                ctx.stroke();
                ctx.fillStyle = i % 3 === 0 ? "#ffe8a3" : "#8dd8ff";
                ctx.beginPath();
                ctx.arc(nodes[i].x, nodes[i].y, (2.4 + energy.mid * 3.4) * dpr, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (mode === "scratch" || mode === "scratch_detail") {
            // Shimmering fine warm amber threads reacting to scratch transients
            const count = mode === "scratch_detail" ? 36 : 22;
            for (let i = 0; i < count; i++) {
                const x = (w * 0.1) + (i / (count - 1)) * (w * 0.8);
                const wave = Math.sin(t * 2.4 + i * 0.65) * 18 * dpr;
                const amp = (40 + energy.high * 140 + (i % 3) * 18) * dpr;
                const grad = ctx.createLinearGradient(x, cy - amp, x, cy + amp);
                grad.addColorStop(0, "rgba(255, 206, 122, 0)");
                grad.addColorStop(0.5, mode === "scratch_detail" ? "rgba(255, 232, 168, 0.58)" : "rgba(240, 178, 96, 0.48)");
                grad.addColorStop(1, "rgba(255, 206, 122, 0)");
                ctx.strokeStyle = grad;
                ctx.lineWidth = (mode === "scratch_detail" ? 1.3 : 2.1) * dpr;
                ctx.beginPath();
                ctx.moveTo(x + wave * 0.3, cy - amp);
                ctx.quadraticCurveTo(x + wave, cy, x - wave * 0.3, cy + amp);
                ctx.stroke();
            }
        } else if (mode === "ripples") {
            // Liquid concentric water-tap ripples
            if (isPlaying && (t - lastRippleTs > 0.65 || (energy.mid > 0.32 && t - lastRippleTs > 0.28))) {
                lastRippleTs = t;
                ripples.push({
                    x: cx + (Math.random() - 0.5) * w * 0.45,
                    y: cy + (Math.random() - 0.5) * h * 0.28,
                    born: t,
                    col: ripples.length % 2 === 0 ? "138, 212, 255" : "255, 224, 152"
                });
                if (ripples.length > 14) ripples.shift();
            }
            for (let i = ripples.length - 1; i >= 0; i--) {
                const rp = ripples[i];
                const age = t - rp.born;
                if (age > 3.2) {
                    ripples.splice(i, 1);
                    continue;
                }
                const f = age / 3.2;
                ctx.strokeStyle = `rgba(${rp.col}, ${((1 - f) * 0.62).toFixed(3)})`;
                ctx.lineWidth = (2.2 * (1 - f * 0.5)) * dpr;
                ctx.beginPath();
                ctx.arc(rp.x, rp.y, (10 + f * Math.min(w, h) * 0.34), 0, Math.PI * 2);
                ctx.stroke();
            }
        } else if (mode === "mouth_waves") {
            // Rhythmic midnight-violet & rose breathing sine waves
            for (let b = 0; b < 4; b++) {
                ctx.beginPath();
                const baseA = (22 + b * 12 + energy.mid * 55) * dpr;
                for (let x = 0; x <= w; x += 8 * dpr) {
                    const y = cy + Math.sin(x * 0.008 / dpr + t * (1.2 + b * 0.28) + b) * baseA * Math.sin((x / w) * Math.PI);
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.strokeStyle = b % 2 === 0 ? "rgba(186, 134, 255, 0.44)" : "rgba(255, 178, 214, 0.34)";
                ctx.lineWidth = (2.2 - b * 0.3) * dpr;
                ctx.stroke();
            }
        } else if (mode === "crystals") {
            // Soft crystalline salt sparkles pulsing on high-frequency crunches
            for (let i = 0; i < 34; i++) {
                const sx = ((i * 0.317 + Math.sin(t * 0.2 + i) * 0.02) % 1 + 1) % 1 * w;
                const sy = ((i * 0.523 - t * 0.014) % 1 + 1) % 1 * (h * 0.78);
                const pulse = 0.25 + 0.75 * Math.abs(Math.sin(t * (1.6 + (i % 4) * 0.5) + i));
                const sz = (3 + energy.high * 9) * pulse * dpr;
                ctx.strokeStyle = `rgba(255, 244, 214, ${(pulse * 0.75).toFixed(3)})`;
                ctx.lineWidth = 1.4 * dpr;
                ctx.beginPath();
                ctx.moveTo(sx - sz, sy); ctx.lineTo(sx + sz, sy);
                ctx.moveTo(sx, sy - sz); ctx.lineTo(sx, sy + sz);
                ctx.stroke();
            }
        } else if (mode === "bokeh") {
            // Warm dreamy bokeh orbs gently floating upward
            bokehOrbs.forEach((o) => {
                const py = ((o.y - t * o.sp) % 1 + 1) % 1 * (h * 0.85);
                const px = o.x * w + Math.sin(t * 0.55 + o.ph) * 18 * dpr;
                const r = o.r * (0.88 + energy.low * 0.38) * dpr;
                const a = 0.12 + 0.18 * Math.abs(Math.sin(t * 0.9 + o.ph));
                const g = ctx.createRadialGradient(px, py, 0, px, py, r);
                g.addColorStop(0, `${o.hue} ${(a * 1.4).toFixed(3)})`);
                g.addColorStop(1, `${o.hue} 0)`);
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(px, py, r, 0, Math.PI * 2);
                ctx.fill();
            });
        } else if (mode === "ribbons") {
            // Luminous silky brush strokes sweeping left-to-right
            for (let r = 0; r < 5; r++) {
                ctx.beginPath();
                const yBase = cy + (r - 2) * 28 * dpr;
                for (let x = 0; x <= w; x += 10 * dpr) {
                    const y = yBase + Math.sin(x * 0.006 / dpr + t * 1.3 + r * 0.9) * (24 + energy.mid * 36) * dpr;
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.strokeStyle = `rgba(170, 224, 255, ${(0.22 + energy.total * 0.28).toFixed(3)})`;
                ctx.lineWidth = (3.5 - r * 0.4) * dpr;
                ctx.stroke();
            }
        } else {
            // Aurora: shifting midnight indigo, emerald & warm gold curtains
            const bands = [
                { col: "rgba(78, 196, 160, 0.24)", off: 0, sp: 0.7 },
                { col: "rgba(130, 162, 255, 0.26)", off: 2.1, sp: 0.9 },
                { col: "rgba(255, 214, 128, 0.20)", off: 4.2, sp: 0.55 }
            ];
            bands.forEach((b) => {
                ctx.beginPath();
                ctx.moveTo(0, h * 0.75);
                for (let x = 0; x <= w; x += 14 * dpr) {
                    const y = cy + Math.sin(x * 0.005 / dpr + t * b.sp + b.off) * (44 + energy.total * 58) * dpr;
                    ctx.lineTo(x, y);
                }
                ctx.lineTo(w, h * 0.85);
                ctx.closePath();
                ctx.fillStyle = b.col;
                ctx.fill();
            });
        }
    }

    function startVisualLoop() {
        if (vizRaf) return;
        const heroCanvas = document.getElementById("asmr-entry-canvas");
        const stageCanvas = document.getElementById("asmr-viz-canvas");
        if (!heroCanvas && !stageCanvas) return;

        vizStartTs = performance.now();
        function frame(now) {
            if (document.hidden) {
                vizRaf = null;
                return;
            }
            const t = (now - vizStartTs) / 1000;
            if (stageOpen && stageCanvas) {
                drawTrackVisualizer(stageCanvas, t);
            } else if (heroCanvas) {
                drawHeroSky(heroCanvas, t);
            }
            vizRaf = requestAnimationFrame(frame);
        }
        vizRaf = requestAnimationFrame(frame);
    }

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) startVisualLoop();
    });

    // ------------------------------------------
    // 7. UI RENDERING
    // ------------------------------------------
    function esc(str) {
        return String(str || "")
            .replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function fmtTime(sec) {
        if (!sec || !isFinite(sec) || sec < 0) return "00:00";
        const s = Math.floor(sec);
        const m = Math.floor(s / 60);
        const r = s % 60;
        return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    }

    function updateScrubUI() {
        if (isScrubbing) return;
        const bar = document.getElementById("asmr-scrub-bar");
        const curEl = document.getElementById("asmr-time-cur");
        const durEl = document.getElementById("asmr-time-dur");
        const cur = audioEl.currentTime || 0;
        const dur = audioEl.duration || 0;
        if (curEl) curEl.textContent = fmtTime(cur);
        if (durEl) durEl.textContent = dur > 0 ? fmtTime(dur) : (currentTrack && currentTrack.dur ? currentTrack.dur : "00:00");
        if (bar) bar.value = dur > 0 ? String(Math.round((cur / dur) * 1000)) : "0";
    }

    function updateLiveClock() {
        const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        const clockEl = document.getElementById("asmr-stage-clock");
        const dimClock = document.getElementById("asmr-dim-clock");
        if (clockEl) clockEl.textContent = nowStr;
        if (dimClock) dimClock.textContent = nowStr;

        const timerPill = document.getElementById("asmr-timer-pill");
        const dimTimer = document.getElementById("asmr-dim-timer");
        const dimTrack = document.getElementById("asmr-dim-track");
        if (dimTrack) dimTrack.textContent = currentTrack ? currentTrack.name : "Sleep Space";

        if (sleepEndTime) {
            const remSec = Math.max(0, Math.ceil((sleepEndTime - Date.now()) / 1000));
            const remStr = `Sleep in ${fmtTime(remSec)}`;
            if (timerPill) {
                timerPill.textContent = remStr;
                timerPill.classList.remove("hidden");
            }
            if (dimTimer) dimTimer.textContent = remStr;
        } else {
            if (timerPill) timerPill.classList.add("hidden");
            if (dimTimer) dimTimer.textContent = currentTrack && currentTrack.section === "high_tingles" ? "High Tingles • Pure Original" : "ASMR Playing";
        }
    }

    function renderVaultGrid() {
        const grid = document.getElementById("asmr-high-tingles-grid");
        const countEl = document.getElementById("asmr-vault-count");
        if (countEl) countEl.textContent = `${HIGH_TINGLES_TRACKS.length} TRACKS • NO MIX`;
        if (!grid) return;

        grid.innerHTML = "";
        HIGH_TINGLES_TRACKS.forEach((t) => {
            const active = Boolean(currentTrack && currentTrack.id === t.id);
            const card = document.createElement("button");
            card.type = "button";
            card.className = `asmr-vault-card${active ? " is-playing" : ""}`;
            card.setAttribute("data-no-tap-sfx", "1");
            card.innerHTML = `
                <div class="asmr-vault-top">
                    <span class="asmr-vault-ico" aria-hidden="true">${t.icon}</span>
                    <span class="asmr-vault-dur">${esc(t.dur)}</span>
                </div>
                <div class="asmr-vault-name">${esc(t.name)}${isFav(t.id) ? " ♥" : ""}</div>
                <div class="asmr-vault-foot">
                    <span class="asmr-vault-tag">${esc(t.cat)}</span>
                    <span class="asmr-play-badge">${active && isPlaying ? "PLAYING" : "▶ PURE"}</span>
                </div>
            `;
            card.addEventListener("click", () => playTrack(t.id, true));
            grid.appendChild(card);
        });
    }

    function renderClassicList() {
        const list = document.getElementById("asmr-classic-list");
        if (!list) return;

        let items = CLASSIC_TRACKS.slice();
        if (activeFilter === "favorites") {
            items = ALL_TRACKS.filter((t) => isFav(t.id));
        } else if (activeFilter !== "all") {
            items = CLASSIC_TRACKS.filter((t) => t.cat === activeFilter);
        }

        if (!items.length) {
            list.innerHTML = `<p class="asmr-sec-note">No favorite tracks yet. Tap ♡ inside the player to save your best triggers.</p>`;
            return;
        }

        list.innerHTML = "";
        items.forEach((t) => {
            const active = Boolean(currentTrack && currentTrack.id === t.id);
            const row = document.createElement("button");
            row.type = "button";
            row.className = `asmr-track-row${active ? " is-playing" : ""}`;
            row.setAttribute("data-no-tap-sfx", "1");
            row.innerHTML = `
                <span class="asmr-row-ico" aria-hidden="true">${t.icon}</span>
                <span class="asmr-row-body">
                    <span class="asmr-row-name">${esc(t.name)}</span>
                    <span class="asmr-row-meta">${esc(t.cat)}${t.section === "high_tingles" ? " • Pure Original" : ""}</span>
                </span>
                ${isFav(t.id) ? `<span class="asmr-row-fav" aria-hidden="true">♥</span>` : ""}
            `;
            row.addEventListener("click", () => playTrack(t.id, true));
            list.appendChild(row);
        });
    }

    function renderPlayerDeck() {
        const secPill = document.getElementById("asmr-player-section-pill");
        const intelPill = document.getElementById("asmr-player-intel-pill");
        const titleEl = document.getElementById("asmr-player-title");
        const subEl = document.getElementById("asmr-player-sub");
        const playBtn = document.getElementById("btn-player-play");
        const favBtn = document.getElementById("btn-player-fav");
        const loopBtn = document.getElementById("btn-player-loop");
        const smartBtn = document.getElementById("btn-player-smartflow");
        const vizBadge = document.getElementById("asmr-viz-badge");

        if (currentTrack) {
            const isHT = currentTrack.section === "high_tingles";
            if (secPill) secPill.textContent = isHT ? "✦ HIGH TINGLES" : "★ CLASSIC TRIGGER";
            if (intelPill) intelPill.textContent = isHT ? "Pure Original • No Mix" : (smartFlow ? "Smart Flow • Anti-Immunity" : currentTrack.cat);
            if (titleEl) titleEl.textContent = currentTrack.name;
            if (subEl) subEl.textContent = isHT
                ? "100% unaltered original soundtrack — use device volume buttons."
                : `${currentTrack.cat} • 100% unaltered audio`;
            if (vizBadge) vizBadge.textContent = isHT ? "✦ PURE ORIGINAL • 100% FIDELITY" : `★ ${currentTrack.cat.toUpperCase()}`;

            if (favBtn) {
                const f = isFav(currentTrack.id);
                favBtn.textContent = f ? "♥" : "♡";
                favBtn.classList.toggle("is-active", f);
            }
            if (smartBtn) {
                smartBtn.classList.toggle("hidden", isHT);
                smartBtn.classList.toggle("is-on", smartFlow);
                smartBtn.setAttribute("aria-pressed", String(smartFlow));
                smartBtn.textContent = smartFlow ? "★ Smart Flow: ON" : "★ Smart Flow: OFF";
            }
        }

        if (playBtn) playBtn.textContent = isPlaying ? "⏸" : "▶";
        if (loopBtn) loopBtn.classList.toggle("is-active", loopOne);

        document.querySelectorAll(".asmr-sleep-btn").forEach((b) => {
            const m = parseInt(b.getAttribute("data-sleep-mins"), 10) || 0;
            b.classList.toggle("active", sleepTotalMins === m);
        });

        // Mini dock when user exits full-screen while audio is still active
        const miniDock = document.getElementById("asmr-mini-dock");
        const resumeBtn = document.getElementById("btn-asmr-resume-stage");
        const showMini = Boolean(currentTrack && !stageOpen);
        miniDock?.classList.toggle("hidden", !showMini);
        resumeBtn?.classList.toggle("hidden", !currentTrack);

        if (showMini && currentTrack) {
            const mIco = document.getElementById("asmr-mini-icon");
            const mTitle = document.getElementById("asmr-mini-title");
            const mSub = document.getElementById("asmr-mini-sub");
            const mPlay = document.getElementById("btn-mini-play");
            if (mIco) mIco.textContent = currentTrack.icon;
            if (mTitle) mTitle.textContent = currentTrack.name;
            if (mSub) mSub.textContent = isPlaying ? "Playing • Tap for full-screen visuals" : "Paused • Tap to open player";
            if (mPlay) mPlay.textContent = isPlaying ? "⏸" : "▶";
        }
    }

    function renderAllUI() {
        const rec = getTonightRecommendation();
        const banner = document.getElementById("asmr-intel-banner");
        const tonightBtn = document.getElementById("btn-asmr-tonight");
        if (banner) banner.textContent = `${rec.reason}: ${rec.track.name}`;
        if (tonightBtn) tonightBtn.textContent = `✦ Play ${rec.track.name}`;

        document.querySelectorAll(".asmr-filter-chip").forEach((c) => {
            const act = c.getAttribute("data-filter") === activeFilter;
            c.classList.toggle("active", act);
            c.setAttribute("aria-selected", String(act));
        });

        updateLiveClock();
        updateScrubUI();
        renderVaultGrid();
        renderClassicList();
        renderPlayerDeck();
    }

    // ------------------------------------------
    // 8. BOOT & EVENT WIRING
    // ------------------------------------------
    function bootSleepSpace() {
        if (!document.getElementById("asmr-library-root")) return;

        document.getElementById("btn-asmr-tonight")?.addEventListener("click", () => {
            const rec = getTonightRecommendation();
            playTrack(rec.track.id, true);
        });

        document.getElementById("btn-asmr-resume-stage")?.addEventListener("click", openStage);
        document.getElementById("btn-asmr-smart-start")?.addEventListener("click", () => {
            smartFlow = true;
            const pick = pickNextSmartClassic(null);
            playTrack(pick.id, true);
        });

        document.querySelectorAll(".asmr-filter-chip").forEach((chip) => {
            chip.addEventListener("click", () => {
                activeFilter = chip.getAttribute("data-filter") || "all";
                renderAllUI();
            });
        });

        // Mini dock controls
        document.getElementById("btn-mini-open")?.addEventListener("click", openStage);
        document.getElementById("btn-mini-play")?.addEventListener("click", togglePlayPause);
        document.getElementById("btn-mini-stop")?.addEventListener("click", stopAll);

        // Full-screen player controls
        document.getElementById("btn-player-back")?.addEventListener("click", closeStage);
        document.getElementById("btn-asmr-dim")?.addEventListener("click", () => toggleDimMode());
        document.getElementById("asmr-dim-overlay")?.addEventListener("click", () => toggleDimMode(false));

        document.getElementById("btn-asmr-fs")?.addEventListener("click", () => {
            const overlay = document.getElementById("asmr-player-overlay");
            if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
            else if (overlay && overlay.requestFullscreen) overlay.requestFullscreen().catch(() => {});
        });

        document.getElementById("btn-player-play")?.addEventListener("click", () => {
            togglePlayPause();
            resetIdleTimer();
        });
        document.getElementById("btn-player-prev")?.addEventListener("click", () => {
            stepTrack(-1);
            resetIdleTimer();
        });
        document.getElementById("btn-player-next")?.addEventListener("click", () => {
            stepTrack(1);
            resetIdleTimer();
        });
        document.getElementById("btn-player-fav")?.addEventListener("click", () => {
            if (currentTrack) toggleFav(currentTrack.id);
            resetIdleTimer();
        });
        document.getElementById("btn-player-loop")?.addEventListener("click", () => {
            loopOne = !loopOne;
            renderPlayerDeck();
            resetIdleTimer();
        });
        document.getElementById("btn-player-smartflow")?.addEventListener("click", () => {
            smartFlow = !smartFlow;
            renderPlayerDeck();
            resetIdleTimer();
        });

        document.querySelectorAll(".asmr-sleep-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                setSleepTimer(btn.getAttribute("data-sleep-mins"));
                resetIdleTimer();
            });
        });

        // Scrub bar seeking
        const scrub = document.getElementById("asmr-scrub-bar");
        if (scrub) {
            scrub.addEventListener("pointerdown", () => { isScrubbing = true; clearIdleTimer(); });
            scrub.addEventListener("input", () => {
                const dur = audioEl.duration || 0;
                const target = (Number(scrub.value) / 1000) * dur;
                const curEl = document.getElementById("asmr-time-cur");
                if (curEl && dur > 0) curEl.textContent = fmtTime(target);
            });
            scrub.addEventListener("change", () => {
                const dur = audioEl.duration || 0;
                if (dur > 0) audioEl.currentTime = (Number(scrub.value) / 1000) * dur;
                isScrubbing = false;
                resetIdleTimer();
            });
        }

        // Tap anywhere on player overlay to wake auto-dimmed controls
        const playerOverlay = document.getElementById("asmr-player-overlay");
        playerOverlay?.addEventListener("pointerdown", () => {
            if (!dimMode) resetIdleTimer();
        });

        document.addEventListener("keydown", (e) => {
            if (!stageOpen) return;
            if (e.key === "Escape") {
                if (dimMode) toggleDimMode(false);
                else closeStage();
            } else if (e.key === " ") {
                e.preventDefault();
                togglePlayPause();
            }
        });

        window.addEventListener("pagehide", () => {
            if (currentTrack && listenStartedAt > 0) {
                recordListenOutcome(currentTrack.id, (Date.now() - listenStartedAt) / 1000, audioEl.duration || 0);
            }
        });

        if (!clockTimer) clockTimer = setInterval(updateLiveClock, 1000);
        renderAllUI();
        startVisualLoop();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootSleepSpace);
    } else {
        bootSleepSpace();
    }

    // Public API (keeps full compatibility with Biku Co-Pilot & Garden Space)
    window.FocusFlowASMR = {
        __v68: true,
        open: openStage,
        close: closeStage,
        playTrack,
        stopAll,
        startJourney: () => {
            const rec = getTonightRecommendation();
            playTrack(rec.track.id, true);
        },
        prevTrigger: () => stepTrack(-1),
        nextTrigger: () => stepTrack(1),
        HIGH_TINGLES: HIGH_TINGLES_TRACKS,
        TRACKS: ALL_TRACKS
    };
})();
