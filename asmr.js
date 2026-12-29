// ==========================================
// FOCUSFLOW SLEEP SPACE ASMR ENGINE (asmr.js — v50)
// Isolated Audio Engine (Zero Conflict with sleep-audio.js)
// 11 Pixabay ASMR Tracks in sleep-asmr/ • 4 Auto-Flow Sleep Journeys
// Smooth 4s Crossfades • Prev / Next Journey Controls • 30s Sleep Fade-Out
// Living Night Sky Canvas (Stars, Crescent Moon, Shooting Stars, Firefly Dust)
// ==========================================
(function () {
    if (window.FocusFlowASMR) return;

    const ASMR_TRACKS = [
        // Group 1: Brushing & Soft Foam
        {
            id: "brushing",
            name: "Binaural Brushing",
            cat: "Brushing & Foam",
            icon: "✦",
            file: "sleep-asmr/asmr-binaural-brushing.mp3",
            defaultVol: 0.72
        },
        {
            id: "foam",
            name: "Sensory Foam",
            cat: "Brushing & Foam",
            icon: "☁",
            file: "sleep-asmr/asmr-sensory-foam.mp3",
            defaultVol: 0.65
        },
        {
            id: "paper",
            name: "Crumpling Paper",
            cat: "Brushing & Foam",
            icon: "✧",
            file: "sleep-asmr/asmr-crumpling-paper.mp3",
            defaultVol: 0.52
        },

        // Group 2: Tapping & Tactile
        {
            id: "ribbon",
            name: "Ribbon Box Tapping",
            cat: "Tapping & Tactile",
            icon: "⋆",
            file: "sleep-asmr/asmr-ribbon-box-tapping.mp3",
            defaultVol: 0.68
        },
        {
            id: "plastic",
            name: "Plastic Tapping",
            cat: "Tapping & Tactile",
            icon: "✦",
            file: "sleep-asmr/asmr-plastic-tapping.mp3",
            defaultVol: 0.64
        },
        {
            id: "container",
            name: "Plastic Container",
            cat: "Tapping & Tactile",
            icon: "✧",
            file: "sleep-asmr/asmr-plastic-container-tapping.mp3",
            defaultVol: 0.62
        },
        {
            id: "buttons",
            name: "Touching Buttons",
            cat: "Tapping & Tactile",
            icon: "⋆",
            file: "sleep-asmr/asmr-touching-buttons.mp3",
            defaultVol: 0.62
        },
        {
            id: "loud_tap",
            name: "Deep Wood & Taps",
            cat: "Tapping & Tactile",
            icon: "✦",
            file: "sleep-asmr/asmr-loud-tapping.mp3",
            defaultVol: 0.48
        },

        // Group 3: Soft Mouth & Whisper Sounds
        {
            id: "delicate_mouth",
            name: "Delicate Wet Mouth",
            cat: "Soft Mouth Sounds",
            icon: "☽",
            file: "sleep-asmr/asmr-delicate-wet-mouth-sounds.mp3",
            defaultVol: 0.56
        },
        {
            id: "marshmallow",
            name: "Marshmallow Mouth",
            cat: "Soft Mouth Sounds",
            icon: "☽",
            file: "sleep-asmr/asmr-marshmallow-mouth-sounds.mp3",
            defaultVol: 0.54
        },
        {
            id: "normal_mouth",
            name: "Gentle Wet Mouth",
            cat: "Soft Mouth Sounds",
            icon: "☽",
            file: "sleep-asmr/asmr-normal-wet-mouth-sounds.mp3",
            defaultVol: 0.54
        }
    ];

    const TRACK_MAP = {};
    ASMR_TRACKS.forEach((t) => { TRACK_MAP[t.id] = t; });

    // 4 Curated Auto-Flow Sleep Journeys (Smooth 4s crossfade between stages)
    const JOURNEYS = [
        {
            id: "tingle_drift",
            title: "Deep Tingle Drift",
            desc: "Binaural brushing into soft ribbon tapping, foam, and gentle plastic taps.",
            stepSec: 150,
            sequence: ["brushing", "ribbon", "foam", "plastic"]
        },
        {
            id: "midnight_tactile",
            title: "Midnight Tactile",
            desc: "Steady button clicks, container taps, soft paper crinkles, and rhythmic taps.",
            stepSec: 135,
            sequence: ["buttons", "container", "paper", "loud_tap"]
        },
        {
            id: "whisper_cloud",
            title: "Soft Cloud & Foam",
            desc: "Delicate mouth sounds blended smoothly into marshmallow tones and sensory foam.",
            stepSec: 120,
            sequence: ["delicate_mouth", "marshmallow", "normal_mouth", "foam"]
        },
        {
            id: "endless_night",
            title: "Endless Night Shuffle",
            desc: "Rotates calmly across all 11 ASMR triggers until your sleep timer fades out.",
            stepSec: 120,
            sequence: ["brushing", "foam", "ribbon", "delicate_mouth", "buttons", "plastic", "marshmallow", "container", "paper", "normal_mouth", "loud_tap"]
        }
    ];

    const CATEGORY_ORDER = ["Brushing & Foam", "Tapping & Tactile", "Soft Mouth Sounds"];

    // ==========================================
    // ISOLATED AUDIO POOL (SMOOTH RAMPS & 4s CROSSFADES)
    // ==========================================
    const activeChannels = new Map(); // id -> { audio, currentVol, targetVol, fadingOut, fadeStep }
    let masterVolume = 0.8;
    let sleepEndTime = null;
    let sleepTotalMins = 0;
    let activeJourney = null; // { journey, stepIdx, nextSwitchAt }
    let stageOpen = false;
    let dimMode = false;
    let activeTab = "journeys"; // "journeys" | "mixer"
    let rampTimer = null;
    let statusTimer = null;

    function clamp01(v) {
        return Math.max(0, Math.min(1, Number(v) || 0));
    }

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

    function getSleepFadeMultiplier() {
        if (!sleepEndTime) return 1;
        const remMs = sleepEndTime - Date.now();
        if (remMs <= 0) return 0;
        if (remMs < 30000) return Math.max(0, remMs / 30000);
        return 1;
    }

    function ensureRampLoop() {
        if (rampTimer) return;
        rampTimer = setInterval(() => {
            const fadeMult = getSleepFadeMultiplier();

            if (sleepEndTime && Date.now() >= sleepEndTime) {
                sleepEndTime = null;
                sleepTotalMins = 0;
                stopAll(0.4);
                renderAllUI();
                return;
            }

            if (activeJourney && Date.now() >= activeJourney.nextSwitchAt) {
                stepJourney(1);
            }

            activeChannels.forEach((ch, id) => {
                const desired = ch.fadingOut ? 0 : clamp01(ch.targetVol * masterVolume * fadeMult);
                const step = ch.fadeStep || 0.02;
                if (Math.abs(ch.currentVol - desired) <= step) {
                    ch.currentVol = desired;
                } else if (ch.currentVol < desired) {
                    ch.currentVol = Math.min(desired, ch.currentVol + step);
                } else {
                    ch.currentVol = Math.max(desired, ch.currentVol - step);
                }

                try { ch.audio.volume = clamp01(ch.currentVol); } catch (e) {}

                if (ch.fadingOut && ch.currentVol <= 0.002) {
                    try {
                        ch.audio.pause();
                        ch.audio.currentTime = 0;
                    } catch (e) {}
                    activeChannels.delete(id);
                }
            });

            if (activeChannels.size === 0 && !activeJourney && !sleepEndTime) {
                clearInterval(rampTimer);
                rampTimer = null;
            }
        }, 80);
    }

    function startTrack(trackId, customVol, fadeSec) {
        const meta = TRACK_MAP[trackId];
        if (!meta) return;
        stopOtherAppAudio();

        const targetVol = customVol != null ? clamp01(customVol) : meta.defaultVol;
        const steps = Math.max(4, Math.round((fadeSec || 2.0) * 12.5));
        const existing = activeChannels.get(trackId);

        if (existing) {
            existing.fadingOut = false;
            existing.targetVol = targetVol;
            existing.fadeStep = Math.max(0.006, targetVol / steps);
            if (existing.audio.paused) {
                existing.audio.play().catch(() => {});
            }
            ensureRampLoop();
            return;
        }

        const audio = new Audio(meta.file);
        audio.loop = true;
        audio.preload = "auto";
        audio.volume = 0;

        const ch = {
            audio,
            currentVol: 0,
            targetVol,
            fadingOut: false,
            fadeStep: Math.max(0.006, targetVol / steps)
        };
        activeChannels.set(trackId, ch);

        audio.play().catch(() => {
            activeChannels.delete(trackId);
            renderAllUI();
        });
        ensureRampLoop();
    }

    function stopTrack(trackId, fadeSec) {
        const ch = activeChannels.get(trackId);
        if (!ch) return;
        const steps = Math.max(3, Math.round((fadeSec || 1.2) * 12.5));
        ch.fadingOut = true;
        ch.fadeStep = Math.max(0.006, Math.max(0.08, ch.currentVol) / steps);
        ensureRampLoop();
    }

    function stopAll(fadeSec) {
        activeJourney = null;
        const sec = fadeSec != null ? fadeSec : 1.0;
        activeChannels.forEach((_, id) => stopTrack(id, sec));
        renderAllUI();
    }

    function isTrackActive(trackId) {
        const ch = activeChannels.get(trackId);
        return Boolean(ch && !ch.fadingOut);
    }

    function getActiveTrackCount() {
        let count = 0;
        activeChannels.forEach((ch) => { if (!ch.fadingOut) count++; });
        return count;
    }

    // ==========================================
    // AUTO-FLOW SLEEP JOURNEYS (PREV / NEXT WITH 4s CROSSFADE)
    // ==========================================
    function startJourney(journeyId) {
        const j = JOURNEYS.find((x) => x.id === journeyId);
        if (!j || !j.sequence.length) return;

        if (activeJourney && activeJourney.journey.id === journeyId) {
            stopAll(1.2);
            return;
        }

        const firstId = j.sequence[0];
        activeChannels.forEach((_, id) => {
            if (id !== firstId) stopTrack(id, 2.2);
        });

        activeJourney = {
            journey: j,
            stepIdx: 0,
            nextSwitchAt: Date.now() + j.stepSec * 1000
        };

        startTrack(firstId, TRACK_MAP[firstId].defaultVol, 3.0);
        renderAllUI();
    }

    function stepJourney(delta) {
        if (!activeJourney) return;
        const seq = activeJourney.journey.sequence;
        if (!seq.length) return;

        const prevId = seq[activeJourney.stepIdx % seq.length];
        activeJourney.stepIdx = (activeJourney.stepIdx + delta + seq.length) % seq.length;
        const nextId = seq[activeJourney.stepIdx];
        activeJourney.nextSwitchAt = Date.now() + activeJourney.journey.stepSec * 1000;

        if (prevId !== nextId) {
            stopTrack(prevId, 4.0);
            startTrack(nextId, TRACK_MAP[nextId].defaultVol, 4.0);
        }
        renderAllUI();
    }

    function toggleManualTrack(trackId) {
        if (activeJourney) activeJourney = null;

        if (isTrackActive(trackId)) {
            stopTrack(trackId, 1.0);
        } else {
            startTrack(trackId, TRACK_MAP[trackId].defaultVol, 1.5);
        }
        renderAllUI();
    }

    function setTrackVolume(trackId, vol) {
        const ch = activeChannels.get(trackId);
        if (!ch || ch.fadingOut) return;
        ch.targetVol = clamp01(vol);
        ensureRampLoop();
    }

    function setSleepTimer(mins) {
        const m = parseInt(mins, 10) || 0;
        if (m <= 0) {
            sleepEndTime = null;
            sleepTotalMins = 0;
        } else {
            sleepTotalMins = m;
            sleepEndTime = Date.now() + m * 60000;
            ensureRampLoop();
        }
        renderAllUI();
    }

    // ==========================================
    // LIVING NIGHT SKY CANVAS (STARS + MOON + SHOOTING STARS + FIREFLY DUST)
    // ==========================================
    const skyStars = Array.from({ length: 95 }, (_, i) => ({
        x: ((i * 0.6180339887) % 1),
        y: ((i * 0.3819660113) % 0.88),
        r: i % 6 === 0 ? 1.9 : (i % 3 === 0 ? 1.3 : 0.85),
        ph: i * 1.17,
        sp: 0.7 + (i % 5) * 0.25,
        tint: i % 5 === 0 ? "#ffe9b8" : (i % 7 === 0 ? "#a9d6ff" : "#f4f8ff")
    }));

    const dustParticles = Array.from({ length: 28 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        vy: 0.014 + (i % 4) * 0.005,
        r: 1.4 + (i % 3) * 0.8,
        ph: i * 0.9
    }));

    let skyRaf = null;
    let skyStartTs = 0;

    function drawNightSkyFrame(canvas, ctx, t, isEntryMini) {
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

        const neb = ctx.createRadialGradient(w * 0.5, h * 0.42, 8, w * 0.5, h * 0.42, Math.max(w, h) * 0.52);
        neb.addColorStop(0, "rgba(116, 152, 240, 0.12)");
        neb.addColorStop(0.6, "rgba(70, 96, 170, 0.05)");
        neb.addColorStop(1, "rgba(4, 7, 17, 0)");
        ctx.fillStyle = neb;
        ctx.fillRect(0, 0, w, h);

        const starCount = isEntryMini ? 48 : skyStars.length;
        for (let i = 0; i < starCount; i++) {
            const s = skyStars[i];
            const a = 0.25 + 0.75 * Math.abs(Math.sin(t * s.sp + s.ph));
            ctx.fillStyle = s.tint;
            ctx.globalAlpha = a;
            ctx.beginPath();
            ctx.arc(s.x * w, s.y * h, s.r * dpr, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (!isEntryMini) {
            const mx = w * 0.82;
            const my = h * 0.16;
            const mr = Math.min(w, h) * 0.042;
            const mg = ctx.createRadialGradient(mx, my, mr * 0.3, mx, my, mr * 3.6);
            mg.addColorStop(0, "rgba(232, 244, 255, 0.28)");
            mg.addColorStop(0.5, "rgba(180, 212, 255, 0.08)");
            mg.addColorStop(1, "rgba(180, 212, 255, 0)");
            ctx.fillStyle = mg;
            ctx.beginPath();
            ctx.arc(mx, my, mr * 3.6, 0, Math.PI * 2);
            ctx.fill();

            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(-0.28);
            ctx.fillStyle = "#f2f7ff";
            ctx.beginPath();
            ctx.arc(0, 0, mr, 0.34 * Math.PI, 1.66 * Math.PI, false);
            ctx.quadraticCurveTo(-mr * 1.25, 0, mr * Math.cos(0.34 * Math.PI), mr * Math.sin(0.34 * Math.PI));
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        const cycle = t % 9.0;
        if (cycle < 0.85) {
            const f = cycle / 0.85;
            const sx = w * (0.14 + f * 0.52);
            const sy = h * (0.10 + f * 0.26);
            const grad = ctx.createLinearGradient(sx, sy, sx - 64 * dpr, sy - 22 * dpr);
            grad.addColorStop(0, "rgba(255, 250, 232, 0.85)");
            grad.addColorStop(1, "rgba(255, 250, 232, 0)");
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.6 * dpr;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx - 64 * dpr, sy - 22 * dpr);
            ctx.stroke();
        }

        if (!isEntryMini && getActiveTrackCount() > 0) {
            dustParticles.forEach((p) => {
                const py = ((p.y - t * p.vy) % 1 + 1) % 1 * h;
                const px = p.x * w + Math.sin(t * 0.9 + p.ph) * 14 * dpr;
                const alpha = 0.18 + 0.42 * Math.abs(Math.sin(t * 1.4 + p.ph));
                ctx.fillStyle = `rgba(255, 232, 178, ${alpha.toFixed(2)})`;
                ctx.beginPath();
                ctx.arc(px, py, p.r * dpr, 0, Math.PI * 2);
                ctx.fill();
            });
        }
    }

    function startSkyLoop() {
        if (skyRaf) return;
        const entryCanvas = document.getElementById("asmr-entry-canvas");
        const stageCanvas = document.getElementById("asmr-sky-canvas");
        if (!entryCanvas && !stageCanvas) return;

        skyStartTs = performance.now();
        function frame(now) {
            if (document.hidden) {
                skyRaf = null;
                return;
            }
            const t = (now - skyStartTs) / 1000;
            if (stageOpen && stageCanvas) {
                drawNightSkyFrame(stageCanvas, stageCanvas.getContext("2d"), t, false);
            } else if (entryCanvas) {
                drawNightSkyFrame(entryCanvas, entryCanvas.getContext("2d"), t, true);
            }
            skyRaf = requestAnimationFrame(frame);
        }
        skyRaf = requestAnimationFrame(frame);
    }

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) startSkyLoop();
    });

    // ==========================================
    // STAGE OPEN / CLOSE / DIM MODE
    // ==========================================
    function openStage() {
        const overlay = document.getElementById("asmr-stage-overlay");
        if (!overlay) return;
        stageOpen = true;
        dimMode = false;
        overlay.classList.remove("hidden");
        overlay.classList.remove("is-dimmed");
        document.body.classList.add("stage-open");
        renderAllUI();
        startSkyLoop();
    }

    function closeStage() {
        const overlay = document.getElementById("asmr-stage-overlay");
        if (!overlay) return;
        stageOpen = false;
        dimMode = false;
        overlay.classList.add("hidden");
        overlay.classList.remove("is-dimmed");
        document.body.classList.remove("stage-open");
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        }
        renderAllUI();
    }

    function toggleDimMode(forceVal) {
        const overlay = document.getElementById("asmr-stage-overlay");
        if (!overlay || !stageOpen) return;
        dimMode = forceVal !== undefined ? Boolean(forceVal) : !dimMode;
        overlay.classList.toggle("is-dimmed", dimMode);
        const dimEl = document.getElementById("asmr-dim-overlay");
        if (dimEl) dimEl.classList.toggle("hidden", !dimMode);
        updateLiveClock();
    }

    // ==========================================
    // UI RENDERERS
    // ==========================================
    function formatRemaining(ms) {
        const totalSec = Math.max(0, Math.ceil(ms / 1000));
        const m = Math.floor(totalSec / 60);
        const s = totalSec % 60;
        return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    function updateLiveClock() {
        const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        const clockEl = document.getElementById("asmr-stage-clock");
        const dimClock = document.getElementById("asmr-dim-clock");
        if (clockEl) clockEl.textContent = nowStr;
        if (dimClock) dimClock.textContent = nowStr;

        const timerPill = document.getElementById("asmr-timer-pill");
        const dimTimer = document.getElementById("asmr-dim-timer");
        if (sleepEndTime) {
            const remStr = `Sleep in ${formatRemaining(sleepEndTime - Date.now())}`;
            if (timerPill) {
                timerPill.textContent = remStr;
                timerPill.classList.remove("hidden");
            }
            if (dimTimer) dimTimer.textContent = remStr;
        } else {
            if (timerPill) timerPill.classList.add("hidden");
            if (dimTimer) dimTimer.textContent = getActiveTrackCount() > 0 ? "ASMR Playing" : "Night Sky";
        }
    }

    function renderNowBar() {
        const bar = document.getElementById("asmr-now-bar");
        const label = document.getElementById("asmr-now-label");
        const prevBtn = document.getElementById("btn-asmr-prev");
        const skipBtn = document.getElementById("btn-asmr-skip");
        const stopBtn = document.getElementById("btn-asmr-stop-all");
        if (!bar || !label) return;

        const count = getActiveTrackCount();
        if (activeJourney) {
            const seq = activeJourney.journey.sequence;
            const curTrack = TRACK_MAP[seq[activeJourney.stepIdx % seq.length]];
            const nextTrack = TRACK_MAP[seq[(activeJourney.stepIdx + 1) % seq.length]];
            label.innerHTML = `<strong>${activeJourney.journey.title}</strong> • Playing: ${curTrack ? curTrack.name : ""} <span class="asmr-up-next">(Next: ${nextTrack ? nextTrack.name : ""})</span>`;
            prevBtn?.classList.remove("hidden");
            skipBtn?.classList.remove("hidden");
            stopBtn?.classList.remove("hidden");
        } else if (count > 0) {
            const names = [];
            activeChannels.forEach((ch, id) => {
                if (!ch.fadingOut && TRACK_MAP[id]) names.push(TRACK_MAP[id].name);
            });
            label.innerHTML = `<strong>Custom Mix (${count})</strong> • ${names.slice(0, 3).join(" + ")}${names.length > 3 ? "…" : ""}`;
            prevBtn?.classList.add("hidden");
            skipBtn?.classList.add("hidden");
            stopBtn?.classList.remove("hidden");
        } else {
            label.textContent = "Select a Sleep Journey or tap star triggers below to begin.";
            prevBtn?.classList.add("hidden");
            skipBtn?.classList.add("hidden");
            stopBtn?.classList.add("hidden");
        }
    }

    function renderJourneys() {
        const grid = document.getElementById("asmr-journeys-grid");
        if (!grid) return;
        grid.innerHTML = "";

        JOURNEYS.forEach((j) => {
            const isAct = Boolean(activeJourney && activeJourney.journey.id === j.id);
            const curStepId = isAct ? j.sequence[activeJourney.stepIdx % j.sequence.length] : null;
            const card = document.createElement("button");
            card.type = "button";
            card.className = `asmr-journey-card ${isAct ? "is-playing" : ""}`;
            card.setAttribute("data-no-tap-sfx", "1");

            const flowPreview = j.sequence.slice(0, 4).map((id) => {
                const t = TRACK_MAP[id];
                const activeChip = curStepId === id ? " is-now" : "";
                return `<span class="asmr-flow-chip${activeChip}">${t ? t.name.split(" ")[0] : id}</span>`;
            }).join(`<span class="asmr-flow-arrow">→</span>`);

            card.innerHTML = `
                <div class="asmr-journey-top">
                    <span class="asmr-journey-star" aria-hidden="true">${isAct ? "✦" : "✧"}</span>
                    <strong class="asmr-journey-title">${j.title}</strong>
                    <span class="asmr-journey-pill">${isAct ? "PLAYING" : "AUTO-FLOW"}</span>
                </div>
                <p class="asmr-journey-desc">${j.desc}</p>
                <div class="asmr-journey-flow">${flowPreview}${j.sequence.length > 4 ? `<span class="asmr-flow-arrow">+${j.sequence.length - 4}</span>` : ""}</div>
            `;
            card.addEventListener("click", () => startJourney(j.id));
            grid.appendChild(card);
        });
    }

    function renderTriggers() {
        const container = document.getElementById("asmr-triggers-grid");
        if (!container) return;
        container.innerHTML = "";

        CATEGORY_ORDER.forEach((catName) => {
            const items = ASMR_TRACKS.filter((t) => t.cat === catName);
            const section = document.createElement("div");
            section.className = "asmr-cat-group";
            section.innerHTML = `<h3 class="asmr-cat-title">${catName}</h3><div class="asmr-star-grid"></div>`;
            const grid = section.querySelector(".asmr-star-grid");

            items.forEach((track) => {
                const active = isTrackActive(track.id);
                const ch = activeChannels.get(track.id);
                const curVolPct = Math.round(((ch && !ch.fadingOut ? ch.targetVol : track.defaultVol)) * 100);

                const tile = document.createElement("div");
                tile.className = `asmr-star-tile ${active ? "is-active" : ""}`;
                tile.innerHTML = `
                    <button type="button" class="asmr-star-btn" data-no-tap-sfx="1" aria-pressed="${active}">
                        <span class="asmr-star-icon" aria-hidden="true">${track.icon}</span>
                        <span class="asmr-star-name">${track.name}</span>
                        <span class="asmr-star-state">${active ? "ON" : "TAP"}</span>
                    </button>
                    <div class="asmr-vol-wrap ${active ? "" : "hidden"}">
                        <input type="range" class="asmr-tile-vol" min="5" max="100" value="${curVolPct}" aria-label="${track.name} volume" data-no-tap-sfx="1">
                    </div>
                `;

                tile.querySelector(".asmr-star-btn").addEventListener("click", () => toggleManualTrack(track.id));
                tile.querySelector(".asmr-tile-vol").addEventListener("input", (e) => {
                    setTrackVolume(track.id, Number(e.target.value) / 100);
                });
                grid.appendChild(tile);
            });

            container.appendChild(section);
        });
    }

    function renderAllUI() {
        updateLiveClock();
        renderNowBar();
        renderJourneys();
        renderTriggers();

        document.querySelectorAll(".asmr-tab-btn").forEach((b) => {
            const isAct = b.getAttribute("data-asmr-tab") === activeTab;
            b.classList.toggle("active", isAct);
            b.setAttribute("aria-selected", String(isAct));
        });
        document.getElementById("asmr-panel-journeys")?.classList.toggle("hidden", activeTab !== "journeys");
        document.getElementById("asmr-panel-mixer")?.classList.toggle("hidden", activeTab !== "mixer");

        document.querySelectorAll(".asmr-sleep-btn").forEach((b) => {
            const m = parseInt(b.getAttribute("data-sleep-mins"), 10) || 0;
            b.classList.toggle("active", sleepTotalMins === m);
        });

        const entryStatus = document.getElementById("asmr-entry-status");
        if (entryStatus) {
            const cnt = getActiveTrackCount();
            entryStatus.textContent = cnt > 0
                ? `${cnt} ASMR sound${cnt === 1 ? "" : "s"} active • Tap to open Sleep Space`
                : "11 Night ASMR Triggers • 4 Auto-Flow Sleep Journeys • Tap to Enter";
        }
    }

    // ==========================================
    // BOOT & EVENT WIRING
    // ==========================================
    function bootSleepSpace() {
        const entryCard = document.getElementById("asmr-entry-card");
        if (!entryCard) return;

        entryCard.addEventListener("click", openStage);
        entryCard.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openStage();
            }
        });

        document.getElementById("btn-asmr-back")?.addEventListener("click", closeStage);
        document.getElementById("btn-asmr-dim")?.addEventListener("click", () => toggleDimMode());
        document.getElementById("asmr-dim-overlay")?.addEventListener("click", () => toggleDimMode(false));

        document.getElementById("btn-asmr-fs")?.addEventListener("click", () => {
            const overlay = document.getElementById("asmr-stage-overlay");
            if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
            else if (overlay && overlay.requestFullscreen) overlay.requestFullscreen().catch(() => {});
        });

        document.getElementById("btn-asmr-prev")?.addEventListener("click", () => stepJourney(-1));
        document.getElementById("btn-asmr-skip")?.addEventListener("click", () => stepJourney(1));
        document.getElementById("btn-asmr-stop-all")?.addEventListener("click", () => stopAll(1.0));

        document.querySelectorAll(".asmr-tab-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeTab = btn.getAttribute("data-asmr-tab") || "journeys";
                renderAllUI();
            });
        });

        document.querySelectorAll(".asmr-sleep-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                setSleepTimer(btn.getAttribute("data-sleep-mins"));
            });
        });

        const masterSlider = document.getElementById("asmr-master-vol");
        const masterPct = document.getElementById("asmr-master-pct");
        masterSlider?.addEventListener("input", (e) => {
            const val = Math.max(0, Math.min(100, Number(e.target.value) || 0));
            masterVolume = val / 100;
            if (masterPct) masterPct.textContent = `${val}%`;
            ensureRampLoop();
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && stageOpen) {
                if (dimMode) toggleDimMode(false);
                else closeStage();
            }
        });

        window.addEventListener("pagehide", () => stopAll(0.2));

        if (!statusTimer) statusTimer = setInterval(updateLiveClock, 1000);
        renderAllUI();
        startSkyLoop();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootSleepSpace);
    } else {
        bootSleepSpace();
    }

    window.FocusFlowASMR = {
        open: openStage,
        close: closeStage,
        stopAll,
        startJourney,
        prevTrigger: () => stepJourney(-1),
        nextTrigger: () => stepJourney(1),
        toggleManualTrack,
        TRACKS: ASMR_TRACKS,
        JOURNEYS
    };
})();
