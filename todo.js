// ==========================================
// FOCUSFLOW TO-DO STUDIO & RETRO FOCUS GARDEN
// 5 Selectable Plants • Daily Auto-Reset Habits • 10-Stage Achievements
// Swipe Gestures • Micro-Animations • Synthesized Web Audio
// ==========================================
(function () {
    if (!document.getElementById("todo-garden-hero")) return;

    const PLANTS = [
        { id: "clover", name: "Sage Clover",   short: "Clover", target: 100, leaf: "#6b9c78", accent: "#a8d5b0", pot: "#b36e54" },
        { id: "bonsai", name: "Mocha Bonsai",  short: "Bonsai", target: 140, leaf: "#5c8c69", accent: "#8cb895", pot: "#73584c" },
        { id: "sakura", name: "Sakura Sprig",  short: "Sakura", target: 180, leaf: "#e098ad", accent: "#f7cbd7", pot: "#856a66" },
        { id: "pine",   name: "Alpine Pine",   short: "Pine",   target: 220, leaf: "#48786d", accent: "#7fb3a6", pot: "#635a52" },
        { id: "lotus",  name: "Moonlit Lotus", short: "Lotus",  target: 260, leaf: "#9ebce0", accent: "#e8effa", pot: "#475c73" }
    ];

    const ACHIEVEMENT_STAGES = [
        { id: "s01", num: "01", days: 7,   title: "Beginner",         desc: "First full week intact" },
        { id: "s02", num: "02", days: 14,  title: "Intermediate",     desc: "Two-week rhythm locked" },
        { id: "s03", num: "03", days: 21,  title: "Habit Former",     desc: "21-day neural milestone" },
        { id: "s04", num: "04", days: 30,  title: "Monthly Keeper",   desc: "One complete month" },
        { id: "s05", num: "05", days: 60,  title: "Steady Scholar",   desc: "Two months consistent" },
        { id: "s06", num: "06", days: 90,  title: "Quarter Master",   desc: "Full 3-month season" },
        { id: "s07", num: "07", days: 150, title: "Iron Discipline",  desc: "Five months unbroken" },
        { id: "s08", num: "08", days: 210, title: "Unshakable",       desc: "Seven months strong" },
        { id: "s09", num: "09", days: 300, title: "Grand Architect",  desc: "Ten months of mastery" },
        { id: "s10", num: "10", days: 365, title: "Year-Long Legend", desc: "Full 365-day year" }
    ];

    const TIER_ORDER = ["easy", "med", "hard"];
    const TIERS = {
        easy: { label: "EASY", xp: 15, growth: 15 },
        med:  { label: "MED",  xp: 30, growth: 30 },
        hard: { label: "HARD", xp: 60, growth: 60 }
    };

    const STAGE_NAMES = ["Seed", "Sprout", "Bud", "Full Bloom"];

    // Safe Helpers
    function readJSON(key, fb) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fb;
        } catch (e) { return fb; }
    }

    function writeJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function dateKey(dateObj) {
        if (typeof getLocalDateKey === "function") return getLocalDateKey(dateObj);
        const d = dateObj ? new Date(dateObj) : new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
    }

    function yesterdayKey() {
        const d = new Date();
        d.setDate(d.getDate() - 1);
        return dateKey(d);
    }

    function esc(str) {
        if (typeof escapeHTML === "function") return escapeHTML(str);
        return String(str || "")
            .replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function xpForNext(level) {
        return 100 + (Math.max(1, level) - 1) * 50;
    }

    function getAvailableLabels() {
        if (typeof sessionLabels !== "undefined" && Array.isArray(sessionLabels) && sessionLabels.length) return sessionLabels;
        return readJSON("ff_custom_labels", ["Study", "Coding", "Reading", "Work", "General"]);
    }

    function getLblColor(lbl) {
        if (typeof window.getLabelColor === "function") return window.getLabelColor(lbl);
        return "#5f7a6a";
    }

    function isSoundEnabled() {
        if (typeof settings !== "undefined" && settings) return Boolean(settings.sound);
        const s = readJSON("ff_settings", { sound: true });
        return s.sound !== false;
    }

    // ==========================================
    // SYNTHESIZED WEB AUDIO (ZERO-LAG MICRO SOUNDS)
    // ==========================================
    let todoAudioCtx = null;
    function getCtx() {
        if (!isSoundEnabled()) return null;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!todoAudioCtx) todoAudioCtx = new AC();
        if (todoAudioCtx.state === "suspended") todoAudioCtx.resume().catch(() => {});
        return todoAudioCtx;
    }

    function playSFX(kind) {
        const ctx = getCtx();
        if (!ctx) return;
        const now = ctx.currentTime;

        function tone(freq, offset, dur, wave, gainPeak) {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = wave || "sine";
            osc.frequency.setValueAtTime(freq, now + offset);
            g.gain.setValueAtTime(0.0001, now + offset);
            g.gain.exponentialRampToValueAtTime(gainPeak || 0.11, now + offset + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(now + offset);
            osc.stop(now + offset + dur + 0.04);
        }

        if (kind === "click") {
            tone(520, 0, 0.055, "triangle", 0.045);
        } else if (kind === "check") {
            tone(587.33, 0, 0.11, "triangle", 0.11);
            tone(880.00, 0.055, 0.18, "sine", 0.10);
        } else if (kind === "uncheck") {
            tone(340, 0, 0.10, "sine", 0.065);
        } else if (kind === "delete") {
            tone(280, 0, 0.08, "triangle", 0.06);
            tone(210, 0.05, 0.10, "sine", 0.05);
        } else if (kind === "perfect") {
            tone(523.25, 0.00, 0.24, "triangle", 0.13);
            tone(659.25, 0.11, 0.26, "triangle", 0.13);
            tone(783.99, 0.22, 0.42, "sine", 0.15);
        } else if (kind === "unlock") {
            [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
                tone(f, i * 0.09, i === 3 ? 0.55 : 0.22, "triangle", 0.14);
            });
        }
    }

    // ==========================================
    // STATE INITIALIZATION & MIDNIGHT AUTO-RESET
    // ==========================================
    let state = Object.assign({
        level: 1,
        xp: 0,
        plantIdx: 0,
        growth: 0,
        plantGrowth: { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 },
        collection: { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 },
        selectedTier: "med",
        items: [],         // One-time tasks
        habits: [],        // Daily auto-resetting habits
        lastHabitDate: "",
        perfectStreak: 0,
        bestStreak: 0,
        lastPerfectDate: "",
        prevPerfectDate: "",
        prevPerfectStreak: 0,
        unlockedStages: {} // { s01: "2026-12-27", ... }
    }, readJSON("ff_garden_v1", {}));

    // Normalize & migrate safely
    if (!state.collection || typeof state.collection !== "object") {
        state.collection = { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 };
    }
    if (!state.plantGrowth || typeof state.plantGrowth !== "object") {
        state.plantGrowth = { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 };
    }
    if (!Array.isArray(state.items)) state.items = [];
    if (!Array.isArray(state.habits)) state.habits = [];
    if (!state.unlockedStages || typeof state.unlockedStages !== "object") state.unlockedStages = {};
    if (!TIERS[state.selectedTier]) state.selectedTier = "med";

    state.plantIdx = ((Number(state.plantIdx) || 0) % PLANTS.length + PLANTS.length) % PLANTS.length;
    const initPlant = PLANTS[state.plantIdx];
    // Sync active plantGrowth with stopwatch.js watered growth if higher
    const syncedGrowth = Math.max(Number(state.growth) || 0, Number(state.plantGrowth[initPlant.id]) || 0);
    state.growth = syncedGrowth;
    state.plantGrowth[initPlant.id] = syncedGrowth;

    // UI transient state
    let activeTab = "habits"; // habits | tasks
    let activeLabelFilter = "ALL";
    let activeStatusFilter = "all"; // all | active | done
    let undoPayload = null;
    let undoTimer = null;
    let celebTimer = null;

    function saveState() {
        const activePlant = PLANTS[state.plantIdx];
        state.growth = Number(state.plantGrowth[activePlant.id]) || 0;
        writeJSON("ff_garden_v1", state);
    }

    function runMidnightHabitReset() {
        const today = dateKey();
        const yest = yesterdayKey();

        // If streak was broken (neither today nor yesterday was a perfect day), reset current streak only
        if (state.lastPerfectDate && state.lastPerfectDate !== today && state.lastPerfectDate !== yest) {
            state.perfectStreak = 0;
        }

        if (state.lastHabitDate !== today) {
            state.habits.forEach((h) => {
                // If individual habit wasn't completed yesterday, reset its mini streak
                if (h.lastDoneDate && h.lastDoneDate !== yest && h.lastDoneDate !== today) {
                    h.streak = 0;
                }
                h.doneToday = false;
            });
            state.lastHabitDate = today;
            saveState();
        }
    }

    runMidnightHabitReset();

    // ==========================================
    // PLANT SVG BUILDER & MICRO-ANIMATIONS
    // ==========================================
    function getStageIndex(growth, target) {
        const pct = (growth / Math.max(1, target)) * 100;
        if (pct >= 85) return 3;
        if (pct >= 55) return 2;
        if (pct >= 25) return 1;
        return 0;
    }

    function buildPlantSVG(plant, stageIdx) {
        const pot = plant.pot, leaf = plant.leaf, acc = plant.accent;
        const base = plant.id === "lotus"
            ? `<ellipse cx="32" cy="52" rx="20" ry="6" fill="${pot}" stroke="#1c242b" stroke-width="1.8"/>
               <ellipse cx="32" cy="51" rx="15" ry="3.5" fill="#6b8ba8" opacity="0.78"/>`
            : `<path d="M18 44 L46 44 L42 58 L22 58 Z" fill="${pot}" stroke="#1f1c18" stroke-width="1.8"/>
               <rect x="16" y="40" width="32" height="5" rx="2" fill="${pot}" stroke="#1f1c18" stroke-width="1.8"/>`;

        let foliage = "";
        if (stageIdx === 0) {
            foliage = `<ellipse cx="32" cy="40" rx="5" ry="3.5" fill="#c9a87c" stroke="#241e18" stroke-width="1.5"/>
                       <path d="M32 37 Q34 33 36 34" fill="none" stroke="${leaf}" stroke-width="2" stroke-linecap="round"/>`;
        } else if (stageIdx === 1) {
            foliage = `<path d="M32 41 L32 29" stroke="#4f7556" stroke-width="2.4" stroke-linecap="round"/>
                       <ellipse cx="26" cy="29" rx="5.5" ry="3" transform="rotate(-24 26 29)" fill="${leaf}" stroke="#1f2922" stroke-width="1.4"/>
                       <ellipse cx="38" cy="29" rx="5.5" ry="3" transform="rotate(24 38 29)" fill="${acc}" stroke="#1f2922" stroke-width="1.4"/>`;
        } else if (plant.id === "clover") {
            const r = stageIdx === 3 ? 6.8 : 5.4;
            foliage = `<path d="M32 41 Q30 31 32 21" fill="none" stroke="#4c7a57" stroke-width="2.5" stroke-linecap="round"/>
                       <circle cx="26" cy="21" r="${r}" fill="${leaf}" stroke="#1f2b22" stroke-width="1.4"/>
                       <circle cx="38" cy="21" r="${r}" fill="${leaf}" stroke="#1f2b22" stroke-width="1.4"/>
                       <circle cx="32" cy="14" r="${r}" fill="${acc}" stroke="#1f2b22" stroke-width="1.4"/>
                       ${stageIdx === 3 ? `<circle cx="32" cy="20" r="2.2" fill="#f7f3d4"/>` : ""}`;
        } else if (plant.id === "bonsai") {
            foliage = `<path d="M32 41 C27 35 38 28 31 20" fill="none" stroke="#5e4638" stroke-width="4.2" stroke-linecap="round"/>
                       <path d="M33 30 L42 26" stroke="#5e4638" stroke-width="2.6" stroke-linecap="round"/>
                       <ellipse cx="29" cy="17" rx="${stageIdx === 3 ? 13 : 10}" ry="6.5" fill="${leaf}" stroke="#1e2920" stroke-width="1.5"/>
                       <ellipse cx="42" cy="24" rx="${stageIdx === 3 ? 9 : 7}" ry="4.8" fill="${acc}" stroke="#1e2920" stroke-width="1.4"/>`;
        } else if (plant.id === "sakura") {
            foliage = `<path d="M30 41 Q31 28 24 18 M30 30 Q38 24 44 19" fill="none" stroke="#634843" stroke-width="2.8" stroke-linecap="round"/>
                       <circle cx="24" cy="17" r="${stageIdx === 3 ? 5.5 : 4}" fill="${leaf}" stroke="#3b232a" stroke-width="1.3"/>
                       <circle cx="34" cy="14" r="${stageIdx === 3 ? 5 : 3.5}" fill="${acc}" stroke="#3b232a" stroke-width="1.3"/>
                       <circle cx="43" cy="19" r="${stageIdx === 3 ? 5.2 : 3.8}" fill="${leaf}" stroke="#3b232a" stroke-width="1.3"/>
                       ${stageIdx === 3 ? `<circle cx="29" cy="23" r="4" fill="${acc}" stroke="#3b232a" stroke-width="1.2"/>` : ""}`;
        } else if (plant.id === "pine") {
            foliage = `<rect x="30" y="34" width="4" height="8" fill="#5c4738"/>
                       <polygon points="32,19 18,36 46,36" fill="${leaf}" stroke="#182622" stroke-width="1.5"/>
                       <polygon points="32,12 21,27 43,27" fill="${acc}" stroke="#182622" stroke-width="1.5"/>
                       ${stageIdx === 3 ? `<polygon points="32,6 24,18 40,18" fill="${leaf}" stroke="#182622" stroke-width="1.4"/>` : ""}`;
        } else {
            foliage = `<ellipse cx="32" cy="46" rx="14" ry="4" fill="#467363" stroke="#182622" stroke-width="1.4"/>
                       <path d="M32 45 C22 40 20 26 26 22 C29 28 31 36 32 45 Z" fill="${leaf}" stroke="#233245" stroke-width="1.4"/>
                       <path d="M32 45 C42 40 44 26 38 22 C35 28 33 36 32 45 Z" fill="${leaf}" stroke="#233245" stroke-width="1.4"/>
                       <path d="M32 44 C27 34 27 20 32 14 C37 20 37 34 32 44 Z" fill="${acc}" stroke="#233245" stroke-width="1.5"/>
                       ${stageIdx === 3 ? `<circle cx="32" cy="26" r="2.8" fill="#ffe699"/>` : ""}`;
        }

        return `<svg viewBox="0 0 64 64" width="84" height="84" aria-hidden="true">${base}${foliage}</svg>`;
    }

    function pulsePlantAnimation() {
        const wrap = document.getElementById("td-plant-wrap");
        const dropLayer = document.getElementById("td-droplet-layer");
        if (wrap) {
            wrap.classList.remove("is-pulsing");
            void wrap.offsetWidth;
            wrap.classList.add("is-pulsing");
        }
        if (dropLayer) {
            for (let i = 0; i < 4; i++) {
                const d = document.createElement("span");
                d.className = "td-droplet";
                d.style.left = `${24 + i * 16}%`;
                d.style.animationDelay = `${i * 70}ms`;
                dropLayer.appendChild(d);
                setTimeout(() => d.remove(), 750);
            }
        }
    }

    function spawnFloatingXP(anchorEl, text) {
        if (!anchorEl) return;
        const rect = anchorEl.getBoundingClientRect();
        const fx = document.createElement("span");
        fx.className = "td-float-xp";
        fx.textContent = text;
        fx.style.left = `${Math.min(window.innerWidth - 80, rect.left + 32)}px`;
        fx.style.top = `${Math.max(24, rect.top)}px`;
        document.body.appendChild(fx);
        setTimeout(() => fx.remove(), 900);

        // 6-dot pixel burst around checkbox
        for (let i = 0; i < 6; i++) {
            const dot = document.createElement("span");
            dot.className = "td-burst-dot";
            const ang = (Math.PI * 2 * i) / 6;
            dot.style.left = `${rect.left + 16}px`;
            dot.style.top = `${rect.top + rect.height / 2}px`;
            dot.style.setProperty("--bx", `${Math.round(Math.cos(ang) * 24)}px`);
            dot.style.setProperty("--by", `${Math.round(Math.sin(ang) * 24)}px`);
            document.body.appendChild(dot);
            setTimeout(() => dot.remove(), 520);
        }
    }

    function showBanner(tag, message) {
        const banner = document.getElementById("todo-celebration-banner");
        const tagEl = document.getElementById("todo-celeb-tag");
        const txtEl = document.getElementById("todo-celeb-text");
        if (!banner || !tagEl || !txtEl) return;
        tagEl.textContent = tag;
        txtEl.textContent = message;
        banner.classList.remove("hidden");
        clearTimeout(celebTimer);
        celebTimer = setTimeout(() => banner.classList.add("hidden"), 5500);
    }

    // ==========================================
    // XP, PLANT GROWTH & 10-STAGE ACHIEVEMENT LOGIC
    // ==========================================
    function addProgress(addXp, addGrowth) {
        state.xp = Math.max(0, (Number(state.xp) || 0) + addXp);
        let activePlant = PLANTS[state.plantIdx];
        let g = (Number(state.plantGrowth[activePlant.id]) || 0) + addGrowth;

        let leveledUp = false;
        while (state.xp >= xpForNext(state.level)) {
            state.xp -= xpForNext(state.level);
            state.level += 1;
            leveledUp = true;
        }

        let bloomedName = null;
        while (g >= activePlant.target) {
            g -= activePlant.target;
            state.plantGrowth[activePlant.id] = g;
            state.collection[activePlant.id] = (Number(state.collection[activePlant.id]) || 0) + 1;
            bloomedName = activePlant.name;
            state.plantIdx = (state.plantIdx + 1) % PLANTS.length;
            activePlant = PLANTS[state.plantIdx];
            g = Number(state.plantGrowth[activePlant.id]) || 0;
        }
        state.plantGrowth[activePlant.id] = g;

        pulsePlantAnimation();
        saveState();

        if (bloomedName) {
            playSFX("unlock");
            showBanner("BLOOMED!", `${bloomedName} reached full bloom! Now growing ${activePlant.name}.`);
        } else if (leveledUp) {
            playSFX("unlock");
            showBanner("LEVEL UP", `Focus Garden reached LVL ${state.level}!`);
        }
    }

    function revertProgress(subXp, subGrowth) {
        state.xp = Math.max(0, (Number(state.xp) || 0) - subXp);
        const activePlant = PLANTS[state.plantIdx];
        state.plantGrowth[activePlant.id] = Math.max(0, (Number(state.plantGrowth[activePlant.id]) || 0) - subGrowth);
        saveState();
    }

    function evaluatePerfectDayStreak() {
        const today = dateKey();
        const yest = yesterdayKey();
        const totalHabits = state.habits.length;
        const doneHabits = state.habits.filter((h) => h.doneToday).length;
        const allDone = totalHabits > 0 && doneHabits === totalHabits;

        if (allDone && state.lastPerfectDate !== today) {
            // Award today's +1 Perfect Day Streak
            state.prevPerfectDate = state.lastPerfectDate;
            state.prevPerfectStreak = state.perfectStreak;

            if (state.lastPerfectDate === yest) {
                state.perfectStreak = (Number(state.perfectStreak) || 0) + 1;
            } else {
                state.perfectStreak = 1;
            }
            state.lastPerfectDate = today;
            if (state.perfectStreak > (Number(state.bestStreak) || 0)) {
                state.bestStreak = state.perfectStreak;
            }

            // Pulse streak display
            const curEl = document.getElementById("td-current-streak");
            if (curEl) {
                curEl.classList.remove("is-flipping");
                void curEl.offsetWidth;
                curEl.classList.add("is-flipping");
            }

            // Check newly unlocked 10-stage achievements
            let newlyUnlocked = null;
            ACHIEVEMENT_STAGES.forEach((st) => {
                if (state.perfectStreak >= st.days && !state.unlockedStages[st.id]) {
                    state.unlockedStages[st.id] = today;
                    newlyUnlocked = st;
                }
            });

            saveState();
            if (newlyUnlocked) {
                playSFX("unlock");
                showBanner(`STAGE ${newlyUnlocked.num} UNLOCKED`, `${newlyUnlocked.title} (${newlyUnlocked.days}-Day Perfect Streak)!`);
            } else {
                playSFX("perfect");
                showBanner("PERFECT DAY!", `All ${totalHabits} daily habits complete — Streak is now ${state.perfectStreak}d!`);
            }
        } else if (!allDone && state.lastPerfectDate === today) {
            // Anti-spam revert if user unchecked a habit on the same day
            state.perfectStreak = Math.max(0, Number(state.prevPerfectStreak) || 0);
            state.lastPerfectDate = state.prevPerfectDate || "";
            saveState();
        }
    }

    // ==========================================
    // RENDERING: GARDEN, ACHIEVEMENTS, FILTERS & LIST
    // ==========================================
    function renderGardenHero() {
        const plant = PLANTS[state.plantIdx];
        const growth = Number(state.plantGrowth[plant.id]) || 0;
        const stageIdx = getStageIndex(growth, plant.target);
        const xpNeed = xpForNext(state.level);
        const totalBloomed = Object.values(state.collection).reduce((s, n) => s + (Number(n) || 0), 0);

        document.getElementById("td-level-badge").textContent = `LVL ${state.level}`;
        document.getElementById("td-total-bloomed").textContent = `${totalBloomed} BLOOMED`;
        document.getElementById("td-plant-name").textContent = plant.name;
        document.getElementById("td-plant-stage").textContent = STAGE_NAMES[stageIdx];
        document.getElementById("td-plant-svg").innerHTML = buildPlantSVG(plant, stageIdx);
        document.getElementById("td-growth-text").textContent = `${growth} / ${plant.target}`;
        document.getElementById("td-growth-fill").style.width = `${Math.min(100, Math.round((growth / plant.target) * 100))}%`;
        document.getElementById("td-xp-text").textContent = `${state.xp} / ${xpNeed}`;
        document.getElementById("td-xp-fill").style.width = `${Math.min(100, Math.round((state.xp / xpNeed) * 100))}%`;

        const shelfEl = document.getElementById("td-plant-shelf");
        if (shelfEl) {
            shelfEl.innerHTML = "";
            PLANTS.forEach((p, idx) => {
                const count = Number(state.collection[p.id]) || 0;
                const isActive = idx === state.plantIdx;
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = `garden-shelf-chip ${isActive ? "is-growing" : ""}`;
                btn.title = `Grow ${p.name} (${count} bloomed)`;
                btn.innerHTML = `
                    <span class="shelf-dot" style="background:${p.leaf}"></span>
                    <span class="shelf-name">${p.short}</span>
                    <span class="shelf-count">×${count}</span>
                `;
                btn.addEventListener("click", () => {
                    if (state.plantIdx === idx) return;
                    playSFX("click");
                    state.plantIdx = idx;
                    saveState();
                    renderGardenHero();
                });
                shelfEl.appendChild(btn);
            });
        }
    }

    function renderStreakAndAchievements() {
        const cur = Number(state.perfectStreak) || 0;
        const best = Math.max(cur, Number(state.bestStreak) || 0);
        const today = dateKey();
        const isPerfectToday = state.lastPerfectDate === today && state.habits.length > 0 && state.habits.every((h) => h.doneToday);

        document.getElementById("td-current-streak").textContent = `${cur}d`;
        document.getElementById("td-best-streak").textContent = `${best}d`;

        const badge = document.getElementById("td-today-perfect-badge");
        if (badge) {
            badge.textContent = isPerfectToday ? "PERFECT TODAY ✓" : "IN PROGRESS";
            badge.classList.toggle("is-perfect", isPerfectToday);
        }

        // Next stage calculation
        const nextStage = ACHIEVEMENT_STAGES.find((s) => cur < s.days) || ACHIEVEMENT_STAGES[ACHIEVEMENT_STAGES.length - 1];
        const prevDays = ACHIEVEMENT_STAGES.reduce((acc, s) => (s.days < nextStage.days ? s.days : acc), 0);
        const pct = cur >= 365 ? 100 : Math.min(100, Math.max(0, Math.round(((cur - prevDays) / Math.max(1, nextStage.days - prevDays)) * 100)));

        document.getElementById("td-next-stage-name").textContent = cur >= 365
            ? "ALL 10 STAGES COMPLETE!"
            : `NEXT: ${nextStage.title.toUpperCase()} (${nextStage.days}d)`;
        document.getElementById("td-next-stage-rem").textContent = cur >= 365 ? "365d+" : `${Math.max(0, nextStage.days - cur)}d left`;
        document.getElementById("td-next-stage-fill").style.width = `${pct}%`;

        // 10-Stage Trophy Grid
        const grid = document.getElementById("td-achievements-grid");
        const unlockedCount = ACHIEVEMENT_STAGES.filter((s) => Boolean(state.unlockedStages[s.id])).length;
        document.getElementById("td-ach-count").textContent = `${unlockedCount} / 10`;

        if (grid) {
            grid.innerHTML = ACHIEVEMENT_STAGES.map((st) => {
                const earnedDate = state.unlockedStages[st.id];
                const unlocked = Boolean(earnedDate);
                return `
                    <div class="ach-tile ${unlocked ? "is-unlocked" : "is-locked"}" title="${st.desc}">
                        <div class="ach-top">
                            <span class="ach-num">${st.num}</span>
                            <span class="ach-days">${st.days}d</span>
                        </div>
                        <strong class="ach-title">${st.title}</strong>
                        <span class="ach-sub">${unlocked ? `Earned ${earnedDate}` : st.desc}</span>
                    </div>
                `;
            }).join("");
        }
    }

    function populateLabelSelectors() {
        const labels = getAvailableLabels();
        const selectEl = document.getElementById("td-input-label");
        if (selectEl) {
            const prev = selectEl.value;
            selectEl.innerHTML = `<option value="">No Subject Tag</option>` + labels.map((l) =>
                `<option value="${esc(l)}">${esc(l)}</option>`
            ).join("");
            if (labels.includes(prev)) selectEl.value = prev;
        }

        const filterWrap = document.getElementById("td-label-filters");
        if (filterWrap) {
            const allLabels = ["ALL", ...labels];
            if (!allLabels.includes(activeLabelFilter)) activeLabelFilter = "ALL";
            filterWrap.innerHTML = "";
            allLabels.forEach((lbl) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = `todo-mini-filter ${activeLabelFilter === lbl ? "active" : ""}`;
                btn.textContent = lbl === "ALL" ? "All Subjects" : lbl;
                btn.addEventListener("click", () => {
                    playSFX("click");
                    activeLabelFilter = lbl;
                    populateLabelSelectors();
                    renderList();
                });
                filterWrap.appendChild(btn);
            });
        }
    }

    function updateTabsAndProgress() {
        const hDone = state.habits.filter((h) => h.doneToday).length;
        const hTot = state.habits.length;
        const tDone = state.items.filter((t) => t.done).length;
        const tTot = state.items.length;

        document.getElementById("tab-count-habits").textContent = `${hDone}/${hTot}`;
        document.getElementById("tab-count-tasks").textContent = `${tDone}/${tTot}`;

        document.querySelectorAll(".todo-main-tab").forEach((b) => {
            const isAct = b.getAttribute("data-todo-tab") === activeTab;
            b.classList.toggle("active", isAct);
            b.setAttribute("aria-selected", String(isAct));
        });

        const titleInp = document.getElementById("td-input-title");
        if (titleInp) {
            titleInp.placeholder = activeTab === "habits"
                ? "Add a daily habit (auto-resets every morning)..."
                : "Add a study task for today...";
        }

        const tierBtn = document.getElementById("btn-td-tier");
        if (tierBtn) {
            tierBtn.textContent = TIERS[state.selectedTier].label;
            tierBtn.className = `garden-tier-btn tier-${state.selectedTier}`;
        }

        const clearBtn = document.getElementById("btn-clear-completed");
        if (clearBtn) {
            clearBtn.classList.toggle("hidden", activeTab !== "tasks" || tDone === 0);
        }

        const curDone = activeTab === "habits" ? hDone : tDone;
        const curTot = activeTab === "habits" ? hTot : tTot;
        const pct = curTot === 0 ? 0 : Math.round((curDone / curTot) * 100);
        document.getElementById("td-daily-prog-label").textContent = activeTab === "habits" ? "DAILY HABITS PROGRESS" : "TODAY'S TASKS PROGRESS";
        document.getElementById("td-daily-prog-count").textContent = `${curDone} / ${curTot} done`;
        document.getElementById("td-daily-prog-fill").style.width = `${pct}%`;
    }

    // ==========================================
    // ACTIONS: TOGGLE, DELETE + UNDO, FOCUS LAUNCH
    // ==========================================
    function toggleItemCompletion(item, isHabit, anchorEl) {
        const tierInfo = TIERS[item.tier] || TIERS.med;
        const today = dateKey();

        if (isHabit) {
            const nextDone = !item.doneToday;
            item.doneToday = nextDone;
            if (nextDone) {
                item.prevStreak = Number(item.streak) || 0;
                item.prevLastDoneDate = item.lastDoneDate || "";
                item.streak = item.lastDoneDate === yesterdayKey() ? item.prevStreak + 1 : 1;
                item.lastDoneDate = today;
                playSFX("check");
                spawnFloatingXP(anchorEl, `+${tierInfo.xp} XP`);
                addProgress(tierInfo.xp, tierInfo.growth);
            } else {
                item.streak = Math.max(0, Number(item.prevStreak) || 0);
                item.lastDoneDate = item.prevLastDoneDate || "";
                playSFX("uncheck");
                revertProgress(tierInfo.xp, tierInfo.growth);
            }
            evaluatePerfectDayStreak();
        } else {
            const nextDone = !item.done;
            item.done = nextDone;
            if (nextDone) {
                playSFX("check");
                spawnFloatingXP(anchorEl, `+${tierInfo.xp} XP`);
                addProgress(tierInfo.xp, tierInfo.growth);
            } else {
                playSFX("uncheck");
                revertProgress(tierInfo.xp, tierInfo.growth);
            }
        }

        saveState();
        renderAll();
    }

    function deleteItemWithUndo(item, isHabit) {
        playSFX("delete");
        const arr = isHabit ? state.habits : state.items;
        const idx = arr.findIndex((x) => x.id === item.id);
        if (idx === -1) return;

        const removed = arr.splice(idx, 1)[0];
        undoPayload = { item: removed, isHabit, idx };

        if (isHabit) evaluatePerfectDayStreak();
        saveState();
        renderAll();

        const toast = document.getElementById("td-undo-toast");
        const msg = document.getElementById("td-undo-msg");
        if (toast && msg) {
            msg.textContent = `Deleted "${removed.title.slice(0, 26)}"`;
            toast.classList.remove("hidden");
            clearTimeout(undoTimer);
            undoTimer = setTimeout(() => {
                toast.classList.add("hidden");
                undoPayload = null;
            }, 3800);
        }
    }

    function launchFocusForItem(item) {
        playSFX("click");
        if (window.FocusFlowEngine && typeof window.FocusFlowEngine.isLocked === "function" && window.FocusFlowEngine.isLocked()) {
            showBanner("TIMER BUSY", "Finish or reset your current timer session before arming a new task.");
            return;
        }
        writeJSON("ff_armed_focus_task", {
            title: item.title,
            label: item.label || ""
        });
        window.location.href = "index.html";
    }

    // Attach Touch/Pointer Swipe Gestures to a Row
    function wireSwipeRow(wrapEl, frontEl, item, isHabit) {
        let startX = 0, startY = 0, dx = 0, swiping = false, decided = false;

        frontEl.addEventListener("pointerdown", (e) => {
            if (e.target.closest("button, input")) return;
            startX = e.clientX;
            startY = e.clientY;
            dx = 0;
            swiping = false;
            decided = false;
            frontEl.style.transition = "none";
        });

        frontEl.addEventListener("pointermove", (e) => {
            if (startX === 0 && startY === 0) return;
            const curDx = e.clientX - startX;
            const curDy = e.clientY - startY;

            if (!decided) {
                if (Math.hypot(curDx, curDy) < 10) return;
                if (Math.abs(curDx) > Math.abs(curDy) * 1.25) {
                    swiping = true;
                    decided = true;
                    try { frontEl.setPointerCapture(e.pointerId); } catch (err) {}
                } else {
                    decided = true;
                    startX = 0; startY = 0;
                    return;
                }
            }

            if (!swiping) return;
            dx = Math.max(-110, Math.min(110, curDx));
            frontEl.style.transform = `translate3d(${dx}px, 0, 0)`;
            wrapEl.classList.toggle("swipe-right", dx > 24);
            wrapEl.classList.toggle("swipe-left", dx < -24);
        });

        function finishSwipe(e) {
            if (!swiping) {
                startX = 0; startY = 0;
                return;
            }
            try { frontEl.releasePointerCapture(e.pointerId); } catch (err) {}
            frontEl.style.transition = "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)";

            if (dx >= 68) {
                frontEl.style.transform = "translate3d(0, 0, 0)";
                wrapEl.classList.remove("swipe-right", "swipe-left");
                toggleItemCompletion(item, isHabit, frontEl);
            } else if (dx <= -68) {
                frontEl.style.transform = "translate3d(-115%, 0, 0)";
                setTimeout(() => deleteItemWithUndo(item, isHabit), 180);
            } else {
                frontEl.style.transform = "translate3d(0, 0, 0)";
                wrapEl.classList.remove("swipe-right", "swipe-left");
            }
            swiping = false;
            startX = 0; startY = 0; dx = 0;
        }

        frontEl.addEventListener("pointerup", finishSwipe);
        frontEl.addEventListener("pointercancel", finishSwipe);
    }

    function renderList() {
        const container = document.getElementById("td-list-container");
        if (!container) return;

        const isHabit = activeTab === "habits";
        const source = isHabit ? state.habits : state.items;

        const filtered = source.filter((item) => {
            if (activeLabelFilter !== "ALL" && item.label !== activeLabelFilter) return false;
            const done = isHabit ? item.doneToday : item.done;
            if (activeStatusFilter === "active" && done) return false;
            if (activeStatusFilter === "done" && !done) return false;
            return true;
        });

        if (!filtered.length) {
            const emptyMsg = source.length === 0
                ? (isHabit
                    ? "No daily habits yet. Add repeatable routines (like Vocab, Current Affairs, or Mock Review) to start your 10-stage streak."
                    : "No tasks for today yet. Add one above to grow your Retro Focus Garden.")
                : "No items match the selected filter.";
            container.innerHTML = `<p class="muted-text todo-empty-msg">${emptyMsg}</p>`;
            return;
        }

        container.innerHTML = "";
        filtered.forEach((item) => {
            const done = isHabit ? Boolean(item.doneToday) : Boolean(item.done);
            const tierInfo = TIERS[item.tier] || TIERS.med;
            const lblCol = item.label ? getLblColor(item.label) : "";

            const wrap = document.createElement("div");
            wrap.className = "td-swipe-wrap";
            wrap.innerHTML = `
                <div class="td-swipe-bg td-bg-complete"><span>✓ Done</span></div>
                <div class="td-swipe-bg td-bg-delete"><span>Delete ✕</span></div>
                <div class="td-row ${done ? "is-done" : ""}">
                    <input type="checkbox" class="garden-check td-check" ${done ? "checked" : ""} aria-label="Toggle ${esc(item.title)}">
                    <div class="td-row-body">
                        <div class="td-row-top">
                            <span class="td-row-title">${esc(item.title)}</span>
                            ${item.label ? `<span class="td-subject-chip" style="--chip-col:${lblCol}">${esc(item.label)}</span>` : ""}
                            ${isHabit && item.streak > 0 ? `<span class="td-habit-streak">${item.streak}d</span>` : ""}
                        </div>
                        ${item.note ? `<span class="td-row-note">${esc(item.note)}</span>` : ""}
                    </div>
                    <div class="td-row-actions">
                        <span class="garden-xp-tag tier-${item.tier}">+${tierInfo.xp}</span>
                        <button type="button" class="td-focus-btn" title="Start Timer with this task">Focus ▶</button>
                        <button type="button" class="garden-del-btn" aria-label="Delete">✕</button>
                    </div>
                </div>
            `;

            const front = wrap.querySelector(".td-row");
            wrap.querySelector(".td-check").addEventListener("change", () => {
                toggleItemCompletion(item, isHabit, front);
            });
            wrap.querySelector(".td-focus-btn").addEventListener("click", () => {
                launchFocusForItem(item);
            });
            wrap.querySelector(".garden-del-btn").addEventListener("click", () => {
                deleteItemWithUndo(item, isHabit);
            });

            wireSwipeRow(wrap, front, item, isHabit);
            container.appendChild(wrap);
        });
    }

    function renderAll() {
        renderGardenHero();
        renderStreakAndAchievements();
        updateTabsAndProgress();
        renderList();
    }

    // ==========================================
    // DOM EVENT WIRING
    // ==========================================
    document.querySelectorAll(".todo-main-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
            const next = btn.getAttribute("data-todo-tab");
            if (!next || next === activeTab) return;
            playSFX("click");
            activeTab = next;
            updateTabsAndProgress();
            renderList();
        });
    });

    document.getElementById("btn-td-tier")?.addEventListener("click", () => {
        playSFX("click");
        const nextIdx = (TIER_ORDER.indexOf(state.selectedTier) + 1) % TIER_ORDER.length;
        state.selectedTier = TIER_ORDER[nextIdx];
        saveState();
        updateTabsAndProgress();
    });

    document.querySelectorAll("#td-status-pills .todo-mini-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            playSFX("click");
            activeStatusFilter = btn.getAttribute("data-status") || "all";
            document.querySelectorAll("#td-status-pills .todo-mini-filter").forEach((b) =>
                b.classList.toggle("active", b === btn)
            );
            renderList();
        });
    });

    document.getElementById("todo-composer-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const titleEl = document.getElementById("td-input-title");
        const labelEl = document.getElementById("td-input-label");
        const noteEl = document.getElementById("td-input-note");
        const title = (titleEl && titleEl.value || "").trim();
        if (!title) return;

        playSFX("click");
        const entry = {
            id: Date.now(),
            title,
            label: (labelEl && labelEl.value) || "",
            note: (noteEl && noteEl.value || "").trim(),
            tier: state.selectedTier
        };

        if (activeTab === "habits") {
            state.habits.unshift(Object.assign(entry, {
                doneToday: false,
                streak: 0,
                lastDoneDate: ""
            }));
            // Adding a new unchecked habit today re-evaluates perfect day status
            evaluatePerfectDayStreak();
        } else {
            state.items.unshift(Object.assign(entry, { done: false }));
        }

        titleEl.value = "";
        if (noteEl) noteEl.value = "";
        saveState();
        renderAll();
    });

    document.getElementById("btn-clear-completed")?.addEventListener("click", () => {
        const before = state.items.length;
        state.items = state.items.filter((t) => !t.done);
        if (state.items.length === before) return;
        playSFX("delete");
        saveState();
        renderAll();
    });

    document.getElementById("btn-td-undo")?.addEventListener("click", () => {
        if (!undoPayload) return;
        playSFX("click");
        const arr = undoPayload.isHabit ? state.habits : state.items;
        arr.splice(Math.min(undoPayload.idx, arr.length), 0, undoPayload.item);
        if (undoPayload.isHabit) evaluatePerfectDayStreak();
        undoPayload = null;
        clearTimeout(undoTimer);
        document.getElementById("td-undo-toast")?.classList.add("hidden");
        saveState();
        renderAll();
    });

    document.getElementById("btn-dismiss-celeb")?.addEventListener("click", () => {
        document.getElementById("todo-celebration-banner")?.classList.add("hidden");
    });

    // Expose live hook if a Pomodoro finishes while user is on todo.html
    window.FocusFlowGarden = {
        onFocusComplete(mins) {
            const m = Math.floor(Number(mins) || 0);
            if (m < 1) return;
            addProgress(m * 2, m * 2);
            renderAll();
        }
    };

    populateLabelSelectors();
    renderAll();

    if (typeof authReady !== "undefined" && authReady && typeof authReady.then === "function") {
        authReady.then(() => {
            populateLabelSelectors();
            renderAll();
        });
    }
})();
