// ==========================================
// FOCUSFLOW INTERACTIVE RETRO GUIDE & FLOATING BIKU BOT (guide.js)
// Silent, Calm, Plain-English 7-Chapter Guide • One Point at a Time
// Draggable Floating Biku Face on All Pages (White Portrait + 4 Theme Borders)
// ==========================================
(function () {
    if (window.FocusFlowGuide) return;

    const CHAPTERS = [
        {
            id: "welcome",
            num: "01",
            tab: "Welcome",
            title: "Hello! I'm Biku.",
            speech: "Welcome to FocusFlow! Before we start, let's see why staying focused feels so hard in everyday life — and how one calm app fixes it.",
            points: [
                {
                    head: "The Problem: Too Many Apps",
                    text: "Switching between 4 or 5 apps for a timer, to-do list, habits, and sleep sounds breaks your flow before you even begin."
                },
                {
                    head: "The Problem: Boring Clocks & Distractions",
                    text: "Plain timers make it easy to pick up your phone, lose an hour scrolling, and feel guilty about broken streaks."
                },
                {
                    head: "The Solution: Everything in One Calm Space",
                    text: "FocusFlow puts your study worlds, tasks, daily habits, breathing, 20 warm sleep sounds, and progress charts together — offline and ad-free."
                },
                {
                    head: "I'm Always Here to Help",
                    text: "Tap my floating face on any page whenever you want a quick, calm walkthrough of what that page can do for you."
                }
            ]
        },
        {
            id: "timer",
            num: "02",
            tab: "Timer",
            title: "Animated Timer",
            speech: "This is your daily launchpad. Pick a mode, tag your subject, and step into a calm living world.",
            points: [
                {
                    head: "Today's Total & Daily Goal",
                    text: "The big hero clock adds up every minute you focus today. Tap 4h, 6h, 8h, or Edit to set a goal that fits your day."
                },
                {
                    head: "Pomodoro or Focus Flow",
                    text: "Use Pomodoro for structured study + break blocks, or Focus Flow for an open stopwatch that saves whenever you finish."
                },
                {
                    head: "3 Living 2-Hour Worlds",
                    text: "Enter Lone Boy, Pixel Express, or Skyline Observatory. The sky and gentle soundscape evolve every 2 hours (0–2h, 2–4h, 4–6h, 6h+)."
                },
                {
                    head: "Fold Bar & Floating Pill",
                    text: "Tap Fold inside the stage to hide clutter and enjoy the scenery. If you visit another page while studying, a small pill keeps your clock handy."
                }
            ]
        },
        {
            id: "todo",
            num: "03",
            tab: "To-Do & Habit",
            title: "To-Do & Daily Habits",
            speech: "Keep today's one-time tasks on the left and your long-term daily promises on the right.",
            points: [
                {
                    head: "Smooth Daily Checklist",
                    text: "Add tasks with a subject tag and short note. Checking a task celebrates and gently moves it to the bottom so unfinished work stays clear."
                },
                {
                    head: "Fast Swipes & Focus ▶",
                    text: "Swipe right to complete, swipe left to delete (with Undo), or tap Focus ▶ to send any task straight to your Animated Timer."
                },
                {
                    head: "Color Flames & Dot Sheets",
                    text: "Build repeatable daily habits like Walking or Reading. Tap ✓ each day to light its flame, fill its dot sheet, or tap ✎ to rename anytime."
                },
                {
                    head: "Perfect Day Streak & 10 Stages",
                    text: "Finishing all your habits in a day grows your Perfect Day Streak across 10 milestones — from 7 days all the way to 365 days."
                }
            ]
        },
        {
            id: "zen",
            num: "04",
            tab: "Zen Mode",
            title: "Zen Mode (Calm & Sleep)",
            speech: "A tired mind cannot focus well. Come here to breathe slowly, grow calm trees, read, or drift to sleep.",
            points: [
                {
                    head: "Meditation & Zen Garden",
                    text: "Pick 3 to 60 minutes, choose 1 of 5 plants, and pick from 10 warm tones. Completing a session blooms your tree into your Zen Garden."
                },
                {
                    head: "3D Flip Box Breathing",
                    text: "Choose 5 to 20 cycles (4s Inhale, 4s Hold, 4s Exhale, 4s Hold). Tap the glowing card to flip 180° and peek at your growing plant for 3.5 seconds."
                },
                {
                    head: "20 Warm Sleep Sounds",
                    text: "Open the Sleep Sounds tab at night. Tap multiple tiles to mix rain, brown noise, ocean, or thunder, save your mix, and set a gentle 30s fade-out timer."
                },
                {
                    head: "Today's Inspiring Read",
                    text: "Every morning unlocks one short, practical daily reflection (Day 1 to 62) — kept cleanly separate from your study Analytics."
                }
            ]
        },
        {
            id: "analytics",
            num: "05",
            tab: "Analytics",
            title: "Analytics & Calendars",
            speech: "Here is honest, clear proof of your daily effort — with built-in streak protection for rest days.",
            points: [
                {
                    head: "Last 7 Days Summary",
                    text: "See your live Current Streak alongside your Total Focus Time, Sessions Done, and 7-Day Average right at the top."
                },
                {
                    head: "Monday-First 5-Shade Heatmap",
                    text: "Every week starts on Monday. Each day box shows your hours shaded from light (0–2h) to deep (8h+), while future dates stay locked."
                },
                {
                    head: "Day Off (✈️) Streak Saver",
                    text: "Taking a planned rest day? Select today or a past date and tap ✈️ Mark Day Off so your focus streak stays safe without guilt."
                },
                {
                    head: "Subject Mix & 12-Month Jump",
                    text: "Inspect your full-width Day Subject Mix bar, delete accidental logs with ✕, or tap any past month in Yearly Overview to jump straight up to it."
                }
            ]
        },
        {
            id: "report",
            num: "06",
            tab: "Reports",
            title: "Animated Video Reports",
            speech: "Turn weeks and months of quiet study into a clean animated story you can replay or save.",
            points: [
                {
                    head: "Weekly, Monthly & Yearly",
                    text: "Switch tabs and use the arrows to revisit any past period — future periods stay locked automatically."
                },
                {
                    head: "Visual Scenes & Music",
                    text: "Pick your favorite animated background scene and gentle music track to match your study mood."
                },
                {
                    head: "Preview Sample Anytime",
                    text: "New to FocusFlow? Tap Preview Sample to watch a complete 9-slide recap before you log your first week."
                },
                {
                    head: "Export Shareable Video",
                    text: "Tap Download Video to record and save your recap straight to your device."
                }
            ]
        },
        {
            id: "settings",
            num: "07",
            tab: "Settings",
            title: "Settings & Cloud Sync",
            speech: "Shape FocusFlow around your routine, switch themes, and keep your phone and computer in sync.",
            points: [
                {
                    head: "Custom Timers & Chimes",
                    text: "Adjust Focus, Short Break, and Long Break lengths, set your daily target, toggle auto-start, and test gentle alarm chimes."
                },
                {
                    head: "4 Dual-Tone Retro Themes",
                    text: "Tap the palette icon in the top bar anytime to switch between Sage & Clay, Paper & Cobalt, Charcoal & Amber, and Harbor & Mint."
                },
                {
                    head: "Cross-Device Cloud Sync",
                    text: "Sign in or create an account in Settings to sync your sessions, To-Do tasks, Habits, Day Off dates, and Zen Garden across devices."
                },
                {
                    head: "Works Fully Offline",
                    text: "Tap Install App to place FocusFlow on your home screen. Everything saves locally first so it works smoothly without internet."
                }
            ]
        }
    ];

    function detectPageId() {
        const file = (window.location.pathname || "").toLowerCase().split("/").pop() || "index.html";
        if (file === "welcome.html") return "welcome";
        if (file === "todo.html") return "todo";
        if (file === "zen.html") return "zen";
        if (file === "analytics.html") return "analytics";
        if (file === "report.html") return "report";
        if (file === "settings.html") return "settings";
        return "timer";
    }

    function escapeH(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    // ==========================================
    // REUSABLE 7-CHAPTER RETRO STAGE BUILDER
    // ==========================================
    function createRetroStage(container, options) {
        const isEmbedded = Boolean(options && options.embedded);
        const onClose = (options && options.onClose) || null;

        let chapterIdx = 0;
        let revealedCount = 1; // Always reveal 1 card at a time by default
        let showAllMode = false;

        function setChapter(idx, withWipe) {
            const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
            const runUpdate = () => {
                chapterIdx = clamped;
                revealedCount = showAllMode ? CHAPTERS[chapterIdx].points.length : 1;
                render();
            };

            if (withWipe) {
                const wipe = container.querySelector(".biku-wipe-layer");
                if (wipe) {
                    wipe.classList.remove("is-wiping");
                    void wipe.offsetWidth;
                    wipe.classList.add("is-wiping");
                    setTimeout(runUpdate, 160);
                    return;
                }
            }
            runUpdate();
        }

        function computeProgressPct() {
            const totalSteps = CHAPTERS.reduce((s, c) => s + c.points.length, 0);
            let done = 0;
            for (let i = 0; i < chapterIdx; i++) done += CHAPTERS[i].points.length;
            done += Math.min(revealedCount, CHAPTERS[chapterIdx].points.length);
            return Math.min(100, Math.round((done / totalSteps) * 100));
        }

        function handleNext() {
            const ch = CHAPTERS[chapterIdx];
            if (revealedCount < ch.points.length) {
                revealedCount++;
                render(true);
            } else if (chapterIdx < CHAPTERS.length - 1) {
                setChapter(chapterIdx + 1, true);
            } else if (onClose) {
                onClose();
            } else {
                try { localStorage.setItem("ff_welcome_seen", "1"); } catch (e) {}
                window.location.href = "index.html";
            }
        }

        function handlePrev() {
            if (revealedCount > 1 && !showAllMode) {
                revealedCount--;
                render();
            } else if (chapterIdx > 0) {
                chapterIdx--;
                revealedCount = CHAPTERS[chapterIdx].points.length;
                render();
            }
        }

        function render(justRevealed) {
            const ch = CHAPTERS[chapterIdx];
            const pct = computeProgressPct();
            const isLastChapter = chapterIdx === CHAPTERS.length - 1;
            const isLastPoint = revealedCount >= ch.points.length;

            let nextLabel = "Next Point →";
            if (isLastPoint && !isLastChapter) nextLabel = `Next: ${CHAPTERS[chapterIdx + 1].tab} →`;
            else if (isLastPoint && isLastChapter) nextLabel = isEmbedded ? "Start FocusFlow →" : "Got It ✓";

            container.innerHTML = `
                <div class="biku-stage-frame">
                    <div class="biku-wipe-layer" aria-hidden="true"></div>

                    <div class="biku-stage-top">
                        <div class="biku-stage-brand">
                            <span class="biku-chap-pill">CHAPTER ${ch.num} / 0${CHAPTERS.length}</span>
                            <span class="biku-stage-kicker">BIKU'S RETRO GUIDE</span>
                        </div>
                        <div class="biku-top-controls">
                            <button type="button" class="btn-mini biku-showall-btn ${showAllMode ? "is-on" : ""}" title="Show all 4 points at once">
                                ${showAllMode ? "1-by-1 Mode" : "Show All"}
                            </button>
                            ${!isEmbedded ? `<button type="button" class="icon-btn-sm biku-close-btn" aria-label="Close Guide">✕</button>` : ""}
                        </div>
                    </div>

                    <div class="biku-chap-tabs" role="tablist" aria-label="Guide Chapters">
                        ${CHAPTERS.map((c, i) => `
                            <button type="button" role="tab" class="guide-tab-btn ${i === chapterIdx ? "active" : ""}" data-chap-idx="${i}" aria-selected="${i === chapterIdx}">
                                ${c.num} ${c.tab}
                            </button>
                        `).join("")}
                    </div>

                    <div class="biku-stage-body">
                        <div class="biku-cards-col">
                            <div class="biku-speech-bubble">
                                <span class="biku-speech-name">BIKU SAYS</span>
                                <h2 class="biku-chapter-title">${escapeH(ch.title)}</h2>
                                <p class="biku-speech-text">${escapeH(ch.speech)}</p>
                            </div>

                            <div class="biku-points-list">
                                ${ch.points.slice(0, revealedCount).map((pt, idx) => `
                                    <div class="biku-point-card ${justRevealed && idx === revealedCount - 1 ? "is-new" : ""}">
                                        <span class="biku-point-num">${idx + 1}</span>
                                        <div class="biku-point-copy">
                                            <strong>${escapeH(pt.head)}</strong>
                                            <p>${escapeH(pt.text)}</p>
                                        </div>
                                    </div>
                                `).join("")}
                            </div>
                        </div>

                        <div class="biku-portrait-col">
                            <div class="biku-portrait-frame ${justRevealed ? "is-nodding" : ""}">
                                <img src="guide-boy.png" alt="Biku, your FocusFlow guide" class="biku-full-img">
                            </div>
                            <span class="biku-name-tag">BIKU • GUIDE</span>
                        </div>
                    </div>

                    <div class="biku-stage-footer">
                        <div class="biku-progress-meta">
                            <span class="biku-progress-note">ONE POINT AT A TIME • FOCUS / BUILD / REPEAT</span>
                            <span class="biku-progress-pct">${pct}%</span>
                        </div>
                        <div class="biku-progress-track">
                            <div class="biku-progress-fill" style="width:${pct}%;"></div>
                        </div>

                        <div class="biku-nav-row">
                            <div class="biku-nav-left">
                                <button type="button" class="btn-mini biku-prev-btn" ${(chapterIdx === 0 && revealedCount <= 1) ? "disabled" : ""}>← Back</button>
                                ${!isEmbedded ? `<a href="welcome.html" class="btn-mini">Welcome Page</a>` : `<a href="index.html" class="btn-mini biku-skip-link">Skip to App</a>`}
                            </div>
                            <button type="button" class="btn-primary biku-next-btn">${nextLabel}</button>
                        </div>
                    </div>
                </div>
            `;

            container.querySelectorAll("[data-chap-idx]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const target = parseInt(btn.getAttribute("data-chap-idx"), 10);
                    if (!isNaN(target) && target !== chapterIdx) setChapter(target, true);
                });
            });

            container.querySelector(".biku-showall-btn")?.addEventListener("click", () => {
                showAllMode = !showAllMode;
                revealedCount = showAllMode ? CHAPTERS[chapterIdx].points.length : 1;
                render();
            });

            container.querySelector(".biku-prev-btn")?.addEventListener("click", handlePrev);
            container.querySelector(".biku-next-btn")?.addEventListener("click", handleNext);
            container.querySelector(".biku-close-btn")?.addEventListener("click", () => {
                if (onClose) onClose();
            });
            container.querySelector(".biku-skip-link")?.addEventListener("click", () => {
                try { localStorage.setItem("ff_welcome_seen", "1"); } catch (e) {}
            });
        }

        return {
            jumpToId(id) {
                const idx = CHAPTERS.findIndex((c) => c.id === id);
                setChapter(idx >= 0 ? idx : 0, false);
            },
            render
        };
    }

    // ==========================================
    // GLOBAL MODAL (ON-DEMAND WHEN TAPPING BIKU)
    // ==========================================
    let modalBackdrop = null;
    let modalStage = null;

    function ensureModal() {
        if (modalBackdrop) return;
        modalBackdrop = document.createElement("div");
        modalBackdrop.id = "biku-guide-modal";
        modalBackdrop.className = "modal-backdrop hidden";
        modalBackdrop.setAttribute("role", "dialog");
        modalBackdrop.setAttribute("aria-modal", "true");
        modalBackdrop.setAttribute("aria-label", "Biku's FocusFlow Guide");

        const mount = document.createElement("div");
        mount.className = "biku-modal-shell";
        modalBackdrop.appendChild(mount);
        document.body.appendChild(modalBackdrop);

        modalStage = createRetroStage(mount, {
            embedded: false,
            onClose: closeGuide
        });

        modalBackdrop.addEventListener("click", (e) => {
            if (e.target === modalBackdrop) closeGuide();
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && modalBackdrop && !modalBackdrop.classList.contains("hidden")) {
                closeGuide();
            }
        });
    }

    function openGuide(pageId) {
        ensureModal();
        const target = pageId || detectPageId();
        modalStage.jumpToId(target);
        modalBackdrop.classList.remove("hidden");
    }

    function closeGuide() {
        if (modalBackdrop) modalBackdrop.classList.add("hidden");
    }

    // ==========================================
    // DRAGGABLE FLOATING BIKU FACE (ALL PAGES EXCEPT WELCOME.HTML)
    // ==========================================
    function mountFloatingBiku() {
        const curPage = detectPageId();
        if (curPage === "welcome") return;
        if (document.getElementById("biku-float-btn")) return;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "biku-float-btn";
        btn.className = "biku-float-btn";
        btn.title = "Ask Biku — Page Guide";
        btn.setAttribute("aria-label", "Open Biku's Guide for this page");
        btn.innerHTML = `
            <span class="biku-face-ring">
                <img src="guide-boy.png" alt="Biku" class="biku-face-img">
            </span>
            <span class="biku-float-badge">BIKU</span>
        `;
        document.body.appendChild(btn);

        // Restore saved corner or default to bottom-right (clear of floating timer pill)
        let savedPos = null;
        try { savedPos = JSON.parse(localStorage.getItem("ff_biku_pos_v1") || "null"); } catch (e) {}

        function clampPos(x, y) {
            const w = btn.offsetWidth || 62;
            const h = btn.offsetHeight || 68;
            const maxX = Math.max(10, window.innerWidth - w - 12);
            const maxY = Math.max(70, window.innerHeight - h - 16);
            return {
                x: Math.max(10, Math.min(maxX, x)),
                y: Math.max(70, Math.min(maxY, y))
            };
        }

        function applyPos(x, y) {
            const p = clampPos(x, y);
            btn.style.left = `${p.x}px`;
            btn.style.top = `${p.y}px`;
            btn.style.right = "auto";
            btn.style.bottom = "auto";
            return p;
        }

        if (savedPos && typeof savedPos.x === "number" && typeof savedPos.y === "number") {
            applyPos(savedPos.x, savedPos.y);
        } else {
            applyPos(window.innerWidth - 78, window.innerHeight - 156);
        }

        window.addEventListener("resize", () => {
            const rect = btn.getBoundingClientRect();
            applyPos(rect.left, rect.top);
        });

        // Smooth drag with edge snap + tap detection
        let dragging = false;
        let moved = false;
        let startX = 0, startY = 0, origX = 0, origY = 0;

        btn.addEventListener("pointerdown", (e) => {
            dragging = true;
            moved = false;
            startX = e.clientX;
            startY = e.clientY;
            const rect = btn.getBoundingClientRect();
            origX = rect.left;
            origY = rect.top;
            btn.classList.add("is-dragging");
            try { btn.setPointerCapture(e.pointerId); } catch (err) {}
        });

        btn.addEventListener("pointermove", (e) => {
            if (!dragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (Math.hypot(dx, dy) > 6) moved = true;
            if (moved) applyPos(origX + dx, origY + dy);
        });

        function endDrag(e) {
            if (!dragging) return;
            dragging = false;
            btn.classList.remove("is-dragging");
            try { btn.releasePointerCapture(e.pointerId); } catch (err) {}

            if (moved) {
                const rect = btn.getBoundingClientRect();
                const snapLeft = rect.left + rect.width / 2 < window.innerWidth / 2;
                const targetX = snapLeft ? 12 : window.innerWidth - rect.width - 12;
                const finalPos = applyPos(targetX, rect.top);
                try { localStorage.setItem("ff_biku_pos_v1", JSON.stringify(finalPos)); } catch (err) {}
            } else {
                openGuide();
            }
        }

        btn.addEventListener("pointerup", endDrag);
        btn.addEventListener("pointercancel", endDrag);
    }

    // Mount embedded stage automatically on welcome.html
    const welcomeMount = document.getElementById("welcome-biku-mount");
    if (welcomeMount) {
        const embeddedStage = createRetroStage(welcomeMount, { embedded: true });
        embeddedStage.jumpToId("welcome");
    } else {
        mountFloatingBiku();
    }

    window.FocusFlowGuide = {
        open: openGuide,
        close: closeGuide,
        detectPageId
    };
})();
