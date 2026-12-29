// ==========================================
// FOCUSFLOW TIMED TO-DO ENGINE (todo.js — v48)
// Redesigned Horizontal Card • 6-Color Numbered Priorities (#1-#6)
// Today/Tomorrow Deadline Manager (Green >12h -> Yellow <=12h -> Orange <=6h -> Red <=3h)
// Timed Task Progress (Logged vs Estimated Hours) • Inline Task Editor
// ==========================================
(function () {
    const todoCard = document.getElementById("todo");
    if (!todoCard) return;

    const EST_OPTIONS = [
        { val: 0,   label: "⏱ No Time Est." },
        { val: 30,  label: "⏱ 30m" },
        { val: 60,  label: "⏱ 1h" },
        { val: 90,  label: "⏱ 1h 30m" },
        { val: 120, label: "⏱ 2h" },
        { val: 150, label: "⏱ 2h 30m" },
        { val: 180, label: "⏱ 3h" },
        { val: 240, label: "⏱ 4h" },
        { val: 300, label: "⏱ 5h" },
        { val: 360, label: "⏱ 6h" },
        { val: 480, label: "⏱ 8h" }
    ];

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

    function pad2(n) { return String(Math.floor(Math.max(0, n))).padStart(2, "0"); }

    function dateKeyFromDate(d) {
        return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }

    function getTodayDateKey() {
        return dateKeyFromDate(new Date());
    }

    function getTomorrowDateKey() {
        const d = new Date();
        d.setDate(d.getDate() + 1);
        return dateKeyFromDate(d);
    }

    function formatMinsShort(mins) {
        const m = Math.max(0, Math.floor(Number(mins) || 0));
        const h = Math.floor(m / 60);
        const r = m % 60;
        if (h === 0) return `${r}m`;
        return r === 0 ? `${h}h` : `${h}h ${r}m`;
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
        try { if (navigator.vibrate) navigator.vibrate(ms || 12); } catch (e) {}
    }

    function normalizePriority(val) {
        const n = parseInt(val, 10);
        if (isNaN(n) || n < 1) return null;
        return Math.min(99, n);
    }

    // Build ISO-like timestamp from dayChoice ("today"|"tomorrow") + "HH:MM"
    function buildDeadlineMs(dayChoice, timeStr) {
        if (dayChoice !== "today" && dayChoice !== "tomorrow") return null;
        const parts = String(timeStr || "21:00").split(":").map(Number);
        const hh = isNaN(parts[0]) ? 21 : Math.min(23, Math.max(0, parts[0]));
        const mm = isNaN(parts[1]) ? 0 : Math.min(59, Math.max(0, parts[1]));
        const d = new Date();
        if (dayChoice === "tomorrow") d.setDate(d.getDate() + 1);
        d.setHours(hh, mm, 0, 0);
        return d.getTime();
    }

    function extractDeadlineFormParts(deadlineAt) {
        if (!deadlineAt) return { dayChoice: "", timeStr: "21:00" };
        const d = new Date(Number(deadlineAt));
        if (isNaN(d.getTime())) return { dayChoice: "", timeStr: "21:00" };
        const dk = dateKeyFromDate(d);
        const dayChoice = dk === getTomorrowDateKey() ? "tomorrow" : "today";
        const timeStr = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        return { dayChoice, timeStr };
    }

    function formatDeadlineDisplay(deadlineAt) {
        if (!deadlineAt) return null;
        const d = new Date(Number(deadlineAt));
        if (isNaN(d.getTime())) return null;

        const nowMs = Date.now();
        const diffMs = d.getTime() - nowMs;
        const diffHrs = diffMs / 3600000;

        let tierClass = "dl-green";
        if (diffHrs <= 3) tierClass = "dl-red";
        else if (diffHrs <= 6) tierClass = "dl-orange";
        else if (diffHrs <= 12) tierClass = "dl-yellow";

        const dk = dateKeyFromDate(d);
        const dayTag = dk === getTodayDateKey() ? "Today" : (dk === getTomorrowDateKey() ? "Tmrw" : `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}`);
        const timeLabel = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

        let remText = "";
        if (diffMs <= 0) {
            remText = "Overdue";
        } else {
            const totalMins = Math.ceil(diffMs / 60000);
            const h = Math.floor(totalMins / 60);
            const m = totalMins % 60;
            remText = h > 0 ? `${h}h ${m}m left` : `${m}m left`;
        }

        return {
            tierClass,
            clockLine: `${dayTag} • ${timeLabel}`,
            remLine: remText
        };
    }

    // Soft Web Audio Micro-SFX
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

        if (kind === "tick") tone(480, 0, 0.038, 0.03);
        else if (kind === "add") { tone(440, 0, 0.065, 0.05); tone(659.25, 0.045, 0.10, 0.055); }
        else if (kind === "check") { tone(523.25, 0, 0.09, 0.075); tone(783.99, 0.055, 0.16, 0.075); }
        else if (kind === "uncheck") tone(340, 0, 0.065, 0.035);
        else if (kind === "delete") { tone(260, 0, 0.075, 0.04); tone(196, 0.045, 0.085, 0.032); }
        else if (kind === "allclear") {
            [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.085, i === 3 ? 0.42 : 0.16, 0.08));
        }
    }

    // Load & Normalize Tasks
    let tasks = readJSON("ff_todo_tasks_v1", null);
    if (!Array.isArray(tasks)) {
        tasks = [];
        writeJSON("ff_todo_tasks_v1", tasks);
    } else {
        tasks.forEach((t) => {
            t.priority = normalizePriority(t.priority);
            t.estMins = Math.max(0, parseInt(t.estMins, 10) || 0);
            t.loggedMins = Math.max(0, parseInt(t.loggedMins, 10) || 0);
            t.deadlineAt = t.deadlineAt ? Number(t.deadlineAt) : null;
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

    let activeStatusFilter = "all";
    let openPrioTaskId = null;
    let editingTaskId = null;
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
            el.style.transition = "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)";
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
        if (!wrapEl) { if (onRemoved) onRemoved(); return; }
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

    // 6-Color Priority Badge Helper
    function getPriorityColorClass(prio) {
        if (prio >= 1 && prio <= 6) return `prio-${prio}`;
        if (prio != null) return "prio-other";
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
                badge.className = `td-prio-badge ${getPriorityColorClass(clean)}`;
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
            b.addEventListener("click", () => applyTaskPriority(task, b.getAttribute("data-pnum")));
        });
        const customInp = pop.querySelector(".td-prio-custom-input");
        pop.querySelector(".td-prio-pop-set").addEventListener("click", () => applyTaskPriority(task, customInp.value));
        customInp.addEventListener("keydown", (e) => {
            if (e.key === "Enter") { e.preventDefault(); applyTaskPriority(task, customInp.value); }
            else if (e.key === "Escape") closeAnyPriorityPopover();
        });
        pop.querySelector(".td-prio-pop-clear").addEventListener("click", () => applyTaskPriority(task, null));
        anchorEl.appendChild(pop);
    }

    document.addEventListener("click", (e) => {
        if (openPrioTaskId != null && !e.target.closest(".td-prio-anchor")) closeAnyPriorityPopover();
    });

    // ==========================================
    // TASK ACTIONS
    // ==========================================
    function toggleTask(task, wrapEl, checkBtnEl) {
        closeAnyPriorityPopover();
        if (editingTaskId === task.id) editingTaskId = null;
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
            wrapEl?.querySelector(".td-focus-col")?.classList.add("hidden");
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
            }, 300);
            pendingSinkTimers.set(task.id, timerId);
        } else {
            playSFX("uncheck");
            sortTasksByPriority();
            saveTasks();
            renderSummary(false);
            renderList(false);
        }
    }

    function deleteTaskWithUndo(task, wrapEl) {
        closeAnyPriorityPopover();
        if (editingTaskId === task.id) editingTaskId = null;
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
            taskId: task.id,
            title: task.title,
            label: task.label || "",
            estMins: task.estMins || 0
        });
        window.location.href = "index.html";
    }

    // ==========================================
    // ROW BUILDER (NORMAL CARD + INLINE ✎ EDITOR)
    // ==========================================
    function buildTimeChipHTML(task) {
        const est = Number(task.estMins) || 0;
        const logged = Number(task.loggedMins) || 0;
        if (est <= 0 && logged <= 0) return "";
        if (est > 0) {
            const pct = Math.min(100, Math.round((logged / est) * 100));
            const met = logged >= est;
            return `
                <span class="td-time-chip ${met ? "is-met" : ""}" title="Logged ${formatMinsShort(logged)} of ${formatMinsShort(est)} estimated">
                    <span>⏱ ${formatMinsShort(logged)} / ${formatMinsShort(est)}</span>
                    <span class="td-time-mini-bar"><span class="td-time-mini-fill" style="width:${pct}%"></span></span>
                </span>
            `;
        }
        return `<span class="td-time-chip" title="Logged study time">⏱ ${formatMinsShort(logged)}</span>`;
    }

    function buildDeadlineBadgeHTML(task) {
        if (!task.deadlineAt || task.done) return "";
        const info = formatDeadlineDisplay(task.deadlineAt);
        if (!info) return "";
        return `
            <div class="td-deadline-badge ${info.tierClass}" data-deadline-at="${task.deadlineAt}" title="Deadline: ${info.clockLine} (${info.remLine})">
                <span class="td-dl-clock">${info.clockLine}</span>
                <span class="td-dl-rem">${info.remLine}</span>
            </div>
        `;
    }

    function createTaskRowEl(task, staggerIdx, isNew) {
        const col = task.label ? getLblColor(task.label) : "";
        const wrap = document.createElement("div");
        wrap.className = "td-swipe-wrap" + (isNew ? " is-entering" : " is-cascading");
        wrap.setAttribute("data-task-id", String(task.id));
        if (staggerIdx !== undefined) {
            wrap.style.setProperty("--td-stagger", String(Math.min(staggerIdx, 10)));
        }

        // INLINE EDIT MODE
        if (editingTaskId === task.id) {
            const labels = getLabelsList();
            const dlParts = extractDeadlineFormParts(task.deadlineAt);
            const prioOpts = [`<option value=""># —</option>`].concat(
                Array.from({ length: 10 }, (_, i) => {
                    const n = i + 1;
                    return `<option value="${n}" ${task.priority === n ? "selected" : ""}>#${n}</option>`;
                })
            ).join("");
            const lblOpts = [`<option value="">No Subject Tag</option>`].concat(
                labels.map((l) => `<option value="${esc(l)}" ${task.label === l ? "selected" : ""}>${esc(l)}</option>`)
            ).join("");
            const estOpts = EST_OPTIONS.map((o) =>
                `<option value="${o.val}" ${(task.estMins || 0) === o.val ? "selected" : ""}>${o.label}</option>`
            ).join("");

            wrap.innerHTML = `
                <div class="td-row is-editing">
                    <form class="td-edit-form">
                        <div class="td-edit-row-1">
                            <input type="text" class="td-edit-input" value="${esc(task.title)}" maxlength="72" required aria-label="Edit task title">
                            <select class="td-edit-select td-edit-prio" aria-label="Edit priority" data-no-tap-sfx="1">${prioOpts}</select>
                        </div>
                        <div class="td-edit-row-2">
                            <select class="td-edit-select td-edit-label" aria-label="Edit subject" data-no-tap-sfx="1">${lblOpts}</select>
                            <select class="td-edit-select td-edit-est" aria-label="Edit estimated hours" data-no-tap-sfx="1">${estOpts}</select>
                        </div>
                        <div class="td-edit-row-3">
                            <select class="td-edit-select td-edit-dl-day" aria-label="Edit deadline day" data-no-tap-sfx="1">
                                <option value="" ${dlParts.dayChoice === "" ? "selected" : ""}>📅 No Deadline</option>
                                <option value="today" ${dlParts.dayChoice === "today" ? "selected" : ""}>📅 Today</option>
                                <option value="tomorrow" ${dlParts.dayChoice === "tomorrow" ? "selected" : ""}>📅 Tomorrow</option>
                            </select>
                            <input type="time" class="td-edit-time" value="${dlParts.timeStr}" aria-label="Edit deadline time" ${dlParts.dayChoice === "" ? "disabled" : ""}>
                        </div>
                        <div class="td-edit-actions">
                            <button type="button" class="btn-mini td-edit-cancel" data-no-tap-sfx="1">Cancel</button>
                            <button type="submit" class="btn-primary" style="padding: 4px 12px; font-size: 0.72rem;" data-no-tap-sfx="1">Save</button>
                        </div>
                    </form>
                </div>
            `;

            const form = wrap.querySelector(".td-edit-form");
            const dlDaySel = wrap.querySelector(".td-edit-dl-day");
            const dlTimeInp = wrap.querySelector(".td-edit-time");

            dlDaySel.addEventListener("change", () => {
                dlTimeInp.disabled = dlDaySel.value === "";
            });

            wrap.querySelector(".td-edit-cancel").addEventListener("click", () => {
                editingTaskId = null;
                renderList(false);
            });

            form.addEventListener("submit", (e) => {
                e.preventDefault();
                const nextTitle = wrap.querySelector(".td-edit-input").value.trim().slice(0, 72);
                if (!nextTitle) return;

                const dlDay = dlDaySel.value;
                let nextDeadline = null;
                if (dlDay === "today" || dlDay === "tomorrow") {
                    nextDeadline = buildDeadlineMs(dlDay, dlTimeInp.value);
                    if (dlDay === "today" && nextDeadline <= Date.now()) {
                        showBanner("PAST TIME BLOCKED", "Pick a future time for Today, or assign the deadline to Tomorrow.");
                        return;
                    }
                }

                task.title = nextTitle;
                task.priority = normalizePriority(wrap.querySelector(".td-edit-prio").value);
                task.label = wrap.querySelector(".td-edit-label").value || "";
                task.estMins = Math.max(0, parseInt(wrap.querySelector(".td-edit-est").value, 10) || 0);
                task.deadlineAt = nextDeadline;

                editingTaskId = null;
                playSFX("tick");
                sortTasksByPriority();
                saveTasks();
                renderList(false);
            });

            return wrap;
        }

        // NORMAL HORIZONTAL CARD
        const prioText = task.priority != null ? `#${task.priority}` : "#";
        const prioClass = getPriorityColorClass(task.priority);

        wrap.innerHTML = `
            <div class="td-row ${task.done ? "is-done" : ""}">
                <button type="button" class="td-retro-check ${task.done ? "checked" : ""}" aria-pressed="${task.done}" aria-label="Toggle ${esc(task.title)}" data-no-tap-sfx="1">
                    ${task.done ? `<span class="td-check-mark">✓</span>` : ""}
                </button>

                <div class="td-row-body">
                    <div class="td-row-top">
                        <div class="td-prio-anchor ${task.done ? "hidden" : ""}">
                            <button type="button" class="td-prio-badge ${prioClass}" title="${task.priority != null ? `Priority #${task.priority} (tap to change)` : "Tag priority number"}" aria-label="Set priority number" data-no-tap-sfx="1">${prioText}</button>
                        </div>
                        <span class="td-row-title">${esc(task.title)}</span>
                    </div>
                    <div class="td-row-meta">
                        ${task.label ? `<span class="td-subject-chip" style="--chip-col:${col}">${esc(task.label)}</span>` : ""}
                        ${buildTimeChipHTML(task)}
                    </div>
                </div>

                <div class="td-focus-col ${task.done ? "hidden" : ""}">
                    <button type="button" class="td-focus-btn" title="Launch Study Timer for this task" data-no-tap-sfx="1">Focus ▶</button>
                    ${buildDeadlineBadgeHTML(task)}
                </div>

                <div class="td-util-col">
                    <button type="button" class="td-util-btn td-edit-btn" title="Edit task, priority, or deadline" aria-label="Edit task" data-no-tap-sfx="1">✎</button>
                    <button type="button" class="td-util-btn td-del-btn" title="Delete task" aria-label="Delete task" data-no-tap-sfx="1">✕</button>
                </div>
            </div>
        `;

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
        wrap.querySelector(".td-edit-btn")?.addEventListener("click", () => {
            closeAnyPriorityPopover();
            playSFX("tick");
            editingTaskId = task.id;
            renderList(false);
        });
        wrap.querySelector(".td-del-btn")?.addEventListener("click", () => deleteTaskWithUndo(task, wrap));

        if (isNew) setTimeout(() => wrap.classList.remove("is-entering"), 480);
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

    // Live Deadline Urgency Ticker (updates colors & remaining time every 30s)
    function refreshDeadlineBadges() {
        if (editingTaskId !== null) return;
        document.querySelectorAll(".td-deadline-badge[data-deadline-at]").forEach((el) => {
            const ts = Number(el.getAttribute("data-deadline-at"));
            const info = formatDeadlineDisplay(ts);
            if (!info) return;
            el.className = `td-deadline-badge ${info.tierClass}`;
            const cEl = el.querySelector(".td-dl-clock");
            const rEl = el.querySelector(".td-dl-rem");
            if (cEl) cEl.textContent = info.clockLine;
            if (rEl) rEl.textContent = info.remLine;
        });
    }

    // ==========================================
    // ADD FORM & FILTER WIRING
    // ==========================================
    const dlDaySelect = document.getElementById("td-input-dl-day");
    const dlTimeInput = document.getElementById("td-input-dl-time");
    dlDaySelect?.addEventListener("change", () => {
        if (!dlTimeInput) return;
        dlTimeInput.disabled = dlDaySelect.value === "";
    });

    document.getElementById("td-add-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const titleEl = document.getElementById("td-input-title");
        const prioEl = document.getElementById("td-input-priority");
        const labelEl = document.getElementById("td-input-label");
        const estEl = document.getElementById("td-input-est");
        const title = (titleEl && titleEl.value || "").trim();
        if (!title) return;

        const dlDay = dlDaySelect ? dlDaySelect.value : "";
        let deadlineAt = null;
        if (dlDay === "today" || dlDay === "tomorrow") {
            deadlineAt = buildDeadlineMs(dlDay, dlTimeInput ? dlTimeInput.value : "21:00");
            if (dlDay === "today" && deadlineAt <= Date.now()) {
                showBanner("PAST TIME BLOCKED", "Pick a future time for Today, or switch the deadline to Tomorrow.");
                return;
            }
        }

        playSFX("add");
        const newTask = {
            id: Date.now(),
            title,
            priority: normalizePriority(prioEl && prioEl.value),
            label: (labelEl && labelEl.value) || "",
            estMins: Math.max(0, parseInt(estEl && estEl.value, 10) || 0),
            loggedMins: 0,
            deadlineAt,
            done: false
        };

        tasks.unshift(newTask);
        sortTasksByPriority();

        titleEl.value = "";
        if (prioEl) prioEl.value = "";
        if (estEl) estEl.value = "0";
        if (dlDaySelect) dlDaySelect.value = "";
        if (dlTimeInput) dlTimeInput.disabled = true;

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
            editingTaskId = null;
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
    setInterval(refreshDeadlineBadges, 30000);

    if (typeof authReady !== "undefined" && authReady && typeof authReady.then === "function") {
        authReady.then(() => {
            populateLabelSelector();
            renderSummary(false);
            renderList(false);
        });
    }
})();
