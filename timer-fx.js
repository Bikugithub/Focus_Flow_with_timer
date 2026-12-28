// ==========================================
// FOCUSFLOW CORE & STUDY TIMER FX (timer-fx.js — v35)
// 1. Mobile Drawer State Sync (Tucks Biku & Keeps Sidebar Unblocked)
// 2. Rotating Animated Sidebar Motto
// 3. Clock Block 6-Stage 2-Hour Continuous Traveling Border Sync
// 4. Soft Ticker Transition Pulse for Lower 4 Dock Cards
// 5. Zero-Flash Theme Persistence Mirror
// ==========================================
(function () {
    // ------------------------------------------
    // 1. MOBILE DRAWER STATE SYNC
    // ------------------------------------------
    const backdrop = document.getElementById("sidebar-backdrop");
    function syncDrawerBodyClass() {
        if (!backdrop) return;
        const isOpen = !backdrop.classList.contains("hidden");
        document.body.classList.toggle("ff-drawer-open", isOpen);
    }

    if (backdrop) {
        syncDrawerBodyClass();
        new MutationObserver(syncDrawerBodyClass).observe(backdrop, {
            attributes: true,
            attributeFilter: ["class"]
        });
    }

    // ------------------------------------------
    // 2. ANIMATED SIDEBAR MOTTO CYCLER
    // ------------------------------------------
    const mottoEl = document.getElementById("sidebar-motto-text");
    if (mottoEl) {
        const mottos = [
            "Deep focus. Zero noise.",
            "One session at a time.",
            "Small blocks, big streaks.",
            "Calm mind. Sharp work.",
            "Protect your attention.",
            "Show up. Lock in. Win."
        ];
        let mottoIdx = 0;

        setInterval(() => {
            if (document.hidden || document.body.classList.contains("timer-running")) return;
            mottoIdx = (mottoIdx + 1) % mottos.length;
            mottoEl.classList.add("is-swapping");
            setTimeout(() => {
                mottoEl.textContent = mottos[mottoIdx];
                mottoEl.classList.remove("is-swapping");
            }, 340);
        }, 6000);
    }

    // ------------------------------------------
    // 3. CLOCK BLOCK 6-STAGE BORDER (EVERY 2H UP TO 12H+)
    // ------------------------------------------
    const clockFrame = document.getElementById("clock-stage-frame") || document.querySelector(".master-hero");
    const clockEl = document.getElementById("master-day-clock");
    const stageBadgeEl = document.getElementById("home-milestone-badge");

    const STAGE_LABELS = {
        "1": "0–2h STAGE",
        "2": "2–4h STAGE",
        "3": "4–6h STAGE",
        "4": "6–8h STAGE",
        "5": "8–10h STAGE",
        "6": "10–12h+ STAGE"
    };

    function parseClockHours(text) {
        const parts = String(text || "00:00:00").trim().split(":");
        const h = parseInt(parts[0], 10) || 0;
        const m = parseInt(parts[1], 10) || 0;
        const s = parseInt(parts[2], 10) || 0;
        return h + m / 60 + s / 3600;
    }

    function syncClockStage() {
        if (!clockFrame || !clockEl) return;
        const hrs = parseClockHours(clockEl.textContent);
        const stage =
            hrs < 2 ? "1" :
            hrs < 4 ? "2" :
            hrs < 6 ? "3" :
            hrs < 8 ? "4" :
            hrs < 10 ? "5" : "6";

        if (clockFrame.getAttribute("data-clock-stage") !== stage) {
            clockFrame.setAttribute("data-clock-stage", stage);
        }
        if (stageBadgeEl && STAGE_LABELS[stage]) {
            const current = (stageBadgeEl.textContent || "").trim();
            if (current !== STAGE_LABELS[stage]) {
                stageBadgeEl.textContent = STAGE_LABELS[stage];
            }
        }
    }

    if (clockFrame && clockEl) {
        syncClockStage();
        new MutationObserver(syncClockStage).observe(clockEl, {
            childList: true,
            characterData: true,
            subtree: true
        });
        setInterval(syncClockStage, 15000);
    }

    // ------------------------------------------
    // 4. SOFT TICKER FADE ON LOWER 4 DOCK CARDS
    // ------------------------------------------
    const tickerIds = ["ticker-reports", "ticker-todo", "ticker-habits", "ticker-timeline"];
    tickerIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        new MutationObserver(() => {
            if (document.body.classList.contains("timer-running")) return;
            el.classList.remove("is-tick-fade");
            void el.offsetWidth;
            el.classList.add("is-tick-fade");
        }).observe(el, { childList: true, characterData: true, subtree: true });
    });

    // ------------------------------------------
    // 5. ZERO-FLASH THEME PERSISTENCE MIRROR
    // ------------------------------------------
    new MutationObserver(() => {
        const cur = document.documentElement.getAttribute("data-theme");
        if (cur) {
            try {
                localStorage.setItem("ff_theme_v4", cur);
                localStorage.setItem("ff_theme_v3", cur);
            } catch (e) {}
        }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
