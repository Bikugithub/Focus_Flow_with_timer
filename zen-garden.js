// ==========================================
// FOCUSFLOW LIVING ZEN GARDEN ENGINE (zen-garden.js — v29)
// 12 High-Detail Shaded Pixel-Art Tree Species (5 Existing + 7 New)
// Continuous Growth Scaling • Sunbeam/Moonbeam Rays • Stage-Up Evolution Bursts
// 60fps 10-Tree Interactive Pixel Grove • Automatic 4-Phase Native Sky
// ==========================================
(function () {
    const GROVE_SPOTS = [
        // Back terrace (5 spots)
        { x: 0.13, y: 0.62, scale: 0.80 },
        { x: 0.31, y: 0.60, scale: 0.82 },
        { x: 0.50, y: 0.61, scale: 0.82 },
        { x: 0.69, y: 0.60, scale: 0.82 },
        { x: 0.87, y: 0.62, scale: 0.80 },
        // Foreground meadow (5 spots)
        { x: 0.16, y: 0.86, scale: 1.04 },
        { x: 0.33, y: 0.89, scale: 1.08 },
        { x: 0.50, y: 0.86, scale: 1.05 },
        { x: 0.67, y: 0.89, scale: 1.08 },
        { x: 0.84, y: 0.86, scale: 1.04 }
    ];

    const LEAF_PALETTE = {
        clover:    ["#5fa366", "#8cd984", "#f7f4dc"],
        bonsai:    ["#378544", "#78cc70", "#5fb562"],
        sakura:    ["#f5a2b8", "#ffd4e0", "#e3819c"],
        pine:      ["#256652", "#4ea385", "#dff5f0"],
        lotus:     ["#f7aec2", "#ffe0ea", "#66b368"],
        maple:     ["#d94b38", "#f28538", "#ffd166"],
        willow:    ["#5ca86a", "#8fd48c", "#c5ebaa"],
        bamboo:    ["#3f944e", "#6ec46b", "#a8e691"],
        ginkgo:    ["#e8b93c", "#ffd966", "#fff3b0"],
        wisteria:  ["#9b72cf", "#c49ef0", "#ecd9ff"],
        banyan:    ["#2f6b3c", "#4d9454", "#8fd47f"],
        starlight: ["#4ce8ff", "#8c7aff", "#ffffff"],
        wither:    ["#8c7456", "#6e5a42", "#a89172"]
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
    // 1. 12-SPECIES REFINED PIXEL TREE SPRITE RENDERER
    // Stages: 0 (Seed), 1 (Sprout), 2 (Sapling), 3 (Full Bloom) + Withered
    // ==========================================
    function drawTreeOnly(ctx, plantId, stageIdx, t, isWithered, cx, baseY, size, swayPx, growthScale) {
        const sc = typeof growthScale === "number" ? growthScale : 1;
        const effSize = size * sc;
        const u = effSize / 32;
        const ox = cx - effSize / 2;
        const oy = baseY - effSize * 0.88;
        const sw = swayPx || 0;

        ctx.save();
        ctx.imageSmoothingEnabled = false;

        // Ground shadow
        ctx.fillStyle = "rgba(10, 22, 14, 0.26)";
        ctx.fillRect(Math.round(cx - 7.5 * u), Math.round(baseY - 1.5 * u), Math.round(15 * u), Math.round(3 * u));

        // WITHERED
        if (isWithered) {
            px(ctx, ox + 15 * u, oy + 16 * u, 2 * u, 12 * u, "#5c4a3d");
            px(ctx, ox + 12 * u, oy + 19 * u, 3 * u, 1.5 * u, "#5c4a3d");
            px(ctx, ox + 10.5 * u, oy + 18 * u, 2 * u, 1.5 * u, "#4a3b30");
            px(ctx, ox + 17 * u, oy + 20.5 * u, 3 * u, 1.5 * u, "#5c4a3d");
            px(ctx, ox + 19 * u, oy + 18.5 * u, 2 * u, 2 * u, "#4a3b30");
            px(ctx, ox + 10 * u, oy + 27 * u, 2 * u, 1.5 * u, "#8c7456");
            px(ctx, ox + 20 * u, oy + 27.5 * u, 2 * u, 1.5 * u, "#8c7456");
            ctx.restore();
            return;
        }

        // STAGE 0: SEED (Species-tinted seed nestled in rich soil mound)
        if (stageIdx === 0) {
            px(ctx, ox + 10 * u, oy + 26 * u, 12 * u, 2.5 * u, "#633f27");
            px(ctx, ox + 12 * u, oy + 24.5 * u, 8 * u, 2 * u, "#855638");
            px(ctx, ox + 13.5 * u, oy + 23.5 * u, 5 * u, 1.2 * u, "#9e6b48");

            const seedCol = plantId === "starlight" ? "#4ce8ff"
                : (plantId === "ginkgo" ? "#f2c94c"
                : (plantId === "maple" ? "#d95b38"
                : (plantId === "wisteria" ? "#a87ce0"
                : (plantId === "sakura" ? "#e8b48a" : "#5c3b24"))));
            const seedHi = plantId === "starlight" ? "#ffffff" : "#ffe9b8";
            px(ctx, ox + 14.5 * u, oy + 22 * u, 3 * u, 2.5 * u, seedCol);
            px(ctx, ox + 15.2 * u, oy + 22.3 * u, 1.2 * u, 1 * u, seedHi);
            ctx.restore();
            return;
        }

        // STAGE 1: SPROUT (Tender stem + distinct paired young leaves)
        if (stageIdx === 1) {
            px(ctx, ox + 11 * u, oy + 26.5 * u, 10 * u, 2 * u, "#6e472d");
            const stemCol = plantId === "starlight" ? "#3b5998"
                : (plantId === "sakura" || plantId === "maple" ? "#6e4238"
                : (plantId === "bamboo" ? "#4da65a" : "#447d46"));
            px(ctx, ox + 15 * u, oy + 19.5 * u, 2 * u, 8 * u, stemCol);

            const pal = LEAF_PALETTE[plantId] || LEAF_PALETTE.clover;
            px(ctx, ox + (10.5 + sw * 0.5) * u, oy + 18 * u, 4.5 * u, 2.5 * u, pal[0]);
            px(ctx, ox + (11.5 + sw * 0.5) * u, oy + 17.3 * u, 2.5 * u, 1.2 * u, pal[1]);
            px(ctx, ox + (17 + sw * 0.5) * u, oy + 17.5 * u, 4.5 * u, 2.5 * u, pal[1]);
            px(ctx, ox + (18 + sw * 0.5) * u, oy + 16.8 * u, 2.5 * u, 1.2 * u, pal[2]);
            ctx.restore();
            return;
        }

        // STAGE 2: SAPLING (Recognizable young form of all 12 species)
        if (stageIdx === 2) {
            const pal = LEAF_PALETTE[plantId] || LEAF_PALETTE.clover;
            if (plantId === "pine") {
                px(ctx, ox + 15 * u, oy + 22 * u, 2 * u, 6 * u, "#5e3c26");
                px(ctx, ox + (9.5 + sw * 0.5) * u, oy + 19 * u, 13 * u, 3.5 * u, "#256651");
                px(ctx, ox + (11.5 + sw * 0.7) * u, oy + 15 * u, 9 * u, 4 * u, "#338064");
                px(ctx, ox + (13.5 + sw) * u, oy + 11.5 * u, 5 * u, 3.5 * u, "#4ea382");
                px(ctx, ox + (15 + sw) * u, oy + 10.5 * u, 2 * u, 1.5 * u, "#dff5f0");
            } else if (plantId === "bamboo") {
                px(ctx, ox + 12.5 * u, oy + 14 * u, 2.2 * u, 14 * u, "#3f944e");
                px(ctx, ox + 17.5 * u, oy + 16 * u, 2.2 * u, 12 * u, "#57b05f");
                px(ctx, ox + 12.5 * u, oy + 19 * u, 2.2 * u, 1 * u, "#a8e691");
                px(ctx, ox + 17.5 * u, oy + 21 * u, 2.2 * u, 1 * u, "#a8e691");
                px(ctx, ox + (9 + sw) * u, oy + 12.5 * u, 5 * u, 2.5 * u, "#6ec46b");
                px(ctx, ox + (18 + sw) * u, oy + 14.5 * u, 5 * u, 2.5 * u, "#a8e691");
            } else if (plantId === "lotus") {
                px(ctx, ox + 8 * u, oy + 25 * u, 16 * u, 3.5 * u, "#428eb3");
                px(ctx, ox + 10 * u, oy + 24.5 * u, 6 * u, 2 * u, "#529954");
                px(ctx, ox + 15 * u, oy + 17 * u, 2 * u, 9 * u, "#3f7a49");
                px(ctx, ox + (12.5 + sw) * u, oy + 13 * u, 7 * u, 5 * u, "#ed8ca6");
                px(ctx, ox + (14 + sw) * u, oy + 11.5 * u, 4 * u, 2.5 * u, "#ffd9e4");
            } else if (plantId === "willow" || plantId === "wisteria") {
                px(ctx, ox + 14.5 * u, oy + 16 * u, 3 * u, 12 * u, "#63412d");
                px(ctx, ox + (9 + sw * 0.8) * u, oy + 11 * u, 14 * u, 5 * u, pal[0]);
                px(ctx, ox + (11 + sw * 0.9) * u, oy + 10 * u, 10 * u, 3 * u, pal[1]);
                // Young hanging tendrils
                [10, 14, 18, 21].forEach((vx, idx) => {
                    const vSw = Math.sin(t * 2.5 + idx) * 0.6 + sw;
                    px(ctx, ox + (vx + vSw) * u, oy + 15.5 * u, 1.6 * u, 5.5 * u, idx % 2 === 0 ? pal[1] : pal[2]);
                });
            } else {
                const trunkCol = plantId === "starlight" ? "#2d3561" : "#6b442b";
                px(ctx, ox + 14.5 * u, oy + 17.5 * u, 3 * u, 10.5 * u, trunkCol);
                px(ctx, ox + 12 * u, oy + 17 * u, 3 * u, 1.8 * u, trunkCol);
                px(ctx, ox + 17 * u, oy + 16.5 * u, 3 * u, 1.8 * u, trunkCol);
                px(ctx, ox + (8.5 + sw * 0.8) * u, oy + 12.5 * u, 15 * u, 6 * u, pal[0]);
                px(ctx, ox + (10.5 + sw) * u, oy + 9.5 * u, 11 * u, 5 * u, pal[1]);
                px(ctx, ox + (12.5 + sw) * u, oy + 9 * u, 6 * u, 2 * u, pal[2]);
            }
            ctx.restore();
            return;
        }

        // ==========================================
        // STAGE 3: FULL BLOOM — ALL 12 DISTINCT SPECIES
        // ==========================================
        if (plantId === "clover") {
            px(ctx, ox + (5 + sw * 0.4) * u, oy + 16.5 * u, 22 * u, 11.5 * u, "#266133");
            px(ctx, ox + (7 + sw * 0.7) * u, oy + 13.5 * u, 18 * u, 11.5 * u, "#3f8c49");
            px(ctx, ox + (9.5 + sw) * u, oy + 11 * u, 13 * u, 8.5 * u, "#62b863");
            px(ctx, ox + (12 + sw) * u, oy + 10.5 * u, 7 * u, 2.5 * u, "#94de8c");
            [[9.5, 13.5], [15, 10.5], [20.5, 14.5], [11.5, 20], [18.5, 20.5]].forEach(([fx, fy]) => {
                px(ctx, ox + (fx + sw) * u, oy + fy * u, 2.6 * u, 2.6 * u, "#fcf9e3");
                px(ctx, ox + (fx + 0.8 + sw) * u, oy + (fy + 0.8) * u, 1 * u, 1 * u, "#f0cf65");
            });
        } else if (plantId === "bonsai") {
            px(ctx, ox + 9.5 * u, oy + 24 * u, 13 * u, 4 * u, "#8f5d3e");
            px(ctx, ox + 8.5 * u, oy + 23 * u, 15 * u, 2 * u, "#b57a55");
            px(ctx, ox + 15 * u, oy + 17 * u, 3.5 * u, 6.5 * u, "#633e27");
            px(ctx, ox + 11.5 * u, oy + 14 * u, 5.5 * u, 3.8 * u, "#73492e");
            px(ctx, ox + 15 * u, oy + 10.5 * u, 3.5 * u, 4.5 * u, "#633e27");
            px(ctx, ox + (4.5 + sw * 0.7) * u, oy + 12.5 * u, 9.5 * u, 4 * u, "#276634");
            px(ctx, ox + (6.5 + sw * 0.7) * u, oy + 11.5 * u, 6.5 * u, 2 * u, "#5fb562");
            px(ctx, ox + (9.5 + sw) * u, oy + 6.5 * u, 13 * u, 5 * u, "#338040");
            px(ctx, ox + (11.5 + sw) * u, oy + 5.5 * u, 9 * u, 2.2 * u, "#7fd477");
            px(ctx, ox + (18 + sw * 0.7) * u, oy + 11.5 * u, 9.5 * u, 4 * u, "#276634");
            px(ctx, ox + (20 + sw * 0.7) * u, oy + 10.5 * u, 6.5 * u, 2 * u, "#5fb562");
        } else if (plantId === "sakura") {
            px(ctx, ox + 14 * u, oy + 15.5 * u, 4 * u, 12.5 * u, "#59362a");
            px(ctx, ox + 12.5 * u, oy + 25 * u, 7 * u, 3 * u, "#4a2c22");
            px(ctx, ox + 9.5 * u, oy + 13.5 * u, 5.5 * u, 2.2 * u, "#59362a");
            px(ctx, ox + 17 * u, oy + 12.5 * u, 5.5 * u, 2.2 * u, "#59362a");
            px(ctx, ox + (4 + sw * 0.7) * u, oy + 8.5 * u, 24 * u, 7.5 * u, "#de7895");
            px(ctx, ox + (7 + sw * 0.9) * u, oy + 4.5 * u, 18 * u, 9 * u, "#f5a2b8");
            px(ctx, ox + (10 + sw) * u, oy + 3.5 * u, 12 * u, 4.5 * u, "#ffd9e4");
            // Drifting blossom petals
            const p1y = 16 + ((t * 4.5) % 11);
            px(ctx, ox + (9 + Math.sin(t * 2.4) * 3) * u, oy + p1y * u, 1.8 * u, 1.2 * u, "#ffd4e0");
        } else if (plantId === "pine") {
            px(ctx, ox + 14 * u, oy + 23 * u, 4 * u, 5 * u, "#593824");
            px(ctx, ox + (4.5 + sw * 0.35) * u, oy + 18.5 * u, 23 * u, 5 * u, "#19473a");
            px(ctx, ox + (7.5 + sw * 0.6) * u, oy + 13.5 * u, 17 * u, 5.5 * u, "#23614d");
            px(ctx, ox + (10.5 + sw * 0.85) * u, oy + 8.5 * u, 11 * u, 5.5 * u, "#307d64");
            px(ctx, ox + (13 + sw) * u, oy + 4.5 * u, 6 * u, 4.5 * u, "#4ca183");
            // Frosted alpine snow tips
            px(ctx, ox + (14.5 + sw) * u, oy + 3 * u, 3 * u, 2 * u, "#e6f7f4");
            px(ctx, ox + (11 + sw * 0.85) * u, oy + 12.5 * u, 2 * u, 1.2 * u, "#d4f0eb");
            px(ctx, ox + (19 + sw * 0.85) * u, oy + 12.5 * u, 2 * u, 1.2 * u, "#d4f0eb");
        } else if (plantId === "lotus") {
            px(ctx, ox + 3.5 * u, oy + 24 * u, 25 * u, 4.5 * u, "#377ea3");
            px(ctx, ox + 5.5 * u, oy + 25 * u, 21 * u, 2.5 * u, "#66b5d9");
            const rip = Math.sin(t * 3.0) > 0 ? 1 : 0;
            px(ctx, ox + (8 + rip) * u, oy + 25.5 * u, 4.5 * u, 1 * u, "#dcf6ff");
            px(ctx, ox + 5.5 * u, oy + 23 * u, 8.5 * u, 3 * u, "#41874a");
            px(ctx, ox + 18 * u, oy + 23.5 * u, 8.5 * u, 2.5 * u, "#41874a");
            px(ctx, ox + 15 * u, oy + 16.5 * u, 2 * u, 8.5 * u, "#366e40");
            px(ctx, ox + (9.5 + sw) * u, oy + 12.5 * u, 13 * u, 5 * u, "#e67e9c");
            px(ctx, ox + (11.5 + sw) * u, oy + 9.5 * u, 9 * u, 5.5 * u, "#f7aec2");
            px(ctx, ox + (13.5 + sw) * u, oy + 7.5 * u, 5 * u, 4.5 * u, "#ffe3ec");
            px(ctx, ox + (15 + sw) * u, oy + 11.5 * u, 2 * u, 2 * u, "#ffe066");
        } else if (plantId === "maple") {
            // Crimson Autumn Maple
            px(ctx, ox + 14 * u, oy + 16 * u, 4 * u, 12 * u, "#4f3124");
            px(ctx, ox + 12 * u, oy + 25.5 * u, 8 * u, 2.5 * u, "#3d251b");
            px(ctx, ox + 10 * u, oy + 14 * u, 5 * u, 2 * u, "#4f3124");
            px(ctx, ox + 17 * u, oy + 13 * u, 5 * u, 2 * u, "#4f3124");
            px(ctx, ox + (4 + sw * 0.7) * u, oy + 8.5 * u, 24 * u, 7.5 * u, "#b82e25");
            px(ctx, ox + (6.5 + sw * 0.9) * u, oy + 4.5 * u, 19 * u, 8.5 * u, "#e04f32");
            px(ctx, ox + (10 + sw) * u, oy + 3.5 * u, 12 * u, 4.5 * u, "#f59438");
            px(ctx, ox + (13 + sw) * u, oy + 4.5 * u, 5 * u, 2 * u, "#ffd166");
            const m1y = 16 + ((t * 4.2) % 11);
            px(ctx, ox + (21 + Math.cos(t * 2.5) * 3) * u, oy + m1y * u, 2 * u, 1.5 * u, "#f28538");
        } else if (plantId === "willow") {
            // Cascading Weeping Willow
            px(ctx, ox + 13.5 * u, oy + 14 * u, 5 * u, 14 * u, "#5e412c");
            px(ctx, ox + 12 * u, oy + 25 * u, 8 * u, 3 * u, "#4a3221");
            px(ctx, ox + (5 + sw * 0.7) * u, oy + 6 * u, 22 * u, 7 * u, "#3c7d4b");
            px(ctx, ox + (8 + sw * 0.9) * u, oy + 4 * u, 16 * u, 5 * u, "#6eb87a");
            px(ctx, ox + (11 + sw) * u, oy + 3.5 * u, 10 * u, 2.5 * u, "#a3e09d");
            // Graceful swaying vine curtains
            [6, 9, 12, 16, 19, 22, 25].forEach((vx, idx) => {
                const vLen = idx === 0 || idx === 6 ? 10 : (idx === 3 ? 8 : 13);
                const vSw = Math.sin(t * 2.6 + idx * 0.9) * 1.1 + sw * 0.8;
                px(ctx, ox + (vx + vSw * 0.5) * u, oy + 11.5 * u, 1.8 * u, (vLen * 0.55) * u, "#5ca86a");
                px(ctx, ox + (vx + vSw) * u, oy + (11.5 + vLen * 0.5) * u, 1.5 * u, (vLen * 0.5) * u, "#8fd48c");
            });
        } else if (plantId === "bamboo") {
            // Segmented Jade Bamboo Grove
            const stalks = [
                { x: 8.5,  h: 21, col: "#368244", hi: "#78cf76" },
                { x: 14.5, h: 25, col: "#459e52", hi: "#9be890" },
                { x: 20.5, h: 22, col: "#368244", hi: "#78cf76" }
            ];
            stalks.forEach((st, idx) => {
                const sSw = sw * (0.4 + idx * 0.15);
                px(ctx, ox + (st.x + sSw * 0.3) * u, oy + (28 - st.h) * u, 2.8 * u, st.h * u, st.col);
                // Bamboo segment rings
                for (let ny = 24; ny > 28 - st.h + 2; ny -= 5) {
                    px(ctx, ox + (st.x + sSw * 0.3) * u, oy + ny * u, 2.8 * u, 1 * u, st.hi);
                }
                // Feathery bamboo leaves
                px(ctx, ox + (st.x - 3.5 + sSw) * u, oy + (28 - st.h + 1) * u, 5 * u, 2.2 * u, "#5bb862");
                px(ctx, ox + (st.x + 1.5 + sSw) * u, oy + (28 - st.h - 1) * u, 5.5 * u, 2.2 * u, st.hi);
                px(ctx, ox + (st.x - 2 + sSw) * u, oy + (28 - st.h + 6) * u, 4.5 * u, 2 * u, "#6ec46b");
            });
        } else if (plantId === "ginkgo") {
            // Luminous Golden Ginkgo
            px(ctx, ox + 14.2 * u, oy + 16 * u, 3.6 * u, 12 * u, "#6e523a");
            px(ctx, ox + 12.5 * u, oy + 25.5 * u, 7 * u, 2.5 * u, "#543d2a");
            px(ctx, ox + (4.5 + sw * 0.7) * u, oy + 9 * u, 23 * u, 8 * u, "#c9921e");
            px(ctx, ox + (6.5 + sw * 0.9) * u, oy + 5 * u, 19 * u, 9 * u, "#ebb934");
            px(ctx, ox + (9.5 + sw) * u, oy + 3.5 * u, 13 * u, 5.5 * u, "#ffe066");
            px(ctx, ox + (12 + sw) * u, oy + 4 * u, 7 * u, 2.5 * u, "#fff6bd");
            if (Math.sin(t * 4.2) > 0.1) {
                px(ctx, ox + (8 + sw) * u, oy + 8 * u, 1.8 * u, 1.8 * u, "#ffffff");
                px(ctx, ox + (22 + sw) * u, oy + 10 * u, 1.8 * u, 1.8 * u, "#ffffff");
            }
        } else if (plantId === "wisteria") {
            // Hanging Violet Wisteria
            px(ctx, ox + 13.5 * u, oy + 15 * u, 4.5 * u, 13 * u, "#543b30");
            px(ctx, ox + 11 * u, oy + 13 * u, 10 * u, 2.5 * u, "#543b30");
            px(ctx, ox + (4 + sw * 0.7) * u, oy + 5.5 * u, 24 * u, 6.5 * u, "#427848");
            px(ctx, ox + (7 + sw * 0.9) * u, oy + 3.8 * u, 18 * u, 4 * u, "#66a368");
            // Hanging lavender blossom racemes
            [6, 10, 14, 18, 22, 25].forEach((wx, idx) => {
                const len = idx % 2 === 0 ? 10 : 7.5;
                const wSw = Math.sin(t * 2.4 + idx) * 0.8 + sw * 0.8;
                px(ctx, ox + (wx + wSw * 0.6) * u, oy + 10.5 * u, 2.4 * u, (len * 0.5) * u, "#8352ba");
                px(ctx, ox + (wx + 0.3 + wSw) * u, oy + (10.5 + len * 0.45) * u, 2 * u, (len * 0.4) * u, "#b98ef0");
                px(ctx, ox + (wx + 0.6 + wSw) * u, oy + (10.5 + len * 0.8) * u, 1.4 * u, 2 * u, "#f0e0ff");
            });
        } else if (plantId === "banyan") {
            // Sacred Banyan with Wide Canopy & Aerial Roots
            px(ctx, ox + 12.5 * u, oy + 15 * u, 7 * u, 13 * u, "#5c3f2b");
            px(ctx, ox + 10 * u, oy + 25 * u, 12 * u, 3 * u, "#472f1f");
            // Hanging aerial roots
            px(ctx, ox + 7.5 * u, oy + 15 * u, 1.6 * u, 12.5 * u, "#6e4e37");
            px(ctx, ox + 22.8 * u, oy + 15 * u, 1.6 * u, 12.5 * u, "#6e4e37");
            px(ctx, ox + 10.5 * u, oy + 16 * u, 1.2 * u, 9 * u, "#7d5b42");
            // Majestic wide dome crown
            px(ctx, ox + (2 + sw * 0.5) * u, oy + 8.5 * u, 28 * u, 8 * u, "#23542f");
            px(ctx, ox + (4.5 + sw * 0.7) * u, oy + 5 * u, 23 * u, 8 * u, "#387d44");
            px(ctx, ox + (8 + sw * 0.9) * u, oy + 3.5 * u, 16 * u, 5 * u, "#5aa85e");
            px(ctx, ox + (11 + sw) * u, oy + 4 * u, 10 * u, 2.2 * u, "#8fd47f");
        } else {
            // Astral Crystal (Luminous Fantasy Tree)
            px(ctx, ox + 14 * u, oy + 15.5 * u, 4 * u, 12.5 * u, "#232a4f");
            px(ctx, ox + 12.5 * u, oy + 25 * u, 7 * u, 3 * u, "#181d38");
            px(ctx, ox + 15 * u, oy + 17 * u, 1.6 * u, 8 * u, "#4ce8ff"); // Glowing sap vein
            px(ctx, ox + (4 + sw * 0.7) * u, oy + 8.5 * u, 24 * u, 7.5 * u, "#41378f");
            px(ctx, ox + (7 + sw * 0.9) * u, oy + 4.5 * u, 18 * u, 8.5 * u, "#6859d6");
            px(ctx, ox + (10 + sw) * u, oy + 3.5 * u, 12 * u, 5 * u, "#4ce8ff");
            px(ctx, ox + (13 + sw) * u, oy + 4.5 * u, 6 * u, 2.5 * u, "#e0fcff");
            // Orbiting crystal motes
            const mx1 = 16 + Math.cos(t * 2.6) * 11;
            const my1 = 9 + Math.sin(t * 2.6) * 4;
            px(ctx, ox + mx1 * u, oy + my1 * u, 2 * u, 2 * u, "#ffffff");
        }

        // Universal subtle bloom shimmer
        if (Math.sin(t * 3.8 + cx * 0.05) > 0.45) {
            px(ctx, ox + (10 + sw) * u, oy + 7 * u, 1.5 * u, 1.5 * u, "#fff8cf");
        }
        ctx.restore();
    }

    // ==========================================
    // 2. SHARED 4-TIME SKY & LIVING MEADOW BACKDROP
    // ==========================================
    function drawLivingSkyAndMeadow(ctx, w, h, phaseId, t, isCompact) {
        const horizonY = Math.round(h * (isCompact ? 0.68 : 0.48));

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

        if (phaseId === "night") {
            STARS.forEach((s) => {
                const a = 0.25 + 0.75 * Math.abs(Math.sin(t * 2.1 + s.ph));
                ctx.fillStyle = `rgba(245, 250, 255, ${a.toFixed(2)})`;
                ctx.fillRect(Math.round(s.x * w), Math.round(s.y * h), s.s, s.s);
            });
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

        if (!isCompact) {
            const hillCol1 = phaseId === "night" ? "#162d38" : (phaseId === "evening" ? "#4e394c" : "#669e6b");
            const hillCol2 = phaseId === "night" ? "#1c3b38" : (phaseId === "evening" ? "#3b4744" : "#548c58");
            ctx.fillStyle = hillCol1;
            ctx.beginPath();
            ctx.moveTo(0, horizonY);
            for (let x = 0; x <= w; x += 24) ctx.lineTo(x, horizonY - 12 - Math.sin(x * 0.012) * 14);
            ctx.lineTo(w, horizonY);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = hillCol2;
            ctx.beginPath();
            ctx.moveTo(0, horizonY + 4);
            for (let x = 0; x <= w; x += 24) ctx.lineTo(x, horizonY - 4 - Math.cos(x * 0.017 + 1) * 9);
            ctx.lineTo(w, horizonY + 4);
            ctx.closePath();
            ctx.fill();

            const fenceCol = phaseId === "night" ? "#3b3545" : (phaseId === "evening" ? "#6b4c42" : "#9c7856");
            px(ctx, 0, horizonY - 6, w, 2, fenceCol);
            px(ctx, 0, horizonY - 2, w, 2, fenceCol);
            for (let fx = 8; fx < w; fx += 20) px(ctx, fx, horizonY - 10, 3, 12, fenceCol);
        }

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
            const stoneCol = phaseId === "night" ? "rgba(160, 185, 200, 0.25)" : "rgba(236, 226, 200, 0.45)";
            for (let i = 0; i < 9; i++) {
                const sx = w * (0.08 + i * 0.105);
                const sy = horizonY + (h - horizonY) * (0.45 + Math.sin(i * 0.9) * 0.06);
                px(ctx, sx, sy, 16, 6, stoneCol);
            }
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
    // 3. HIGH-END ANIMATED TERRARIUM RENDERER
    // Continuous Growth Scaling + Light Rays + Rising Motes + Stage-Up Bursts
    // ==========================================
    const terrariumState = {
        lastStage: 0,
        lastPlant: "",
        burstStart: 0,
        burstParticles: [],
        motes: Array.from({ length: 14 }, (_, i) => ({
            x: 0.24 + ((i * 0.19) % 0.52),
            phase: i * 0.72,
            speed: 0.26 + (i % 4) * 0.08,
            size: i % 3 === 0 ? 3 : 2
        }))
    };

    function spawnTerrariumBurst(size, plantId, nowSec) {
        terrariumState.burstStart = nowSec;
        terrariumState.burstParticles = [];
        const pal = LEAF_PALETTE[plantId] || LEAF_PALETTE.clover;
        for (let i = 0; i < 22; i++) {
            const ang = (Math.PI * 2 * i) / 22 + Math.random() * 0.25;
            const sp = 36 + Math.random() * 64;
            terrariumState.burstParticles.push({
                x: size * 0.5,
                y: size * 0.62,
                vx: Math.cos(ang) * sp,
                vy: Math.sin(ang) * sp - 24,
                size: 2.5 + Math.random() * 2.5,
                col: i % 3 === 0 ? "#fff3b0" : pal[i % pal.length],
                born: nowSec
            });
        }
    }

    function drawTerrariumTree(ctx, plantId, stageIdx, t, isWithered, size, progress, isGrowing) {
        const phase = getTimePhase();
        const prog = typeof progress === "number" ? Math.max(0, Math.min(1, progress)) : 0;

        // Detect Stage Evolution -> Fire High-End Burst!
        if (terrariumState.lastPlant === plantId && stageIdx > terrariumState.lastStage && !isWithered) {
            spawnTerrariumBurst(size, plantId, t);
        }
        terrariumState.lastStage = stageIdx;
        terrariumState.lastPlant = plantId;

        ctx.save();
        ctx.imageSmoothingEnabled = false;
        drawLivingSkyAndMeadow(ctx, size, size, phase.id, t, true);

        // 1. Diagonal Sunbeam / Moonbeam Growth Rays when active
        if (isGrowing && !isWithered) {
            const rayPulse = 0.09 + 0.05 * Math.sin(t * 1.8);
            const rayCol = phase.id === "night"
                ? `rgba(195, 225, 255, ${rayPulse.toFixed(3)})`
                : `rgba(255, 245, 190, ${(rayPulse + 0.04).toFixed(3)})`;
            ctx.fillStyle = rayCol;
            ctx.beginPath();
            ctx.moveTo(size * 0.14, 0);
            ctx.lineTo(size * 0.44, 0);
            ctx.lineTo(size * 0.72, size * 0.88);
            ctx.lineTo(size * 0.28, size * 0.88);
            ctx.closePath();
            ctx.fill();
        }

        // 2. Soft Pulsing Soil Aura when growing
        if (isGrowing && !isWithered) {
            const pal = LEAF_PALETTE[plantId] || LEAF_PALETTE.clover;
            const auraR = 28 + Math.sin(t * 2.8) * 6;
            const ag = ctx.createRadialGradient(size * 0.5, size * 0.78, 4, size * 0.5, size * 0.78, auraR);
            ag.addColorStop(0, phase.id === "night" ? "rgba(155, 240, 255, 0.28)" : "rgba(255, 244, 175, 0.30)");
            ag.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.fillStyle = ag;
            ctx.beginPath(); ctx.arc(size * 0.5, size * 0.78, auraR, 0, Math.PI * 2); ctx.fill();

            // Rising Growth Energy Motes
            terrariumState.motes.forEach((m, idx) => {
                const cycle = (t * m.speed + m.phase) % 1;
                const mx = m.x * size + Math.sin(t * 3 + m.phase) * 6;
                const my = size * (0.82 - cycle * 0.58);
                const alpha = Math.sin(cycle * Math.PI) * 0.85;
                ctx.fillStyle = idx % 2 === 0 ? "#fff5b8" : pal[1];
                ctx.globalAlpha = Math.max(0, alpha);
                ctx.fillRect(Math.round(mx), Math.round(my), m.size, m.size);
            });
            ctx.globalAlpha = 1;
        }

        // 3. Continuous Smooth Sub-Stage Growth Scale + Elastic Stage-Up Bounce
        let subFrac = 1;
        if (isGrowing && !isWithered) {
            if (stageIdx === 0) subFrac = Math.min(1, prog / 0.25);
            else if (stageIdx === 1) subFrac = Math.min(1, (prog - 0.25) / 0.30);
            else if (stageIdx === 2) subFrac = Math.min(1, (prog - 0.55) / 0.35);
            else subFrac = Math.min(1, (prog - 0.90) / 0.10);
        }
        let growthScale = isGrowing ? (0.84 + subFrac * 0.18) : 1.0;

        // Stage-Up Elastic Pop & Expanding Aura Ring
        const burstAge = t - terrariumState.burstStart;
        if (terrariumState.burstStart > 0 && burstAge >= 0 && burstAge < 1.15) {
            const bp = burstAge / 1.15;
            growthScale += Math.sin(bp * Math.PI * 3) * (1 - bp) * 0.14;
            const ringR = 16 + bp * (size * 0.44);
            ctx.strokeStyle = "#fff3a6";
            ctx.lineWidth = 3 * (1 - bp);
            ctx.globalAlpha = Math.max(0, 1 - bp);
            ctx.beginPath();
            ctx.arc(size * 0.5, size * 0.64, ringR, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
        }

        // 4. Draw Refined Pixel Tree
        const sway = isWithered ? 0 : Math.sin(t * 2.1) * (isGrowing ? 1.0 : 0.7);
        drawTreeOnly(ctx, plantId, stageIdx, t, isWithered, size * 0.5, size * 0.85, size * 0.78, sway, growthScale);

        // 5. Render Stage-Up Burst Particles
        if (terrariumState.burstParticles.length) {
            for (let i = terrariumState.burstParticles.length - 1; i >= 0; i--) {
                const pt = terrariumState.burstParticles[i];
                const age = t - pt.born;
                if (age > 1.1) { terrariumState.burstParticles.splice(i, 1); continue; }
                const bx = pt.x + pt.vx * age;
                const by = pt.y + pt.vy * age + 42 * age * age;
                ctx.globalAlpha = Math.max(0, 1 - age / 1.1);
                ctx.fillStyle = pt.col;
                ctx.fillRect(Math.round(bx), Math.round(by), Math.round(pt.size), Math.round(pt.size));
            }
            ctx.globalAlpha = 1;
        }

        // 6. Night Fireflies inside Terrarium
        if (phase.id === "night") {
            for (let i = 0; i < 4; i++) {
                const fx = size * (0.2 + i * 0.2) + Math.sin(t * 1.8 + i) * 7;
                const fy = size * (0.45 + (i % 2) * 0.16) + Math.cos(t * 1.4 + i) * 5;
                const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 3 + i));
                ctx.fillStyle = `rgba(190, 255, 130, ${a.toFixed(2)})`;
                ctx.fillRect(Math.round(fx), Math.round(fy), 3, 3);
            }
        }
        ctx.restore();
    }

    function drawMiniPlantIcon(ctx, plantId, size) {
        ctx.clearRect(0, 0, size, size);
        drawTreeOnly(ctx, plantId, 3, 0.5, false, size * 0.5, size * 0.90, size * 0.92, 0, 1);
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
            for (let i = 0; i < 12; i++) {
                fallingLeaves.push({
                    x: x + (Math.random() - 0.5) * 30,
                    y: y - 24 + (Math.random() - 0.5) * 18,
                    vx: (Math.random() - 0.5) * 42,
                    vy: -20 - Math.random() * 28,
                    life: 1.0 + Math.random() * 0.65,
                    maxLife: 1.65,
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

            drawLivingSkyAndMeadow(ctx, w, h, phase.id, t, false);

            if (!trees.length) {
                ctx.fillStyle = phase.id === "night" ? "rgba(240, 248, 255, 0.85)" : "rgba(25, 45, 30, 0.82)";
                ctx.font = "700 12px 'Space Mono', monospace";
                ctx.textAlign = "center";
                ctx.fillText("Your Living Grove awaits its first bloomed tree.", w / 2, h * 0.72);
            } else {
                const baseSpriteSize = Math.min(72, Math.max(52, w * 0.135));
                trees.forEach((tr, idx) => {
                    const sp = GROVE_SPOTS[idx];
                    if (!sp) return;
                    const tx = sp.x * w;
                    let ty = sp.y * h;
                    const sz = baseSpriteSize * sp.scale;
                    const isWithered = tr.status === "withered";

                    let sway = isWithered ? 0 : Math.sin(t * 2.1 + idx * 1.35) * 0.95;
                    if (bounceUntil[tr.id] && ts < bounceUntil[tr.id]) {
                        const bFrac = (bounceUntil[tr.id] - ts) / 520;
                        ty -= Math.sin(bFrac * Math.PI * 2) * 5;
                        sway += Math.sin(bFrac * Math.PI * 6) * 2.5;
                    }

                    if (selectedTreeId === tr.id) {
                        ctx.save();
                        ctx.strokeStyle = "#ffe066";
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.ellipse(tx, sp.y * h - 2, sz * 0.34, sz * 0.12, 0, 0, Math.PI * 2);
                        ctx.stroke();
                        ctx.restore();
                    }

                    drawTreeOnly(ctx, tr.plantId, tr.stage ?? 3, t + idx * 0.4, isWithered, tx, ty, sz, sway, 1);
                });
            }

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
                PETALS.forEach((p) => {
                    const pxX = (((p.x + t * p.spX) % 1.1) - 0.05) * w + Math.sin(t * 2 + p.ph) * 6;
                    const pxY = (((p.y + t * p.spY) % 1.0)) * h;
                    ctx.fillStyle = phase.id === "evening" ? "rgba(255, 210, 140, 0.75)" : p.col;
                    ctx.fillRect(Math.round(pxX), Math.round(pxY), 3, 2);
                });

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
                if (!trees.some((x) => x.id === selectedTreeId)) selectedTreeId = null;
            },
            start() {
                if (isRunning) return;
                isRunning = true;
                lastTs = 0;
                rafId = requestAnimationFrame(tick);
            },
            stop() {
                isRunning = false;
                if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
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
