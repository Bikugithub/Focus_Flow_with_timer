// ==========================================
// FOCUSFLOW ANALYTICS INTERACTIVE UI (analytics-ui.js — v31)
// Glittering Theme Streak Glow • Collapsible Staggered 7-Day Drawer
// 7-Day/Month Day-Off Cap • Animated Session Timeline • Vertical Subject Bars
// ==========================================
(function () {
    if (!document.getElementById("dwa-card")) return;

    const MAX_DAYOFFS_PER_MONTH = 7;

    // ------------------------------------------
    // 1. GLITTERING CURRENT STREAK CONTROLLER
    // Glows when streak >= 1, turns completely OFF at 0
    // ------------------------------------------
    const streakCard = document.getElementById("an-streak-card");
    const streakValEl = document.getElementById("metric-streak");
    const streakStatusEl = document.getElementById("an-streak-status");

    function syncStreakGlow() {
        if (!streakCard || !streakValEl) return;
        const rawText = (streakValEl.textContent || "").trim();
        const num = parseInt(rawText, 10) || 0;
        const isActive = num >= 1;
        streakCard.classList.toggle("is-streak-active", isActive);
        if (streakStatusEl) {
            streakStatusEl.textContent = isActive ? "STREAK LIT" : "START TODAY";
        }
    }

    if (streakValEl) {
        const streakObs = new MutationObserver(syncStreakGlow);
        streakObs.observe(streakValEl, { childList: true, characterData: true, subtree: true });
    }

    // ------------------------------------------
    // 2. COLLAPSIBLE LAST 7 DAYS DRAWER (STAGGERED FLOATING POP-UP)
    // ------------------------------------------
    const btn7d = document.getElementById("btn-toggle-7days");
    const drawer7d = document.getElementById("an-7days-drawer");
    const preview7dEl = document.getElementById("an-7d-preview");
    const totalMinsEl = document.getElementById("metric-total-mins");
    const sessionsEl = document.getElementById("metric-sessions");
    let is7dOpen = false;

    function sync7dPreview() {
        if (!preview7dEl) return;
        const mins = (totalMinsEl?.textContent || "0 min").trim();
        const sess = (sessionsEl?.textContent || "0").trim();
        preview7dEl.textContent = `${mins} • ${sess} sessions`;
    }

    if (totalMinsEl) {
        new MutationObserver(sync7dPreview).observe(totalMinsEl, { childList: true, characterData: true, subtree: true });
    }
    if (sessionsEl) {
        new MutationObserver(sync7dPreview).observe(sessionsEl, { childList: true, characterData: true, subtree: true });
    }

    btn7d?.addEventListener("click", () => {
        is7dOpen = !is7dOpen;
        btn7d.setAttribute("aria-expanded", String(is7dOpen));
        btn7d.classList.toggle("is-open", is7dOpen);

        if (!drawer7d) return;
        if (is7dOpen) {
            drawer7d.classList.remove("hidden");
            // Restart staggered floating pop-up animation one by one
            const items = drawer7d.querySelectorAll(".an-pop-item");
            items.forEach((el, idx) => {
                el.classList.remove("is-popped");
                el.style.setProperty("--pop-delay", `${idx * 85}ms`);
                void el.offsetWidth;
                el.classList.add("is-popped");
            });
            // Trigger canvas resize so script.js redraws the 7-day focus chart cleanly
            requestAnimationFrame(() => {
                window.dispatchEvent(new Event("resize"));
            });
        } else {
            drawer7d.classList.add("hidden");
        }
    });

    // ------------------------------------------
    // 3. DAY OFF MONTHLY CAP (MAX 7 DAYS / MONTH)
    // ------------------------------------------
    const dayOffBtn = document.getElementById("btn-toggle-dayoff");
    const dayOffQuotaEl = document.getElementById("dwa-dayoff-quota");
    const dayOffLimitNotice = document.getElementById("dwa-dayoff-limit-notice");
    const dayOffBanner = document.getElementById("dwa-dayoff-notice");
    const calGridEl = document.getElementById("cal-days-grid");
    let limitTimer = null;

    function countMonthDayOffs() {
        if (!calGridEl) return 0;
        let count = 0;
        const cells = calGridEl.children;
        for (let i = 0; i < cells.length; i++) {
            const c = cells[i];
            if (!c) continue;
            const cls = (c.className || "").toLowerCase();
            const txt = c.textContent || "";
            if (cls.includes("dayoff") || cls.includes("day-off") || cls.includes("is-off") || txt.includes("✈")) {
                count++;
            }
        }
        return count;
    }

    function isSelectedDayOff() {
        if (dayOffBanner && !dayOffBanner.classList.contains("hidden")) return true;
        if (dayOffBtn) {
            const t = (dayOffBtn.textContent || "").toLowerCase();
            if (t.includes("clear") || t.includes("remove") || t.includes("unmark")) return true;
        }
        return false;
    }

    function syncDayOffQuota() {
        if (!dayOffQuotaEl) return;
        const used = countMonthDayOffs();
        dayOffQuotaEl.textContent = `${used}/${MAX_DAYOFFS_PER_MONTH} mo`;
        dayOffQuotaEl.classList.toggle("is-full", used >= MAX_DAYOFFS_PER_MONTH);
    }

    // Intercept Day Off click in capture phase BEFORE script.js toggles it
    dayOffBtn?.addEventListener("click", (e) => {
        const alreadyOff = isSelectedDayOff();
        const used = countMonthDayOffs();
        if (!alreadyOff && used >= MAX_DAYOFFS_PER_MONTH) {
            e.preventDefault();
            e.stopImmediatePropagation();
            if (dayOffLimitNotice) {
                dayOffLimitNotice.textContent = `Monthly limit reached (${MAX_DAYOFFS_PER_MONTH}/${MAX_DAYOFFS_PER_MONTH} Days Off used this month). Unmark another day first.`;
                dayOffLimitNotice.classList.remove("hidden");
                clearTimeout(limitTimer);
                limitTimer = setTimeout(() => dayOffLimitNotice.classList.add("hidden"), 4200);
            }
            dayOffBtn.classList.remove("is-shake");
            void dayOffBtn.offsetWidth;
            dayOffBtn.classList.add("is-shake");
            setTimeout(() => dayOffBtn.classList.remove("is-shake"), 320);
            return;
        }
        setTimeout(syncDayOffQuota, 40);
    }, true);

    if (calGridEl) {
        new MutationObserver(syncDayOffQuota).observe(calGridEl, { childList: true, subtree: true, attributes: true });
    }

    // ------------------------------------------
    // 4. ANIMATED FULL-HEIGHT SESSION TIMELINE
    // ------------------------------------------
    const timelineListEl = document.getElementById("dwa-timeline-list");
    let tlAnimLock = false;

    function animateTimelineItems() {
        if (!timelineListEl || tlAnimLock) return;
        tlAnimLock = true;
        const items = Array.from(timelineListEl.children);
        items.forEach((el, idx) => {
            if (el.classList.contains("dwa-timeline-empty")) return;
            el.classList.add("an-tl-node");
            el.style.setProperty("--tl-delay", `${Math.min(idx, 12) * 48}ms`);
        });
        setTimeout(() => { tlAnimLock = false; }, 30);
    }

    if (timelineListEl) {
        new MutationObserver(animateTimelineItems).observe(timelineListEl, { childList: true });
    }

    // ------------------------------------------
    // 5. VERTICAL SUBJECT BAR CHART (REPLACES FLAT HORIZONTAL BARS)
    // Reads segments rendered by script.js into #dwa-stacked-bar
    // ------------------------------------------
    const rawStackEl = document.getElementById("dwa-stacked-bar");
    const vBarsEl = document.getElementById("dwa-vertical-bars");
    const stackCaptionEl = document.getElementById("dwa-stack-caption");

    function parseMinutesFromText(txt) {
        const str = String(txt || "");
        let mins = 0;
        const hMatch = str.match(/(\d+(?:\.\d+)?)\s*h/i);
        const mMatch = str.match(/(\d+(?:\.\d+)?)\s*m/i);
        if (hMatch) mins += parseFloat(hMatch[1]) * 60;
        if (mMatch) mins += parseFloat(mMatch[1]);
        if (!hMatch && !mMatch) {
            const plain = str.match(/(\d+)/);
            if (plain) mins = parseInt(plain[1], 10);
        }
        return Math.max(0, Math.round(mins));
    }

    function formatMinsShort(m) {
        if (m >= 60) {
            const h = Math.floor(m / 60);
            const r = m % 60;
            return r > 0 ? `${h}h ${r}m` : `${h}h`;
        }
        return `${m}m`;
    }

    function renderVerticalSubjectBars() {
        if (!rawStackEl || !vBarsEl) return;

        const children = Array.from(rawStackEl.children).filter(
            (el) => !el.classList.contains("ghibli-empty") && el.textContent.trim().length > 0
        );

        if (!children.length || rawStackEl.classList.contains("is-empty")) {
            vBarsEl.innerHTML = `<div class="an-vbar-empty">No sessions logged on this day.</div>`;
            if (stackCaptionEl) stackCaptionEl.textContent = "Vertical breakdown";
            return;
        }

        const data = children.map((el, idx) => {
            const rawText = (el.textContent || "").trim();
            const parts = rawText.split(/[•·—-]/);
            const name = (parts[0] || `Subject ${idx + 1}`).trim();
            const mins = parseMinutesFromText(parts[1] || rawText);
            const cs = window.getComputedStyle(el);
            const color = el.style.backgroundColor || el.style.background || cs.backgroundColor || "var(--accent)";
            return { name, mins, color };
        }).filter((d) => d.mins > 0);

        if (!data.length) {
            vBarsEl.innerHTML = `<div class="an-vbar-empty">No sessions logged on this day.</div>`;
            return;
        }

        // Sort highest -> lowest for clean visual rhythm
        data.sort((a, b) => b.mins - a.mins);
        const maxMins = Math.max(...data.map((d) => d.mins), 1);
        const totalMins = data.reduce((s, d) => s + d.mins, 0);

        if (stackCaptionEl) {
            stackCaptionEl.textContent = `${data.length} subject${data.length === 1 ? "" : "s"} • ${formatMinsShort(totalMins)}`;
        }

        vBarsEl.innerHTML = "";
        data.forEach((item, idx) => {
            const hPct = Math.max(12, Math.round((item.mins / maxMins) * 100));
            const col = document.createElement("div");
            col.className = "an-vbar-col";
            col.style.setProperty("--vbar-delay", `${idx * 65}ms`);
            col.innerHTML = `
                <span class="an-vbar-val">${formatMinsShort(item.mins)}</span>
                <div class="an-vbar-track">
                    <div class="an-vbar-fill" style="height:${hPct}%; background:${item.color};"></div>
                </div>
                <span class="an-vbar-label" title="${item.name}">${item.name}</span>
            `;
            vBarsEl.appendChild(col);
        });
    }

    if (rawStackEl) {
        new MutationObserver(renderVerticalSubjectBars).observe(rawStackEl, {
            childList: true,
            subtree: true,
            attributes: true
        });
    }

    // Initial sync after script.js finishes its first render
    function runAllSyncs() {
        syncStreakGlow();
        sync7dPreview();
        syncDayOffQuota();
        animateTimelineItems();
        renderVerticalSubjectBars();
    }

    setTimeout(runAllSyncs, 60);
    setTimeout(runAllSyncs, 350);

    if (window.FocusFlowCloud && typeof window.FocusFlowCloud.onSynced === "function") {
        window.FocusFlowCloud.onSynced(() => setTimeout(runAllSyncs, 80));
    }
})();


    // ------------------------------------------
    // 6. KEEP ACTIVE THEME MIRRORED FOR ZERO-FLASH REFRESH
    // ------------------------------------------
    const themeObs = new MutationObserver(() => {
        const cur = document.documentElement.getAttribute("data-theme");
        if (cur) {
            try { localStorage.setItem("ff_theme_v3", cur); } catch (e) {}
        }
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
