// ==========================================
// FOCUSFLOW DAILY HABITS ENGINE (habits.js — v39)
// Individual Dot Sheets • Color-Matched Animated Flames
// Soft Non-Overlapping Micro-SFX (Zero Collision with Global Clicks)
// Inline Habit Name & Color Editing (Preserves Full History)
// ==========================================
(function () {
    const habitsCard = document.getElementById("habits-card");
    if (!habitsCard) return;

    const HABIT_COLORS = [
        { id: "sage",   name: "Sage",   hex: "#5f9e75", core: "#d8f5e0" },
        { id: "amber",  name: "Amber",  hex: "#d9924c", core: "#fff0cc" },
        { id: "sakura", name: "Sakura", hex: "#d97592", core: "#ffe0ea" },
        { id: "ocean",  name: "Ocean",  hex: "#5b90b8", core: "#d8efff" },
        { id: "violet", name: "Violet", hex: "#8d73b8", core: "#ebe0ff" },
        { id: "coral",  name: "Coral",  hex: "#d46a5a", core: "#ffe2dc" }
    ];

    const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function readJSON(key, fb) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fb;
        } catch (e) { return fb; }
    }

    function writeJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function esc(str) {
        if (typeof escapeHTML === "function") return escapeHTML(str);
        return String(str || "")
            .replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function dateKey(dateObj) {
        if (typeof getLocalDateKey === "function") return getLocalDateKey(dateObj);
        const d = dateObj ? new Date(dateObj) : new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }

    function offsetDateKey(daysDelta) {
        const d = new Date();
        d.setDate(d.getDate() + daysDelta);
        return dateKey(d);
    }

    function formatShortDate(keyStr) {
        const parts = String(keyStr || "").split("-").map(Number);
        if (parts.length !== 3) return keyStr;
        return `${MONTH_SHORT[(parts[1] - 1) % 12]} ${parts[2]}`;
    }

    function getColorObj(hexOrId) {
        return HABIT_COLORS.find((c) => c.hex === hexOrId || c.id === hexOrId) || HABIT_COLORS[0];
    }

    function isSoundEnabled() {
        if (typeof settings !== "undefined" && settings) return Boolean(settings.sound);
        const s = readJSON("ff_settings", { sound: true });
        return s.sound !== false;
    }

    // Soft, Clean Web Audio Micro-SFX (No Harsh Triangle Pops or Overlaps)
    let hbAudioCtx = null;
    function playSFX(kind) {
        if (!isSoundEnabled()) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!hbAudioCtx) hbAudioCtx = new AC();
        if (hbAudioCtx.state === "suspended") hbAudioCtx.resume().catch(() => {});
        const now = hbAudioCtx.currentTime;

        function tone(freq, offset, dur, peak) {
            const osc = hbAudioCtx.createOscillator();
            const g = hbAudioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + offset);
            g.gain.setValueAtTime(0.0001, now + offset);
            g.gain.exponentialRampToValueAtTime(peak || 0.06, now + offset + 0.014);
            g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
            osc.connect(g);
            g.connect(hbAudioCtx.destination);
            osc.start(now + offset);
            osc.stop(now + offset + dur + 0.04);
        }

        if (kind === "swatch") {
            tone(460, 0, 0.032, 0.022);
        } else if (kind === "click") {
            tone(500, 0, 0.04, 0.03);
        } else if (kind === "check") {
            tone(523.25, 0, 0.095, 0.075);
            tone(783.99, 0.055, 0.16, 0.075);
        } else if (kind === "uncheck") {
            tone(330, 0, 0.065, 0.035);
        } else if (kind === "delete") {
            tone(260, 0, 0.075, 0.04);
            tone(196, 0.045, 0.085, 0.032);
        } else if (kind === "perfect") {
            tone(523.25, 0.00, 0.20, 0.08);
            tone(659.25, 0.09, 0.22, 0.08);
            tone(783.99, 0.18, 0.36, 0.095);
        }
    }

    // Load or Migrate Habits State
    let store = readJSON("ff_habits_v1", null);
    if (!store || typeof store !== "object") {
        store = {
            habits: [],
            perfectDates: {},
            bestStreak: 0,
            selectedColor: HABIT_COLORS[0].hex
        };
        const legacy = readJSON("ff_garden_v1", null);
        if (legacy && Array.isArray(legacy.habits) && legacy.habits.length) {
            const today = dateKey();
            store.habits = legacy.habits.map((h, i) => {
                const hist = {};
                if (h.doneToday && legacy.lastHabitDate === today) hist[today] = true;
                return {
                    id: h.id || (Date.now() + i),
                    title: String(h.title || "Daily Habit").slice(0, 56),
                    color: HABIT_COLORS[i % HABIT_COLORS.length].hex,
                    history: hist
                };
            });
            store.bestStreak = Number(legacy.bestStreak) || 0;
            if (legacy.lastPerfectDate) {
                store.perfectDates[legacy.lastPerfectDate] = true;
            }
        }
        writeJSON("ff_habits_v1", store);
    }

    if (!Array.isArray(store.habits)) store.habits = [];
    if (!store.perfectDates || typeof store.perfectDates !== "object") store.perfectDates = {};
    if (!store.selectedColor) store.selectedColor = HABIT_COLORS[0].hex;

    let editingHabitId = null;
    let editingDraftColor = null;
    let undoPayload = null;
    let undoTimer = null;
    let bannerTimer = null;

    function saveStore() { writeJSON("ff_habits_v1", store); }

    function computeStreak(dateMap) {
        if (!dateMap || typeof dateMap !== "object") return 0;
        const today = dateKey();
        const yest = offsetDateKey(-1);
        let startOffset = null;
        if (dateMap[today]) startOffset = 0;
        else if (dateMap[yest]) startOffset = -1;
        else return 0;

        let count = 0;
        for (let i = 0; i < 400; i++) {
            const k = offsetDateKey(startOffset - i);
            if (dateMap[k]) count++;
            else break;
        }
        return count;
    }

    function flashBanner(msg) {
        const el = document.getElementById("hb-celeb-banner");
        if (!el) return;
        el.textContent = msg;
        el.classList.remove("hidden");
        clearTimeout(bannerTimer);
        bannerTimer = setTimeout(() => el.classList.add("hidden"), 4800);
    }

    function buildFlameSVG(colorObj, isLit) {
        return `
            <svg class="hb-flame-svg ${isLit ? "is-lit" : "is-dim"}" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="--flame-col:${colorObj.hex}; --flame-core:${colorObj.core};">
                <path class="flame-outer" d="M12 2.5C12 2.5 18.2 7.8 18.2 13.6C18.2 17.5 15.4 20.5 12 20.5C8.6 20.5 5.8 17.5 5.8 13.6C5.8 11.2 6.8 9.2 7.8 8C7.8 10 9.1 10.7 9.1 10.7C8.8 7.5 10.4 4.7 12 2.5Z"/>
                <path class="flame-inner" d="M12 10.2C12 10.2 14.8 12.6 14.8 15.2C14.8 17 13.6 18.4 12 18.4C10.4 18.4 9.2 17 9.2 15.2C9.2 13.6 10.4 11.7 12 10.2Z"/>
            </svg>
        `;
    }

    function evaluatePerfectDay(triggerEffects) {
        const today = dateKey();
        const hadToday = Boolean(store.perfectDates[today]);
        const allDone = store.habits.length > 0 && store.habits.every((h) => h.history && h.history[today]);

        if (allDone) store.perfectDates[today] = true;
        else delete store.perfectDates[today];

        const curStreak = computeStreak(store.perfectDates);
        if (curStreak > (Number(store.bestStreak) || 0)) {
            store.bestStreak = curStreak;
        }

        saveStore();

        if (triggerEffects && allDone && !hadToday) {
            const numEl = document.getElementById("hb-perfect-streak");
            if (numEl) {
                numEl.classList.remove("is-flipping");
                void numEl.offsetWidth;
                numEl.classList.add("is-flipping");
            }
            playSFX("perfect");
            flashBanner(`Perfect Day! All ${store.habits.length} habits complete — Streak is now ${curStreak}d.`);
        }
    }

    function renderColorSwatches() {
        const wrap = document.getElementById("hb-color-swatches");
        if (!wrap) return;
        wrap.innerHTML = "";
        HABIT_COLORS.forEach((col) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `hb-swatch-btn ${store.selectedColor === col.hex ? "active" : ""}`;
            btn.style.background = col.hex;
            btn.title = col.name;
            btn.setAttribute("role", "radio");
            btn.setAttribute("aria-label", col.name);
            btn.setAttribute("aria-checked", String(store.selectedColor === col.hex));
            btn.setAttribute("data-no-tap-sfx", "1");
            btn.addEventListener("click", () => {
                playSFX("swatch");
                store.selectedColor = col.hex;
                saveStore();
                renderColorSwatches();
            });
            wrap.appendChild(btn);
        });
    }

    function renderStreakHeader() {
        const today = dateKey();
        const total = store.habits.length;
        const done = store.habits.filter((h) => h.history && h.history[today]).length;
        const isPerfectToday = total > 0 && done === total;

        const pill = document.getElementById("hb-today-pill");
        if (pill) {
            pill.textContent = isPerfectToday ? `PERFECT ${done}/${total} ✓` : `${done} / ${total} DONE`;
        }

        const curStreak = computeStreak(store.perfectDates);
        const bestStreak = Math.max(curStreak, Number(store.bestStreak) || 0);
        const streakEl = document.getElementById("hb-perfect-streak");
        const bestEl = document.getElementById("hb-best-streak");
        if (streakEl) streakEl.textContent = `${curStreak}d`;
        if (bestEl) bestEl.textContent = `${bestStreak}d`;

        const masterFlame = document.getElementById("hb-master-flame");
        if (masterFlame) {
            const masterCol = isPerfectToday
                ? { hex: "#d9924c", core: "#fff3c4" }
                : { hex: "#7ea395", core: "#d8f5e0" };
            masterFlame.innerHTML = buildFlameSVG(masterCol, isPerfectToday || curStreak > 0);
        }
    }

    function toggleHabitToday(habit) {
        const today = dateKey();
        if (!habit.history || typeof habit.history !== "object") habit.history = {};
        const nextDone = !habit.history[today];
        if (nextDone) {
            habit.history[today] = true;
            playSFX("check");
        } else {
            delete habit.history[today];
            playSFX("uncheck");
        }
        evaluatePerfectDay(true);
        renderAll();
    }

    function startEditHabit(habit) {
        playSFX("click");
        editingHabitId = habit.id;
        editingDraftColor = getColorObj(habit.color).hex;
        renderHabitCards();
        const inp = document.querySelector(`.hb-item[data-habit-id="${habit.id}"] .hb-edit-input`);
        if (inp) {
            inp.focus();
            inp.setSelectionRange(inp.value.length, inp.value.length);
        }
    }

    function saveEditHabit(habit, newTitle) {
        const clean = String(newTitle || "").trim().slice(0, 56);
        if (!clean) return;
        habit.title = clean;
        if (editingDraftColor) habit.color = editingDraftColor;
        editingHabitId = null;
        editingDraftColor = null;
        playSFX("click");
        saveStore();
        renderAll();
    }

    function cancelEditHabit() {
        editingHabitId = null;
        editingDraftColor = null;
        renderHabitCards();
    }

    function deleteHabit(habit) {
        const idx = store.habits.findIndex((h) => h.id === habit.id);
        if (idx === -1) return;
        if (editingHabitId === habit.id) {
            editingHabitId = null;
            editingDraftColor = null;
        }
        playSFX("delete");
        const removed = store.habits.splice(idx, 1)[0];
        undoPayload = { habit: removed, idx };
        evaluatePerfectDay(false);
        renderAll();

        const toast = document.getElementById("hb-undo-toast");
        const msg = document.getElementById("hb-undo-msg");
        if (toast && msg) {
            msg.textContent = `Removed "${removed.title.slice(0, 24)}"`;
            toast.classList.remove("hidden");
            clearTimeout(undoTimer);
            undoTimer = setTimeout(() => {
                toast.classList.add("hidden");
                undoPayload = null;
            }, 4000);
        }
    }

    function renderHabitCards() {
        const listEl = document.getElementById("hb-list");
        if (!listEl) return;

        if (!store.habits.length) {
            listEl.innerHTML = `<p class="muted-text todo-empty-msg">No daily habits yet. Pick a flame color above and add your first habit to start building dot sheets and streaks.</p>`;
            return;
        }

        const today = dateKey();
        const dotCount = window.innerWidth < 560 ? 14 : 21;
        const recentKeys = [];
        for (let i = dotCount - 1; i >= 0; i--) {
            recentKeys.push(offsetDateKey(-i));
        }

        listEl.innerHTML = "";
        store.habits.forEach((habit) => {
            const isEditing = editingHabitId === habit.id;
            const colObj = getColorObj(isEditing && editingDraftColor ? editingDraftColor : habit.color);
            const doneToday = Boolean(habit.history && habit.history[today]);
            const indStreak = computeStreak(habit.history);

            const card = document.createElement("div");
            card.className = `hb-item ${doneToday ? "is-done-today" : ""} ${isEditing ? "is-editing" : ""}`;
            card.setAttribute("data-habit-id", String(habit.id));
            card.style.setProperty("--hb-col", colObj.hex);
            card.style.setProperty("--hb-core", colObj.core);

            const dotsHTML = recentKeys.map((k) => {
                const isDone = Boolean(habit.history && habit.history[k]);
                const isToday = k === today;
                const label = `${formatShortDate(k)} • ${isDone ? "Done" : "Pending"}`;
                return `<span class="hb-dot ${isDone ? "is-filled" : ""} ${isToday ? "is-today" : ""}" data-dot-today="${isToday ? "1" : "0"}" data-no-tap-sfx="1" title="${label}"></span>`;
            }).join("");

            if (isEditing) {
                const editSwatches = HABIT_COLORS.map((c) =>
                    `<button type="button" class="hb-swatch-btn hb-edit-swatch ${colObj.hex === c.hex ? "active" : ""}" data-edit-col="${c.hex}" data-no-tap-sfx="1" style="background:${c.hex}" title="${c.name}" aria-label="${c.name}"></button>`
                ).join("");

                card.innerHTML = `
                    <form class="hb-edit-form">
                        <div class="hb-edit-row">
                            <input type="text" class="hb-edit-input" value="${esc(habit.title)}" maxlength="56" required aria-label="Edit habit name">
                            <button type="submit" class="btn-mini hb-edit-save" data-no-tap-sfx="1">Save</button>
                            <button type="button" class="btn-mini hb-edit-cancel" data-no-tap-sfx="1">Cancel</button>
                        </div>
                        <div class="hb-swatch-bar">
                            <span class="hb-swatch-label">COLOR</span>
                            <div class="hb-color-swatches">${editSwatches}</div>
                        </div>
                    </form>
                    <div class="hb-dots-wrap">
                        <div class="hb-dots-grid" style="--dot-cols:${dotCount};">${dotsHTML}</div>
                    </div>
                `;

                const formEl = card.querySelector(".hb-edit-form");
                const inputEl = card.querySelector(".hb-edit-input");
                formEl.addEventListener("submit", (e) => {
                    e.preventDefault();
                    saveEditHabit(habit, inputEl.value);
                });
                card.querySelector(".hb-edit-cancel").addEventListener("click", cancelEditHabit);
                inputEl.addEventListener("keydown", (e) => {
                    if (e.key === "Escape") cancelEditHabit();
                });
                card.querySelectorAll(".hb-edit-swatch").forEach((sw) => {
                    sw.addEventListener("click", () => {
                        playSFX("swatch");
                        editingDraftColor = sw.getAttribute("data-edit-col");
                        const liveVal = inputEl.value;
                        renderHabitCards();
                        const nextInp = document.querySelector(`.hb-item[data-habit-id="${habit.id}"] .hb-edit-input`);
                        if (nextInp) { nextInp.value = liveVal; nextInp.focus(); }
                    });
                });
            } else {
                card.innerHTML = `
                    <div class="hb-item-top">
                        <button type="button" class="hb-check-btn ${doneToday ? "checked" : ""}" aria-pressed="${doneToday}" aria-label="Toggle ${esc(habit.title)}" data-no-tap-sfx="1">
                            ${doneToday ? "✓" : ""}
                        </button>
                        <span class="hb-item-title">${esc(habit.title)}</span>
                        <div class="hb-item-right">
                            <span class="hb-flame-pill ${doneToday ? "is-lit" : ""}" title="Individual streak: ${indStreak} days">
                                ${buildFlameSVG(colObj, doneToday)}
                                <span class="hb-flame-num">${indStreak}d</span>
                            </span>
                            <button type="button" class="garden-del-btn hb-edit-btn" title="Rename habit or change color" aria-label="Edit ${esc(habit.title)}" data-no-tap-sfx="1">✎</button>
                            <button type="button" class="garden-del-btn hb-del-btn" title="Delete habit" aria-label="Delete ${esc(habit.title)}" data-no-tap-sfx="1">✕</button>
                        </div>
                    </div>
                    <div class="hb-dots-wrap">
                        <div class="hb-dots-grid" style="--dot-cols:${dotCount};">${dotsHTML}</div>
                        <div class="hb-dots-meta">
                            <span>Last ${dotCount} days</span>
                            <span>${doneToday ? "Done today" : "Tap ✓ to light flame"}</span>
                        </div>
                    </div>
                `;

                card.querySelector(".hb-check-btn").addEventListener("click", () => toggleHabitToday(habit));
                card.querySelector(".hb-edit-btn").addEventListener("click", () => startEditHabit(habit));
                card.querySelector(".hb-del-btn").addEventListener("click", () => deleteHabit(habit));
                card.querySelector('.hb-dot[data-dot-today="1"]')?.addEventListener("click", () => toggleHabitToday(habit));
            }

            listEl.appendChild(card);
        });
    }

    function renderAll() {
        renderColorSwatches();
        renderStreakHeader();
        renderHabitCards();
    }

    // Event Wiring
    document.getElementById("hb-add-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("hb-input-name");
        const title = (inp && inp.value || "").trim();
        if (!title) return;
        playSFX("click");
        store.habits.unshift({
            id: Date.now(),
            title,
            color: store.selectedColor,
            history: {}
        });
        inp.value = "";
        evaluatePerfectDay(false);
        renderAll();
    });

    document.getElementById("btn-hb-undo")?.addEventListener("click", () => {
        if (!undoPayload) return;
        playSFX("click");
        store.habits.splice(Math.min(undoPayload.idx, store.habits.length), 0, undoPayload.habit);
        undoPayload = null;
        clearTimeout(undoTimer);
        document.getElementById("hb-undo-toast")?.classList.add("hidden");
        evaluatePerfectDay(false);
        renderAll();
    });

    let resizeT = null;
    window.addEventListener("resize", () => {
        clearTimeout(resizeT);
        resizeT = setTimeout(() => {
            if (!editingHabitId) renderHabitCards();
        }, 180);
    });

    evaluatePerfectDay(false);
    renderAll();
})();
