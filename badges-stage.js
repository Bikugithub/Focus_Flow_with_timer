// ==========================================
// FOCUSFLOW 5-SECOND 2D PIXEL HERO ARENA (badges-stage.js)
// 60fps Left-to-Right Movement • Unique Superpower VFX for All 30 Heroes
// Multi-Stage Retro Web Audio SFX • Comic Speech Bubbles & Voice Lines
// ==========================================
(function () {
    const DURATION_MS = 5000;

    // Signature Catchphrase, Voice Tuning, Movement & Power Style for All 30 Heroes
    const HERO_SHOW = {
        // Study 1..15
        hawkeye:       { choreo: "arrow",     col: "#c77dff", hi: "#ffffff", line: "Never miss!",                    pitch: 0.95, rate: 1.05 },
        widow:         { choreo: "baton",     col: "#4ce8ff", hi: "#e0fcff", line: "Watch your back!",               pitch: 1.25, rate: 1.08 },
        falcon:        { choreo: "fly",       col: "#d93232", hi: "#ffffff", line: "On your left!",                  pitch: 0.95, rate: 1.08 },
        antman:        { choreo: "shrink",    col: "#ff5c5c", hi: "#ffffff", line: "Going subatomic!",               pitch: 1.05, rate: 1.12 },
        wintersoldier: { choreo: "shock",     col: "#cfd7e3", hi: "#e03636", line: "Mission ready!",                 pitch: 0.78, rate: 0.95 },
        spiderman:     { choreo: "web",       col: "#f7f9fc", hi: "#ff4d4d", line: "Thwip! Friendly neighborhood!",  pitch: 1.22, rate: 1.15 },
        panther:       { choreo: "claws",     col: "#b975ff", hi: "#ffffff", line: "Wakanda forever!",               pitch: 0.85, rate: 0.96 },
        cap:           { choreo: "shield",    col: "#d93232", hi: "#265ec2", line: "Avengers, assemble!",            pitch: 0.88, rate: 0.98 },
        hulk:          { choreo: "smash",     col: "#9ef567", hi: "#ffffff", line: "HULK SMASH!",                    pitch: 0.45, rate: 0.82 },
        ironman:       { choreo: "beam",      col: "#4ce8ff", hi: "#ffffff", line: "I am Iron Man!",                 pitch: 0.96, rate: 1.02 },
        thor:          { choreo: "lightning", col: "#4ce8ff", hi: "#ffffff", line: "Bring me Thanos!",               pitch: 0.70, rate: 0.92 },
        strange:       { choreo: "mandala",   col: "#ff9b30", hi: "#fff0b3", line: "By the Hoary Hosts!",            pitch: 0.82, rate: 0.94 },
        scarlet:       { choreo: "hex",       col: "#ff2e55", hi: "#ffb8c6", line: "Chaos magic unleashed!",         pitch: 1.18, rate: 0.98 },
        marvel:        { choreo: "beam",      col: "#ffe066", hi: "#ffffff", line: "Higher, further, faster!",       pitch: 1.15, rate: 1.05 },
        sentry:        { choreo: "sunburst",  col: "#fff099", hi: "#ffffff", line: "Power of a million suns!",       pitch: 0.78, rate: 0.92 },

        // To-Do 1..5 (Recent MCU)
        katebishop:    { choreo: "arrow",     col: "#d08cff", hi: "#ffffff", line: "Right on target!",               pitch: 1.28, rate: 1.10 },
        msmarvel:      { choreo: "hardlight", col: "#c77dff", hi: "#ffe066", line: "Embiggen!",                      pitch: 1.35, rate: 1.12 },
        redguardian:   { choreo: "smash",     col: "#e34646", hi: "#ffffff", line: "Red Guardian is here!",          pitch: 0.68, rate: 0.92 },
        moonknight:    { choreo: "crescent",  col: "#70e8ff", hi: "#ffffff", line: "Vengeance of the Moon!",         pitch: 0.76, rate: 0.96 },
        shangchi:      { choreo: "rings",     col: "#4ce8ff", hi: "#ffe066", line: "Feel the Ten Rings!",            pitch: 0.98, rate: 1.04 },

        // Habits 1..5
        okoye:         { choreo: "spear",     col: "#f7c948", hi: "#ffffff", line: "For Wakanda!",                   pitch: 1.10, rate: 1.02 },
        nebula:        { choreo: "baton",     col: "#4ce8ff", hi: "#c77dff", line: "I never miss a day.",            pitch: 0.92, rate: 0.94 },
        rocket:        { choreo: "blaster",   col: "#ff9b30", hi: "#fff2a6", line: "Oh yeah! Boom!",                 pitch: 1.32, rate: 1.16 },
        starlord:      { choreo: "blaster",   col: "#4ce8ff", hi: "#ff6666", line: "Dance-off, bro!",                pitch: 1.02, rate: 1.08 },
        wolverine:     { choreo: "claws",     col: "#e8f2ff", hi: "#f7c948", line: "Snikt! Let's go, bub!",          pitch: 0.64, rate: 0.95 },

        // Mindfulness 1..5
        groot:         { choreo: "sprout",    col: "#8cf069", hi: "#ffffff", line: "I am Groot!",                    pitch: 1.62, rate: 1.06 },
        mantis:        { choreo: "empathy",   col: "#a8ff78", hi: "#ffffff", line: "Breathe... be at peace.",        pitch: 1.38, rate: 0.92 },
        wong:          { choreo: "mandala",   col: "#ff9b30", hi: "#ffe299", line: "Fortify your mind!",             pitch: 0.74, rate: 0.94 },
        vision:        { choreo: "beam",      col: "#ffe666", hi: "#4ce8ff", line: "Clarity brings strength.",       pitch: 0.88, rate: 0.92 },
        ancientone:    { choreo: "mandala",   col: "#ffe066", hi: "#ffffff", line: "Open your eye.",                 pitch: 1.12, rate: 0.88 }
    };

    // ==========================================
    // AUDIO & VOICE ENGINE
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
        if (f2 && f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + dur);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(peak || 0.12, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now); osc.stop(now + dur + 0.03);
    }

    function noise(off, dur, freq, peak) {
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
        const g = ctx.createGain();
        g.gain.setValueAtTime(peak || 0.16, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(flt); flt.connect(g); g.connect(ctx.destination);
        src.start(now);
    }

    function speakLine(text, pitch, rate) {
        if (!isSoundOn()) return;
        if (!("speechSynthesis" in window)) return;
        try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.pitch = Math.min(2, Math.max(0.2, pitch || 1));
            u.rate = Math.min(1.8, Math.max(0.6, rate || 1));
            u.volume = 0.9;
            window.speechSynthesis.speak(u);
        } catch (e) {}
    }

    function schedule(ms, fn) {
        const id = setTimeout(fn, ms);
        activeTimers.push(id);
    }

    function playChoreoSFX(show) {
        if (!isSoundOn()) return;
        const c = show.choreo;

        // 0.0s - 1.3s: Entrance footsteps / flight whoosh
        if (c === "fly" || c === "beam" || c === "sunburst" || c === "hex") {
            noise(0.05, 0.55, 650, 0.10);
            tone("triangle", 200, 560, 0.05, 0.45, 0.08);
        } else if (c === "smash") {
            [0.15, 0.55, 0.95].forEach((t) => {
                tone("sawtooth", 110, 48, t, 0.14, 0.14);
                noise(t, 0.10, 240, 0.12);
            });
        } else {
            [0.12, 0.42, 0.72, 1.02].forEach((t) => tone("triangle", 190, 120, t, 0.06, 0.06));
        }

        // 1.5s: Voice line + Power activation
        schedule(1500, () => {
            speakLine(show.line, show.pitch, show.rate);

            if (c === "smash") {
                tone("sawtooth", 160, 34, 0.12, 0.48, 0.24);
                noise(0.12, 0.42, 260, 0.24);
                tone("square", 95, 38, 0.28, 0.35, 0.14);
            } else if (c === "lightning") {
                noise(0.05, 0.55, 900, 0.24);
                tone("sawtooth", 1400, 180, 0.05, 0.22, 0.14);
                tone("sawtooth", 240, 55, 0.18, 0.50, 0.18);
                noise(0.42, 0.35, 500, 0.16);
            } else if (c === "beam") {
                tone("sawtooth", 220, 1480, 0, 0.30, 0.12);
                tone("square", 1280, 420, 0.30, 0.65, 0.12);
                noise(0.30, 0.60, 1800, 0.11);
            } else if (c === "arrow") {
                tone("triangle", 520, 920, 0, 0.16, 0.09);
                tone("triangle", 820, 220, 0.22, 0.18, 0.16);
                noise(0.24, 0.12, 2800, 0.14);
                tone("square", 1100, 1420, 0.45, 0.09, 0.10);
            } else if (c === "shield") {
                tone("triangle", 760, 1520, 0.08, 0.18, 0.16);
                tone("sine", 1180, 1180, 0.12, 0.35, 0.12);
                tone("triangle", 980, 1680, 0.65, 0.16, 0.13);
            } else if (c === "web") {
                noise(0.04, 0.14, 2600, 0.16);
                tone("sawtooth", 860, 1720, 0.05, 0.16, 0.09);
                tone("triangle", 320, 680, 0.32, 0.35, 0.09);
            } else if (c === "claws") {
                [0.05, 0.24, 0.44].forEach((t, i) => {
                    noise(t, 0.10, 3200 + i * 350, 0.16);
                    tone("sawtooth", 1550 + i * 160, 580, t, 0.12, 0.11);
                });
            } else if (c === "rings") {
                [587, 740, 880, 1175, 1480, 1760].forEach((f, i) => tone("triangle", f, f * 1.03, i * 0.08, 0.34, 0.11));
            } else if (c === "mandala" || c === "empathy") {
                [440, 554, 659, 880, 1108].forEach((f, i) => tone("sine", f, f * 1.02, i * 0.09, 0.42, 0.10));
            } else if (c === "hex" || c === "hardlight" || c === "sunburst") {
                tone("triangle", 280, 1120, 0.05, 0.45, 0.14);
                [523, 659, 987, 1318].forEach((f, i) => tone("sine", f, f * 1.05, 0.20 + i * 0.09, 0.38, 0.10));
            } else if (c === "blaster") {
                [0.05, 0.26, 0.48, 0.70].forEach((t) => tone("square", 1320, 240, t, 0.14, 0.11));
            } else if (c === "sprout") {
                [330, 440, 554, 659, 880].forEach((f, i) => tone("triangle", f, f * 1.06, i * 0.10, 0.22, 0.11));
            } else {
                tone("square", 480, 960, 0.06, 0.18, 0.11);
                tone("triangle", 720, 1280, 0.28, 0.24, 0.10);
            }
        });

        // 3.8s: Victory settle chime
        schedule(3850, () => {
            tone("triangle", 523, 784, 0, 0.16, 0.07);
            tone("triangle", 784, 1046, 0.12, 0.22, 0.07);
        });
    }

    function stop() {
        if (activeRaf) {
            cancelAnimationFrame(activeRaf);
            activeRaf = null;
        }
        activeTimers.forEach((id) => clearTimeout(id));
        activeTimers = [];
        try {
            if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        } catch (e) {}
    }

    function getSpriteSVG(artKey, frame) {
        if (window.FocusFlowHeroArt && typeof window.FocusFlowHeroArt.getSVG === "function") {
            return window.FocusFlowHeroArt.getSVG(artKey, frame || 0);
        }
        return "";
    }

    // ==========================================
    // ARENA DOM BUILDER & IDLE RENDER
    // ==========================================
    function buildArenaMarkup(item, isPreview) {
        const show = HERO_SHOW[item.art] || HERO_SHOW.hawkeye;
        const lockedClass = (!item.unlocked && !isPreview) ? "is-locked" : "is-unlocked";
        const previewTag = isPreview ? `<span class="hero-preview-pill">PREVIEW</span>` : "";
        return `
            <div class="hero-arena tier-${item.tier} ${lockedClass}" id="hero-arena-box" data-no-tap-sfx="1">
                ${previewTag}
                <canvas class="hero-fx-canvas" id="hero-fx-canvas"></canvas>
                <div class="hero-ground-line" aria-hidden="true"></div>
                <div class="hero-speech-bubble hidden" id="hero-speech-bubble">${show.line}</div>
                <div class="hero-sprite-actor" id="hero-sprite-actor">${getSpriteSVG(item.art, 0)}</div>
                <div class="hero-arena-prog-track"><div class="hero-arena-prog-fill" id="hero-arena-prog-fill"></div></div>
            </div>
        `;
    }

    function renderIdle(containerEl, item) {
        stop();
        if (!containerEl || !item) return;
        containerEl.innerHTML = buildArenaMarkup(item, false);
        const actor = containerEl.querySelector("#hero-sprite-actor");
        if (actor) {
            actor.style.left = "50%";
            actor.style.transform = "translate(-50%, 0)";
        }
    }

    // ==========================================
    // 5-SECOND 60FPS CHOREOGRAPHY & PIXEL VFX LOOP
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
        let lastFrameIdx = 0;

        playChoreoSFX(show);

        function drawPixel(x, y, s, col) {
            ctx.fillStyle = col;
            ctx.fillRect(Math.round(x), Math.round(y), Math.round(s), Math.round(s));
        }

        function tick(now) {
            if (!document.body.contains(arena)) { stop(); return; }
            if (document.body.classList.contains("timer-running")) {
                renderIdle(containerEl, item);
                return;
            }

            const elapsed = now - startTs;
            const p = Math.min(1, elapsed / DURATION_MS);
            if (progFill) progFill.style.width = `${(p * 100).toFixed(1)}%`;

            const rect = arena.getBoundingClientRect();
            const w = Math.max(200, Math.round(rect.width));
            const h = Math.max(110, Math.round(rect.height));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }
            ctx.clearRect(0, 0, w, h);

            const c = show.choreo;
            let xPct = 50;
            let yOff = 0;
            let scale = 1;
            let frameIdx = 0;
            let shakeX = 0;
            let shakeY = 0;

            // Phase 1: 0.00 -> 0.28 (Enter Left -> Action Spot)
            // Phase 2: 0.28 -> 0.74 (Signature Superpower + Speech Bubble)
            // Phase 3: 0.74 -> 1.00 (Move & Settle Center Stage)
            if (p < 0.28) {
                const k = p / 0.28;
                const ease = 1 - Math.pow(1 - k, 2);
                xPct = 12 + ease * 24; // 12% -> 36%
                if (c === "fly" || c === "beam" || c === "sunburst" || c === "hex") {
                    yOff = -10 - Math.sin(k * Math.PI) * 14;
                } else {
                    yOff = -Math.abs(Math.sin(k * Math.PI * 4)) * 7;
                }
                frameIdx = Math.floor(elapsed / 160) % 2;
            } else if (p < 0.74) {
                const k = (p - 0.28) / 0.46; // 0..1 power window
                frameIdx = 1;

                if (bubble && k > 0.04 && k < 0.92) {
                    bubble.classList.remove("hidden");
                } else if (bubble) {
                    bubble.classList.add("hidden");
                }

                // Movement during Power Phase
                if (c === "smash") {
                    if (k < 0.30) {
                        const jk = k / 0.30;
                        xPct = 36 + jk * 14;
                        yOff = -Math.sin(jk * Math.PI) * 38;
                    } else {
                        xPct = 50;
                        yOff = 0;
                        const sk = (k - 0.30) / 0.70;
                        if (sk < 0.35) {
                            shakeX = (Math.random() - 0.5) * 9;
                            shakeY = (Math.random() - 0.5) * 6;
                        }
                        // Expanding pixel shockwaves & ground debris
                        const r = sk * w * 0.42;
                        ctx.strokeStyle = show.col;
                        ctx.lineWidth = 4;
                        ctx.globalAlpha = Math.max(0, 1 - sk);
                        ctx.strokeRect(w * 0.5 - r, h - 22 - r * 0.28, r * 2, r * 0.45);
                        ctx.globalAlpha = 1;
                        for (let i = 0; i < 8; i++) {
                            const dir = i % 2 === 0 ? 1 : -1;
                            const rx = w * 0.5 + dir * (16 + sk * (40 + i * 18));
                            const ry = h - 20 - Math.sin(Math.min(1, sk * 1.4) * Math.PI) * (24 + (i % 3) * 10);
                            drawPixel(rx, ry, 5, i % 2 === 0 ? show.col : show.hi);
                        }
                    }
                } else if (c === "arrow") {
                    xPct = 30;
                    const ak = Math.min(1, k * 1.5);
                    const ax = w * 0.34 + ak * (w * 0.58);
                    const ay = h * 0.54;
                    ctx.fillStyle = show.hi;
                    ctx.fillRect(ax - 22, ay - 2, 24, 3);
                    drawPixel(ax + 2, ay - 4, 6, show.col);
                    for (let i = 1; i <= 5; i++) {
                        ctx.globalAlpha = 1 - i * 0.18;
                        drawPixel(ax - 24 - i * 7, ay - 2, 4, show.col);
                    }
                    ctx.globalAlpha = 1;
                } else if (c === "beam") {
                    xPct = 28;
                    yOff = -14 + Math.sin(k * Math.PI * 4) * 3;
                    const bw = Math.min(1, k * 2.2) * (w * 0.64);
                    const by = h * 0.46;
                    ctx.fillStyle = show.col;
                    ctx.globalAlpha = 0.85;
                    ctx.fillRect(w * 0.32, by - 8, bw, 16);
                    ctx.fillStyle = show.hi;
                    ctx.fillRect(w * 0.32, by - 3, bw, 6);
                    ctx.globalAlpha = 1;
                    // Thruster sparks
                    drawPixel(w * 0.28 - 6, h - 18, 4, "#ff9b30");
                    drawPixel(w * 0.28 + 4, h - 16, 4, "#ffe066");
                } else if (c === "lightning") {
                    xPct = 44;
                    yOff = -8;
                    if (Math.sin(k * Math.PI * 10) > -0.3) {
                        ctx.strokeStyle = show.col;
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        let lx = w * 0.44 + (Math.random() - 0.5) * 20;
                        ctx.moveTo(lx, 0);
                        for (let y = 16; y < h - 18; y += 16) {
                            lx += (Math.random() - 0.5) * 26;
                            ctx.lineTo(lx, y);
                        }
                        ctx.stroke();
                        ctx.fillStyle = "rgba(76, 232, 255, 0.12)";
                        ctx.fillRect(0, 0, w, h);
                    }
                } else if (c === "shield") {
                    xPct = 30;
                    const dist = Math.sin(k * Math.PI); // Goes out & rebounds back!
                    const sx = w * 0.35 + dist * (w * 0.54);
                    const sy = h * 0.54;
                    ctx.fillStyle = show.col;
                    ctx.fillRect(sx - 9, sy - 9, 18, 18);
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(sx - 6, sy - 6, 12, 12);
                    ctx.fillStyle = show.hi;
                    ctx.fillRect(sx - 3, sy - 3, 6, 6);
                } else if (c === "web") {
                    xPct = 22 + k * 56;
                    yOff = -Math.sin(k * Math.PI) * 34;
                    ctx.strokeStyle = "#ffffff";
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(w * (xPct / 100) + 12, h - 42 + yOff);
                    ctx.lineTo(w * 0.78, 0);
                    ctx.stroke();
                } else if (c === "claws" || c === "baton" || c === "spear" || c === "shock") {
                    xPct = 28 + Math.sin(k * Math.PI) * 44;
                    yOff = -Math.sin(k * Math.PI * 2) * 10;
                    const cx = w * (xPct / 100) + 22;
                    const cy = h * 0.52;
                    for (let i = -1; i <= 1; i++) {
                        ctx.strokeStyle = i === 0 ? show.hi : show.col;
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.moveTo(cx - 18, cy + i * 8 - 10);
                        ctx.lineTo(cx + 18, cy + i * 8 + 10);
                        ctx.stroke();
                    }
                } else if (c === "rings") {
                    xPct = 36 + k * 24;
                    const cx = w * (xPct / 100);
                    const cy = h * 0.55;
                    for (let i = 0; i < 10; i++) {
                        const ang = k * Math.PI * 6 + (i * Math.PI * 2) / 10;
                        const rad = 28 + Math.sin(k * Math.PI) * 34;
                        const rx = cx + Math.cos(ang) * rad;
                        const ry = cy + Math.sin(ang) * (rad * 0.45);
                        ctx.strokeStyle = i % 2 === 0 ? show.col : show.hi;
                        ctx.lineWidth = 2.5;
                        ctx.strokeRect(rx - 4, ry - 4, 8, 8);
                    }
                } else if (c === "mandala" || c === "hex" || c === "hardlight" || c === "empathy") {
                    xPct = 42;
                    yOff = -10 + Math.sin(k * Math.PI * 4) * 4;
                    const cx = w * 0.42;
                    const cy = h * 0.52;
                    for (let r = 1; r <= 3; r++) {
                        const rad = ((k * 90 + r * 28) % 95);
                        ctx.strokeStyle = r % 2 === 0 ? show.hi : show.col;
                        ctx.lineWidth = 2.5;
                        ctx.globalAlpha = Math.max(0.15, 1 - rad / 95);
                        ctx.strokeRect(cx - rad, cy - rad * 0.55, rad * 2, rad * 1.1);
                    }
                    ctx.globalAlpha = 1;
                } else if (c === "sunburst") {
                    xPct = 50;
                    yOff = -18 + Math.sin(k * Math.PI * 4) * 4;
                    const cx = w * 0.5;
                    const cy = h * 0.46;
                    for (let i = 0; i < 12; i++) {
                        const a = (i * Math.PI * 2) / 12 + k * 2;
                        const len = 30 + Math.sin(k * Math.PI) * 75;
                        ctx.strokeStyle = i % 2 === 0 ? show.col : show.hi;
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.moveTo(cx, cy);
                        ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len * 0.65);
                        ctx.stroke();
                    }
                } else if (c === "blaster" || c === "crescent") {
                    xPct = 28 + Math.sin(k * Math.PI) * 16;
                    for (let b = 0; b < 3; b++) {
                        const bk = (k * 2.4 + b * 0.33) % 1;
                        const bx = w * 0.34 + bk * (w * 0.60);
                        const by = h * 0.52 + (b - 1) * 10;
                        ctx.fillStyle = b % 2 === 0 ? show.col : show.hi;
                        ctx.fillRect(bx, by, 14, 4);
                    }
                } else if (c === "shrink") {
                    xPct = 26 + k * 48;
                    scale = k < 0.5 ? 0.45 : 1.32;
                    drawPixel(w * (xPct / 100), h * 0.6, 6, show.col);
                } else if (c === "sprout") {
                    xPct = 24 + k * 52;
                    yOff = -Math.abs(Math.sin(k * Math.PI * 6)) * 6;
                    for (let i = 0; i < 6; i++) {
                        if (k > i * 0.14) {
                            const vx = w * (0.22 + i * 0.10);
                            const vh = Math.min(28, (k - i * 0.14) * 70);
                            ctx.fillStyle = "#47b854";
                            ctx.fillRect(vx, h - 16 - vh, 4, vh);
                            drawPixel(vx - 3, h - 18 - vh, 5, show.col);
                        }
                    }
                } else {
                    // Fly sweep
                    xPct = 20 + k * 60;
                    yOff = -22 - Math.sin(k * Math.PI * 2) * 8;
                    for (let i = 1; i <= 5; i++) {
                        ctx.globalAlpha = 1 - i * 0.18;
                        drawPixel(w * (xPct / 100) - i * 10, h * 0.45, 5, show.col);
                    }
                    ctx.globalAlpha = 1;
                }
            } else {
                // Phase 3: Cooldown & settle neatly back to center
                const k = (p - 0.74) / 0.26;
                if (bubble) bubble.classList.add("hidden");
                xPct = 50;
                yOff = -Math.sin((1 - k) * Math.PI * 0.5) * 6;
                frameIdx = k < 0.35 ? 1 : 0;
            }

            if (frameIdx !== lastFrameIdx) {
                lastFrameIdx = frameIdx;
                actor.innerHTML = getSpriteSVG(item.art, frameIdx);
            }

            actor.style.left = `${xPct.toFixed(1)}%`;
            actor.style.transform = `translate(-50%, ${Math.round(yOff)}px) scale(${scale})`;
            arena.style.transform = (shakeX || shakeY) ? `translate(${shakeX.toFixed(1)}px, ${shakeY.toFixed(1)}px)` : "";

            if (bubble && !bubble.classList.contains("hidden")) {
                bubble.style.left = `${Math.min(78, Math.max(22, xPct)).toFixed(1)}%`;
            }

            if (p < 1) {
                activeRaf = requestAnimationFrame(tick);
            } else {
                activeRaf = null;
                arena.style.transform = "";
                actor.innerHTML = getSpriteSVG(item.art, 0);
                actor.style.left = "50%";
                actor.style.transform = "translate(-50%, 0) scale(1)";
                if (bubble) bubble.classList.add("hidden");
                ctx.clearRect(0, 0, w, h);
                if (progFill) progFill.style.width = "0%";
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
