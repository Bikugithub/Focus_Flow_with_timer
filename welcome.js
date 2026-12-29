// ==========================================
// FOCUSFLOW WELCOME ENGINE (welcome.js — v58)
// 16-Bit Pixel-Art Morphing Canvas • Emotional Harmonic & Tension Web Audio
// 5-Act High-Stakes Walkthrough • Real Daily Screen-Time Reality Calculator
// Three-Bond Parchment Charter (Study • Focus • Sleep Cycle)
// ==========================================
(function () {
    const stageEl = document.getElementById("ob-stage");
    const progFill = document.getElementById("ob-prog-fill");
    const backBtn = document.getElementById("btn-ob-back");
    const nextBtn = document.getElementById("btn-ob-next");
    const skipBtn = document.getElementById("btn-ob-skip");
    const soundBtn = document.getElementById("btn-ob-sound");
    if (!stageEl) return;

    // ------------------------------------------
    // 1. EMOTIONAL RETRO PIXEL SOUND ENGINE (NON-ROBOTIC WEB AUDIO)
    // Warm filtered harmonics + subtle tension pulse in Red Zone
    // ------------------------------------------
    const SFX = (function () {
        let ctx = null;
        let enabled = true;
        let tensionTimer = null;

        function getCtx() {
            if (!enabled) return null;
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            if (!ctx) ctx = new AC();
            if (ctx.state === "suspended") ctx.resume().catch(() => {});
            return ctx;
        }

        function playTone(freq, offset, dur, type, peak, cutoff) {
            const c = getCtx();
            if (!c) return;
            const t0 = c.currentTime + (offset || 0);
            const osc = c.createOscillator();
            const flt = c.createBiquadFilter();
            const gain = c.createGain();

            osc.type = type || "triangle";
            osc.frequency.setValueAtTime(freq, t0);

            flt.type = "lowpass";
            flt.frequency.setValueAtTime(cutoff || 1900, t0);

            gain.gain.setValueAtTime(0.0001, t0);
            gain.gain.exponentialRampToValueAtTime(peak || 0.09, t0 + 0.018);
            gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

            osc.connect(flt);
            flt.connect(gain);
            gain.connect(c.destination);
            osc.start(t0);
            osc.stop(t0 + dur + 0.05);
        }

        function stopTension() {
            if (tensionTimer) {
                clearInterval(tensionTimer);
                tensionTimer = null;
            }
        }

        function startTensionPulse() {
            stopTension();
            if (!enabled) return;
            const beat = () => {
                if (!enabled) return;
                // Subtle low heartbeat thump + distant minor harmonic tension
                playTone(68, 0.00, 0.24, "sine", 0.085, 220);
                playTone(62, 0.22, 0.20, "sine", 0.055, 200);
                playTone(220, 0.04, 0.72, "triangle", 0.022, 650);
                playTone(261.63, 0.06, 0.68, "sine", 0.018, 650);
            };
            beat();
            tensionTimer = setInterval(beat, 1550);
        }

        return {
            isEnabled: () => enabled,
            toggle() {
                enabled = !enabled;
                if (!enabled) stopTension();
                else this.select();
                return enabled;
            },
            stopTension,
            startTensionPulse,
            select() {
                playTone(523.25, 0, 0.09, "triangle", 0.065, 2200);
                playTone(659.25, 0.04, 0.11, "sine", 0.05, 2400);
            },
            transition() {
                // Airy warm 3-note pixel arpeggio
                [440, 554.37, 659.25].forEach((f, i) => {
                    playTone(f, i * 0.045, 0.16, "triangle", 0.06, 2300);
                });
            },
            calTick(idx) {
                // Crisp ticking pulse as each month turns crimson
                playTone(190 + idx * 14, 0, 0.09, "triangle", 0.05, 850);
            },
            dangerShift() {
                // Emotional low-to-minor swell when entering the Reality Check
                playTone(146.83, 0.00, 0.65, "triangle", 0.075, 780);
                playTone(174.61, 0.08, 0.65, "sine", 0.06, 780);
                playTone(220.00, 0.16, 0.72, "triangle", 0.05, 880);
            },
            emeraldShift() {
                // Uplifting warm resolution chord (relief & momentum)
                stopTension();
                [261.63, 329.63, 392.00, 493.88, 523.25].forEach((f, i) => {
                    playTone(f, i * 0.07, 0.85, "triangle", 0.07, 2600);
                });
            },
            stamp(bondNumber) {
                // Tactile wax thud + escalating harmonic chord (Bond 1 -> Bond 2 -> Bond 3 Fanfare)
                playTone(110, 0, 0.14, "sine", 0.13, 340);
                if (bondNumber === 1) {
                    [392.00, 493.88].forEach((f, i) => playTone(f, 0.05 + i * 0.06, 0.32, "triangle", 0.08, 2200));
                } else if (bondNumber === 2) {
                    [440.00, 554.37, 659.25].forEach((f, i) => playTone(f, 0.05 + i * 0.06, 0.38, "triangle", 0.085, 2400));
                } else {
                    // All 3 Bonds Sealed — Triumphant Warm Retro Fanfare
                    [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
                        playTone(f, 0.05 + i * 0.085, i === 3 ? 0.95 : 0.36, "triangle", 0.095, 2900);
                    });
                }
            }
        };
    })();

    // ------------------------------------------
    // 2. DATA MODELS
    // ------------------------------------------
    const TRACKS = [
        { id: "competitive", name: "Competitive Exams", sub: "Banking, SSC, PSC, UPSC", ico: "🎯", crowd: "14,00,000+" },
        { id: "medical",     name: "Medical / Doctor",  sub: "NEET, Pre-Med, MBBS",     ico: "🩺", crowd: "22,00,000+" },
        { id: "engineering", name: "Engineering & Tech", sub: "JEE, GATE, Coding",      ico: "⚙️", crowd: "12,00,000+" },
        { id: "boards",      name: "Board / University", sub: "School & College Exams", ico: "📚", crowd: "10,00,000+" },
        { id: "deepwork",    name: "Deep Work & Skills", sub: "Career & Mastery",       ico: "💻", crowd: "Top 1%" }
    ];

    const SCREENTIMES = [
        { id: "2h", hrs: 2, label: "About 2 hours / day",   sub: "Mild drift, still costing weeks every year", ico: "📱" },
        { id: "4h", hrs: 4, label: "4 hours / day",         sub: "Quietly stealing a full quarter of your waking year", ico: "⚠️" },
        { id: "6h", hrs: 6, label: "6 hours / day",         sub: "Heavy trap — more time scrolling than building your future", ico: "🔥" },
        { id: "8h", hrs: 8, label: "8+ hours / day",        sub: "Emergency zone — half your waking life is gone", ico: "🚨" }
    ];

    const DISTRACTIONS = [
        { id: "reels",   label: "Reels, Shorts & Endless Feeds", sub: "5-minute breaks turn into 2-hour black holes", ico: "📱" },
        { id: "youtube", label: "YouTube & Random Browsing",     sub: "Rabbit holes disguised as 'just one video'",    ico: "▶️" },
        { id: "games",   label: "Mobile / PC Gaming",            sub: "One more match until midnight hits",           ico: "🎮" },
        { id: "drift",   label: "Overthinking & No Structure",   sub: "Staring at syllabus piles without starting",   ico: "🌀" }
    ];

    const STRUGGLES = [
        { id: "scores",  label: "Stuck or dropping mock scores", ico: "📉" },
        { id: "time",    label: "Guilt of wasting hours daily",  ico: "⏰" },
        { id: "focus",   label: "Can't hold focus for 30 mins",  ico: "🎯" },
        { id: "sleep",   label: "Late-night scrolling & bad sleep", ico: "🌙" },
        { id: "energy",  label: "Mental fog & zero energy",      ico: "🔋" }
    ];

    const GOALS = [
        { mins: 120, label: "2h", sub: "Starter" },
        { mins: 240, label: "4h", sub: "Solid" },
        { mins: 360, label: "6h", sub: "Serious" },
        { mins: 480, label: "8h", sub: "All-In" }
    ];

    const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

    const ob = {
        step: 0,
        name: (localStorage.getItem("ff_user_name") || "").trim(),
        trackId: "competitive",
        screenHrs: 4,
        distractionId: "reels",
        struggles: ["time", "focus"],
        goalMins: 360,
        bonds: { study: false, focus: false, sleep: false }
    };

    const TOTAL_STEPS = 11;
    let canvasRaf = null;
    let calTimers = [];

    function esc(str) {
        return String(str || "")
            .replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function getTrack() {
        return TRACKS.find((t) => t.id === ob.trackId) || TRACKS[0];
    }

    function getDistraction() {
        return DISTRACTIONS.find((d) => d.id === ob.distractionId) || DISTRACTIONS[0];
    }

    function clearTimersAndCanvas() {
        if (canvasRaf) {
            cancelAnimationFrame(canvasRaf);
            canvasRaf = null;
        }
        calTimers.forEach((id) => clearTimeout(id));
        calTimers = [];
    }

    // ------------------------------------------
    // 3. CRISP 16-BIT PIXEL-ART SPRITE MATRICES
    // Each character maps to a rich retro color; rendered pixel-snapped with live particles
    // ------------------------------------------
    const SPRITES = {
        // Smartphone Trap + Hourglass Drain (16x16)
        phoneTrap: [
            "....########....",
            "...#11111111#...",
            "...#12222221#...",
            "...#12333321#...",
            "...#12233221#...",
            "...#12223221#...",
            "...#12233221#...",
            "...#12333321#...",
            "...#12333321#...",
            "...#12222221#...",
            "...#11111111#...",
            "...#11144111#...",
            "...#11111111#...",
            "....########....",
            "......3333......",
            ".......33......."
        ],
        // Detailed 16-Bit Pixel Brain (18x14)
        brain: [
            "....BBBB..BBBB....",
            "..BB1111BB1111BB..",
            ".B112211BB112211B.",
            "B1121111BB1111211B",
            "B1211221BB1221121B",
            "B1112111BB1112111B",
            "B112111BBBB111211B",
            "B1111221BB1221111B",
            ".B112111BB111211B.",
            "..BB1111BB1111BB..",
            "....BBBB..BBBB....",
            "......BB..BB......",
            ".......BBBB.......",
            "........BB........"
        ],
        // Emerald Protective Shield (16x16)
        shield: [
            ".......GG.......",
            "....GGGGGGGG....",
            "..GG11111111GG..",
            ".G112222222211G.",
            ".G12111GG11121G.",
            ".G1211G22G1121G.",
            ".G121G2222G121G.",
            ".G121G2222G121G.",
            "..G121G22G121G..",
            "..G1211GG1121G..",
            "...G12111121G...",
            "....G122221G....",
            ".....G1221G.....",
            "......G11G......",
            ".......GG.......",
            "................"
        ],
        // Pixel Pyramid Summit (17x13)
        pyramid: [
            "........Y........",
            ".......YYY.......",
            "......GGGGG......",
            ".....G11111G.....",
            "....G1111111G....",
            "...BBBBBBBBBBB...",
            "..B22222222222B..",
            ".B2222222222222B.",
            "BBBBBBBBBBBBBBBBB",
            "22222222222222222",
            "22222222222222222",
            "22222222222222222",
            "22222222222222222"
        ]
    };

    function startPixelScene(mode) {
        clearTimersAndCanvas();
        const cv = document.getElementById("ob-pixel-canvas");
        if (!cv) return;
        const ctx = cv.getContext("2d");

        // Ambient particles (draining embers, red attack bolts, or rising sage sparks)
        const fx = Array.from({ length: 42 }, (_, i) => ({
            x: Math.random(),
            y: Math.random(),
            vx: (Math.random() - 0.5) * 0.45,
            vy: 0.25 + Math.random() * 0.55,
            ph: i * 0.61,
            sz: i % 3 === 0 ? 4 : 3
        }));

        let startTs = 0;

        function drawBitmap(matrix, palette, cx, cy, pxSize, jitterAmp, t, alpha) {
            const rows = matrix.length;
            const cols = matrix[0].length;
            const startX = cx - (cols * pxSize) / 2;
            const startY = cy - (rows * pxSize) / 2;
            ctx.save();
            ctx.globalAlpha = alpha !== undefined ? alpha : 1;
            for (let r = 0; r < rows; r++) {
                const row = matrix[r];
                for (let c = 0; c < cols; c++) {
                    const ch = row[c];
                    if (ch === "." || !palette[ch]) continue;
                    const jx = jitterAmp ? Math.sin(t * 14 + r * 1.7 + c) * jitterAmp : 0;
                    const jy = jitterAmp ? Math.cos(t * 12 + c * 1.3) * jitterAmp * 0.6 : 0;
                    ctx.fillStyle = palette[ch];
                    ctx.fillRect(
                        Math.round(startX + c * pxSize + jx),
                        Math.round(startY + r * pxSize + jy),
                        Math.ceil(pxSize - 1),
                        Math.ceil(pxSize - 1)
                    );
                }
            }
            ctx.restore();
        }

        function frame(ts) {
            if (!document.getElementById("ob-pixel-canvas")) {
                canvasRaf = null;
                return;
            }
            if (!startTs) startTs = ts;
            const t = (ts - startTs) / 1000;

            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const rect = cv.getBoundingClientRect();
            const w = Math.max(280, Math.round(rect.width * dpr));
            const h = Math.max(200, Math.round(rect.height * dpr));
            if (cv.width !== w || cv.height !== h) {
                cv.width = w;
                cv.height = h;
            }

            ctx.imageSmoothingEnabled = false;
            ctx.clearRect(0, 0, w, h);

            // Retro scanlines
            ctx.fillStyle = "rgba(255, 255, 255, 0.02)";
            for (let sy = 0; sy < h; sy += Math.round(4 * dpr)) {
                ctx.fillRect(0, sy, w, Math.round(1 * dpr));
            }

            const cx = w * 0.5;
            const cy = h * 0.54;
            const unit = Math.max(6, Math.floor(Math.min(w, h) / 22));

            if (mode === "phoneTrap") {
                // Red vignette glow behind phone
                const g = ctx.createRadialGradient(cx, cy, unit, cx, cy, unit * 11);
                g.addColorStop(0, "rgba(232, 88, 69, 0.34)");
                g.addColorStop(1, "rgba(232, 88, 69, 0)");
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);

                // Draining golden-to-red pixels pulled into the phone screen
                fx.forEach((p, idx) => {
                    const cycle = (t * 0.55 + p.ph) % 1;
                    const ang = idx * 1.9 + t * 0.6;
                    const dist = (1 - cycle) * Math.min(w, h) * 0.44;
                    const pxX = cx + Math.cos(ang) * dist;
                    const pxY = cy + Math.sin(ang) * dist * 0.72;
                    ctx.fillStyle = cycle < 0.45 ? "#f5c95d" : "#e85845";
                    ctx.globalAlpha = Math.sin(cycle * Math.PI);
                    const s = p.sz * dpr;
                    ctx.fillRect(Math.round(pxX), Math.round(pxY), Math.round(s), Math.round(s));
                });
                ctx.globalAlpha = 1;

                const pal = {
                    "#": "#4b5563",
                    "1": "#111827",
                    "2": "#3b1719",
                    "3": Math.sin(t * 7) > 0 ? "#ff6b57" : "#e85845",
                    "4": "#9ca3af"
                };
                drawBitmap(SPRITES.phoneTrap, pal, cx, cy + Math.sin(t * 2.5) * 3 * dpr, unit, 0, t, 1);
            } else if (mode === "brainAttack") {
                // Flickering crimson aura
                const g = ctx.createRadialGradient(cx, cy, unit, cx, cy, unit * 11);
                g.addColorStop(0, "rgba(232, 88, 69, 0.30)");
                g.addColorStop(1, "rgba(232, 88, 69, 0)");
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);

                const brainPal = {
                    "B": "#52252a",
                    "1": "#e8a598",
                    "2": Math.sin(t * 9) > 0.2 ? "#ff6b57" : "#d9756c"
                };
                drawBitmap(SPRITES.brain, brainPal, cx, cy - unit * 0.6, unit * 0.96, 1.3 * dpr, t, 1);

                // Red distraction bolts striking & leaking down
                fx.forEach((p, idx) => {
                    const cyc = (t * 0.65 + p.ph) % 1;
                    if (idx < 20) {
                        const side = idx % 2 === 0 ? -1 : 1;
                        const bx = cx + side * (w * 0.44 * (1 - cyc));
                        const by = cy - unit * 3 + (idx % 6) * unit * 1.1;
                        ctx.fillStyle = "#ff5c47";
                        ctx.fillRect(Math.round(bx), Math.round(by), Math.round(8 * dpr), Math.round(3 * dpr));
                    } else {
                        const dx = cx + Math.sin(p.ph * 4) * unit * 6.5;
                        const dy = cy + unit * 2 + cyc * h * 0.34;
                        ctx.fillStyle = `rgba(232, 88, 69, ${(1 - cyc).toFixed(2)})`;
                        ctx.fillRect(Math.round(dx), Math.round(dy), Math.round(4 * dpr), Math.round(4 * dpr));
                    }
                });
            } else if (mode === "emeraldShield") {
                // Warm sage/emerald glow
                const g = ctx.createRadialGradient(cx, cy, unit, cx, cy, unit * 12);
                g.addColorStop(0, "rgba(78, 196, 160, 0.38)");
                g.addColorStop(1, "rgba(78, 196, 160, 0)");
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);

                // Rotating pixel-dashed shield aura
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(t * 0.55);
                ctx.strokeStyle = "#4ec4a0";
                ctx.lineWidth = 2.5 * dpr;
                ctx.setLineDash([7 * dpr, 6 * dpr]);
                ctx.beginPath();
                ctx.arc(0, 0, unit * 8.6, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();

                const shieldPal = {
                    "G": "#217a5e",
                    "1": "#4ec4a0",
                    "2": Math.sin(t * 4) > 0 ? "#a8fae0" : "#7ee6c6"
                };
                drawBitmap(SPRITES.shield, shieldPal, cx, cy + Math.sin(t * 2.4) * 3 * dpr, unit * 0.96, 0, t, 1);

                // Rising emerald focus sparks + shattered red bolts bouncing away
                fx.forEach((p, idx) => {
                    const cyc = (t * 0.5 + p.ph) % 1;
                    if (idx < 24) {
                        const sx = cx + Math.sin(p.ph * 5) * unit * 7;
                        const sy = cy + unit * 6 - cyc * unit * 13;
                        ctx.fillStyle = idx % 2 === 0 ? "#a8fae0" : "#4ec4a0";
                        ctx.globalAlpha = Math.sin(cyc * Math.PI);
                        ctx.fillRect(Math.round(sx), Math.round(sy), Math.round(3.5 * dpr), Math.round(3.5 * dpr));
                    } else {
                        const ang = p.ph + t * 0.35;
                        const rad = unit * (9.5 + Math.abs(Math.sin(t * 3 + p.ph)) * 2.6);
                        ctx.fillStyle = "rgba(232, 88, 69, 0.5)";
                        ctx.globalAlpha = 0.7;
                        ctx.fillRect(Math.round(cx + Math.cos(ang) * rad), Math.round(cy + Math.sin(ang) * rad), Math.round(3.5 * dpr), Math.round(3.5 * dpr));
                    }
                });
                ctx.globalAlpha = 1;
            } else if (mode === "pyramid") {
                const g = ctx.createRadialGradient(cx, cy - unit * 4, unit, cx, cy, unit * 12);
                g.addColorStop(0, "rgba(245, 201, 93, 0.34)");
                g.addColorStop(0.5, "rgba(78, 196, 160, 0.16)");
                g.addColorStop(1, "rgba(78, 196, 160, 0)");
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);

                const pyrPal = {
                    "Y": Math.sin(t * 6) > 0 ? "#fff3b0" : "#f5c95d",
                    "G": "#2b9473",
                    "1": "#4ec4a0",
                    "B": "#2b3d39",
                    "2": "#1c2826"
                };
                drawBitmap(SPRITES.pyramid, pyrPal, cx, cy + unit * 0.5, unit * 0.96, 0, t, 1);

                // Golden beacon pulse around the 1% apex
                const apexY = cy - unit * 5.2;
                ctx.strokeStyle = "rgba(245, 201, 93, 0.85)";
                ctx.lineWidth = 2 * dpr;
                ctx.beginPath();
                ctx.arc(cx, apexY, (10 + Math.sin(t * 4.5) * 4) * dpr, 0, Math.PI * 2);
                ctx.stroke();

                // Rising golden stardust
                fx.slice(0, 22).forEach((p, idx) => {
                    const cyc = (t * 0.45 + p.ph) % 1;
                    const sx = cx + Math.sin(p.ph * 6) * unit * 8;
                    const sy = h * 0.88 - cyc * h * 0.72;
                    ctx.fillStyle = idx % 2 === 0 ? "#fff3b0" : "#4ec4a0";
                    ctx.globalAlpha = Math.sin(cyc * Math.PI);
                    ctx.fillRect(Math.round(sx), Math.round(sy), Math.round(3.5 * dpr), Math.round(3.5 * dpr));
                });
                ctx.globalAlpha = 1;
            }

            canvasRaf = requestAnimationFrame(frame);
        }

        canvasRaf = requestAnimationFrame(frame);
    }

    function spawnSealConfetti(btnEl) {
        if (!btnEl) return;
        const rect = btnEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const colors = ["#4ec4a0", "#f5c95d", "#e85845", "#ffffff", "#8df0d1"];

        for (let i = 0; i < 16; i++) {
            const p = document.createElement("span");
            p.className = "ob-px-confetti";
            const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.3;
            const dist = 28 + Math.random() * 42;
            p.style.left = `${cx}px`;
            p.style.top = `${cy}px`;
            p.style.background = colors[i % colors.length];
            p.style.setProperty("--dx", `${Math.round(Math.cos(ang) * dist)}px`);
            p.style.setProperty("--dy", `${Math.round(Math.sin(ang) * dist - 14)}px`);
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 750);
        }
    }

    // ------------------------------------------
    // 4. SAVE REAL SETTINGS TO FOCUSFLOW
    // ------------------------------------------
    function saveOnboardingData() {
        try {
            localStorage.setItem("ff_welcome_seen", "1");
            if (ob.name.trim()) localStorage.setItem("ff_user_name", ob.name.trim().slice(0, 40));
            localStorage.setItem("ff_daily_goal", String(ob.goalMins));

            let bikuSet = {};
            try { bikuSet = JSON.parse(localStorage.getItem("ff_biku_settings_v1") || "{}") || {}; } catch (e) {}
            bikuSet.goalTrack = ob.trackId;
            localStorage.setItem("ff_biku_settings_v1", JSON.stringify(bikuSet));

            localStorage.setItem("ff_welcome_bonds_v1", JSON.stringify({
                study: ob.bonds.study,
                focus: ob.bonds.focus,
                sleep: ob.bonds.sleep,
                screenHrs: ob.screenHrs,
                sealedAt: Date.now()
            }));
        } catch (e) {}
    }

    function finishAndEnterApp() {
        clearTimersAndCanvas();
        SFX.stopTension();
        saveOnboardingData();
        window.location.href = "index.html";
    }

    // ------------------------------------------
    // 5. RENDER 11-STEP / 5-ACT EXPERIENCE
    // ------------------------------------------
    function renderStep(isMoodTransition) {
        clearTimersAndCanvas();
        const pct = Math.round(((ob.step + 1) / TOTAL_STEPS) * 100);
        progFill.style.width = `${pct}%`;

        document.body.classList.remove("mood-danger", "mood-sage", "mood-contract");
        if (ob.step >= 5 && ob.step <= 7) {
            document.body.classList.add("mood-danger");
            if (isMoodTransition && ob.step === 5) SFX.dangerShift();
            SFX.startTensionPulse();
        } else if (ob.step === 8 || ob.step === 9) {
            document.body.classList.add("mood-sage");
            if (isMoodTransition && ob.step === 8) SFX.emeraldShift();
            else SFX.stopTension();
        } else if (ob.step === 10) {
            SFX.stopTension();
            const allSealed = ob.bonds.study && ob.bonds.focus && ob.bonds.sleep;
            document.body.classList.add(allSealed ? "mood-sage" : "mood-contract");
        } else {
            SFX.stopTension();
        }

        backBtn.classList.toggle("hidden", ob.step === 0);
        nextBtn.disabled = false;
        nextBtn.textContent = "Continue →";

        const track = getTrack();
        const dist = getDistraction();
        const lostMonths = Math.max(1, Math.min(6, Math.round((ob.screenHrs * 365) / (16 * 30))));
        const lostDays = Math.round((ob.screenHrs * 365) / 16);

        // STEP 0 — ACT 1: MEET BIKU (FULL-FRAME PORTRAIT)
        if (ob.step === 0) {
            stageEl.innerHTML = `
                <div class="ob-hero-wrap">
                    <div class="ob-radar-stage">
                        <span class="ob-radar-ring r1"></span>
                        <span class="ob-radar-ring r2"></span>
                        <div class="ob-biku-frame">
                            <img src="guide-boy.png" alt="Biku — FocusFlow Guardian" class="ob-biku-full">
                        </div>
                    </div>
                    <span class="ob-kicker">YOUR PERSONAL ACCOUNTABILITY GUARDIAN</span>
                    <h1 class="ob-title">Hi, I'm Biku.</h1>
                    <p class="ob-lead">You didn't open FocusFlow by accident. You're here because your future matters—and you're done watching hours disappear into a glowing screen.</p>
                    <div class="ob-name-box">
                        <label for="ob-name-inp">YOUR NAME (FOR YOUR CHARTER)</label>
                        <input type="text" id="ob-name-inp" class="ob-input" placeholder="Enter your name (optional)" maxlength="36" value="${esc(ob.name)}">
                    </div>
                </div>
            `;
            document.getElementById("ob-name-inp")?.addEventListener("input", (e) => { ob.name = e.target.value; });
            nextBtn.textContent = "Let's Face The Truth →";
            return;
        }

        // STEP 1 — ACT 2A: GOAL TRACK
        if (ob.step === 1) {
            stageEl.innerHTML = `
                <div class="ob-speech-row">
                    <div class="ob-face-badge"><img src="guideboyface.png" alt="Biku"></div>
                    <div class="ob-bubble">
                        <div class="ob-bubble-q">First—what future are you fighting for?</div>
                        <div class="ob-bubble-sub">I'll calibrate FocusFlow's Study Coach and daily targets to this exact mission.</div>
                    </div>
                </div>
                <div class="ob-options">
                    ${TRACKS.map((t) => `
                        <button type="button" class="ob-opt-btn ${ob.trackId === t.id ? "selected" : ""}" data-track="${t.id}">
                            <span class="ob-opt-main">
                                <span class="ob-opt-ico">${t.ico}</span>
                                <span class="ob-opt-copy"><strong>${esc(t.name)}</strong><span>${esc(t.sub)}</span></span>
                            </span>
                            <span class="ob-opt-check">${ob.trackId === t.id ? "✓" : ""}</span>
                        </button>
                    `).join("")}
                </div>
            `;
            stageEl.querySelectorAll("[data-track]").forEach((b) => {
                b.addEventListener("click", () => {
                    ob.trackId = b.getAttribute("data-track");
                    SFX.select();
                    renderStep(false);
                });
            });
            return;
        }

        // STEP 2 — ACT 2B: REAL DAILY SCREEN TIME (4h / 6h / 8h+)
        if (ob.step === 2) {
            stageEl.innerHTML = `
                <div class="ob-speech-row">
                    <div class="ob-face-badge"><img src="guideboyface.png" alt="Biku"></div>
                    <div class="ob-bubble">
                        <div class="ob-bubble-q">Be brutally honest: how many hours a day go to your phone?</div>
                        <div class="ob-bubble-sub">Scrolling, reels, random videos, gaming—pick the real number.</div>
                    </div>
                </div>
                <div class="ob-options">
                    ${SCREENTIMES.map((st) => `
                        <button type="button" class="ob-opt-btn ${ob.screenHrs === st.hrs ? "selected" : ""}" data-hrs="${st.hrs}">
                            <span class="ob-opt-main">
                                <span class="ob-opt-ico">${st.ico}</span>
                                <span class="ob-opt-copy"><strong>${esc(st.label)}</strong><span>${esc(st.sub)}</span></span>
                            </span>
                            <span class="ob-opt-check">${ob.screenHrs === st.hrs ? "✓" : ""}</span>
                        </button>
                    `).join("")}
                </div>
            `;
            stageEl.querySelectorAll("[data-hrs]").forEach((b) => {
                b.addEventListener("click", () => {
                    ob.screenHrs = parseInt(b.getAttribute("data-hrs"), 10) || 4;
                    SFX.select();
                    renderStep(false);
                });
            });
            return;
        }

        // STEP 3 — ACT 2C: BIGGEST TIME TRAP
        if (ob.step === 3) {
            stageEl.innerHTML = `
                <div class="ob-speech-row">
                    <div class="ob-face-badge"><img src="guideboyface.png" alt="Biku"></div>
                    <div class="ob-bubble">
                        <div class="ob-bubble-q">What pulls you away the moment study gets hard?</div>
                        <div class="ob-bubble-sub">Name the trap so we can lock it out.</div>
                    </div>
                </div>
                <div class="ob-options">
                    ${DISTRACTIONS.map((d) => `
                        <button type="button" class="ob-opt-btn ${ob.distractionId === d.id ? "selected" : ""}" data-dist="${d.id}">
                            <span class="ob-opt-main">
                                <span class="ob-opt-ico">${d.ico}</span>
                                <span class="ob-opt-copy"><strong>${esc(d.label)}</strong><span>${esc(d.sub)}</span></span>
                            </span>
                            <span class="ob-opt-check">${ob.distractionId === d.id ? "✓" : ""}</span>
                        </button>
                    `).join("")}
                </div>
            `;
            stageEl.querySelectorAll("[data-dist]").forEach((b) => {
                b.addEventListener("click", () => {
                    ob.distractionId = b.getAttribute("data-dist");
                    SFX.select();
                    renderStep(false);
                });
            });
            return;
        }

        // STEP 4 — ACT 2D: WHAT'S SLIPPING
        if (ob.step === 4) {
            stageEl.innerHTML = `
                <div class="ob-speech-row">
                    <div class="ob-face-badge"><img src="guideboyface.png" alt="Biku"></div>
                    <div class="ob-bubble">
                        <div class="ob-bubble-q">Which of these are quietly hurting you right now?</div>
                        <div class="ob-bubble-sub">Tap every one you feel. FocusFlow is engineered to fix all five.</div>
                    </div>
                </div>
                <div class="ob-options">
                    ${STRUGGLES.map((s) => {
                        const on = ob.struggles.includes(s.id);
                        return `
                            <button type="button" class="ob-opt-btn ${on ? "selected" : ""}" data-strug="${s.id}">
                                <span class="ob-opt-main">
                                    <span class="ob-opt-ico">${s.ico}</span>
                                    <span class="ob-opt-copy"><strong>${esc(s.label)}</strong></span>
                                </span>
                                <span class="ob-opt-check">${on ? "✓" : ""}</span>
                            </button>
                        `;
                    }).join("")}
                </div>
            `;
            stageEl.querySelectorAll("[data-strug]").forEach((b) => {
                b.addEventListener("click", () => {
                    const id = b.getAttribute("data-strug");
                    if (ob.struggles.includes(id)) ob.struggles = ob.struggles.filter((x) => x !== id);
                    else ob.struggles.push(id);
                    SFX.select();
                    renderStep(false);
                });
            });
            nextBtn.textContent = "See The Real Cost →";
            return;
        }

        // STEP 5 — ACT 3A (RED ZONE): PIXEL PHONE TRAP
        if (ob.step === 5) {
            stageEl.innerHTML = `
                <div class="ob-viz-card">
                    <canvas id="ob-pixel-canvas"></canvas>
                    <div class="ob-viz-overlay">
                        <span class="ob-pill">WAKE-UP CALL</span>
                        <span class="ob-pill">${ob.screenHrs}H / DAY LOST</span>
                    </div>
                </div>
                <div class="ob-viz-copy">
                    <span class="ob-kicker">THE SILENT TRAP</span>
                    <h2 class="ob-title">Your dream doesn't care how badly you want it.</h2>
                    <p class="ob-lead">In <strong style="color:var(--ob-text);">${esc(track.name)}</strong> (${esc(track.crowd)} competing), every <span class="ob-highlight">${ob.screenHrs}-hour scroll day</span> quietly hands your seat to someone who kept their phone face down.</p>
                </div>
            `;
            startPixelScene("phoneTrap");
            return;
        }

        // STEP 6 — ACT 3B (RED ZONE): ANIMATED 12-MONTH CALENDAR WIPE
        if (ob.step === 6) {
            stageEl.innerHTML = `
                <div class="ob-viz-card">
                    <div class="ob-cal-grid" id="ob-cal-grid">
                        ${MONTHS.map((mo, idx) => `
                            <div class="ob-cal-mo" data-mo-idx="${idx}">
                                <div class="ob-cal-mo-name"><span>${mo}</span><span class="ob-mo-tag">OK</span></div>
                                <div class="ob-cal-dots">${'<span class="ob-cal-dot"></span>'.repeat(10)}</div>
                            </div>
                        `).join("")}
                    </div>
                </div>
                <div class="ob-viz-copy">
                    <span class="ob-kicker">DO THE MATH ON ${esc(dist.label.toUpperCase())}</span>
                    <h2 class="ob-title"><span class="ob-highlight">${ob.screenHrs} hrs/day</span> = <span class="ob-highlight">${lostMonths} full months</span> erased every year.</h2>
                    <p class="ob-lead">That is <strong style="color:var(--ob-text);">${lostDays} waking days</strong> every single year vanished into a screen—days that could have finished your entire syllabus twice over.</p>
                </div>
            `;

            // Animate months turning crimson one by one with crisp ticks
            for (let i = 0; i < lostMonths; i++) {
                const tid = setTimeout(() => {
                    const cell = stageEl.querySelector(`.ob-cal-mo[data-mo-idx="${i}"]`);
                    if (cell) {
                        cell.classList.add("is-lost");
                        const tag = cell.querySelector(".ob-mo-tag");
                        if (tag) tag.textContent = "GONE";
                        SFX.calTick(i);
                    }
                }, 220 + i * 240);
                calTimers.push(tid);
            }
            return;
        }

        // STEP 7 — ACT 3C (RED ZONE): PIXEL BRAIN UNDER ATTACK
        if (ob.step === 7) {
            stageEl.innerHTML = `
                <div class="ob-viz-card">
                    <canvas id="ob-pixel-canvas"></canvas>
                    <div class="ob-viz-overlay">
                        <span class="ob-pill">ATTENTION FRACTURED</span>
                        <span class="ob-pill">HIGH RISK</span>
                    </div>
                </div>
                <div class="ob-tags-row">
                    <span class="ob-metric-tag is-down">↓ MARKS</span>
                    <span class="ob-metric-tag is-down">↓ FOCUS</span>
                    <span class="ob-metric-tag is-down">↓ MEMORY</span>
                    <span class="ob-metric-tag is-down">↓ SLEEP</span>
                    <span class="ob-metric-tag is-down">↓ DISCIPLINE</span>
                </div>
                <div class="ob-viz-copy">
                    <h2 class="ob-title">Half-focused hours <span class="ob-highlight">kill retention</span>.</h2>
                    <p class="ob-lead">Every notification resets your brain. You end the night exhausted, behind schedule, and scrolling past midnight—repeating the exact same cycle tomorrow.</p>
                </div>
            `;
            startPixelScene("brainAttack");
            nextBtn.textContent = "Break Out With FocusFlow →";
            return;
        }

        // STEP 8 — ACT 4A (EMERALD SHIFT): PIXEL SHIELD SHATTERING DISTRACTIONS
        if (ob.step === 8) {
            stageEl.innerHTML = `
                <div class="ob-viz-card">
                    <canvas id="ob-pixel-canvas"></canvas>
                    <div class="ob-viz-overlay">
                        <span class="ob-pill">FOCUSFLOW SHIELD</span>
                        <span class="ob-pill">HOURS RECLAIMED</span>
                    </div>
                </div>
                <div class="ob-tags-row">
                    <span class="ob-metric-tag is-up">↑ MARKS</span>
                    <span class="ob-metric-tag is-up">↑ DEEP FOCUS</span>
                    <span class="ob-metric-tag is-up">↑ RETENTION</span>
                    <span class="ob-metric-tag is-up">↑ DEEP SLEEP</span>
                    <span class="ob-metric-tag is-up">↑ GRIP</span>
                </div>
                <div class="ob-viz-copy">
                    <span class="ob-kicker">THE TURNING POINT</span>
                    <h2 class="ob-title">FocusFlow takes back your <span class="ob-highlight">lost hours</span>.</h2>
                    <p class="ob-lead">Willpower alone fails when you're tired. FocusFlow replaces fragile willpower with a locked-in system that protects your study blocks, habits, and sleep automatically.</p>
                </div>
            `;
            startPixelScene("emeraldShield");
            nextBtn.textContent = "Why FocusFlow Wins →";
            return;
        }

        // STEP 9 — ACT 4B (EMERALD SHIFT): APP POV + TOP 1% PIXEL PYRAMID
        if (ob.step === 9) {
            stageEl.innerHTML = `
                <div class="ob-viz-card">
                    <canvas id="ob-pixel-canvas"></canvas>
                    <div class="ob-viz-overlay">
                        <span class="ob-pill">TOP 1% SYSTEM</span>
                        <span class="ob-pill">BUILT FOR RESULTS</span>
                    </div>
                </div>
                <div class="ob-pillars-grid">
                    <div class="ob-pillar">
                        <strong>🔒 STRICT MODE</strong>
                        <span>Locks 50/10 Pomodoro &amp; 60m Flow so you stop quitting mid-session.</span>
                    </div>
                    <div class="ob-pillar">
                        <strong>🎯 PRIORITY #1</strong>
                        <span>Deadline alerts + auto-credited study hours on your most critical task.</span>
                    </div>
                    <div class="ob-pillar">
                        <strong>🛡️ BIKU CO-PILOT</strong>
                        <span>Tracks every section, catches where grip slips, and coaches your exact goal.</span>
                    </div>
                    <div class="ob-pillar">
                        <strong>🌿 GARDEN &amp; SLEEP</strong>
                        <span>Box breathing resets burnout; 10 PM Sleep Space locks in memory overnight.</span>
                    </div>
                </div>
                <div class="ob-viz-copy">
                    <h2 class="ob-title">One workspace. <span class="ob-highlight">Zero excuses.</span></h2>
                </div>
            `;
            startPixelScene("pyramid");
            nextBtn.textContent = "Sign My Three Bonds →";
            return;
        }

        // STEP 10 — ACT 5: DAILY GOAL + THE THREE BONDS CHARTER
        if (ob.step === 10) {
            const todayStr = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
            const signer = ob.name.trim() || "Focused Aspirant";
            const hrsText = `${Math.round(ob.goalMins / 60)}h`;
            const stampedCount = Number(ob.bonds.study) + Number(ob.bonds.focus) + Number(ob.bonds.sleep);
            const allSealed = stampedCount === 3;

            stageEl.innerHTML = `
                <div class="ob-goal-grid" role="radiogroup" aria-label="Daily Study Target">
                    ${GOALS.map((g) => `
                        <button type="button" class="ob-goal-card ${ob.goalMins === g.mins ? "selected" : ""}" data-goal="${g.mins}">
                            <strong>${g.label}</strong>
                            <span>${esc(g.sub)}</span>
                        </button>
                    `).join("")}
                </div>

                <div class="ob-parchment">
                    <div class="ob-parch-head">
                        <span class="ob-parch-title">THE THREE BONDS (${stampedCount}/3)</span>
                        <span class="ob-parch-date">${esc(todayStr)}</span>
                    </div>

                    <div class="ob-bonds-list">
                        <div class="ob-bond-row ${ob.bonds.study ? "is-stamped" : ""}">
                            <div class="ob-bond-copy">
                                <span class="ob-bond-kicker">BOND I • STUDY CONTRACT</span>
                                <span class="ob-bond-text">I, ${esc(signer)}, will protect ${hrsText}/day for ${esc(track.name)} and show up even when motivation is low.</span>
                            </div>
                            <button type="button" class="ob-wax-btn ${ob.bonds.study ? "is-stamped" : ""}" data-bond="study" aria-pressed="${ob.bonds.study}">
                                ${ob.bonds.study ? "SEALED<br>✓" : "STAMP<br>BOND I"}
                            </button>
                        </div>

                        <div class="ob-bond-row ${ob.bonds.focus ? "is-stamped" : ""}">
                            <div class="ob-bond-copy">
                                <span class="ob-bond-kicker">BOND II • FOCUS CONTRACT</span>
                                <span class="ob-bond-text">No mid-session phone scrolling. I will attack Priority #1 and use Strict Mode whenever distraction creeps in.</span>
                            </div>
                            <button type="button" class="ob-wax-btn ${ob.bonds.focus ? "is-stamped" : ""}" data-bond="focus" aria-pressed="${ob.bonds.focus}">
                                ${ob.bonds.focus ? "SEALED<br>✓" : "STAMP<br>BOND II"}
                            </button>
                        </div>

                        <div class="ob-bond-row ${ob.bonds.sleep ? "is-stamped" : ""}">
                            <div class="ob-bond-copy">
                                <span class="ob-bond-kicker">BOND III • SLEEP CYCLE CONTRACT</span>
                                <span class="ob-bond-text">I will respect my 10 PM wind-down and protect deep sleep so my brain retains what I study every day.</span>
                            </div>
                            <button type="button" class="ob-wax-btn ${ob.bonds.sleep ? "is-stamped" : ""}" data-bond="sleep" aria-pressed="${ob.bonds.sleep}">
                                ${ob.bonds.sleep ? "SEALED<br>✓" : "STAMP<br>BOND III"}
                            </button>
                        </div>
                    </div>
                </div>

                ${allSealed ? `
                    <div class="ob-sealed-biku">
                        <div class="ob-biku-frame">
                            <img src="guide-boy.png" alt="Biku" class="ob-biku-full">
                        </div>
                        <div>
                            <span class="ob-kicker" style="color: var(--ob-sage);">ALL THREE BONDS SEALED</span>
                            <p class="ob-lead" style="font-size:0.74rem; color: var(--ob-text); margin-top:3px;">
                                Locked in, ${esc(signer)}. Your ${hrsText} target &amp; ${esc(track.name)} coach are armed. Let's win back your hours starting now.
                            </p>
                        </div>
                    </div>
                ` : ""}
            `;

            stageEl.querySelectorAll("[data-goal]").forEach((b) => {
                b.addEventListener("click", () => {
                    ob.goalMins = parseInt(b.getAttribute("data-goal"), 10) || 360;
                    SFX.select();
                    renderStep(false);
                });
            });

            stageEl.querySelectorAll("[data-bond]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const key = btn.getAttribute("data-bond");
                    if (!key || ob.bonds[key]) return;
                    ob.bonds[key] = true;
                    const newCount = Number(ob.bonds.study) + Number(ob.bonds.focus) + Number(ob.bonds.sleep);
                    SFX.stamp(newCount);
                    spawnSealConfetti(btn);
                    saveOnboardingData();
                    renderStep(false);
                });
            });

            nextBtn.textContent = allSealed ? "Enter FocusFlow →" : `Stamp All 3 Bonds (${stampedCount}/3)`;
            nextBtn.disabled = !allSealed;
        }
    }

    // ------------------------------------------
    // 6. NAVIGATION & AUDIO CONTROLS
    // ------------------------------------------
    soundBtn?.addEventListener("click", () => {
        const on = SFX.toggle();
        soundBtn.textContent = on ? "♪ Sound: ON" : "♪ Sound: OFF";
        soundBtn.setAttribute("aria-pressed", String(on));
        soundBtn.classList.toggle("is-on", on);
    });

    backBtn.addEventListener("click", () => {
        if (ob.step > 0) {
            ob.step -= 1;
            SFX.select();
            renderStep(false);
        }
    });

    nextBtn.addEventListener("click", () => {
        if (ob.step < TOTAL_STEPS - 1) {
            ob.step += 1;
            const isMajorShift = ob.step === 5 || ob.step === 8;
            if (!isMajorShift) SFX.transition();
            renderStep(true);
        } else if (ob.bonds.study && ob.bonds.focus && ob.bonds.sleep) {
            finishAndEnterApp();
        }
    });

    skipBtn.addEventListener("click", finishAndEnterApp);

    window.addEventListener("beforeunload", () => {
        clearTimersAndCanvas();
        SFX.stopTension();
    });

    renderStep(false);
})();
