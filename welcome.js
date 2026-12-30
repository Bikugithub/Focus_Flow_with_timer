// ==========================================
// FOCUSFLOW WELCOME ENGINE (welcome.js — v63)
// Zero-Skip Guided Experience • Unified Responsive CTA Docking (Desktop Inline / Mobile Bottom)
// 5-Second Human Pixel-Art Trap Cycle:
//   1. Handheld Glowing Smartphone + Side-Profile Viewer
//   2. Organized PC Gaming Battlestation + Back-View Player (Top-Left Clock)
//   3. 2:47 AM Regret with Visible Disappointed Eyes & Hair ("ANOTHER DAY WASTED")
// Exact brain-pixel.png Sprite • Progressive Animated Pixel Oval Shield
// Highlighted "Days Lost" Calendar • Proportional Crown Pyramid • Three Bonds Charter
// ==========================================
(function () {
    const shellEl = document.getElementById("ob-shell");
    const stageEl = document.getElementById("ob-stage");
    const footerEl = document.getElementById("ob-footer");
    const progFill = document.getElementById("ob-prog-fill");
    const backBtn = document.getElementById("btn-ob-back");
    const nextBtn = document.getElementById("btn-ob-next");
    const soundBtn = document.getElementById("btn-ob-sound");
    if (!stageEl || !footerEl) return;

    // ------------------------------------------
    // 1. UNIFIED RESPONSIVE FOOTER DOCKING
    // Desktop (>= 920px): docks directly under right-hand content column
    // Mobile/Tablet (< 920px): stays anchored cleanly at bottom of .ob-shell
    // ------------------------------------------
    function syncFooterPlacement() {
        const isDesktop = window.innerWidth >= 920;
        const slot = stageEl.querySelector(".ob-inline-footer-slot");
        if (isDesktop && slot) {
            if (footerEl.parentElement !== slot) slot.appendChild(footerEl);
        } else {
            if (footerEl.parentElement !== shellEl) shellEl.appendChild(footerEl);
        }
    }

    window.addEventListener("resize", syncFooterPlacement);
    window.addEventListener("orientationchange", () => setTimeout(syncFooterPlacement, 120));

    // ------------------------------------------
    // 2. EMOTIONAL RETRO PIXEL SOUND ENGINE (NON-ROBOTIC WEB AUDIO)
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
    // 3. PRELOAD brain-pixel.png & STRIP OUTER WHITE BACKGROUND (BFS FLOOD FILL)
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
    // 4. DATA MODELS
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
    // 5. PIXEL-ART SPRITES & 5-SECOND HUMAN TRAP RENDERERS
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

    // ---- TRAP PHASE 1 (0–5s): HANDHELD GLOWING SMARTPHONE + SIDE-PROFILE VIEWER ----
    function drawTrapPhonePhase(ctx, w, h, cx, cy, dpr, t, particles) {
        const u = Math.max(3, Math.floor(Math.min(w, h) / 52));
        const phoneCx = Math.round(cx + u * 8.5);
        const phoneCy = Math.round(cy + u * 1.5);

        // Glowing light cone cast from the smartphone screen onto the viewer's face on the left
        const cone = ctx.createLinearGradient(phoneCx - u * 8, phoneCy, cx - u * 24, phoneCy);
        cone.addColorStop(0, "rgba(255, 110, 95, 0.34)");
        cone.addColorStop(0.55, "rgba(130, 168, 255, 0.14)");
        cone.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = cone;
        ctx.beginPath();
        ctx.moveTo(phoneCx - u * 8, phoneCy - u * 12);
        ctx.lineTo(cx - u * 24, phoneCy - u * 16);
        ctx.lineTo(cx - u * 24, phoneCy + u * 16);
        ctx.lineTo(phoneCx - u * 8, phoneCy + u * 12);
        ctx.closePath();
        ctx.fill();

        // Floating golden hours pulled toward the phone
        particles.slice(0, 26).forEach((p, idx) => {
            const cyc = (t * p.sp + p.ph) % 1;
            const ang = idx * 1.7 + t * 0.4;
            const dist = (1 - cyc) * u * 22;
            const x = phoneCx + Math.cos(ang) * dist;
            const y = phoneCy + Math.sin(ang) * dist * 0.75;
            ctx.fillStyle = cyc < 0.42 ? "#f5c95d" : "#ff5a47";
            ctx.globalAlpha = Math.sin(cyc * Math.PI) * 0.85;
            ctx.fillRect(Math.round(x), Math.round(y), Math.round(3 * dpr), Math.round(3 * dpr));
        });
        ctx.globalAlpha = 1;

        // ---- SIDE-PROFILE VIEWER ON LEFT (HEAD, HAIR, LIT FACE, EYE STARING AT SCREEN) ----
        const hx = Math.round(cx - u * 17.5);
        const hy = Math.round(cy + u * 3);
        const nod = Math.round(Math.sin(t * 1.9) * u * 0.45);

        // Dark hoodie neck & shoulders
        pxRect(ctx, hx - u * 8, hy + u * 7, u * 16, u * 14, "#151b29");
        pxRect(ctx, hx - u * 6, hy + u * 5, u * 11, u * 3, "#1f283d");
        // Arm reaching forward to hold the phone
        pxRect(ctx, hx + u * 2, hy + u * 11, u * 18, u * 4.2, "#192233");
        pxRect(ctx, hx + u * 2, hy + u * 11, u * 18, u * 1.0, "#313e59");

        // Head shape (facing right toward phone)
        pxRect(ctx, hx - u * 5.5, hy - u * 8.5 + nod, u * 11, u * 12, "#2a2024");
        // Face profile lit by screen glow
        pxRect(ctx, hx + u * 0.5, hy - u * 6.5 + nod, u * 5.6, u * 9.5, "#d8a48c");
        pxRect(ctx, hx + u * 4.8, hy - u * 6.0 + nod, u * 1.8, u * 8.2, "#f0c2ab"); // Bright screen rim light on forehead/nose/chin
        pxRect(ctx, hx + u * 6.2, hy - u * 2.2 + nod, u * 1.4, u * 2.0, "#f0c2ab"); // Nose bridge

        // Detailed Pixel Hair (dark layered locks)
        pxRect(ctx, hx - u * 6.8, hy - u * 10.2 + nod, u * 12.6, u * 4.2, "#10131c");
        pxRect(ctx, hx - u * 7.4, hy - u * 7.2 + nod, u * 7.5, u * 9.2, "#10131c");
        pxRect(ctx, hx - u * 5.5, hy - u * 11.2 + nod, u * 9.5, u * 2.0, "#1d2333");
        pxRect(ctx, hx + u * 2.5, hy - u * 8.2 + nod, u * 3.8, u * 1.8, "#10131c"); // Front fringe

        // Focused/hypnotized pixel eye reflecting screen glow
        pxRect(ctx, hx + u * 3.4, hy - u * 3.5 + nod, u * 2.0, u * 1.4, "#ffffff");
        pxRect(ctx, hx + u * 4.4, hy - u * 3.3 + nod, u * 1.0, u * 1.0, "#ff5c47"); // Screen reflection in pupil

        // ---- CLEAR, DETAILED PIXEL SMARTPHONE HELD IN HANDS ----
        const ph = u * 32;
        const pw = u * 18.5;
        const x0 = Math.round(phoneCx - pw / 2);
        const y0 = Math.round(phoneCy - ph / 2);
        const b = Math.max(3, Math.round(u * 1.1));

        // Phone drop shadow + crimson glow rim + metallic bezel
        pxRect(ctx, x0 + b, y0 + b, pw, ph, "#05070a");
        pxRect(ctx, x0 - 2 * dpr, y0 - 2 * dpr, pw + 4 * dpr, ph + 4 * dpr, "#ff6854");
        pxRect(ctx, x0, y0, pw, ph, "#121822");

        const sx = x0 + b * 1.15;
        const sy = y0 + b * 1.9;
        const sw = pw - b * 2.3;
        const sh = ph - b * 3.8;

        // Top speaker notch
        pxRect(ctx, phoneCx - u * 3.2, y0 + b * 0.65, u * 5.6, u * 0.8, "#323d4d");
        pxRect(ctx, phoneCx + u * 3.2, y0 + b * 0.65, u * 0.9, u * 0.9, "#ff5c47");

        // Clipped Scrolling Reels Screen (100% crisp & clear)
        ctx.save();
        ctx.beginPath();
        ctx.rect(sx, sy, sw, sh);
        ctx.clip();
        pxRect(ctx, sx, sy, sw, sh, "#0d111a");

        const cardH = Math.round(sh * 0.72);
        const scrollOff = (t * 62 * dpr) % (cardH + 8 * dpr);
        const cardCols = ["#38172b", "#211c3d", "#3d1a1a"];

        for (let k = -1; k <= 2; k++) {
            const cyCard = sy + k * (cardH + 8 * dpr) - scrollOff;
            pxRect(ctx, sx + 3 * dpr, cyCard, sw - 6 * dpr, cardH, cardCols[(k + 3) % 3]);
            pxRect(ctx, sx + 3 * dpr, cyCard, sw - 6 * dpr, 3 * dpr, "rgba(255,255,255,0.16)");

            // Play triangle
            ctx.fillStyle = "rgba(255,255,255,0.9)";
            const pxC = sx + sw * 0.44;
            const pyC = cyCard + cardH * 0.44;
            ctx.beginPath();
            ctx.moveTo(pxC - 4 * dpr, pyC - 6 * dpr);
            ctx.lineTo(pxC + 7 * dpr, pyC);
            ctx.lineTo(pxC - 4 * dpr, pyC + 6 * dpr);
            ctx.closePath();
            ctx.fill();

            // Heart / Comment / Share icons
            pxRect(ctx, sx + sw - 12 * dpr, cyCard + cardH * 0.40, 5 * dpr, 5 * dpr, "#ff4d6d");
            pxRect(ctx, sx + sw - 12 * dpr, cyCard + cardH * 0.54, 5 * dpr, 4 * dpr, "#dce6f2");
            pxRect(ctx, sx + sw - 12 * dpr, cyCard + cardH * 0.66, 5 * dpr, 4 * dpr, "#f5c95d");

            // Captions
            pxRect(ctx, sx + 6 * dpr, cyCard + cardH - 13 * dpr, sw * 0.54, 3 * dpr, "rgba(255,255,255,0.65)");
            pxRect(ctx, sx + 6 * dpr, cyCard + cardH - 7 * dpr, sw * 0.36, 3 * dpr, "rgba(255,255,255,0.34)");
        }

        // Top draining time bar inside phone
        const drainFrac = Math.max(0.08, 1 - ((t % 5) / 5) * 0.85);
        pxRect(ctx, sx, sy, sw, 12 * dpr, "rgba(8, 10, 14, 0.92)");
        pxRect(ctx, sx + 4 * dpr, sy + 3 * dpr, sw - 8 * dpr, 5 * dpr, "#3b1719");
        pxRect(ctx, sx + 4 * dpr, sy + 3 * dpr, (sw - 8 * dpr) * drainFrac, 5 * dpr, drainFrac > 0.4 ? "#f5c95d" : "#ff4733");
        ctx.restore();

        // Home bar
        pxRect(ctx, phoneCx - u * 3.5, y0 + ph - b * 1.2, u * 7, u * 0.8, "#6b7280");

        // Pixel Hands Holding the Phone (Left Fingers gripping side + Right Scrolling Thumb)
        // Left grip fingers wrapping around left bezel
        for (let f = 0; f < 3; f++) {
            pxRect(ctx, x0 - u * 2.2, y0 + u * (13 + f * 3.4), u * 2.8, u * 2.5, "#d8a48c");
            pxRect(ctx, x0 - u * 2.2, y0 + u * (13 + f * 3.4), u * 0.9, u * 2.5, "#b5826b");
        }
        // Right palm + animated thumb swiping upward on right edge
        const thumbSwipe = Math.round(Math.sin(t * 4.8) * u * 2.4);
        pxRect(ctx, x0 + pw - u * 0.5, y0 + u * 18, u * 4.2, u * 12, "#c9957d");
        pxRect(ctx, x0 + pw - u * 3.0, y0 + u * 20 + thumbSwipe, u * 4.8, u * 2.8, "#e6b39c");
        pxRect(ctx, x0 + pw - u * 3.0, y0 + u * 20.4 + thumbSwipe, u * 1.4, u * 2.0, "#f5d0be"); // Thumb nail highlight

        // Popping "99+" Notification Badge
        const bx = x0 + pw + u * 4.2;
        const by = y0 + u * 4 + Math.sin(t * 6) * 2.5 * dpr;
        pxRect(ctx, bx - 16 * dpr, by - 8 * dpr, 32 * dpr, 16 * dpr, "#e85845");
        ctx.strokeStyle = "#080b0a";
        ctx.lineWidth = 2 * dpr;
        ctx.strokeRect(Math.round(bx - 16 * dpr), Math.round(by - 8 * dpr), Math.round(32 * dpr), Math.round(16 * dpr));
        ctx.fillStyle = "#ffffff";
        ctx.font = `700 ${Math.round(8 * dpr)}px 'Silkscreen', monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("99+", bx, by + 1 * dpr);
    }

    // ---- TRAP PHASE 2 (5–10s): ORGANIZED PC GAMING BATTLESTATION + BACK-VIEW HUMAN ----
    function drawTrapPCGamingPhase(ctx, w, h, cx, cy, dpr, t) {
        const u = Math.max(3, Math.floor(Math.min(w, h) / 50));
        const rgbHue = Math.floor((t * 140) % 360);

        // Ambient gamer wall glow
        const g = ctx.createRadialGradient(cx, cy - u * 2, u * 2, cx, cy, u * 30);
        g.addColorStop(0, "rgba(176, 62, 255, 0.24)");
        g.addColorStop(0.55, "rgba(232, 88, 69, 0.14)");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        // 1. WALL CLOCK POSITIONED CLEANLY IN TOP-LEFT CORNER (Well away from monitor)
        const clkX = Math.round(w * 0.14);
        const clkY = Math.round(h * 0.27);
        const clkR = u * 4.4;
        ctx.fillStyle = "#161c29";
        ctx.strokeStyle = "#e85845";
        ctx.lineWidth = Math.max(2, u * 0.6);
        ctx.beginPath();
        ctx.arc(clkX, clkY, clkR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // 4 hour ticks
        pxRect(ctx, clkX - 1, clkY - clkR + u * 0.8, 2, u * 0.9, "#9db0a8");
        pxRect(ctx, clkX - 1, clkY + clkR - u * 1.7, 2, u * 0.9, "#9db0a8");
        // Fast-spinning hands burning hours
        ctx.strokeStyle = "#ffe08a";
        ctx.lineWidth = Math.max(1.5, u * 0.45);
        ctx.beginPath();
        ctx.moveTo(clkX, clkY);
        ctx.lineTo(clkX + Math.cos(t * 7.2) * clkR * 0.72, clkY + Math.sin(t * 7.2) * clkR * 0.72);
        ctx.moveTo(clkX, clkY);
        ctx.lineTo(clkX + Math.cos(t * 1.5) * clkR * 0.46, clkY + Math.sin(t * 1.5) * clkR * 0.46);
        ctx.stroke();

        // 2. ORGANIZED DESK + RGB BACKLIGHT LED STRIP
        const deskY = Math.round(cy + u * 10);
        pxRect(ctx, cx - u * 27, deskY - u * 1.1, u * 54, u * 1.1, `hsl(${rgbHue}, 88%, 58%)`); // Wall LED glow
        pxRect(ctx, cx - u * 28, deskY, u * 56, u * 4.5, "#1b202e");
        pxRect(ctx, cx - u * 28, deskY, u * 56, u * 0.9, "#364059");
        // Dark Extended Desk Mat
        pxRect(ctx, cx - u * 17, deskY + u * 0.7, u * 26, u * 3.0, "#10141f");

        // 3. WIDE GAMING MONITOR (Center-Left, Clear View Above Player)
        const monW = u * 25;
        const monH = u * 14.5;
        const monX = Math.round(cx - u * 15);
        const monY = Math.round(deskY - u * 18);

        // Monitor Stand
        pxRect(ctx, monX + monW * 0.43, monY + monH, monW * 0.14, u * 3.6, "#2c3447");
        pxRect(ctx, monX + monW * 0.30, deskY - u * 0.8, monW * 0.40, u * 1.2, "#45506b");
        // Monitor Frame
        pxRect(ctx, monX - u * 0.8, monY - u * 0.8, monW + u * 1.6, monH + u * 1.6, "#3b455e");
        pxRect(ctx, monX, monY, monW, monH, "#0c101c");

        // Detailed 16-Bit Action Game Inside Monitor
        const sx = monX + u * 0.9;
        const sy = monY + u * 0.9;
        const sw = monW - u * 1.8;
        const sh = monH - u * 1.8;
        pxRect(ctx, sx, sy, sw, sh, "#131026");
        // Arena floor grid
        pxRect(ctx, sx, sy + sh * 0.62, sw, sh * 0.38, "#261438");
        for (let gy = 0; gy < 3; gy++) {
            pxRect(ctx, sx, sy + sh * (0.68 + gy * 0.10), sw, Math.max(1, u * 0.3), "rgba(255, 92, 71, 0.35)");
        }
        // Top-left HP Bar & Top-right Mini-Map
        pxRect(ctx, sx + u * 0.8, sy + u * 0.8, u * 6.5, u * 1.1, "#3b1818");
        pxRect(ctx, sx + u * 0.8, sy + u * 0.8, u * 5.0, u * 1.1, "#4ec4a0");
        pxRect(ctx, sx + sw - u * 4.4, sy + u * 0.8, u * 3.6, u * 3.2, "#192638");
        pxRect(ctx, sx + sw - u * 3.0, sy + u * 2.0, u * 0.9, u * 0.9, "#ff4d3d");

        // Active Laser & Explosion
        const shotFrac = (t * 2.6) % 1;
        const lx = sx + sw * 0.18 + shotFrac * sw * 0.56;
        const ly = sy + sh * 0.46;
        pxRect(ctx, lx, ly, u * 3.0, u * 0.8, "#4ce8ff");
        if (shotFrac > 0.72) {
            pxRect(ctx, sx + sw * 0.74, ly - u * 1.4, u * 3.0, u * 3.0, "#ff5c47");
            pxRect(ctx, sx + sw * 0.76, ly - u * 0.7, u * 1.6, u * 1.6, "#ffe08a");
        }
        // Crosshair
        const chX = sx + sw * 0.52 + Math.sin(t * 4.2) * u * 3.4;
        const chY = sy + sh * 0.44 + Math.cos(t * 3.1) * u * 1.6;
        pxRect(ctx, chX - u * 1.6, chY, u * 3.2, u * 0.5, "#ff4733");
        pxRect(ctx, chX, chY - u * 1.6, u * 0.5, u * 3.2, "#ff4733");

        if (Math.sin(t * 7) > -0.3) {
            ctx.fillStyle = "#ffe08a";
            ctx.font = `700 ${Math.max(7, Math.round(7.2 * dpr))}px 'Silkscreen', monospace`;
            ctx.textAlign = "center";
            ctx.fillText("1 MORE MATCH!", sx + sw * 0.5, sy + sh - u * 1.2);
        }

        // 4. TEMPERED-GLASS PC TOWER (Right Side) with GPU Strip + Spinning Fans
        const pcX = Math.round(cx + u * 13);
        const pcY = Math.round(deskY - u * 17.5);
        const pcW = u * 10.5;
        const pcH = u * 17.5;
        pxRect(ctx, pcX, pcY, pcW, pcH, "#141824");
        pxRect(ctx, pcX, pcY, pcW, u * 1, "#3f4a63");
        pxRect(ctx, pcX + u * 1, pcY + u * 1.8, pcW - u * 2, pcH - u * 3.2, "#0a0d14");
        // Glowing Horizontal GPU Bar inside glass
        pxRect(ctx, pcX + u * 1.8, pcY + u * 9.2, pcW - u * 3.6, u * 1.1, `hsl(${(rgbHue + 120) % 360}, 92%, 62%)`);
        // 3 Front/Side RGB Fans
        for (let f = 0; f < 3; f++) {
            const fy = pcY + u * (4.2 + f * 4.5);
            const fx = pcX + pcW * 0.5;
            const fanCol = `hsl(${(rgbHue + f * 65) % 360}, 92%, 62%)`;
            ctx.strokeStyle = fanCol;
            ctx.lineWidth = Math.max(1.5, u * 0.42);
            ctx.beginPath();
            ctx.arc(fx, fy, u * 1.5, 0, Math.PI * 2);
            ctx.stroke();
            const ang = t * 14 + f;
            ctx.beginPath();
            ctx.moveTo(fx - Math.cos(ang) * u * 1.3, fy - Math.sin(ang) * u * 1.3);
            ctx.lineTo(fx + Math.cos(ang) * u * 1.3, fy + Math.sin(ang) * u * 1.3);
            ctx.stroke();
        }

        // RGB Keyboard & Gaming Mouse on Desk Mat
        pxRect(ctx, monX + u * 2.5, deskY + u * 1.1, u * 14, u * 2.1, "#181d2b");
        for (let k = 0; k < 7; k++) {
            pxRect(ctx, monX + u * (3.1 + k * 1.9), deskY + u * 1.5, u * 1.3, u * 1.1, `hsl(${(rgbHue + k * 35) % 360}, 90%, 62%)`);
        }
        pxRect(ctx, monX + u * 18.5, deskY + u * 1.3, u * 2.6, u * 1.8, "#1c2233");
        pxRect(ctx, monX + u * 19.4, deskY + u * 1.6, u * 0.8, u * 0.8, "#ff5c47");

        // 5. BACK-VIEW HUMAN GAMER (Positioned Lower-Center so Monitor Stays Fully Visible!)
        const gx = Math.round(cx - u * 3);
        const gy = Math.round(deskY + u * 4.5);
        const sway = Math.round(Math.sin(t * 2.6) * u * 0.45);

        // Gaming Chair Backrest Silhouette behind player
        pxRect(ctx, gx - u * 7.5, gy - u * 3.5, u * 15, u * 13, "#141620");
        pxRect(ctx, gx - u * 6.5, gy - u * 3.5, u * 1.4, u * 13, "#b83232"); // Red racing stripes
        pxRect(ctx, gx + u * 5.1, gy - u * 3.5, u * 1.4, u * 13, "#b83232");

        // Player Hoodie Shoulders (Back View)
        pxRect(ctx, gx - u * 8.5, gy + u * 1.5, u * 17, u * 9.5, "#1f2a3d");
        pxRect(ctx, gx - u * 7.2, gy + u * 0.5, u * 14.4, u * 1.8, "#2c3b54");

        // Back of Head + Hair + Gaming Headphones
        pxRect(ctx, gx - u * 4.2 + sway, gy - u * 6.8, u * 8.4, u * 7.6, "#111520"); // Dark hair back
        pxRect(ctx, gx - u * 3.4 + sway, gy - u * 7.6, u * 6.8, u * 1.6, "#1c2333");
        // Over-ear Gaming Headset Band + Glowing Earcups
        pxRect(ctx, gx - u * 4.6 + sway, gy - u * 7.4, u * 9.2, u * 1.2, "#374151");
        pxRect(ctx, gx - u * 5.6 + sway, gy - u * 4.8, u * 1.6, u * 3.6, "#262d3d");
        pxRect(ctx, gx + u * 4.0 + sway, gy - u * 4.8, u * 1.6, u * 3.6, "#262d3d");
        pxRect(ctx, gx - u * 5.4 + sway, gy - u * 3.6, u * 0.9, u * 1.4, "#ff4d3d"); // LED earcup dot
        pxRect(ctx, gx + u * 4.5 + sway, gy - u * 3.6, u * 0.9, u * 1.4, "#ff4d3d");
    }

    // ---- TRAP PHASE 3 (10–15s): 2:47 AM REGRET WITH VISIBLE DISAPPOINTED EYES & HAIR ----
    function drawTrapRegretPhase(ctx, w, h, cx, cy, dpr, t) {
        const u = Math.max(3, Math.floor(Math.min(w, h) / 50));

        // Cold midnight blue + subtle guilt glow
        const g = ctx.createRadialGradient(cx, cy, u * 2, cx, cy, u * 30);
        g.addColorStop(0, "rgba(62, 88, 142, 0.30)");
        g.addColorStop(0.58, "rgba(180, 48, 48, 0.14)");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        const deskY = Math.round(cy + u * 12);

        // 1. MIDNIGHT RAIN WINDOW (Far Left — Zero Overlap with Banner)
        const winX = Math.round(w * 0.06);
        const winY = Math.round(h * 0.25);
        const winW = u * 9.5;
        const winH = u * 11;
        pxRect(ctx, winX, winY, winW, winH, "#0c1526");
        ctx.strokeStyle = "#2b3a54";
        ctx.lineWidth = Math.max(2, u * 0.55);
        ctx.strokeRect(winX, winY, winW, winH);
        // Crescent Moon
        pxRect(ctx, winX + u * 6.0, winY + u * 1.8, u * 2.0, u * 2.0, "#dce8ff");
        pxRect(ctx, winX + u * 6.7, winY + u * 1.6, u * 1.5, u * 1.5, "#0c1526");
        // Rain streaks
        ctx.fillStyle = "rgba(148, 184, 240, 0.45)";
        for (let r = 0; r < 5; r++) {
            const rx = winX + u * (1.2 + r * 1.7);
            const ry = winY + ((t * 26 + r * 11) % (winH - u * 2));
            ctx.fillRect(Math.round(rx), Math.round(ry), Math.max(1, u * 0.35), u * 1.8);
        }

        // 2. CLEAN NON-OVERLAPPING MESSAGE BANNER (Centered Top-Middle)
        const banW = Math.min(w * 0.58, u * 31);
        const banH = u * 7.2;
        const banX = Math.round(cx - banW / 2 + u * 2.2);
        const banY = Math.round(h * 0.21);
        pxRect(ctx, banX, banY, banW, banH, "rgba(22, 10, 12, 0.92)");
        ctx.strokeStyle = "#e85845";
        ctx.lineWidth = Math.max(1.5, u * 0.45);
        ctx.strokeRect(banX, banY, banW, banH);

        ctx.fillStyle = "#ffe08a";
        ctx.font = `700 ${Math.max(8, Math.round(8.2 * dpr))}px 'Silkscreen', monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("ANOTHER DAY WASTED.", banX + banW * 0.5, banY + banH * 0.34);

        ctx.fillStyle = "#ff8a7a";
        ctx.font = `700 ${Math.max(7, Math.round(6.8 * dpr))}px 'Silkscreen', monospace`;
        ctx.fillText("0 MINS STUDIED", banX + banW * 0.5, banY + banH * 0.72);

        // 3. DESK SURFACE
        pxRect(ctx, cx - u * 27, deskY, u * 54, u * 3.8, "#1c1f2b");
        pxRect(ctx, cx - u * 27, deskY, u * 54, u * 0.8, "#33394d");

        // 4. UNOPENED CLOSED TEXTBOOKS STACK (Left on Desk)
        const bkX = Math.round(cx - u * 23);
        pxRect(ctx, bkX, deskY - u * 2.6, u * 10, u * 2.6, "#46615b");
        pxRect(ctx, bkX + u * 0.6, deskY - u * 2.1, u * 8.8, u * 0.6, "#dcd3be");
        pxRect(ctx, bkX + u * 0.8, deskY - u * 5.2, u * 8.8, u * 2.6, "#6e433c");
        pxRect(ctx, bkX + u * 1.4, deskY - u * 4.7, u * 7.4, u * 0.6, "#dcd3be");

        // 5. FLASHING RED 02:47 AM DIGITAL CLOCK (Right on Desk)
        const clkX = Math.round(cx + u * 11.5);
        const clkY = Math.round(deskY - u * 6.5);
        const clkW = u * 13.5;
        const clkH = u * 6.5;
        pxRect(ctx, clkX, clkY, clkW, clkH, "#141016");
        ctx.strokeStyle = "#592528";
        ctx.lineWidth = Math.max(1.5, u * 0.45);
        ctx.strokeRect(clkX, clkY, clkW, clkH);
        const colonOn = Math.sin(t * 5.5) > 0;
        ctx.fillStyle = "#ff4d3d";
        ctx.font = `700 ${Math.max(8, Math.round(9.2 * dpr))}px 'Silkscreen', monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(colonOn ? "02:47" : "02 47", clkX + clkW * 0.5, clkY + clkH * 0.52);

        // 6. FRONT-FACING PIXEL STUDENT WITH CLEAR HAIR, DROOPING BROWS & DISAPPOINTED EYES
        const stX = Math.round(cx - u * 0.5);
        const sigh = Math.round(Math.sin(t * 1.7) * u * 0.45);

        // Slumped hoodie torso & shoulders
        pxRect(ctx, stX - u * 8.5, deskY - u * 6.5 + sigh, u * 17, u * 6.5 - sigh, "#1e2738");
        pxRect(ctx, stX - u * 6.5, deskY - u * 8.2 + sigh, u * 13, u * 2.0, "#29364f");

        // Neck + Face (Front-facing, warm muted tone with subtle shadow)
        pxRect(ctx, stX - u * 1.8, deskY - u * 9.5 + sigh, u * 3.6, u * 2.4, "#bd8c73");
        pxRect(ctx, stX - u * 4.8, deskY - u * 17.5 + sigh, u * 9.6, u * 9.2, "#dba990");
        pxRect(ctx, stX - u * 4.8, deskY - u * 17.5 + sigh, u * 1.4, u * 9.2, "#c28f76"); // Left face shadow
        pxRect(ctx, stX + u * 3.4, deskY - u * 17.5 + sigh, u * 1.4, u * 9.2, "#c28f76"); // Right face shadow

        // Detailed Messy Pixel Hair
        pxRect(ctx, stX - u * 5.6, deskY - u * 20.5 + sigh, u * 11.2, u * 4.2, "#111520");
        pxRect(ctx, stX - u * 4.4, deskY - u * 21.6 + sigh, u * 8.8, u * 1.8, "#1c2233");
        pxRect(ctx, stX - u * 5.8, deskY - u * 17.5 + sigh, u * 1.6, u * 5.4, "#111520"); // Left sideburns/hair
        pxRect(ctx, stX + u * 4.2, deskY - u * 17.5 + sigh, u * 1.6, u * 5.4, "#111520"); // Right sideburns/hair
        pxRect(ctx, stX - u * 2.8, deskY - u * 17.0 + sigh, u * 2.4, u * 1.6, "#111520"); // Forehead lock
        pxRect(ctx, stX + u * 0.8, deskY - u * 17.0 + sigh, u * 2.2, u * 1.4, "#111520");

        // Drooping Disappointed Eyebrows (Angled downward toward outer edges)
        pxRect(ctx, stX - u * 3.4, deskY - u * 14.5 + sigh, u * 1.4, u * 0.7, "#1a1821");
        pxRect(ctx, stX - u * 2.2, deskY - u * 15.0 + sigh, u * 1.3, u * 0.7, "#1a1821");
        pxRect(ctx, stX + u * 0.9, deskY - u * 15.0 + sigh, u * 1.3, u * 0.7, "#1a1821");
        pxRect(ctx, stX + u * 2.0, deskY - u * 14.5 + sigh, u * 1.4, u * 0.7, "#1a1821");

        // Tired, Disappointed Eyes (Half-lidded, heavy under-eye shadows, looking down at books)
        const blinking = (t % 4.2) > 4.02;
        if (blinking) {
            pxRect(ctx, stX - u * 3.2, deskY - u * 12.6 + sigh, u * 2.2, u * 0.7, "#1a1821");
            pxRect(ctx, stX + u * 1.0, deskY - u * 12.6 + sigh, u * 2.2, u * 0.7, "#1a1821");
        } else {
            // Heavy upper eyelids
            pxRect(ctx, stX - u * 3.3, deskY - u * 13.4 + sigh, u * 2.4, u * 0.8, "#9c6d59");
            pxRect(ctx, stX + u * 0.9, deskY - u * 13.4 + sigh, u * 2.4, u * 0.8, "#9c6d59");
            // Eye whites
            pxRect(ctx, stX - u * 3.2, deskY - u * 12.7 + sigh, u * 2.2, u * 1.3, "#f0eee9");
            pxRect(ctx, stX + u * 1.0, deskY - u * 12.7 + sigh, u * 2.2, u * 1.3, "#f0eee9");
            // Downcast dark pupils
            pxRect(ctx, stX - u * 2.8, deskY - u * 12.3 + sigh, u * 1.2, u * 1.0, "#121621");
            pxRect(ctx, stX + u * 1.4, deskY - u * 12.3 + sigh, u * 1.2, u * 1.0, "#121621");
            // Tired dark under-eye bags
            pxRect(ctx, stX - u * 3.2, deskY - u * 11.2 + sigh, u * 2.2, u * 0.6, "#a67563");
            pxRect(ctx, stX + u * 1.0, deskY - u * 11.2 + sigh, u * 2.2, u * 0.6, "#a67563");
        }

        // Subtle quiet frown
        pxRect(ctx, stX - u * 1.2, deskY - u * 9.8 + sigh, u * 2.4, u * 0.6, "#8c5c4b");

        // Hand propping up chin/cheek in quiet regret + other arm resting on desk
        pxRect(ctx, stX + u * 3.6, deskY - u * 11.2 + sigh, u * 2.4, u * 4.8, "#cfa088");
        pxRect(ctx, stX + u * 3.8, deskY - u * 6.5, u * 3.0, u * 6.5, "#192233");
        pxRect(ctx, stX - u * 7.8, deskY - u * 2.4, u * 8.5, u * 2.4, "#171f2e");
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

            ctx.fillStyle = "rgba(255, 255, 255, 0.022)";
            for (let sy = 0; sy < h; sy += Math.round(4 * dpr)) {
                ctx.fillRect(0, sy, w, Math.round(1 * dpr));
            }

            const cx = w * 0.5;
            const cy = h * 0.54;
            const px = Math.max(4, Math.floor(Math.min(w, h) / 30));

            if (mode === "trapCycle") {
                // 5-Second Morphing Cycle: 0-5s Phone -> 5-10s PC Gaming -> 10-15s 2:47 AM Regret
                const phaseDur = 5.0;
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

                if (phaseLocalT < 0.22) {
                    const gf = 1 - phaseLocalT / 0.22;
                    ctx.fillStyle = `rgba(232, 88, 69, ${(gf * 0.26).toFixed(2)})`;
                    ctx.fillRect(0, 0, w, h);
                    ctx.fillStyle = `rgba(255, 224, 138, ${(gf * 0.5).toFixed(2)})`;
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
    // 6. SAVE REAL SETTINGS TO FOCUSFLOW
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
    // 7. RENDER 11-STEP / 5-ACT EXPERIENCE
    // ------------------------------------------
    function renderStep(isStepChange) {
        clearTimersAndCanvas();
        // Temporarily park footer back in shell before rebuilding stageEl innerHTML
        if (footerEl.parentElement !== shellEl) shellEl.appendChild(footerEl);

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

        // STEP 0 — ACT 1: MEET BIKU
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
                        <div class="ob-inline-footer-slot"></div>
                    </div>
                </div>
            `;
            document.getElementById("ob-name-inp")?.addEventListener("input", (e) => { ob.name = e.target.value; });
            nextBtn.textContent = "Let's Face The Truth →";
            syncFooterPlacement();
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
            syncFooterPlacement();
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
            syncFooterPlacement();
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
            syncFooterPlacement();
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
            syncFooterPlacement();
            return;
        }

        // STEP 5 — ACT 3A (RED ZONE): 5-SECOND 3-PHASE HUMAN PIXEL TRAP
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
                        <div class="ob-inline-footer-slot"></div>
                    </div>
                </div>
            `;
            startPixelScene("trapCycle");
            syncFooterPlacement();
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
                        <div class="ob-inline-footer-slot"></div>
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
            syncFooterPlacement();
            return;
        }

        // STEP 7 — ACT 3C (RED ZONE): EXACT PIXEL BRAIN UNDER ATTACK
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
                        <div class="ob-inline-footer-slot"></div>
                    </div>
                </div>
            `;
            startPixelScene("brainAttack");
            for (let i = 0; i < downTags.length; i++) {
                stepTimers.push(setTimeout(() => SFX.tagDrop(i), 140 + i * 240));
            }
            nextBtn.textContent = "Break Out With FocusFlow →";
            syncFooterPlacement();
            return;
        }

        // STEP 8 — ACT 4A (EMERALD SHIFT): PROGRESSIVE ANIMATED OVAL SHIELD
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
                        <div class="ob-inline-footer-slot"></div>
                    </div>
                </div>
            `;
            startPixelScene("emeraldShield");
            for (let i = 0; i < upTags.length; i++) {
                stepTimers.push(setTimeout(() => SFX.tagRise(i), 1080 + i * 220));
            }
            nextBtn.textContent = "Why FocusFlow Wins →";
            syncFooterPlacement();
            return;
        }

        // STEP 9 — ACT 4B (EMERALD SHIFT): PYRAMID + 4 SPOTLIGHT CARDS + RIGHT-SLIDE LINE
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
                        <div class="ob-inline-footer-slot"></div>
                    </div>
                </div>
            `;
            startPixelScene("pyramid");
            for (let i = 0; i < pillars.length; i++) {
                stepTimers.push(setTimeout(() => SFX.cardPop(i), 260 + i * 650));
            }
            stepTimers.push(setTimeout(() => SFX.transition(), 2860));
            nextBtn.textContent = "Sign My Three Bonds →";
            syncFooterPlacement();
            return;
        }

        // STEP 10 — ACT 5: DAILY GOAL + THE THREE BONDS CHARTER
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

                    <div class="ob-scene-content">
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
                        <div class="ob-inline-footer-slot"></div>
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
            syncFooterPlacement();
        }
    }

    // ------------------------------------------
    // 8. NAVIGATION & AUDIO CONTROLS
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
