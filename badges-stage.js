// ==========================================
// FOCUSFLOW 5-SECOND 2D ARCADE HERO ARENA (badges-stage.js — v26)
// 100% Pure Code • Zero External Downloads • Zero Robotic TTS
// 4 Dark Pixel Arenas • Unique Entrances • Particle Physics & Impact Flashes
// Exact 30 Dialogues • Retro Arcade Character Voice Blips & Layered SFX
// ==========================================
(function () {
    const DURATION_MS = 5000;

    // 30 Heroes: Exact Dialogues, Arena Backdrop, Entrance, Power FX & Arcade Voice Blip
    const HERO_SHOW = {
        // Study 1..15
        hawkeye:       { bg: "rooftop", enter: "dash",    choreo: "arrow",     col: "#c77dff", hi: "#ffffff", vFreq: 250, vWave: "triangle", line: "You didn't see that coming?" },
        widow:         { bg: "rooftop", enter: "dash",    choreo: "baton",     col: "#4ce8ff", hi: "#e0fcff", vFreq: 360, vWave: "triangle", line: "I've got red in my ledger." },
        falcon:        { bg: "rooftop", enter: "fly",     choreo: "fly",       col: "#ff4747", hi: "#ffffff", vFreq: 240, vWave: "triangle", line: "On your left." },
        antman:        { bg: "battle",  enter: "shrink",  choreo: "shrink",    col: "#ff5c5c", hi: "#ffffff", vFreq: 310, vWave: "square",   line: "I'm Ant-Man!" },
        wintersoldier: { bg: "battle",  enter: "dash",    choreo: "shock",     col: "#cfd7e3", hi: "#ff4747", vFreq: 165, vWave: "sawtooth", line: "Who the hell is Bucky?" },
        spiderman:     { bg: "rooftop", enter: "webdrop", choreo: "web",       col: "#ffffff", hi: "#ff4d4d", vFreq: 390, vWave: "triangle", line: "With great power comes great responsibility." },
        panther:       { bg: "grove",   enter: "dash",    choreo: "claws",     col: "#c585ff", hi: "#ffffff", vFreq: 190, vWave: "triangle", line: "Wakanda Forever!" },
        cap:           { bg: "rooftop", enter: "leap",    choreo: "shield",    col: "#ff3b3b", hi: "#3b82f6", vFreq: 215, vWave: "triangle", line: "I can do this all day." },
        hulk:          { bg: "battle",  enter: "leap",    choreo: "smash",     col: "#7cff47", hi: "#e8ffdb", vFreq: 88,  vWave: "sawtooth", line: "Hulk smash!" },
        ironman:       { bg: "rooftop", enter: "fly",     choreo: "beam",      col: "#4ce8ff", hi: "#ffffff", vFreq: 265, vWave: "square",   line: "I am Iron Man." },
        thor:          { bg: "battle",  enter: "bifrost", choreo: "lightning", col: "#4ce8ff", hi: "#ffffff", vFreq: 135, vWave: "sawtooth", line: "Bring me Thanos!" },
        strange:       { bg: "cosmic",  enter: "portal",  choreo: "mandala",   col: "#ff9b30", hi: "#fff0b3", vFreq: 205, vWave: "sine",     line: "Dormammu, I've come to bargain." },
        scarlet:       { bg: "cosmic",  enter: "float",   choreo: "hex",       col: "#ff2e55", hi: "#ffc2cf", vFreq: 330, vWave: "sine",     line: "You took everything from me." },
        marvel:        { bg: "cosmic",  enter: "fly",     choreo: "beam",      col: "#ffe066", hi: "#ffffff", vFreq: 345, vWave: "triangle", line: "Higher, further, faster, baby." },
        sentry:        { bg: "cosmic",  enter: "float",   choreo: "sunburst",  col: "#fff099", hi: "#ffffff", vFreq: 160, vWave: "sine",     line: "I am the power beyond fear." },

        // To-Do 1..5
        katebishop:    { bg: "rooftop", enter: "dash",    choreo: "arrow",     col: "#d08cff", hi: "#ffffff", vFreq: 395, vWave: "triangle", line: "Bullseye. Every single time." },
        msmarvel:      { bg: "rooftop", enter: "leap",    choreo: "hardlight", col: "#c77dff", hi: "#ffe066", vFreq: 420, vWave: "triangle", line: "Embiggen!" },
        redguardian:   { bg: "battle",  enter: "leap",    choreo: "smash",     col: "#ff4747", hi: "#ffffff", vFreq: 130, vWave: "sawtooth", line: "The greatest hero is back!" },
        moonknight:    { bg: "rooftop", enter: "fly",     choreo: "crescent",  col: "#70e8ff", hi: "#ffffff", vFreq: 185, vWave: "square",   line: "Random bullshit go!" },
        shangchi:      { bg: "cosmic",  enter: "dash",    choreo: "rings",     col: "#4ce8ff", hi: "#ffe066", vFreq: 260, vWave: "triangle", line: "My destiny is mine." },

        // Habits 1..5
        okoye:         { bg: "grove",   enter: "dash",    choreo: "spear",     col: "#f7c948", hi: "#ffffff", vFreq: 310, vWave: "triangle", line: "Wakanda forever!" },
        nebula:        { bg: "cosmic",  enter: "dash",    choreo: "baton",     col: "#4ce8ff", hi: "#c77dff", vFreq: 225, vWave: "square",   line: "You will never be a god." },
        rocket:        { bg: "cosmic",  enter: "leap",    choreo: "blaster",   col: "#ff9b30", hi: "#fff2a6", vFreq: 440, vWave: "square",   line: "Ain't no thing like me, except me." },
        starlord:      { bg: "cosmic",  enter: "fly",     choreo: "blaster",   col: "#4ce8ff", hi: "#ff6666", vFreq: 275, vWave: "triangle", line: "Legendary outlaw." },
        wolverine:     { bg: "battle",  enter: "dash",    choreo: "claws",     col: "#e8f2ff", hi: "#f7c948", vFreq: 120, vWave: "sawtooth", line: "I'm the best there is at what I do." },

        // Mindfulness 1..5
        groot:         { bg: "grove",   enter: "hop",     choreo: "sprout",    col: "#8cf069", hi: "#ffffff", vFreq: 540, vWave: "triangle", line: "I am Groot." },
        mantis:        { bg: "grove",   enter: "float",   choreo: "empathy",   col: "#a8ff78", hi: "#ffffff", vFreq: 450, vWave: "sine",     line: "I feel everything." },
        wong:          { bg: "cosmic",  enter: "portal",  choreo: "mandala",   col: "#ff9b30", hi: "#ffe299", vFreq: 165, vWave: "sine",     line: "This is not a negotiation." },
        vision:        { bg: "cosmic",  enter: "float",   choreo: "beam",      col: "#ffe666", hi: "#4ce8ff", vFreq: 230, vWave: "sine",     line: "A thing isn't beautiful because it lasts." },
        ancientone:    { bg: "cosmic",  enter: "portal",  choreo: "mandala",   col: "#ffe066", hi: "#ffffff", vFreq: 315, vWave: "sine",     line: "It's not about you." }
    };

    // Deterministic Stars, Buildings & Fireflies for the 4 Dark Pixel Arenas
    const BG_STARS = Array.from({ length: 42 }, (_, i) => ({
        x: ((i * 0.6180339) % 1),
        y: ((i * 0.381966 + 0.05) % 0.72),
        s: i % 4 === 0 ? 2.5 : 1.5,
        ph: i * 1.3
    }));

    const BG_BUILDINGS = Array.from({ length: 12 }, (_, i) => ({
        x: i / 12,
        w: 0.088,
        h: 0.28 + ((i * 37) % 38) / 100,
        wins: 2 + (i % 3)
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
        g.gain.exponentialRampToValueAtTime(peak || 0.12, now + 0.012);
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
        g.gain.setValueAtTime(peak || 0.16, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(flt); flt.connect(g); g.connect(ctx.destination);
        src.start(now);
    }

    // Undertale-style Retro Character Voice Blip (Zero Robotic TTS!)
    function playVoiceBlip(show) {
        if (!isSoundOn()) return;
        const jitter = 0.92 + Math.random() * 0.16;
        tone(show.vWave || "triangle", show.vFreq * jitter, show.vFreq * jitter * 0.88, 0, 0.042, 0.048);
    }

    function schedule(ms, fn) {
        activeTimers.push(setTimeout(fn, ms));
    }

    function playChoreoSFX(show) {
        if (!isSoundOn()) return;
        const c = show.choreo;

        // Entrance Audio (0.0s -> 1.1s)
        if (show.enter === "bifrost") {
            noise(0.02, 0.55, 800, 0.18);
            tone("sawtooth", 120, 640, 0.02, 0.45, 0.14);
            tone("sine", 880, 220, 0.48, 0.35, 0.14);
        } else if (show.enter === "portal") {
            noise(0.02, 0.65, 1900, 0.10, 2.2);
            [330, 440, 554, 659].forEach((f, i) => tone("sine", f, f * 1.06, i * 0.09, 0.35, 0.07));
        } else if (show.enter === "fly" || show.enter === "float") {
            noise(0.04, 0.50, 720, 0.11);
            tone("triangle", 190, 620, 0.04, 0.42, 0.09);
        } else if (show.enter === "webdrop") {
            noise(0.03, 0.12, 2600, 0.14);
            tone("sawtooth", 780, 1540, 0.03, 0.14, 0.08);
            tone("triangle", 320, 580, 0.28, 0.26, 0.08);
        } else if (show.enter === "leap") {
            tone("triangle", 140, 320, 0.06, 0.24, 0.10);
            tone("sawtooth", 110, 40, 0.45, 0.18, 0.16);
            noise(0.45, 0.14, 280, 0.14);
        } else {
            noise(0.06, 0.20, 1500, 0.10);
            [0.08, 0.26, 0.44].forEach((t) => tone("triangle", 220, 130, t, 0.055, 0.06));
        }

        // Signature Superpower Audio (1.35s)
        schedule(1350, () => {
            if (c === "smash") {
                tone("triangle", 150, 360, 0, 0.24, 0.10);
                // Heavy impact slam
                tone("sawtooth", 150, 28, 0.32, 0.65, 0.28);
                tone("square", 90, 32, 0.34, 0.50, 0.16);
                noise(0.32, 0.55, 220, 0.28, 0.8);
                noise(0.42, 0.40, 950, 0.14);
            } else if (c === "lightning") {
                noise(0.02, 0.22, 2400, 0.22);
                tone("sawtooth", 1680, 210, 0.02, 0.18, 0.14);
                noise(0.14, 0.65, 420, 0.24, 0.7);
                tone("sawtooth", 190, 42, 0.14, 0.60, 0.20);
                noise(0.55, 0.28, 1600, 0.15);
            } else if (c === "beam") {
                tone("sawtooth", 210, 1520, 0, 0.32, 0.13);
                tone("square", 1240, 380, 0.32, 0.75, 0.12);
                tone("sine", 240, 180, 0.32, 0.75, 0.14);
                noise(0.32, 0.70, 1900, 0.12);
            } else if (c === "arrow") {
                tone("triangle", 460, 860, 0, 0.18, 0.09);
                tone("triangle", 920, 200, 0.24, 0.18, 0.16);
                noise(0.24, 0.14, 2900, 0.15);
                tone("square", 1180, 1540, 0.48, 0.09, 0.11);
            } else if (c === "shield") {
                tone("triangle", 780, 1580, 0.06, 0.20, 0.16);
                tone("sine", 1240, 1210, 0.10, 0.42, 0.13);
                tone("triangle", 980, 1740, 0.62, 0.18, 0.14);
            } else if (c === "web") {
                [0.04, 0.36].forEach((t) => {
                    noise(t, 0.13, 2800, 0.16);
                    tone("sawtooth", 840, 1760, t, 0.14, 0.09);
                });
            } else if (c === "claws") {
                [0.04, 0.22, 0.40].forEach((t, i) => {
                    noise(t, 0.11, 3200 + i * 380, 0.17);
                    tone("sawtooth", 1620 + i * 180, 560, t, 0.13, 0.12);
                });
            } else if (c === "rings") {
                [587, 740, 880, 1175, 1480, 1760, 1175].forEach((f, i) => {
                    tone("triangle", f, f * 1.03, i * 0.085, 0.36, 0.11);
                });
            } else if (c === "mandala" || c === "empathy") {
                [392, 494, 587, 784, 988, 1175].forEach((f, i) => {
                    tone("sine", f, f * 1.02, i * 0.09, 0.48, 0.10);
                });
            } else if (c === "hex" || c === "hardlight" || c === "sunburst") {
                tone("triangle", 220, 1180, 0.04, 0.50, 0.15);
                noise(0.24, 0.55, 1100, 0.14);
                [523, 659, 988, 1318].forEach((f, i) => tone("sine", f, f * 1.05, 0.22 + i * 0.09, 0.44, 0.11));
            } else if (c === "blaster" || c === "crescent") {
                [0.04, 0.22, 0.40, 0.58, 0.76].forEach((t) => tone("square", 1380, 240, t, 0.13, 0.11));
            } else if (c === "sprout") {
                [330, 440, 554, 659, 880, 1108].forEach((f, i) => tone("triangle", f, f * 1.06, i * 0.095, 0.24, 0.11));
            } else {
                tone("square", 460, 980, 0.05, 0.18, 0.11);
                noise(0.18, 0.18, 1800, 0.13);
                tone("triangle", 740, 1320, 0.28, 0.26, 0.10);
            }
        });

        // Victory Finish Chord (4.15s)
        schedule(4150, () => {
            tone("triangle", 523.25, 523.25, 0, 0.18, 0.07);
            tone("triangle", 659.25, 659.25, 0.09, 0.20, 0.07);
            tone("triangle", 783.99, 783.99, 0.18, 0.26, 0.07);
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
    // 2. FOUR DARK ATMOSPHERIC PIXEL ARENAS
    // ==========================================
    function drawArenaBackdrop(ctx, w, h, bgType, tSec, accentCol) {
        const floorY = h - 28;

        if (bgType === "rooftop") {
            // Night Skyline / Avengers Rooftop
            const sky = ctx.createLinearGradient(0, 0, 0, floorY);
            sky.addColorStop(0, "#090f1f");
            sky.addColorStop(0.55, "#152340");
            sky.addColorStop(1, "#223457");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, floorY);

            // Subtle moving searchlights
            ctx.save();
            const beamX = w * (0.25 + 0.5 * (0.5 + 0.5 * Math.sin(tSec * 0.9)));
            const lg = ctx.createLinearGradient(beamX, floorY, beamX + 40, 0);
            lg.addColorStop(0, "rgba(130, 190, 255, 0.13)");
            lg.addColorStop(1, "rgba(130, 190, 255, 0)");
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.moveTo(beamX - 10, floorY);
            ctx.lineTo(beamX + 10, floorY);
            ctx.lineTo(beamX + 64, 0);
            ctx.lineTo(beamX - 24, 0);
            ctx.closePath();
            ctx.fill();
            ctx.restore();

            // City Skyline Silhouette & Lit Windows
            BG_BUILDINGS.forEach((b, idx) => {
                const bx = Math.floor(b.x * w);
                const bw = Math.ceil(b.w * w) + 2;
                const bh = Math.floor(b.h * floorY);
                const by = floorY - bh;
                ctx.fillStyle = idx % 2 === 0 ? "#0c1324" : "#101a30";
                ctx.fillRect(bx, by, bw, bh);

                ctx.fillStyle = idx % 3 === 0 ? "rgba(255, 224, 130, 0.55)" : "rgba(120, 210, 255, 0.35)";
                for (let wy = by + 6; wy < floorY - 8; wy += 10) {
                    for (let wx = bx + 4; wx < bx + bw - 5; wx += 8) {
                        if ((wx + wy + idx) % 3 !== 0) ctx.fillRect(wx, wy, 3, 4);
                    }
                }
            });

            // Rooftop Concrete Platform
            ctx.fillStyle = "#1b2436";
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.fillStyle = "#364663";
            ctx.fillRect(0, floorY, w, 3);
        } else if (bgType === "battle") {
            // Smoky Twilight Battleground
            const sky = ctx.createLinearGradient(0, 0, 0, floorY);
            sky.addColorStop(0, "#120c18");
            sky.addColorStop(0.55, "#2b1622");
            sky.addColorStop(1, "#4a2326");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, floorY);

            // Distant jagged ruins
            ctx.fillStyle = "#1a1118";
            ctx.beginPath();
            ctx.moveTo(0, floorY);
            for (let x = 0; x <= w; x += 28) {
                const peak = 18 + Math.abs(Math.sin(x * 0.035) * 26);
                ctx.lineTo(x, floorY - peak);
            }
            ctx.lineTo(w, floorY);
            ctx.closePath();
            ctx.fill();

            // Rising embers
            BG_FIREFLIES.forEach((e) => {
                const ex = ((e.x + tSec * 0.025) % 1) * w;
                const ey = ((e.y - tSec * 0.08 + 10) % 0.78) * floorY;
                ctx.fillStyle = "rgba(255, 145, 77, 0.65)";
                ctx.fillRect(Math.round(ex), Math.round(ey), 2.5, 2.5);
            });

            // Cracked Stone Floor
            ctx.fillStyle = "#1f1a21";
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.fillStyle = "#4d3a42";
            ctx.fillRect(0, floorY, w, 3);
        } else if (bgType === "grove") {
            // Twilight Wakandan / Zen Grove
            const sky = ctx.createLinearGradient(0, 0, 0, floorY);
            sky.addColorStop(0, "#08141c");
            sky.addColorStop(0.55, "#102b30");
            sky.addColorStop(1, "#1b4540");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, floorY);

            // Silhouetted Pine / Grove Ridge
            ctx.fillStyle = "#0b2121";
            for (let x = 0; x < w + 24; x += 22) {
                const th = 22 + ((x * 13) % 24);
                ctx.beginPath();
                ctx.moveTo(x, floorY - th);
                ctx.lineTo(x - 14, floorY);
                ctx.lineTo(x + 14, floorY);
                ctx.closePath();
                ctx.fill();
            }

            // Glowing Fireflies
            BG_FIREFLIES.forEach((f) => {
                const fx = f.x * w + Math.sin(tSec * 1.4 + f.ph) * 8;
                const fy = f.y * floorY + Math.cos(tSec * 1.2 + f.ph) * 5;
                const a = 0.35 + 0.65 * Math.abs(Math.sin(tSec * 2 + f.ph));
                ctx.fillStyle = `rgba(168, 255, 120, ${a.toFixed(2)})`;
                ctx.fillRect(Math.round(fx), Math.round(fy), 3, 3);
            });

            // Mossy Stone Terrace
            ctx.fillStyle = "#132924";
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.fillStyle = "#3c7a62";
            ctx.fillRect(0, floorY, w, 3);
        } else {
            // Cosmic / Astral Sanctum
            const sky = ctx.createLinearGradient(0, 0, 0, floorY);
            sky.addColorStop(0, "#070716");
            sky.addColorStop(0.55, "#141033");
            sky.addColorStop(1, "#22184a");
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, floorY);

            // Soft Nebula Glow
            const ng = ctx.createRadialGradient(w * 0.5, floorY * 0.48, 8, w * 0.5, floorY * 0.48, w * 0.45);
            ng.addColorStop(0, "rgba(130, 90, 240, 0.22)");
            ng.addColorStop(1, "rgba(130, 90, 240, 0)");
            ctx.fillStyle = ng;
            ctx.fillRect(0, 0, w, floorY);

            // Twinkling Starfield
            BG_STARS.forEach((s) => {
                const a = 0.3 + 0.7 * Math.abs(Math.sin(tSec * 2.1 + s.ph));
                ctx.fillStyle = `rgba(240, 246, 255, ${a.toFixed(2)})`;
                ctx.fillRect(Math.round(s.x * w), Math.round(s.y * floorY), s.s, s.s);
            });

            // Dark Reflective Astral Floor
            ctx.fillStyle = "#110e24";
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.fillStyle = accentCol || "#8b70d9";
            ctx.globalAlpha = 0.45;
            ctx.fillRect(0, floorY, w, 2);
            ctx.globalAlpha = 1;
        }

        // Subtle pixel perspective grid lines on floor
        ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
        ctx.fillRect(0, floorY + 10, w, 1);
        ctx.fillRect(0, floorY + 20, w, 1);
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
                drawArenaBackdrop(ctx, w, h, show.bg, 1.2, show.col);
                // Soft hero spotlight glow on platform
                const g = ctx.createRadialGradient(w * 0.5, h - 30, 4, w * 0.5, h - 30, 54);
                g.addColorStop(0, "rgba(255,255,255,0.16)");
                g.addColorStop(1, "rgba(255,255,255,0)");
                ctx.fillStyle = g;
                ctx.fillRect(w * 0.5 - 54, h - 84, 108, 66);
            };
            requestAnimationFrame(drawStatic);
        }
    }

    // ==========================================
    // 4. 5-SECOND 60FPS CINEMATIC CHOREOGRAPHY ENGINE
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
        let nextTypeMs = 1280;
        let flashAlpha = 0;
        let impactFired = false;

        // Dynamic Physics Particle Pool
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
            drawArenaBackdrop(ctx, w, h, show.bg, tSec, show.col);

            // Comic Typewriter Dialogue + Retro Character Voice Blips
            if (bubble) {
                if (elapsed >= 1280 && elapsed < 4450) {
                    bubble.classList.remove("hidden");
                    if (typedChars < show.line.length && elapsed >= nextTypeMs) {
                        typedChars++;
                        const ch = show.line[typedChars - 1];
                        bubble.textContent = show.line.slice(0, typedChars);
                        if (ch && ch !== " " && typedChars % 2 === 1) {
                            playVoiceBlip(show);
                        }
                        nextTypeMs = elapsed + 36;
                    }
                } else if (elapsed >= 4450) {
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

            // ==========================================
            // PHASE 1 (0.00 -> 0.26): SIGNATURE ENTRANCE
            // ==========================================
            if (p < 0.26) {
                const k = p / 0.26;
                const ease = 1 - Math.pow(1 - k, 3);

                if (show.enter === "bifrost") {
                    xPct = 36;
                    yOff = -(1 - ease) * 110;
                    frameIdx = k > 0.7 ? 1 : 0;
                    // Rainbow-Cyan Bifrost Pillar
                    const bx = w * 0.36;
                    const bw = (1 - k * 0.65) * 44;
                    ctx.save();
                    ctx.globalAlpha = Math.max(0.1, 1 - k);
                    ctx.fillStyle = "#4ce8ff";
                    ctx.fillRect(bx - bw / 2, 0, bw, floorY);
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(bx - bw * 0.22, 0, bw * 0.44, floorY);
                    ctx.restore();
                } else if (show.enter === "portal") {
                    xPct = 28 + ease * 10;
                    scale = 0.2 + ease * 0.8;
                    opacity = Math.min(1, k * 2.2);
                    // Spinning Orange Sling-Ring Portal
                    const px = w * 0.28, py = floorY - 38;
                    const pr = Math.sin(k * Math.PI) * 38;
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
                    xPct = 6 + ease * 28;
                    yOff = -26 - Math.sin(k * Math.PI) * 18;
                    frameIdx = 1;
                    if (Math.random() < 0.7) {
                        spawnBurst(w * (xPct / 100) - 16, floorY - 24 + yOff, 1, show.col, "#ff9b30", 50, 0);
                    }
                } else if (show.enter === "float") {
                    xPct = 22 + ease * 20;
                    yOff = -16 - Math.sin(k * Math.PI * 2) * 6;
                    opacity = Math.min(1, k * 1.8);
                } else if (show.enter === "shrink") {
                    xPct = 14 + ease * 24;
                    scale = 0.28 + ease * 0.72;
                    yOff = -Math.abs(Math.sin(k * Math.PI * 3)) * 8;
                } else if (show.enter === "leap") {
                    xPct = 10 + ease * 28;
                    yOff = -Math.sin(k * Math.PI) * 52;
                    frameIdx = k > 0.6 ? 1 : 0;
                } else if (show.enter === "hop") {
                    xPct = 12 + ease * 24;
                    yOff = -Math.abs(Math.sin(k * Math.PI * 4)) * 12;
                    frameIdx = Math.floor(elapsed / 150) % 2;
                } else {
                    // Fast Dash with Speed Lines
                    xPct = 8 + ease * 26;
                    yOff = -Math.abs(Math.sin(k * Math.PI * 3)) * 5;
                    frameIdx = Math.floor(elapsed / 120) % 2;
                    ctx.fillStyle = show.col;
                    ctx.globalAlpha = 0.35;
                    for (let i = 0; i < 3; i++) {
                        ctx.fillRect(w * (xPct / 100) - 24 - i * 14, floorY - 52 + i * 16, 18, 3);
                    }
                    ctx.globalAlpha = 1;
                }

            // ==========================================
            // PHASE 2 (0.26 -> 0.78): SUPERPOWER SPECTACLE
            // ==========================================
            } else if (p < 0.78) {
                const k = (p - 0.26) / 0.52; // 0..1 power window
                frameIdx = 1;

                ctx.save();
                ctx.shadowColor = show.col;
                ctx.shadowBlur = 14;

                if (c === "smash") {
                    if (k < 0.24) {
                        const jk = k / 0.24;
                        xPct = 38 + jk * 12;
                        yOff = -Math.sin(jk * Math.PI) * 56;
                    } else {
                        xPct = 50;
                        yOff = 0;
                        const sk = (k - 0.24) / 0.76;
                        if (!impactFired) {
                            impactFired = true;
                            flashAlpha = 0.7;
                            spawnBurst(w * 0.5, floorY - 4, 28, show.col, show.hi, 220, 340);
                        }
                        if (sk < 0.34) {
                            shakeX = (Math.random() - 0.5) * 11;
                            shakeY = (Math.random() - 0.5) * 7;
                        }
                        // Dual Glowing Shockwaves + Cracked Floor Glow
                        const r = sk * w * 0.48;
                        ctx.strokeStyle = show.col;
                        ctx.lineWidth = 4;
                        ctx.globalAlpha = Math.max(0, 1 - sk);
                        ctx.beginPath();
                        ctx.ellipse(w * 0.5, floorY, r, Math.max(6, r * 0.22), 0, 0, Math.PI * 2);
                        ctx.stroke();
                        ctx.strokeStyle = show.hi;
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.ellipse(w * 0.5, floorY, r * 0.65, Math.max(4, r * 0.14), 0, 0, Math.PI * 2);
                        ctx.stroke();
                        ctx.globalAlpha = 1;
                    }
                } else if (c === "lightning") {
                    xPct = 44;
                    yOff = -12 + Math.sin(k * Math.PI * 6) * 3;
                    if (!impactFired && k > 0.08) {
                        impactFired = true;
                        flashAlpha = 0.78;
                        spawnBurst(w * 0.44, floorY - 22, 26, "#4ce8ff", "#ffffff", 210, 140);
                    }
                    if (k < 0.85) {
                        shakeX = (Math.random() - 0.5) * 6;
                        for (let b = 0; b < 2; b++) {
                            ctx.strokeStyle = b === 0 ? "#4ce8ff" : "#ffffff";
                            ctx.lineWidth = b === 0 ? 5 : 2;
                            ctx.beginPath();
                            let lx = w * 0.44 + (Math.random() - 0.5) * 26;
                            ctx.moveTo(lx, 0);
                            for (let y = 14; y < floorY; y += 14) {
                                lx += (Math.random() - 0.5) * 30;
                                ctx.lineTo(lx, y);
                            }
                            ctx.stroke();
                        }
                    }
                } else if (c === "beam") {
                    xPct = 26;
                    yOff = -18 + Math.sin(k * Math.PI * 6) * 3;
                    if (!impactFired && k > 0.14) {
                        impactFired = true;
                        flashAlpha = 0.45;
                    }
                    const bw = Math.min(1, k * 2.4) * (w * 0.70);
                    const by = floorY - 40 + yOff;
                    ctx.fillStyle = show.col;
                    ctx.globalAlpha = 0.82;
                    ctx.fillRect(w * 0.30, by - 11, bw, 22);
                    ctx.fillStyle = show.hi;
                    ctx.globalAlpha = 1;
                    ctx.fillRect(w * 0.30, by - 4, bw, 8);
                    if (Math.random() < 0.65) {
                        spawnBurst(w * 0.30 + bw, by, 2, show.col, show.hi, 120, 60);
                    }
                } else if (c === "arrow") {
                    xPct = 28;
                    const ak = Math.min(1, k * 1.45);
                    const ax = w * 0.32 + ak * (w * 0.60);
                    const ay = floorY - 38;
                    if (ak >= 0.98 && !impactFired) {
                        impactFired = true;
                        flashAlpha = 0.4;
                        spawnBurst(ax, ay, 18, show.col, show.hi, 160, 120);
                    }
                    ctx.fillStyle = show.hi;
                    ctx.fillRect(ax - 28, ay - 2, 28, 3);
                    ctx.fillStyle = show.col;
                    ctx.fillRect(ax, ay - 4, 7, 7);
                    ctx.globalAlpha = 0.45;
                    ctx.fillRect(w * 0.32, ay - 1, Math.max(0, ax - w * 0.32 - 28), 2);
                    ctx.globalAlpha = 1;
                } else if (c === "shield") {
                    xPct = 28;
                    const dist = Math.sin(k * Math.PI);
                    const sx = w * 0.34 + dist * (w * 0.56);
                    const sy = floorY - 38;
                    if (k > 0.45 && !impactFired) {
                        impactFired = true;
                        flashAlpha = 0.38;
                        spawnBurst(sx, sy, 16, "#ffffff", show.col, 150, 80);
                    }
                    // Motion trail
                    ctx.fillStyle = show.hi;
                    ctx.globalAlpha = 0.35;
                    ctx.fillRect(sx - 24, sy - 4, 24, 8);
                    ctx.globalAlpha = 1;
                    // Vibranium Shield
                    ctx.fillStyle = show.col;
                    ctx.fillRect(sx - 11, sy - 11, 22, 22);
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(sx - 7, sy - 7, 14, 14);
                    ctx.fillStyle = show.hi;
                    ctx.fillRect(sx - 4, sy - 4, 8, 8);
                } else if (c === "web") {
                    xPct = 18 + k * 64;
                    yOff = -Math.sin(k * Math.PI) * 44;
                    ctx.strokeStyle = "#ffffff";
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.moveTo(w * (xPct / 100) + 12, floorY - 40 + yOff);
                    ctx.lineTo(w * 0.80, 0);
                    ctx.stroke();
                    if (Math.random() < 0.35) spawnBurst(w * (xPct / 100), floorY - 32 + yOff, 1, "#ffffff", "#ff4d4d", 60, 40);
                } else if (c === "claws" || c === "baton" || c === "spear" || c === "shock") {
                    xPct = 24 + Math.sin(k * Math.PI) * 52;
                    yOff = -Math.sin(k * Math.PI * 2) * 14;
                    const cx = w * (xPct / 100) + 22;
                    const cy = floorY - 38 + yOff;
                    if (!impactFired && k > 0.35) {
                        impactFired = true;
                        flashAlpha = 0.38;
                        spawnBurst(cx, cy, 20, show.col, show.hi, 170, 90);
                    }
                    for (let i = -1; i <= 1; i++) {
                        ctx.strokeStyle = i === 0 ? show.hi : show.col;
                        ctx.lineWidth = 3.5;
                        ctx.beginPath();
                        ctx.moveTo(cx - 24, cy + i * 9 - 14);
                        ctx.lineTo(cx + 24, cy + i * 9 + 14);
                        ctx.stroke();
                    }
                } else if (c === "rings") {
                    xPct = 34 + k * 28;
                    const cx = w * (xPct / 100);
                    const cy = floorY - 38;
                    if (!impactFired && k > 0.25) {
                        impactFired = true;
                        spawnBurst(cx, cy, 20, show.col, show.hi, 140, 20);
                    }
                    for (let i = 0; i < 10; i++) {
                        const ang = k * Math.PI * 7 + (i * Math.PI * 2) / 10;
                        const rad = 28 + Math.sin(k * Math.PI) * 44;
                        const rx = cx + Math.cos(ang) * rad;
                        const ry = cy + Math.sin(ang) * (rad * 0.45);
                        ctx.strokeStyle = i % 2 === 0 ? show.col : show.hi;
                        ctx.lineWidth = 3;
                        ctx.strokeRect(rx - 5, ry - 5, 10, 10);
                    }
                } else if (c === "mandala" || c === "hex" || c === "hardlight" || c === "empathy") {
                    xPct = 44;
                    yOff = -14 + Math.sin(k * Math.PI * 4) * 5;
                    const cx = w * 0.44;
                    const cy = floorY - 40 + yOff;
                    if (!impactFired && k > 0.2) {
                        impactFired = true;
                        spawnBurst(cx, cy, 22, show.col, show.hi, 130, 0);
                    }
                    ctx.translate(cx, cy);
                    for (let r = 1; r <= 3; r++) {
                        ctx.save();
                        ctx.rotate(k * Math.PI * (r % 2 === 0 ? -2 : 2));
                        const rad = 18 + r * 18 + Math.sin(k * Math.PI) * 14;
                        ctx.strokeStyle = r % 2 === 0 ? show.hi : show.col;
                        ctx.lineWidth = 2.5;
                        ctx.strokeRect(-rad, -rad * 0.65, rad * 2, rad * 1.3);
                        ctx.restore();
                    }
                } else if (c === "sunburst") {
                    xPct = 50;
                    yOff = -22 + Math.sin(k * Math.PI * 4) * 4;
                    const cx = w * 0.5;
                    const cy = floorY - 46 + yOff;
                    if (!impactFired && k > 0.18) {
                        impactFired = true;
                        flashAlpha = 0.85;
                        spawnBurst(cx, cy, 34, "#fff099", "#ffffff", 240, 20);
                    }
                    for (let i = 0; i < 16; i++) {
                        const a = (i * Math.PI * 2) / 16 + k * 2.4;
                        const len = 34 + Math.sin(k * Math.PI) * 95;
                        ctx.strokeStyle = i % 2 === 0 ? show.col : show.hi;
                        ctx.lineWidth = 3.5;
                        ctx.beginPath();
                        ctx.moveTo(cx, cy);
                        ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len * 0.65);
                        ctx.stroke();
                    }
                } else if (c === "blaster" || c === "crescent") {
                    xPct = 26 + Math.sin(k * Math.PI) * 18;
                    for (let b = 0; b < 4; b++) {
                        const bk = (k * 2.6 + b * 0.25) % 1;
                        const bx = w * 0.32 + bk * (w * 0.62);
                        const by = floorY - 42 + (b - 1.5) * 10;
                        ctx.fillStyle = b % 2 === 0 ? show.col : show.hi;
                        ctx.fillRect(bx, by, 16, 4);
                    }
                } else if (c === "shrink") {
                    xPct = 24 + k * 52;
                    scale = k < 0.45 ? 0.38 : 1.36;
                    if (k >= 0.45 && !impactFired) {
                        impactFired = true;
                        flashAlpha = 0.42;
                        spawnBurst(w * (xPct / 100), floorY - 30, 18, show.col, show.hi, 160, 140);
                    }
                } else if (c === "sprout") {
                    xPct = 22 + k * 54;
                    yOff = -Math.abs(Math.sin(k * Math.PI * 6)) * 8;
                    for (let i = 0; i < 7; i++) {
                        if (k > i * 0.12) {
                            const vx = w * (0.18 + i * 0.105);
                            const vh = Math.min(34, (k - i * 0.12) * 85);
                            ctx.fillStyle = "#47b854";
                            ctx.fillRect(vx, floorY - vh, 4, vh);
                            ctx.fillStyle = show.col;
                            ctx.fillRect(vx - 3, floorY - vh - 4, 10, 5);
                        }
                    }
                } else {
                    xPct = 18 + k * 64;
                    yOff = -26 - Math.sin(k * Math.PI * 2) * 10;
                    if (Math.random() < 0.7) spawnBurst(w * (xPct / 100) - 18, floorY - 30 + yOff, 1, show.col, show.hi, 70, 0);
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
