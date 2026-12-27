// ==========================================
// FOCUSFLOW CLEAN TO-DO LIST ENGINE (todo.js)
// Timer-Free Task Manager • Subject Filters • Swipe Gestures • Focus ▶ Launch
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
        return "#5f7a6a";
    }

    function isSoundEnabled() {
        if (typeof settings !== "undefined" && settings) return Boolean(settings.sound);
        const s = readJSON("ff_settings", { sound: true });
        return s.sound !== false;
    }

    // Pure Web Audio Micro-SFX
    let tdAudioCtx = null;
    function playSFX(kind) {
        if (!isSoundEnabled()) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!tdAudioCtx) tdAudioCtx = new AC();
        if (tdAudioCtx.state === "suspended") tdAudioCtx.resume().catch(() => {});
        const now = tdAudioCtx.currentTime;

        function tone(freq, offset, dur, wave, peak) {
            const osc = tdAudioCtx.createOscillator();
            const g = tdAudioCtx.createGain();
            osc.type = wave || "sine";
            osc.frequency.setValueAtTime(freq, now + offset);
            g.gain.setValueAtTime(0.0001, now + offset);
            g.gain.exponentialRampToValueAtTime(peak || 0.1, now + offset + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
            osc.connect(g);
            g.connect(tdAudioCtx.destination);
            osc.start(now + offset);
            osc.stop(now + offset + dur + 0.04);
        }

        if (kind === "click") {
            tone(520, 0, 0.05, "triangle", 0.045);
        } else if (kind === "check") {
            tone(587.33, 0, 0.10, "triangle", 0.10);
            tone(880.0, 0.055, 0.16, "sine", 0.09);
        } else if (kind === "uncheck") {
            tone(340, 0, 0.09, "sine", 0.06);
        } else if (kind === "delete") {
            tone(270, 0, 0.08, "triangle", 0.055);
            tone(205, 0.045, 0.09, "sine", 0.045);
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
                done: Boolean(t.done)
            }));
        }
        writeJSON("ff_todo_tasks_v1", tasks);
    }

    let activeLabelFilter = "ALL";
    let activeStatusFilter = "all"; // all | active | done
    let undoPayload = null;
    let undoTimer = null;
    let bannerTimer = null;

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

    function populateLabelSelectors() {
        const labels = getLabelsList();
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
                btn.textContent = lbl === "ALL" ? "All" : lbl;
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

    function toggleTask(task) {
        task.done = !task.done;
        playSFX(task.done ? "check" : "uncheck");
        saveTasks();
        renderAll();
    }

    function deleteTaskWithUndo(task) {
        const idx = tasks.findIndex((x) => x.id === task.id);
        if (idx === -1) return;
        playSFX("delete");
        const removed = tasks.splice(idx, 1)[0];
        undoPayload = { task: removed, idx };
        saveTasks();
        renderAll();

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
        playSFX("click");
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

    function wireSwipeRow(wrapEl, frontEl, task) {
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
                toggleTask(task);
            } else if (dx <= -68) {
                frontEl.style.transform = "translate3d(-115%, 0, 0)";
                setTimeout(() => deleteTaskWithUndo(task), 180);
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

    function renderSummary() {
        const total = tasks.length;
        const done = tasks.filter((t) => t.done).length;
        const pct = total === 0 ? 0 : Math.round((done / total) * 100);

        const pill = document.getElementById("td-count-pill");
        if (pill) pill.textContent = `${done} / ${total} DONE`;

        const clearBtn = document.getElementById("btn-td-clear-done");
        if (clearBtn) clearBtn.classList.toggle("hidden", done === 0);

        const progTxt = document.getElementById("td-prog-text");
        const progFill = document.getElementById("td-prog-fill");
        if (progTxt) progTxt.textContent = `${pct}%`;
        if (progFill) progFill.style.width = `${pct}%`;
    }

    function renderList() {
        const listEl = document.getElementById("td-task-list");
        if (!listEl) return;

        const filtered = tasks.filter((t) => {
            if (activeLabelFilter !== "ALL" && t.label !== activeLabelFilter) return false;
            if (activeStatusFilter === "active" && t.done) return false;
            if (activeStatusFilter === "done" && !t.done) return false;
            return true;
        });

        if (!filtered.length) {
            listEl.innerHTML = `<p class="muted-text todo-empty-msg">${tasks.length === 0 ? "No tasks yet. Add your first study task above." : "No tasks match this filter."}</p>`;
            return;
        }

        listEl.innerHTML = "";
        filtered.forEach((task) => {
            const col = task.label ? getLblColor(task.label) : "";
            const wrap = document.createElement("div");
            wrap.className = "td-swipe-wrap";
            wrap.innerHTML = `
                <div class="td-swipe-bg td-bg-complete"><span>✓ Done</span></div>
                <div class="td-swipe-bg td-bg-delete"><span>Delete ✕</span></div>
                <div class="td-row ${task.done ? "is-done" : ""}">
                    <input type="checkbox" class="garden-check td-check" ${task.done ? "checked" : ""} aria-label="Toggle ${esc(task.title)}">
                    <div class="td-row-body">
                        <div class="td-row-top">
                            <span class="td-row-title">${esc(task.title)}</span>
                            ${task.label ? `<span class="td-subject-chip" style="--chip-col:${col}">${esc(task.label)}</span>` : ""}
                        </div>
                        ${task.note ? `<span class="td-row-note">${esc(task.note)}</span>` : ""}
                    </div>
                    <div class="td-row-actions">
                        ${!task.done ? `<button type="button" class="td-focus-btn" title="Launch Animated Timer with this task">Focus ▶</button>` : ""}
                        <button type="button" class="garden-del-btn" aria-label="Delete task">✕</button>
                    </div>
                </div>
            `;

            const front = wrap.querySelector(".td-row");
            wrap.querySelector(".td-check").addEventListener("change", () => toggleTask(task));
            wrap.querySelector(".td-focus-btn")?.addEventListener("click", () => launchFocusForTask(task));
            wrap.querySelector(".garden-del-btn").addEventListener("click", () => deleteTaskWithUndo(task));

            wireSwipeRow(wrap, front, task);
            listEl.appendChild(wrap);
        });
    }

    function renderAll() {
        renderSummary();
        renderList();
    }

    // Event Wiring
    document.getElementById("td-add-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const titleEl = document.getElementById("td-input-title");
        const labelEl = document.getElementById("td-input-label");
        const noteEl = document.getElementById("td-input-note");
        const title = (titleEl && titleEl.value || "").trim();
        if (!title) return;

        playSFX("click");
        tasks.unshift({
            id: Date.now(),
            title,
            label: (labelEl && labelEl.value) || "",
            note: (noteEl && noteEl.value || "").trim(),
            done: false
        });
        titleEl.value = "";
        if (noteEl) noteEl.value = "";
        saveTasks();
        renderAll();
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

    document.getElementById("btn-td-clear-done")?.addEventListener("click", () => {
        const before = tasks.length;
        tasks = tasks.filter((t) => !t.done);
        if (tasks.length === before) return;
        playSFX("delete");
        saveTasks();
        renderAll();
    });

    document.getElementById("btn-td-undo")?.addEventListener("click", () => {
        if (!undoPayload) return;
        playSFX("click");
        tasks.splice(Math.min(undoPayload.idx, tasks.length), 0, undoPayload.task);
        undoPayload = null;
        clearTimeout(undoTimer);
        document.getElementById("td-undo-toast")?.classList.add("hidden");
        saveTasks();
        renderAll();
    });

    document.getElementById("btn-td-banner-close")?.addEventListener("click", () => {
        document.getElementById("td-banner")?.classList.add("hidden");
    });

    populateLabelSelectors();
    renderAll();

    if (typeof authReady !== "undefined" && authReady && typeof authReady.then === "function") {
        authReady.then(() => {
            populateLabelSelectors();
            renderAll();
        });
    }
})();
