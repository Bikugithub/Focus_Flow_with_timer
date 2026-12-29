// ==========================================
// FOCUSFLOW 5-SECOND 2D ARCADE HERO ARENA (badges-stage.js — v40)
// 30 Completely Unique Hero Signature Moves (Zero Reused Cutscenes)
// 6 High-Contrast Lighting Arenas • Dynamic Backlight & Rim Outlines
// Moon Knight Twin Crescent Boomerangs • Auto-Sizing Speech Bubbles
// ==========================================
(function () {
    const DURATION_MS = 5000;

    // Inject Stage Contrast, Rim-Lighting & Non-Clipping Speech Bubble CSS
    (function injectStageStyles() {
        if (document.getElementById("ff-badges-stage-fx")) return;
        const st = document.createElement("style");
        st.id = "ff-badges-stage-fx";
        st.textContent = `
            .hero-arena {
                position: relative;
                overflow: hidden;
            }
            /* Crisp rim lighting so dark-suited heroes pop on every backdrop */
            .hero-arena.is-unlocked .hero-sprite-actor svg {
                filter:
                    drop-shadow(0 0 1px rgba(255, 255, 255, 0.78))
                    drop-shadow(0 0 8px rgba(255, 255, 255, 0.24));
            }
            /* High-contrast locked silhouette with bright silver rim */
            .hero-arena.is-locked .hero-sprite-actor svg {
                filter:
                    grayscale(1)
                    brightness(0.42)
                    contrast(1.25)
                    drop-shadow(0 0 1.5px rgba(255, 255, 255, 0.75))
                    drop-shadow(0 0 7px rgba(180, 210, 255, 0.35));
            }
            /* Auto-sizing, non-clipping comic speech bubble */
            .hero-speech-bubble {
                position: absolute !important;
                top: 8px !important;
                left: 50% !important;
                transform: translateX(-50%) !important;
                width: fit-content !important;
                max-width: calc(100% - 22px) !important;
                min-width: 110px;
                padding: 5px 10px !important;
                border-radius: 8px !important;
                border: 2px solid #14161d !important;
                background: rgba(252, 250, 244, 0.96) !important;
                color: #14161d !important;
                font-family: "Silkscreen", monospace !important;
                font-size: clamp(0.52rem, 1.8vw, 0.64rem) !important;
                line-height: 1.35 !important;
                text-align: center !important;
                white-space: normal !important;
                overflow: visible !important;
                text-overflow: clip !important;
                word-wrap: break-word !important;
                overflow-wrap: break-word !important;
                box-shadow: 0 3px 0 rgba(20, 22, 29, 0.55) !important;
                z-index: 12 !important;
                pointer-events: none;
            }
            .hero-preview-pill {
                z-index: 14 !important;
            }
            /* Subtle rim highlight on locked badge cards so dark heroes stay visible */
            .badge-card.is-locked .badge-art-frame svg {
                filter: grayscale(1) brightness(0.65) contrast(1.15) drop-shadow(0 0 1px rgba(255, 255, 255, 0.55));
            }
        `;
        document.head.appendChild(st);
    })();

    // 30 Heroes — Every Single Hero Has Its Own Unique choreo ID + High-Contrast Backdrop
    const HERO_SHOW = {
        // --- STUDY TIMER (15) ---
        hawkeye:       { bg: "sunset",   enter: "dash",    choreo: "trick_arrows",   col: "#c77dff", hi: "#ffffff", vFreq: 250, vWave: "triangle", line: "You didn't see that coming?" },
        widow:         { bg: "sunset",   enter: "dash",    choreo: "widow_bite",     col: "#4ce8ff", hi: "#e0fcff", vFreq: 360, vWave: "triangle", line: "I've got red in my ledger." },
        falcon:        { bg: "daylight", enter: "fly",     choreo: "redwing_dive",   col: "#ff4747", hi: "#ffffff", vFreq: 240, vWave: "triangle", line: "On your left." },
        antman:        { bg: "arena",    enter: "shrink",  choreo: "giant_stomp",    col: "#ff5c5c", hi: "#ffffff", vFreq: 310, vWave: "square",   line: "I'm Ant-Man!" },
        wintersoldier: { bg: "sunset",   enter: "dash",    choreo: "cyber_quake",    col: "#cfd7e3", hi: "#ff4747", vFreq: 165, vWave: "sawtooth", line: "Who the hell is Bucky?" },
        spiderman:     { bg: "sunset",   enter: "webdrop", choreo: "web_trap",       col: "#ffffff", hi: "#ff4d4d", vFreq: 390, vWave: "triangle", line: "With great power comes great responsibility." },
        panther:       { bg: "wakanda",  enter: "dash",    choreo: "kinetic_pulse",  col: "#c585ff", hi: "#ffffff", vFreq: 190, vWave: "triangle", line: "Wakanda Forever!" },
        cap:           { bg: "daylight", enter: "leap",    choreo: "shield_bounce",  col: "#ff3b3b", hi: "#3b82f6", vFreq: 215, vWave: "triangle", line: "I can do this all day." },
        hulk:          { bg: "arena",    enter: "leap",    choreo: "hulk_boulders",  col: "#7cff47", hi: "#e8ffdb", vFreq: 88,  vWave: "sawtooth", line: "Hulk smash!" },
        ironman:       { bg: "daylight", enter: "fly",     choreo: "unibeam_salvo",  col: "#4ce8ff", hi: "#ffffff", vFreq: 265, vWave: "square",   line: "I am Iron Man." },
        thor:          { bg: "arena",    enter: "bifrost", choreo: "mjolnir_storm",  col: "#4ce8ff", hi: "#ffffff", vFreq: 135, vWave: "sawtooth", line: "Bring me Thanos!" },
        strange:       { bg: "sanctum",  enter: "portal",  choreo: "time_mirror",    col: "#3ef08b", hi: "#ffe299", vFreq: 205, vWave: "sine",     line: "Dormammu, I've come to bargain." },
        scarlet:       { bg: "sanctum",  enter: "float",   choreo: "chaos_hex",      col: "#ff2e55", hi: "#ffc2cf", vFreq: 330, vWave: "sine",     line: "You took everything from me." },
        marvel:        { bg: "daylight", enter: "fly",     choreo: "binary_meteor",  col: "#ffe066", hi: "#ffffff", vFreq: 345, vWave: "triangle", line: "Higher, further, faster, baby." },
        sentry:        { bg: "daylight", enter: "float",   choreo: "solar_nova",     col: "#fff099", hi: "#ffffff", vFreq: 160, vWave: "sine",     line: "I am the power beyond fear." },

        // --- TO-DO (5) ---
        katebishop:    { bg: "sunset",   enter: "dash",    choreo: "bullseye_shot",  col: "#d08cff", hi: "#ffffff", vFreq: 395, vWave: "triangle", line: "Bullseye. Every single time." },
        msmarvel:      { bg: "sunset",   enter: "leap",    choreo: "embiggen_fist",  col: "#c77dff", hi: "#ffe066", vFreq: 420, vWave: "triangle", line: "Embiggen!" },
        redguardian:   { bg: "arena",    enter: "leap",    choreo: "red_slam",       col: "#ff4747", hi: "#ffffff", vFreq: 130, vWave: "sawtooth", line: "The greatest hero is back!" },
        moonknight:    { bg: "moonroof", enter: "fly",     choreo: "moon_boomerang", col: "#dff6ff", hi: "#70e8ff", vFreq: 185, vWave: "square",   line: "Random bullshit go!" },
        shangchi:      { bg: "sanctum",  enter: "dash",    choreo: "dragon_rings",   col: "#4ce8ff", hi: "#ffe066", vFreq: 260, vWave: "triangle", line: "My destiny is mine." },

        // --- HABITS (5) ---
        okoye:         { bg: "wakanda",  enter: "dash",    choreo: "spear_vault",    col: "#f7c948", hi: "#ffffff", vFreq: 310, vWave: "triangle", line: "Wakanda forever!" },
        nebula:        { bg: "arena",    enter: "dash",    choreo: "holo_slash",     col: "#4ce8ff", hi: "#c77dff", vFreq: 225, vWave: "square",   line: "You will never be a god." },
        rocket:        { bg: "arena",    enter: "leap",    choreo: "jetpack_cannon", col: "#ff9b30", hi: "#fff2a6", vFreq: 440, vWave: "square",   line: "Ain't no thing like me, except me." },
        starlord:      { bg: "arena",    enter: "fly",     choreo: "walkman_guns",   col: "#4ce8ff", hi: "#ff6666", vFreq: 275, vWave: "triangle", line: "Legendary outlaw." },
        wolverine:     { bg: "arena",    enter: "dash",    choreo: "x_claws",        col: "#e8f2ff", hi: "#f7c948", vFreq: 120, vWave: "sawtooth", line: "I'm the best there is at what I do." },

        // --- MINDFULNESS (5) ---
        groot:         { bg: "wakanda",  enter: "hop",     choreo: "vine_bloom",     col: "#8cf069", hi: "#ffffff", vFreq: 540, vWave: "triangle", line: "I am Groot." },
        mantis:        { bg: "wakanda",  enter: "float",   choreo: "empathy_orbs",   col: "#a8ff78", hi: "#ffffff", vFreq: 450, vWave: "sine",     line: "I feel everything." },
        wong:          { bg: "sanctum",  enter: "portal",  choreo: "relic_portal",   col: "#ff9b30", hi: "#ffe299", vFreq: 165, vWave: "sine",     line: "This is not a negotiation." },
        vision:        { bg: "sanctum",  enter: "float",   choreo: "mind_phase",     col: "#ffe666", hi: "#4ce8ff", vFreq: 230, vWave: "sine",     line: "A thing isn't beautiful because it lasts." },
        ancientone:    { bg: "sanctum",  enter: "portal",  choreo: "astral_split",   col: "#ffe066", hi: "#ffffff", vFreq: 315, vWave: "sine",     line: "It's not about you." }
    };

    const BG_STARS = Array.from({ length: 34 }, (_, i) => ({
        x: ((i * 0.6180339) % 1),
        y: ((i * 0.381966 + 0.05) % 0.65),
        s: i % 4 === 0 ? 2.5 : 1.5,
        ph: i * 1.3
    }));

    const BG_BUILDINGS = Array.from({ length: 12 }, (_, i) => ({
        x: i / 12,
        w: 0.088,
        h: 0.24 + ((i * 37) % 34) / 100
    }));

    const BG_CLOUDS = Array.from({ length: 5 }, (_, i) => ({
        x: i * 0.23,
        y: 0.14 + (i % 3) * 0.12,
        w: 36 + (i % 3) * 14
    }));

    const BG_FIREFLIES = Array.from({ length: 16 }, (_, i) => ({
        x: ((i * 0.29 + 0.04) % 0.92),
        y: 0.20 + ((i * 0.19) % 0.52),
        ph: i * 1.1
    }));

    // ==========================================
    // 1. PURE WEB AUDIO RETRO ARCADE SFX + VOICE BLIPS
    // ==========================================
    let sfxCtx = null;
    let activeRaf = null;
    let activeTimers = [];

    function isSoundOn() {
        try {
            if (typeof settings !== "undefined" && settings) return Boolean(settings.sound);
            const raw = JSON.parse(localStorage.getItem("ff_settings") || "{}");
            return raw.sound !== false;
        } catch (e) { return true; }
    }

    function getAudio() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!sfxCtx) {
            try { sfxCtx = new AC({ latencyHint: "interactive" }); } catch (e) { sfxCtx = new AC(); }
        }
        if (sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
        return sfxCtx;
    }

    function tone(type, f1, f2, off, dur, peak) {
        if (!isSoundOn()) return;
        const ctx = getAudio();
        if (!ctx) return;
        const now = ctx.currentTime + (off || 0);
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type || "square";
        osc.frequency.setValueAtTime(f1, now);
        if (f2 && f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(22, f2), now + dur);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(peak || 0.11, now + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now); osc.stop(now + dur + 0.03);
    }

    function noise(off, dur, freq, peak, q) {
        if (!isSoundOn()) return;
        const ctx = getAudio();
        if (!ctx) return;
        const now = ctx.currentTime + (off || 0);
        const len = Math.max(128, Math.floor(ctx.sampleRate * dur));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const flt = ctx.createBiquadFilter();
        flt.type = "bandpass";
        flt.frequency.value = freq || 1200;
        if (q) flt.Q.value = q;
        const g = ctx.createGain();
        g.gain.setValueAtTime(peak || 0.14, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(flt); flt.connect(g); g.connect(ctx.destination);
        src.start(now);
    }

    function playVoiceBlip(show) {
        if (!isSoundOn()) return;
        const jitter = 0.92 + Math.random() * 0.16;
        tone(show.vWave || "triangle", show.vFreq * jitter, show.vFreq * jitter * 0.88, 0, 0.04, 0.044);
    }

    function schedule(ms, fn) {
        activeTimers.push(setTimeout(fn, ms));
    }

    function playChoreoSFX(show) {
        if (!isSoundOn()) return;
        const c = show.choreo;

        // Entrance Audio
        if (show.enter === "bifrost") {
            noise(0.02, 0.55, 800, 0.16);
            tone("sawtooth", 120, 640, 0.02, 0.45, 0.12);
        } else if (show.enter === "portal") {
            noise(0.02, 0.60, 1900, 0.09, 2.2);
            [330, 440, 554, 659].forEach((f, i) => tone("sine", f, f * 1.06, i * 0.09, 0.34, 0.065));
        } else if (show.enter === "fly" || show.enter === "float") {
            noise(0.04, 0.48, 720, 0.10);
            tone("triangle", 190, 620, 0.04, 0.40, 0.08);
        } else if (show.enter === "webdrop") {
            noise(0.03, 0.12, 2600, 0.13);
            tone("sawtooth", 780, 1540, 0.03, 0.14, 0.08);
        } else if (show.enter === "leap") {
            tone("triangle", 140, 320, 0.06, 0.24, 0.09);
            tone("sawtooth", 110, 40, 0.44, 0.18, 0.14);
        } else {
            noise(0.06, 0.18, 1500, 0.09);
            [0.08, 0.26, 0.44].forEach((t) => tone("triangle", 220, 130, t, 0.055, 0.055));
        }

        // Signature Superpower Audio (1.35s)
        schedule(1350, () => {
            if (c === "hulk_boulders" || c === "red_slam" || c === "giant_stomp" || c === "cyber_quake") {
                tone("sawtooth", 145, 28, 0.25, 0.62, 0.24);
                noise(0.25, 0.50, 240, 0.24, 0.8);
            } else if (c === "mjolnir_storm") {
                noise(0.02, 0.22, 2400, 0.20);
                tone("sawtooth", 1680, 210, 0.02, 0.18, 0.13);
                noise(0.14, 0.62, 420, 0.22, 0.7);
            } else if (c === "unibeam_salvo" || c === "binary_meteor" || c === "mind_phase") {
                tone("sawtooth", 220, 1480, 0, 0.30, 0.12);
                tone("square", 1180, 360, 0.30, 0.70, 0.11);
                noise(0.30, 0.65, 1900, 0.10);
            } else if (c === "trick_arrows" || c === "bullseye_shot") {
                tone("triangle", 460, 860, 0, 0.16, 0.09);
                tone("triangle", 940, 210, 0.22, 0.18, 0.14);
                noise(0.22, 0.14, 2900, 0.14);
                tone("square", 1180, 1620, 0.48, 0.10, 0.11);
            } else if (c === "moon_boomerang") {
                // Swooshing boomerang whirl + metallic crescent catch
                [0.04, 0.36, 0.68, 1.0].forEach((t, i) => {
                    noise(t, 0.16, 1800 + i * 240, 0.11, 2.4);
                    tone("triangle", 760 + i * 110, 420, t, 0.15, 0.08);
                });
                tone("sine", 1320, 1760, 1.15, 0.14, 0.10);
            } else if (c === "shield_bounce") {
                [0.05, 0.42, 0.78].forEach((t, i) => {
                    tone("triangle", 820 + i * 180, 1580, t, 0.18, 0.13);
                    tone("sine", 1240, 1200, t + 0.04, 0.30, 0.10);
                });
            } else if (c === "web_trap") {
                [0.04, 0.34, 0.64].forEach((t) => {
                    noise(t, 0.12, 2800, 0.14);
                    tone("sawtooth", 840, 1760, t, 0.13, 0.085);
                });
            } else if (c === "x_claws" || c === "holo_slash" || c === "spear_vault") {
                [0.04, 0.22, 0.42].forEach((t, i) => {
                    noise(t, 0.11, 3200 + i * 360, 0.15);
                    tone("sawtooth", 1580 + i * 160, 540, t, 0.12, 0.11);
                });
            } else if (c === "widow_bite") {
                [0.04, 0.20, 0.38, 0.56].forEach((t) => {
                    noise(t, 0.09, 3600, 0.13, 3.0);
                    tone("square", 1420, 680, t, 0.08, 0.08);
                });
            } else if (c === "kinetic_pulse" || c === "solar_nova" || c === "chaos_hex" || c === "embiggen_fist") {
                tone("triangle", 220, 1180, 0.04, 0.48, 0.14);
                noise(0.24, 0.50, 1000, 0.14);
                [523, 659, 988, 1318].forEach((f, i) => tone("sine", f, f * 1.05, 0.22 + i * 0.08, 0.40, 0.095));
            } else if (c === "dragon_rings") {
                [587, 740, 880, 1175, 1480, 1760, 1175].forEach((f, i) => {
                    tone("triangle", f, f * 1.03, i * 0.08, 0.34, 0.10);
                });
            } else if (c === "time_mirror" || c === "astral_split" || c === "relic_portal" || c === "empathy_orbs") {
                [392, 494, 587, 784, 988, 1175].forEach((f, i) => {
                    tone("sine", f, f * 1.02, i * 0.085, 0.46, 0.095);
                });
            } else if (c === "walkman_guns") {
                // Retro 8-bit riff + pew blasters
                [523, 659, 784, 659, 880, 1046].forEach((f, i) => tone("square", f, f * 0.96, i * 0.13, 0.11, 0.08));
            } else if (c === "jetpack_cannon") {
                [0.06, 0.34, 0.62].forEach((t) => {
                    tone("sawtooth", 420, 95, t, 0.20, 0.16);
                    noise(t, 0.18, 700, 0.16);
                });
            } else if (c === "vine_bloom") {
                [330, 440, 554, 659, 880, 1108].forEach((f, i) => tone("triangle", f, f * 1.06, i * 0.09, 0.24, 0.10));
            } else {
                tone("triangle", 460, 980, 0.05, 0.18, 0.10);
                noise(0.18, 0.18, 1800, 0.12);
            }
        });

        // Victory Finish Chord (4.15s)
        schedule(4150, () => {
            tone("triangle", 523.25, 523.25, 0, 0.18, 0.065);
            tone("triangle", 659.25, 659.25, 0.09, 0.20, 0.065);
            tone("triangle", 783.99, 783.99, 0.18, 0.26, 0.065);
        });
    }

    function stop() {
        if (activeRaf) {
            cancelAnimationFrame(activeRaf);
            activeRaf = null;
        }
        activeTimers.forEach((id) => clearTimeout(id));
        activeTimers = [];
    }

    function getSpriteSVG(artKey, frame) {
        if (window.FocusFlowHeroArt && typeof window.FocusFlowHeroArt.getSVG === "function") {
            return window.FocusFlowHeroArt.getSVG(artKey, frame || 0);
        }
        return "";
    }

    // ==========================================
    // 2. SIX HIGH-CONTRAST LIGHTING ARENA BACKDROPS
    // Designed so dark heroes (Panther, Widow, Bucky, Hawkeye) pop clearly!
    // ==========================================
    function drawArenaBackdrop(ctx, w, h, bgType, tSec, accentCol, heroXNorm) {
        const floorY = h - 28;

        if (bgType === "sunset") {
            // Golden Sunset / Twilight City Skyline (High contrast for dark street heroes)
            const sky = ctx.createLinearGradient(0, 0, 0, floorY);
            sky.addColorStop(0, "#2b2852");
            sky.addColorStop(0.45, "#7e3d5c");
            sky.addColorStop(0.82, "#d46a4c");
            sky.addColorStop(1, "#f2b263");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, floorY);

            // Setting Sun Disc
            ctx.fillStyle = "rgba(255, 236, 173, 0.72)";
            ctx.beginPath();
            ctx.arc(w * 0.74, floorY - 38, 22, 0, Math.PI * 2);
            ctx.fill();

            // Skyline Silhouette (lighter indigo-slate so dark heroes stay distinct)
            BG_BUILDINGS.forEach((b, idx) => {
                const bx = Math.floor(b.x * w);
                const bw = Math.ceil(b.w * w) + 2;
                const bh = Math.floor(b.h * floorY);
                const by = floorY - bh;
                ctx.fillStyle = idx % 2 === 0 ? "#382c4d" : "#45365e";
                ctx.fillRect(bx, by, bw, bh);

                ctx.fillStyle = "rgba(255, 224, 145, 0.65)";
                for (let wy = by + 6; wy < floorY - 8; wy += 10) {
                    for (let wx = bx + 4; wx < bx + bw - 5; wx += 8) {
                        if ((wx + wy + idx) % 3 !== 0) ctx.fillRect(wx, wy, 3, 4);
                    }
                }
            });

            ctx.fillStyle = "#3a354a";
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.fillStyle = "#f2b263";
            ctx.fillRect(0, floorY, w, 3);

        } else if (bgType === "daylight") {
            // Bright Daylight / Cloud-Break Sky (Flyers & Patriotic Heroes)
            const sky = ctx.createLinearGradient(0, 0, 0, floorY);
            sky.addColorStop(0, "#2f78c4");
            sky.addColorStop(0.55, "#6cb2eb");
            sky.addColorStop(1, "#cde8ff");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, floorY);

            // Soft Drifting Pixel Clouds
            ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
            BG_CLOUDS.forEach((cl) => {
                const cx = ((cl.x + tSec * 0.015) % 1.15 - 0.1) * w;
                const cy = cl.y * floorY;
                ctx.fillRect(Math.round(cx), Math.round(cy), cl.w, 8);
                ctx.fillRect(Math.round(cx + 6), Math.round(cy - 5), cl.w - 12, 6);
            });

            // Helicarrier / Stark Deck Floor
            ctx.fillStyle = "#485870";
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.fillStyle = "#9fb3cc";
            ctx.fillRect(0, floorY, w, 3);

        } else if (bgType === "wakanda") {
            // Dusk-Amber Wakandan Horizon (Makes Black Panther & Okoye pop!)
            const sky = ctx.createLinearGradient(0, 0, 0, floorY);
            sky.addColorStop(0, "#28224a");
            sky.addColorStop(0.52, "#874356");
            sky.addColorStop(0.88, "#df8a4e");
            sky.addColorStop(1, "#f7c97e");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, floorY);

            // Distant Wakandan Mountain Spires & Trees
            ctx.fillStyle = "#3f2e47";
            for (let x = 0; x < w + 24; x += 26) {
                const th = 20 + ((x * 13) % 24);
                ctx.beginPath();
                ctx.moveTo(x, floorY - th);
                ctx.lineTo(x - 16, floorY);
                ctx.lineTo(x + 16, floorY);
                ctx.closePath();
                ctx.fill();
            }

            // Golden Fireflies
            BG_FIREFLIES.forEach((f) => {
                const fx = f.x * w + Math.sin(tSec * 1.4 + f.ph) * 8;
                const fy = f.y * floorY + Math.cos(tSec * 1.2 + f.ph) * 5;
                const a = 0.4 + 0.6 * Math.abs(Math.sin(tSec * 2 + f.ph));
                ctx.fillStyle = `rgba(255, 240, 150, ${a.toFixed(2)})`;
                ctx.fillRect(Math.round(fx), Math.round(fy), 3, 3);
            });

            ctx.fillStyle = "#383640";
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.fillStyle = "#e6a756";
            ctx.fillRect(0, floorY, w, 3);

        } else if (bgType === "sanctum") {
            // Warm Lantern / Kamar-Taj Sanctum Glow
            const sky = ctx.createLinearGradient(0, 0, 0, floorY);
            sky.addColorStop(0, "#24193d");
            sky.addColorStop(0.52, "#4a2c59");
            sky.addColorStop(1, "#8f4e45");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, floorY);

            // Warm Golden Sanctum Rose-Window Halo
            const rg = ctx.createRadialGradient(w * 0.5, floorY * 0.46, 8, w * 0.5, floorY * 0.46, w * 0.42);
            rg.addColorStop(0, "rgba(255, 210, 120, 0.34)");
            rg.addColorStop(1, "rgba(255, 210, 120, 0)");
            ctx.fillStyle = rg;
            ctx.fillRect(0, 0, w, floorY);

            // Subtle Sanctum Window Ring
            ctx.strokeStyle = "rgba(255, 216, 130, 0.25)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(w * 0.5, floorY * 0.46, 36, 0, Math.PI * 2);
            ctx.stroke();

            ctx.fillStyle = "#30243b";
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.fillStyle = "#e8b058";
            ctx.fillRect(0, floorY, w, 3);

        } else if (bgType === "moonroof") {
            // Misty Silver-Blue Moonlit Rooftop (Signature Moon Knight Stage!)
            const sky = ctx.createLinearGradient(0, 0, 0, floorY);
            sky.addColorStop(0, "#152542");
            sky.addColorStop(0.55, "#2b4b73");
            sky.addColorStop(1, "#5c85ab");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, floorY);

            // Giant Luminous Full Moon
            const mx = w * 0.72, my = floorY * 0.32;
            const mg = ctx.createRadialGradient(mx, my, 10, mx, my, 52);
            mg.addColorStop(0, "rgba(235, 248, 255, 0.95)");
            mg.addColorStop(0.42, "rgba(180, 226, 255, 0.32)");
            mg.addColorStop(1, "rgba(180, 226, 255, 0)");
            ctx.fillStyle = mg;
            ctx.beginPath();
            ctx.arc(mx, my, 52, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#f2faff";
            ctx.beginPath();
            ctx.arc(mx, my, 18, 0, Math.PI * 2);
            ctx.fill();

            // Distant Misty Rooftops
            ctx.fillStyle = "#223857";
            BG_BUILDINGS.forEach((b) => {
                const bx = Math.floor(b.x * w);
                const bw = Math.ceil(b.w * w) + 2;
                const bh = Math.floor(b.h * floorY * 0.78);
                ctx.fillRect(bx, floorY - bh, bw, bh);
            });

            ctx.fillStyle = "#26374d";
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.fillStyle = "#9ec8e8";
            ctx.fillRect(0, floorY, w, 3);

        } else {
            // Warm Amber-Twilight Battle / Cosmic Arena (Clear separation for dark & metallic heroes)
            const sky = ctx.createLinearGradient(0, 0, 0, floorY);
            sky.addColorStop(0, "#1e2040");
            sky.addColorStop(0.55, "#42325c");
            sky.addColorStop(1, "#7c4c57");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, floorY);

            BG_STARS.forEach((s) => {
                const a = 0.35 + 0.65 * Math.abs(Math.sin(tSec * 2.1 + s.ph));
                ctx.fillStyle = `rgba(245, 248, 255, ${a.toFixed(2)})`;
                ctx.fillRect(Math.round(s.x * w), Math.round(s.y * floorY), s.s, s.s);
            });

            // Distant Mountain Ridges
            ctx.fillStyle = "#2d2542";
            ctx.beginPath();
            ctx.moveTo(0, floorY);
            for (let x = 0; x <= w; x += 28) {
                const peak = 16 + Math.abs(Math.sin(x * 0.035) * 24);
                ctx.lineTo(x, floorY - peak);
            }
            ctx.lineTo(w, floorY);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "#312b40";
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.fillStyle = accentCol || "#d99a6c";
            ctx.globalAlpha = 0.65;
            ctx.fillRect(0, floorY, w, 3);
            ctx.globalAlpha = 1;
        }

        // Dynamic Hero Stage Backlight (guarantees every dark sprite stays crisp & readable)
        const spotX = w * (typeof heroXNorm === "number" ? heroXNorm : 0.5);
        const spot = ctx.createRadialGradient(spotX, floorY - 26, 6, spotX, floorY - 26, 62);
        spot.addColorStop(0, "rgba(255, 255, 255, 0.34)");
        spot.addColorStop(0.55, "rgba(255, 255, 255, 0.10)");
        spot.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = spot;
        ctx.fillRect(spotX - 64, floorY - 90, 128, 92);

        // Floor pixel perspective lines
        ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
        ctx.fillRect(0, floorY + 10, w, 1);
        ctx.fillRect(0, floorY + 20, w, 1);
    }

    // Helper: Draw a Crisp Spinning Crescent Moon (Moon Knight Boomerang!)
    function drawCrescentMoon(ctx, x, y, r, angle, mainCol, glowCol) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.shadowColor = glowCol || "#70e8ff";
        ctx.shadowBlur = 12;
        ctx.fillStyle = mainCol || "#ffffff";
        ctx.beginPath();
        ctx.arc(0, 0, r, -Math.PI * 0.68, Math.PI * 0.68, false);
        ctx.arc(r * 0.42, 0, r * 0.78, Math.PI * 0.54, -Math.PI * 0.54, true);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    // ==========================================
    // 3. ARENA DOM BUILDER & IDLE RENDER
    // ==========================================
    function buildArenaMarkup(item, isPreview) {
        const lockedClass = (!item.unlocked && !isPreview) ? "is-locked" : "is-unlocked";
        const previewTag = isPreview ? `<span class="hero-preview-pill">PREVIEW</span>` : "";
        return `
            <div class="hero-arena hero-arena-dark tier-${item.tier} ${lockedClass}" id="hero-arena-box" data-no-tap-sfx="1">
                ${previewTag}
                <canvas class="hero-fx-canvas" id="hero-fx-canvas"></canvas>
                <div class="hero-speech-bubble hidden" id="hero-speech-bubble"></div>
                <div class="hero-sprite-actor" id="hero-sprite-actor">${getSpriteSVG(item.art, 0)}</div>
                <div class="hero-arena-prog-track"><div class="hero-arena-prog-fill" id="hero-arena-prog-fill"></div></div>
            </div>
        `;
    }

    function renderIdle(containerEl, item) {
        stop();
        if (!containerEl || !item) return;
        const show = HERO_SHOW[item.art] || HERO_SHOW.hawkeye;
        containerEl.innerHTML = buildArenaMarkup(item, false);

        const arena = containerEl.querySelector("#hero-arena-box");
        const canvas = containerEl.querySelector("#hero-fx-canvas");
        const actor = containerEl.querySelector("#hero-sprite-actor");
        if (actor) {
            actor.style.left = "50%";
            actor.style.transform = "translate(-50%, 0) scale(1)";
        }
        if (arena && canvas) {
            const drawStatic = () => {
                const rect = arena.getBoundingClientRect();
                const w = Math.max(220, Math.round(rect.width));
                const h = Math.max(150, Math.round(rect.height));
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext("2d");
                drawArenaBackdrop(ctx, w, h, show.bg, 1.2, show.col, 0.5);
            };
            requestAnimationFrame(drawStatic);
        }
    }

    // ==========================================
    // 4. 5-SECOND 60FPS CINEMATIC CHOREOGRAPHY ENGINE
    // 30 DISTINCT HERO MOVES (ZERO DUPLICATES!)
    // ==========================================
    function play(containerEl, item, isPreview) {
        stop();
        if (!containerEl || !item) return;

        const show = HERO_SHOW[item.art] || HERO_SHOW.hawkeye;
        containerEl.innerHTML = buildArenaMarkup(item, Boolean(isPreview));

        const arena = containerEl.querySelector("#hero-arena-box");
        const canvas = containerEl.querySelector("#hero-fx-canvas");
        const actor = containerEl.querySelector("#hero-sprite-actor");
        const bubble = containerEl.querySelector("#hero-speech-bubble");
        const progFill = containerEl.querySelector("#hero-arena-prog-fill");
        if (!arena || !canvas || !actor) return;

        const ctx = canvas.getContext("2d");
        const startTs = performance.now();
        let lastTs = startTs;
        let lastFrameIdx = 0;
        let typedChars = 0;
        let nextTypeMs = 1220;
        let flashAlpha = 0;
        let impactFired = false;
        let impact2Fired = false;

        const particles = [];
        function spawnBurst(x, y, count, col1, col2, speed, gravity) {
            for (let i = 0; i < count; i++) {
                const ang = Math.random() * Math.PI * 2;
                const sp = (0.35 + Math.random() * 0.85) * (speed || 150);
                particles.push({
                    x, y,
                    vx: Math.cos(ang) * sp,
                    vy: Math.sin(ang) * sp - (gravity ? 55 : 0),
                    g: gravity || 0,
                    size: 2.5 + Math.random() * 3.5,
                    col: i % 2 === 0 ? col1 : col2,
                    life: 0.45 + Math.random() * 0.45,
                    maxLife: 0.9
                });
            }
        }

        playChoreoSFX(show);

        function tick(now) {
            if (!document.body.contains(arena)) { stop(); return; }
            if (document.body.classList.contains("timer-running")) {
                renderIdle(containerEl, item);
                return;
            }

            const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
            lastTs = now;
            const elapsed = now - startTs;
            const tSec = elapsed / 1000;
            const p = Math.min(1, elapsed / DURATION_MS);
            if (progFill) progFill.style.width = `${(p * 100).toFixed(1)}%`;

            const rect = arena.getBoundingClientRect();
            const w = Math.max(220, Math.round(rect.width));
            const h = Math.max(150, Math.round(rect.height));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }

            const floorY = h - 28;
            ctx.clearRect(0, 0, w, h);

            // Comic Typewriter Dialogue
            if (bubble) {
                if (elapsed >= 1220 && elapsed < 4480) {
                    bubble.classList.remove("hidden");
                    if (typedChars < show.line.length && elapsed >= nextTypeMs) {
                        typedChars++;
                        const ch = show.line[typedChars - 1];
                        bubble.textContent = show.line.slice(0, typedChars);
                        if (ch && ch !== " " && typedChars % 2 === 1) playVoiceBlip(show);
                        nextTypeMs = elapsed + 34;
                    }
                } else if (elapsed >= 4480) {
                    bubble.classList.add("hidden");
                }
            }

            const c = show.choreo;
            let xPct = 50;
            let yOff = 0;
            let scale = 1;
            let opacity = 1;
            let frameIdx = 0;
            let shakeX = 0;
            let shakeY = 0;

            // Pre-compute hero X for dynamic stage backlight
            if (p < 0.26) {
                const k = p / 0.26;
                const ease = 1 - Math.pow(1 - k, 3);
                xPct = show.enter === "bifrost" ? 36 : (10 + ease * 26);
            } else if (p >= 0.78) {
                xPct = 50;
            }
            drawArenaBackdrop(ctx, w, h, show.bg, tSec, show.col, xPct / 100);

            // ==========================================
            // PHASE 1 (0.00 -> 0.26): SIGNATURE ENTRANCE
            // ==========================================
            if (p < 0.26) {
                const k = p / 0.26;
                const ease = 1 - Math.pow(1 - k, 3);

                if (show.enter === "bifrost") {
                    xPct = 36;
                    yOff = -(1 - ease) * 108;
                    frameIdx = k > 0.7 ? 1 : 0;
                    const bx = w * 0.36;
                    const bw = (1 - k * 0.65) * 44;
                    ctx.save();
                    ctx.globalAlpha = Math.max(0.12, 1 - k);
                    ctx.fillStyle = "#4ce8ff";
                    ctx.fillRect(bx - bw / 2, 0, bw, floorY);
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(bx - bw * 0.22, 0, bw * 0.44, floorY);
                    ctx.restore();
                } else if (show.enter === "portal") {
                    xPct = 26 + ease * 12;
                    scale = 0.2 + ease * 0.8;
                    opacity = Math.min(1, k * 2.2);
                    const px = w * 0.26, py = floorY - 38;
                    const pr = Math.sin(k * Math.PI) * 36;
                    if (pr > 2) {
                        ctx.save();
                        ctx.strokeStyle = "#ff9b30";
                        ctx.shadowColor = "#ff9b30";
                        ctx.shadowBlur = 12;
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.ellipse(px, py, pr * 0.55, pr, 0, 0, Math.PI * 2);
                        ctx.stroke();
                        ctx.restore();
                    }
                } else if (show.enter === "webdrop") {
                    xPct = 10 + ease * 24;
                    yOff = -(1 - ease) * 76;
                    frameIdx = 1;
                    ctx.strokeStyle = "#ffffff";
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(w * (xPct / 100) + 12, floorY - 40 + yOff);
                    ctx.lineTo(w * 0.45, 0);
                    ctx.stroke();
                } else if (show.enter === "fly") {
                    xPct = 8 + ease * 24;
                    yOff = -24 - Math.sin(k * Math.PI) * 18;
                    frameIdx = 1;
                    if (Math.random() < 0.7) {
                        spawnBurst(w * (xPct / 100) - 14, floorY - 24 + yOff, 1, show.col, "#ff9b30", 50, 0);
                    }
                } else if (show.enter === "float") {
                    xPct = 22 + ease * 20;
                    yOff = -14 - Math.sin(k * Math.PI * 2) * 6;
                    opacity = Math.min(1, k * 1.8);
                } else if (show.enter === "shrink") {
                    xPct = 14 + ease * 24;
                    scale = 0.28 + ease * 0.72;
                    yOff = -Math.abs(Math.sin(k * Math.PI * 3)) * 8;
                } else if (show.enter === "leap") {
                    xPct = 10 + ease * 26;
                    yOff = -Math.sin(k * Math.PI) * 52;
                    frameIdx = k > 0.6 ? 1 : 0;
                } else if (show.enter === "hop") {
                    xPct = 12 + ease * 24;
                    yOff = -Math.abs(Math.sin(k * Math.PI * 4)) * 12;
                    frameIdx = Math.floor(elapsed / 150) % 2;
                } else {
                    xPct = 8 + ease * 24;
                    yOff = -Math.abs(Math.sin(k * Math.PI * 3)) * 5;
                    frameIdx = Math.floor(elapsed / 120) % 2;
                    ctx.fillStyle = show.col;
                    ctx.globalAlpha = 0.4;
                    for (let i = 0; i < 3; i++) {
                        ctx.fillRect(w * (xPct / 100) - 24 - i * 14, floorY - 52 + i * 16, 18, 3);
                    }
                    ctx.globalAlpha = 1;
                }

            // ==========================================
            // PHASE 2 (0.26 -> 0.78): 30 UNIQUE SUPERPOWER SHOWS
            // ==========================================
            } else if (p < 0.78) {
                const k = (p - 0.26) / 0.52; // 0..1 power window
                frameIdx = 1;

                ctx.save();
                ctx.shadowColor = show.col;
                ctx.shadowBlur = 12;

                // 1. HAWKEYE: Triple-fan explosive trick arrows
                if (c === "trick_arrows") {
                    xPct = 24;
                    const ak = Math.min(1, k * 1.5);
                    const angles = [-0.22, 0, 0.22];
                    angles.forEach((ang, idx) => {
                        const dist = ak * (w * 0.62);
                        const ax = w * 0.28 + Math.cos(ang) * dist;
                        const ay = floorY - 38 + Math.sin(ang) * dist * 0.55;
                        ctx.save();
                        ctx.translate(ax, ay);
                        ctx.rotate(ang);
                        ctx.fillStyle = "#ffffff";
                        ctx.fillRect(-20, -1.5, 20, 3);
                        ctx.fillStyle = idx === 1 ? "#ff4d6d" : show.col;
                        ctx.fillRect(0, -3.5, 7, 7);
                        ctx.restore();
                    });
                    if (ak >= 0.96 && !impactFired) {
                        impactFired = true;
                        flashAlpha = 0.55;
                        spawnBurst(w * 0.88, floorY - 38, 28, "#c77dff", "#ff6b6b", 200, 140);
                    }
                    if (ak >= 0.96) {
                        const bk = (k - 0.64) / 0.36;
                        if (bk > 0) {
                            ctx.strokeStyle = "#c77dff";
                            ctx.lineWidth = 4;
                            ctx.globalAlpha = Math.max(0, 1 - bk);
                            ctx.beginPath();
                            ctx.arc(w * 0.88, floorY - 38, bk * 52, 0, Math.PI * 2);
                            ctx.stroke();
                        }
                    }

                // 2. BLACK WIDOW: Acrobat flip + Dual Widow's Bite electro-baton lightning whips
                } else if (c === "widow_bite") {
                    xPct = 24 + Math.sin(k * Math.PI) * 34;
                    yOff = -Math.sin(k * Math.PI * 2) * 26;
                    const sx = w * (xPct / 100) + 14;
                    const sy = floorY - 36 + yOff;
                    for (let arc = 0; arc < 2; arc++) {
                        ctx.strokeStyle = arc === 0 ? "#4ce8ff" : "#ffffff";
                        ctx.lineWidth = arc === 0 ? 3.5 : 1.5;
                        ctx.beginPath();
                        ctx.moveTo(sx, sy);
                        for (let s = 1; s <= 7; s++) {
                            const tx = sx + (w * 0.88 - sx) * (s / 7);
                            const ty = sy + (arc === 0 ? -12 : 12) + (Math.random() - 0.5) * 22;
                            ctx.lineTo(tx, ty);
                        }
                        ctx.stroke();
                    }
                    if (Math.random() < 0.55) spawnBurst(w * 0.85, floorY - 36, 2, "#4ce8ff", "#ffffff", 130, 80);

                // 3. FALCON: Redwing drone sweep + twin wing-blade air-slash dive
                } else if (c === "redwing_dive") {
                    xPct = 14 + k * 70;
                    yOff = -36 + Math.sin(k * Math.PI * 1.5) * 24;
                    // Redwing drone flying ahead
                    const rx = w * (Math.min(0.95, (xPct + 18) / 100));
                    const ry = floorY - 62 + Math.cos(k * Math.PI * 4) * 6;
                    ctx.fillStyle = "#ff4747";
                    ctx.fillRect(rx - 8, ry - 3, 16, 5);
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(rx - 3, ry - 1, 6, 2);
                    // Twin scarlet laser beams from Redwing
                    ctx.strokeStyle = "#ff4747";
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.moveTo(rx, ry + 2);
                    ctx.lineTo(rx + 28, floorY);
                    ctx.stroke();
                    // Wing slipstream ribbons
                    ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(w * (xPct / 100) - 42, floorY - 30 + yOff);
                    ctx.lineTo(w * (xPct / 100) - 8, floorY - 30 + yOff);
                    ctx.stroke();

                // 4. ANT-MAN: Quantum shrink dash -> Giant-Man stomp!
                } else if (c === "giant_stomp") {
                    if (k < 0.42) {
                        const sk = k / 0.42;
                        xPct = 18 + sk * 34;
                        scale = 0.30;
                        yOff = -Math.abs(Math.sin(sk * Math.PI * 4)) * 12;
                        if (Math.random() < 0.7) spawnBurst(w * (xPct / 100), floorY - 12, 1, "#ff5c5c", "#ffffff", 60, 0);
                    } else {
                        const gk = (k - 0.42) / 0.58;
                        xPct = 52;
                        scale = 0.30 + Math.min(1, gk * 3.2) * 1.28;
                        yOff = gk < 0.28 ? -Math.sin((gk / 0.28) * Math.PI) * 32 : 0;
                        if (gk >= 0.28 && !impactFired) {
                            impactFired = true;
                            flashAlpha = 0.55;
                            spawnBurst(w * 0.52, floorY - 4, 24, "#ff5c5c", "#ffffff", 200, 320);
                        }
                        if (gk >= 0.28 && gk < 0.55) {
                            shakeX = (Math.random() - 0.5) * 9;
                            shakeY = (Math.random() - 0.5) * 6;
                        }
                        // Expanding Pym Particle Rings
                        ctx.strokeStyle = "#ff5c5c";
                        ctx.lineWidth = 3;
                        ctx.globalAlpha = Math.max(0, 1 - gk);
                        ctx.beginPath();
                        ctx.arc(w * 0.52, floorY - 26, gk * 76, 0, Math.PI * 2);
                        ctx.stroke();
                    }

                // 5. WINTER SOLDIER: Cybernetic arm ground punch + metallic crimson shockwave
                } else if (c === "cyber_quake") {
                    xPct = 34;
                    yOff = k < 0.22 ? -Math.sin((k / 0.22) * Math.PI) * 26 : 0;
                    if (k >= 0.22) {
                        const qk = (k - 0.22) / 0.78;
                        if (!impactFired) {
                            impactFired = true;
                            flashAlpha = 0.52;
                            spawnBurst(w * 0.38, floorY - 6, 22, "#cfd7e3", "#ff4747", 190, 280);
                        }
                        if (qk < 0.3) shakeX = (Math.random() - 0.5) * 8;
                        // Rolling jagged metallic ground spikes moving right
                        for (let i = 0; i < 6; i++) {
                            const spikeP = qk * 1.5 - i * 0.14;
                            if (spikeP > 0 && spikeP < 1) {
                                const sx = w * 0.42 + i * (w * 0.09);
                                const sh = Math.sin(spikeP * Math.PI) * 34;
                                ctx.fillStyle = i % 2 === 0 ? "#cfd7e3" : "#ff4747";
                                ctx.beginPath();
                                ctx.moveTo(sx - 8, floorY);
                                ctx.lineTo(sx, floorY - sh);
                                ctx.lineTo(sx + 8, floorY);
                                ctx.closePath();
                                ctx.fill();
                            }
                        }
                    }

                // 6. SPIDER-MAN: Dual-line skyline web-swing + sticky glowing web-net trap
                } else if (c === "web_trap") {
                    xPct = 16 + k * 66;
                    yOff = -Math.sin(k * Math.PI) * 48;
                    ctx.strokeStyle = "#ffffff";
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.moveTo(w * (xPct / 100) + 10, floorY - 40 + yOff);
                    ctx.lineTo(w * 0.76, 0);
                    ctx.stroke();
                    // Expand radial web-net on the right
                    if (k > 0.38) {
                        const wk = Math.min(1, (k - 0.38) / 0.45);
                        const wx = w * 0.82, wy = floorY - 46;
                        const wr = wk * 32;
                        ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
                        ctx.lineWidth = 1.6;
                        for (let i = 0; i < 8; i++) {
                            const a = (i * Math.PI) / 4;
                            ctx.beginPath();
                            ctx.moveTo(wx, wy);
                            ctx.lineTo(wx + Math.cos(a) * wr, wy + Math.sin(a) * wr);
                            ctx.stroke();
                        }
                        [0.45, 0.85].forEach((m) => {
                            ctx.beginPath();
                            ctx.arc(wx, wy, wr * m, 0, Math.PI * 2);
                            ctx.stroke();
                        });
                    }

                // 7. BLACK PANTHER: Kinetic charge -> full-stage purple Vibranium shockwave
                } else if (c === "kinetic_pulse") {
                    xPct = 46;
                    const cx = w * 0.46, cy = floorY - 34;
                    if (k < 0.36) {
                        // Inward kinetic absorption arcs
                        const ck = k / 0.36;
                        for (let i = 0; i < 8; i++) {
                            const a = (i * Math.PI * 2) / 8 + ck * 3;
                            const dist = (1 - ck) * 58 + 10;
                            ctx.fillStyle = i % 2 === 0 ? "#c585ff" : "#ffffff";
                            ctx.fillRect(cx + Math.cos(a) * dist - 2, cy + Math.sin(a) * dist - 2, 5, 5);
                        }
                    } else {
                        const pk = (k - 0.36) / 0.64;
                        if (!impactFired) {
                            impactFired = true;
                            flashAlpha = 0.65;
                            spawnBurst(cx, cy, 32, "#c585ff", "#ffffff", 240, 40);
                        }
                        if (pk < 0.28) shakeX = (Math.random() - 0.5) * 9;
                        const rad = pk * w * 0.62;
                        ctx.strokeStyle = "#c585ff";
                        ctx.lineWidth = 6 * (1 - pk) + 1.5;
                        ctx.globalAlpha = Math.max(0, 1 - pk);
                        ctx.beginPath();
                        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
                        ctx.stroke();
                        ctx.strokeStyle = "#ffffff";
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
                        ctx.stroke();
                    }

                // 8. CAPTAIN AMERICA: Multi-wall Vibranium star-shield ricochet
                } else if (c === "shield_bounce") {
                    xPct = 24;
                    const pts = [
                        [w * 0.28, floorY - 38],
                        [w * 0.88, floorY - 56],
                        [w * 0.62, 24],
                        [w * 0.88, floorY - 22],
                        [w * 0.28, floorY - 38]
                    ];
                    const segF = k * (pts.length - 1);
                    const segI = Math.min(pts.length - 2, Math.floor(segF));
                    const localT = segF - segI;
                    const sx = pts[segI][0] + (pts[segI + 1][0] - pts[segI][0]) * localT;
                    const sy = pts[segI][1] + (pts[segI + 1][1] - pts[segI][1]) * localT;

                    // Ricochet spark burst on bounce corners
                    if (segI === 1 && !impactFired) {
                        impactFired = true;
                        spawnBurst(pts[1][0], pts[1][1], 14, "#ffffff", "#3b82f6", 150, 60);
                    }
                    if (segI === 3 && !impact2Fired) {
                        impact2Fired = true;
                        spawnBurst(pts[3][0], pts[3][1], 14, "#ff3b3b", "#ffffff", 150, 60);
                    }

                    // Draw ricochet trail
                    ctx.strokeStyle = "rgba(90, 165, 255, 0.55)";
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(pts[0][0], pts[0][1]);
                    for (let i = 1; i <= segI; i++) ctx.lineTo(pts[i][0], pts[i][1]);
                    ctx.lineTo(sx, sy);
                    ctx.stroke();

                    // Shield disc
                    ctx.fillStyle = "#ff3b3b";
                    ctx.beginPath(); ctx.arc(sx, sy, 12, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = "#ffffff";
                    ctx.beginPath(); ctx.arc(sx, sy, 8, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = "#2563eb";
                    ctx.beginPath(); ctx.arc(sx, sy, 4.5, 0, Math.PI * 2); ctx.fill();

                // 9. HULK: Screen-shaking thunder-smash + flying green-lit pixel boulders
                } else if (c === "hulk_boulders") {
                    if (k < 0.24) {
                        const jk = k / 0.24;
                        xPct = 36 + jk * 14;
                        yOff = -Math.sin(jk * Math.PI) * 58;
                    } else {
                        xPct = 50;
                        const sk = (k - 0.24) / 0.76;
                        if (!impactFired) {
                            impactFired = true;
                            flashAlpha = 0.72;
                            spawnBurst(w * 0.5, floorY - 4, 34, "#7cff47", "#b7c4b0", 240, 390);
                        }
                        if (sk < 0.42) {
                            shakeX = (Math.random() - 0.5) * 12;
                            shakeY = (Math.random() - 0.5) * 8;
                        }
                        // Flying pixel rock chunks
                        for (let b = 0; b < 6; b++) {
                            const dir = b % 2 === 0 ? -1 : 1;
                            const bx = w * 0.5 + dir * (16 + b * 14) * sk * 2.2;
                            const by = floorY - Math.sin(Math.min(1, sk * 1.4) * Math.PI) * (36 + b * 9);
                            ctx.fillStyle = b % 2 === 0 ? "#5a6359" : "#7cff47";
                            ctx.fillRect(Math.round(bx), Math.round(by), 8, 8);
                        }
                        const r = sk * w * 0.5;
                        ctx.strokeStyle = "#7cff47";
                        ctx.lineWidth = 4;
                        ctx.globalAlpha = Math.max(0, 1 - sk);
                        ctx.beginPath();
                        ctx.ellipse(w * 0.5, floorY, r, Math.max(6, r * 0.22), 0, 0, Math.PI * 2);
                        ctx.stroke();
                    }

                // 10. IRON MAN: Thruster hover + chest Unibeam + arcing shoulder micro-missiles
                } else if (c === "unibeam_salvo") {
                    xPct = 24;
                    yOff = -24 + Math.sin(k * Math.PI * 6) * 3;
                    const by = floorY - 38 + yOff;
                    if (!impactFired && k > 0.14) {
                        impactFired = true;
                        flashAlpha = 0.48;
                    }
                    // Boot thruster flames
                    ctx.fillStyle = "#ff9b30";
                    ctx.fillRect(w * 0.24 - 6, floorY - 12 + yOff, 4, 10 + Math.random() * 8);
                    ctx.fillRect(w * 0.24 + 2, floorY - 12 + yOff, 4, 10 + Math.random() * 8);

                    // Main cyan Unibeam
                    const bw = Math.min(1, k * 2.3) * (w * 0.72);
                    ctx.fillStyle = "#4ce8ff";
                    ctx.globalAlpha = 0.82;
                    ctx.fillRect(w * 0.28, by - 11, bw, 22);
                    ctx.fillStyle = "#ffffff";
                    ctx.globalAlpha = 1;
                    ctx.fillRect(w * 0.28, by - 4, bw, 8);

                    // 3 Shoulder micro-missiles arcing over top
                    for (let m = 0; m < 3; m++) {
                        const mk = (k * 1.8 - m * 0.2);
                        if (mk > 0 && mk < 1) {
                            const mx = w * 0.28 + mk * (w * 0.65);
                            const my = by - 16 - Math.sin(mk * Math.PI) * 38 + m * 6;
                            ctx.fillStyle = "#ffe066";
                            ctx.fillRect(mx, my, 9, 4);
                        }
                    }
                    if (Math.random() < 0.65) spawnBurst(w * 0.28 + bw, by, 2, "#4ce8ff", "#ffffff", 130, 60);

                // 11. THOR: Triple-bolt branching sky lightning storm + floor plasma arcs
                } else if (c === "mjolnir_storm") {
                    xPct = 46;
                    yOff = -14 + Math.sin(k * Math.PI * 6) * 3;
                    if (!impactFired && k > 0.08) {
                        impactFired = true;
                        flashAlpha = 0.80;
                        spawnBurst(w * 0.46, floorY - 22, 30, "#4ce8ff", "#ffffff", 220, 120);
                    }
                    if (k < 0.88) {
                        shakeX = (Math.random() - 0.5) * 7;
                        [-44, 0, 44].forEach((offX, idx) => {
                            ctx.strokeStyle = idx === 1 ? "#ffffff" : "#4ce8ff";
                            ctx.lineWidth = idx === 1 ? 4 : 2.5;
                            ctx.beginPath();
                            let lx = w * 0.46 + offX + (Math.random() - 0.5) * 14;
                            ctx.moveTo(lx, 0);
                            for (let y = 14; y < floorY; y += 14) {
                                lx += (Math.random() - 0.5) * 26;
                                ctx.lineTo(lx, y);
                            }
                            ctx.stroke();
                        });
                    }

                // 12. DOCTOR STRANGE: Green Eye of Agamotto Time-Rings + Mirror Dimension glass shards
                } else if (c === "time_mirror") {
                    xPct = 46;
                    yOff = -14 + Math.sin(k * Math.PI * 4) * 5;
                    const cx = w * 0.46, cy = floorY - 40 + yOff;
                    // Green Time-Stone concentric clock rings
                    ctx.save();
                    ctx.translate(cx, cy);
                    ctx.strokeStyle = "#3ef08b";
                    ctx.lineWidth = 2.5;
                    ctx.beginPath(); ctx.arc(0, 0, 26 + Math.sin(k * Math.PI) * 16, 0, Math.PI * 2); ctx.stroke();
                    ctx.rotate(k * Math.PI * 3);
                    ctx.strokeStyle = "#b8ffd4";
                    ctx.strokeRect(-18, -18, 36, 36);
                    // Orbiting crystalline Mirror Dimension glass triangles
                    for (let i = 0; i < 6; i++) {
                        const a = (i * Math.PI * 2) / 6 - k * 4.5;
                        const dist = 42 + Math.sin(k * Math.PI) * 24;
                        ctx.save();
                        ctx.translate(Math.cos(a) * dist, Math.sin(a) * dist * 0.65);
                        ctx.rotate(a + k * 5);
                        ctx.fillStyle = "rgba(180, 240, 255, 0.55)";
                        ctx.strokeStyle = "#ffffff";
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.moveTo(0, -10); ctx.lineTo(9, 8); ctx.lineTo(-9, 8); ctx.closePath();
                        ctx.fill(); ctx.stroke();
                        ctx.restore();
                    }
                    ctx.restore();

                // 13. SCARLET WITCH: Levitating crimson Chaos Magic tendrils + Hex reality grid
                } else if (c === "chaos_hex") {
                    xPct = 50;
                    yOff = -24 + Math.sin(k * Math.PI * 4) * 5;
                    const cx = w * 0.5, cy = floorY - 44 + yOff;
                    if (!impactFired && k > 0.2) {
                        impactFired = true;
                        flashAlpha = 0.42;
                        spawnBurst(cx, cy, 24, "#ff2e55", "#ffc2cf", 180, 0);
                    }
                    // Hexagonal Reality Barrier Ripple
                    const hr = 24 + k * 66;
                    ctx.strokeStyle = "#ff2e55";
                    ctx.lineWidth = 3;
                    ctx.globalAlpha = Math.max(0.15, 1 - k * 0.65);
                    ctx.beginPath();
                    for (let i = 0; i <= 6; i++) {
                        const a = (i * Math.PI * 2) / 6 + k * 1.4;
                        const hx = cx + Math.cos(a) * hr;
                        const hy = cy + Math.sin(a) * hr * 0.72;
                        if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
                    }
                    ctx.stroke();
                    // Swirling Crimson Wisps
                    ctx.globalAlpha = 1;
                    for (let s = 0; s < 4; s++) {
                        const a = k * 8 + (s * Math.PI) / 2;
                        ctx.fillStyle = s % 2 === 0 ? "#ff2e55" : "#ff8da3";
                        ctx.beginPath();
                        ctx.arc(cx + Math.cos(a) * 34, cy + Math.sin(a) * 20, 5, 0, Math.PI * 2);
                        ctx.fill();
                    }

                // 14. CAPTAIN MARVEL: Binary ignition + diagonal golden photon meteor dash
                } else if (c === "binary_meteor") {
                    xPct = 12 + k * 76;
                    yOff = -10 - Math.sin(k * Math.PI) * 54;
                    const mx = w * (xPct / 100), my = floorY - 36 + yOff;
                    // Blazing Binary Aura Cone
                    const grd = ctx.createRadialGradient(mx, my, 4, mx, my, 42);
                    grd.addColorStop(0, "rgba(255, 255, 255, 0.92)");
                    grd.addColorStop(0.45, "rgba(255, 224, 102, 0.62)");
                    grd.addColorStop(1, "rgba(255, 110, 64, 0)");
                    ctx.fillStyle = grd;
                    ctx.beginPath(); ctx.arc(mx, my, 42, 0, Math.PI * 2); ctx.fill();
                    if (Math.random() < 0.8) spawnBurst(mx - 16, my, 2, "#ffe066", "#ff6b4a", 130, 0);

                // 15. SENTRY: Radiant Golden Solar Nova + 16 corona rays & plasma rings
                } else if (c === "solar_nova") {
                    xPct = 50;
                    yOff = -24 + Math.sin(k * Math.PI * 4) * 4;
                    const cx = w * 0.5, cy = floorY - 46 + yOff;
                    if (!impactFired && k > 0.18) {
                        impactFired = true;
                        flashAlpha = 0.85;
                        spawnBurst(cx, cy, 36, "#fff099", "#ffffff", 250, 15);
                    }
                    for (let i = 0; i < 16; i++) {
                        const a = (i * Math.PI * 2) / 16 + k * 2.5;
                        const len = 34 + Math.sin(k * Math.PI) * 98;
                        ctx.strokeStyle = i % 2 === 0 ? "#fff099" : "#ffffff";
                        ctx.lineWidth = 3.5;
                        ctx.beginPath();
                        ctx.moveTo(cx, cy);
                        ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len * 0.65);
                        ctx.stroke();
                    }
                    ctx.strokeStyle = "#ffe066";
                    ctx.lineWidth = 3;
                    ctx.beginPath(); ctx.arc(cx, cy, 24 + k * 62, 0, Math.PI * 2); ctx.stroke();

                // 16. KATE BISHOP: Neon Bullseye Target pops up + Trick Arrow dead-center hit!
                } else if (c === "bullseye_shot") {
                    xPct = 22;
                    const tx = w * 0.84, ty = floorY - 42;
                    // Draw glowing Bullseye Target
                    const popS = Math.min(1, k * 4.5);
                    [20, 13, 6].forEach((r, idx) => {
                        ctx.fillStyle = idx === 1 ? "#ffffff" : "#d08cff";
                        ctx.beginPath(); ctx.arc(tx, ty, r * popS, 0, Math.PI * 2); ctx.fill();
                    });
                    // Fast purple arrow piercing center
                    const ak = Math.min(1, Math.max(0, (k - 0.18) * 1.9));
                    const ax = w * 0.28 + ak * (tx - w * 0.28);
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(ax - 24, ty - 1.5, 24, 3);
                    ctx.fillStyle = "#ff4d94";
                    ctx.fillRect(ax, ty - 3, 6, 6);
                    if (ak >= 0.98 && !impactFired) {
                        impactFired = true;
                        flashAlpha = 0.45;
                        spawnBurst(tx, ty, 24, "#d08cff", "#ffffff", 180, 90);
                    }

                // 17. MS. MARVEL: Glowing purple-gold crystal stepping stones + giant hard-light Embiggen fist!
                } else if (c === "embiggen_fist") {
                    xPct = 26 + k * 14;
                    yOff = -18;
                    const fx = w * (xPct / 100) + 18 + Math.sin(k * Math.PI) * (w * 0.44);
                    const fy = floorY - 44;
                    // Hard-light stepping platforms underneath
                    [0.24, 0.36, 0.48].forEach((pxNorm, i) => {
                        ctx.fillStyle = i % 2 === 0 ? "rgba(199, 125, 255, 0.72)" : "rgba(255, 224, 102, 0.72)";
                        ctx.fillRect(w * pxNorm - 14, floorY - 12 - i * 8, 28, 5);
                    });
                    // Giant glowing crystal fist
                    ctx.fillStyle = "rgba(199, 125, 255, 0.85)";
                    ctx.strokeStyle = "#ffe066";
                    ctx.lineWidth = 3;
                    ctx.fillRect(fx - 18, fy - 18, 36, 34);
                    ctx.strokeRect(fx - 18, fy - 18, 36, 34);
                    if (k > 0.45 && !impactFired) {
                        impactFired = true;
                        flashAlpha = 0.42;
                        spawnBurst(fx + 18, fy, 20, "#c77dff", "#ffe066", 170, 90);
                    }

                // 18. RED GUARDIAN: Heavy leaping shield-slam creating a crimson-star shockwave dome
                } else if (c === "red_slam") {
                    if (k < 0.28) {
                        const jk = k / 0.28;
                        xPct = 34 + jk * 16;
                        yOff = -Math.sin(jk * Math.PI) * 52;
                    } else {
                        xPct = 50;
                        const sk = (k - 0.28) / 0.72;
                        if (!impactFired) {
                            impactFired = true;
                            flashAlpha = 0.62;
                            spawnBurst(w * 0.5, floorY - 6, 26, "#ff4747", "#ffffff", 210, 290);
                        }
                        if (sk < 0.32) shakeX = (Math.random() - 0.5) * 10;
                        // Expanding Red Star Dome
                        const dr = sk * 84;
                        ctx.strokeStyle = "#ff4747";
                        ctx.fillStyle = "rgba(255, 71, 71, 0.22)";
                        ctx.lineWidth = 4;
                        ctx.globalAlpha = Math.max(0, 1 - sk);
                        ctx.beginPath();
                        ctx.arc(w * 0.5, floorY, dr, Math.PI, 0);
                        ctx.fill(); ctx.stroke();
                    }

                // 19. MOON KNIGHT: Twin Spinning Crescent Moons Thrown Like Boomerangs!
                } else if (c === "moon_boomerang") {
                    xPct = 24 + Math.sin(k * Math.PI) * 10;
                    yOff = -Math.sin(k * Math.PI * 2) * 14;
                    const handX = w * (xPct / 100) + 14;
                    const handY = floorY - 38 + yOff;

                    // Launch 2 spinning silver-white crescent moons on wide sweeping boomerang loops
                    [0, 0.16].forEach((delay, idx) => {
                        const bk = Math.min(1, Math.max(0, (k - delay) / (1 - delay)));
                        if (bk <= 0) return;

                        // Parametric boomerang ellipse: goes out upper arc, curves back lower arc into hand
                        const theta = bk * Math.PI * 2;
                        const reachX = w * (idx === 0 ? 0.62 : 0.48);
                        const arcH = idx === 0 ? 44 : 28;
                        const cx = handX + Math.sin(bk * Math.PI) * reachX;
                        const cy = handY - Math.sin(theta) * arcH;

                        // Moonlight motion trail (4 fading crescent ghosts)
                        for (let tr = 1; tr <= 4; tr++) {
                            const tbk = Math.max(0, bk - tr * 0.032);
                            const tx = handX + Math.sin(tbk * Math.PI) * reachX;
                            const ty = handY - Math.sin(tbk * Math.PI * 2) * arcH;
                            ctx.save();
                            ctx.globalAlpha = (5 - tr) * 0.12;
                            drawCrescentMoon(ctx, tx, ty, 11 - tr, tbk * 24 + idx * 2, "#70e8ff", "#70e8ff");
                            ctx.restore();
                        }

                        // Main spinning silver crescent boomerang
                        drawCrescentMoon(ctx, cx, cy, 12, bk * 26 + idx * 2, "#ffffff", "#70e8ff");

                        // Bright star glint at the apex of the boomerang throw!
                        if (bk > 0.46 && bk < 0.56 && !impactFired && idx === 0) {
                            impactFired = true;
                            flashAlpha = 0.36;
                            spawnBurst(cx, cy, 20, "#ffffff", "#70e8ff", 165, 30);
                        }
                    });

                // 20. SHANG-CHI: Ten Rings dragon-serpent helix wave weaving across the stage
                } else if (c === "dragon_rings") {
                    xPct = 28 + k * 24;
                    const startX = w * (xPct / 100) + 10;
                    const baseY = floorY - 40;
                    for (let i = 0; i < 10; i++) {
                        const rk = Math.max(0, k * 1.4 - i * 0.06);
                        const rx = startX + Math.sin(Math.min(1, rk) * Math.PI) * (w * 0.56);
                        const ry = baseY + Math.sin(k * 12 + i * 0.75) * 24;
                        ctx.strokeStyle = i % 2 === 0 ? "#4ce8ff" : "#ffe066";
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.arc(rx, ry, 7, 0, Math.PI * 2);
                        ctx.stroke();
                    }
                    if (!impactFired && k > 0.4) {
                        impactFired = true;
                        spawnBurst(w * 0.78, baseY, 22, "#4ce8ff", "#ffe066", 170, 30);
                    }

                // 21. OKOYE: Golden Vibranium spear spin + vaulting golden flame thrust
                } else if (c === "spear_vault") {
                    xPct = 22 + Math.sin(k * Math.PI) * 52;
                    yOff = -Math.sin(k * Math.PI) * 34;
                    const sx = w * (xPct / 100) + 12, sy = floorY - 38 + yOff;
                    ctx.save();
                    ctx.translate(sx, sy);
                    ctx.rotate(k * Math.PI * 6);
                    ctx.strokeStyle = "#f7c948";
                    ctx.lineWidth = 4;
                    ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(28, 0); ctx.stroke();
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(24, -4, 8, 8);
                    ctx.restore();
                    if (Math.random() < 0.65) spawnBurst(sx, sy, 2, "#f7c948", "#ff6b35", 110, 60);

                // 22. NEBULA: Cybernetic holo-blade dash + violet-cyan glitch slash trails
                } else if (c === "holo_slash") {
                    xPct = 16 + k * 68;
                    const cx = w * (xPct / 100);
                    const cy = floorY - 38;
                    // Digital scanline afterimages
                    for (let g = 1; g <= 3; g++) {
                        ctx.fillStyle = g % 2 === 0 ? "rgba(76, 232, 255, 0.35)" : "rgba(199, 125, 255, 0.35)";
                        ctx.fillRect(cx - g * 18, cy - 16 + g * 4, 24, 4);
                        ctx.fillRect(cx - g * 14, cy + 8 - g * 3, 20, 3);
                    }
                    // Twin cybernetic arc slashes
                    ctx.strokeStyle = "#4ce8ff";
                    ctx.lineWidth = 3.5;
                    ctx.beginPath(); ctx.arc(cx + 12, cy, 24, -1.1, 1.1); ctx.stroke();
                    ctx.strokeStyle = "#c77dff";
                    ctx.lineWidth = 2.5;
                    ctx.beginPath(); ctx.arc(cx + 6, cy, 18, -1.3, 1.3); ctx.stroke();

                // 23. ROCKET: Jetpack hover recoil + heavy plasma cannon blasts & smoke rings
                } else if (c === "jetpack_cannon") {
                    xPct = 26 - Math.sin(k * Math.PI * 6) * 4;
                    yOff = -22 + Math.cos(k * Math.PI * 4) * 5;
                    const gx = w * (xPct / 100) + 18, gy = floorY - 36 + yOff;
                    // Jetpack flame
                    ctx.fillStyle = "#ff9b30";
                    ctx.fillRect(gx - 28, gy + 10, 6, 12 + Math.random() * 8);
                    // 3 heavy plasma cannon shells
                    for (let b = 0; b < 3; b++) {
                        const bk = (k * 2.2 + b * 0.33) % 1;
                        const bx = gx + bk * (w * 0.64);
                        ctx.fillStyle = "#ff9b30";
                        ctx.beginPath(); ctx.arc(bx, gy, 7, 0, Math.PI * 2); ctx.fill();
                        ctx.fillStyle = "#ffffff";
                        ctx.beginPath(); ctx.arc(bx, gy, 3.5, 0, Math.PI * 2); ctx.fill();
                        // Recoil smoke ring
                        ctx.strokeStyle = "rgba(255, 225, 160, 0.55)";
                        ctx.lineWidth = 2;
                        ctx.beginPath(); ctx.ellipse(gx + 8, gy, 4, 10 + bk * 10, 0, 0, Math.PI * 2); ctx.stroke();
                    }

                // 24. STAR-LORD: Jet-boot strafe + dual blue/red Element Guns + floating 8-bit music notes!
                } else if (c === "walkman_guns") {
                    xPct = 22 + Math.sin(k * Math.PI * 2) * 14;
                    yOff = -16 - Math.abs(Math.sin(k * Math.PI * 3)) * 12;
                    const gx = w * (xPct / 100) + 14, gy = floorY - 38 + yOff;
                    // Dual alternating Element Gun shots (Ice Blue & Plasma Red)
                    for (let b = 0; b < 4; b++) {
                        const bk = (k * 2.8 + b * 0.25) % 1;
                        const bx = gx + bk * (w * 0.64);
                        const by = gy + (b % 2 === 0 ? -7 : 7);
                        ctx.fillStyle = b % 2 === 0 ? "#4ce8ff" : "#ff5c5c";
                        ctx.fillRect(bx, by, 16, 4);
                    }
                    // Floating 8-bit Walkman Music Notes!
                    ctx.font = "bold 14px monospace";
                    ["♪", "♫", "♪"].forEach((sym, i) => {
                        const nx = gx - 16 - i * 16 + Math.sin(k * 8 + i) * 6;
                        const ny = gy - 16 - ((k * 45 + i * 18) % 44);
                        ctx.fillStyle = i % 2 === 0 ? "#ffe066" : "#ff8da3";
                        ctx.fillText(sym, nx, ny);
                    });

                // 25. WOLVERINE: Berserker dash carving giant glowing silver X-CLAW cross-slashes!
                } else if (c === "x_claws") {
                    xPct = 18 + Math.sin(k * Math.PI) * 58;
                    const cx = w * 0.56, cy = floorY - 42;
                    if (!impactFired && k > 0.25) {
                        impactFired = true;
                        flashAlpha = 0.50;
                        spawnBurst(cx, cy, 26, "#ffffff", "#f7c948", 210, 140);
                    }
                    // Giant glowing triple-claw X cross-slash
                    const sl = Math.min(1, k * 2.2) * 44;
                    [-7, 0, 7].forEach((off) => {
                        ctx.strokeStyle = off === 0 ? "#ffffff" : "#cfe4ff";
                        ctx.lineWidth = off === 0 ? 4 : 2.5;
                        ctx.beginPath();
                        ctx.moveTo(cx - sl + off, cy - sl);
                        ctx.lineTo(cx + sl + off, cy + sl);
                        ctx.stroke();
                        if (k > 0.28) {
                            ctx.beginPath();
                            ctx.moveTo(cx + sl + off, cy - sl);
                            ctx.lineTo(cx - sl + off, cy + sl);
                            ctx.stroke();
                        }
                    });

                // 26. GROOT: Happy hop sprouting lush emerald vines & golden flowers across terrace
                } else if (c === "vine_bloom") {
                    xPct = 22 + k * 54;
                    yOff = -Math.abs(Math.sin(k * Math.PI * 6)) * 10;
                    for (let i = 0; i < 8; i++) {
                        if (k > i * 0.10) {
                            const vx = w * (0.14 + i * 0.10);
                            const vh = Math.min(38, (k - i * 0.10) * 95);
                            ctx.fillStyle = "#3fa34d";
                            ctx.fillRect(vx, floorY - vh, 4, vh);
                            ctx.fillStyle = i % 2 === 0 ? "#8cf069" : "#ffe066";
                            ctx.fillRect(vx - 4, floorY - vh - 5, 12, 6);
                        }
                    }

                // 27. MANTIS: Bioluminescent soothing empathy rings + floating glowing dream orbs
                } else if (c === "empathy_orbs") {
                    xPct = 50;
                    yOff = -14 + Math.sin(k * Math.PI * 4) * 5;
                    const cx = w * 0.5, cy = floorY - 40 + yOff;
                    for (let r = 0; r < 3; r++) {
                        const rk = (k * 1.6 + r * 0.33) % 1;
                        ctx.strokeStyle = "#a8ff78";
                        ctx.lineWidth = 2.5;
                        ctx.globalAlpha = Math.max(0, 1 - rk);
                        ctx.beginPath(); ctx.arc(cx, cy, 14 + rk * 72, 0, Math.PI * 2); ctx.stroke();
                    }
                    ctx.globalAlpha = 1;
                    for (let o = 0; o < 7; o++) {
                        const ox = cx + Math.sin(k * 4 + o * 1.2) * (24 + o * 10);
                        const oy = floorY - 14 - ((k * 70 + o * 14) % 78);
                        ctx.fillStyle = o % 2 === 0 ? "#a8ff78" : "#ffffff";
                        ctx.beginPath(); ctx.arc(ox, oy, 3.5, 0, Math.PI * 2); ctx.fill();
                    }

                // 28. WONG: Opens crackling Kamar-Taj portal summoning floating golden mystic relics
                } else if (c === "relic_portal") {
                    xPct = 30;
                    const px = w * 0.74, py = floorY - 44;
                    const pr = Math.sin(Math.min(1, k * 1.1) * Math.PI) * 34;
                    // Crackling orange sling-ring portal on right
                    ctx.strokeStyle = "#ff9b30";
                    ctx.lineWidth = 4;
                    ctx.beginPath(); ctx.ellipse(px, py, pr * 0.6, Math.max(2, pr), 0, 0, Math.PI * 2); ctx.stroke();
                    // Floating golden mystic relics emerging from portal
                    for (let r = 0; r < 3; r++) {
                        const rx = px - k * (40 + r * 26);
                        const ry = py + (r - 1) * 18 + Math.sin(k * 8 + r) * 5;
                        ctx.fillStyle = "#ffe299";
                        ctx.strokeStyle = "#ff9b30";
                        ctx.lineWidth = 2;
                        ctx.fillRect(rx - 5, ry - 5, 10, 10);
                        ctx.strokeRect(rx - 5, ry - 5, 10, 10);
                    }
                    if (Math.random() < 0.6) spawnBurst(px, py, 1, "#ff9b30", "#ffe299", 90, 60);

                // 29. VISION: Phases translucent through air + focused golden Mind Stone forehead laser
                } else if (c === "mind_phase") {
                    xPct = 28;
                    yOff = -28 + Math.sin(k * Math.PI * 4) * 4;
                    opacity = 0.58 + 0.42 * Math.abs(Math.cos(k * Math.PI * 3));
                    const lx = w * 0.30, ly = floorY - 54 + yOff;
                    const lw = Math.min(1, k * 2.2) * (w * 0.66);
                    // Focused golden Mind Stone beam
                    ctx.fillStyle = "#ffe666";
                    ctx.fillRect(lx, ly - 5, lw, 10);
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(lx, ly - 2, lw, 4);
                    // Cyan density-phase halo
                    ctx.strokeStyle = "rgba(76, 232, 255, 0.75)";
                    ctx.lineWidth = 2;
                    ctx.beginPath(); ctx.arc(w * 0.28, floorY - 36 + yOff, 26, 0, Math.PI * 2); ctx.stroke();

                // 30. ANCIENT ONE: Golden Astral Projection twin split + twin spinning Tao-mandala fans!
                } else if (c === "astral_split") {
                    xPct = 50;
                    yOff = -12;
                    const cx = w * 0.5, cy = floorY - 38;
                    const sep = Math.sin(k * Math.PI) * 54;
                    // Twin golden Astral Silhouettes separating left & right
                    [-sep, sep].forEach((dx) => {
                        ctx.save();
                        ctx.globalAlpha = 0.62;
                        ctx.fillStyle = "#ffe066";
                        ctx.fillRect(cx + dx - 8, cy - 16, 16, 30);
                        ctx.fillStyle = "#ffffff";
                        ctx.fillRect(cx + dx - 4, cy - 22, 8, 8);
                        // Spinning Tao energy fan on each astral twin
                        ctx.translate(cx + dx, cy);
                        ctx.rotate(k * Math.PI * (dx > 0 ? 5 : -5));
                        ctx.strokeStyle = "#ffffff";
                        ctx.lineWidth = 2.5;
                        ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 1.4); ctx.stroke();
                        ctx.restore();
                    });
                }

                ctx.restore();

            // ==========================================
            // PHASE 3 (0.78 -> 1.00): VICTORY SETTLE
            // ==========================================
            } else {
                const k = (p - 0.78) / 0.22;
                xPct = 50;
                yOff = -Math.sin((1 - k) * Math.PI * 0.5) * 8;
                frameIdx = k < 0.35 ? 1 : 0;
            }

            // Update & Draw Physics Particles
            for (let i = particles.length - 1; i >= 0; i--) {
                const pt = particles[i];
                pt.life -= dt;
                if (pt.life <= 0) { particles.splice(i, 1); continue; }
                pt.vy += pt.g * dt;
                pt.x += pt.vx * dt;
                pt.y += pt.vy * dt;
                ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
                ctx.fillStyle = pt.col;
                ctx.fillRect(Math.round(pt.x), Math.round(pt.y), Math.round(pt.size), Math.round(pt.size));
            }
            ctx.globalAlpha = 1;

            // Impact Flash Overlay
            if (flashAlpha > 0) {
                ctx.fillStyle = `rgba(255, 255, 255, ${flashAlpha.toFixed(3)})`;
                ctx.fillRect(0, 0, w, h);
                flashAlpha = Math.max(0, flashAlpha - dt * 2.8);
            }

            if (frameIdx !== lastFrameIdx) {
                lastFrameIdx = frameIdx;
                actor.innerHTML = getSpriteSVG(item.art, frameIdx);
            }

            actor.style.left = `${xPct.toFixed(1)}%`;
            actor.style.opacity = String(opacity);
            actor.style.transform = `translate(-50%, ${Math.round(yOff)}px) scale(${scale})`;
            arena.style.transform = (shakeX || shakeY) ? `translate(${shakeX.toFixed(1)}px, ${shakeY.toFixed(1)}px)` : "";

            if (p < 1) {
                activeRaf = requestAnimationFrame(tick);
            } else {
                activeRaf = null;
                arena.style.transform = "";
                renderIdle(containerEl, item);
            }
        }

        activeRaf = requestAnimationFrame(tick);
    }

    window.FocusFlowHeroStage = {
        play,
        renderIdle,
        stop,
        HERO_SHOW
    };
})();
