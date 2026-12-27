// ==========================================
// FOCUSFLOW PLAIN-ENGLISH USER GUIDE (guide.js)
// Global ? Help Modal • Page-Wise Walkthroughs in Simple Everyday English
// Synced Automatically Across All Pages via script.js
// ==========================================
(function () {
    const GUIDE_PAGES = [
        {
            id: "welcome",
            tab: "Why FocusFlow",
            title: "Why Use FocusFlow?",
            why: "Many people lose focus because they use 4 or 5 separate apps for timers, tasks, habits, and relaxation. FocusFlow puts everything in one calm, offline-ready place with zero ads.",
            items: [
                { head: "Stay Focused Longer", text: "Calm animated study worlds replace boring clocks so you feel less urge to check your phone." },
                { head: "Keep Daily Promises", text: "Simple To-Do checklists and color-flame Habits make daily progress clear and rewarding." },
                { head: "Rest Without Guilt", text: "Zen Mode gives you breathing, daily reads, and 20 warm sleep sounds, while Day Off (✈️) protects your streak when you need a break." },
                { head: "See Real Proof", text: "Monthly heatmaps, yearly grids, and animated report videos show every minute you earned." }
            ],
            tip: "Want to see the full Welcome overview page again? Tap 'Open Welcome Page' below anytime."
        },
        {
            id: "timer",
            tab: "Timer",
            title: "Animated Timer (Home)",
            why: "Helps you start studying without overthinking and keeps you locked in with calm scenery and gentle background sounds.",
            items: [
                { head: "Daily Goal & Today Clock", text: "The top clock adds up every minute you focus today. Tap 4h, 6h, 8h, or Edit to set your personal daily target." },
                { head: "Pick Mode & Subject", text: "Choose Pomodoro (timed focus + breaks) or Focus Flow (open stopwatch that saves when you finish). Tap Subject to tag your study topic or tap + Manage to add your own." },
                { head: "Living 2-Hour Worlds", text: "Press Start or Open Stage to enter Lone Boy, Pixel Express, or Skyline Observatory. The sky and soundscape shift automatically every 2 hours (0–2h, 2–4h, 4–6h, 6h+)." },
                { head: "Fold Bar & Floating Pill", text: "Tap Fold ⌄ inside the stage to shrink the controls and enjoy the view. If you switch to another page while the timer runs, a small draggable pill keeps your clock visible." }
            ],
            tip: "Even one short 25-minute block starts your daily streak. Use the task box to write the exact chapter you are working on."
        },
        {
            id: "todo",
            tab: "To-Do & Habit",
            title: "To-Do & Daily Habits",
            why: "Clears clutter from your head by separating today's one-time tasks from the daily habits you want to build for months.",
            items: [
                { head: "Today's To-Do List", text: "Add a task with an optional subject tag and short note. Tap the square checkbox to complete it—it celebrates and smoothly glides to the bottom so unfinished work stays on top." },
                { head: "Fast Swipes & Focus ▶", text: "On mobile, swipe a task right to mark done, or swipe left to delete (with Undo). Tap Focus ▶ on any task to send it straight to the Animated Timer." },
                { head: "Daily Habits & Dot Sheets", text: "Create repeatable habits (like Walking, Vocab, or Reading) and pick a flame color. Tap ✓ each day to light its flame and fill its dot sheet." },
                { head: "Rename Anytime (✎) & 10 Stages", text: "Tap ✎ on any habit to change its name or color without losing your streak. Finish all habits in a day to grow your Perfect Day Streak across 10 achievement stages (7 days to 365 days)." }
            ],
            tip: "Keep your To-Do list short—3 to 5 clear tasks per day beats an overwhelming list of 15."
        },
        {
            id: "zen",
            tab: "Zen Mode",
            title: "Zen Mode (Calm & Sleep)",
            why: "A tired or stressed mind cannot learn well. Zen Mode helps you breathe calmly, reset between study blocks, and fall asleep peacefully at night—without mixing into your study Analytics.",
            items: [
                { head: "Meditation & Blooming Garden", text: "Choose a duration (3m to 60m), pick 1 of 5 plants, and choose from 10 warm soundscapes. Finish the session to bloom your plant into your Zen Garden." },
                { head: "3D Flip Box Breathing", text: "Pick 5 to 20 breathing cycles (1 full box = 16 seconds: 4s Inhale, 4s Hold, 4s Exhale, 4s Hold). Tap the glowing box card—or the Peek button—to flip 180° and see your growing plant for 3.5 seconds before it flips back automatically." },
                { head: "Sleep Sounds (20 Warm Layers)", text: "Open the Sleep Sounds tab at bedtime. Tap multiple tiles (like Night Rain + Deep Brown + Distant Thunder) to mix them together, adjust each volume, save your mix, or set a gentle fade-out timer." },
                { head: "Today's Inspiring Read", text: "Every morning unlocks one fresh, practical 80–100 word read (cycling Day 1 to 62) to keep your mindset steady." }
            ],
            tip: "Use 5 cycles of Box Breathing (just 1 minute 20 seconds) before a tough mock test to calm your nerves fast."
        },
        {
            id: "analytics",
            tab: "Analytics",
            title: "Analytics (Progress & Calendar)",
            why: "Shows honest proof of your consistency so you can spot weak days, protect your streak on rest days, and see which subjects get the most time.",
            items: [
                { head: "Top 4 Summary Cards", text: "Track your live Current Streak alongside your Total Focus Time, Sessions Done, and Daily Average over the last 7 days." },
                { head: "Monthly 5-Shade Heatmap", text: "Starts every week on Monday and shows your total hours in the banner. Each day box displays your study time and shifts across 5 clear shades (0–2h lightest up to 8h+ deepest). Tap any past or current day to inspect it." },
                { head: "Day Off (✈️) & Delete Logs", text: "Taking a planned rest day? Select today or a past date and tap ✈️ Mark Day Off—your streak stays safe. You can also delete an accidental session using ✕ in the daily timeline." },
                { head: "Subject Mix & 12-Month Yearly Jump", text: "See your full-width Day Subject Mix bar below the calendar, and scroll to Yearly Overview to see every studied day of the year. Tap any past or current month card to smoothly jump the Monthly Calendar right to it." }
            ],
            tip: "Future dates and future months are automatically locked so your study records stay clean and accurate."
        },
        {
            id: "report",
            tab: "Reports",
            title: "Animated Video Reports",
            why: "Turns weeks and months of quiet study into a visual story you can watch back for motivation or save to your phone.",
            items: [
                { head: "Weekly, Monthly & Yearly Recaps", text: "Switch between Weekly, Monthly, or Yearly tabs and use the arrows to revisit any past period." },
                { head: "Scenes & Background Music", text: "Choose different animated visual scenes and soothing background tracks for your recap slides." },
                { head: "Download Video", text: "Tap Download Video to record and save your animated recap straight to your device." }
            ],
            tip: "Tap Preview Sample if you are new and want to see how a full animated recap looks before logging a full week."
        },
        {
            id: "settings",
            tab: "Settings",
            title: "Settings & Offline Install",
            why: "Lets you shape FocusFlow to match your study rhythm, sync across your phone and PC, and use the app even without internet.",
            items: [
                { head: "Timer & Alarm Setup", text: "Set your exact Focus, Short Break, and Long Break minutes, your daily goal, auto-start breaks, and test different gentle alarm chimes." },
                { head: "4 Dual-Tone Themes", text: "Tap the palette icon at the top right of any page to switch between Sage & Clay, Paper & Cobalt, Charcoal & Amber, and Harbor & Mint." },
                { head: "Cloud Sync Account", text: "Sign in or create an account in Settings to keep your focus logs, subjects, and preferences synced between phone and computer." },
                { head: "Install App Offline", text: "Tap Install App in the top bar (or Settings) to place FocusFlow on your home screen like a native app." }
            ],
            tip: "Your data is always saved locally on your device first, so FocusFlow works smoothly even when you are offline."
        }
    ];

    function detectCurrentPageId() {
        const file = (window.location.pathname || "").toLowerCase().split("/").pop() || "index.html";
        if (file === "welcome.html") return "welcome";
        if (file === "todo.html") return "todo";
        if (file === "zen.html") return "zen";
        if (file === "analytics.html") return "analytics";
        if (file === "report.html") return "report";
        if (file === "settings.html") return "settings";
        return "timer";
    }

    let modalEl = null;
    let activeTabId = detectCurrentPageId();

    function ensureModal() {
        if (modalEl) return modalEl;
        modalEl = document.createElement("div");
        modalEl.id = "ff-global-guide-modal";
        modalEl.className = "modal-backdrop hidden";
        modalEl.setAttribute("role", "dialog");
        modalEl.setAttribute("aria-modal", "true");
        modalEl.setAttribute("aria-label", "FocusFlow User Guide");

        modalEl.innerHTML = `
            <div class="modal-card guide-hub-card">
                <div class="modal-header">
                    <h2>FOCUSFLOW GUIDE</h2>
                    <button type="button" id="btn-ff-guide-close" class="icon-btn-sm" aria-label="Close Guide">✕</button>
                </div>

                <div id="ff-guide-tabs" class="guide-hub-tabs" role="tablist" aria-label="Guide Sections"></div>

                <div id="ff-guide-content" class="guide-hub-body"></div>

                <div class="guide-hub-footer">
                    <a href="welcome.html" class="btn-mini guide-welcome-link">Open Welcome Page</a>
                    <div class="guide-hub-nav">
                        <button type="button" id="btn-ff-guide-prev" class="btn-mini">← Prev</button>
                        <button type="button" id="btn-ff-guide-next" class="btn-primary guide-next-btn">Next →</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modalEl);

        modalEl.addEventListener("click", (e) => {
            if (e.target === modalEl) closeGuide();
        });
        document.getElementById("btn-ff-guide-close").addEventListener("click", closeGuide);

        document.getElementById("btn-ff-guide-prev").addEventListener("click", () => {
            const idx = GUIDE_PAGES.findIndex((p) => p.id === activeTabId);
            if (idx > 0) {
                activeTabId = GUIDE_PAGES[idx - 1].id;
                renderGuideModal();
            }
        });

        document.getElementById("btn-ff-guide-next").addEventListener("click", () => {
            const idx = GUIDE_PAGES.findIndex((p) => p.id === activeTabId);
            if (idx < GUIDE_PAGES.length - 1) {
                activeTabId = GUIDE_PAGES[idx + 1].id;
                renderGuideModal();
            } else {
                closeGuide();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && modalEl && !modalEl.classList.contains("hidden")) {
                closeGuide();
            }
        });

        return modalEl;
    }

    function renderGuideModal() {
        ensureModal();
        const tabsEl = document.getElementById("ff-guide-tabs");
        const bodyEl = document.getElementById("ff-guide-content");
        const prevBtn = document.getElementById("btn-ff-guide-prev");
        const nextBtn = document.getElementById("btn-ff-guide-next");

        const idx = Math.max(0, GUIDE_PAGES.findIndex((p) => p.id === activeTabId));
        const page = GUIDE_PAGES[idx];

        tabsEl.innerHTML = "";
        GUIDE_PAGES.forEach((p) => {
            const b = document.createElement("button");
            b.type = "button";
            b.role = "tab";
            b.className = `guide-tab-btn ${p.id === page.id ? "active" : ""}`;
            b.setAttribute("aria-selected", String(p.id === page.id));
            b.textContent = p.tab;
            b.addEventListener("click", () => {
                activeTabId = p.id;
                renderGuideModal();
            });
            tabsEl.appendChild(b);
        });

        bodyEl.innerHTML = `
            <div class="guide-page-head">
                <h3 class="guide-page-title">${page.title}</h3>
                <p class="guide-page-why">${page.why}</p>
            </div>
            <div class="guide-feature-list">
                ${page.items.map((it) => `
                    <div class="guide-feature-item">
                        <strong>${it.head}</strong>
                        <p>${it.text}</p>
                    </div>
                `).join("")}
            </div>
            <div class="guide-step-tip">${page.tip}</div>
        `;

        if (prevBtn) prevBtn.disabled = idx === 0;
        if (nextBtn) nextBtn.textContent = idx === GUIDE_PAGES.length - 1 ? "Got It ✓" : "Next →";
    }

    function openGuide(tabId) {
        activeTabId = tabId && GUIDE_PAGES.some((p) => p.id === tabId) ? tabId : detectCurrentPageId();
        renderGuideModal();
        modalEl.classList.remove("hidden");
    }

    function closeGuide() {
        if (modalEl) modalEl.classList.add("hidden");
    }

    window.FocusFlowGuide = {
        open: openGuide,
        close: closeGuide,
        detectCurrentPageId
    };
})();
