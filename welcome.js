// ==========================================
// FOCUSFLOW WELCOME ENGINE (welcome.js — v62)
// Zero-Skip Guided Experience • Full Multi-Device Responsive Layouts
// 3-Phase 16-Bit Pixel-Art Trap Cycle (Phone Scroll -> PC Gaming -> 2:47 AM Regret)
// Exact brain-pixel.png Sprite • Progressive Animated Pixel Oval Shield
// Highlighted "Days Lost" Calendar Callout • Proportional Crown Pyramid
// Choreographed Staggered Tags, Spotlight Cards & Right-Slide Three Bonds
// ==========================================
(function () {
    const stageEl = document.getElementById("ob-stage");
    const progFill = document.getElementById("ob-prog-fill");
    const backBtn = document.getElementById("btn-ob-back");
    const nextBtn = document.getElementById("btn-ob-next");
    const soundBtn = document.getElementById("btn-ob-sound");
    if (!stageEl) return;

    // ------------------------------------------
    // 1. EMOTIONAL RETRO PIXEL SOUND ENGINE (NON-ROBOTIC WEB AUDIO)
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
                [440, 554.37, 659.25].forEach((f, i) => {
                    playTone(f, i * 0.045, 0.16, "triangle", 0.06, 2300);
                });
            },
            trapMorph(phaseIdx) {
                // Soft retro pixel-shift cue between Phone -> PC Gaming -> 2:47 AM Regret
                if (phaseIdx === 1) {
                    playTone(330, 0, 0.08, "triangle", 0.055, 1400);
                    playTone(293.66, 0.06, 0.12, "triangle", 0.05, 1200);
                } else if (phaseIdx === 2) {
                    playTone(196, 0, 0.26, "triangle", 0.06, 680);
                    playTone(164.81, 0.09, 0.34, "sine", 0.055, 580);
                }
            },
            calTick(idx) {
                playTone(190 + idx * 14, 0, 0.09, "triangle", 0.05, 850);
            },
            calSummary() {
                playTone(164.81, 0.00, 0.34, "triangle", 0.075, 720);
                playTone(196.00, 0.05, 0.36, "sine", 0.06, 780);
            },
            shieldLock() {
                [392.00, 523.25, 659.25].forEach((f, i) => {
                    playTone(f, i * 0.05, 0.38, "triangle", 0.07, 2600);
                });
            },
            tagDrop(idx) {
                playTone(320 - idx * 24, 0, 0.11, "triangle", 0.045, 900);
            },
            tagRise(idx) {
                playTone(380 + idx * 42, 0, 0.13, "triangle", 0.05, 2200);
            },
            cardPop(idx) {
                const notes = [392.0, 440.0, 493.88, 587.33];
                playTone(notes[idx % notes.length], 0, 0.16, "triangle", 0.055, 2100);
            },
            bondSlide(idx) {
                const notes = [349.23, 440.0, 523.25];
                playTone(notes[idx % notes.length], 0, 0.14, "triangle", 0.05, 2000);
            },
            dangerShift() {
                playTone(146.83, 0.00, 0.65, "triangle", 0.075, 780);
                playTone(174.61, 0.08, 0.65, "sine", 0.06, 780);
                playTone(220.00, 0.16, 0.72, "triangle", 0.05, 880);
            },
            emeraldShift() {
                stopTension();
                [261.63, 329.63, 392.00, 493.88, 523.25].forEach((f, i) => {
                    playTone(f, i * 0.07, 0.85, "triangle", 0.07, 2600);
                });
            },
            stamp(bondNumber) {
                playTone(110, 0, 0.14, "sine", 0.13, 340);
                if (bondNumber === 1) {
                    [392.00, 493.88].forEach((f, i) => playTone(f, 0.05 + i * 0.06, 0.32, "triangle", 0.08, 2200));
                } else if (bondNumber === 2) {
                    [440.00, 554.37, 659.25].forEach((f, i) => playTone(f, 0.05 + i * 0.06, 0.38, "triangle", 0.085, 2400));
                } else {
                    [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
                        playTone(f, 0.05 + i * 0.085, i === 3 ? 0.95 : 0.36, "triangle", 0.095, 2900);
                    });
                }
            }
        };
    })();

    // ------------------------------------------
    // 2. PRELOAD brain-pixel.png & STRIP OUTER WHITE BACKGROUND (BFS FLOOD FILL)
    // ------------------------------------------
    let brainSpriteCanvas = null;

    (function preloadBrainSprite() {
        const img = new Image();
        img.src = "brain-pixel.png";
        img.onload = function () {
            try {
                const maxW = 260;
                const scale = Math.min(1, maxW / (img.naturalWidth || 260));
                const w = Math.max(32, Math.round((img.naturalWidth || 260) * scale));
                const h = Math.max(32, Math.round((img.naturalHeight || 195) * scale));

                const off = document.createElement("canvas");
                off.width = w;
                off.height = h;
                const octx = off.getContext("2d", { willReadFrequently: true });
                octx.imageSmoothingEnabled = false;
                octx.drawImage(img, 0, 0, w, h);

                const imgData = octx.getImageData(0, 0, w, h);
                const d = imgData.data;
                const visited = new Uint8Array(w * h);
                const queue = new Int32Array(w * h);
                let head = 0, tail = 0;

                const isNearWhite = (idx) => {
                    const p = idx * 4;
                    return d[p + 3] < 20 || (d[p] > 232 && d[p + 1] > 232 && d[p + 2] > 232);
                };

                const pushIfWhite = (x, y) => {
                    const idx = y * w + x;
                    if (!visited[idx] && isNearWhite(idx)) {
                        visited[idx] = 1;
                        queue[tail++] = idx;
                    }
                };

                for (let x = 0; x < w; x++) {
                    pushIfWhite(x, 0);
                    pushIfWhite(x, h - 1);
                }
                for (let y = 0; y < h; y++) {
                    pushIfWhite(0, y);
                    pushIfWhite(w - 1, y);
                }

                while (head < tail) {
                    const cur = queue[head++];
                    d[cur * 4 + 3] = 0;
                    const x = cur % w;
                    const y = (cur - x) / w;
                    if (x > 0) pushIfWhite(x - 1, y);
                    if (x < w - 1) pushIfWhite(x + 1, y);
                    if (y > 0) pushIfWhite(x, y - 1);
                    if (y < h - 1) pushIfWhite(x, y + 1);
                }

                octx.putImageData(imgData, 0, 0);

                let minX = w, minY = h, maxX = 0, maxY = 0;
                for (let y = 0; y < h; y++) {
                    for (let x = 0; x < w; x++) {
                        if (d[(y * w + x) * 4 + 3] > 20) {
                            if (x < minX) minX = x;
                            if (x > maxX) maxX = x;
                            if (y < minY) minY = y;
                            if (y > maxY) maxY = y;
                        }
                    }
                }

                if (maxX > minX && maxY > minY) {
                    const cw = maxX - minX + 1;
                    const ch = maxY - minY + 1;
                    const cropped = document.createElement("canvas");
                    cropped.width = cw;
                    cropped.height = ch;
                    const cctx = cropped.getContext("2d");
                    cctx.imageSmoothingEnabled = false;
                    cctx.drawImage(off, minX, minY, cw, ch, 0, 0, cw, ch);
                    brainSpriteCanvas = cropped;
                } else {
                    brainSpriteCanvas = off;
                }
            } catch (e) {
                brainSpriteCanvas = img;
            }
        };
    })();

    // ------------------------------------------
    // 3. DATA MODELS
    // ------------------------------------------
    const TRACKS = [
        { id: "competitive", name: "Competitive Exams", sub: "Banking, SSC, PSC, UPSC", ico: "🎯", crowd: "14,00,000+" },
        { id: "medical",     name: "Medical / Doctor",  sub: "NEET, Pre-Med, MBBS",     ico: "🩺", crowd: "22,00,000+" },
        { id: "engineering", name: "Engineering & Tech", sub: "JEE, GATE, Coding",      ico: "⚙️", crowd: "12,00,000+" },
        { id: "boards",      name: "Board / University", sub: "School & College Exams", ico: "📚", crowd: "10,00,000+" },
        { id: "deepwork",    name: "Deep Work & Skills", sub: "Career & Mastery",       ico: "💻", crowd: "Top 1%" }
    ];

    const SCREENTIMES = [
        { id: "2h", hrs: 2, label: "About 2 hours / day", sub: "Mild drift, still costing weeks every year", ico: "📱" },
        { id: "4h", hrs: 4, label: "4 hours / day",       sub: "Quietly stealing a full quarter of your waking year", ico: "⚠️" },
        { id: "6h", hrs: 6, label: "6 hours / day",       sub: "Heavy trap — more time scrolling than building your future", ico: "🔥" },
        { id: "8h", hrs: 8, label: "8+ hours / day",      sub: "Emergency zone — half your waking life is gone", ico: "🚨" }
    ];

    const DISTRACTIONS = [
        { id: "reels",   label: "Reels, Shorts & Endless Feeds", sub: "5-minute breaks turn into 2-hour black holes", ico: "📱" },
        { id: "youtube", label: "YouTube & Random Browsing",     sub: "Rabbit holes disguised as 'just one video'",    ico: "▶️" },
        { id: "games",   label: "Mobile / PC Gaming",            sub: "One more match until midnight hits",           ico: "🎮" },
        { id: "drift",   label: "Overthinking & No Structure",   sub: "Staring at syllabus piles without starting",   ico: "🌀" }
    ];

    const STRUGGLES = [
        { id: "scores", label: "Stuck or dropping mock scores", ico: "📉" },
        { id: "time",   label: "Guilt of wasting hours daily",  ico: "⏰" },
        { id: "focus",  label: "Can't hold focus for 30 mins",  ico: "🎯" },
        { id: "sleep",  label: "Late-night scrolling & bad sleep", ico: "🌙" },
        { id: "energy", label: "Mental fog & zero energy",      ico: "🔋" }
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
        bonds: { study: false, focus: false, sleep: false },
        bondsAnimated: false
    };

    const TOTAL_STEPS = 11;
    let canvasRaf = null;
    let stepTimers = [];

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
        stepTimers.forEach((id) => clearTimeout(id));
        stepTimers = [];
    }

    // ------------------------------------------
    // 4. PIXEL-ART SPRITES & 3-PHASE TRAP RENDERERS
    // ------------------------------------------
    const SPRITES = {
        crown: [
            "Y....Y....Y",
            "Y1..Y1Y..1Y",
            "Y11.121.11Y",
            "Y121222121Y",
            "Y12R222R21Y",
            "Y111111111Y",
            ".GGGGGGGGG."
        ],
        pyramid: [
            ".............GGG.............",
            "............G111D............",
            "...........G11111D...........",
            "..........G1111111D..........",
            ".........LLLLLLLLDDD.........",
            "........L2222G1G2222D........",
            ".......L22222G1G22222D.......",
            "......LLLLLLLLLLLLDDDDD......",
            ".....L3333333G1G3333333D.....",
            "....L33333333G1G33333333D....",
            "...LLLLLLLLLLLLLLLLDDDDDDD...",
            "..L4444444444G1G4444444444D..",
            ".L44444444444G1G44444444444D.",
            "LLLLLLLLLLLLLLLLLLLLDDDDDDDDD"
        ]
    };

    function drawMatrix(ctx, matrix, palette, cx, cy, px) {
        const rows = matrix.length;
        const cols = matrix[0].length;
        const sx = Math.round(cx - (cols * px) / 2);
        const sy = Math.round(cy - (rows * px) / 2);
        const size = Math.max(1, Math.floor(px));
        const gap = px >= 5 ? 1 : 0;

        for (let r = 0; r < rows; r++) {
            const row = matrix[r];
            for (let c = 0; c < cols; c++) {
                const ch = row[c];
                if (ch === "." || !palette[ch]) continue;
                ctx.fillStyle = palette[ch];
                ctx.fillRect(sx + c * px, sy + r * px, size - gap, size - gap);
            }
        }
    }

    function pxRect(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    // ---- TRAP PHASE 1 (0–3s): HIGH-DETAIL PIXEL SMARTPHONE SCROLL VORTEX ----
    function drawTrapPhonePhase(ctx, w, h, cx, cy, dpr, t, particles) {
        // Hypnotic crimson vortex rings behind phone
        for (let r = 0; r < 3; r++) {
            const rad = ((t * 36 * dpr + r * 44 * dpr) % (135 * dpr)) + 24 * dpr;
            const alpha = Math.max(0, 1 - rad / (155 * dpr)) * 0.28;
            ctx.strokeStyle = `rgba(232, 88, 69, ${alpha.toFixed(2)})`;
            ctx.lineWidth = 2 * dpr;
            ctx.setLineDash([6 * dpr, 5 * dpr]);
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.setLineDash([]);

        // Golden hours sucked into the smartphone
        particles.forEach((p, idx) => {
            const cyc = (t * p.sp + p.ph) % 1;
            const ang = idx * 1.65 + t * 0.5;
            const dist = (1 - cyc) * Math.min(w, h) * 0.48;
            const x = cx + Math.cos(ang) * dist;
            const y = cy + Math.sin(ang) * dist * 0.72;
            ctx.fillStyle = cyc < 0.42 ? "#f5c95d" : "#ff5a47";
            ctx.globalAlpha = Math.sin(cyc * Math.PI);
            const s = Math.round(p.sz * dpr);
            ctx.fillRect(Math.round(x), Math.round(y), s, s);
        });
        ctx.globalAlpha = 1;

        const bob = Math.round(Math.sin(t * 3.1) * 3 * dpr);
        const ph = Math.round(Math.min(h * 0.72, 206 * dpr));
        const pw = Math.round(ph * 0.58);
        const x0 = Math.round(cx - pw / 2);
        const y0 = Math.round(cy - ph / 2 + bob);
        const b = Math.max(3, Math.round(4 * dpr));

        // Beveled 16-bit smartphone shell with crimson highlight edge
        pxRect(ctx, x0 + b, y0 + b, pw, ph, "#05070a");
        pxRect(ctx, x0 - 2 * dpr, y0 - 2 * dpr, pw + 4 * dpr, ph + 4 * dpr, "#ff6854");
        pxRect(ctx, x0 - 1 * dpr, y0 - 1 * dpr, pw + 2 * dpr, ph + 2 * dpr, "#4a5568");
        pxRect(ctx, x0, y0, pw, ph, "#121822");

        // Side buttons
        pxRect(ctx, x0 + pw + 2 * dpr, y0 + ph * 0.24, 3 * dpr, 18 * dpr, "#8a99ad");
        pxRect(ctx, x0 - 5 * dpr, y0 + ph * 0.20, 3 * dpr, 11 * dpr, "#8a99ad");
        pxRect(ctx, x0 - 5 * dpr, y0 + ph * 0.34, 3 * dpr, 11 * dpr, "#8a99ad");

        const sx = x0 + b * 1.3;
        const sy = y0 + b * 2.1;
        const sw = pw - b * 2.6;
        const sh = ph - b * 4.2;

        // Top speaker notch + camera dot
        pxRect(ctx, cx - 12 * dpr, y0 + b * 0.75, 20 * dpr, 3 * dpr, "#323d4d");
        pxRect(ctx, cx + 11 * dpr, y0 + b * 0.75, 3 * dpr, 3 * dpr, "#ff5c47");

        // Clipped Reels / Shorts Feed
        ctx.save();
        ctx.beginPath();
        ctx.rect(sx, sy, sw, sh);
        ctx.clip();
        pxRect(ctx, sx, sy, sw, sh, "#0d111a");

        const cardH = Math.round(sh * 0.70);
        const scrollOff = (t * 68 * dpr) % (cardH + 8 * dpr);
        const cardCols = ["#38172b", "#211c3d", "#3d1a1a"];

        for (let k = -1; k <= 2; k++) {
            const cyCard = sy + k * (cardH + 8 * dpr) - scrollOff;
            pxRect(ctx, sx + 4 * dpr, cyCard, sw - 8 * dpr, cardH, cardCols[(k + 3) % 3]);
            // Pixel thumbnail accent strip
            pxRect(ctx, sx + 4 * dpr, cyCard, sw - 8 * dpr, 4 * dpr, "rgba(255,255,255,0.14)");

            // Play icon
            ctx.fillStyle = "rgba(255,255,255,0.88)";
            const pxC = sx + sw * 0.44;
            const pyC = cyCard + cardH * 0.44;
            ctx.beginPath();
            ctx.moveTo(pxC - 4 * dpr, pyC - 6 * dpr);
            ctx.lineTo(pxC + 7 * dpr, pyC);
            ctx.lineTo(pxC - 4 * dpr, pyC + 6 * dpr);
            ctx.closePath();
            ctx.fill();

            // Like heart + comment + share pixel buttons
            pxRect(ctx, sx + sw - 14 * dpr, cyCard + cardH * 0.42, 6 * dpr, 6 * dpr, "#ff4d6d");
            pxRect(ctx, sx + sw - 14 * dpr, cyCard + cardH * 0.56, 6 * dpr, 5 * dpr, "#dce6f2");
            pxRect(ctx, sx + sw - 14 * dpr, cyCard + cardH * 0.68, 6 * dpr, 5 * dpr, "#f5c95d");

            // Caption lines
            pxRect(ctx, sx + 8 * dpr, cyCard + cardH - 14 * dpr, sw * 0.52, 3 * dpr, "rgba(255,255,255,0.62)");
            pxRect(ctx, sx + 8 * dpr, cyCard + cardH - 8 * dpr, sw * 0.34, 3 * dpr, "rgba(255,255,255,0.34)");
        }

        // Draining red bar at top of phone
        const drainFrac = Math.max(0.08, 1 - ((t % 3) / 3) * 0.85);
        pxRect(ctx, sx, sy, sw, 14 * dpr, "rgba(8, 10, 14, 0.9)");
        pxRect(ctx, sx + 5 * dpr, sy + 4 * dpr, sw - 10 * dpr, 6 * dpr, "#3b1719");
        pxRect(ctx, sx + 5 * dpr, sy + 4 * dpr, (sw - 10 * dpr) * drainFrac, 6 * dpr, drainFrac > 0.4 ? "#f5c95d" : "#ff4733");
        ctx.restore();

        // Home bar
        pxRect(ctx, cx - 14 * dpr, y0 + ph - b * 1.35, 28 * dpr, 3 * dpr, "#6b7280");

        // Popping Pixel Badges: "99+", "LIVE", "REELS"
        const drawBadge = (bx, by, bw, bh, bg, text) => {
            pxRect(ctx, bx - bw / 2, by - bh / 2, bw, bh, bg);
            ctx.strokeStyle = "#080b0a";
            ctx.lineWidth = 2 * dpr;
            ctx.strokeRect(Math.round(bx - bw / 2), Math.round(by - bh / 2), Math.round(bw), Math.round(bh));
            ctx.fillStyle = "#ffffff";
            ctx.font = `700 ${Math.round(8 * dpr)}px 'Silkscreen', monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(text, bx, by + 1 * dpr);
        };

        drawBadge(x0 + pw + 12 * dpr, y0 + 22 * dpr + Math.sin(t * 6) * 3 * dpr, 34 * dpr, 17 * dpr, "#e85845", "99+");
        drawBadge(x0 - 16 * dpr, y0 + ph * 0.34 + Math.cos(t * 5) * 3 * dpr, 38 * dpr, 16 * dpr, "#d9385a", "LIVE");
        drawBadge(x0 + pw + 16 * dpr, y0 + ph * 0.72 + Math.sin(t * 4.5 + 1) * 3 * dpr, 46 * dpr, 16 * dpr, "#ff5c47", "REELS");
    }

    // ---- TRAP PHASE 2 (3–6s): HIGH-DETAIL 16-BIT PC GAMING BATTLESTATION ----
    function drawTrapPCGamingPhase(ctx, w, h, cx, cy, dpr, t) {
        // Neon magenta / crimson gamer room ambient glow
        const g = ctx.createRadialGradient(cx, cy, 10 * dpr, cx, cy, 150 * dpr);
        g.addColorStop(0, "rgba(186, 56, 255, 0.28)");
        g.addColorStop(0.55, "rgba(232, 88, 69, 0.16)");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        const u = Math.max(3, Math.floor(Math.min(w, h) / 48)); // Pixel unit
        const deskY = Math.round(cy + u * 13);

        // Fast-spinning Wall Clock on top-left (Hours burning away)
        const clkX = Math.round(cx - u * 19);
        const clkY = Math.round(cy - u * 11);
        const clkR = u * 4.8;
        ctx.fillStyle = "#181e2c";
        ctx.strokeStyle = "#e85845";
        ctx.lineWidth = Math.max(2, u * 0.65);
        ctx.beginPath();
        ctx.arc(clkX, clkY, clkR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Rapidly spinning clock hands
        ctx.strokeStyle = "#ffe08a";
        ctx.lineWidth = Math.max(1.5, u * 0.5);
        ctx.beginPath();
        ctx.moveTo(clkX, clkY);
        ctx.lineTo(clkX + Math.cos(t * 7.5) * clkR * 0.72, clkY + Math.sin(t * 7.5) * clkR * 0.72);
        ctx.moveTo(clkX, clkY);
        ctx.lineTo(clkX + Math.cos(t * 1.4) * clkR * 0.48, clkY + Math.sin(t * 1.4) * clkR * 0.48);
        ctx.stroke();

        // Dark Gamer Desk Surface + RGB Underglow Strip
        pxRect(ctx, cx - u * 26, deskY, u * 52, u * 3.5, "#1f2433");
        pxRect(ctx, cx - u * 26, deskY, u * 52, u * 0.9, "#3a435c");
        const rgbHue = Math.floor((t * 160) % 360);
        pxRect(ctx, cx - u * 24, deskY + u * 3.5, u * 48, u * 0.9, `hsl(${rgbHue}, 90%, 60%)`);

        // Gaming PC Tower (Right Side) with Glass Window & Spinning RGB Fans
        const pcX = Math.round(cx + u * 13.5);
        const pcY = Math.round(deskY - u * 17);
        const pcW = u * 9.5;
        const pcH = u * 17;
        pxRect(ctx, pcX, pcY, pcW, pcH, "#141824");
        pxRect(ctx, pcX, pcY, pcW, u * 1, "#3f4a63");
        pxRect(ctx, pcX + u * 1, pcY + u * 1.8, pcW - u * 2, pcH - u * 3.2, "#0b0e17");
        // 3 Glowing RGB Pixel Fans inside PC case
        for (let f = 0; f < 3; f++) {
            const fy = pcY + u * (4.2 + f * 4.4);
            const fx = pcX + pcW * 0.5;
            const fanCol = `hsl(${(rgbHue + f * 65) % 360}, 92%, 62%)`;
            ctx.strokeStyle = fanCol;
            ctx.lineWidth = Math.max(1.5, u * 0.45);
            ctx.beginPath();
            ctx.arc(fx, fy, u * 1.6, 0, Math.PI * 2);
            ctx.stroke();
            const ang = t * 14 + f;
            ctx.beginPath();
            ctx.moveTo(fx - Math.cos(ang) * u * 1.4, fy - Math.sin(ang) * u * 1.4);
            ctx.lineTo(fx + Math.cos(ang) * u * 1.4, fy + Math.sin(ang) * u * 1.4);
            ctx.stroke();
        }

        // Wide Gaming Monitor + Stand (Center-Left)
        const monW = u * 25;
        const monH = u * 15;
        const monX = Math.round(cx - u * 14.5);
        const monY = Math.round(deskY - u * 18.5);

        // Stand
        pxRect(ctx, monX + monW * 0.42, monY + monH, monW * 0.16, u * 3.5, "#2d3548");
        pxRect(ctx, monX + monW * 0.28, deskY - u * 1, monW * 0.44, u * 1.2, "#46516b");

        // Monitor Bezel
        pxRect(ctx, monX - u * 0.8, monY - u * 0.8, monW + u * 1.6, monH + u * 1.6, "#3b455e");
        pxRect(ctx, monX, monY, monW, monH, "#0c101c");

        // Active 16-Bit Action Game Inside Monitor
        const scrX = monX + u * 1;
        const scrY = monY + u * 1;
        const scrW = monW - u * 2;
        const scrH = monH - u * 2;
        pxRect(ctx, scrX, scrY, scrW, scrH, "#141029");

        // Retro Horizon Grid inside game
        pxRect(ctx, scrX, scrY + scrH * 0.62, scrW, scrH * 0.38, "#261436");
        ctx.fillStyle = "rgba(255, 92, 71, 0.35)";
        for (let gy = 0; gy < 3; gy++) {
            ctx.fillRect(scrX, Math.round(scrY + scrH * (0.68 + gy * 0.11)), scrW, Math.max(1, Math.round(u * 0.35)));
        }

        // Flashing Laser Shots & Target Explosion
        const shotFrac = (t * 2.8) % 1;
        const lx = scrX + scrW * 0.2 + shotFrac * scrW * 0.55;
        const ly = scrY + scrH * 0.48;
        pxRect(ctx, lx, ly, u * 3.2, u * 0.9, "#4ce8ff");
        if (shotFrac > 0.72) {
            // Pixel explosion burst
            pxRect(ctx, scrX + scrW * 0.74, ly - u * 1.5, u * 3.2, u * 3.2, "#ff5c47");
            pxRect(ctx, scrX + scrW * 0.76, ly - u * 0.8, u * 1.8, u * 1.8, "#ffe08a");
        }

        // Moving Crosshair Reticle
        const chX = scrX + scrW * 0.55 + Math.sin(t * 4.2) * u * 3.5;
        const chY = scrY + scrH * 0.44 + Math.cos(t * 3.1) * u * 1.8;
        pxRect(ctx, chX - u * 1.8, chY, u * 3.6, u * 0.5, "#ff4733");
        pxRect(ctx, chX, chY - u * 1.8, u * 0.5, u * 3.6, "#ff4733");

        // In-Game Top HUD (HP Bar + "+1 MORE MATCH" Flashing Tag)
        pxRect(ctx, scrX + u * 0.8, scrY + u * 0.8, u * 7, u * 1.2, "#3d1818");
        pxRect(ctx, scrX + u * 0.8, scrY + u * 0.8, u * 5.2, u * 1.2, "#4ec4a0");
        if (Math.sin(t * 8) > -0.3) {
            ctx.fillStyle = "#ffe08a";
            ctx.font = `700 ${Math.max(7, Math.round(7.5 * dpr))}px 'Silkscreen', monospace`;
            ctx.textAlign = "center";
            ctx.fillText("1 MORE MATCH!", scrX + scrW * 0.5, scrY + scrH - u * 1.4);
        }

        // RGB Pixel Keyboard & Gaming Mouse on Desk
        pxRect(ctx, monX + u * 2, deskY + u * 0.6, u * 15, u * 2.2, "#10141f");
        for (let k = 0; k < 7; k++) {
            pxRect(ctx, monX + u * (2.6 + k * 2.0), deskY + u * 1.1, u * 1.4, u * 1.1, `hsl(${(rgbHue + k * 35) % 360}, 90%, 62%)`);
        }
        pxRect(ctx, monX + u * 19, deskY + u * 0.9, u * 2.8, u * 1.9, "#1c2233");
        pxRect(ctx, monX + u * 20, deskY + u * 1.1, u * 0.8, u * 0.8, "#ff5c47");
    }

    // ---- TRAP PHASE 3 (6–9s): 2:47 AM DEEP REGRET SCENE ----
    function drawTrapRegretPhase(ctx, w, h, cx, cy, dpr, t) {
        // Cold midnight blue + faint crimson guilt glow
        const g = ctx.createRadialGradient(cx, cy, 8 * dpr, cx, cy, 155 * dpr);
        g.addColorStop(0, "rgba(64, 92, 148, 0.30)");
        g.addColorStop(0.55, "rgba(180, 48, 48, 0.14)");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        const u = Math.max(3, Math.floor(Math.min(w, h) / 48));
        const deskY = Math.round(cy + u * 12);

        // Midnight Window on Upper Left with Crescent Moon & Rain
        const winX = Math.round(cx - u * 22);
        const winY = Math.round(cy - u * 14);
        const winW = u * 11;
        const winH = u * 12;
        pxRect(ctx, winX, winY, winW, winH, "#0d1629");
        ctx.strokeStyle = "#2b3954";
        ctx.lineWidth = Math.max(2, u * 0.6);
        ctx.strokeRect(winX, winY, winW, winH);
        // Moon
        pxRect(ctx, winX + u * 7, winY + u * 2, u * 2.2, u * 2.2, "#dce8ff");
        pxRect(ctx, winX + u * 7.8, winY + u * 1.8, u * 1.6, u * 1.6, "#0d1629");
        // Falling pixel rain streaks outside window
        ctx.fillStyle = "rgba(148, 184, 240, 0.45)";
        for (let r = 0; r < 6; r++) {
            const rx = winX + u * (1.5 + r * 1.6);
            const ry = winY + ((t * 28 + r * 13) % (winH - u * 2));
            ctx.fillRect(Math.round(rx), Math.round(ry), Math.max(1, u * 0.35), u * 1.8);
        }

        // Flashing Red Digital Alarm Clock on Right ("02:47 AM")
        const clkX = Math.round(cx + u * 7.5);
        const clkY = Math.round(deskY - u * 6.5);
        const clkW = u * 14.5;
        const clkH = u * 6.5;
        pxRect(ctx, clkX, clkY, clkW, clkH, "#141016");
        ctx.strokeStyle = "#592528";
        ctx.lineWidth = Math.max(1.5, u * 0.5);
        ctx.strokeRect(clkX, clkY, clkW, clkH);
        const colonOn = Math.sin(t * 6) > 0;
        ctx.fillStyle = "#ff4d3d";
        ctx.font = `700 ${Math.max(9, Math.round(10 * dpr))}px 'Silkscreen', monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(colonOn ? "02:47" : "02 47", clkX + clkW * 0.5, clkY + clkH * 0.52);

        // Desk Surface
        pxRect(ctx, cx - u * 25, deskY, u * 50, u * 3.2, "#1c1f2b");
        pxRect(ctx, cx - u * 25, deskY, u * 50, u * 0.8, "#33394d");

        // Untouched Closed Stack of Textbooks on Left (Dusty / Unopened)
        const bkX = Math.round(cx - u * 21);
        pxRect(ctx, bkX, deskY - u * 2.4, u * 9.5, u * 2.4, "#4a635d");
        pxRect(ctx, bkX + u * 0.6, deskY - u * 2.0, u * 8.3, u * 0.6, "#dcd3be");
        pxRect(ctx, bkX + u * 0.8, deskY - u * 4.8, u * 8.5, u * 2.4, "#6e4740");
        pxRect(ctx, bkX + u * 1.4, deskY - u * 4.4, u * 7.2, u * 0.6, "#dcd3be");

        // Slouched Pixel Student Silhouette with Head Buried in Hands on the Desk
        const stX = Math.round(cx - u * 2.5);
        const breath = Math.round(Math.sin(t * 1.8) * u * 0.4);
        // Shoulders & hunched hoodie torso
        pxRect(ctx, stX - u * 7, deskY - u * 7 + breath, u * 14, u * 7 - breath, "#1e2738");
        pxRect(ctx, stX - u * 5.5, deskY - u * 9.2 + breath, u * 11, u * 2.6, "#27334a");
        // Forearms folded on desk
        pxRect(ctx, stX - u * 8, deskY - u * 2.5, u * 16, u * 2.5, "#171f2e");
        // Bowed head resting in hands
        pxRect(ctx, stX - u * 3.2, deskY - u * 10.5 + breath, u * 6.4, u * 5.4, "#d9a98b");
        // Hair cap
        pxRect(ctx, stX - u * 3.4, deskY - u * 11.2 + breath, u * 6.8, u * 2.8, "#12151f");
        // Hands covering face/forehead
        pxRect(ctx, stX - u * 4.2, deskY - u * 7.6 + breath, u * 2.2, u * 3.4, "#c99679");
        pxRect(ctx, stX + u * 2.0, deskY - u * 7.6 + breath, u * 2.2, u * 3.4, "#c99679");

        // Heavy Regret Cloud / Empty Progress Bar Floating Above Student
        const barW = u * 20;
        const barH = u * 4.2;
        const barX = Math.round(stX - barW / 2);
        const barY = Math.round(cy - u * 13 + Math.sin(t * 2) * u * 0.6);
        pxRect(ctx, barX, barY, barW, barH, "rgba(22, 10, 12, 0.92)");
        ctx.strokeStyle = "#e85845";
        ctx.lineWidth = Math.max(1.5, u * 0.5);
        ctx.strokeRect(barX, barY, barW, barH);
        ctx.fillStyle = "#ff8a7a";
        ctx.font = `700 ${Math.max(8, Math.round(8.5 * dpr))}px 'Silkscreen', monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("0H STUDIED • REGRET", stX, barY + barH * 0.52);
    }

    // Progressive Pixel-Stepped Oval Shield
    function drawProgressivePixelOval(ctx, cx, cy, rx, ry, px, progress, t, sealElapsed) {
        const totalHalfSteps = 44;
        const eased = 1 - Math.pow(1 - Math.max(0, Math.min(1, progress)), 2.2);
        const drawnSteps = Math.max(1, Math.round(eased * totalHalfSteps));
        const pulse = 0.72 + 0.28 * Math.sin(t * 3.6);
        const block = Math.max(3, px - 1);

        if (eased > 0.25) {
            const fillAlpha = Math.min(0.14, (eased - 0.25) * 0.19);
            ctx.save();
            ctx.fillStyle = `rgba(78, 196, 160, ${fillAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx * 0.96, ry * 0.96, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        for (let i = 0; i <= drawnSteps; i++) {
            const frac = i / totalHalfSteps;
            const dAng = frac * Math.PI;
            const isLead = progress < 1 && i >= drawnSteps - 2;

            [-1, 1].forEach((dir) => {
                const ang = -Math.PI / 2 + dir * dAng;
                const x = Math.round((cx + Math.cos(ang) * rx) / px) * px;
                const y = Math.round((cy + Math.sin(ang) * ry) / px) * px;
                ctx.fillStyle = isLead ? "#ffffff" : (i % 5 === 0 ? "#a8fae0" : `rgba(78, 196, 160, ${pulse.toFixed(2)})`);
                ctx.fillRect(x, y, block, block);
            });
        }

        if (progress >= 1) {
            ctx.save();
            ctx.strokeStyle = "rgba(168, 250, 224, 0.22)";
            ctx.lineWidth = Math.max(1.5, px * 0.32);
            ctx.setLineDash([px * 1.5, px * 1.5]);
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx * 0.88, ry * 0.88, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }

        if (sealElapsed > 0 && sealElapsed < 0.45) {
            const fp = sealElapsed / 0.45;
            const expand = 1 + fp * 0.16;
            ctx.save();
            ctx.strokeStyle = `rgba(184, 255, 232, ${(1 - fp) * 0.85})`;
            ctx.lineWidth = Math.max(2, px * 0.6 * (1 - fp * 0.5));
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx * expand, ry * expand, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }
    }

    function startPixelScene(mode) {
        clearTimersAndCanvas();
        const cv = document.getElementById("ob-pixel-canvas");
        if (!cv) return;
        const ctx = cv.getContext("2d");

        const particles = Array.from({ length: 48 }, (_, i) => ({
            x: Math.random(),
            y: Math.random(),
            ph: i * 0.57,
            sp: 0.38 + (i % 5) * 0.11,
            side: i % 2 === 0 ? -1 : 1,
            sz: i % 3 === 0 ? 4 : 3
        }));

        let startTs = 0;
        let shieldLockPlayed = false;
        let lastTrapPhase = -1;
        let trapCyclesCompleted = 0;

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
            const h = Math.max(210, Math.round(rect.height * dpr));
            if (cv.width !== w || cv.height !== h) {
                cv.width = w;
                cv.height = h;
            }

            ctx.imageSmoothingEnabled = false;
            ctx.clearRect(0, 0, w, h);

            // Subtle retro scanlines
            ctx.fillStyle = "rgba(255, 255, 255, 0.022)";
            for (let sy = 0; sy < h; sy += Math.round(4 * dpr)) {
                ctx.fillRect(0, sy, w, Math.round(1 * dpr));
            }

            const cx = w * 0.5;
            const cy = h * 0.54;
            const px = Math.max(4, Math.floor(Math.min(w, h) / 30));

            if (mode === "trapCycle") {
                // 3-Second Morphing Cycle: 0-3s Phone -> 3-6s PC Gaming -> 6-9s 2:47 AM Regret
                const phaseDur = 3.0;
                const cycleTime = t % (phaseDur * 3);
                const phaseIdx = Math.floor(cycleTime / phaseDur);
                const phaseLocalT = cycleTime % phaseDur;

                if (phaseIdx !== lastTrapPhase) {
                    if (lastTrapPhase === 2 && phaseIdx === 0) trapCyclesCompleted++;
                    if (lastTrapPhase !== -1 && trapCyclesCompleted === 0) {
                        SFX.trapMorph(phaseIdx);
                    }
                    lastTrapPhase = phaseIdx;

                    const badgeEl = document.getElementById("ob-trap-phase-pill");
                    const labels = ["01 • ENDLESS SCROLLING", "02 • PC GAMING TRAP", "03 • 2:47 AM REGRET"];
                    if (badgeEl) badgeEl.textContent = labels[phaseIdx] || labels[0];

                    document.querySelectorAll(".ob-phase-chip[data-pidx]").forEach((el) => {
                        el.classList.toggle("is-active", parseInt(el.getAttribute("data-pidx"), 10) === phaseIdx);
                    });
                }

                if (phaseIdx === 0) drawTrapPhonePhase(ctx, w, h, cx, cy, dpr, t, particles);
                else if (phaseIdx === 1) drawTrapPCGamingPhase(ctx, w, h, cx, cy, dpr, t);
                else drawTrapRegretPhase(ctx, w, h, cx, cy, dpr, t);

                // Crisp Pixel Glitch-Wipe Flash right at each 3-second scene switch
                if (phaseLocalT < 0.20) {
                    const gf = 1 - phaseLocalT / 0.20;
                    ctx.fillStyle = `rgba(232, 88, 69, ${(gf * 0.28).toFixed(2)})`;
                    ctx.fillRect(0, 0, w, h);
                    ctx.fillStyle = `rgba(255, 224, 138, ${(gf * 0.55).toFixed(2)})`;
                    for (let b = 0; b < 6; b++) {
                        const gy = Math.round(((b * 0.17 + phaseLocalT * 2.4) % 1) * h);
                        ctx.fillRect(0, gy, w, Math.max(2, Math.round(4 * dpr)));
                    }
                }
            } else if (mode === "brainAttack") {
                const g = ctx.createRadialGradient(cx, cy, px * 2, cx, cy, px * 15);
                g.addColorStop(0, "rgba(232, 88, 69, 0.38)");
                g.addColorStop(1, "rgba(232, 88, 69, 0)");
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);

                if (brainSpriteCanvas) {
                    const maxH = h * 0.62;
                    const maxW = w * 0.54;
                    const aspect = (brainSpriteCanvas.width || 4) / (brainSpriteCanvas.height || 3);
                    let dw = maxW;
                    let dh = dw / aspect;
                    if (dh > maxH) { dh = maxH; dw = dh * aspect; }
                    const jx = Math.round(Math.sin(t * 22) * 1.4 * dpr);
                    const jy = Math.round(Math.cos(t * 17) * 1.0 * dpr);
                    ctx.save();
                    ctx.filter = Math.sin(t * 9) > 0.6 ? "brightness(1.12) saturate(1.2)" : "none";
                    ctx.drawImage(brainSpriteCanvas, Math.round(cx - dw / 2 + jx), Math.round(cy - dh / 2 + jy), Math.round(dw), Math.round(dh));
                    ctx.restore();
                }

                particles.forEach((p, idx) => {
                    const cyc = (t * 0.72 + p.ph) % 1;
                    if (idx < 22) {
                        const bx = cx + p.side * (w * 0.46 * (1 - cyc));
                        const by = cy - px * 6 + (idx % 7) * px * 1.8;
                        ctx.fillStyle = idx % 2 === 0 ? "#ff5c47" : "#ff9b8a";
                        ctx.fillRect(Math.round(bx), Math.round(by), Math.round(9 * dpr), Math.round(3 * dpr));
                    } else {
                        const dx = cx + Math.sin(p.ph * 5) * px * 9.5;
                        const dy = cy + px * 4 + cyc * h * 0.34;
                        ctx.fillStyle = `rgba(232, 88, 69, ${(1 - cyc).toFixed(2)})`;
                        ctx.fillRect(Math.round(dx), Math.round(dy), Math.round(4 * dpr), Math.round(4 * dpr));
                    }
                });
            } else if (mode === "emeraldShield") {
                const SEAL_TIME = 1.35;
                const progress = Math.min(1, t / SEAL_TIME);
                const sealElapsed = Math.max(0, t - SEAL_TIME);

                if (progress >= 1 && !shieldLockPlayed) {
                    shieldLockPlayed = true;
                    SFX.shieldLock();
                }

                const g = ctx.createRadialGradient(cx, cy, px * 2, cx, cy, px * 16);
                g.addColorStop(0, `rgba(78, 196, 160, ${(0.18 + progress * 0.24).toFixed(2)})`);
                g.addColorStop(0.65, "rgba(78, 196, 160, 0.08)");
                g.addColorStop(1, "rgba(78, 196, 160, 0)");
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);

                const ovalRx = Math.min(w * 0.37, h * 0.46);
                const ovalRy = ovalRx * 0.78;

                if (brainSpriteCanvas) {
                    const maxW = ovalRx * 1.44;
                    const maxH = ovalRy * 1.40;
                    const aspect = (brainSpriteCanvas.width || 4) / (brainSpriteCanvas.height || 3);
                    let dw = maxW;
                    let dh = dw / aspect;
                    if (dh > maxH) { dh = maxH; dw = dh * aspect; }
                    const bob = Math.round(Math.sin(t * 2.2) * 2.8 * dpr);
                    ctx.save();
                    ctx.shadowColor = "rgba(78, 196, 160, 0.55)";
                    ctx.shadowBlur = (8 + progress * 8) * dpr;
                    ctx.drawImage(brainSpriteCanvas, Math.round(cx - dw / 2), Math.round(cy - dh / 2 + bob), Math.round(dw), Math.round(dh));
                    ctx.restore();
                }

                drawProgressivePixelOval(ctx, cx, cy, ovalRx, ovalRy, px, progress, t, sealElapsed);

                if (sealElapsed > 0) {
                    const blockFade = Math.min(1, sealElapsed / 0.35);
                    particles.forEach((p, idx) => {
                        const cyc = (sealElapsed * 0.72 + p.ph) % 1;
                        if (idx < 20) {
                            const ang = (idx / 20) * Math.PI * 2;
                            const wallX = cx + Math.cos(ang) * (ovalRx * 1.05);
                            const wallY = cy + Math.sin(ang) * (ovalRy * 1.05);
                            if (cyc < 0.62) {
                                const frac = cyc / 0.62;
                                const distExtra = (1 - frac) * (px * 11);
                                const bx = wallX + Math.cos(ang) * distExtra;
                                const by = wallY + Math.sin(ang) * distExtra;
                                ctx.globalAlpha = blockFade;
                                ctx.fillStyle = "#ff5c47";
                                ctx.fillRect(Math.round(bx), Math.round(by), Math.round(4.5 * dpr), Math.round(4.5 * dpr));
                            } else {
                                const sp = (cyc - 0.62) / 0.38;
                                const deflect = sp * px * 3.4;
                                const sx = wallX + Math.cos(ang + 0.25) * deflect;
                                const sy = wallY + Math.sin(ang + 0.25) * deflect;
                                ctx.globalAlpha = (1 - sp) * blockFade;
                                ctx.fillStyle = "#b8ffe8";
                                ctx.fillRect(Math.round(sx), Math.round(sy), Math.round(4 * dpr), Math.round(4 * dpr));
                            }
                        } else {
                            const sx = cx + Math.sin(p.ph * 6) * ovalRx * 0.62;
                            const sy = cy + ovalRy * 0.55 - cyc * ovalRy * 1.1;
                            ctx.fillStyle = idx % 2 === 0 ? "#a8fae0" : "#f5c95d";
                            ctx.globalAlpha = Math.sin(cyc * Math.PI) * 0.78 * blockFade;
                            ctx.fillRect(Math.round(sx), Math.round(sy), Math.round(3 * dpr), Math.round(3 * dpr));
                        }
                    });
                    ctx.globalAlpha = 1;
                }
            } else if (mode === "pyramid") {
                const g = ctx.createRadialGradient(cx, cy - px * 5, px, cx, cy, px * 16);
                g.addColorStop(0, "rgba(245, 201, 93, 0.32)");
                g.addColorStop(0.5, "rgba(78, 196, 160, 0.14)");
                g.addColorStop(1, "rgba(78, 196, 160, 0)");
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);

                const pyrCy = cy + px * 4.4;
                const pyrPal = {
                    "G": "#4ec4a0",
                    "1": Math.sin(t * 5) > 0 ? "#a8fae0" : "#6ee7c0",
                    "L": "#364f4a",
                    "D": "#15211f",
                    "2": "#253834",
                    "3": "#1d2c29",
                    "4": "#16211f"
                };
                drawMatrix(ctx, SPRITES.pyramid, pyrPal, cx, pyrCy, px);

                const crownPx = Math.max(2, Math.floor(px * 0.56));
                const crownY = pyrCy - px * 9.2 + Math.round(Math.sin(t * 3.2) * px * 0.38);
                const crownPal = {
                    "Y": "#f5c95d",
                    "1": "#ffe787",
                    "2": "#fff8d6",
                    "R": "#4ec4a0",
                    "G": "#c28b22"
                };
                drawMatrix(ctx, SPRITES.crown, crownPal, cx, crownY, crownPx);

                const fontSize = Math.max(8, Math.round(9 * dpr));
                ctx.font = `700 ${fontSize}px 'Silkscreen', monospace`;
                ctx.textBaseline = "middle";

                const youX = Math.min(w - 115 * dpr, cx + px * 4.4);
                const youY = crownY + px * 0.4;
                ctx.strokeStyle = "#f5c95d";
                ctx.lineWidth = 1.6 * dpr;
                ctx.beginPath();
                ctx.moveTo(cx + px * 2.2, crownY + px * 0.8);
                ctx.lineTo(youX - 4 * dpr, youY);
                ctx.stroke();

                ctx.fillStyle = "#ffe787";
                ctx.textAlign = "left";
                ctx.fillText("★ YOU (TOP 1%)", youX, youY);

                const otherY = pyrCy + px * 4.2;
                ctx.strokeStyle = "rgba(157, 176, 168, 0.72)";
                ctx.lineWidth = 1.4 * dpr;
                ctx.beginPath();
                ctx.moveTo(cx - px * 9.5, otherY);
                ctx.lineTo(Math.max(12 * dpr, cx - px * 13.5), otherY);
                ctx.stroke();

                ctx.fillStyle = "#9db0a8";
                ctx.textAlign = "right";
                ctx.fillText("OTHER PEOPLE", Math.max(100 * dpr, cx - px * 10.8), otherY - px * 2.2);

                particles.slice(0, 22).forEach((p, idx) => {
                    const cyc = (t * 0.45 + p.ph) % 1;
                    const sx = cx + Math.sin(p.ph * 6) * px * 11;
                    const sy = h * 0.90 - cyc * h * 0.78;
                    ctx.fillStyle = idx % 2 === 0 ? "#fff3b0" : "#4ec4a0";
                    ctx.globalAlpha = Math.sin(cyc * Math.PI);
                    ctx.fillRect(Math.round(sx), Math.round(sy), Math.round(3 * dpr), Math.round(3 * dpr));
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
    // 5. SAVE REAL SETTINGS TO FOCUSFLOW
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
    // 6. RENDER 11-STEP / 5-ACT EXPERIENCE
    // ------------------------------------------
    function renderStep(isStepChange) {
        clearTimersAndCanvas();
        const pct = Math.round(((ob.step + 1) / TOTAL_STEPS) * 100);
        progFill.style.width = `${pct}%`;

        document.body.classList.remove("mood-danger", "mood-sage", "mood-contract");
        if (ob.step >= 5 && ob.step <= 7) {
            document.body.classList.add("mood-danger");
            if (isStepChange && ob.step === 5) SFX.dangerShift();
            SFX.startTensionPulse();
        } else if (ob.step === 8 || ob.step === 9) {
            document.body.classList.add("mood-sage");
            if (isStepChange && ob.step === 8) SFX.emeraldShift();
            else SFX.stopTension();
        } else if (ob.step === 10) {
            SFX.stopTension();
            const allSealed = ob.bonds.study && ob.bonds.focus && ob.bonds.sleep;
            document.body.classList.add(allSealed ? "mood-sage" : "mood-contract");
        } else {
            SFX.stopTension();
        }

        if (ob.step !== 10) ob.bondsAnimated = false;

        backBtn.classList.toggle("hidden", ob.step === 0);
        nextBtn.disabled = false;
        nextBtn.textContent = "Continue →";

        const track = getTrack();
        const dist = getDistraction();
        const lostMonths = Math.max(1, Math.min(6, Math.round((ob.screenHrs * 365) / (16 * 30))));
        const lostDays = Math.round((ob.screenHrs * 365) / 16);

        // STEP 0 — ACT 1: MEET BIKU (RESPONSIVE HERO)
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
                    <div class="ob-hero-copy">
                        <span class="ob-kicker">YOUR PERSONAL ACCOUNTABILITY GUARDIAN</span>
                        <h1 class="ob-title">Hi, I'm Biku.</h1>
                        <p class="ob-lead">You didn't open FocusFlow by accident. You're here because your future matters—and you're done watching hours disappear into a glowing screen.</p>
                        <div class="ob-name-box">
                            <label for="ob-name-inp">YOUR NAME (FOR YOUR CHARTER)</label>
                            <input type="text" id="ob-name-inp" class="ob-input" placeholder="Enter your name (optional)" maxlength="36" value="${esc(ob.name)}">
                        </div>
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

        // STEP 2 — ACT 2B: REAL DAILY SCREEN TIME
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

        // STEP 5 — ACT 3A (RED ZONE): 3-PHASE PIXEL TRAP (PHONE -> PC GAMING -> 2:47 AM REGRET)
        if (ob.step === 5) {
            stageEl.innerHTML = `
                <div class="ob-scene-layout">
                    <div class="ob-scene-visual">
                        <div class="ob-viz-card">
                            <canvas id="ob-pixel-canvas"></canvas>
                            <div class="ob-viz-overlay">
                                <span class="ob-pill" id="ob-trap-phase-pill">01 • ENDLESS SCROLLING</span>
                                <span class="ob-pill">${ob.screenHrs}H / DAY LOST</span>
                            </div>
                            <div class="ob-phase-strip" aria-hidden="true">
                                <span class="ob-phase-chip is-active" data-pidx="0">1. PHONE</span>
                                <span class="ob-phase-chip" data-pidx="1">2. PC GAMING</span>
                                <span class="ob-phase-chip" data-pidx="2">3. REGRET</span>
                            </div>
                        </div>
                    </div>
                    <div class="ob-scene-content">
                        <div class="ob-viz-copy">
                            <span class="ob-kicker">THE SILENT TRAP</span>
                            <h2 class="ob-title">Your dream doesn't care how badly you want it.</h2>
                            <p class="ob-lead">First it's "5 minutes" on your phone. Then "one more match" on PC. Then it's <strong style="color:var(--ob-text);">2:47 AM</strong> with unopened books—and in <strong style="color:var(--ob-text);">${esc(track.name)}</strong> (${esc(track.crowd)} competing), every <span class="ob-highlight">${ob.screenHrs}-hour wasted day</span> hands your seat to someone else.</p>
                        </div>
                    </div>
                </div>
            `;
            startPixelScene("trapCycle");
            return;
        }

        // STEP 6 — ACT 3B (RED ZONE): ANIMATED 12-MONTH CALENDAR WIPE + HIGHLIGHTED DAYS-LOST CALLOUT
        if (ob.step === 6) {
            stageEl.innerHTML = `
                <div class="ob-scene-layout">
                    <div class="ob-scene-visual">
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
                    </div>
                    <div class="ob-scene-content">
                        <div class="ob-lost-callout" id="ob-lost-callout">
                            <div class="ob-lost-stat">
                                <span class="ob-lost-num">${ob.screenHrs}H/DAY</span>
                                <span class="ob-lost-lbl">SCREEN LEAK</span>
                            </div>
                            <div class="ob-lost-stat">
                                <span class="ob-lost-num">${lostMonths} MO</span>
                                <span class="ob-lost-lbl">WIPED / YEAR</span>
                            </div>
                            <div class="ob-lost-stat is-peak">
                                <span class="ob-lost-num">${lostDays} DAYS</span>
                                <span class="ob-lost-lbl">ERASED / YEAR</span>
                            </div>
                        </div>
                        <div class="ob-viz-copy">
                            <span class="ob-kicker">DO THE MATH ON ${esc(dist.label.toUpperCase())}</span>
                            <h2 class="ob-title"><span class="ob-highlight">${ob.screenHrs} hrs/day</span> = <span class="ob-highlight">${lostDays} waking days</span> gone every year.</h2>
                            <p class="ob-lead">That is <strong style="color:var(--ob-text);">${lostMonths} full months</strong> vanished into a glowing screen—enough time to finish and revise your entire syllabus twice over.</p>
                        </div>
                    </div>
                </div>
            `;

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
                stepTimers.push(tid);
            }

            stepTimers.push(setTimeout(() => {
                document.getElementById("ob-lost-callout")?.classList.add("is-revealed");
                SFX.calSummary();
            }, 260 + lostMonths * 240));
            return;
        }

        // STEP 7 — ACT 3C (RED ZONE): EXACT PIXEL BRAIN UNDER ATTACK + 5 TAGS DROPPING + BULLETS
        if (ob.step === 7) {
            const downTags = ["↓ MARKS", "↓ FOCUS", "↓ MEMORY", "↓ SLEEP", "↓ DISCIPLINE"];
            stageEl.innerHTML = `
                <div class="ob-scene-layout">
                    <div class="ob-scene-visual">
                        <div class="ob-viz-card">
                            <canvas id="ob-pixel-canvas"></canvas>
                            <div class="ob-viz-overlay">
                                <span class="ob-pill">ATTENTION FRACTURED</span>
                                <span class="ob-pill">HIGH RISK</span>
                            </div>
                        </div>
                    </div>
                    <div class="ob-scene-content">
                        <div class="ob-tags-row">
                            ${downTags.map((lbl, i) => `<span class="ob-metric-tag is-down" style="--tag-i:${i};">${lbl}</span>`).join("")}
                        </div>
                        <div class="ob-viz-copy">
                            <h2 class="ob-title">Half-focused hours <span class="ob-highlight">kill retention</span>.</h2>
                            <ul class="ob-bullets">
                                <li>Every ping resets your brain—taking 20+ minutes to regain deep focus.</li>
                                <li>You finish the night exhausted, behind syllabus, and stuck in guilt.</li>
                                <li>Late-night scrolling ruins sleep, erasing what you studied all day.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `;
            startPixelScene("brainAttack");
            for (let i = 0; i < downTags.length; i++) {
                stepTimers.push(setTimeout(() => SFX.tagDrop(i), 140 + i * 240));
            }
            nextBtn.textContent = "Break Out With FocusFlow →";
            return;
        }

        // STEP 8 — ACT 4A (EMERALD SHIFT): PROGRESSIVE ANIMATED OVAL SHIELD + 5 TAGS RISING + BULLETS
        if (ob.step === 8) {
            const upTags = ["↑ MARKS", "↑ DEEP FOCUS", "↑ RETENTION", "↑ DEEP SLEEP", "↑ GRIP"];
            stageEl.innerHTML = `
                <div class="ob-scene-layout">
                    <div class="ob-scene-visual">
                        <div class="ob-viz-card">
                            <canvas id="ob-pixel-canvas"></canvas>
                            <div class="ob-viz-overlay">
                                <span class="ob-pill">FOCUSFLOW SHIELD</span>
                                <span class="ob-pill">HOURS RECLAIMED</span>
                            </div>
                        </div>
                    </div>
                    <div class="ob-scene-content">
                        <div class="ob-tags-row">
                            ${upTags.map((lbl, i) => `<span class="ob-metric-tag is-up" style="--tag-i:${i};">${lbl}</span>`).join("")}
                        </div>
                        <div class="ob-viz-copy">
                            <span class="ob-kicker">THE TURNING POINT</span>
                            <h2 class="ob-title">FocusFlow takes back your <span class="ob-highlight">lost hours</span>.</h2>
                            <ul class="ob-bullets">
                                <li>Replaces fragile willpower with locked-in Strict Mode study blocks.</li>
                                <li>Resets tired focus in Garden Space so retention stays sharp.</li>
                                <li>Protects your 10 PM wind-down in Sleep Space so memory sticks overnight.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `;
            startPixelScene("emeraldShield");
            for (let i = 0; i < upTags.length; i++) {
                stepTimers.push(setTimeout(() => SFX.tagRise(i), 1080 + i * 220));
            }
            nextBtn.textContent = "Why FocusFlow Wins →";
            return;
        }

        // STEP 9 — ACT 4B (EMERALD SHIFT): PYRAMID + "YOU" vs "OTHER PEOPLE" + 4 SPOTLIGHT CARDS + RIGHT-SLIDE LINE
        if (ob.step === 9) {
            const pillars = [
                { title: "🔒 STRICT MODE",    desc: "Locks 50/10 Pomodoro & 60m Flow so you stop quitting mid-session." },
                { title: "🎯 PRIORITY #1",    desc: "Deadline alerts + auto-credited study hours on your most critical task." },
                { title: "🛡️ BIKU CO-PILOT",  desc: "Tracks every section, catches where grip slips, and coaches your exact goal." },
                { title: "🌿 GARDEN & SLEEP", desc: "Box breathing resets burnout; 10 PM Sleep Space locks in memory overnight." }
            ];

            stageEl.innerHTML = `
                <div class="ob-scene-layout">
                    <div class="ob-scene-visual">
                        <div class="ob-viz-card">
                            <canvas id="ob-pixel-canvas"></canvas>
                            <div class="ob-viz-overlay">
                                <span class="ob-pill">TOP 1% SYSTEM</span>
                                <span class="ob-pill">BUILT FOR RESULTS</span>
                            </div>
                        </div>
                    </div>
                    <div class="ob-scene-content">
                        <div class="ob-pillars-grid">
                            ${pillars.map((p, i) => `
                                <div class="ob-pillar" style="--card-i:${i};">
                                    <strong>${p.title}</strong>
                                    <span>${p.desc}</span>
                                </div>
                            `).join("")}
                        </div>
                        <div class="ob-viz-copy ob-slide-right-last">
                            <h2 class="ob-title">One workspace. <span class="ob-highlight">Zero excuses.</span></h2>
                        </div>
                    </div>
                </div>
            `;
            startPixelScene("pyramid");
            for (let i = 0; i < pillars.length; i++) {
                stepTimers.push(setTimeout(() => SFX.cardPop(i), 260 + i * 650));
            }
            stepTimers.push(setTimeout(() => SFX.transition(), 2860));
            nextBtn.textContent = "Sign My Three Bonds →";
            return;
        }

        // STEP 10 — ACT 5: DAILY GOAL + THE THREE BONDS (RESPONSIVE 2-COL ON DESKTOP)
        if (ob.step === 10) {
            const todayStr = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
            const signer = ob.name.trim() || "Focused Aspirant";
            const hrsText = `${Math.round(ob.goalMins / 60)}h`;
            const stampedCount = Number(ob.bonds.study) + Number(ob.bonds.focus) + Number(ob.bonds.sleep);
            const allSealed = stampedCount === 3;
            const shouldAnimateBonds = !ob.bondsAnimated;
            ob.bondsAnimated = true;

            stageEl.innerHTML = `
                <div class="ob-charter-layout">
                    <div class="ob-charter-side">
                        <span class="ob-kicker">DAILY STUDY TARGET</span>
                        <div class="ob-goal-grid" role="radiogroup" aria-label="Daily Study Target">
                            ${GOALS.map((g) => `
                                <button type="button" class="ob-goal-card ${ob.goalMins === g.mins ? "selected" : ""}" data-goal="${g.mins}">
                                    <strong>${g.label}</strong>
                                    <span>${esc(g.sub)}</span>
                                </button>
                            `).join("")}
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
                    </div>

                    <div class="ob-parchment">
                        <div class="ob-parch-head">
                            <span class="ob-parch-title">THE THREE BONDS (${stampedCount}/3)</span>
                            <span class="ob-parch-date">${esc(todayStr)}</span>
                        </div>

                        <div class="ob-bonds-list">
                            <div class="ob-bond-row ${shouldAnimateBonds ? "is-entering" : ""} ${ob.bonds.study ? "is-stamped" : ""}" style="--bond-i:0;">
                                <div class="ob-bond-copy">
                                    <span class="ob-bond-kicker">BOND I • STUDY CONTRACT</span>
                                    <span class="ob-bond-text">I, ${esc(signer)}, will protect ${hrsText}/day for ${esc(track.name)} and show up even when motivation is low.</span>
                                </div>
                                <button type="button" class="ob-wax-btn ${ob.bonds.study ? "is-stamped" : ""}" data-bond="study" aria-pressed="${ob.bonds.study}">
                                    ${ob.bonds.study ? "SEALED<br>✓" : "STAMP<br>BOND I"}
                                </button>
                            </div>

                            <div class="ob-bond-row ${shouldAnimateBonds ? "is-entering" : ""} ${ob.bonds.focus ? "is-stamped" : ""}" style="--bond-i:1;">
                                <div class="ob-bond-copy">
                                    <span class="ob-bond-kicker">BOND II • FOCUS CONTRACT</span>
                                    <span class="ob-bond-text">No mid-session phone scrolling. I will attack Priority #1 and use Strict Mode whenever distraction creeps in.</span>
                                </div>
                                <button type="button" class="ob-wax-btn ${ob.bonds.focus ? "is-stamped" : ""}" data-bond="focus" aria-pressed="${ob.bonds.focus}">
                                    ${ob.bonds.focus ? "SEALED<br>✓" : "STAMP<br>BOND II"}
                                </button>
                            </div>

                            <div class="ob-bond-row ${shouldAnimateBonds ? "is-entering" : ""} ${ob.bonds.sleep ? "is-stamped" : ""}" style="--bond-i:2;">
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
                </div>
            `;

            if (shouldAnimateBonds) {
                for (let i = 0; i < 3; i++) {
                    stepTimers.push(setTimeout(() => SFX.bondSlide(i), 140 + i * 320));
                }
            }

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
    // 7. NAVIGATION & AUDIO CONTROLS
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

    window.addEventListener("beforeunload", () => {
        clearTimersAndCanvas();
        SFX.stopTension();
    });

    renderStep(false);
})();
