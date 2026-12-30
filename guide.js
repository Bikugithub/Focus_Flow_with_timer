// ==========================================
// FOCUSFLOW BIKU CO-PILOT UI & SMART GUIDE (guide.js — v63)
// Permanent Top-Right Navbar Button (Install App -> BIKU -> Settings -> Themes)
// Anchored Text Popup Bubble • Desktop Right Panel & Mobile Bottom Sheet
// Local PWA Guardian Notifications Toggle & Test • 4 Tabs (Status, Solve, Coach, Guide)
// Complete 8-Page Smart Guide Index (Includes Settings & Sync)
// 100% Offline-First • Text-Only (Zero Voice/TTS)
// ==========================================
(function () {
    if (window.FocusFlowGuide && window.FocusFlowGuide.__v63) return;

    const ASSET_VER = "57";
    const AVATAR_SRC = "guideboyface.png";

    function esc(str) {
        if (typeof escapeHTML === "function") return escapeHTML(str);
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    // ------------------------------------------
    // 1. AUTO-LOAD biku.css & biku-engine.js
    // ------------------------------------------
    function ensureBikuCSS() {
        if (document.querySelector('link[href*="biku.css"]')) return;
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = `biku.css?v=${ASSET_VER}`;
        document.head.appendChild(link);
    }

    function ensureBikuEngine() {
        if (window.FocusFlowBikuEngine && window.FocusFlowBikuEngine.__v57 && window.FocusFlowBikuBridge) {
            return Promise.resolve(true);
        }
        return new Promise((resolve) => {
            const s = document.createElement("script");
            s.src = `biku-engine.js?v=${ASSET_VER}`;
            s.onload = () => resolve(Boolean(window.FocusFlowBikuEngine));
            s.onerror = () => resolve(false);
            document.head.appendChild(s);
        });
    }

    // ------------------------------------------
    // 2. SMART APP GUIDE INDEX (LOCAL SEARCHABLE, PAGE-AWARE)
    // ------------------------------------------
    const GUIDE_SECTIONS = [
        {
            page: "index.html",
            pageName: "Study Timer",
            topics: [
                {
                    title: "Pomodoro & Focus Flow",
                    body: "Use Pomodoro for structured study/break intervals (default 25/5) or switch to Focus Flow for an open-ended stopwatch that logs when you tap Finish & Save."
                },
                {
                    title: "Strict Mode Lock",
                    body: "Strict Pomodoro locks a 50m study + 10m break cycle; Strict Flow enforces a 60m minimum before saving. Biku stays completely silent while your timer runs."
                },
                {
                    title: "Subjects & Daily Goal",
                    body: "Pick or manage custom color-coded subjects before starting. Tap any goal preset (4h–8h or Edit) to track daily progress on your Home bar."
                }
            ]
        },
        {
            page: "todo.html",
            pageName: "To-Do & Habits",
            topics: [
                {
                    title: "Priority Numbering (#1–#6)",
                    body: "Tag tasks with #1 (Red) through #6 (Blue) so the most important work always sorts to the top. Tap any # badge to reprioritize instantly."
                },
                {
                    title: "Deadlines & Timed Progress",
                    body: "Set Today or Tomorrow deadlines (Green >12h, Yellow <=12h, Orange <=6h, Red <=3h) and estimated hours. Launching via Focus ▶ auto-credits study minutes back to the task."
                },
                {
                    title: "Habit Streaks & Dot Sheets",
                    body: "Check off daily habits to light each flame and fill the 14–21 day dot grid. Completing every habit in a day builds your Perfect Day streak."
                }
            ]
        },
        {
            page: "zen.html",
            pageName: "Garden Space (Mindfulness)",
            topics: [
                {
                    title: "Meditation & Box Breathing",
                    body: "Switch between Meditation (3–60m) and Box Breathing (5–20 cycles of 4-4-4-4). Finishing blooms a tree in your Living Grove; quitting early leaves a withered twig."
                },
                {
                    title: "15 Harmonic Audio Presets",
                    body: "Open Garden Audio for 15 curated presets led by Featured Mindfulness (Breathing & Meditation) plus Mindful Escape, Light Relaxation, Focus, and Concentration."
                },
                {
                    title: "Living Zen Garden",
                    body: "Pick from 12 tree species and browse your 10-tree Living Grove filtered by Today, Week, or All Time."
                }
            ]
        },
        {
            page: "sleep-space.html",
            pageName: "Sleep Space",
            topics: [
                {
                    title: "Auto-Flow ASMR Journeys",
                    body: "Tap the A-S-M-R night-sky card to launch 4 curated journeys that smoothly crossfade across triggers with Prev/Next controls."
                },
                {
                    title: "Star Trigger Mixer (11 Sounds)",
                    body: "Layer brushing, sensory foam, tapping, and soft mouth triggers independently with per-sound volume sliders."
                },
                {
                    title: "Sleep Timer & Bedside Dim",
                    body: "Set a 15–60m fade-out timer (30s gentle fade) and tap ☽ Dim for a dark OLED bedside clock."
                }
            ]
        },
        {
            page: "analytics.html",
            pageName: "Analytics",
            topics: [
                {
                    title: "Monthly Heatmap & Timeline",
                    body: "Tap any past or current date to inspect its exact session timeline and vertical subject mix. Delete erroneous logs directly with ✕."
                },
                {
                    title: "Streaks & Day Off Quota (7/mo)",
                    body: "Marking a planned Day Off (✈️) protects your study streak up to 7 times per calendar month."
                },
                {
                    title: "Yearly Overview",
                    body: "Tap any past or current month card in the 12-month grid to jump straight to that month's detailed calendar."
                }
            ]
        },
        {
            page: "report.html",
            pageName: "Reports",
            topics: [
                {
                    title: "9-Scene Retro Reports",
                    body: "Switch between Weekly, Monthly, and Yearly animated recaps covering total time, heatmaps, weekday patterns, and top 5 labels."
                },
                {
                    title: "Video & Receipt Export",
                    body: "Download the full 9-scene recap with retro audio as a .webm video, or save Scene 9's thermal summary receipt as a PNG."
                }
            ]
        },
        {
            page: "achievements.html",
            pageName: "Achievements",
            topics: [
                {
                    title: "Milestones & Badges",
                    body: "Unlock badges automatically as your total focus hours, streaks, mindfulness trees, and habit consistency grow."
                }
            ]
        },
        {
            page: "settings.html",
            pageName: "Settings & Sync",
            topics: [
                {
                    title: "Account & Cloud Sync",
                    body: "Sign in with Google or email to sync your focus logs, To-Do tasks, Habits, Garden Space trees, Day Offs, and preferences across devices."
                },
                {
                    title: "Timer, Chimes & Daily Goal",
                    body: "Customize Pomodoro focus and break durations, completion chimes, auto-start behavior, and your daily focus goal."
                },
                {
                    title: "Welcome Charter & PWA Install",
                    body: "Replay Biku's Welcome Guide anytime to re-seal your Three Bonds, or install FocusFlow for fullscreen offline access."
                }
            ]
        }
    ];

    // ------------------------------------------
    // 3. UI STATE & DOM REFERENCES
    // ------------------------------------------
    let activeTab = "status";
    let selectedProblemId = "";
    let guideQuery = "";
    let isPanelOpen = false;
    let isBubbleOpen = false;
    let statusToastTimer = null;

    let navBtnEl = null;
    let bubbleEl = null;
    let backdropEl = null;
    let panelBodyEl = null;
    let panelStatusEl = null;

    function getEngine() { return window.FocusFlowBikuEngine || null; }
    function getBridge() { return window.FocusFlowBikuBridge || null; }

    function showPanelStatus(msg) {
        if (!panelStatusEl || !msg) return;
        panelStatusEl.textContent = msg;
        panelStatusEl.classList.remove("hidden");
        clearTimeout(statusToastTimer);
        statusToastTimer = setTimeout(() => {
            panelStatusEl?.classList.add("hidden");
        }, 3800);
    }

    // ------------------------------------------
    // 4. PERMANENT NAVBAR BUTTON MOUNT
    // Order: Install App -> BIKU -> Settings -> Themes
    // ------------------------------------------
    function mountNavbarButton() {
        document.querySelectorAll("#biku-float-btn, .biku-float-wrap, .guide-float-btn").forEach((el) => el.remove());

        const navActions = document.querySelector(".nav-actions");
        if (!navActions) return null;

        let btn = document.getElementById("btn-biku-nav");
        if (!btn) {
            btn = document.createElement("button");
            btn.type = "button";
            btn.id = "btn-biku-nav";
            btn.className = "biku-nav-btn is-calm";
            btn.title = "Open Biku Accountability Co-Pilot";
            btn.setAttribute("aria-label", "Open Biku Co-Pilot");
            btn.setAttribute("aria-expanded", "false");
            btn.innerHTML = `
                <img src="${AVATAR_SRC}" alt="" class="biku-nav-avatar" width="24" height="24">
                <span class="biku-nav-label">BIKU</span>
                <span class="biku-nav-dot" aria-hidden="true"></span>
            `;
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (isPanelOpen) closePanel();
                else openPanel("status");
            });
        }

        const settingsBtn = document.getElementById("btn-nav-settings");
        const themeBtn = document.getElementById("theme-toggle");
        if (settingsBtn && settingsBtn.parentNode === navActions) {
            navActions.insertBefore(btn, settingsBtn);
        } else if (themeBtn && themeBtn.parentNode === navActions) {
            navActions.insertBefore(btn, themeBtn);
        } else {
            navActions.appendChild(btn);
        }

        navBtnEl = btn;
        return btn;
    }

    function syncNavbarVisualState() {
        const eng = getEngine();
        if (!eng || !navBtnEl) return;
        const snap = eng.getSnapshot();
        const diag = eng.evaluateAccountability(snap);
        const vis = eng.getVisualState(snap, diag);

        navBtnEl.classList.remove("is-calm", "is-streak", "is-urgent", "is-wind-down", "is-timer-silent");
        navBtnEl.classList.add(`is-${vis.replace(/_/g, "-")}`);

        if (vis === "timer_silent") {
            navBtnEl.title = "Biku (Silent during active timer — tap to open)";
            if (isBubbleOpen) hideBubble();
        } else if (vis === "urgent") {
            navBtnEl.title = `Biku: ${diag.badge}`;
        } else if (vis === "wind_down") {
            navBtnEl.title = "Biku: Late-Night Wind Down";
        } else if (vis === "streak") {
            navBtnEl.title = `Biku: ${snap.streak}-day streak active`;
        } else {
            navBtnEl.title = "Biku Accountability Co-Pilot";
        }
    }

    // ------------------------------------------
    // 5. ANCHORED POPUP MESSAGE BUBBLE
    // ------------------------------------------
    function ensureBubbleDOM() {
        if (bubbleEl) return bubbleEl;
        const el = document.createElement("aside");
        el.id = "biku-bubble";
        el.className = "biku-bubble hidden";
        el.setAttribute("role", "status");
        el.setAttribute("aria-live", "polite");
        document.body.appendChild(el);
        bubbleEl = el;
        return el;
    }

    function positionBubble() {
        if (!bubbleEl || !navBtnEl || bubbleEl.classList.contains("hidden")) return;
        const rect = navBtnEl.getBoundingClientRect();
        const margin = 12;
        const bWidth = Math.min(340, window.innerWidth - margin * 2);
        let left = rect.right - bWidth;
        if (left < margin) left = margin;
        if (left + bWidth > window.innerWidth - margin) left = window.innerWidth - bWidth - margin;
        const top = Math.min(window.innerHeight - 160, Math.max(56, rect.bottom + 10));

        bubbleEl.style.left = `${Math.round(left)}px`;
        bubbleEl.style.top = `${Math.round(top)}px`;
    }

    function hideBubble() {
        if (!bubbleEl) return;
        isBubbleOpen = false;
        bubbleEl.classList.remove("is-visible");
        setTimeout(() => {
            if (!isBubbleOpen && bubbleEl) bubbleEl.classList.add("hidden");
        }, 220);
    }

    function showProactiveBubbleIfAllowed() {
        const eng = getEngine();
        const bridge = getBridge();
        if (!eng || !bridge || !navBtnEl || isPanelOpen) return;

        const snap = eng.getSnapshot();
        const diag = eng.evaluateAccountability(snap);
        if (!eng.shouldShowProactivePopup(snap, diag)) return;

        eng.markWindowShown(snap.today, snap.timeWindow);
        const el = ensureBubbleDOM();
        el.className = `biku-bubble tone-${diag.tone || "calm"}`;
        el.innerHTML = `
            <div class="biku-bubble-head">
                <span class="biku-bubble-id">
                    <img src="${AVATAR_SRC}" alt="" class="biku-bubble-avatar" width="22" height="22">
                    <span class="biku-bubble-tag">${esc(diag.badge)}</span>
                </span>
                <button type="button" class="biku-bubble-close" id="biku-bubble-dismiss" aria-label="Dismiss message">✕</button>
            </div>
            <p class="biku-bubble-msg">${esc(diag.message)}</p>
            <div class="biku-bubble-actions">
                ${diag.primaryAction ? `<button type="button" class="biku-btn-primary" id="biku-bubble-act">${esc(diag.primaryAction.label)}</button>` : ""}
                <button type="button" class="biku-btn-ghost" id="biku-bubble-open">Open Biku</button>
            </div>
        `;

        el.querySelector("#biku-bubble-dismiss")?.addEventListener("click", hideBubble);
        el.querySelector("#biku-bubble-open")?.addEventListener("click", () => {
            hideBubble();
            openPanel("status");
        });
        el.querySelector("#biku-bubble-act")?.addEventListener("click", () => {
            hideBubble();
            if (diag.primaryAction) {
                bridge.execute(diag.primaryAction.cmd, diag.primaryAction.payload);
            }
        });

        isBubbleOpen = true;
        el.classList.remove("hidden");
        positionBubble();
        requestAnimationFrame(() => el.classList.add("is-visible"));
    }

    // ------------------------------------------
    // 6. FULL COMPANION PANEL (4 TABS)
    // ------------------------------------------
    function ensurePanelDOM() {
        if (backdropEl) return backdropEl;

        const bd = document.createElement("div");
        bd.id = "biku-panel-backdrop";
        bd.className = "biku-panel-backdrop hidden";
        bd.setAttribute("role", "dialog");
        bd.setAttribute("aria-modal", "true");
        bd.setAttribute("aria-label", "Biku Accountability Co-Pilot");
        bd.innerHTML = `
            <div class="biku-panel" id="biku-panel">
                <header class="biku-panel-head">
                    <div class="biku-panel-brand">
                        <img src="${AVATAR_SRC}" alt="Biku" class="biku-panel-avatar" width="34" height="34">
                        <div class="biku-panel-title-wrap">
                            <h2 class="biku-panel-title">BIKU CO-PILOT</h2>
                            <span class="biku-panel-sub" id="biku-panel-subtitle">Observe accurately. Execute safely.</span>
                        </div>
                    </div>
                    <button type="button" class="icon-btn-sm" id="biku-panel-close" aria-label="Close Biku">✕</button>
                </header>

                <nav class="biku-panel-tabs" role="tablist" aria-label="Biku Sections">
                    <button type="button" class="biku-tab-btn active" data-biku-tab="status" role="tab" aria-selected="true">STATUS</button>
                    <button type="button" class="biku-tab-btn" data-biku-tab="solve" role="tab" aria-selected="false">SOLVE</button>
                    <button type="button" class="biku-tab-btn" data-biku-tab="coach" role="tab" aria-selected="false">COACH</button>
                    <button type="button" class="biku-tab-btn" data-biku-tab="guide" role="tab" aria-selected="false">GUIDE</button>
                </nav>

                <div class="biku-panel-body" id="biku-panel-body"></div>
                <div class="biku-panel-status hidden" id="biku-panel-status" role="status" aria-live="polite"></div>
            </div>
        `;

        bd.addEventListener("click", (e) => {
            if (e.target === bd) closePanel();
        });
        bd.querySelector("#biku-panel-close")?.addEventListener("click", closePanel);
        bd.querySelectorAll(".biku-tab-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeTab = btn.getAttribute("data-biku-tab") || "status";
                renderPanel();
            });
        });

        document.body.appendChild(bd);
        backdropEl = bd;
        panelBodyEl = bd.querySelector("#biku-panel-body");
        panelStatusEl = bd.querySelector("#biku-panel-status");
        return bd;
    }

    function runBridgeAction(cmd, payload, keepOpen) {
        const bridge = getBridge();
        if (!bridge) return;
        const res = bridge.execute(cmd, payload);
        if (res && res.message) showPanelStatus(res.message);
        if (!keepOpen && (cmd === "start_timer" || cmd === "play_zen_preset" || cmd === "open_box_breathing" || cmd === "open_meditation" || cmd === "open_sleep_journey")) {
            closePanel();
        } else {
            renderPanel();
            syncNavbarVisualState();
        }
    }

    // TAB 1: STATUS (Today's Situation + Priority Intervention + Grip-Loss Audits + Guardian Alerts + Quick Commands)
    function renderStatusTab(snap, diag) {
        const eng = getEngine();
        const audits = eng.buildGripLossAudits(snap);
        const guard = eng.getGuardianState();
        const guardStatus = !guard.supported
            ? "UNSUPPORTED"
            : (guard.permission === "denied" ? "BLOCKED" : (guard.enabled ? "ACTIVE" : "OFF"));
        const topTaskPayload = snap.topTask ? { mode: "pomodoro", strictMode: false, task: snap.topTask } : { mode: "pomodoro", minutes: 25, strictMode: false };

        panelBodyEl.innerHTML = `
            <section class="biku-section">
                <div class="biku-section-kicker">
                    <span>TODAY'S SITUATION</span>
                    <span>${snap.isDayOffToday ? "✈️ DAY OFF" : `${snap.streak}D STREAK`}</span>
                </div>
                <div class="biku-sit-grid">
                    <div class="biku-sit-card">
                        <span class="biku-sit-lbl">STUDY TODAY</span>
                        <strong class="biku-sit-val">${esc(eng.formatMins(snap.todayMins))}</strong>
                        <span class="biku-sit-sub">${snap.todaySessions} session${snap.todaySessions === 1 ? "" : "s"}</span>
                    </div>
                    <div class="biku-sit-card">
                        <span class="biku-sit-lbl">DAILY GOAL</span>
                        <strong class="biku-sit-val">${snap.goalPct}%</strong>
                        <span class="biku-sit-sub">${esc(eng.formatMins(snap.remainingGoalMins))} left of ${esc(eng.formatMins(snap.goalMins))}</span>
                    </div>
                    <div class="biku-sit-card">
                        <span class="biku-sit-lbl">PENDING HABITS</span>
                        <strong class="biku-sit-val">${snap.pendingHabits.length} / ${snap.habits.length}</strong>
                        <span class="biku-sit-sub">${snap.openTasks.length} open task${snap.openTasks.length === 1 ? "" : "s"}</span>
                    </div>
                    <div class="biku-sit-card">
                        <span class="biku-sit-lbl">DAY OFF QUOTA</span>
                        <strong class="biku-sit-val">${snap.monthDayOffsUsed} / 7</strong>
                        <span class="biku-sit-sub">Used this month</span>
                    </div>
                </div>
            </section>

            <section class="biku-section biku-intervention tone-${esc(diag.tone || "calm")}">
                <div class="biku-section-kicker">
                    <span>PRIORITY INTERVENTION</span>
                    <span>${esc(diag.badge)}</span>
                </div>
                <h3 class="biku-inter-title">${esc(diag.title)}</h3>
                <p class="biku-inter-msg">${esc(diag.message)}</p>
                <div class="biku-inter-actions">
                    ${diag.primaryAction ? `<button type="button" class="biku-btn-primary" id="biku-inter-primary">${esc(diag.primaryAction.label)}</button>` : ""}
                    ${diag.secondaryAction ? `<button type="button" class="biku-btn-ghost" id="biku-inter-secondary">${esc(diag.secondaryAction.label)}</button>` : ""}
                </div>
            </section>

            ${audits.length ? `
                <section class="biku-section">
                    <div class="biku-section-kicker"><span>WHERE GRIP IS SLIPPING</span><span>${audits.length} NOTE${audits.length === 1 ? "" : "S"}</span></div>
                    <ul class="biku-audit-list">
                        ${audits.map((a) => `<li class="biku-audit-item">${esc(a)}</li>`).join("")}
                    </ul>
                </section>
            ` : ""}

            <section class="biku-section">
                <div class="biku-section-kicker">
                    <span>GUARDIAN PWA ALERTS</span>
                    <span>${guardStatus}</span>
                </div>
                <span class="biku-sit-sub">Alerts after 3+ hrs unlogged or a missed full day. Always silent on Days Off, active timers, and 10 PM–7 AM (max 3/day).</span>
                <div class="biku-inter-actions">
                    <button type="button" class="${guard.enabled ? "biku-btn-ghost" : "biku-btn-primary"}" id="biku-guard-toggle" ${!guard.supported ? "disabled" : ""}>
                        ${guard.enabled ? "Disable Alerts" : "Enable Guardian Alerts"}
                    </button>
                    <button type="button" class="biku-btn-ghost" id="biku-guard-test" ${!guard.supported ? "disabled" : ""}>
                        Test Alert
                    </button>
                </div>
            </section>

            <section class="biku-section">
                <div class="biku-section-kicker"><span>QUICK COMMANDS</span><span>1-TAP</span></div>
                <div class="biku-cmd-grid">
                    <button type="button" class="biku-cmd-btn" data-qcmd="sprint25">▶ 25m Sprint</button>
                    <button type="button" class="biku-cmd-btn" data-qcmd="focus1">🎯 Focus on #1</button>
                    <button type="button" class="biku-cmd-btn" data-qcmd="strict">🔒 Strict Mode</button>
                    <button type="button" class="biku-cmd-btn" data-qcmd="box5">🌬️ Box Breathing ×5</button>
                    <button type="button" class="biku-cmd-btn" data-qcmd="ocean">🌊 Ocean Breath</button>
                    <button type="button" class="biku-cmd-btn" data-qcmd="cabin">🎸 Acoustic Cabin</button>
                    <button type="button" class="biku-cmd-btn" data-qcmd="sleep">☽ Sleep Space</button>
                    <button type="button" class="biku-cmd-btn" data-qcmd="addtask">+ Quick Add Task</button>
                </div>
            </section>
        `;

        panelBodyEl.querySelector("#biku-inter-primary")?.addEventListener("click", () => {
            if (diag.primaryAction) runBridgeAction(diag.primaryAction.cmd, diag.primaryAction.payload, false);
        });
        panelBodyEl.querySelector("#biku-inter-secondary")?.addEventListener("click", () => {
            if (diag.secondaryAction) runBridgeAction(diag.secondaryAction.cmd, diag.secondaryAction.payload, false);
        });

        panelBodyEl.querySelector("#biku-guard-toggle")?.addEventListener("click", async () => {
            const res = await eng.setGuardianEnabled(!guard.enabled);
            showPanelStatus(res.message);
            renderPanel();
        });

        panelBodyEl.querySelector("#biku-guard-test")?.addEventListener("click", async () => {
            const res = await eng.sendTestGuardianNotification();
            showPanelStatus(res.message);
            renderPanel();
        });

        panelBodyEl.querySelectorAll("[data-qcmd]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const k = btn.getAttribute("data-qcmd");
                if (k === "sprint25") runBridgeAction("start_timer", { mode: "pomodoro", minutes: 25, strictMode: false, task: snap.topTask }, false);
                else if (k === "focus1") runBridgeAction("start_timer", topTaskPayload, false);
                else if (k === "strict") runBridgeAction("start_timer", { mode: "pomodoro", strictMode: true, task: snap.topTask }, false);
                else if (k === "box5") runBridgeAction("open_box_breathing", { cycles: 5 }, false);
                else if (k === "ocean") runBridgeAction("play_zen_preset", { presetId: "ocean-breath" }, false);
                else if (k === "cabin") runBridgeAction("play_zen_preset", { presetId: "acoustic-cabin" }, false);
                else if (k === "sleep") runBridgeAction("open_sleep_journey", { journeyId: "tingle_drift" }, false);
                else if (k === "addtask") {
                    activeTab = "solve";
                    renderPanel();
                    setTimeout(() => document.getElementById("biku-qtask-title")?.focus(), 40);
                }
            });
        });
    }

    // TAB 2: SOLVE (9-Scenario Problem Solver + Quick Task & Habit Operations)
    function renderSolveTab(snap) {
        const eng = getEngine();
        const solution = selectedProblemId ? eng.solveProblem(selectedProblemId, snap) : null;

        panelBodyEl.innerHTML = `
            <section class="biku-section">
                <div class="biku-section-kicker"><span>WHAT'S BLOCKING YOU?</span><span>DATA-DRIVEN</span></div>
                <div class="biku-blocker-grid">
                    ${eng.PROBLEM_OPTIONS.map((opt) => `
                        <button type="button" class="biku-blocker-btn ${selectedProblemId === opt.id ? "active" : ""}" data-prob-id="${opt.id}">
                            ${esc(opt.label)}
                        </button>
                    `).join("")}
                </div>
                ${solution ? `
                    <div class="biku-solution-box">
                        <strong>${esc(solution.title)}</strong>
                        <p>${esc(solution.message)}</p>
                        <ol class="biku-solution-steps">
                            ${solution.steps.map((st) => `<li>${esc(st)}</li>`).join("")}
                        </ol>
                        ${solution.action ? `<div><button type="button" class="biku-btn-primary" id="biku-sol-act">${esc(solution.action.label)}</button></div>` : ""}
                    </div>
                ` : `<span class="biku-sit-sub">Pick any blocker above for a direct plan built from your live FocusFlow data.</span>`}
            </section>

            <section class="biku-section">
                <div class="biku-section-kicker"><span>QUICK ADD TASK</span><span>SAVES TO TO-DO</span></div>
                <form id="biku-quick-task-form" style="display:flex; flex-direction:column; gap:7px;">
                    <input type="text" id="biku-qtask-title" class="biku-input" placeholder="Task title (e.g., 25 Quantitative Aptitude PYQs)" maxlength="72" required>
                    <div class="biku-form-row">
                        <select id="biku-qtask-prio" class="biku-select" aria-label="Priority">
                            <option value="1">Priority #1 (Top)</option>
                            <option value="2">Priority #2</option>
                            <option value="3">Priority #3</option>
                            <option value="">No Priority</option>
                        </select>
                        <select id="biku-qtask-day" class="biku-select" aria-label="Deadline Day">
                            <option value="">No Deadline</option>
                            <option value="today">Today</option>
                            <option value="tomorrow">Tomorrow</option>
                        </select>
                    </div>
                    <div class="biku-form-row">
                        <input type="time" id="biku-qtask-time" class="biku-input" value="21:00" disabled aria-label="Deadline Time">
                        <button type="submit" class="biku-btn-primary">Add Task</button>
                    </div>
                </form>
            </section>

            <section class="biku-section">
                <div class="biku-section-kicker"><span>PENDING HABITS TODAY</span><span>${snap.pendingHabits.length} LEFT</span></div>
                ${snap.pendingHabits.length === 0
                    ? `<span class="biku-sit-sub">${snap.habits.length ? "All daily habits completed for today." : "No habits added yet. Set up habits on To-Do & Habits or via the Coach tab."}</span>`
                    : snap.pendingHabits.map((h) => `
                        <div class="biku-habit-row">
                            <span>${esc(h.title)}${h.streak > 0 ? ` <b>(${h.streak}d)</b>` : ""}</span>
                            <button type="button" class="biku-btn-ghost" data-complete-habit="${esc(h.id)}">✓ Done</button>
                        </div>
                    `).join("")
                }
            </section>
        `;

        panelBodyEl.querySelectorAll("[data-prob-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                selectedProblemId = btn.getAttribute("data-prob-id") || "";
                renderPanel();
            });
        });

        panelBodyEl.querySelector("#biku-sol-act")?.addEventListener("click", () => {
            if (solution && solution.action) {
                runBridgeAction(solution.action.cmd, solution.action.payload, false);
            }
        });

        const daySel = panelBodyEl.querySelector("#biku-qtask-day");
        const timeInp = panelBodyEl.querySelector("#biku-qtask-time");
        daySel?.addEventListener("change", () => {
            if (timeInp) timeInp.disabled = daySel.value === "";
        });

        panelBodyEl.querySelector("#biku-quick-task-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const title = panelBodyEl.querySelector("#biku-qtask-title")?.value || "";
            const prio = panelBodyEl.querySelector("#biku-qtask-prio")?.value || "";
            const day = daySel ? daySel.value : "";
            const time = timeInp ? timeInp.value : "21:00";
            const res = getBridge().addTask(title, prio, day, time);
            showPanelStatus(res.message);
            if (res.ok) {
                renderPanel();
                syncNavbarVisualState();
            }
        });

        panelBodyEl.querySelectorAll("[data-complete-habit]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const hid = btn.getAttribute("data-complete-habit");
                const res = getBridge().completeHabit(hid);
                showPanelStatus(res.message);
                renderPanel();
                syncNavbarVisualState();
            });
        });
    }

    // TAB 3: COACH (Goal Track, Countdown Strategy, Evidence-Based Study Methods)
    function renderCoachTab(snap) {
        const eng = getEngine();
        const track = snap.goalTrack;
        const tracksArr = Object.values(eng.GOAL_TRACKS);
        const phaseLabel = snap.goalPhase.toUpperCase();
        const countdownText = snap.daysToTarget === null
            ? "No target date set yet."
            : (snap.daysToTarget > 0
                ? `${snap.daysToTarget} day${snap.daysToTarget === 1 ? "" : "s"} remaining • ${phaseLabel} PHASE`
                : "Target date reached — stay calm, review only core error notes.");

        panelBodyEl.innerHTML = `
            <section class="biku-section">
                <div class="biku-section-kicker"><span>YOUR GOAL TRACK</span><span>${esc(track.short)}</span></div>
                <div class="biku-form-row">
                    <select id="biku-goal-track" class="biku-select" aria-label="Select Goal Track">
                        ${tracksArr.map((t) => `<option value="${t.id}" ${t.id === track.id ? "selected" : ""}>${esc(t.name)}</option>`).join("")}
                    </select>
                    <input type="date" id="biku-target-date" class="biku-input" value="${esc(snap.bikuSettings.targetDate)}" aria-label="Target Exam or Goal Date">
                </div>
                <span class="biku-sit-sub"><strong>${esc(countdownText)}</strong></span>
                <p class="biku-inter-msg">${esc(track.phases[snap.goalPhase])}</p>
                <span class="biku-sit-sub">Recommended block: ${esc(track.recommendedMode)}</span>
                <div class="biku-inter-actions">
                    <button type="button" class="biku-btn-primary" id="biku-add-goal-habits">+ Add ${esc(track.name)} Habits</button>
                    <button type="button" class="biku-btn-ghost" id="biku-coach-sprint">Start Recommended Block</button>
                </div>
            </section>

            <section class="biku-section">
                <div class="biku-section-kicker"><span>HIGH-RETENTION STUDY PLAYBOOK</span><span>PROVEN METHODS</span></div>
                ${eng.STUDY_METHODS.map((m) => `
                    <div class="biku-method-card">
                        <strong>${esc(m.name)}</strong>
                        <p>${esc(m.detail)}</p>
                    </div>
                `).join("")}
            </section>
        `;

        panelBodyEl.querySelector("#biku-goal-track")?.addEventListener("change", (e) => {
            eng.saveSettings({ goalTrack: e.target.value });
            showPanelStatus("Goal track updated.");
            renderPanel();
        });

        panelBodyEl.querySelector("#biku-target-date")?.addEventListener("change", (e) => {
            eng.saveSettings({ targetDate: e.target.value });
            showPanelStatus(e.target.value ? `Target date set to ${e.target.value}.` : "Target date cleared.");
            renderPanel();
        });

        panelBodyEl.querySelector("#biku-add-goal-habits")?.addEventListener("click", () => {
            const res = getBridge().applyGoalStarterHabits(track.id);
            showPanelStatus(res.message);
            renderPanel();
        });

        panelBodyEl.querySelector("#biku-coach-sprint")?.addEventListener("click", () => {
            const useStrict = track.id === "competitive" || track.id === "engineering";
            runBridgeAction("start_timer", {
                mode: "pomodoro",
                minutes: useStrict ? 50 : 25,
                strictMode: useStrict,
                task: snap.topTask,
                fallbackTitle: `${track.name} Focus Block`
            }, false);
        });
    }

    // TAB 4: SMART APP GUIDE (Page-Aware + Instant Local Search)
    function renderGuideTab(snap) {
        const q = guideQuery.trim().toLowerCase();
        const ordered = GUIDE_SECTIONS.slice().sort((a, b) => {
            if (a.page === snap.page) return -1;
            if (b.page === snap.page) return 1;
            return 0;
        });

        const blocksHTML = ordered.map((sec) => {
            const matchedTopics = sec.topics.filter((t) => {
                if (!q) return true;
                return (`${sec.pageName} ${t.title} ${t.body}`).toLowerCase().includes(q);
            });
            if (!matchedTopics.length) return "";
            const isHere = sec.page === snap.page;
            return `
                <section class="biku-section">
                    <div class="biku-section-kicker">
                        <span>${esc(sec.pageName.toUpperCase())}${isHere ? " • CURRENT PAGE" : ""}</span>
                        ${!isHere ? `<button type="button" class="biku-btn-ghost" style="padding:3px 7px;" data-open-href="${sec.page}">Open</button>` : ""}
                    </div>
                    ${matchedTopics.map((t) => `
                        <div class="biku-guide-item">
                            <strong>${esc(t.title)}</strong>
                            <p>${esc(t.body)}</p>
                        </div>
                    `).join("")}
                </section>
            `;
        }).filter(Boolean).join("");

        panelBodyEl.innerHTML = `
            <input type="search" id="biku-guide-search" class="biku-input" placeholder="Search features (e.g. Strict Mode, Day Off, ASMR, Sync...)" value="${esc(guideQuery)}" aria-label="Search FocusFlow Guide">
            ${blocksHTML || `<p class="biku-sit-sub">No guide topics matched "${esc(guideQuery)}".</p>`}
        `;

        const searchEl = panelBodyEl.querySelector("#biku-guide-search");
        if (searchEl) {
            searchEl.addEventListener("input", (e) => {
                guideQuery = e.target.value || "";
                renderGuideTab(snap);
                const nextInp = panelBodyEl.querySelector("#biku-guide-search");
                if (nextInp) {
                    nextInp.focus();
                    nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length);
                }
            });
        }

        panelBodyEl.querySelectorAll("[data-open-href]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const href = btn.getAttribute("data-open-href");
                if (href) window.location.href = href;
            });
        });
    }

    function renderPanel() {
        const eng = getEngine();
        if (!eng || !backdropEl || !panelBodyEl) return;

        backdropEl.querySelectorAll(".biku-tab-btn").forEach((b) => {
            const act = b.getAttribute("data-biku-tab") === activeTab;
            b.classList.toggle("active", act);
            b.setAttribute("aria-selected", String(act));
        });

        const snap = eng.getSnapshot();
        const diag = eng.evaluateAccountability(snap);
        const subEl = backdropEl.querySelector("#biku-panel-subtitle");
        if (subEl) {
            subEl.textContent = snap.timerRunning
                ? "Study Timer active — proactive nudges paused"
                : `${snap.goalTrack.name} • ${diag.badge}`;
        }

        if (activeTab === "solve") renderSolveTab(snap);
        else if (activeTab === "coach") renderCoachTab(snap);
        else if (activeTab === "guide") renderGuideTab(snap);
        else renderStatusTab(snap, diag);
    }

    function openPanel(tabName) {
        ensurePanelDOM();
        hideBubble();
        if (tabName && ["status", "solve", "coach", "guide"].includes(tabName)) {
            activeTab = tabName;
        }
        isPanelOpen = true;
        backdropEl.classList.remove("hidden");
        navBtnEl?.setAttribute("aria-expanded", "true");
        renderPanel();
    }

    function closePanel() {
        if (!backdropEl) return;
        isPanelOpen = false;
        backdropEl.classList.add("hidden");
        navBtnEl?.setAttribute("aria-expanded", "false");
    }

    // ------------------------------------------
    // 7. BOOTSTRAP & EVENT LISTENERS
    // ------------------------------------------
    function bootBikuUI() {
        ensureBikuCSS();
        ensureBikuEngine().then((ready) => {
            if (!ready) return;
            const eng = getEngine();
            mountNavbarButton();
            syncNavbarVisualState();

            if (window.FocusFlowBikuBridge) {
                window.FocusFlowBikuBridge.consumePendingCommand();
            }

            setTimeout(() => {
                syncNavbarVisualState();
                showProactiveBubbleIfAllowed();
                eng?.evaluateGuardianTick();
            }, 1400);

            // Live UI & timer-silence sync
            setInterval(() => {
                syncNavbarVisualState();
                if (isBubbleOpen) positionBubble();
            }, 2500);

            // Local PWA Guardian check every 60 seconds while app is open/backgrounded
            setInterval(() => {
                eng?.evaluateGuardianTick();
            }, 60000);

            document.addEventListener("visibilitychange", () => {
                if (!document.hidden) {
                    syncNavbarVisualState();
                    eng?.evaluateGuardianTick();
                }
            });

            window.addEventListener("resize", () => {
                if (isBubbleOpen) positionBubble();
            });
            window.addEventListener("orientationchange", () => {
                setTimeout(() => { if (isBubbleOpen) positionBubble(); }, 120);
            });
            window.addEventListener("scroll", () => {
                if (isBubbleOpen) positionBubble();
            }, { passive: true });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape") {
                    if (isPanelOpen) closePanel();
                    else if (isBubbleOpen) hideBubble();
                }
            });

            window.addEventListener("storage", () => {
                syncNavbarVisualState();
                if (isPanelOpen) renderPanel();
            });

            if (window.FocusFlowCloud && typeof window.FocusFlowCloud.onSynced === "function") {
                window.FocusFlowCloud.onSynced(() => {
                    syncNavbarVisualState();
                    if (isPanelOpen) renderPanel();
                });
            }
        });
    }

    window.FocusFlowGuide = {
        __v57: true,
        __v63: true,
        open: openPanel,
        close: closePanel,
        refresh: () => {
            syncNavbarVisualState();
            if (isPanelOpen) renderPanel();
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootBikuUI);
    } else {
        bootBikuUI();
    }
})();
