// ==========================================
// FOCUSFLOW AVENGERS ACHIEVEMENT ENGINE (badges.js — v24)
// 30 Full-Body 24x24 Pixel-Art Superheroes (Requires badges-art.js on achievements.html)
// 15 Study (1h–3,000h) • 5 To-Do (Recent MCU) • 5 Habits • 5 Mindfulness
// Click-to-Animate Dual-Frame Action + Retro 2D Pixel SFX
// ==========================================
(function () {
    const STORAGE_UNLOCKED_KEY = "ff_unlocked_badges_v1";

    // ==========================================
    // 1. RETRO 2D PIXEL SOUND EFFECTS (WEB AUDIO API)
    // ==========================================
    let sfxCtx = null;

    function isSoundOn() {
        try {
            if (typeof settings !== "undefined" && settings) return Boolean(settings.sound);
            const raw = JSON.parse(localStorage.getItem("ff_settings") || "{}");
            return raw.sound !== false;
        } catch (e) { return true; }
    }

    function getSfxCtx() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!sfxCtx) {
            try { sfxCtx = new AC({ latencyHint: "interactive" }); } catch (e) { sfxCtx = new AC(); }
        }
        if (sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
        return sfxCtx;
    }

    function playHeroSFX(kind) {
        if (!isSoundOn()) return;
        const ctx = getSfxCtx();
        if (!ctx) return;
        const now = ctx.currentTime;

        function tone(type, f1, f2, off, dur, peak) {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(f1, now + off);
            if (f2 && f2 !== f1) {
                osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + off + dur);
            }
            g.gain.setValueAtTime(0.0001, now + off);
            g.gain.exponentialRampToValueAtTime(peak || 0.12, now + off + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(now + off);
            osc.stop(now + off + dur + 0.03);
        }

        function noiseBurst(off, dur, freq, peak) {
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
            g.gain.setValueAtTime(peak || 0.14, now + off);
            g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
            src.connect(flt); flt.connect(g); g.connect(ctx.destination);
            src.start(now + off);
        }

        if (kind === "locked") {
            tone("square", 175, 125, 0, 0.09, 0.06);
        } else if (kind === "arrow") {
            tone("triangle", 620, 260, 0, 0.11, 0.14);
            tone("square", 980, 1280, 0.07, 0.06, 0.07);
        } else if (kind === "stealth") {
            tone("square", 440, 880, 0, 0.07, 0.09);
            tone("square", 880, 660, 0.07, 0.09, 0.08);
        } else if (kind === "web") {
            noiseBurst(0, 0.09, 2400, 0.14);
            tone("sawtooth", 900, 1650, 0.02, 0.10, 0.07);
        } else if (kind === "shield") {
            tone("triangle", 740, 1480, 0, 0.12, 0.15);
            tone("sine", 1110, 1110, 0.03, 0.22, 0.11);
        } else if (kind === "smash") {
            tone("sawtooth", 140, 42, 0, 0.24, 0.20);
            noiseBurst(0, 0.18, 320, 0.18);
        } else if (kind === "repulsor") {
            tone("sawtooth", 240, 1380, 0, 0.16, 0.11);
            tone("square", 1380, 320, 0.16, 0.14, 0.12);
        } else if (kind === "thunder") {
            noiseBurst(0, 0.28, 700, 0.20);
            tone("sawtooth", 220, 65, 0.04, 0.26, 0.14);
            tone("square", 1180, 620, 0, 0.08, 0.08);
        } else if (kind === "mystic") {
            [523, 659, 784, 1046].forEach((f, i) => tone("sine", f, f * 1.04, i * 0.055, 0.22, 0.09));
        } else if (kind === "cosmic") {
            tone("triangle", 330, 990, 0, 0.20, 0.12);
            tone("sine", 660, 1320, 0.08, 0.26, 0.11);
            tone("square", 1320, 1760, 0.18, 0.16, 0.06);
        } else if (kind === "rings") {
            [587, 740, 880, 1175, 1480].forEach((f, i) => tone("triangle", f, f, i * 0.045, 0.24, 0.10));
        } else if (kind === "claws") {
            noiseBurst(0, 0.08, 3400, 0.15);
            tone("sawtooth", 1500, 620, 0, 0.09, 0.10);
            tone("sawtooth", 1720, 740, 0.08, 0.09, 0.10);
        } else if (kind === "blaster") {
            tone("square", 1250, 260, 0, 0.10, 0.10);
            tone("square", 1100, 220, 0.11, 0.10, 0.09);
        } else if (kind === "groot") {
            tone("triangle", 280, 390, 0, 0.11, 0.12);
            tone("triangle", 390, 520, 0.10, 0.14, 0.11);
        } else {
            tone("square", 523, 784, 0, 0.12, 0.09);
        }
    }

    function getHeroSVG(artKey, frame) {
        if (window.FocusFlowHeroArt && typeof window.FocusFlowHeroArt.getSVG === "function") {
            return window.FocusFlowHeroArt.getSVG(artKey, frame || 0);
        }
        return "";
    }

    // ==========================================
    // 2. 30-BADGE AVENGERS CATALOG
    // ==========================================
    const BADGES = [
        // Study Timer (15) — Cumulative Hours (1h -> 3,000h)
        { id: "st_1",  cat: "study", rank: 1,  name: "Hawkeye",         target: 1,    unit: "h", tier: 1, art: "hawkeye",       sfx: "arrow",    desc: "Log 1 total hour of focused study." },
        { id: "st_2",  cat: "study", rank: 2,  name: "Black Widow",     target: 5,    unit: "h", tier: 1, art: "widow",         sfx: "stealth",  desc: "Log 5 total hours of focused study." },
        { id: "st_3",  cat: "study", rank: 3,  name: "Falcon",          target: 15,   unit: "h", tier: 1, art: "falcon",        sfx: "stealth",  desc: "Log 15 total hours of focused study." },
        { id: "st_4",  cat: "study", rank: 4,  name: "Ant-Man",         target: 30,   unit: "h", tier: 2, art: "antman",        sfx: "blaster",  desc: "Log 30 total hours of focused study." },
        { id: "st_5",  cat: "study", rank: 5,  name: "Winter Soldier",  target: 60,   unit: "h", tier: 2, art: "wintersoldier", sfx: "shield",   desc: "Log 60 total hours of focused study." },
        { id: "st_6",  cat: "study", rank: 6,  name: "Spider-Man",      target: 100,  unit: "h", tier: 2, art: "spiderman",     sfx: "web",      desc: "Reach 100 cumulative study hours." },
        { id: "st_7",  cat: "study", rank: 7,  name: "Black Panther",   target: 200,  unit: "h", tier: 3, art: "panther",       sfx: "claws",    desc: "Reach 200 cumulative study hours." },
        { id: "st_8",  cat: "study", rank: 8,  name: "Captain America", target: 350,  unit: "h", tier: 3, art: "cap",           sfx: "shield",   desc: "Reach 350 cumulative study hours." },
        { id: "st_9",  cat: "study", rank: 9,  name: "Hulk",            target: 500,  unit: "h", tier: 3, art: "hulk",          sfx: "smash",    desc: "Smash through 500 study hours." },
        { id: "st_10", cat: "study", rank: 10, name: "Iron Man",        target: 750,  unit: "h", tier: 4, art: "ironman",       sfx: "repulsor", desc: "Forge 750 hours of deep focus." },
        { id: "st_11", cat: "study", rank: 11, name: "Thor",            target: 1000, unit: "h", tier: 4, art: "thor",          sfx: "thunder",  desc: "Command 1,000 total study hours." },
        { id: "st_12", cat: "study", rank: 12, name: "Doctor Strange",  target: 1500, unit: "h", tier: 4, art: "strange",       sfx: "mystic",   desc: "Master time with 1,500 study hours." },
        { id: "st_13", cat: "study", rank: 13, name: "Scarlet Witch",   target: 2000, unit: "h", tier: 5, art: "scarlet",       sfx: "mystic",   desc: "Bend reality with 2,000 study hours." },
        { id: "st_14", cat: "study", rank: 14, name: "Captain Marvel",  target: 2500, unit: "h", tier: 5, art: "marvel",        sfx: "cosmic",   desc: "Go higher, further, faster: 2,500 hours." },
        { id: "st_15", cat: "study", rank: 15, name: "Sentry",          target: 3000, unit: "h", tier: 5, art: "sentry",        sfx: "cosmic",   desc: "Ultimate golden mastery: 3,000 study hours." },

        // To-Do (5) — Recent MCU Heroes (Completed Tasks)
        { id: "td_1",  cat: "todo",  rank: 1,  name: "Kate Bishop",     target: 5,    unit: "tasks", tier: 1, art: "katebishop",  sfx: "arrow",    desc: "Complete 5 tasks on your To-Do list." },
        { id: "td_2",  cat: "todo",  rank: 2,  name: "Ms. Marvel",      target: 25,   unit: "tasks", tier: 2, art: "msmarvel",    sfx: "cosmic",   desc: "Complete 25 tasks on your To-Do list." },
        { id: "td_3",  cat: "todo",  rank: 3,  name: "Red Guardian",    target: 100,  unit: "tasks", tier: 3, art: "redguardian", sfx: "shield",   desc: "Complete 100 tasks on your To-Do list." },
        { id: "td_4",  cat: "todo",  rank: 4,  name: "Moon Knight",     target: 300,  unit: "tasks", tier: 4, art: "moonknight",  sfx: "stealth",  desc: "Complete 300 tasks on your To-Do list." },
        { id: "td_5",  cat: "todo",  rank: 5,  name: "Shang-Chi",       target: 1000, unit: "tasks", tier: 5, art: "shangchi",    sfx: "rings",    desc: "Master the Ten Rings with 1,000 tasks done." },

        // Habits (5) — Total Habit Check-Ins
        { id: "hb_1",  cat: "habits", rank: 1, name: "Okoye",           target: 7,    unit: "check-ins", tier: 1, art: "okoye",     sfx: "shield",   desc: "Log 7 daily habit check-ins." },
        { id: "hb_2",  cat: "habits", rank: 2, name: "Nebula",          target: 30,   unit: "check-ins", tier: 2, art: "nebula",    sfx: "stealth",  desc: "Log 30 daily habit check-ins." },
        { id: "hb_3",  cat: "habits", rank: 3, name: "Rocket",          target: 100,  unit: "check-ins", tier: 3, art: "rocket",    sfx: "blaster",  desc: "Log 100 daily habit check-ins." },
        { id: "hb_4",  cat: "habits", rank: 4, name: "Star-Lord",       target: 365,  unit: "check-ins", tier: 4, art: "starlord",  sfx: "blaster",  desc: "Log 365 daily habit check-ins." },
        { id: "hb_5",  cat: "habits", rank: 5, name: "Wolverine",       target: 1000, unit: "check-ins", tier: 5, art: "wolverine", sfx: "claws",    desc: "Unbreakable discipline: 1,000 check-ins." },

        // Mindfulness (5) — Bloomed Zen Trees
        { id: "zn_1",  cat: "zen",    rank: 1, name: "Baby Groot",      target: 1,    unit: "trees", tier: 1, art: "groot",       sfx: "groot",    desc: "Bloom your first Mindfulness tree." },
        { id: "zn_2",  cat: "zen",    rank: 2, name: "Mantis",          target: 10,   unit: "trees", tier: 2, art: "mantis",      sfx: "mystic",   desc: "Bloom 10 trees in Mindfulness mode." },
        { id: "zn_3",  cat: "zen",    rank: 3, name: "Wong",            target: 30,   unit: "trees", tier: 3, art: "wong",        sfx: "mystic",   desc: "Bloom 30 trees in Mindfulness mode." },
        { id: "zn_4",  cat: "zen",    rank: 4, name: "Vision",          target: 75,   unit: "trees", tier: 4, art: "vision",      sfx: "cosmic",   desc: "Bloom 75 trees in Mindfulness mode." },
        { id: "zn_5",  cat: "zen",    rank: 5, name: "Ancient One",     target: 200,  unit: "trees", tier: 5, art: "ancientone",  sfx: "mystic",   desc: "Bloom 200 trees for astral stillness." }
    ];

    const TIER_NAMES = {
        1: "INITIATE",
        2: "OPERATIVE",
        3: "AVENGER",
        4: "ELITE",
        5: "LEGENDARY"
    };

    const CAT_NAMES = {
        study: "STUDY TIMER",
        todo: "TO-DO LIST",
        habits: "DAILY HABITS",
        zen: "MINDFULNESS"
    };

    function readJSON(key, fb) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fb;
        } catch (e) { return fb; }
    }

    function writeJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    // ==========================================
    // 3. LIVE METRICS CALCULATION
    // ==========================================
    function computeMetrics() {
        const logs = (typeof historyLog !== "undefined" && Array.isArray(historyLog))
            ? historyLog
            : readJSON("ff_history", []);
        let totalStudyMins = 0;
        for (let i = 0; i < logs.length; i++) {
            if (logs[i]) totalStudyMins += Math.max(0, Number(logs[i].minutes) || 0);
        }
        const studyHours = totalStudyMins / 60;

        let tasks = readJSON("ff_todo_tasks_v1", null);
        if (!Array.isArray(tasks)) {
            const f = readJSON("ff_forest_v1", null);
            tasks = (f && Array.isArray(f.tasks)) ? f.tasks : [];
        }
        const todoDone = tasks.filter((t) => t && t.done).length;

        const hbState = readJSON("ff_habits_v1", {});
        const hbList = (hbState && Array.isArray(hbState.habits)) ? hbState.habits : [];
        let habitCheckins = 0;
        hbList.forEach((h) => {
            if (h && h.history && typeof h.history === "object") {
                Object.values(h.history).forEach((v) => { if (v) habitCheckins++; });
            }
        });

        const zState = readJSON("ff_zen_v1", {});
        let zenTrees = 0;
        if (zState && zState.counts && typeof zState.counts === "object") {
            zenTrees = Object.values(zState.counts).reduce((s, n) => s + (Number(n) || 0), 0);
        }
        if (zenTrees === 0 && zState && Array.isArray(zState.trees)) {
            zenTrees = zState.trees.filter((tr) => tr && tr.status !== "withered").length;
        }

        return { studyHours, totalStudyMins, todoDone, habitCheckins, zenTrees };
    }

    function getCurrentValue(cat, m) {
        if (cat === "study") return m.studyHours;
        if (cat === "todo") return m.todoDone;
        if (cat === "habits") return m.habitCheckins;
        return m.zenTrees;
    }

    function formatVal(val, unit) {
        if (unit === "h") {
            return val < 10 ? `${val.toFixed(1)}h` : `${Math.floor(val)}h`;
        }
        return `${Math.floor(val)}`;
    }

    function evaluateAll() {
        const metrics = computeMetrics();
        const items = BADGES.map((b) => {
            const cur = getCurrentValue(b.cat, metrics);
            const unlocked = cur >= b.target;
            const pct = Math.min(100, Math.round((cur / b.target) * 100));
            return Object.assign({}, b, { cur, unlocked, pct });
        });

        const unlockedCount = items.filter((x) => x.unlocked).length;
        const studyBadges = items.filter((x) => x.cat === "study");
        let currentStudyRank = null;
        let nextStudyRank = studyBadges[0];
        for (let i = 0; i < studyBadges.length; i++) {
            if (studyBadges[i].unlocked) {
                currentStudyRank = studyBadges[i];
                nextStudyRank = studyBadges[i + 1] || null;
            }
        }

        return { metrics, items, unlockedCount, currentStudyRank, nextStudyRank };
    }

    // ==========================================
    // 4. INTERACTIVE 2-FRAME SPRITE ANIMATOR
    // ==========================================
    function triggerHeroAction(containerEl, artFrameEl, item) {
        if (!item) return;
        if (!item.unlocked) {
            playHeroSFX("locked");
            if (containerEl) {
                containerEl.classList.remove("is-shake");
                void containerEl.offsetWidth;
                containerEl.classList.add("is-shake");
                setTimeout(() => containerEl.classList.remove("is-shake"), 320);
            }
            return;
        }

        playHeroSFX(item.sfx);
        if (!artFrameEl) return;

        // Clear any running timers on this sprite so rapid clicks stay snappy
        if (Array.isArray(artFrameEl._animTimers)) {
            artFrameEl._animTimers.forEach((id) => clearTimeout(id));
        }
        artFrameEl._animTimers = [];

        if (containerEl) {
            containerEl.classList.remove("is-acting");
            void containerEl.offsetWidth;
            containerEl.classList.add("is-acting");
        }

        const seq = [1, 0, 1, 0];
        seq.forEach((f, idx) => {
            const tid = setTimeout(() => {
                artFrameEl.innerHTML = getHeroSVG(item.art, f);
                if (idx === seq.length - 1 && containerEl) {
                    containerEl.classList.remove("is-acting");
                }
            }, idx * 170);
            artFrameEl._animTimers.push(tid);
        });
    }

    // ==========================================
    // 5. DEDICATED ACHIEVEMENTS PAGE RENDERER (achievements.html)
    // ==========================================
    const pageRoot = document.getElementById("achievements-page-root");
    let activeCat = "all";
    let selectedBadgeId = null;

    function renderInspector(item) {
        const el = document.getElementById("badges-inspector");
        if (!el || !item) return;
        const unitSuffix = item.unit === "h" ? "h" : ` ${item.unit}`;
        const progressText = item.unlocked
            ? `UNLOCKED • ${formatVal(item.cur, item.unit)} / ${item.target}${unitSuffix}`
            : `LOCKED • ${formatVal(item.cur, item.unit)} / ${item.target}${unitSuffix} (${item.pct}%)`;

        el.innerHTML = `
            <div class="badges-insp-row">
                <button type="button" class="badges-insp-art tier-${item.tier} ${item.unlocked ? "is-unlocked" : "is-locked"}" id="badges-insp-art-btn" data-no-tap-sfx="1" title="${item.unlocked ? "Tap to animate!" : "Locked"}">
                    ${getHeroSVG(item.art, 0)}
                </button>
                <div class="badges-insp-copy">
                    <div class="badges-insp-head">
                        <span class="badges-cat-kicker">${CAT_NAMES[item.cat]} #${item.rank}</span>
                        <span class="badges-tier-tag tier-${item.tier}">${TIER_NAMES[item.tier]}</span>
                    </div>
                    <strong class="badges-insp-name">${item.name}</strong>
                    <p>${item.desc}</p>
                    <div class="badges-insp-foot">
                        <span class="badges-insp-prog">${progressText}</span>
                        ${item.unlocked ? `<button type="button" class="btn-mini badges-play-btn" id="badges-insp-play" data-no-tap-sfx="1">▶ Action &amp; SFX</button>` : ""}
                    </div>
                </div>
            </div>
        `;

        const artBtn = document.getElementById("badges-insp-art-btn");
        const playBtn = document.getElementById("badges-insp-play");
        const runAnim = () => triggerHeroAction(artBtn, artBtn, item);
        artBtn?.addEventListener("click", runAnim);
        playBtn?.addEventListener("click", runAnim);
    }

    function renderAchievementsPage() {
        if (!pageRoot) return;
        const data = evaluateAll();

        const totalPill = document.getElementById("ach-total-pill");
        if (totalPill) totalPill.textContent = `${data.unlockedCount} / ${BADGES.length} UNLOCKED`;

        const stStudy = document.getElementById("ach-stat-study");
        const stTodo = document.getElementById("ach-stat-todo");
        const stHabits = document.getElementById("ach-stat-habits");
        const stZen = document.getElementById("ach-stat-zen");
        if (stStudy) stStudy.textContent = formatVal(data.metrics.studyHours, "h");
        if (stTodo) stTodo.textContent = String(data.metrics.todoDone);
        if (stHabits) stHabits.textContent = String(data.metrics.habitCheckins);
        if (stZen) stZen.textContent = String(data.metrics.zenTrees);

        const hero = document.getElementById("badges-hero-banner");
        if (hero) {
            const rankBadge = data.currentStudyRank;
            const nextBadge = data.nextStudyRank;
            const rankTitle = rankBadge ? `RANK ${rankBadge.rank} • ${rankBadge.name.toUpperCase()}` : "RECRUIT • 0H LOGGED";
            const artKey = rankBadge ? rankBadge.art : "hawkeye";
            const tierNum = rankBadge ? rankBadge.tier : 1;
            const nextLine = nextBadge
                ? `Next Study Rank: ${nextBadge.name} (${formatVal(data.metrics.studyHours, "h")} / ${nextBadge.target}h)`
                : "ALL 15 STUDY RANKS MASTERED!";
            const barPct = nextBadge
                ? Math.min(100, Math.round((data.metrics.studyHours / nextBadge.target) * 100))
                : 100;

            hero.innerHTML = `
                <button type="button" class="badges-hero-emblem tier-${tierNum} ${rankBadge ? "is-unlocked" : "is-locked"}" id="badges-hero-emblem" data-no-tap-sfx="1" title="${rankBadge ? "Tap to animate!" : "Log 1h to unlock Hawkeye"}">
                    ${getHeroSVG(artKey, 0)}
                </button>
                <div class="badges-hero-info">
                    <div class="badges-hero-top">
                        <span class="badges-hero-rank">${rankTitle}</span>
                        <span class="garden-stage-tag">${barPct}%</span>
                    </div>
                    <span class="badges-hero-sub">${nextLine}</span>
                    <div class="badges-hero-track">
                        <div class="badges-hero-fill" style="width:${barPct}%"></div>
                    </div>
                </div>
            `;

            if (rankBadge) {
                const emb = document.getElementById("badges-hero-emblem");
                emb?.addEventListener("click", () => triggerHeroAction(emb, emb, rankBadge));
            }
        }

        document.querySelectorAll(".badges-cat-btn").forEach((b) => {
            const isAct = b.getAttribute("data-badge-cat") === activeCat;
            b.classList.toggle("active", isAct);
            b.setAttribute("aria-selected", String(isAct));
        });

        const grid = document.getElementById("badges-grid");
        if (!grid) return;
        const visible = activeCat === "all" ? data.items : data.items.filter((x) => x.cat === activeCat);
        grid.innerHTML = "";

        visible.forEach((item) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.setAttribute("data-no-tap-sfx", "1");
            btn.className = `badge-card tier-${item.tier} ${item.unlocked ? "is-unlocked" : "is-locked"} ${selectedBadgeId === item.id ? "is-selected" : ""}`;
            const reqLbl = item.unit === "h" ? `${item.target}h` : `${item.target}`;
            btn.innerHTML = `
                ${item.unlocked && item.tier === 5 ? `<span class="badge-sheen" aria-hidden="true"></span><span class="badge-star-a" aria-hidden="true">✦</span><span class="badge-star-b" aria-hidden="true">✦</span>` : ""}
                <span class="badge-rank-num">#${item.rank}</span>
                <div class="badge-art-frame">${getHeroSVG(item.art, 0)}</div>
                <span class="badge-card-name">${item.name}</span>
                <span class="badge-card-req">${reqLbl}</span>
                <div class="badge-mini-bar"><div class="badge-mini-fill" style="width:${item.pct}%"></div></div>
            `;
            btn.addEventListener("click", () => {
                selectedBadgeId = item.id;
                grid.querySelectorAll(".badge-card").forEach((c) => c.classList.remove("is-selected"));
                btn.classList.add("is-selected");
                const frameEl = btn.querySelector(".badge-art-frame");
                triggerHeroAction(btn, frameEl, item);
                renderInspector(item);
            });
            grid.appendChild(btn);
        });

        const inspTarget = visible.find((x) => x.id === selectedBadgeId) || visible.find((x) => x.unlocked) || visible[0];
        if (inspTarget) {
            selectedBadgeId = inspTarget.id;
            renderInspector(inspTarget);
        }
    }

    if (pageRoot) {
        document.querySelectorAll(".badges-cat-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeCat = btn.getAttribute("data-badge-cat") || "all";
                selectedBadgeId = null;
                renderAchievementsPage();
            });
        });
    }

    // ==========================================
    // 6. HOME PILL SYNC & POST-SESSION UNLOCK BANNER
    // ==========================================
    function syncBadgeTriggerAndUnlocks(allowUnlockNotice) {
        const data = evaluateAll();
        const triggerEl = document.getElementById("btn-open-badges");
        if (triggerEl) {
            triggerEl.textContent = data.currentStudyRank
                ? `🏆 ${data.currentStudyRank.name} (${data.unlockedCount}/30)`
                : `🏆 Badges (${data.unlockedCount}/30)`;
        }

        const currentIds = data.items.filter((x) => x.unlocked).map((x) => x.id);
        const storedRaw = localStorage.getItem(STORAGE_UNLOCKED_KEY);
        if (!storedRaw) {
            writeJSON(STORAGE_UNLOCKED_KEY, currentIds);
            return;
        }

        const prevIds = readJSON(STORAGE_UNLOCKED_KEY, []);
        const prevSet = new Set(Array.isArray(prevIds) ? prevIds : []);
        const newlyUnlocked = data.items.filter((x) => x.unlocked && !prevSet.has(x.id));

        if (newlyUnlocked.length > 0) {
            writeJSON(STORAGE_UNLOCKED_KEY, currentIds);
            if (allowUnlockNotice && !document.body.classList.contains("timer-running")) {
                const top = newlyUnlocked[newlyUnlocked.length - 1];
                const banner = document.getElementById("quote-banner");
                const qText = document.getElementById("quote-text");
                const qAuth = document.getElementById("quote-author");
                if (banner && qText && qAuth) {
                    const tag = banner.querySelector(".quote-tag");
                    if (tag) tag.textContent = `HERO UNLOCKED • ${TIER_NAMES[top.tier]}`;
                    qText.textContent = `🏆 ${top.name} — ${top.desc}`;
                    qAuth.textContent = `${data.unlockedCount} of 30 Avengers collected. Open Achievements to interact!`;
                    banner.classList.remove("hidden");
                }
            }
        }
    }

    if (typeof window.FocusFlowRefreshToday === "function") {
        const origRefresh = window.FocusFlowRefreshToday;
        window.FocusFlowRefreshToday = function () {
            origRefresh.apply(this, arguments);
            syncBadgeTriggerAndUnlocks(true);
            if (pageRoot) renderAchievementsPage();
        };
    }

    if (window.FocusFlowCloud && typeof window.FocusFlowCloud.onSynced === "function") {
        window.FocusFlowCloud.onSynced(() => {
            syncBadgeTriggerAndUnlocks(false);
            if (pageRoot) renderAchievementsPage();
        });
    }

    if (pageRoot) renderAchievementsPage();
    syncBadgeTriggerAndUnlocks(false);

    window.FocusFlowBadges = {
        refresh: () => {
            syncBadgeTriggerAndUnlocks(true);
            if (pageRoot) renderAchievementsPage();
        },
        evaluate: evaluateAll
    };
})();
