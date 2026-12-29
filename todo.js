// ==========================================
// FOCUSFLOW ANIMATED TO-DO ENGINE (todo.js — v39)
// Numbered Priority Tagging (#1, #2, #3...) with FLIP Auto-Rank
// Soft Non-Overlapping Micro-SFX • Swipe Spring Physics • Focus ▶ Launch
// ==========================================
(function () {
    const todoCard = document.getElementById("todo");
    if (!todoCard) return;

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

    function getLabelsList() {
        if (typeof sessionLabels !== "undefined" && Array.isArray(sessionLabels) && sessionLabels.length) return sessionLabels;
        return readJSON("ff_custom_labels", ["Study", "Coding", "Reading", "Work", "General"]);
    }

    function getLblColor(lbl) {
        if (typeof window.getLabelColor === "function") return window.getLabelColor(lbl);
        return "#c85a3a";
    }

    function isSoundEnabled() {
        if (typeof settings !== "undefined" && settings) return Boolean(settings.sound);
        const s = readJSON("ff_settings", { sound: true });
        return s.sound !== false;
    }

    function haptic(ms) {
        try {
            if (navigator.vibrate) navigator.vibrate(ms || 12);
        } catch (e) {}
    }

    function normalizePriority(val) {
        const n = parseInt(val, 10);
        if (isNaN(n) || n < 1) return null;
        return Math.min(99, n);
    }

    // Soft, Clean Web Audio Micro-SFX (Zero Overlap with Global Tap Clicks)
    let tdAudioCtx = null;
    function playSFX(kind) {
        if (!isSoundEnabled()) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!tdAudioCtx) tdAudioCtx = new AC();
        if (tdAudioCtx.state === "suspended") tdAudioCtx.resume().catch(() => {});
        const now = tdAudioCtx.currentTime;

        function tone(freq, offset, dur, peak) {
            const osc = tdAudioCtx.createOscillator();
            const g = tdAudioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + offset);
            g.gain.setValueAtTime(0.0001, now + offset);
            g.gain.exponentialRampToValueAtTime(peak || 0.06, now + offset + 0.014);
            g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
            osc.connect(g);
            g.connect(tdAudioCtx.destination);
            osc.start(now + offset);
            osc.stop(now + offset + dur + 0.04);
        }

        if (kind === "tick") {
            tone(480, 0, 0.038, 0.03);
        } else if (kind === "add") {
            tone(440, 0, 0.065, 0.05);
            tone(659.25, 0.045, 0.10, 0.055);
        } else if (kind === "check") {
            tone(523.25, 0, 0.09, 0.075);
            tone(783.99, 0.055, 0.16, 0.075);
        } else if (kind === "uncheck") {
            tone(340, 0, 0.065, 0.035);
        } else if (kind === "delete") {
            tone(260, 0, 0.075, 0.04);
            tone(196, 0.045, 0.085, 0.032);
        } else if (kind === "allclear") {
            [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
                tone(f, i * 0.085, i === 3 ? 0.42 : 0.16, 0.08);
            });
        }
    }

    // Load or Migrate Existing Tasks Safely
    let tasks = readJSON("ff_todo_tasks_v1", null);
    if (!Array.isArray(tasks)) {
        tasks = [];
        const fromForest = readJSON("ff_forest_v1", null);
        const fromGarden = readJSON("ff_garden_v1", null);
        const legacyList = (fromForest && Array.isArray(fromForest.tasks) && fromForest.tasks.length)
            ? fromForest.tasks
            : ((fromGarden && Array.isArray(fromGarden.items) && fromGarden.items.length) ? fromGarden.items : []);

        if (legacyList.length) {
            tasks = legacyList.map((t, i) => ({
                id: t.id || (Date.now() + i),
                title: String(t.title || "Study Task").slice(0, 72),
                label: t.label || "",
                note: t.note || "",
                priority: normalizePriority(t.priority),
                done: Boolean(t.done)
            }));
        }
        writeJSON("ff_todo_tasks_v1", tasks);
    } else {
        tasks.forEach((t) => {
            t.priority = normalizePriority(t.priority);
        });
    }

    function sortTasksByPriority() {
        const indexed = tasks.map((t, idx) => ({ t, idx }));
        indexed.sort((a, b) => {
            const doneDiff = Number(Boolean(a.t.done)) - Number(Boolean(b.t.done));
            if (doneDiff !== 0) return doneDiff;
            if (!a.t.done) {
                const pa = a.t.priority != null ? a.t.priority : 9999;
                const pb = b.t.priority != null ? b.t.priority : 9999;
                if (pa !== pb) return pa - pb;
            }
            return a.idx - b.idx;
        });
        tasks = indexed.map((x) => x.t);
    }

    sortTasksByPriority();

    let activeStatusFilter = "all"; // all | active | done
    let openPrioTaskId = null;
    let undoPayload = null;
    let undoTimer = null;
    let bannerTimer = null;
    let lastPct = -1;
    const pendingSinkTimers = new Map();

    function saveTasks() { writeJSON("ff_todo_tasks_v1", tasks); }

    function showBanner(tag, text) {
        const el = document.getElementById("td-banner");
        const tagEl = document.getElementById("td-banner-tag");
        const txtEl = document.getElementById("td-banner-text");
        if (!el || !tagEl || !txtEl) return;
        tagEl.textContent = tag;
        txtEl.textContent = text;
        el.classList.remove("hidden");
        clearTimeout(bannerTimer);
        bannerTimer = setTimeout(() => el.classList.add("hidden"), 4500);
    }

    // ==========================================
    // VISUAL EFFECTS (SPARKLES, FLOATING TAG, CONFETTI)
    // ==========================================
    function getAccentColor() {
        return getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#c85a3a";
    }

    function spawnCheckBurst(anchorEl) {
        if (!anchorEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = anchorEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const accent = getAccentColor();

        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.35 - 0.17);
            const dist = 20 + Math.random() * 18;
            const dot = document.createElement("span");
            dot.className = "td-sparkle-dot";
            dot.style.left = `${cx}px`;
            dot.style.top = `${cy}px`;
            dot.style.background = i % 2 === 0 ? accent : "#f6d776";
            dot.style.setProperty("--sx", `${Math.round(Math.cos(angle) * dist)}px`);
            dot.style.setProperty("--sy", `${Math.round(Math.sin(angle) * dist)}px`);
            document.body.appendChild(dot);
            setTimeout(() => dot.remove(), 560);
        }

        const tag = document.createElement("span");
        tag.className = "td-float-tag";
        tag.textContent = "✓ DONE";
        tag.style.left = `${Math.min(window.innerWidth - 90, Math.max(12, cx - 22))}px`;
        tag.style.top = `${Math.max(18, cy - 14)}px`;
        document.body.appendChild(tag);
        setTimeout(() => tag.remove(), 860);
    }

    function spawnAllClearConfetti() {
        const track = document.getElementById("td-prog-track");
        if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = track.getBoundingClientRect();
        const accent = getAccentColor();
        const palette = [accent, "#f6d776", "#5fa366", "#5b90b8", "#e88da6"];

        for (let i = 0; i < 18; i++) {
            const p = document.createElement("span");
            p.className = "td-confetti-px";
            p.style.left = `${rect.left + Math.random() * rect.width}px`;
            p.style.top = `${rect.top}px`;
            p.style.background = palette[i % palette.length];
            p.style.setProperty("--cx", `${Math.round((Math.random() - 0.5) * 90)}px`);
            p.style.setProperty("--cy", `${Math.round(-36 - Math.random() * 54)}px`);
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 820);
        }
    }

    function populateLabelSelector() {
        const labels = getLabelsList();
        const selectEl = document.getElementById("td-input-label");
        if (!selectEl) return;
        const prev = selectEl.value;
        selectEl.innerHTML = `<option value="">No Subject Tag</option>` + labels.map((l) =>
            `<option value="${esc(l)}">${esc(l)}</option>`
        ).join("");
        if (labels.includes(prev)) selectEl.value = prev;
    }

    function renderSummary(allowCelebrate) {
        const total = tasks.length;
        const done = tasks.filter((t) => t.done).length;
        const pct = total === 0 ? 0 : Math.round((done / total) * 100);

        const pill = document.getElementById("td-count-pill");
        if (pill) pill.textContent = `${done} / ${total} DONE`;

        const clearBtn = document.getElementById("btn-td-clear-done");
        if (clearBtn) clearBtn.classList.toggle("hidden", done === 0);

        const progTxt = document.getElementById("td-prog-text");
        const progFill = document.getElementById("td-prog-fill");
        const allDoneBadge = document.getElementById("td-all-done-badge");

        if (progTxt) progTxt.textContent = `${pct}%`;
        if (progFill) {
            progFill.style.width = `${pct}%`;
            if (allowCelebrate && pct > lastPct) {
                progFill.classList.remove("is-shimmering");
                void progFill.offsetWidth;
                progFill.classList.add("is-shimmering");
            }
        }

        const isAllClear = total > 0 && done === total;
        if (allDoneBadge) allDoneBadge.classList.toggle("hidden", !isAllClear);

        if (allowCelebrate && isAllClear && lastPct < 100 && lastPct >= 0) {
            playSFX("allclear");
            haptic(25);
            spawnAllClearConfetti();
        }
        lastPct = pct;
    }

    // ==========================================
    // FLIP ANIMATION HELPER
    // ==========================================
    function captureRowPositions(listEl) {
        const map = new Map();
        listEl.querySelectorAll(".td-swipe-wrap[data-task-id]").forEach((el) => {
            map.set(el.getAttribute("data-task-id"), el.getBoundingClientRect());
        });
        return map;
    }

    function playFLIP(listEl, firstRects) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        listEl.querySelectorAll(".td-swipe-wrap[data-task-id]").forEach((el) => {
            const id = el.getAttribute("data-task-id");
            const first = firstRects.get(id);
            if (!first) return;
            const last = el.getBoundingClientRect();
            const dy = first.top - last.top;
            if (Math.abs(dy) < 1) return;

            el.style.transition = "none";
            el.style.transform = `translate3d(0, ${dy}px, 0)`;
            void el.offsetHeight;
            el.style.transition = "transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)";
            el.style.transform = "translate3d(0, 0, 0)";

            const cleanup = () => {
                el.style.transition = "";
                el.style.transform = "";
                el.removeEventListener("transitionend", cleanup);
            };
            el.addEventListener("transitionend", cleanup);
        });
    }

    function collapseAndRemoveRow(wrapEl, onRemoved) {
        if (!wrapEl) {
            if (onRemoved) onRemoved();
            return;
        }
        const h = wrapEl.getBoundingClientRect().height;
        wrapEl.style.maxHeight = `${h}px`;
        wrapEl.style.overflow = "hidden";
        void wrapEl.offsetHeight;
        wrapEl.classList.add("is-collapsing");
        wrapEl.style.maxHeight = "0px";
        setTimeout(() => {
            wrapEl.remove();
            if (onRemoved) onRemoved();
        }, 240);
    }

    // ==========================================
    // NUMBERED PRIORITY PICKER HELPERS
    // ==========================================
    function getPriorityTierClass(prio) {
        if (prio === 1) return "prio-top";
        if (prio === 2 || prio === 3) return "prio-high";
        if (prio != null) return "prio-norm";
        return "";
    }

    function closeAnyPriorityPopover() {
        openPrioTaskId = null;
        document.querySelectorAll(".td-prio-popover").forEach((p) => p.remove());
        document.querySelectorAll(".td-swipe-wrap.has-prio-open").forEach((w) => w.classList.remove("has-prio-open"));
    }

    function applyTaskPriority(task, nextPrio) {
        const clean = normalizePriority(nextPrio);
        task.priority = clean;
        closeAnyPriorityPopover();
        playSFX("tick");

        const listEl = document.getElementById("td-task-list");
        const firstRects = listEl ? captureRowPositions(listEl) : null;

        sortTasksByPriority();
        saveTasks();

        if (listEl) {
            const badge = listEl.querySelector(`.td-swipe-wrap[data-task-id="${task.id}"] .td-prio-badge`);
            if (badge) {
                badge.textContent = clean != null ? `#${clean}` : "#";
                badge.className = `td-prio-badge ${getPriorityTierClass(clean)}`;
                badge.title = clean != null ? `Priority #${clean} (tap to change)` : "Tag priority number";
            }
            syncDOMOrder(listEl);
            if (firstRects) playFLIP(listEl, firstRects);
        }
    }

    function openPriorityPopover(task, wrapEl, anchorEl) {
        const wasSame = openPrioTaskId === task.id;
        closeAnyPriorityPopover();
        if (wasSame) return;

        openPrioTaskId = task.id;
        wrapEl.classList.add("has-prio-open");

        const pop = document.createElement("div");
        pop.className = "td-prio-popover";
        pop.setAttribute("role", "dialog");
        pop.setAttribute("aria-label", "Set Priority Number");
        pop.setAttribute("data-no-tap-sfx", "1");

        const quickNums = [1, 2, 3, 4, 5, 6];
        pop.innerHTML = `
            <div class="td-prio-pop-head">
                <span>SET PRIORITY #</span>
                <span>${task.priority != null ? `NOW #${task.priority}` : "UNTAGGED"}</span>
            </div>
            <div class="td-prio-pop-grid">
                ${quickNums.map((n) => `<button type="button" class="td-prio-num-btn ${task.priority === n ? "active" : ""}" data-pnum="${n}" data-no-tap-sfx="1">#${n}</button>`).join("")}
            </div>
            <div class="td-prio-pop-custom">
                <input type="number" class="td-prio-custom-input" min="1" max="99" placeholder="1–99" value="${task.priority != null ? task.priority : ""}" aria-label="Custom priority number">
                <button type="button" class="td-prio-pop-set" data-no-tap-sfx="1">Set</button>
                <button type="button" class="td-prio-pop-clear" data-no-tap-sfx="1">Clear</button>
            </div>
        `;

        pop.addEventListener("click", (e) => e.stopPropagation());

        pop.querySelectorAll(".td-prio-num-btn").forEach((b) => {
            b.addEventListener("click", () => {
                applyTaskPriority(task, b.getAttribute("data-pnum"));
            });
        });

        const customInp = pop.querySelector(".td-prio-custom-input");
        pop.querySelector(".td-prio-pop-set").addEventListener("click", () => {
            applyTaskPriority(task, customInp.value);
        });
        customInp.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                applyTaskPriority(task, customInp.value);
            } else if (e.key === "Escape") {
                closeAnyPriorityPopover();
            }
        });
        pop.querySelector(".td-prio-pop-clear").addEventListener("click", () => {
            applyTaskPriority(task, null);
        });

        anchorEl.appendChild(pop);
    }

    document.addEventListener("click", (e) => {
        if (openPrioTaskId != null && !e.target.closest(".td-prio-anchor")) {
            closeAnyPriorityPopover();
        }
    });

    // ==========================================
    // TASK ACTIONS (TOGGLE + AUTO-SINK, DELETE, FOCUS ▶)
    // ==========================================
    function toggleTask(task, wrapEl, checkBtnEl) {
        closeAnyPriorityPopover();
        if (pendingSinkTimers.has(task.id)) {
            clearTimeout(pendingSinkTimers.get(task.id));
            pendingSinkTimers.delete(task.id);
        }

        task.done = !task.done;
        saveTasks();

        const front = wrapEl ? wrapEl.querySelector(".td-row") : null;
        const btn = checkBtnEl || (wrapEl ? wrapEl.querySelector(".td-retro-check") : null);

        if (task.done) {
            playSFX("check");
            haptic(14);
            if (btn) {
                btn.classList.add("checked", "is-popping");
                btn.setAttribute("aria-pressed", "true");
                btn.innerHTML = `<span class="td-check-mark">✓</span>`;
                setTimeout(() => btn.classList.remove("is-popping"), 360);
            }
            if (front) front.classList.add("is-done");
            wrapEl?.querySelector(".td-focus-btn")?.classList.add("hidden");
            wrapEl?.querySelector(".td-prio-anchor")?.classList.add("hidden");
            spawnCheckBurst(btn || front);
            renderSummary(true);

            const timerId = setTimeout(() => {
                pendingSinkTimers.delete(task.id);
                const listEl = document.getElementById("td-task-list");
                if (!listEl) return;

                sortTasksByPriority();
                saveTasks();

                if (activeStatusFilter === "active") {
                    collapseAndRemoveRow(wrapEl, () => {
                        if (!listEl.querySelector(".td-swipe-wrap")) renderList(false);
                    });
                    return;
                }

                const firstRects = captureRowPositions(listEl);
                syncDOMOrder(listEl);
                playFLIP(listEl, firstRects);
            }, 320);
            pendingSinkTimers.set(task.id, timerId);
        } else {
            playSFX("uncheck");
            if (btn) {
                btn.classList.remove("checked", "is-popping");
                btn.setAttribute("aria-pressed", "false");
                btn.innerHTML = "";
            }
            if (front) front.classList.remove("is-done");
            wrapEl?.querySelector(".td-prio-anchor")?.classList.remove("hidden");
            renderSummary(false);

            const listEl = document.getElementById("td-task-list");
            if (!listEl) return;

            sortTasksByPriority();
            saveTasks();

            if (activeStatusFilter === "done") {
                collapseAndRemoveRow(wrapEl, () => {
                    if (!listEl.querySelector(".td-swipe-wrap")) renderList(false);
                });
                return;
            }

            const firstRects = captureRowPositions(listEl);
            const actions = wrapEl?.querySelector(".td-row-actions");
            if (actions && !actions.querySelector(".td-focus-btn")) {
                const fBtn = document.createElement("button");
                fBtn.type = "button";
                fBtn.className = "td-focus-btn";
                fBtn.setAttribute("data-no-tap-sfx", "1");
                fBtn.title = "Launch Animated Timer with this task";
                fBtn.textContent = "Focus ▶";
                fBtn.addEventListener("click", () => launchFocusForTask(task));
                actions.prepend(fBtn);
            } else {
                wrapEl?.querySelector(".td-focus-btn")?.classList.remove("hidden");
            }
            syncDOMOrder(listEl);
            playFLIP(listEl, firstRects);
        }
    }

    function deleteTaskWithUndo(task, wrapEl) {
        closeAnyPriorityPopover();
        const idx = tasks.findIndex((x) => x.id === task.id);
        if (idx === -1) return;
        if (pendingSinkTimers.has(task.id)) {
            clearTimeout(pendingSinkTimers.get(task.id));
            pendingSinkTimers.delete(task.id);
        }

        playSFX("delete");
        haptic(10);
        const removed = tasks.splice(idx, 1)[0];
        undoPayload = { task: removed, idx };
        saveTasks();
        renderSummary(false);

        const listEl = document.getElementById("td-task-list");
        collapseAndRemoveRow(wrapEl, () => {
            if (listEl && !listEl.querySelector(".td-swipe-wrap")) renderList(false);
        });

        const toast = document.getElementById("td-undo-toast");
        const msg = document.getElementById("td-undo-msg");
        if (toast && msg) {
            msg.textContent = `Removed "${removed.title.slice(0, 24)}"`;
            toast.classList.remove("hidden");
            clearTimeout(undoTimer);
            undoTimer = setTimeout(() => {
                toast.classList.add("hidden");
                undoPayload = null;
            }, 3800);
        }
    }

    function launchFocusForTask(task) {
        playSFX("tick");
        if (window.FocusFlowEngine && typeof window.FocusFlowEngine.isLocked === "function" && window.FocusFlowEngine.isLocked()) {
            showBanner("TIMER ACTIVE", "Finish or reset your active study timer before arming a new task.");
            return;
        }
        writeJSON("ff_armed_focus_task", {
            title: task.title,
            label: task.label || ""
        });
        window.location.href = "index.html";
    }

    // ==========================================
    // SWIPE PHYSICS WITH THRESHOLD POP
    // ==========================================
    function wireSwipeRow(wrapEl, frontEl, task) {
        let startX = 0, startY = 0, dx = 0, swiping = false, decided = false;
        const bgDone = wrapEl.querySelector(".td-bg-complete span");
        const bgDel = wrapEl.querySelector(".td-bg-delete span");

        frontEl.addEventListener("pointerdown", (e) => {
            if (e.target.closest("button, input, .td-prio-popover")) return;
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
            dx = Math.max(-118, Math.min(118, curDx));
            frontEl.style.transform = `translate3d(${dx}px, 0, 0)`;
            wrapEl.classList.toggle("swipe-right", dx > 20);
            wrapEl.classList.toggle("swipe-left", dx < -20);

            const scaleR = dx > 68 ? 1.15 : 0.92 + Math.min(1, Math.max(0, dx / 68)) * 0.16;
            const scaleL = dx < -68 ? 1.15 : 0.92 + Math.min(1, Math.max(0, -dx / 68)) * 0.16;
            if (bgDone) bgDone.style.transform = `scale(${scaleR.toFixed(2)})`;
            if (bgDel) bgDel.style.transform = `scale(${scaleL.toFixed(2)})`;
        });

        function finishSwipe(e) {
            if (!swiping) {
                startX = 0; startY = 0;
                return;
            }
            try { frontEl.releasePointerCapture(e.pointerId); } catch (err) {}
            frontEl.style.transition = "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)";

            if (dx >= 68) {
                frontEl.style.transform = "translate3d(0, 0, 0)";
                wrapEl.classList.remove("swipe-right", "swipe-left");
                toggleTask(task, wrapEl, wrapEl.querySelector(".td-retro-check"));
            } else if (dx <= -68) {
                frontEl.style.transform = "translate3d(-115%, 0, 0)";
                setTimeout(() => deleteTaskWithUndo(task, wrapEl), 160);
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

    // ==========================================
    // ROW BUILDER & SMOOTH DOM SYNC
    // ==========================================
    function createTaskRowEl(task, staggerIdx, isNew) {
        const col = task.label ? getLblColor(task.label) : "";
        const wrap = document.createElement("div");
        wrap.className = "td-swipe-wrap" + (isNew ? " is-entering" : " is-cascading");
        wrap.setAttribute("data-task-id", String(task.id));
        if (staggerIdx !== undefined) {
            wrap.style.setProperty("--td-stagger", String(Math.min(staggerIdx, 10)));
        }

        const prioText = task.priority != null ? `#${task.priority}` : "#";
        const prioTier = getPriorityTierClass(task.priority);

        wrap.innerHTML = `
            <div class="td-swipe-bg td-bg-complete"><span>✓ Done</span></div>
            <div class="td-swipe-bg td-bg-delete"><span>Delete ✕</span></div>
            <div class="td-row ${task.done ? "is-done" : ""}">
                <button type="button" class="td-retro-check ${task.done ? "checked" : ""}" aria-pressed="${task.done}" aria-label="Toggle ${esc(task.title)}" data-no-tap-sfx="1">
                    ${task.done ? `<span class="td-check-mark">✓</span>` : ""}
                </button>
                <div class="td-prio-anchor ${task.done ? "hidden" : ""}">
                    <button type="button" class="td-prio-badge ${prioTier}" title="${task.priority != null ? `Priority #${task.priority} (tap to change)` : "Tag priority number"}" aria-label="Set priority number" data-no-tap-sfx="1">${prioText}</button>
                </div>
                <div class="td-row-body">
                    <div class="td-row-top">
                        <span class="td-row-title">${esc(task.title)}</span>
                        ${task.label ? `<span class="td-subject-chip" style="--chip-col:${col}">${esc(task.label)}</span>` : ""}
                    </div>
                    ${task.note ? `<span class="td-row-note">${esc(task.note)}</span>` : ""}
                </div>
                <div class="td-row-actions">
                    ${!task.done ? `<button type="button" class="td-focus-btn" title="Launch Animated Timer with this task" data-no-tap-sfx="1">Focus ▶</button>` : ""}
                    <button type="button" class="garden-del-btn" aria-label="Delete task" data-no-tap-sfx="1">✕</button>
                </div>
            </div>
        `;

        const front = wrap.querySelector(".td-row");
        const checkBtn = wrap.querySelector(".td-retro-check");
        const prioAnchor = wrap.querySelector(".td-prio-anchor");
        const prioBtn = wrap.querySelector(".td-prio-badge");

        checkBtn.addEventListener("click", () => toggleTask(task, wrap, checkBtn));
        prioBtn?.addEventListener("click", (e) => {
            e.stopPropagation();
            if (task.done) return;
            openPriorityPopover(task, wrap, prioAnchor);
        });
        wrap.querySelector(".td-focus-btn")?.addEventListener("click", () => launchFocusForTask(task));
        wrap.querySelector(".garden-del-btn").addEventListener("click", () => deleteTaskWithUndo(task, wrap));

        wireSwipeRow(wrap, front, task);

        if (isNew) {
            setTimeout(() => wrap.classList.remove("is-entering"), 480);
        }
        return wrap;
    }

    function getFilteredTasks() {
        return tasks.filter((t) => {
            if (activeStatusFilter === "active" && t.done) return false;
            if (activeStatusFilter === "done" && !t.done) return false;
            return true;
        });
    }

    function syncDOMOrder(listEl) {
        const filtered = getFilteredTasks();
        filtered.forEach((task) => {
            const node = listEl.querySelector(`.td-swipe-wrap[data-task-id="${task.id}"]`);
            if (node) listEl.appendChild(node);
        });
    }

    function renderList(withCascade) {
        const listEl = document.getElementById("td-task-list");
        if (!listEl) return;

        const filtered = getFilteredTasks();
        if (!filtered.length) {
            listEl.innerHTML = `<p class="muted-text todo-empty-msg">${tasks.length === 0 ? "No tasks yet. Add your first study task above." : "No tasks match this filter."}</p>`;
            return;
        }

        listEl.innerHTML = "";
        filtered.forEach((task, idx) => {
            const el = createTaskRowEl(task, withCascade ? idx : undefined, false);
            if (!withCascade) el.classList.remove("is-cascading");
            listEl.appendChild(el);
        });
    }

    // ==========================================
    // EVENT WIRING
    // ==========================================
    document.getElementById("td-add-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const titleEl = document.getElementById("td-input-title");
        const prioEl = document.getElementById("td-input-priority");
        const labelEl = document.getElementById("td-input-label");
        const noteEl = document.getElementById("td-input-note");
        const title = (titleEl && titleEl.value || "").trim();
        if (!title) return;

        playSFX("add");
        const newTask = {
            id: Date.now(),
            title,
            priority: normalizePriority(prioEl && prioEl.value),
            label: (labelEl && labelEl.value) || "",
            note: (noteEl && noteEl.value || "").trim(),
            done: false
        };
        tasks.unshift(newTask);
        sortTasksByPriority();

        titleEl.value = "";
        if (prioEl) prioEl.value = "";
        if (noteEl) noteEl.value = "";
        saveTasks();
        renderSummary(false);

        const listEl = document.getElementById("td-task-list");
        if (listEl && activeStatusFilter !== "done") {
            const emptyMsg = listEl.querySelector(".todo-empty-msg");
            if (emptyMsg) emptyMsg.remove();

            const firstRects = captureRowPositions(listEl);
            const rowEl = createTaskRowEl(newTask, 0, true);
            listEl.prepend(rowEl);
            syncDOMOrder(listEl);
            playFLIP(listEl, firstRects);
        }
    });

    document.querySelectorAll("#td-status-pills .todo-mini-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            playSFX("tick");
            activeStatusFilter = btn.getAttribute("data-status") || "all";
            document.querySelectorAll("#td-status-pills .todo-mini-filter").forEach((b) =>
                b.classList.toggle("active", b === btn)
            );
            renderList(true);
        });
    });

    document.getElementById("btn-td-clear-done")?.addEventListener("click", () => {
        const doneIds = new Set(tasks.filter((t) => t.done).map((t) => String(t.id)));
        if (!doneIds.size) return;

        playSFX("delete");
        const listEl = document.getElementById("td-task-list");
        const domDoneRows = listEl
            ? Array.from(listEl.querySelectorAll(".td-swipe-wrap[data-task-id]")).filter((el) =>
                doneIds.has(el.getAttribute("data-task-id"))
            )
            : [];

        tasks = tasks.filter((t) => !t.done);
        saveTasks();
        renderSummary(false);

        if (domDoneRows.length) {
            domDoneRows.forEach((el) => collapseAndRemoveRow(el));
            setTimeout(() => {
                if (listEl && !listEl.querySelector(".td-swipe-wrap")) renderList(false);
            }, 260);
        } else {
            renderList(false);
        }
    });

    document.getElementById("btn-td-undo")?.addEventListener("click", () => {
        if (!undoPayload) return;
        playSFX("add");
        const restored = undoPayload.task;
        tasks.splice(Math.min(undoPayload.idx, tasks.length), 0, restored);
        sortTasksByPriority();
        undoPayload = null;
        clearTimeout(undoTimer);
        document.getElementById("td-undo-toast")?.classList.add("hidden");
        saveTasks();
        renderSummary(false);
        renderList(true);
    });

    document.getElementById("btn-td-banner-close")?.addEventListener("click", () => {
        document.getElementById("td-banner")?.classList.add("hidden");
    });

    populateLabelSelector();
    renderSummary(false);
    renderList(true);

    if (typeof authReady !== "undefined" && authReady && typeof authReady.then === "function") {
        authReady.then(() => {
            populateLabelSelector();
            renderSummary(false);
            renderList(false);
        });
    }
})();
