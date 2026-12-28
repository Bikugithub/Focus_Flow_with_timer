// ==========================================
// FOCUSFLOW LIVING ZEN GARDEN ENGINE (zen-garden.js — v28)
// 60fps 10-Tree Interactive Pixel Grove • Automatic 4-Phase Native Sky
// Organic Wind Sway • Butterflies • Fireflies • Drifting Petals • Tap-to-Rustle
// ==========================================
(function () {
    // 10 Staggered Natural Tree Spots (5 Back Terrace + 5 Foreground Meadow)
    const GROVE_SPOTS = [
        // Back terrace (slightly smaller for depth)
        { x: 0.13, y: 0.62, scale: 0.80 },
        { x: 0.31, y: 0.60, scale: 0.82 },
        { x: 0.50, y: 0.61, scale: 0.82 },
        { x: 0.69, y: 0.60, scale: 0.82 },
        { x: 0.87, y: 0.62, scale: 0.80 },
        // Foreground meadow (larger, lush presence)
        { x: 0.16, y: 0.85, scale: 1.04 },
        { x: 0.33, y: 0.88, scale: 1.08 },
        { x: 0.50, y: 0.85, scale: 1.05 },
        { x: 0.67, y: 0.88, scale: 1.08 },
        { x: 0.84, y: 0.85, scale: 1.04 }
    ];

    const LEAF_PALETTE = {
        clover: ["#5fa366", "#8cd984", "#f7f4dc"],
        bonsai: ["#378544", "#78cc70", "#5fb562"],
        sakura: ["#f5a2b8", "#ffd4e0", "#e3819c"],
        pine:   ["#256652", "#4ea385", "#79c7aa"],
        lotus:  ["#f7aec2", "#ffe0ea", "#66b368"],
        wither: ["#8c7456", "#6e5a42", "#a89172"]
    };

    const STARS = Array.from({ length: 34 }, (_, i) => ({
        x: ((i * 0.6180339) % 1),
        y: ((i * 0.381966 + 0.04) % 0.44),
        s: i % 4 === 0 ? 2.5 : 1.5,
        ph: i * 1.4
    }));

    const CLOUDS = [
        { x: 0.12, y: 0.14, w: 46, speed: 0.008 },
        { x: 0.48, y: 0.22, w: 58, speed: 0.006 },
        { x: 0.82, y: 0.12, w: 40, speed: 0.010 }
    ];

    const FIREFLIES = Array.from({ length: 16 }, (_, i) => ({
        x: ((i * 0.27 + 0.05) % 0.90) + 0.05,
        y: 0.42 + ((i * 0.19) % 0.44),
        ph: i * 1.15,
        sp: 0.7 + (i % 4) * 0.25
    }));

    const BUTTERFLIES = [
        { baseX: 0.26, baseY: 0.56, ph: 0.0, col: "#ffe066", accent: "#ff9b30" },
        { baseX: 0.62, baseY: 0.66, ph: 2.2, col: "#ffd4e0", accent: "#f08ca8" },
        { baseX: 0.78, baseY: 0.52, ph: 4.1, col: "#a8e6ff", accent: "#5ba8d9" }
    ];

    const PETALS = Array.from({ length: 14 }, (_, i) => ({
        x: (i * 0.17) % 1,
        y: (i * 0.23) % 1,
        spX: 0.028 + (i % 3) * 0.01,
        spY: 0.035 + (i % 4) * 0.012,
        ph: i * 0.9,
        col: i % 2 === 0 ? "#ffd4e0" : "#fff2b3"
    }));

    // Automatic 4-Phase Local Time from Native User Clock
    function getTimePhase() {
        const h = new Date().getHours();
        if (h >= 5 && h < 12) return { id: "morning",   label: "MORNING",   icon: "🌅" };
        if (h >= 12 && h < 17) return { id: "afternoon", label: "AFTERNOON", icon: "☀️" };
        if (h >= 17 && h < 20) return { id: "evening",   label: "EVENING",   icon: "🌇" };
        return { id: "night", label: "NIGHT", icon: "🌙" };
    }

    function px(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    // ==========================================
    // 1. PURE PIXEL TREE SPRITE (TRANSPARENT BACKDROP)
    // Used in both the 10-Tree Living Grove & Terrarium
    // ==========================================
    function drawTreeOnly(ctx, plantId, stageIdx, t, isWithered, cx, baseY, size, swayPx) {
        const u = size / 32;
        const ox = cx - size / 2;
        const oy = baseY - size * 0.88;
        const sw = swayPx || 0;

        ctx.save();
        ctx.imageSmoothingEnabled = false;

        // Soft ground shadow directly under tree
        ctx.fillStyle = "rgba(12, 24, 16, 0.24)";
        ctx.fillRect(Math.round(cx - 7 * u), Math.round(baseY - 1.5 * u), Math.round(14 * u), Math.round(3 * u));

        if (isWithered) {
            px(ctx, ox + 15 * u, oy + 17 * u, 2 * u, 11 * u, "#5c4a3d");
            px(ctx, ox + 12 * u, oy + 20 * u, 3 * u, 1.5 * u, "#5c4a3d");
            px(ctx, ox + 11 * u, oy + 19 * u, 2 * u, 1.5 * u, "#4a3b30");
            px(ctx, ox + 17 * u, oy + 21 * u, 3 * u, 1.5 * u, "#5c4a3d");
            px(ctx, ox + 19 * u, oy + 19 * u, 2 * u, 2 * u, "#4a3b30");
            px(ctx, ox + 10 * u, oy + 27 * u, 2 * u, 1.5 * u, "#8c7456");
            px(ctx, ox + 20 * u, oy + 27.5 * u, 2 * u, 1.5 * u, "#8c7456");
            ctx.restore();
            return;
        }

        if (stageIdx === 0) {
            px(ctx, ox + 11 * u, oy + 26 * u, 10 * u, 2.5 * u, "#6e472d");
            px(ctx, ox + 13 * u, oy + 25 * u, 6 * u, 1.5 * u, "#8c5b3a");
            px(ctx, ox + 14.5 * u, oy + 23.5 * u, 3 * u, 2 * u, plantId === "sakura" ? "#e0b782" : "#5c3b24");
            ctx.restore();
            return;
        }

        if (stageIdx === 1) {
            px(ctx, ox + 15 * u, oy + 21 * u, 2 * u, 7 * u, plantId === "sakura" ? "#6e4238" : "#477d48");
            const l1 = plantId === "sakura" ? "#f09cb3" : (plantId === "pine" ? "#4c9670" : "#63ad5c");
            const l2 = plantId === "sakura" ? "#ffd6e2" : (plantId === "pine" ? "#79c7aa" : "#8bd173");
            px(ctx, ox + (11.5 + sw * 0.5) * u, oy + 19 * u, 4 * u, 2.5 * u, l1);
            px(ctx, ox + (16.5 + sw * 0.5) * u, oy + 19 * u, 4 * u, 2.5 * u, l2);
            ctx.restore();
            return;
        }

        if (stageIdx === 2) {
            if (plantId === "pine") {
                px(ctx, ox + 15 * u, oy + 22 * u, 2 * u, 6 * u, "#5e3c26");
                px(ctx, ox + (10 + sw * 0.6) * u, oy + 19 * u, 12 * u, 3.5 * u, "#256651");
                px(ctx, ox + (12 + sw * 0.8) * u, oy + 15 * u, 8 * u, 4 * u, "#338064");
                px(ctx, ox + (14 + sw) * u, oy + 12 * u, 4 * u, 3 * u, "#4ea382");
            } else if (plantId === "sakura") {
                px(ctx, ox + 15 * u, oy + 18 * u, 2 * u, 10 * u, "#664033");
                px(ctx, ox + (10 + sw) * u, oy + 14 * u, 12 * u, 5 * u, "#f099b0");
                px(ctx, ox + (12 + sw) * u, oy + 12 * u, 8 * u, 3 * u, "#ffd6e2");
            } else if (plantId === "lotus") {
                px(ctx, ox + 9 * u, oy + 25 * u, 14 * u, 3.5 * u, "#4c95b8");
                px(ctx, ox + 11 * u, oy + 25 * u, 5 * u, 2 * u, "#529954");
                px(ctx, ox + 15 * u, oy + 18 * u, 2 * u, 8 * u, "#3f7a49");
                px(ctx, ox + (13 + sw) * u, oy + 14 * u, 6 * u, 5 * u, "#ed8ca6");
                px(ctx, ox + (14.5 + sw) * u, oy + 13 * u, 3 * u, 2 * u, "#ffd1de");
            } else {
                px(ctx, ox + 14.5 * u, oy + 19 * u, 3 * u, 9 * u, "#784f32");
                px(ctx, ox + (9 + sw) * u, oy + 14 * u, 14 * u, 6 * u, "#3b8747");
                px(ctx, ox + (12 + sw) * u, oy + 11 * u, 8 * u, 4 * u, "#6cc468");
            }
            ctx.restore();
            return;
        }

        // STAGE 3: FULL BLOOM (Rich 5-Species Pixel Art)
        if (plantId === "clover") {
            px(ctx, ox + (6 + sw * 0.4) * u, oy + 17 * u, 20 * u, 11 * u, "#2c6b39");
            px(ctx, ox + (8 + sw * 0.7) * u, oy + 14 * u, 16 * u, 11 * u, "#438f4d");
            px(ctx, ox + (10 + sw) * u, oy + 12 * u, 12 * u, 8 * u, "#62b363");
            [[10, 14], [15, 11], [20, 15], [12, 20], [18, 21]].forEach(([fx, fy]) => {
                px(ctx, ox + (fx + sw) * u, oy + fy * u, 2.5 * u, 2.5 * u, "#f7f4dc");
                px(ctx, ox + (fx + 0.8 + sw) * u, oy + (fy + 0.8) * u, 1 * u, 1 * u, "#e8d27d");
            });
        } else if (plantId === "bonsai") {
            px(ctx, ox + 10 * u, oy + 24 * u, 12 * u, 4 * u, "#8f5d3e");
            px(ctx, ox + 9 * u, oy + 23 * u, 14 * u, 2 * u, "#ad7450");
            px(ctx, ox + 15 * u, oy + 17 * u, 3.5 * u, 7 * u, "#6e472d");
            px(ctx, ox + 12 * u, oy + 14 * u, 5 * u, 4 * u, "#6e472d");
            px(ctx, ox + 15 * u, oy + 11 * u, 3.5 * u, 4 * u, "#6e472d");
            px(ctx, ox + (5 + sw * 0.8) * u, oy + 13 * u, 9 * u, 4 * u, "#2b6e39");
            px(ctx, ox + (7 + sw * 0.8) * u, oy + 12 * u, 6 * u, 2 * u, "#5fb562");
            px(ctx, ox + (10 + sw) * u, oy + 7 * u, 12 * u, 5 * u, "#378544");
            px(ctx, ox + (12 + sw) * u, oy + 6 * u, 8 * u, 2 * u, "#78cc70");
            px(ctx, ox + (18 + sw * 0.8) * u, oy + 12 * u, 9 * u, 4 * u, "#2b6e39");
            px(ctx, ox + (20 + sw * 0.8) * u, oy + 11 * u, 6 * u, 2 * u, "#5fb562");
        } else if (plantId === "sakura") {
            px(ctx, ox + 14 * u, oy + 16 * u, 4 * u, 12 * u, "#5e3a2d");
            px(ctx, ox + 13 * u, oy + 25 * u, 6 * u, 3 * u, "#5e3a2d");
            px(ctx, ox + 10 * u, oy + 14 * u, 5 * u, 2 * u, "#5e3a2d");
            px(ctx, ox + 17 * u, oy + 13 * u, 5 * u, 2 * u, "#5e3a2d");
            px(ctx, ox + (5 + sw * 0.8) * u, oy + 9 * u, 22 * u, 7 * u, "#e3819c");
            px(ctx, ox + (8 + sw) * u, oy + 5 * u, 16 * u, 9 * u, "#f5a2b8");
            px(ctx, ox + (11 + sw) * u, oy + 4 * u, 10 * u, 4 * u, "#ffd4e0");
        } else if (plantId === "pine") {
            px(ctx, ox + 14 * u, oy + 23 * u, 4 * u, 5 * u, "#5e3c26");
            px(ctx, ox + (5 + sw * 0.4) * u, oy + 19 * u, 22 * u, 4.5 * u, "#1c4f41");
            px(ctx, ox + (8 + sw * 0.7) * u, oy + 14 * u, 16 * u, 5 * u, "#256652");
            px(ctx, ox + (11 + sw * 0.9) * u, oy + 9 * u, 10 * u, 5 * u, "#328067");
            px(ctx, ox + (13.5 + sw) * u, oy + 5 * u, 5 * u, 4.5 * u, "#4ea385");
            px(ctx, ox + (15 + sw) * u, oy + 3 * u, 2 * u, 2.5 * u, "#79c7aa");
        } else {
            // Moonlit Lotus on shimmering mini pond
            px(ctx, ox + 4 * u, oy + 24 * u, 24 * u, 4.5 * u, "#3d85ab");
            px(ctx, ox + 6 * u, oy + 25 * u, 20 * u, 2.5 * u, "#68b6d9");
            const rip = Math.sin(t * 3.0) > 0 ? 1 : 0;
            px(ctx, ox + (8 + rip) * u, oy + 25.5 * u, 4 * u, 1 * u, "#d4f2ff");
            px(ctx, ox + 6 * u, oy + 23 * u, 8 * u, 3 * u, "#448c4d");
            px(ctx, ox + 18 * u, oy + 23.5 * u, 8 * u, 2.5 * u, "#448c4d");
            px(ctx, ox + 15 * u, oy + 17 * u, 2 * u, 8 * u, "#387042");
            px(ctx, ox + (10 + sw) * u, oy + 13 * u, 12 * u, 5 * u, "#e884a0");
            px(ctx, ox + (12 + sw) * u, oy + 10 * u, 8 * u, 5.5 * u, "#f7aec2");
            px(ctx, ox + (14 + sw) * u, oy + 8.5 * u, 4 * u, 4 * u, "#ffe0ea");
            px(ctx, ox + (15 + sw) * u, oy + 12 * u, 2 * u, 2 * u, "#f7d979");
        }

        ctx.restore();
    }

    // ==========================================
    // 2. SHARED 4-TIME SKY & LIVING MEADOW BACKDROP
    // ==========================================
    function drawLivingSkyAndMeadow(ctx, w, h, phaseId, t, isCompact) {
        const horizonY = Math.round(h * (isCompact ? 0.68 : 0.48));

        // 1. 4-Phase Sky Gradient
        const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
        if (phaseId === "morning") {
            sky.addColorStop(0, "#7ea7d9");
            sky.addColorStop(0.55, "#f0b9a8");
            sky.addColorStop(1, "#fce1b6");
        } else if (phaseId === "afternoon") {
            sky.addColorStop(0, "#5fa4de");
            sky.addColorStop(0.6, "#9fd3f5");
            sky.addColorStop(1, "#d9f0e6");
        } else if (phaseId === "evening") {
            sky.addColorStop(0, "#2c2552");
            sky.addColorStop(0.5, "#8f425b");
            sky.addColorStop(1, "#f29452");
        } else {
            sky.addColorStop(0, "#090f24");
            sky.addColorStop(0.55, "#142042");
            sky.addColorStop(1, "#22345e");
        }
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, horizonY + 2);

        // 2. Celestial Bodies (Sun / Moon / Stars)
        if (phaseId === "night") {
            STARS.forEach((s) => {
                const a = 0.25 + 0.75 * Math.abs(Math.sin(t * 2.1 + s.ph));
                ctx.fillStyle = `rgba(245, 250, 255, ${a.toFixed(2)})`;
                ctx.fillRect(Math.round(s.x * w), Math.round(s.y * h), s.s, s.s);
            });
            // Shooting star every 6 seconds
            const shootCycle = t % 6.5;
            if (shootCycle < 0.7 && !isCompact) {
                const sp = shootCycle / 0.7;
                const sx = w * (0.2 + sp * 0.45);
                const sy = h * (0.06 + sp * 0.22);
                ctx.strokeStyle = "rgba(255, 250, 220, 0.75)";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(sx, sy);
                ctx.lineTo(sx - 22, sy - 10);
                ctx.stroke();
            }
            // Glowing Pixel Crescent Moon
            const mx = Math.round(w * 0.80), my = Math.round(h * 0.16);
            ctx.fillStyle = "rgba(255, 245, 195, 0.18)";
            ctx.beginPath(); ctx.arc(mx, my, isCompact ? 15 : 22, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#fff5c2";
            ctx.beginPath(); ctx.arc(mx, my, isCompact ? 9 : 13, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#101a38";
            ctx.beginPath(); ctx.arc(mx + (isCompact ? 4 : 5), my - 2, isCompact ? 8 : 11, 0, Math.PI * 2); ctx.fill();
        } else {
            const sunX = phaseId === "morning" ? w * 0.20 : (phaseId === "afternoon" ? w * 0.78 : w * 0.50);
            const sunY = phaseId === "morning" ? horizonY - 16 : (phaseId === "afternoon" ? h * 0.17 : horizonY - 6);
            const sunR = isCompact ? 11 : 17;
            const sunCol = phaseId === "evening" ? "#ffbe5c" : (phaseId === "morning" ? "#ffe494" : "#fff1a8");

            ctx.fillStyle = phaseId === "evening" ? "rgba(255, 165, 80, 0.28)" : "rgba(255, 240, 170, 0.28)";
            ctx.beginPath(); ctx.arc(sunX, sunY, sunR * 1.7 + Math.sin(t * 2) * 2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = sunCol;
            ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2); ctx.fill();
        }

        // 3. Drifting Pixel Clouds
        const cloudCol = phaseId === "night"
            ? "rgba(65, 92, 145, 0.35)"
            : (phaseId === "evening" ? "rgba(255, 185, 150, 0.55)" : (phaseId === "morning" ? "rgba(255, 240, 232, 0.78)" : "rgba(255, 255, 255, 0.82)"));
        CLOUDS.forEach((c) => {
            const cw = isCompact ? c.w * 0.65 : c.w;
            const cx = (((c.x + t * c.speed) % 1.24) - 0.12) * w;
            const cy = c.y * horizonY;
            px(ctx, cx, cy, cw, isCompact ? 6 : 9, cloudCol);
            px(ctx, cx + cw * 0.18, cy - (isCompact ? 4 : 6), cw * 0.62, isCompact ? 5 : 7, cloudCol);
        });

        // 4. Distant Rolling Hills & Garden Fence (Full Grove Only)
        if (!isCompact) {
            const hillCol1 = phaseId === "night" ? "#162d38" : (phaseId === "evening" ? "#4e394c" : "#669e6b");
            const hillCol2 = phaseId === "night" ? "#1c3b38" : (phaseId === "evening" ? "#3b4744" : "#548c58");
            ctx.fillStyle = hillCol1;
            ctx.beginPath();
            ctx.moveTo(0, horizonY);
            for (let x = 0; x <= w; x += 24) {
                ctx.lineTo(x, horizonY - 12 - Math.sin(x * 0.012) * 14);
            }
            ctx.lineTo(w, horizonY);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = hillCol2;
            ctx.beginPath();
            ctx.moveTo(0, horizonY + 4);
            for (let x = 0; x <= w; x += 24) {
                ctx.lineTo(x, horizonY - 4 - Math.cos(x * 0.017 + 1) * 9);
            }
            ctx.lineTo(w, horizonY + 4);
            ctx.closePath();
            ctx.fill();

            // Cozy Wooden Garden Fence along the back terrace
            const fenceCol = phaseId === "night" ? "#3b3545" : (phaseId === "evening" ? "#6b4c42" : "#9c7856");
            px(ctx, 0, horizonY - 6, w, 2, fenceCol);
            px(ctx, 0, horizonY - 2, w, 2, fenceCol);
            for (let fx = 8; fx < w; fx += 20) {
                px(ctx, fx, horizonY - 10, 3, 12, fenceCol);
            }
        }

        // 5. Lush Layered Grass Meadow
        const meadow = ctx.createLinearGradient(0, horizonY, 0, h);
        if (phaseId === "night") {
            meadow.addColorStop(0, "#1d423a");
            meadow.addColorStop(1, "#122926");
        } else if (phaseId === "evening") {
            meadow.addColorStop(0, "#4c6e46");
            meadow.addColorStop(1, "#2f4a36");
        } else if (phaseId === "morning") {
            meadow.addColorStop(0, "#7eb865");
            meadow.addColorStop(1, "#558c49");
        } else {
            meadow.addColorStop(0, "#7cc25d");
            meadow.addColorStop(1, "#4c8f43");
        }
        ctx.fillStyle = meadow;
        ctx.fillRect(0, horizonY, w, h - horizonY);

        if (!isCompact) {
            // Subtle stepping-stone garden path winding across the middle
            const stoneCol = phaseId === "night" ? "rgba(160, 185, 200, 0.25)" : "rgba(236, 226, 200, 0.45)";
            for (let i = 0; i < 9; i++) {
                const sx = w * (0.08 + i * 0.105);
                const sy = horizonY + (h - horizonY) * (0.45 + Math.sin(i * 0.9) * 0.06);
                px(ctx, sx, sy, 16, 6, stoneCol);
            }

            // Swaying pixel grass tufts
            const tuftCol = phaseId === "night" ? "#2e6352" : (phaseId === "evening" ? "#668a52" : "#96d474");
            for (let gx = 10; gx < w; gx += 26) {
                const gy = horizonY + 14 + ((gx * 17) % Math.max(24, h - horizonY - 24));
                const gSway = Math.sin(t * 2.4 + gx * 0.1) * 1.6;
                px(ctx, gx + gSway, gy - 4, 2, 5, tuftCol);
                px(ctx, gx + 4 + gSway * 0.8, gy - 3, 2, 4, tuftCol);
            }
        }
    }

    // ==========================================
    // 3. CIRCULAR TERRARIUM RENDERER (FOR MAIN DIAL)
    // ==========================================
    function drawTerrariumTree(ctx, plantId, stageIdx, t, isWithered, size) {
        const phase = getTimePhase();
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        drawLivingSkyAndMeadow(ctx, size, size, phase.id, t, true);

        const sway = Math.sin(t * 2.1) * 0.7;
        drawTreeOnly(ctx, plantId, stageIdx, t, isWithered, size * 0.5, size * 0.84, size * 0.76, sway);

        // Night fireflies or daytime sparkle inside terrarium
        if (phase.id === "night") {
            for (let i = 0; i < 4; i++) {
                const fx = size * (0.2 + i * 0.2) + Math.sin(t * 1.8 + i) * 7;
                const fy = size * (0.45 + (i % 2) * 0.16) + Math.cos(t * 1.4 + i) * 5;
                const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 3 + i));
                ctx.fillStyle = `rgba(190, 255, 130, ${a.toFixed(2)})`;
                ctx.fillRect(Math.round(fx), Math.round(fy), 3, 3);
            }
        } else if (stageIdx === 3 && !isWithered && Math.sin(t * 3.5) > 0.25) {
            ctx.fillStyle = "#fff6c2";
            ctx.fillRect(Math.round(size * 0.26), Math.round(size * 0.28), 3, 3);
            ctx.fillRect(Math.round(size * 0.72), Math.round(size * 0.34), 3, 3);
        }
        ctx.restore();
    }

    function drawMiniPlantIcon(ctx, plantId, size) {
        ctx.clearRect(0, 0, size, size);
        drawTreeOnly(ctx, plantId, 3, 0.5, false, size * 0.5, size * 0.90, size * 0.92, 0);
    }

    // ==========================================
    // 4. 60FPS INTERACTIVE 10-TREE LIVING GROVE CONTROLLER
    // ==========================================
    function createGroveController(canvasEl) {
        let trees = [];
        let selectedTreeId = null;
        let onSelectCb = null;
        let rafId = null;
        let lastTs = 0;
        let isRunning = false;

        // Per-slot rustle bounce state & falling leaves
        const bounceUntil = {};
        const fallingLeaves = [];

        function playRustleSFX() {
            try {
                if (typeof settings !== "undefined" && settings && !settings.sound) return;
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                if (!window._ffGroveAudioCtx) window._ffGroveAudioCtx = new AC();
                const ctx = window._ffGroveAudioCtx;
                if (ctx.state === "suspended") ctx.resume().catch(() => {});
                const now = ctx.currentTime;

                // Soft rustling leaves noise + gentle wood chime
                const len = Math.floor(ctx.sampleRate * 0.16);
                const buf = ctx.createBuffer(1, len, ctx.sampleRate);
                const ch = buf.getChannelData(0);
                for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
                const src = ctx.createBufferSource();
                src.buffer = buf;
                const flt = ctx.createBiquadFilter();
                flt.type = "bandpass";
                flt.frequency.value = 1800;
                const ng = ctx.createGain();
                ng.gain.setValueAtTime(0.08, now);
                ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
                src.connect(flt); flt.connect(ng); ng.connect(ctx.destination);
                src.start(now);

                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(528, now);
                osc.frequency.exponentialRampToValueAtTime(660, now + 0.14);
                g.gain.setValueAtTime(0.0001, now);
                g.gain.exponentialRampToValueAtTime(0.07, now + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + 0.24);
            } catch (e) {}
        }

        function spawnRustleLeaves(x, y, plantId, isWithered) {
            const cols = isWithered ? LEAF_PALETTE.wither : (LEAF_PALETTE[plantId] || LEAF_PALETTE.clover);
            for (let i = 0; i < 10; i++) {
                fallingLeaves.push({
                    x: x + (Math.random() - 0.5) * 28,
                    y: y - 24 + (Math.random() - 0.5) * 18,
                    vx: (Math.random() - 0.5) * 38,
                    vy: -18 - Math.random() * 28,
                    life: 1.0 + Math.random() * 0.6,
                    maxLife: 1.6,
                    ph: Math.random() * 6.28,
                    size: 3 + Math.random() * 2,
                    col: cols[i % cols.length]
                });
            }
        }

        function handleTap(e) {
            if (!trees.length) return;
            const rect = canvasEl.getBoundingClientRect();
            const pxX = ((e.clientX - rect.left) / rect.width) * canvasEl.width;
            const pxY = ((e.clientY - rect.top) / rect.height) * canvasEl.height;

            let bestIdx = -1;
            let bestDist = 48;
            trees.forEach((tr, idx) => {
                const sp = GROVE_SPOTS[idx];
                if (!sp) return;
                const tx = sp.x * canvasEl.width;
                const ty = sp.y * canvasEl.height - 26 * sp.scale;
                const d = Math.hypot(pxX - tx, pxY - ty);
                if (d < bestDist) {
                    bestDist = d;
                    bestIdx = idx;
                }
            });

            if (bestIdx >= 0) {
                const tr = trees[bestIdx];
                const sp = GROVE_SPOTS[bestIdx];
                selectedTreeId = tr.id;
                bounceUntil[tr.id] = performance.now() + 520;
                spawnRustleLeaves(sp.x * canvasEl.width, sp.y * canvasEl.height, tr.plantId, tr.status === "withered");
                playRustleSFX();
                if (typeof onSelectCb === "function") onSelectCb(tr);
            }
        }

        canvasEl.addEventListener("pointerdown", handleTap);

        function tick(ts) {
            if (!isRunning) return;
            if (!lastTs) lastTs = ts;
            const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
            lastTs = ts;
            const t = ts / 1000;

            const rect = canvasEl.getBoundingClientRect();
            const w = Math.max(280, Math.round(rect.width));
            const h = Math.max(210, Math.round(rect.height));
            if (canvasEl.width !== w || canvasEl.height !== h) {
                canvasEl.width = w;
                canvasEl.height = h;
            }

            const ctx = canvasEl.getContext("2d");
            const phase = getTimePhase();
            ctx.clearRect(0, 0, w, h);

            // 1. Living 4-Phase Sky & Meadow
            drawLivingSkyAndMeadow(ctx, w, h, phase.id, t, false);

            // 2. Empty Grove Message
            if (!trees.length) {
                ctx.fillStyle = phase.id === "night" ? "rgba(240, 248, 255, 0.85)" : "rgba(25, 45, 30, 0.82)";
                ctx.font = "700 12px 'Space Mono', monospace";
                ctx.textAlign = "center";
                ctx.fillText("Your Living Grove awaits its first bloomed tree.", w / 2, h * 0.72);
            } else {
                // 3. Draw up to 10 Living Trees (Back Row -> Front Row)
                const baseSpriteSize = Math.min(72, Math.max(52, w * 0.135));
                trees.forEach((tr, idx) => {
                    const sp = GROVE_SPOTS[idx];
                    if (!sp) return;
                    const tx = sp.x * w;
                    let ty = sp.y * h;
                    const sz = baseSpriteSize * sp.scale;
                    const isWithered = tr.status === "withered";

                    // Organic individual wind sway
                    let sway = isWithered ? 0 : Math.sin(t * 2.1 + idx * 1.35) * 0.9;

                    // Tap-to-rustle spring bounce
                    if (bounceUntil[tr.id] && ts < bounceUntil[tr.id]) {
                        const bFrac = (bounceUntil[tr.id] - ts) / 520;
                        ty -= Math.sin(bFrac * Math.PI * 2) * 5;
                        sway += Math.sin(bFrac * Math.PI * 6) * 2.4;
                    }

                    // Selected tree gentle glow ring on meadow
                    if (selectedTreeId === tr.id) {
                        ctx.save();
                        ctx.strokeStyle = "#ffe066";
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.ellipse(tx, sp.y * h - 2, sz * 0.34, sz * 0.12, 0, 0, Math.PI * 2);
                        ctx.stroke();
                        ctx.restore();
                    }

                    drawTreeOnly(ctx, tr.plantId, tr.stage ?? 3, t + idx * 0.4, isWithered, tx, ty, sz, sway);
                });
            }

            // 4. Ambient Living Wildlife & Particles
            if (phase.id === "night") {
                FIREFLIES.forEach((f) => {
                    const fx = f.x * w + Math.sin(t * f.sp + f.ph) * 14;
                    const fy = f.y * h + Math.cos(t * f.sp * 0.8 + f.ph) * 9;
                    const glow = 0.25 + 0.75 * Math.abs(Math.sin(t * 2.6 + f.ph));
                    ctx.fillStyle = `rgba(185, 255, 115, ${(glow * 0.35).toFixed(2)})`;
                    ctx.beginPath(); ctx.arc(fx, fy, 6, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = `rgba(235, 255, 180, ${glow.toFixed(2)})`;
                    ctx.fillRect(Math.round(fx - 1.5), Math.round(fy - 1.5), 3, 3);
                });
            } else {
                // Drifting petals / pollen
                PETALS.forEach((p) => {
                    const pxX = (((p.x + t * p.spX) % 1.1) - 0.05) * w + Math.sin(t * 2 + p.ph) * 6;
                    const pxY = (((p.y + t * p.spY) % 1.0)) * h;
                    ctx.fillStyle = phase.id === "evening" ? "rgba(255, 210, 140, 0.75)" : p.col;
                    ctx.fillRect(Math.round(pxX), Math.round(pxY), 3, 2);
                });

                // Fluttering pixel butterflies (Morning & Afternoon)
                if (phase.id !== "evening" && trees.some((x) => x.status !== "withered")) {
                    BUTTERFLIES.forEach((bf) => {
                        const bx = bf.baseX * w + Math.sin(t * 1.1 + bf.ph) * 34;
                        const by = bf.baseY * h + Math.cos(t * 2.1 + bf.ph) * 14;
                        const wingOpen = Math.sin(t * 16 + bf.ph) > 0;
                        ctx.fillStyle = bf.col;
                        if (wingOpen) {
                            ctx.fillRect(Math.round(bx - 4), Math.round(by - 2), 3, 3);
                            ctx.fillRect(Math.round(bx + 1), Math.round(by - 2), 3, 3);
                        } else {
                            ctx.fillRect(Math.round(bx - 2), Math.round(by - 3), 2, 4);
                            ctx.fillRect(Math.round(bx), Math.round(by - 3), 2, 4);
                        }
                        ctx.fillStyle = bf.accent;
                        ctx.fillRect(Math.round(bx - 1), Math.round(by - 1), 2, 2);
                    });
                }
            }

            // 5. Tap-to-Rustle Falling Leaves Physics
            for (let i = fallingLeaves.length - 1; i >= 0; i--) {
                const lf = fallingLeaves[i];
                lf.life -= dt;
                if (lf.life <= 0) { fallingLeaves.splice(i, 1); continue; }
                lf.vy += 42 * dt;
                lf.x += (lf.vx + Math.sin(t * 6 + lf.ph) * 18) * dt;
                lf.y += lf.vy * dt;
                ctx.globalAlpha = Math.max(0, lf.life / lf.maxLife);
                ctx.fillStyle = lf.col;
                ctx.fillRect(Math.round(lf.x), Math.round(lf.y), Math.round(lf.size), Math.round(lf.size * 0.75));
            }
            ctx.globalAlpha = 1;

            rafId = requestAnimationFrame(tick);
        }

        return {
            setTrees(pageList, onSelect) {
                trees = Array.isArray(pageList) ? pageList.slice(0, 10) : [];
                onSelectCb = onSelect || null;
                if (!trees.some((x) => x.id === selectedTreeId)) {
                    selectedTreeId = null;
                }
            },
            start() {
                if (isRunning) return;
                isRunning = true;
                lastTs = 0;
                rafId = requestAnimationFrame(tick);
            },
            stop() {
                isRunning = false;
                if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            }
        };
    }

    window.FocusFlowZenGarden = {
        getTimePhase,
        drawTerrariumTree,
        drawMiniPlantIcon,
        createGroveController
    };
})();
