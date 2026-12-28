// ==========================================
// FOCUSFLOW 24x24 HIGH-DETAIL PIXEL HERO ART ENGINE (badges-art.js)
// 30 Full-Body Shaded 2D Pixel-Art Avengers (Idle Frame 0 + Action Frame 1)
// Crisp Outlines • Multi-Tone Shading • Distinct Body Builds • Power FX
// ==========================================
(function () {
    const OUT = "#14161d"; // Crisp dark pixel outline

    const HEROES = {
        // --- STUDY TIMER (15 RANKS: 1h -> 3,000h) ---
        hawkeye: {
            build: "std", skin: "#f0be96", skinS: "#d49a70", hair: "#6e4624", hairH: "#94653b",
            suit: "#2b213a", suitS: "#1b1426", suitH: "#45355c", accent: "#9b59d0", boots: "#1b1724",
            head: "hair", power: "bow", pCol: "#c77dff", pHi: "#f3d9ff"
        },
        widow: {
            build: "slim", skin: "#f5c8a8", skinS: "#dba480", hair: "#c93824", hairH: "#eb5e49",
            suit: "#1e222b", suitS: "#12151c", suitH: "#343b4a", accent: "#e03636", boots: "#14161c",
            head: "longhair", power: "baton", pCol: "#4ce8ff", pHi: "#d4fbff"
        },
        falcon: {
            build: "std", skin: "#7d4c2b", skinS: "#59331a", hair: "#1a1a1f", hairH: "#32323b",
            suit: "#cfd7e3", suitS: "#94a0b2", suitH: "#f2f6fc", accent: "#d93232", boots: "#2a303d",
            head: "goggles", power: "wings", pCol: "#d93232", pHi: "#ff7a7a"
        },
        antman: {
            build: "std", skin: "#cfd6e0", skinS: "#8a94a6", hair: "#cfd6e0", hairH: "#f5f8fc",
            suit: "#bd2424", suitS: "#7d1414", suitH: "#e64545", accent: "#262b36", boots: "#1c2029",
            head: "anthelm", power: "shrink", pCol: "#ff5c5c", pHi: "#ffc2c2"
        },
        wintersoldier: {
            build: "std", skin: "#ecc09d", skinS: "#c99873", hair: "#2b211c", hairH: "#4a3931",
            suit: "#232833", suitS: "#151821", suitH: "#3a4152", accent: "#a5b0c2", boots: "#171a21",
            head: "longdark", power: "metalarm", pCol: "#e03636", pHi: "#ff9999"
        },
        spiderman: {
            build: "slim", skin: "#d92626", skinS: "#991717", hair: "#d92626", hairH: "#ff4d4d",
            suit: "#d92626", suitS: "#991717", suitH: "#ff4d4d", accent: "#1e54b5", boots: "#d92626",
            head: "spidey", power: "web", pCol: "#f5f9ff", pHi: "#ffffff"
        },
        panther: {
            build: "std", skin: "#1c1f29", skinS: "#11131a", hair: "#1c1f29", hairH: "#353b4d",
            suit: "#1c1f29", suitS: "#11131a", suitH: "#353b4d", accent: "#a563e3", boots: "#12141a",
            head: "panther", power: "claws", pCol: "#c585ff", pHi: "#f0dcff"
        },
        cap: {
            build: "std", skin: "#f2c29b", skinS: "#d19b71", hair: "#265ec2", hairH: "#4782eb",
            suit: "#265ec2", suitS: "#183e85", suitH: "#4782eb", accent: "#f7f9fc", boots: "#a82424",
            head: "caphelm", power: "shield", pCol: "#d93232", pHi: "#f7f9fc"
        },
        hulk: {
            build: "big", skin: "#45b852", skinS: "#288234", hair: "#181d19", hairH: "#313b33",
            suit: "#45b852", suitS: "#288234", suitH: "#6cd975", accent: "#783c9e", boots: "#359440",
            head: "hulk", power: "smash", pCol: "#9ef567", pHi: "#e2ffcc"
        },
        ironman: {
            build: "std", skin: "#f5c43d", skinS: "#c28f19", hair: "#c72222", hairH: "#eb4646",
            suit: "#c72222", suitS: "#851212", suitH: "#eb4646", accent: "#f5c43d", boots: "#9e1919",
            head: "ironhelm", power: "repulsor", pCol: "#4ce8ff", pHi: "#e0fcff"
        },
        thor: {
            build: "big", skin: "#f2c49e", skinS: "#cf9b72", hair: "#ebd05e", hairH: "#fff09e",
            suit: "#2c3445", suitS: "#1a202b", suitH: "#465169", accent: "#cfd7e3", boots: "#232833",
            head: "thorhelm", power: "hammer", pCol: "#4ce8ff", pHi: "#e0fcff", cape: "#c42525", capeS: "#851515"
        },
        strange: {
            build: "std", skin: "#ecc09d", skinS: "#c99873", hair: "#232630", hairH: "#7b8499",
            suit: "#1c4b8a", suitS: "#112f59", suitH: "#326db8", accent: "#f5c43d", boots: "#182840",
            head: "strange", power: "mandala", pCol: "#ff9b30", pHi: "#ffe299", cape: "#bd2424", capeS: "#7d1414"
        },
        scarlet: {
            build: "slim", skin: "#f5c8a8", skinS: "#d9a27e", hair: "#a63d24", hairH: "#d66042",
            suit: "#9e1926", suitS: "#610d16", suitH: "#d93243", accent: "#ff3b5c", boots: "#4a1017",
            head: "tiara", power: "hex", pCol: "#ff2e55", pHi: "#ffb8c6", cape: "#7a121d", capeS: "#4d0a11"
        },
        marvel: {
            build: "slim", skin: "#f5c8a8", skinS: "#d9a27e", hair: "#f7d459", hairH: "#fff2a6",
            suit: "#1c4ca6", suitS: "#11306e", suitH: "#386ed1", accent: "#d92929", boots: "#b82020",
            head: "mohawk", power: "cosmic", pCol: "#ffe066", pHi: "#ffffff"
        },
        sentry: {
            build: "big", skin: "#f5c8a8", skinS: "#d9a27e", hair: "#f7d459", hairH: "#fff5b8",
            suit: "#f2ba29", suitS: "#bd8813", suitH: "#ffe073", accent: "#1e4fa8", boots: "#1e4fa8",
            head: "longgold", power: "sunburst", pCol: "#fff099", pHi: "#ffffff", cape: "#1e4fa8", capeS: "#123270"
        },

        // --- TO-DO (5 RECENT MCU HEROES) ---
        katebishop: {
            build: "slim", skin: "#f2c4a0", skinS: "#d49f77", hair: "#2e1e18", hairH: "#52382e",
            suit: "#6c2d9c", suitS: "#461a69", suitH: "#944ec9", accent: "#1f1a29", boots: "#1a1721",
            head: "longdark", power: "bow", pCol: "#d08cff", pHi: "#f5e3ff"
        },
        msmarvel: {
            build: "slim", skin: "#c98b5b", skinS: "#a3693e", hair: "#1f1816", hairH: "#3d312d",
            suit: "#2457b5", suitS: "#163878", suitH: "#437ae0", accent: "#d92b2b", boots: "#b82020",
            head: "msmarvel", power: "hardlight", pCol: "#c77dff", pHi: "#f2dbff"
        },
        redguardian: {
            build: "big", skin: "#f0be96", skinS: "#cf9970", hair: "#b88a58", hairH: "#d9ad7c",
            suit: "#bd2424", suitS: "#821515", suitH: "#e34646", accent: "#f7f9fc", boots: "#292222",
            head: "redguard", power: "shield", pCol: "#f7f9fc", pHi: "#ffffff"
        },
        moonknight: {
            build: "std", skin: "#14161d", skinS: "#0b0d12", hair: "#f2f5fa", hairH: "#ffffff",
            suit: "#edf2f7", suitS: "#bcc7d6", suitH: "#ffffff", accent: "#70e8ff", boots: "#cfd7e3",
            head: "moonhood", power: "crescent", pCol: "#70e8ff", pHi: "#ffffff", cape: "#f5f8fc", capeS: "#c5d0de"
        },
        shangchi: {
            build: "std", skin: "#e8b48b", skinS: "#c48d64", hair: "#1a1a21", hairH: "#363645",
            suit: "#bd2020", suitS: "#7d1212", suitH: "#e34242", accent: "#1c1c24", boots: "#17171f",
            head: "hair", power: "tenrings", pCol: "#4ce8ff", pHi: "#ffe066"
        },

        // --- HABITS (5 DISCIPLINE HEROES) ---
        okoye: {
            build: "slim", skin: "#6e4024", skinS: "#4d2a15", hair: "#6e4024", hairH: "#8c5635",
            suit: "#bd2424", suitS: "#7d1515", suitH: "#e04646", accent: "#f0c03e", boots: "#59201a",
            head: "bald", power: "spear", pCol: "#f7c948", pHi: "#fff2b3"
        },
        nebula: {
            build: "slim", skin: "#3d7dc2", skinS: "#26578c", hair: "#3d7dc2", hairH: "#67a4e6",
            suit: "#7d284d", suitS: "#4f1630", suitH: "#a63c6a", accent: "#9aa4b5", boots: "#2c1e2e",
            head: "nebula", power: "baton", pCol: "#4ce8ff", pHi: "#d4fbff"
        },
        rocket: {
            build: "short", skin: "#8f6344", skinS: "#61412b", hair: "#5c402c", hairH: "#b38462",
            suit: "#d96b27", suitS: "#994514", suitH: "#f58c47", accent: "#26334a", boots: "#3b2c22",
            head: "raccoon", power: "blaster", pCol: "#ff9b30", pHi: "#ffe599"
        },
        starlord: {
            build: "std", skin: "#7a8496", skinS: "#4d5563", hair: "#7a8496", hairH: "#aeb8c9",
            suit: "#942828", suitS: "#5e1616", suitH: "#bd3e3e", accent: "#3b4252", boots: "#2a2020",
            head: "starhelm", power: "blaster", pCol: "#4ce8ff", pHi: "#d4fbff"
        },
        wolverine: {
            build: "big", skin: "#ecc09d", skinS: "#c99873", hair: "#1a1d24", hairH: "#323845",
            suit: "#f0be29", suitS: "#bd8d13", suitH: "#ffdc6b", accent: "#1e52a8", boots: "#1e52a8",
            head: "wolvie", power: "claws", pCol: "#e8f2ff", pHi: "#ffffff"
        },

        // --- MINDFULNESS (5 ASTRAL HEROES) ---
        groot: {
            build: "short", skin: "#8c5834", skinS: "#5e381e", hair: "#59351c", hairH: "#ab7248",
            suit: "#7a4a2a", suitS: "#523019", suitH: "#9e663f", accent: "#47b854", boots: "#59351c",
            head: "groot", power: "sprout", pCol: "#8cf069", pHi: "#d9ffc7"
        },
        mantis: {
            build: "slim", skin: "#f2cba9", skinS: "#d4a681", hair: "#1c1c24", hairH: "#383847",
            suit: "#337a45", suitS: "#1f522c", suitH: "#4da662", accent: "#8cf069", boots: "#1d3826",
            head: "mantis", power: "empathy", pCol: "#a8ff78", pHi: "#ebffe0"
        },
        wong: {
            build: "big", skin: "#deb085", skinS: "#ba8b61", hair: "#deb085", hairH: "#f2cba5",
            suit: "#913424", suitS: "#5e1e13", suitH: "#ba4c38", accent: "#e0a238", boots: "#291e1a",
            head: "bald", power: "mandala", pCol: "#ff9b30", pHi: "#ffe299"
        },
        vision: {
            build: "std", skin: "#c93b4b", skinS: "#8f2230", hair: "#c93b4b", hairH: "#eb5e6e",
            suit: "#27756b", suitS: "#184f48", suitH: "#3fa396", accent: "#f5c43d", boots: "#184f48",
            head: "vision", power: "mindbeam", pCol: "#ffe666", pHi: "#ffffff", cape: "#f5c43d", capeS: "#bd8d13"
        },
        ancientone: {
            build: "slim", skin: "#f5cfa8", skinS: "#d9ad82", hair: "#f5cfa8", hairH: "#ffe4c7",
            suit: "#e8ba32", suitS: "#b08415", suitH: "#ffdc6b", accent: "#c47d1a", boots: "#5c3d14",
            head: "bald", power: "mandala", pCol: "#ffe066", pHi: "#ffffff", cape: "#d9a226", capeS: "#9e7011"
        }
    };

    const cache = {};

    function getSVG(heroKey, frame) {
        const key = `${heroKey}_${frame}`;
        if (cache[key]) return cache[key];

        const h = HEROES[heroKey] || HEROES.hawkeye;
        const act = frame === 1;
        const isBig = h.build === "big";
        const isShort = h.build === "short";
        const dy = (act ? -1 : 0) + (isShort ? 2 : 0);

        let rects = "";
        function px(x, y, w, ht, col) {
            if (!col || w <= 0 || ht <= 0) return;
            rects += `<rect x="${x}" y="${y}" width="${w}" height="${ht}" fill="${col}"/>`;
        }

        // 0. Ground Shadow & Action Energy Halo
        px(7, 22, 10, 1, "rgba(0,0,0,0.28)");
        if (act) {
            px(5, 4, 14, 16, "rgba(255,255,255,0.06)");
            px(3, 5, 1, 1, h.pCol); px(20, 4, 1, 1, h.pCol);
            px(2, 16, 1, 1, h.pHi); px(21, 17, 1, 1, h.pHi);
        }

        // 1. Cape (Behind Hero)
        if (h.cape) {
            const cw = act ? 14 : 10;
            const cx = 12 - cw / 2;
            px(cx - 1, 10 + dy, cw + 2, 10, OUT);
            px(cx, 10 + dy, cw, 9, h.cape);
            px(cx, 15 + dy, cw, 4, h.capeS);
        }

        // 2. Falcon Wings (Behind Hero)
        if (h.power === "wings") {
            if (act) {
                px(0, 6 + dy, 7, 6, OUT); px(1, 7 + dy, 5, 4, "#cfd7e3"); px(2, 8 + dy, 3, 2, "#d93232");
                px(17, 6 + dy, 7, 6, OUT); px(18, 7 + dy, 5, 4, "#cfd7e3"); px(19, 8 + dy, 3, 2, "#d93232");
            } else {
                px(2, 9 + dy, 5, 7, OUT); px(3, 10 + dy, 3, 5, "#cfd7e3"); px(4, 11 + dy, 1, 3, "#d93232");
                px(17, 9 + dy, 5, 7, OUT); px(18, 10 + dy, 3, 5, "#cfd7e3"); px(19, 11 + dy, 1, 3, "#d93232");
            }
        }

        // 3. Legs & Boots (24x24 Shaded)
        const legSp = act ? 1 : 0;
        const legY = isShort ? 16 + dy : 16 + dy;
        const legH = isShort ? 3 : 5;
        // Left leg
        px(7 - legSp, legY, 4, legH + 1, OUT);
        px(8 - legSp, legY, 2, legH - 2, h.suit);
        px(8 - legSp, legY + legH - 2, 2, 2, h.boots);
        // Right leg
        px(13 + legSp, legY, 4, legH + 1, OUT);
        px(14 + legSp, legY, 2, legH - 2, h.suit);
        px(14 + legSp, legY + legH - 2, 2, 2, h.boots);
        // Hulk purple shorts
        if (heroKey === "hulk") {
            px(7 - legSp, legY, 4, 2, h.accent);
            px(13 + legSp, legY, 4, 2, h.accent);
        }

        // 4. Torso with Outline, Highlight & Shadow
        const tw = isBig ? 10 : (h.build === "slim" ? 6 : 8);
        const tx = 12 - tw / 2;
        const ty = 10 + dy;
        const th = isShort ? 6 : 7;

        px(tx - 1, ty - 1, tw + 2, th + 2, OUT);
        px(tx, ty, tw, th, h.suit);
        px(tx, ty, 2, th - 1, h.suitH);          // Left highlight
        px(tx + tw - 2, ty, 2, th - 1, h.suitS); // Right shadow
        px(tx, ty + th - 2, tw, 1, h.accent);    // Waist belt

        // Signature Chest Emblems
        if (heroKey === "ironman") {
            px(10, ty + 1, 4, 3, "#f5c43d");
            px(11, ty + 2, 2, 1, "#4ce8ff");
        } else if (heroKey === "cap" || heroKey === "redguardian") {
            px(11, ty + 1, 2, 2, "#f7f9fc");
            px(tx, ty + 4, tw, 1, "#d93232");
        } else if (heroKey === "spiderman") {
            px(11, ty + 1, 2, 2, OUT);
            px(tx, ty + 2, 1, 3, h.accent); px(tx + tw - 1, ty + 2, 1, 3, h.accent);
        } else if (heroKey === "msmarvel") {
            px(11, ty + 1, 2, 1, "#f7c948"); px(12, ty + 2, 1, 2, "#f7c948");
        } else if (heroKey === "sentry") {
            px(10, ty + 1, 4, 2, "#1e4fa8"); px(11, ty + 4, 2, 1, "#f7c948");
        } else if (heroKey === "wolverine") {
            px(tx, ty + 1, 2, 1, OUT); px(tx + tw - 2, ty + 1, 2, 1, OUT);
            px(tx, ty + 3, 2, 1, OUT); px(tx + tw - 2, ty + 3, 2, 1, OUT);
        } else if (heroKey === "thor") {
            px(9, ty + 1, 2, 2, "#cfd7e3"); px(13, ty + 1, 2, 2, "#cfd7e3");
        } else if (heroKey === "shangchi") {
            px(11, ty + 1, 2, 4, "#1c1c24"); px(10, ty + 2, 4, 1, "#f5c43d");
        } else {
            px(11, ty + 1, 2, 2, h.accent);
        }

        // 5. Head, Hair, Helmet & Mask (8x6 Core with Crisp Outline)
        const hy = 3 + dy;
        px(7, hy - 1, 10, 8, OUT);
        px(8, hy, 8, 6, h.skin);
        px(8, hy + 4, 8, 2, h.skinS); // Chin shadow

        if (h.head === "hair" || h.head === "strange") {
            px(8, hy - 1, 8, 2, h.hair); px(9, hy - 1, 4, 1, h.hairH);
            if (h.head === "strange") { px(8, hy + 1, 1, 2, "#cfd7e3"); px(15, hy + 1, 1, 2, "#cfd7e3"); }
            px(9, hy + 3, 1, 1, OUT); px(14, hy + 3, 1, 1, OUT);
        } else if (h.head === "longhair" || h.head === "longdark" || h.head === "longgold" || h.head === "msmarvel") {
            px(7, hy - 1, 10, 2, h.hair); px(9, hy - 1, 5, 1, h.hairH);
            px(6, hy + 1, 2, 5, h.hair); px(16, hy + 1, 2, 5, h.hair);
            if (h.head === "msmarvel") {
                px(8, hy + 2, 8, 2, "#2457b5"); // Domino mask
                px(9, hy + 3, 1, 1, "#ffffff"); px(14, hy + 3, 1, 1, "#ffffff");
            } else {
                const eyeC = (h.head === "longgold" && act) ? "#fff5a8" : OUT;
                px(9, hy + 3, 1, 1, eyeC); px(14, hy + 3, 1, 1, eyeC);
            }
        } else if (h.head === "goggles") {
            px(8, hy - 1, 8, 2, h.hair);
            px(8, hy + 2, 8, 2, "#d93232");
            px(9, hy + 2, 2, 1, "#ff9999"); px(13, hy + 2, 2, 1, "#ff9999");
        } else if (h.head === "anthelm") {
            px(7, hy - 2, 1, 2, "#cfd7e3"); px(16, hy - 2, 1, 2, "#cfd7e3"); // Antennae
            px(8, hy, 8, 2, "#94a0b2"); px(9, hy, 6, 1, "#f2f6fc");
            px(9, hy + 2, 2, 2, "#d92626"); px(13, hy + 2, 2, 2, "#d92626");
            px(9, hy + 5, 6, 1, "#475061");
        } else if (h.head === "spidey") {
            px(8, hy, 8, 6, "#d92626"); px(9, hy, 6, 1, "#ff4d4d");
            px(8, hy + 2, 3, 2, OUT); px(13, hy + 2, 3, 2, OUT);
            px(9, hy + 2, 2, 2, "#ffffff"); px(13, hy + 2, 2, 2, "#ffffff");
        } else if (h.head === "panther") {
            px(7, hy - 2, 2, 2, OUT); px(15, hy - 2, 2, 2, OUT); // Ears
            px(8, hy, 8, 6, "#1c1f29");
            px(9, hy + 2, 2, 1, "#ffffff"); px(13, hy + 2, 2, 1, "#ffffff");
            px(8, hy + 5, 8, 1, "#cfd7e3"); // Necklace teeth
        } else if (h.head === "caphelm") {
            px(8, hy, 8, 4, "#265ec2"); px(11, hy, 2, 1, "#ffffff");
            px(9, hy + 2, 1, 1, "#ffffff"); px(14, hy + 2, 1, 1, "#ffffff");
        } else if (h.head === "hulk") {
            px(7, hy - 1, 10, 2, "#181d19");
            px(9, hy + 2, 2, 1, OUT); px(13, hy + 2, 2, 1, OUT);
            px(9, hy + 5, 6, 1, "#f7f9fc"); // Gritted teeth
        } else if (h.head === "ironhelm") {
            px(8, hy, 8, 1, "#c72222");
            px(8, hy + 1, 1, 5, "#c72222"); px(15, hy + 1, 1, 5, "#c72222");
            px(9, hy + 1, 6, 4, "#f5c43d");
            px(9, hy + 2, 2, 1, "#4ce8ff"); px(13, hy + 2, 2, 1, "#4ce8ff");
        } else if (h.head === "thorhelm") {
            px(8, hy - 1, 8, 3, "#cfd7e3");
            px(6, hy - 2, 2, 3, "#ffffff"); px(16, hy - 2, 2, 3, "#ffffff"); // Helmet wings
            const eC = act ? "#4ce8ff" : OUT;
            px(9, hy + 3, 1, 1, eC); px(14, hy + 3, 1, 1, eC);
        } else if (h.head === "tiara") {
            px(7, hy - 1, 10, 2, h.hair);
            px(6, hy + 1, 2, 5, h.hair); px(16, hy + 1, 2, 5, h.hair);
            px(8, hy + 1, 8, 1, "#e03646"); px(11, hy - 1, 2, 2, "#ff3b5c");
            const eC = act ? "#ff2e55" : OUT;
            px(9, hy + 3, 1, 1, eC); px(14, hy + 3, 1, 1, eC);
        } else if (h.head === "mohawk") {
            px(10, hy - 3, 4, 3, "#f7d459"); px(11, hy - 3, 2, 2, "#fff5b8");
            px(8, hy, 8, 1, "#f7d459");
            const eC = act ? "#ffe066" : OUT;
            px(9, hy + 3, 1, 1, eC); px(14, hy + 3, 1, 1, eC);
        } else if (h.head === "redguard") {
            px(8, hy, 8, 3, "#bd2424"); px(11, hy, 2, 1, "#ffffff");
            px(8, hy + 4, 8, 3, "#a87b4a"); // Thick beard
            px(9, hy + 2, 1, 1, OUT); px(14, hy + 2, 1, 1, OUT);
        } else if (h.head === "moonhood") {
            px(7, hy - 1, 10, 7, "#ffffff");
            px(8, hy + 1, 8, 4, "#14161d");
            px(9, hy + 2, 2, 1, "#70e8ff"); px(13, hy + 2, 2, 1, "#70e8ff");
        } else if (h.head === "bald") {
            px(9, hy, 6, 1, h.hairH);
            px(9, hy + 3, 1, 1, OUT); px(14, hy + 3, 1, 1, OUT);
        } else if (h.head === "nebula") {
            px(8, hy, 4, 6, "#9aa4b5"); // Cybernetic half-face
            px(9, hy + 3, 1, 1, "#14161d"); px(14, hy + 3, 1, 1, "#14161d");
        } else if (h.head === "raccoon") {
            px(7, hy - 2, 2, 2, "#5c402c"); px(15, hy - 2, 2, 2, "#5c402c"); // Ears
            px(8, hy + 2, 3, 2, "#1c1a1a"); px(13, hy + 2, 3, 2, "#1c1a1a");
            px(9, hy + 2, 1, 1, "#ffffff"); px(14, hy + 2, 1, 1, "#ffffff");
            px(10, hy + 4, 4, 2, "#f2e8dc");
        } else if (h.head === "starhelm") {
            px(8, hy, 8, 6, "#7a8496"); px(9, hy, 6, 1, "#aeb8c9");
            px(9, hy + 2, 2, 2, "#ff3b3b"); px(13, hy + 2, 2, 2, "#ff3b3b");
            px(10, hy + 5, 4, 1, "#3b4252");
        } else if (h.head === "wolvie") {
            px(6, hy - 2, 3, 4, "#1a1d24"); px(15, hy - 2, 3, 4, "#1a1d24"); // Mask fins
            px(9, hy, 6, 3, "#f0be29");
            px(9, hy + 2, 2, 1, "#ffffff"); px(13, hy + 2, 2, 1, "#ffffff");
        } else if (h.head === "groot") {
            px(8, hy - 2, 2, 2, "#59351c"); px(11, hy - 2, 2, 2, "#59351c"); px(14, hy - 2, 2, 2, "#59351c");
            px(11, hy - 3, 2, 2, "#47b854"); px(12, hy - 3, 1, 1, "#9ef567"); // Sprout
            px(9, hy + 3, 1, 1, OUT); px(14, hy + 3, 1, 1, OUT);
        } else if (h.head === "mantis") {
            px(7, hy - 1, 10, 2, h.hair);
            px(6, hy + 1, 2, 5, h.hair); px(16, hy + 1, 2, 5, h.hair);
            px(8, hy - 3, 1, 2, "#a8ff78"); px(15, hy - 3, 1, 2, "#a8ff78"); // Antennae
            px(9, hy + 3, 1, 1, OUT); px(14, hy + 3, 1, 1, OUT);
        } else if (h.head === "vision") {
            px(11, hy + 1, 2, 1, "#ffe666"); // Mind Stone
            px(9, hy + 3, 2, 1, "#4ce8ff"); px(13, hy + 3, 2, 1, "#4ce8ff");
        }

        // 6. Arms (Left & Right — Raised in Frame 1!)
        const armL = heroKey === "wintersoldier" ? "#cfd7e3" : h.suit;
        const armR = h.suit;
        if (act) {
            px(tx - 4, ty - 2, 4, 4, OUT); px(tx - 3, ty - 1, 2, 2, armL);
            px(tx + tw, ty - 2, 4, 4, OUT); px(tx + tw + 1, ty - 1, 2, 2, armR);
        } else {
            px(tx - 3, ty, 3, 6, OUT); px(tx - 2, ty + 1, 2, 4, armL);
            px(tx + tw, ty, 3, 6, OUT); px(tx + tw, ty + 1, 2, 4, armR);
        }

        // 7. Signature Power FX & Gear (Enhanced in Frame 1!)
        if (h.power === "shield") {
            const sx = tx + tw - 1, sy = act ? ty - 3 : ty + 1;
            px(sx, sy, 6, 6, OUT);
            px(sx + 1, sy + 1, 4, 4, h.pCol);
            px(sx + 2, sy + 2, 2, 2, heroKey === "cap" ? "#265ec2" : "#bd2424");
        } else if (h.power === "hammer") {
            const hx = tx + tw + 1, hy2 = act ? ty - 6 : ty;
            px(hx + 1, hy2 + 3, 2, 4, "#8c5834");
            px(hx - 1, hy2, 6, 4, OUT); px(hx, hy2 + 1, 4, 2, "#cfd7e3");
            if (act) {
                px(hx + 1, hy2 - 3, 2, 3, "#4ce8ff"); px(hx + 4, hy2 - 2, 1, 2, "#e0fcff");
                px(tx - 5, ty - 3, 2, 2, "#4ce8ff");
            }
        } else if (h.power === "bow") {
            const bx = tx + tw + 1, by2 = act ? ty - 3 : ty - 1;
            px(bx, by2, 2, 8, "#3a4152");
            px(bx + 2, by2 + 1, 1, 6, h.pCol);
            if (act) px(bx + 2, by2 + 3, 4, 1, "#ffffff");
        } else if (h.power === "spear") {
            const sx = tx + tw + 2;
            px(sx, act ? 1 : 4, 1, 17, "#f0c03e");
            px(sx - 1, act ? 0 : 3, 3, 2, "#ffffff");
        } else if (h.power === "claws") {
            const cy = act ? ty - 3 : ty + 4;
            px(tx - 5, cy, 3, 1, h.pCol); px(tx - 5, cy + 2, 3, 1, h.pCol);
            px(tx + tw + 2, cy, 3, 1, h.pCol); px(tx + tw + 2, cy + 2, 3, 1, h.pCol);
        } else if (h.power === "tenrings") {
            const ry = act ? ty - 3 : ty + 2;
            px(tx - 5, ry, 3, 1, "#4ce8ff"); px(tx - 5, ry + 2, 3, 1, "#ffe066");
            px(tx + tw + 2, ry, 3, 1, "#4ce8ff"); px(tx + tw + 2, ry + 2, 3, 1, "#ffe066");
            if (act) {
                px(4, 2, 3, 1, "#4ce8ff"); px(17, 2, 3, 1, "#4ce8ff");
                px(2, 5, 2, 2, "#ffe066"); px(20, 5, 2, 2, "#ffe066");
            }
        } else if (h.power === "mandala" || h.power === "hex" || h.power === "cosmic" || h.power === "sunburst" || h.power === "hardlight" || h.power === "empathy") {
            if (act) {
                px(tx - 6, ty - 4, 4, 4, h.pCol); px(tx - 5, ty - 3, 2, 2, h.pHi);
                px(tx + tw + 2, ty - 4, 4, 4, h.pCol); px(tx + tw + 3, ty - 3, 2, 2, h.pHi);
            } else {
                px(tx - 3, ty + 4, 2, 2, h.pCol); px(tx + tw + 1, ty + 4, 2, 2, h.pCol);
            }
        } else if (h.power === "repulsor" || h.power === "blaster") {
            if (act) {
                px(tx - 6, ty - 3, 3, 3, h.pCol); px(tx - 5, ty - 2, 1, 1, h.pHi);
                px(tx + tw + 3, ty - 3, 3, 3, h.pCol); px(tx + tw + 4, ty - 2, 1, 1, h.pHi);
            } else {
                px(tx + tw + 1, ty + 3, 3, 2, "#475061");
            }
        } else if (h.power === "web") {
            if (act) {
                px(tx + tw + 2, ty - 2, 5, 1, "#ffffff");
                px(tx + tw + 4, ty - 4, 3, 1, "#e6f2ff");
            }
        } else if (h.power === "crescent") {
            px(tx + tw + 2, act ? ty - 4 : ty + 3, 3, 3, "#70e8ff");
            px(tx + tw + 3, act ? ty - 3 : ty + 4, 1, 1, "#ffffff");
        } else if (h.power === "mindbeam") {
            if (act) {
                px(11, 0, 2, 3, "#ffe666"); px(10, 0, 4, 1, "#ffffff");
            }
        } else if (h.power === "sprout") {
            if (act) {
                px(tx - 4, ty - 3, 2, 3, "#8cf069"); px(tx + tw + 2, ty - 3, 2, 3, "#8cf069");
            }
        } else if (h.power === "baton") {
            px(tx + tw + 2, act ? ty - 5 : ty + 1, 1, 6, "#4ce8ff");
            if (act) px(tx - 3, ty - 5, 1, 6, "#4ce8ff");
        } else if (h.power === "smash") {
            if (act) {
                px(tx - 5, ty - 3, 3, 3, "#9ef567"); px(tx + tw + 2, ty - 3, 3, 3, "#9ef567");
                px(4, 21, 16, 1, "#9ef567"); // Ground shockwave!
            }
        } else if (h.power === "shrink") {
            if (act) {
                px(3, 8, 2, 2, "#ff5c5c"); px(19, 8, 2, 2, "#ff5c5c");
            }
        }

        const svg = `<svg class="badge-px-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
        cache[key] = svg;
        return svg;
    }

    window.FocusFlowHeroArt = { getSVG };
})();
