// ==========================================
// FOCUSFLOW CORE ENGINE (COMPLETE script.js — v65)
// Offline-Safe Auth (Never Wipes Local Data on Null Session)
// Global Left Sidebar (With Sleep Space) + 10s Auto-Animated Topbar Pill (Alerts -> Themes -> Settings)
// Mouse-Only Hover Pause (Zero Mobile Touch Freeze)
// 4 Dual-Tone Themes • Global Retro UI Tap SFX • Supabase Cross-Device Sync
// ==========================================
const SUPABASE_URL = "https://dsizxvpmmslojmrbfgkn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_IJHDHcuv4E92j8ZWSc6blA_BSb04AgZ";

const db = (typeof supabase !== "undefined" && SUPABASE_URL && SUPABASE_ANON_KEY)
    ? supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

const THEMES = [
    {
        id: "retro-sage",
        name: "Sage & Clay",
        tag: "LIGHT DUAL",
        swatch: "linear-gradient(115deg, #e6ece3 0% 50%, #c85a3a 50% 100%)"
    },
    {
        id: "mocha-journal",
        name: "Paper & Cobalt",
        tag: "LIGHT DUAL",
        swatch: "linear-gradient(115deg, #f2eadc 0% 50%, #2f5d9f 50% 100%)"
    },
    {
        id: "charcoal-desk",
        name: "Charcoal & Amber",
        tag: "DARK DUAL",
        swatch: "linear-gradient(115deg, #16181c 0% 50%, #e09f3e 50% 100%)"
    },
    {
        id: "slate-harbor",
        name: "Harbor & Mint",
        tag: "DARK DUAL",
        swatch: "linear-gradient(115deg, #121b26 0% 50%, #4ec4a0 50% 100%)"
    }
];

const BELL_ICON_SVG = `<svg class="morph-ico morph-bell" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`;
const PALETTE_ICON_SVG = `<svg class="morph-ico morph-palette" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`;
const HAMBURGER_ICON_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
const GEAR_ICON_SVG = `<svg class="morph-ico morph-gear" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;

const DEFAULT_LABELS = ["Study", "Coding", "Reading", "Work", "General"];
const DEFAULT_LABEL_COLORS = {
    Study: "#658fb3",
    Coding: "#5f8f7e",
    Reading: "#c99b5b",
    Work: "#b8748a",
    General: "#8979b3"
};

const USER_STORAGE_KEYS = [
    "ff_history",
    "ff_day_off_v1",
    "ff_todo_tasks_v1",
    "ff_forest_v1",
    "ff_habits_v1",
    "ff_zen_v1",
    "ff_zen_timer_v1",
    "ff_settings",
    "ff_custom_labels",
    "ff_label_colors",
    "ff_daily_goal",
    "ff_user_name",
    "ff_prefs_updated_at",
    "ff_theme_updated_at",
    "ff_unified_engine",
    "ff_unlocked_badges_v1",
    "ff_last_user_id"
];

const QUOTES = [
    { text: "Small focused blocks compounded daily build extraordinary results.", author: "FocusFlow" },
    { text: "Deep work is rare, valuable, and quietly transformative.", author: "Cal Newport" },
    { text: "Consistency beats intensity when building a lasting habit.", author: "FocusFlow" },
    { text: "Protect your attention—it is the rarest currency you own.", author: "FocusFlow" },
    { text: "One clean hour of focus is worth four scattered ones.", author: "FocusFlow" },
    { text: "Show up, start the clock, and let momentum handle the rest.", author: "FocusFlow" }
];

function loadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
        return fallback;
    }
}

function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

function getLocalDateKey(dateObj) {
    const d = dateObj ? new Date(dateObj) : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
}

function normalizeSettings(raw) {
    const s = raw || {};
    return {
        focus: Math.min(180, Math.max(1, parseInt(s.focus, 10) || 25)),
        short: Math.min(12, Math.max(5, parseInt(s.short, 10) || 5)),
        long: Math.min(50, Math.max(15, parseInt(s.long, 10) || 15)),
        sound: s.sound !== undefined ? Boolean(s.sound) : true,
        soundType: s.soundType || "chime",
        autoStart: Boolean(s.autoStart)
    };
}

function getContrastTextColor(hex) {
    if (!hex || typeof hex !== "string") return "#ffffff";
    let clean = hex.replace("#", "").trim();
    if (clean.length === 3) clean = clean.split("").map((c) => c + c).join("");
    if (clean.length !== 6) return "#ffffff";
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 158 ? "#1b1d1c" : "#ffffff";
}

function escapeHTML(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function migrateThemeId(id) {
    if (THEMES.some((t) => t.id === id)) return id;
    if (id === "cyber-crt" || id === "deep-ocean" || id === "nordic-slate") return "slate-harbor";
    if (id === "lofi-twilight" || id === "midnight-pine" || id === "twilight-plum" || id === "amber-dusk") return "charcoal-desk";
    if (id === "famicom-paper" || id === "warm-peach" || id === "rose-quartz" || id === "lavender-cloud") return "mocha-journal";
    return "retro-sage";
}

// ==========================================
// FIRST-TIME VISITOR WELCOME PAGE ROUTE
// ==========================================
(function checkFirstVisitWelcome() {
    try {
        const file = (window.location.pathname || "").toLowerCase().split("/").pop() || "index.html";
        if (file !== "index.html" && file !== "") return;
        if (localStorage.getItem("ff_welcome_seen") === "1") return;
        const existingLogs = loadJSON("ff_history", []);
        if (Array.isArray(existingLogs) && existingLogs.length > 0) {
            localStorage.setItem("ff_welcome_seen", "1");
            return;
        }
        window.location.replace("welcome.html");
    } catch (e) {}
})();

// ==========================================
// AUTO-LOAD BIKU FLOATING GUIDE ON EVERY PAGE
// ==========================================
let guideScriptPromise = null;
function ensureGuideLoaded() {
    if (window.FocusFlowGuide) return Promise.resolve(true);
    if (!guideScriptPromise) {
        guideScriptPromise = new Promise((resolve) => {
            const existing = document.querySelector('script[src*="guide.js"]');
            if (existing) {
                existing.addEventListener("load", () => resolve(true));
                return;
            }
            const s = document.createElement("script");
            s.src = "guide.js";
            s.onload = () => resolve(true);
            s.onerror = () => resolve(false);
            document.body.appendChild(s);
        });
    }
    return guideScriptPromise;
}

function openGlobalGuide(tabId) {
    ensureGuideLoaded().then(() => {
        if (window.FocusFlowGuide && typeof window.FocusFlowGuide.open === "function") {
            window.FocusFlowGuide.open(tabId);
        }
    });
}
window.FocusFlowOpenGuide = openGlobalGuide;

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => ensureGuideLoaded());
} else {
    ensureGuideLoaded();
}

// ==========================================
// GLOBAL LEFT SIDEBAR + TOPBAR ACTIONS SHELL (ALL PAGES)
// ==========================================
(function initGlobalSidebarShell() {
    const path = (window.location.pathname || "").toLowerCase();
    const file = path.split("/").pop() || "index.html";
    const tabs = [
        { href: "index.html",        label: "Study Timer",    match: ["", "index.html"] },
        { href: "todo.html",         label: "To-Do & Habits", match: ["todo.html", "history.html"] },
        { href: "zen.html",          label: "Mindfulness",    match: ["zen.html"] },
        { href: "sleep-space.html",  label: "Sleep Space",    match: ["sleep-space.html"] },
        { href: "analytics.html",    label: "Analytics",      match: ["analytics.html"] },
        { href: "report.html",       label: "Reports",        match: ["report.html"] },
        { href: "achievements.html", label: "Achievements",   match: ["achievements.html"] }
    ];

    const navHTML = tabs.map((t) => {
        const isAct = t.match.includes(file);
        return `<a href="${t.href}" class="nav-link${isAct ? " active" : ""}">${t.label}</a>`;
    }).join("");

    // Upgrade legacy .app-shell pages into the unified sidebar layout
    if (!document.getElementById("app-sidebar")) {
        const legacyShell = document.querySelector(".app-shell");
        const legacyNavbar = legacyShell ? legacyShell.querySelector(".navbar") : null;
        if (legacyShell && legacyNavbar) {
            document.body.classList.add("has-sidebar-layout");

            const backdrop = document.createElement("div");
            backdrop.className = "sidebar-backdrop hidden";
            backdrop.id = "sidebar-backdrop";
            backdrop.setAttribute("aria-hidden", "true");

            const frame = document.createElement("div");
            frame.className = "app-frame";

            const sidebar = document.createElement("aside");
            sidebar.className = "app-sidebar";
            sidebar.id = "app-sidebar";
            sidebar.setAttribute("aria-label", "Main Navigation");
            sidebar.innerHTML = `
                <div class="sidebar-top">
                    <a href="index.html" class="brand sidebar-brand">FOCUSFLOW</a>
                    <button type="button" id="btn-close-sidebar" class="icon-btn-sm sidebar-close-btn" aria-label="Close Menu">✕</button>
                </div>
                <nav class="nav-links sidebar-nav" aria-label="Primary Navigation">${navHTML}</nav>
                <div class="sidebar-footer">
                    <div class="sidebar-motto-box" aria-label="App Motto">
                        <span class="sidebar-motto-kicker">FOCUSFLOW</span>
                        <p id="sidebar-motto-text" class="sidebar-motto-text">Deep focus. Zero noise.</p>
                    </div>
                </div>
            `;

            const mainWrap = document.createElement("div");
            mainWrap.className = "app-main-wrap";

            legacyNavbar.classList.add("workspace-topbar");
            const oldNavLinks = legacyNavbar.querySelector(".nav-links");
            if (oldNavLinks) oldNavLinks.remove();
            const oldBrand = legacyNavbar.querySelector(".brand");

            const topbarLeft = document.createElement("div");
            topbarLeft.className = "topbar-left";

            const hamBtn = document.createElement("button");
            hamBtn.type = "button";
            hamBtn.id = "btn-mobile-menu";
            hamBtn.className = "icon-btn hamburger-btn";
            hamBtn.setAttribute("aria-label", "Open Navigation Menu");
            hamBtn.setAttribute("aria-expanded", "false");
            hamBtn.setAttribute("aria-controls", "app-sidebar");
            hamBtn.innerHTML = HAMBURGER_ICON_SVG;
            topbarLeft.appendChild(hamBtn);

            if (oldBrand) {
                oldBrand.classList.add("topbar-brand");
                topbarLeft.appendChild(oldBrand);
            } else {
                const b = document.createElement("a");
                b.href = "index.html";
                b.className = "brand topbar-brand";
                b.textContent = "FOCUSFLOW";
                topbarLeft.appendChild(b);
            }
            legacyNavbar.prepend(topbarLeft);

            legacyShell.parentNode.insertBefore(backdrop, legacyShell);
            legacyShell.parentNode.insertBefore(frame, legacyShell);
            frame.appendChild(sidebar);
            frame.appendChild(mainWrap);
            mainWrap.appendChild(legacyShell);
        }
    }

    document.querySelectorAll(".nav-links").forEach((el) => {
        el.innerHTML = navHTML;
    });

    // Ensure Install App + anchor buttons exist on every page
    const navActions = document.querySelector(".nav-actions");
    if (navActions) {
        navActions.querySelectorAll("#btn-global-guide, #btn-open-guide, .nav-help-btn").forEach((el) => el.remove());

        if (!document.getElementById("btn-install-app")) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.id = "btn-install-app";
            btn.className = "nav-install-btn";
            btn.title = "Install FocusFlow App";
            btn.textContent = "Install App";
            navActions.prepend(btn);
        }

        let gearBtn = document.getElementById("btn-nav-settings");
        if (!gearBtn) {
            gearBtn = document.createElement("a");
            gearBtn.id = "btn-nav-settings";
            gearBtn.href = "settings.html";
            gearBtn.className = "icon-btn";
            gearBtn.title = "Settings & Sync";
            gearBtn.setAttribute("aria-label", "Settings");
            gearBtn.innerHTML = GEAR_ICON_SVG;
            const themeBtn = document.getElementById("theme-toggle");
            if (themeBtn && themeBtn.parentNode === navActions) {
                navActions.insertBefore(gearBtn, themeBtn);
            } else {
                navActions.appendChild(gearBtn);
            }
        }
        gearBtn.classList.toggle("active", file === "settings.html");
    }

    // Mobile Hamburger Slide-Out Drawer
    const sidebarEl = document.getElementById("app-sidebar");
    const backdropEl = document.getElementById("sidebar-backdrop");
    const openBtn = document.getElementById("btn-mobile-menu");
    const closeBtn = document.getElementById("btn-close-sidebar");

    function setSidebarOpen(isOpen) {
        if (!sidebarEl) return;
        sidebarEl.classList.toggle("is-open", isOpen);
        backdropEl?.classList.toggle("hidden", !isOpen);
        document.body.classList.toggle("sidebar-open", isOpen);
        document.body.classList.toggle("ff-drawer-open", isOpen);
        openBtn?.setAttribute("aria-expanded", String(isOpen));
    }

    openBtn?.addEventListener("click", () => {
        setSidebarOpen(!sidebarEl?.classList.contains("is-open"));
    });
    closeBtn?.addEventListener("click", () => setSidebarOpen(false));
    backdropEl?.addEventListener("click", () => setSidebarOpen(false));
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && sidebarEl?.classList.contains("is-open")) {
            setSidebarOpen(false);
        }
    });

    // Retro Motto Once-on-Load Typewriter Animation
    const mottoEl = document.getElementById("sidebar-motto-text");
    if (mottoEl) {
        const fullMotto = "Deep focus. Zero noise.";
        const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) {
            mottoEl.textContent = fullMotto;
        } else {
            mottoEl.textContent = "";
            let idx = 0;
            const typeStep = () => {
                if (document.body.classList.contains("timer-running")) {
                    mottoEl.textContent = fullMotto;
                    return;
                }
                idx++;
                mottoEl.textContent = fullMotto.slice(0, idx);
                if (idx < fullMotto.length) {
                    setTimeout(typeStep, 42);
                }
            };
            setTimeout(typeStep, 180);
        }
    }
})();

// ==========================================
// GLOBAL APP STATE
// ==========================================
let settings = normalizeSettings(loadJSON("ff_settings", {}));
let historyLog = loadJSON("ff_history", []);
if (!Array.isArray(historyLog)) historyLog = [];

let dayOffMap = loadJSON("ff_day_off_v1", {});
if (!dayOffMap || typeof dayOffMap !== "object" || Array.isArray(dayOffMap)) dayOffMap = {};

let sessionLabels = loadJSON("ff_custom_labels", DEFAULT_LABELS.slice());
if (!Array.isArray(sessionLabels) || sessionLabels.length === 0) sessionLabels = DEFAULT_LABELS.slice();

let labelColors = Object.assign({}, DEFAULT_LABEL_COLORS, loadJSON("ff_label_colors", {}));
let dailyGoalMins = Math.min(960, Math.max(10, parseInt(localStorage.getItem("ff_daily_goal") || "360", 10) || 360));

let currentUser = null;
let userProfileName = (localStorage.getItem("ff_user_name") || "").trim();
let onPreferencesSynced = null;
let onAuthStateUpdated = null;
const cloudSyncListeners = [];

function getLabelColor(label) {
    if (labelColors[label]) return labelColors[label];
    const fallbackPalette = ["#658fb3", "#5f8f7e", "#c99b5b", "#b8748a", "#8979b3", "#b87b60", "#5b8d8a"];
    let hash = 0;
    const str = String(label || "General");
    for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
    return fallbackPalette[Math.abs(hash) % fallbackPalette.length];
}
window.getLabelColor = getLabelColor;
window.getContrastTextColor = getContrastTextColor;

window.FocusFlowSetDailyGoal = function (mins) {
    const val = Math.min(960, Math.max(10, parseInt(mins, 10) || 360));
    dailyGoalMins = val;
    try {
        localStorage.setItem("ff_daily_goal", String(val));
    } catch (e) {}
    scheduleCloudSync();
};

// ==========================================
// WEB AUDIO: GLOBAL UI TAP SFX, CHIMES, FANFARE & STUDY SOUNDSCAPES
// ==========================================
let sharedAudioCtx = null;
function getAudioCtx(allowCreate) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
        if (allowCreate === false) return null;
        try { sharedAudioCtx = new AudioCtx({ latencyHint: "playback" }); } catch (e) { sharedAudioCtx = new AudioCtx(); }
    }
    if (sharedAudioCtx.state === "suspended" && allowCreate !== false) {
        sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
}

// Common Soft Retro Tap Sound across all pages
let lastTapTs = 0;
function playUiTap() {
    if (!settings || !settings.sound) return;
    const nowMs = Date.now();
    if (nowMs - lastTapTs < 65) return;
    lastTapTs = nowMs;

    const ctx = getAudioCtx(true);
    if (!ctx) return;
    try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.035);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.055, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
    } catch (e) {}
}
window.FocusFlowPlayTap = playUiTap;

(function initGlobalTapSFX() {
    const TAP_SELECTOR = 'button, a.nav-link, a.icon-btn, a.study-dock-card, a.trophy-pill-link, a.report-launch-btn, a.home-sc-tile, summary, input[type="checkbox"], [role="tab"], [role="radio"]';
    const ZEN_NATIVE_SFX = ".zen-practice-btn, .zen-dur-btn, .zen-cycle-btn, #btn-zen-flip, #btn-open-trees, #btn-open-music, #btn-open-articles, #btn-open-garden, .zen-tree-card-btn, .gd-plot-cell, #zen-plot-ranges .todo-mini-filter, #zen-plot-tags .todo-mini-filter";

    document.addEventListener("pointerdown", (e) => {
        if (e.button && e.button !== 0) return;
        const target = e.target && e.target.closest ? e.target.closest(TAP_SELECTOR) : null;
        if (!target) return;
        if (target.disabled || target.getAttribute("aria-disabled") === "true") return;
        if (target.closest('[data-no-tap-sfx="1"]')) return;
        if (target.matches(ZEN_NATIVE_SFX)) return;
        playUiTap();
    }, true);
})();

function playChime(typeOverride) {
    if (!typeOverride && !settings.sound) return;
    const ctx = getAudioCtx(true);
    if (!ctx) return;

    const soundType = typeOverride || settings.soundType || "chime";
    const now = ctx.currentTime;

    function playTone(freq, startOffset, dur, wave, peakGain) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave || "sine";
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(0.0001, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(peakGain || 0.16, now + startOffset + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + dur + 0.05);
    }

    if (soundType === "bowl") {
        playTone(220, 0, 2.2, "sine", 0.2);
        playTone(442, 0.02, 1.9, "sine", 0.08);
        playTone(660, 0.04, 1.4, "triangle", 0.04);
    } else if (soundType === "crystal") {
        [1046.5, 1318.5, 1568, 2093].forEach((f, i) => playTone(f, i * 0.12, 0.9, "sine", 0.1));
    } else if (soundType === "gong") {
        playTone(130.8, 0, 2.5, "sine", 0.22);
        playTone(196, 0.05, 2.1, "triangle", 0.1);
    } else if (soundType === "harp") {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, i * 0.14, 1.0, "triangle", 0.12));
    } else if (soundType === "drops") {
        [680, 920, 760].forEach((f, i) => playTone(f, i * 0.22, 0.32, "sine", 0.14));
    } else {
        playTone(523.25, 0, 0.85, "sine", 0.16);
        playTone(659.25, 0.16, 0.95, "sine", 0.14);
        playTone(783.99, 0.32, 1.25, "sine", 0.14);
    }
}

function playGoalFanfare() {
    if (!settings.sound) return;
    const ctx = getAudioCtx(true);
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [
        { f: 523.25, t: 0.00, d: 0.32, w: "triangle", g: 0.16 },
        { f: 659.25, t: 0.13, d: 0.32, w: "triangle", g: 0.16 },
        { f: 783.99, t: 0.26, d: 0.36, w: "triangle", g: 0.18 },
        { f: 1046.5, t: 0.42, d: 0.95, w: "triangle", g: 0.20 },
        { f: 523.25, t: 0.42, d: 0.95, w: "sine",     g: 0.11 },
        { f: 783.99, t: 0.42, d: 0.95, w: "sine",     g: 0.10 }
    ];

    notes.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = n.w;
        osc.frequency.setValueAtTime(n.f, now + n.t);
        gain.gain.setValueAtTime(0.0001, now + n.t);
        gain.gain.exponentialRampToValueAtTime(n.g, now + n.t + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + n.t);
        osc.stop(now + n.t + n.d + 0.05);
    });
}
window.playGoalFanfare = playGoalFanfare;

(function initFocusFlowAudio() {
    let activeChannel = null;

    function createNoiseBuffer(ctx, color) {
        const len = ctx.sampleRate * 6;
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, last = 0;
        for (let i = 0; i < len; i++) {
            const white = Math.random() * 2 - 1;
            if (color === "brown") {
                last = (last + 0.02 * white) * 0.996;
                data[i] = last;
            } else {
                b0 = 0.997 * b0 + white * 0.029;
                b1 = 0.985 * b1 + white * 0.032;
                b2 = 0.950 * b2 + white * 0.048;
                data[i] = b0 + b1 + b2 + white * 0.015;
            }
        }
        let peak = 0.0001;
        for (let i = 0; i < len; i++) {
            const a = Math.abs(data[i]);
            if (a > peak) peak = a;
        }
        const norm = 0.78 / peak;
        for (let i = 0; i < len; i++) data[i] *= norm;
        return buf;
    }

    function teardownChannel(ch, fadeSec) {
        if (!ch) return;
        ch.timers.forEach((id) => clearInterval(id));
        ch.timers = [];
        try {
            const now = ch.ctx.currentTime;
            ch.masterGain.gain.cancelScheduledValues(now);
            ch.masterGain.gain.setValueAtTime(Math.max(0.0001, ch.masterGain.gain.value), now);
            ch.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);
        } catch (e) {}

        setTimeout(() => {
            ch.sources.forEach((s) => {
                try { s.stop(); } catch (e) {}
                try { s.disconnect(); } catch (e) {}
            });
            try { ch.masterGain.disconnect(); } catch (e) {}
        }, Math.round((fadeSec + 0.15) * 1000));
    }

    function buildChannel(ctx, trackId, targetGain) {
        const masterGain = ctx.createGain();
        const now = ctx.currentTime;
        masterGain.gain.setValueAtTime(0.0001, now);
        masterGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, targetGain), now + 1.2);
        masterGain.connect(ctx.destination);

        const sources = [];
        const timers = [];

        function addNoiseLayer(color, filterType, freq, qVal, gainVal, lfoRate, lfoDepth) {
            const src = ctx.createBufferSource();
            src.buffer = createNoiseBuffer(ctx, color);
            src.loop = true;

            const flt = ctx.createBiquadFilter();
            flt.type = filterType;
            flt.frequency.value = freq;
            if (qVal) flt.Q.value = qVal;

            const g = ctx.createGain();
            g.gain.value = gainVal;

            if (lfoRate && lfoDepth) {
                const lfo = ctx.createOscillator();
                const lfoG = ctx.createGain();
                lfo.frequency.value = lfoRate;
                lfoG.gain.value = lfoDepth;
                lfo.connect(lfoG);
                lfoG.connect(flt.frequency);
                lfo.start();
                sources.push(lfo);
            }

            src.connect(flt);
            flt.connect(g);
            g.connect(masterGain);
            src.start();
            sources.push(src);
        }

        function addSoftNote(freq, dur, wave, peak) {
            if (ctx.state !== "running") return;
            const t0 = ctx.currentTime;
            const osc = ctx.createOscillator();
            const flt = ctx.createBiquadFilter();
            const g = ctx.createGain();
            osc.type = wave || "sine";
            osc.frequency.setValueAtTime(freq, t0);
            flt.type = "lowpass";
            flt.frequency.value = 1800;

            g.gain.setValueAtTime(0.0001, t0);
            g.gain.exponentialRampToValueAtTime(peak || 0.08, t0 + 0.14);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

            osc.connect(flt);
            flt.connect(g);
            g.connect(masterGain);
            osc.start(t0);
            osc.stop(t0 + dur + 0.08);
        }

        if (trackId === "dawn") {
            addNoiseLayer("pink", "bandpass", 420, 1.1, 0.36, 0.12, 140);
            const scale = [523.25, 587.33, 659.25, 783.99, 880.0];
            let step = 0;
            timers.push(setInterval(() => {
                const f = scale[(step * 2 + (step % 3)) % scale.length];
                addSoftNote(f, 2.8, "sine", 0.065);
                step++;
            }, 4200));
        } else if (trackId === "lakeside") {
            addNoiseLayer("brown", "lowpass", 480, 0.8, 0.45, 0.18, 170);
            const chords = [
                [261.63, 329.63, 392.0],
                [220.0,  261.63, 329.63],
                [174.61, 220.0,  261.63],
                [196.0,  246.94, 293.66]
            ];
            let cIdx = 0;
            const playPad = () => {
                chords[cIdx % chords.length].forEach((f) => addSoftNote(f, 4.6, "sine", 0.045));
                cIdx++;
            };
            playPad();
            timers.push(setInterval(playPad, 4400));
        } else if (trackId === "rain") {
            addNoiseLayer("pink", "bandpass", 1050, 0.65, 0.44, 0.09, 120);
            addNoiseLayer("brown", "lowpass", 360, 0.7, 0.34, 0.14, 70);
            timers.push(setInterval(() => {
                const f = 1400 + Math.random() * 900;
                addSoftNote(f, 0.14, "sine", 0.025);
            }, 680));
        } else {
            addNoiseLayer("brown", "lowpass", 260, 0.9, 0.36, 0.08, 60);
            [130.81, 196.0, 261.63].forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const flt = ctx.createBiquadFilter();
                const g = ctx.createGain();
                osc.type = "sine";
                osc.frequency.value = freq;
                flt.type = "lowpass";
                flt.frequency.value = 520;
                g.gain.value = idx === 0 ? 0.085 : 0.032;
                osc.connect(flt);
                flt.connect(g);
                g.connect(masterGain);
                osc.start();
                sources.push(osc);
            });
        }

        return { ctx, trackId, masterGain, sources, timers };
    }

    window.FocusFlowAudio = {
        setTrack(trackId, effectiveVol, allowUnlock) {
            const ctx = getAudioCtx(allowUnlock);
            if (!ctx) return;
            const scaledGain = Math.max(0.0001, Math.min(0.65, Number(effectiveVol || 0) * 0.52));

            if (activeChannel && activeChannel.trackId === trackId) {
                try {
                    activeChannel.masterGain.gain.setTargetAtTime(scaledGain, ctx.currentTime, 0.22);
                } catch (e) {}
                return;
            }

            if (activeChannel) teardownChannel(activeChannel, 1.2);
            activeChannel = buildChannel(ctx, trackId, scaledGain);
        },
        stop() {
            if (!activeChannel) return;
            const old = activeChannel;
            activeChannel = null;
            teardownChannel(old, 0.35);
        }
    };

    window.addEventListener("beforeunload", () => {
        if (window.FocusFlowAudio) window.FocusFlowAudio.stop();
    });
})();

// ==========================================
// MULTI-USER ISOLATED CROSS-DEVICE SUPABASE SYNC ENGINE (OFFLINE-SAFE)
// ==========================================
let pendingCloudTimer = null;
let isApplyingCloudPull = false;
let lastCloudPullMs = 0;
let lastSyncedUserId = null;
let activeHydrationPromise = null;

const CLOUD_WATCH_KEYS = {
    "ff_todo_tasks_v1": true,
    "ff_habits_v1": true,
    "ff_zen_v1": true,
    "ff_day_off_v1": true
};

(function initAutoLocalToCloudBridge() {
    try {
        const origSetItem = Storage.prototype.setItem;
        Storage.prototype.setItem = function (key, value) {
            origSetItem.apply(this, arguments);
            if (this === window.localStorage && !isApplyingCloudPull && CLOUD_WATCH_KEYS[key]) {
                if (key === "ff_day_off_v1") {
                    try { dayOffMap = JSON.parse(value) || {}; } catch (e) {}
                }
                scheduleCloudSync();
            }
        };
    } catch (e) {}
})();

function wipeLocalUserData() {
    clearTimeout(pendingCloudTimer);
    pendingCloudTimer = null;
    isApplyingCloudPull = true;
    try {
        USER_STORAGE_KEYS.forEach((k) => {
            try { localStorage.removeItem(k); } catch (e) {}
        });

        settings = normalizeSettings({});
        historyLog = [];
        dayOffMap = {};
        sessionLabels = DEFAULT_LABELS.slice();
        labelColors = Object.assign({}, DEFAULT_LABEL_COLORS);
        dailyGoalMins = 360;
        userProfileName = "";

        applyTheme("retro-sage", false);
    } finally {
        isApplyingCloudPull = false;
    }

    if (typeof onPreferencesSynced === "function") onPreferencesSynced();
    cloudSyncListeners.forEach((fn) => { try { fn(null); } catch (e) {} });
    if (window.FocusFlowEngine) window.FocusFlowEngine.onSettingsChanged();
}

function setUserProfileFromAuth(user) {
    const meta = (user && user.user_metadata) || {};
    const metaName = (meta.full_name || meta.name || "").trim();
    userProfileName = metaName;
    try {
        if (metaName) localStorage.setItem("ff_user_name", metaName);
        else localStorage.removeItem("ff_user_name");
    } catch (e) {}
}

function cleanOAuthUrlParams() {
    try {
        if (window.location.search.includes("code=") || window.location.hash.includes("access_token=")) {
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    } catch (e) {}
}

function buildCloudPrefsPayload() {
    const todoTasks = loadJSON("ff_todo_tasks_v1", []);
    const habitsState = loadJSON("ff_habits_v1", {});
    const zenState = loadJSON("ff_zen_v1", {});
    return {
        user_id: currentUser.id,
        theme: migrateThemeId(localStorage.getItem("ff_theme_v4") || localStorage.getItem("ff_theme_v3") || document.documentElement.getAttribute("data-theme")),
        settings,
        labels: sessionLabels,
        label_colors: labelColors,
        daily_goal: dailyGoalMins,
        day_off_dates: dayOffMap,
        todo_tasks: Array.isArray(todoTasks) ? todoTasks : [],
        habits_state: habitsState && typeof habitsState === "object" ? habitsState : {},
        zen_state: zenState && typeof zenState === "object" ? zenState : {},
        updated_at: new Date().toISOString()
    };
}

async function savePreferencesToCloud() {
    if (!db || !currentUser) return;
    try {
        await db.from("user_preferences").upsert(buildCloudPrefsPayload(), { onConflict: "user_id" });
    } catch (e) {}
}

function scheduleCloudSync() {
    try { localStorage.setItem("ff_prefs_updated_at", String(Date.now())); } catch (e) {}
    if (!db || !currentUser) return;
    clearTimeout(pendingCloudTimer);
    pendingCloudTimer = setTimeout(() => { savePreferencesToCloud(); }, 550);
}

window.FocusFlowCloud = {
    isSignedIn() { return Boolean(db && currentUser); },
    saveField(colName, value) {
        isApplyingCloudPull = true;
        try {
            if (colName === "day_off_dates" && value && typeof value === "object") {
                dayOffMap = value;
                saveJSON("ff_day_off_v1", dayOffMap);
            } else if (colName === "todo_tasks" && Array.isArray(value)) {
                saveJSON("ff_todo_tasks_v1", value);
            } else if (colName === "habits_state" && value && typeof value === "object") {
                saveJSON("ff_habits_v1", value);
            } else if (colName === "zen_state" && value && typeof value === "object") {
                saveJSON("ff_zen_v1", value);
            }
        } finally {
            isApplyingCloudPull = false;
        }
        scheduleCloudSync();
    },
    onSynced(cb) {
        if (typeof cb === "function") cloudSyncListeners.push(cb);
    }
};

async function syncPreferencesFromCloud(forceCloudWins) {
    if (!db || !currentUser) return;
    lastCloudPullMs = Date.now();
    try {
        const { data, error } = await db
            .from("user_preferences")
            .select("*")
            .eq("user_id", currentUser.id)
            .maybeSingle();
        if (error) return;

        if (!data) {
            await savePreferencesToCloud();
            return;
        }

        const cloudTs = data.updated_at ? new Date(data.updated_at).getTime() : 0;
        const localThemeTs = parseInt(localStorage.getItem("ff_theme_updated_at") || "0", 10) || 0;
        const localPrefsTs = parseInt(localStorage.getItem("ff_prefs_updated_at") || "0", 10) || 0;

        if (forceCloudWins || cloudTs >= localThemeTs) {
            applyTheme(migrateThemeId(data.theme || "retro-sage"), false);
            if (cloudTs > 0) localStorage.setItem("ff_theme_updated_at", String(cloudTs));
        } else if (localThemeTs > cloudTs) {
            savePreferencesToCloud();
        }

        if (forceCloudWins || cloudTs >= localPrefsTs) {
            isApplyingCloudPull = true;
            try {
                settings = normalizeSettings(data.settings || {});
                saveJSON("ff_settings", settings);

                sessionLabels = (Array.isArray(data.labels) && data.labels.length)
                    ? data.labels
                    : DEFAULT_LABELS.slice();
                saveJSON("ff_custom_labels", sessionLabels);

                labelColors = Object.assign({}, DEFAULT_LABEL_COLORS, (data.label_colors && typeof data.label_colors === "object") ? data.label_colors : {});
                saveJSON("ff_label_colors", labelColors);

                dailyGoalMins = Math.min(960, Math.max(10, parseInt(data.daily_goal, 10) || 360));
                localStorage.setItem("ff_daily_goal", String(dailyGoalMins));

                dayOffMap = (data.day_off_dates && typeof data.day_off_dates === "object" && !Array.isArray(data.day_off_dates))
                    ? data.day_off_dates
                    : {};
                saveJSON("ff_day_off_v1", dayOffMap);

                const nextTodo = Array.isArray(data.todo_tasks) ? data.todo_tasks : [];
                saveJSON("ff_todo_tasks_v1", nextTodo);

                const nextHabits = (data.habits_state && typeof data.habits_state === "object" && !Array.isArray(data.habits_state))
                    ? data.habits_state
                    : {};
                saveJSON("ff_habits_v1", nextHabits);

                const nextZen = (data.zen_state && typeof data.zen_state === "object" && !Array.isArray(data.zen_state))
                    ? data.zen_state
                    : {};
                saveJSON("ff_zen_v1", nextZen);

                localStorage.setItem("ff_prefs_updated_at", String(cloudTs || Date.now()));
            } finally {
                isApplyingCloudPull = false;
            }

            if (typeof onPreferencesSynced === "function") onPreferencesSynced();
            cloudSyncListeners.forEach((fn) => { try { fn(data); } catch (e) {} });
            if (window.FocusFlowEngine) window.FocusFlowEngine.onSettingsChanged();
        } else if (localPrefsTs > cloudTs) {
            savePreferencesToCloud();
        }
    } catch (e) {}
}

async function syncLogsFromCloud() {
    if (!db || !currentUser) return historyLog;
    try {
        const { data, error } = await db
            .from("focus_logs")
            .select("*")
            .eq("user_id", currentUser.id)
            .order("created_at", { ascending: false });
        if (!error && Array.isArray(data)) {
            historyLog = data.map((row) => ({
                id: row.id,
                date: row.date,
                time: row.time || "",
                minutes: Number(row.minutes) || 0,
                label: row.label || "General",
                task: row.task || "Focused Session",
                created_at: row.created_at
            }));
            saveJSON("ff_history", historyLog);
            cloudSyncListeners.forEach((fn) => { try { fn(null); } catch (e) {} });
        }
    } catch (e) {}
    return historyLog;
}

async function addLogToCloud(entry) {
    if (!db || !currentUser) return entry;
    try {
        const { data, error } = await db
            .from("focus_logs")
            .insert({
                user_id: currentUser.id,
                date: entry.date,
                time: entry.time,
                minutes: entry.minutes,
                label: entry.label,
                task: entry.task
            })
            .select()
            .single();
        if (!error && data) {
            return Object.assign({}, entry, { id: data.id, created_at: data.created_at });
        }
    } catch (e) {}
    return entry;
}

async function deleteLogFromCloud(id) {
    if (!db || !currentUser) return;
    try {
        await db.from("focus_logs").delete().eq("id", id).eq("user_id", currentUser.id);
    } catch (e) {}
}

async function clearLogsFromCloud() {
    if (!db || !currentUser) return;
    try {
        await db.from("focus_logs").delete().eq("user_id", currentUser.id);
    } catch (e) {}
}

function hydrateSignedInSession(user, isExplicitFreshSignIn) {
    if (!user) return Promise.resolve(null);

    if (activeHydrationPromise && lastSyncedUserId === user.id && !isExplicitFreshSignIn) {
        return activeHydrationPromise;
    }

    const prevUid = localStorage.getItem("ff_last_user_id") || "";
    const switchedAccount = Boolean(prevUid && prevUid !== user.id);

    if (switchedAccount) {
        wipeLocalUserData();
    }

    currentUser = user;
    lastSyncedUserId = user.id;
    try { localStorage.setItem("ff_last_user_id", user.id); } catch (e) {}
    setUserProfileFromAuth(user);

    if (typeof onAuthStateUpdated === "function") {
        onAuthStateUpdated(isExplicitFreshSignIn ? "Syncing your account..." : "");
    }

    const forceCloudWins = Boolean(switchedAccount || isExplicitFreshSignIn || !prevUid);

    activeHydrationPromise = (async () => {
        await syncPreferencesFromCloud(forceCloudWins);
        await syncLogsFromCloud();
        cleanOAuthUrlParams();

        if (typeof onPreferencesSynced === "function") onPreferencesSynced();
        if (typeof onAuthStateUpdated === "function") {
            onAuthStateUpdated(isExplicitFreshSignIn ? "Signed in and synced across all modes." : "");
        }
        return currentUser;
    })().finally(() => {
        activeHydrationPromise = null;
    });

    return activeHydrationPromise;
}

// Offline-Safe Auth Init: never wipes local data if getSession() returns null while offline or refreshing
const authReady = (async function initAuth() {
    if (!db) return null;
    try {
        const isOAuthReturn = window.location.search.includes("code=") || window.location.hash.includes("access_token=");
        const { data, error } = await db.auth.getSession();
        if (error) return null;
        const sessionUser = data && data.session ? data.session.user : null;

        if (sessionUser) {
            await hydrateSignedInSession(sessionUser, isOAuthReturn);
        }
    } catch (e) {}
    return currentUser;
})();

if (db && db.auth && typeof db.auth.onAuthStateChange === "function") {
    db.auth.onAuthStateChange((event, session) => {
        if (event === "SIGNED_IN" && session && session.user) {
            const isOAuthReturn = window.location.search.includes("code=") || window.location.hash.includes("access_token=");
            if (lastSyncedUserId !== session.user.id || isOAuthReturn) {
                setTimeout(() => {
                    hydrateSignedInSession(session.user, isOAuthReturn);
                }, 0);
            }
        } else if (event === "SIGNED_OUT") {
            currentUser = null;
            lastSyncedUserId = null;
            if (typeof onAuthStateUpdated === "function") {
                onAuthStateUpdated("");
            }
        }
    });
}

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && currentUser && Date.now() - lastCloudPullMs > 30000) {
        syncPreferencesFromCloud(false);
        syncLogsFromCloud();
    }
});

// ==========================================
// 10-SECOND AUTO-ANIMATED TOPBAR PILL (ALERTS -> THEMES -> SETTINGS)
// + COMPACT 2x2 DUAL-TONE THEME POPOVER
// ==========================================
function applyTheme(themeId, shouldSync) {
    const valid = migrateThemeId(themeId);
    document.documentElement.setAttribute("data-theme", valid);
    try {
        localStorage.setItem("ff_theme_v4", valid);
        localStorage.setItem("ff_theme_v3", valid);
        if (shouldSync !== false) {
            localStorage.setItem("ff_theme_updated_at", String(Date.now()));
        }
    } catch (e) {}

    document.querySelectorAll(".theme-circle-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-theme-pick") === valid);
    });
    if (shouldSync !== false) scheduleCloudSync();
}

let topToastTimer = null;
function showTopToast(msg) {
    if (!msg) return;
    let toast = document.getElementById("ff-top-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "ff-top-toast";
        toast.className = "ff-top-toast hidden";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.remove("hidden");
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    clearTimeout(topToastTimer);
    topToastTimer = setTimeout(() => {
        toast.classList.remove("is-visible");
        setTimeout(() => toast.classList.add("hidden"), 240);
    }, 3000);
}
window.FocusFlowTopToast = showTopToast;

(function initThemePopoverAndMorphPill() {
    const saved = migrateThemeId(localStorage.getItem("ff_theme_v4") || localStorage.getItem("ff_theme_v3"));
    applyTheme(saved, false);

    const toggleBtn = document.getElementById("theme-toggle");
    const settingsBtn = document.getElementById("btn-nav-settings");
    const navActions = (toggleBtn && toggleBtn.parentElement) || document.querySelector(".nav-actions");
    if (!navActions) return;

    // Hide legacy separate Settings & Theme icon buttons (keep in DOM as anchors for Biku button placement)
    if (toggleBtn) toggleBtn.classList.add("ff-morph-replaced");
    if (settingsBtn) settingsBtn.classList.add("ff-morph-replaced");

    // Build Theme Popover anchored inside .nav-actions
    const popover = document.createElement("div");
    popover.className = "theme-popover hidden";
    popover.innerHTML = `
        <div class="theme-popover-title">DUAL-TONE THEMES</div>
        <div class="theme-popover-grid">
            ${THEMES.map((t) => `
                <button type="button" class="theme-circle-btn" data-theme-pick="${t.id}">
                    <span class="theme-circle-dot" style="background:${t.swatch}"></span>
                    <span class="theme-circle-name">${t.name}</span>
                    <span class="theme-circle-tag">${t.tag}</span>
                </button>
            `).join("")}
        </div>
    `;
    navActions.appendChild(popover);
    applyTheme(saved, false);

    // Build Single 10-Second Auto-Animated Morph Pill (Alerts -> Themes -> Settings)
    const morphBtn = document.createElement("button");
    morphBtn.type = "button";
    morphBtn.id = "btn-top-morph";
    morphBtn.className = "top-morph-btn";
    morphBtn.setAttribute("data-morph-mode", "alerts");
    navActions.appendChild(morphBtn);

    const MORPH_MODES = [
        { id: "alerts",   label: "Alerts",   icon: BELL_ICON_SVG,    title: "Tap to toggle Push Alerts" },
        { id: "themes",   label: "Themes",   icon: PALETTE_ICON_SVG, title: "Tap to switch Dual-Tone Themes" },
        { id: "settings", label: "Settings", icon: GEAR_ICON_SVG,    title: "Tap to open Settings & Sync" }
    ];

    let modeIdx = 0;
    let isHovering = false;

    function isAlertsActive() {
        try {
            if (window.FocusFlowBikuEngine && typeof window.FocusFlowBikuEngine.getGuardianState === "function") {
                return Boolean(window.FocusFlowBikuEngine.getGuardianState().enabled);
            }
            const b = loadJSON("ff_biku_settings_v1", {});
            return Boolean(b && b.guardianEnabled && typeof Notification !== "undefined" && Notification.permission === "granted");
        } catch (e) {
            return false;
        }
    }

    function renderMorphState(animate) {
        const cur = MORPH_MODES[modeIdx];
        const alertsOn = isAlertsActive();

        const paint = () => {
            morphBtn.setAttribute("data-morph-mode", cur.id);
            morphBtn.title = cur.title;
            morphBtn.setAttribute("aria-label", cur.title);
            morphBtn.classList.toggle("is-alerts-on", cur.id === "alerts" && alertsOn);
            morphBtn.innerHTML = `
                <span class="morph-ico-wrap">${cur.icon}${cur.id === "alerts" ? `<span class="morph-alert-dot${alertsOn ? " is-on" : ""}" aria-hidden="true"></span>` : ""}</span>
                <span class="morph-lbl">${cur.label}</span>
            `;
        };

        if (!animate) {
            paint();
            return;
        }
        morphBtn.classList.add("is-swapping");
        setTimeout(() => {
            paint();
            morphBtn.classList.remove("is-swapping");
        }, 170);
    }

    async function handleToggleAlerts() {
        if (window.FocusFlowBikuEngine && typeof window.FocusFlowBikuEngine.setGuardianEnabled === "function") {
            const st = window.FocusFlowBikuEngine.getGuardianState();
            const res = await window.FocusFlowBikuEngine.setGuardianEnabled(!st.enabled);
            showTopToast(res && res.message ? res.message : (!st.enabled ? "Push Alerts enabled ✓" : "Push Alerts paused."));
            renderMorphState(false);
            if (window.FocusFlowGuide && typeof window.FocusFlowGuide.refresh === "function") {
                window.FocusFlowGuide.refresh();
            }
            return;
        }

        if (typeof Notification === "undefined") {
            showTopToast("Push notifications are not supported on this browser.");
            return;
        }

        const bSet = loadJSON("ff_biku_settings_v1", {});
        const currentlyOn = Boolean(bSet.guardianEnabled && Notification.permission === "granted");
        if (currentlyOn) {
            bSet.guardianEnabled = false;
            saveJSON("ff_biku_settings_v1", bSet);
            showTopToast("Push Alerts turned off.");
            renderMorphState(false);
            return;
        }

        try {
            const perm = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
            if (perm === "granted") {
                bSet.guardianEnabled = true;
                saveJSON("ff_biku_settings_v1", bSet);
                showTopToast("Push Alerts enabled ✓");
            } else {
                showTopToast("Notification permission blocked in browser settings.");
            }
        } catch (e) {
            showTopToast("Could not enable Push Alerts right now.");
        }
        renderMorphState(false);
    }

    // Mouse-only hover pause so mobile touch taps never lock the 10-second cycle
    morphBtn.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") isHovering = true; });
    morphBtn.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") isHovering = false; });

    morphBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const cur = MORPH_MODES[modeIdx];
        if (cur.id === "alerts") {
            popover.classList.add("hidden");
            morphBtn.classList.remove("is-popover-open");
            handleToggleAlerts();
        } else if (cur.id === "themes") {
            const isOpen = !popover.classList.contains("hidden");
            popover.classList.toggle("hidden", isOpen);
            morphBtn.classList.toggle("is-popover-open", !isOpen);
        } else {
            popover.classList.add("hidden");
            morphBtn.classList.remove("is-popover-open");
            const file = (window.location.pathname || "").toLowerCase().split("/").pop() || "";
            if (file === "settings.html") {
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
                window.location.href = "settings.html";
            }
        }
    });

    popover.addEventListener("click", (e) => {
        const btn = e.target.closest(".theme-circle-btn");
        if (!btn) return;
        applyTheme(btn.getAttribute("data-theme-pick"), true);
        popover.classList.add("hidden");
        morphBtn.classList.remove("is-popover-open");
    });

    document.addEventListener("click", (e) => {
        if (!popover.contains(e.target) && !morphBtn.contains(e.target)) {
            popover.classList.add("hidden");
            morphBtn.classList.remove("is-popover-open");
        }
    });

    renderMorphState(false);

    // 10-second full cycle (3 states x ~3.33s each)
    setInterval(() => {
        const isPopOpen = !popover.classList.contains("hidden");
        if (isHovering || isPopOpen || document.hidden || document.body.classList.contains("timer-running")) return;
        modeIdx = (modeIdx + 1) % MORPH_MODES.length;
        renderMorphState(true);
    }, 3333);
})();

(function initAmbientBackdrop() {
    if (document.querySelector(".ambient-particles")) return;
    const breath = document.createElement("div");
    breath.className = "focus-breath-layer";
    document.body.prepend(breath);

    const particles = document.createElement("div");
    particles.className = "ambient-particles";
    for (let i = 0; i < 10; i++) {
        const orb = document.createElement("span");
        orb.className = "ambient-orb";
        const size = 5 + (i % 4) * 3;
        orb.style.width = `${size}px`;
        orb.style.height = `${size}px`;
        orb.style.left = `${(i * 10 + 4) % 95}%`;
        orb.style.animationDuration = `${14 + (i % 5) * 3}s`;
        orb.style.animationDelay = `${-i * 2.1}s`;
        orb.style.setProperty("--drift-x", `${(i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 6)}px`);
        particles.appendChild(orb);
    }
    document.body.prepend(particles);
})();

// ==========================================
// STATS & STREAK CALCULATOR (DAY OFF ✈️ PRESERVES STREAK)
// ==========================================
function computeOverviewStats(logs) {
    const today = getLocalDateKey();
    let todayMins = 0;
    let todayCount = 0;
    let totalMins = 0;
    const dateSet = new Set();

    (logs || []).forEach((item) => {
        if (!item) return;
        const m = Math.max(0, Math.round(Number(item.minutes) || 0));
        totalMins += m;
        if (item.date && m > 0) dateSet.add(String(item.date).slice(0, 10));
        if (item.date === today && m > 0) {
            todayMins += m;
            todayCount += 1;
        }
    });

    let streak = 0;
    const cursor = new Date();
    const todayHasLog = dateSet.has(getLocalDateKey(cursor));
    const todayIsOff = Boolean(dayOffMap[getLocalDateKey(cursor)]);
    if (!todayHasLog && !todayIsOff) {
        cursor.setDate(cursor.getDate() - 1);
    }

    let safety = 0;
    while (safety < 730) {
        const k = getLocalDateKey(cursor);
        if (dateSet.has(k)) {
            streak++;
            cursor.setDate(cursor.getDate() - 1);
        } else if (dayOffMap[k]) {
            cursor.setDate(cursor.getDate() - 1);
        } else {
            break;
        }
        safety++;
    }

    return { todayMins, todayCount, totalMins, totalSessions: (logs || []).length, streak };
}

function wireFeedbackForm(formId, textId, statusId, groupName, onDone) {
    const form = document.getElementById(formId);
    if (!form) return;
    let rating = 5;

    const row = form.querySelector(`.rating-row[data-rating-group="${groupName}"]`);
    if (row) {
        row.querySelectorAll(".rate-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                rating = parseInt(btn.getAttribute("data-val"), 10) || 5;
                row.querySelectorAll(".rate-btn").forEach((b) => b.classList.toggle("active", b === btn));
            });
        });
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const textEl = document.getElementById(textId);
        const statusEl = document.getElementById(statusId);
        const message = (textEl && textEl.value || "").trim();
        if (!message) return;

        if (!db) {
            if (statusEl) statusEl.textContent = "Feedback noted locally. Cloud sync is currently unavailable.";
            textEl.value = "";
            return;
        }

        try {
            const { error } = await db.from("feedback").insert({
                user_id: currentUser ? currentUser.id : null,
                rating,
                message,
                page: window.location.pathname
            });
            if (error) throw error;
            if (statusEl) statusEl.textContent = "Thank you for your feedback!";
            textEl.value = "";
            if (onDone) setTimeout(onDone, 1200);
        } catch (err) {
            if (statusEl) statusEl.textContent = "Could not send feedback right now. Please try again later.";
        }
    });
}

// ==========================================
// HOME 4-CARD STAGGERED ANIMATED DOCK ENGINE
// (Freezes Automatically When Study Timer Is Running)
// ==========================================
const homeDockState = {
    reports: [
        { tag: "WEEKLY",  line: "Animated weekly recap",   href: "report.html?period=weekly" },
        { tag: "MONTHLY", line: "Monthly focus breakdown", href: "report.html?period=monthly" },
        { tag: "YEARLY",  line: "Yearly study milestones", href: "report.html?period=yearly" }
    ],
    todo: [],
    habits: [],
    timeline: [],
    idx: { reports: 0, todo: 0, habits: 0, timeline: 0 },
    heartbeatStarted: false
};

function renderTickerSlot(elId, item, animate) {
    const el = document.getElementById(elId);
    if (!el || !item) return;
    const apply = () => {
        el.innerHTML = `<span class="ticker-tag">${escapeHTML(item.tag)}</span><span class="ticker-line">${escapeHTML(item.line)}</span>`;
        if (elId === "ticker-reports" && item.href) {
            const card = document.getElementById("dock-card-reports");
            if (card) card.setAttribute("href", item.href);
        }
    };
    if (!animate) {
        apply();
        return;
    }
    el.classList.add("is-fading");
    setTimeout(() => {
        apply();
        el.classList.remove("is-fading");
    }, 280);
}

function refreshHomeShortcuts() {
    const today = getLocalDateKey();

    let tasks = loadJSON("ff_todo_tasks_v1", null);
    if (!Array.isArray(tasks)) {
        const f = loadJSON("ff_forest_v1", null);
        tasks = (f && Array.isArray(f.tasks)) ? f.tasks : [];
    }
    const pendingList = tasks.filter((t) => t && !t.done);
    const elTodo = document.getElementById("home-sc-todo");
    if (elTodo) elTodo.textContent = String(pendingList.length);

    if (pendingList.length === 0) {
        homeDockState.todo = [{ tag: "TOP TASKS", line: "All caught up!" }];
    } else {
        const top3 = pendingList.slice(0, 3);
        homeDockState.todo = top3.map((t, i) => ({
            tag: `TASK ${i + 1}/${top3.length}`,
            line: String(t.title || t.text || "Untitled task").slice(0, 44)
        }));
    }

    const hb = loadJSON("ff_habits_v1", null);
    const hList = (hb && Array.isArray(hb.habits)) ? hb.habits : [];
    const hDone = hList.filter((h) => h && h.history && h.history[today]).length;
    const elHabit = document.getElementById("home-sc-habit");
    if (elHabit) elHabit.textContent = `${hDone}/${hList.length}`;

    if (hList.length === 0) {
        homeDockState.habits = [{ tag: "STREAKS", line: "No habits added yet" }];
    } else {
        const ordered = hList.slice().sort((a, b) => {
            const aDone = Boolean(a && a.history && a.history[today]);
            const bDone = Boolean(b && b.history && b.history[today]);
            return Number(aDone) - Number(bDone);
        }).slice(0, 3);
        homeDockState.habits = ordered.map((h, i) => {
            const doneToday = Boolean(h && h.history && h.history[today]);
            return {
                tag: doneToday ? `DONE ${i + 1}/${ordered.length}` : `PENDING ${i + 1}/${ordered.length}`,
                line: String(h.name || h.title || "Daily Habit").slice(0, 44)
            };
        });
    }

    const recent3 = (historyLog || []).slice(0, 3);
    const recentBadge = document.getElementById("recent-count-badge");
    if (recentBadge) recentBadge.textContent = String((historyLog || []).length);

    if (recent3.length === 0) {
        homeDockState.timeline = [{ tag: "RECENT", line: "No study blocks yet" }];
    } else {
        homeDockState.timeline = recent3.map((item) => ({
            tag: `${String(item.label || "General").toUpperCase()} • ${item.minutes}M`,
            line: `${item.task || "Focused Session"}${item.time ? ` (${item.time})` : ""}`
        }));
    }

    renderTickerSlot("ticker-reports", homeDockState.reports[homeDockState.idx.reports % homeDockState.reports.length], false);
    renderTickerSlot("ticker-todo", homeDockState.todo[homeDockState.idx.todo % homeDockState.todo.length], false);
    renderTickerSlot("ticker-habits", homeDockState.habits[homeDockState.idx.habits % homeDockState.habits.length], false);
    renderTickerSlot("ticker-timeline", homeDockState.timeline[homeDockState.idx.timeline % homeDockState.timeline.length], false);

    if (!homeDockState.heartbeatStarted && document.getElementById("ticker-reports")) {
        homeDockState.heartbeatStarted = true;
        const order = ["reports", "todo", "habits", "timeline"];
        const elMap = {
            reports: "ticker-reports",
            todo: "ticker-todo",
            habits: "ticker-habits",
            timeline: "ticker-timeline"
        };
        let step = 0;
        setInterval(() => {
            if (document.body.classList.contains("timer-running") || document.hidden) return;
            const key = order[step % order.length];
            step++;
            const arr = homeDockState[key];
            if (!Array.isArray(arr) || arr.length <= 1) return;
            homeDockState.idx[key] = (homeDockState.idx[key] + 1) % arr.length;
            renderTickerSlot(elMap[key], arr[homeDockState.idx[key]], true);
        }, 1600);
    }
}
window.FocusFlowRefreshShortcuts = refreshHomeShortcuts;

// ==========================================
// PAGE 1: STUDY TIMER HOME (index.html)
// ==========================================
const launchpadCard = document.getElementById("launchpad-card");
if (launchpadCard) {
    const modeDrawer = document.getElementById("mode-drawer");
    const modeTrigger = document.getElementById("btn-toggle-mode-drawer");
    const labelDrawer = document.getElementById("label-picker");
    const labelTrigger = document.getElementById("btn-toggle-label-drawer");
    const labelPillGroup = document.getElementById("label-pill-group");
    const quoteBanner = document.getElementById("quote-banner");
    const quoteText = document.getElementById("quote-text");
    const quoteAuthor = document.getElementById("quote-author");

    function isSessionLocked() {
        return Boolean(window.FocusFlowEngine && typeof window.FocusFlowEngine.isLocked === "function" && window.FocusFlowEngine.isLocked());
    }

    function setDrawerOpen(drawerEl, triggerEl, isOpen) {
        if (!drawerEl || !triggerEl) return;
        drawerEl.classList.toggle("is-open", isOpen);
        triggerEl.setAttribute("aria-expanded", String(isOpen));
    }

    modeTrigger?.addEventListener("click", () => {
        setDrawerOpen(modeDrawer, modeTrigger, !modeDrawer.classList.contains("is-open"));
    });

    labelTrigger?.addEventListener("click", () => {
        setDrawerOpen(labelDrawer, labelTrigger, !labelDrawer.classList.contains("is-open"));
    });

    function getSelectedLabel() {
        if (window.FocusFlowEngine && typeof window.FocusFlowEngine.getActiveLabel === "function") {
            return window.FocusFlowEngine.getActiveLabel();
        }
        const st = loadJSON("ff_unified_engine", {});
        return st.label && sessionLabels.includes(st.label) ? st.label : (sessionLabels[0] || "Study");
    }

    function setSelectedLabel(lbl) {
        if (isSessionLocked()) return;
        if (window.FocusFlowEngine && typeof window.FocusFlowEngine.setActiveLabel === "function") {
            window.FocusFlowEngine.setActiveLabel(lbl);
        } else {
            const st = loadJSON("ff_unified_engine", {});
            st.label = lbl;
            saveJSON("ff_unified_engine", st);
        }
        const pillEl = document.getElementById("active-label-pill");
        if (pillEl) pillEl.textContent = lbl;
    }

    const labelModal = document.getElementById("label-modal");
    const labelMgrList = document.getElementById("label-manager-list");
    const labelModalMsg = document.getElementById("label-modal-msg");

    function openLabelModal() {
        if (isSessionLocked()) return;
        renderLabelManager();
        labelModal?.classList.remove("hidden");
    }

    function renderLabelPills() {
        if (!labelPillGroup) return;
        let activeLbl = getSelectedLabel();
        if (!sessionLabels.includes(activeLbl)) {
            activeLbl = sessionLabels[0] || "Study";
            setSelectedLabel(activeLbl);
        }
        const pillEl = document.getElementById("active-label-pill");
        if (pillEl) pillEl.textContent = activeLbl;

        labelPillGroup.innerHTML = "";
        const locked = isSessionLocked();

        sessionLabels.forEach((lbl, idx) => {
            const col = getLabelColor(lbl);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.disabled = locked;
            btn.className = "label-pill" + (activeLbl === lbl ? " active" : "");
            btn.style.setProperty("--pill-color", col);
            btn.style.setProperty("--pill-text", getContrastTextColor(col));
            btn.style.setProperty("--stagger-idx", String(idx));
            btn.innerHTML = `<span class="label-pill-dot" style="background:${col}"></span><span class="label-pill-name">${escapeHTML(lbl)}</span>`;
            btn.addEventListener("click", () => {
                if (isSessionLocked()) return;
                setSelectedLabel(lbl);
                renderLabelPills();
            });
            labelPillGroup.appendChild(btn);
        });

        const manageBtn = document.createElement("button");
        manageBtn.type = "button";
        manageBtn.disabled = locked;
        manageBtn.className = "label-manage-tile";
        manageBtn.style.setProperty("--stagger-idx", String(sessionLabels.length));
        manageBtn.innerHTML = `<span>+ Manage</span>`;
        manageBtn.addEventListener("click", openLabelModal);
        labelPillGroup.appendChild(manageBtn);
    }

    function updateTodayWidgets() {
        const stats = computeOverviewStats(historyLog);
        const elMin = document.getElementById("today-minutes");
        const elSes = document.getElementById("today-sessions");
        const elStr = document.getElementById("today-streak");
        if (elMin) elMin.textContent = String(stats.todayMins);
        if (elSes) elSes.textContent = String(stats.todayCount);
        if (elStr) elStr.textContent = stats.streak + "d";

        refreshHomeShortcuts();
        if (window.FocusFlowEngine) window.FocusFlowEngine.syncAllUI();
    }
    window.FocusFlowRefreshToday = updateTodayWidgets;

    function showQuote() {
        if (!quoteBanner || !quoteText || !quoteAuthor) return;
        const tag = quoteBanner.querySelector(".quote-tag");
        if (tag) tag.textContent = "SESSION COMPLETE";
        const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        quoteText.textContent = `“${q.text}”`;
        quoteAuthor.textContent = `— ${q.author}`;
        quoteBanner.classList.remove("hidden");
    }
    window.FocusFlowShowQuote = showQuote;

    document.getElementById("btn-dismiss-quote")?.addEventListener("click", () => {
        quoteBanner?.classList.add("hidden");
    });

    function renderLabelManager() {
        if (!labelMgrList) return;
        labelMgrList.innerHTML = "";
        sessionLabels.forEach((lbl, idx) => {
            const col = getLabelColor(lbl);
            const row = document.createElement("div");
            row.className = "label-manager-item";
            row.innerHTML = `
                <div class="label-edit-wrap">
                    <input type="text" class="label-edit-input" value="${escapeHTML(lbl)}" maxlength="24">
                    <input type="color" class="label-color-circle" value="${col}">
                </div>
                <div class="label-manager-actions">
                    <button type="button" class="btn-mini btn-save-lbl">Save</button>
                    <button type="button" class="btn-danger-sm btn-del-lbl" ${sessionLabels.length <= 1 ? "disabled" : ""}>Del</button>
                </div>
            `;
            const nameInp = row.querySelector(".label-edit-input");
            const colInp = row.querySelector(".label-color-circle");

            row.querySelector(".btn-save-lbl").addEventListener("click", () => {
                const newName = nameInp.value.trim();
                if (!newName) return;
                const oldName = sessionLabels[idx];
                sessionLabels[idx] = newName;
                if (oldName !== newName) delete labelColors[oldName];
                labelColors[newName] = colInp.value;
                if (getSelectedLabel() === oldName) setSelectedLabel(newName);
                saveJSON("ff_custom_labels", sessionLabels);
                saveJSON("ff_label_colors", labelColors);
                scheduleCloudSync();
                renderLabelPills();
                renderLabelManager();
                if (labelModalMsg) {
                    labelModalMsg.textContent = "Subject updated.";
                    setTimeout(() => { labelModalMsg.textContent = ""; }, 2000);
                }
            });

            row.querySelector(".btn-del-lbl").addEventListener("click", () => {
                if (sessionLabels.length <= 1) return;
                const removed = sessionLabels.splice(idx, 1)[0];
                if (getSelectedLabel() === removed) setSelectedLabel(sessionLabels[0]);
                saveJSON("ff_custom_labels", sessionLabels);
                scheduleCloudSync();
                renderLabelPills();
                renderLabelManager();
            });

            labelMgrList.appendChild(row);
        });
    }

    document.getElementById("btn-close-label-x")?.addEventListener("click", () => labelModal?.classList.add("hidden"));
    labelModal?.addEventListener("click", (e) => {
        if (e.target === labelModal) labelModal.classList.add("hidden");
    });

    document.getElementById("add-label-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("new-label-input");
        const colInp = document.getElementById("new-label-color");
        const name = (inp && inp.value || "").trim();
        if (!name) return;
        if (!sessionLabels.includes(name)) sessionLabels.push(name);
        labelColors[name] = (colInp && colInp.value) || "#c85a3a";
        saveJSON("ff_custom_labels", sessionLabels);
        saveJSON("ff_label_colors", labelColors);
        scheduleCloudSync();
        inp.value = "";
        renderLabelPills();
        renderLabelManager();
    });

    renderLabelPills();
    updateTodayWidgets();

    onPreferencesSynced = () => {
        renderLabelPills();
        updateTodayWidgets();
    };

    window.FocusFlowCloud.onSynced(() => {
        renderLabelPills();
        updateTodayWidgets();
    });

    authReady.then(() => {
        renderLabelPills();
        updateTodayWidgets();
    });
}

// ==========================================
// PAGE 2: LEGACY HISTORY FALLBACK
// ==========================================
const fullHistoryList = document.getElementById("full-history-list");
if (fullHistoryList) {
    const searchInp = document.getElementById("history-search");
    const labelFilter = document.getElementById("history-label-filter");
    const countText = document.getElementById("history-count-text");
    const totalText = document.getElementById("history-total-text");
    const clearBtn = document.getElementById("btn-clear-history");

    function populateFilterOptions() {
        if (!labelFilter) return;
        const current = labelFilter.value || "ALL";
        const all = new Set(["ALL", ...sessionLabels]);
        historyLog.forEach((h) => { if (h && h.label) all.add(h.label); });
        labelFilter.innerHTML = Array.from(all).map((lbl) =>
            `<option value="${escapeHTML(lbl)}">${lbl === "ALL" ? "All Subjects" : escapeHTML(lbl)}</option>`
        ).join("");
        labelFilter.value = all.has(current) ? current : "ALL";
    }

    function renderHistory() {
        const q = (searchInp && searchInp.value || "").trim().toLowerCase();
        const fLbl = (labelFilter && labelFilter.value) || "ALL";

        const filtered = historyLog.filter((item) => {
            if (!item) return false;
            if (fLbl !== "ALL" && item.label !== fLbl) return false;
            if (q) {
                const hay = `${item.label || ""} ${item.task || ""} ${item.date || ""}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        const totalMins = filtered.reduce((s, x) => s + (Number(x.minutes) || 0), 0);
        if (countText) countText.textContent = `${filtered.length} session${filtered.length === 1 ? "" : "s"} shown`;
        if (totalText) totalText.textContent = `${totalMins} min total`;

        if (filtered.length === 0) {
            fullHistoryList.innerHTML = `<p class="muted-text">No matching sessions found.</p>`;
            return;
        }

        fullHistoryList.innerHTML = "";
        filtered.forEach((item) => {
            const col = getLabelColor(item.label);
            const fg = getContrastTextColor(col);
            const row = document.createElement("div");
            row.className = "log-item";
            row.innerHTML = `
                <div class="log-main">
                    <div class="log-top-line">
                        <span class="label-chip" style="background:${col}; color:${fg};">${escapeHTML(item.label || "General")}</span>
                        <span class="log-task">${escapeHTML(item.task || "Focused Session")}</span>
                    </div>
                    <span class="log-meta">${escapeHTML(item.date)} • ${escapeHTML(item.time || "")}</span>
                </div>
                <div class="log-right">
                    <span class="log-badge">${item.minutes} min</span>
                    <button type="button" class="btn-danger-sm">Delete</button>
                </div>
            `;
            row.querySelector(".btn-danger-sm").addEventListener("click", async () => {
                historyLog = historyLog.filter((x) => x.id !== item.id);
                saveJSON("ff_history", historyLog);
                await deleteLogFromCloud(item.id);
                renderHistory();
            });
            fullHistoryList.appendChild(row);
        });
    }

    searchInp?.addEventListener("input", renderHistory);
    labelFilter?.addEventListener("change", renderHistory);
    clearBtn?.addEventListener("click", async () => {
        if (!historyLog.length) return;
        if (!confirm("Clear all saved focus history? This cannot be undone.")) return;
        historyLog = [];
        saveJSON("ff_history", historyLog);
        await clearLogsFromCloud();
        renderHistory();
    });

    populateFilterOptions();
    renderHistory();
    authReady.then(() => { populateFilterOptions(); renderHistory(); });
}

// ==========================================
// PAGE 3: ANALYTICS (analytics.html)
// ==========================================
const focusChartCanvas = document.getElementById("focus-chart");
if (focusChartCanvas) {
    const MONTH_NAMES = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const MONTH_SHORT = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

    let selectedDateKey = getLocalDateKey();
    let calCursor = new Date();
    calCursor.setDate(1);
    let yrCursor = new Date().getFullYear();

    function buildDailyMinutesMap() {
        const map = {};
        historyLog.forEach((h) => {
            if (!h || !h.date) return;
            const k = String(h.date).slice(0, 10);
            const m = Math.max(0, Math.round(Number(h.minutes) || 0));
            if (m > 0) map[k] = (map[k] || 0) + m;
        });
        return map;
    }

    function getHeatTier(mins) {
        if (!mins || mins <= 0) return 0;
        if (mins < 120) return 1;
        if (mins < 240) return 2;
        if (mins < 360) return 3;
        if (mins < 480) return 4;
        return 5;
    }

    function formatHM(mins) {
        const m = Math.max(0, Math.round(mins));
        return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
    }

    function renderAnalyticsKPIs() {
        const stats = computeOverviewStats(historyLog);
        const streakEl = document.getElementById("metric-streak");
        if (streakEl) streakEl.textContent = `${stats.streak} Day${stats.streak === 1 ? "" : "s"}`;

        const keys7 = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            keys7.push(getLocalDateKey(d));
        }
        const keySet = new Set(keys7);
        const dayTotalsMap = {};
        keys7.forEach((k) => { dayTotalsMap[k] = 0; });

        let sessions7 = 0;
        const labelTotals = {};

        historyLog.forEach((h) => {
            if (!h || !h.date) return;
            const k = String(h.date).slice(0, 10);
            if (!keySet.has(k)) return;
            const m = Math.max(0, Math.round(Number(h.minutes) || 0));
            if (m <= 0) return;
            dayTotalsMap[k] += m;
            sessions7 += 1;
            const l = h.label || "General";
            labelTotals[l] = (labelTotals[l] || 0) + m;
        });

        const dailyTotals7 = keys7.map((k) => dayTotalsMap[k] || 0);
        const sum7 = dailyTotals7.reduce((a, b) => a + b, 0);
        const avg7 = Math.round(sum7 / 7);

        const totalEl = document.getElementById("metric-total-mins");
        const sesEl = document.getElementById("metric-sessions");
        const avgEl = document.getElementById("metric-avg");
        if (totalEl) totalEl.textContent = `${sum7} min`;
        if (sesEl) sesEl.textContent = String(sessions7);
        if (avgEl) avgEl.textContent = `${avg7} min`;

        const preview7El = document.getElementById("an-7d-preview");
        if (preview7El) {
            preview7El.textContent = `${sum7} min • ${sessions7} session${sessions7 === 1 ? "" : "s"} • ${avg7}m/day`;
        }

        const breakdownEl = document.getElementById("label-breakdown");
        if (breakdownEl) {
            const entries = Object.entries(labelTotals).sort((a, b) => b[1] - a[1]);
            if (!entries.length) {
                breakdownEl.innerHTML = `<p class="muted-text">Complete a session in the last 7 days to see your subject breakdown.</p>`;
            } else {
                const maxVal = Math.max(1, entries[0][1]);
                breakdownEl.innerHTML = entries.map(([lbl, mins]) => {
                    const col = getLabelColor(lbl);
                    const pct = Math.round((mins / maxVal) * 100);
                    return `
                        <div>
                            <div class="breakdown-item-top">
                                <span>${escapeHTML(lbl)}</span>
                                <span>${mins} min</span>
                            </div>
                            <div class="bar-track">
                                <div class="bar-fill" style="width:${pct}%; background:${col};"></div>
                            </div>
                        </div>
                    `;
                }).join("");
            }
        }

        draw7DayChart(keys7, dailyTotals7);
    }

    function draw7DayChart(keys7, totals) {
        const c = focusChartCanvas;
        const ctx = c.getContext("2d");
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const rect = c.getBoundingClientRect();
        c.width = Math.max(260, Math.round(rect.width * dpr));
        c.height = Math.max(180, Math.round(rect.height * dpr));
        ctx.scale(dpr, dpr);

        const w = rect.width;
        const h = rect.height;
        const cs = getComputedStyle(document.documentElement);
        const accent = cs.getPropertyValue("--accent").trim() || "#c85a3a";
        const ink = cs.getPropertyValue("--ink").trim() || "#2c3d33";
        const muted = cs.getPropertyValue("--muted").trim() || "#526458";

        const vals = Array.isArray(totals) ? totals : keys7.map(() => 0);
        const maxVal = Math.max(30, ...vals);
        const padL = 18, padR = 18, padT = 28, padB = 34;
        const plotW = w - padL - padR;
        const plotH = h - padT - padB;
        const slotW = plotW / 7;
        const barW = Math.min(36, slotW * 0.56);

        ctx.clearRect(0, 0, w, h);

        vals.forEach((val, i) => {
            const bx = padL + i * slotW + (slotW - barW) / 2;
            const bh = Math.max(val > 0 ? 8 : 3, (val / maxVal) * plotH);
            const by = padT + plotH - bh;

            ctx.fillStyle = val > 0 ? accent : "rgba(128,128,128,0.22)";
            ctx.fillRect(bx, by, barW, bh);
            if (val > 0) {
                ctx.strokeStyle = ink;
                ctx.lineWidth = 2;
                ctx.strokeRect(bx, by, barW, bh);
            }

            ctx.fillStyle = muted;
            ctx.font = "700 11px 'Space Mono', monospace";
            ctx.textAlign = "center";
            if (val > 0) ctx.fillText(`${val}m`, bx + barW / 2, by - 7);
            const dParts = keys7[i].split("-");
            ctx.fillText(`${dParts[1]}/${dParts[2]}`, bx + barW / 2, h - 10);
        });
    }

    function renderDWACalendar() {
        const grid = document.getElementById("cal-days-grid");
        const monthLbl = document.getElementById("cal-month-label");
        const monthTotalEl = document.getElementById("cal-month-total");
        const nextBtn = document.getElementById("cal-next-month");
        if (!grid || !monthLbl) return;

        const now = new Date();
        const curYear = now.getFullYear();
        const curMonth = now.getMonth();

        if (calCursor.getFullYear() > curYear || (calCursor.getFullYear() === curYear && calCursor.getMonth() > curMonth)) {
            calCursor = new Date(curYear, curMonth, 1);
        }

        const year = calCursor.getFullYear();
        const month = calCursor.getMonth();
        monthLbl.textContent = `${MONTH_NAMES[month]} ${year}`;

        const isAtCurrentMonth = (year === curYear && month === curMonth);
        if (nextBtn) {
            nextBtn.disabled = isAtCurrentMonth;
            nextBtn.classList.toggle("is-future-locked", isAtCurrentMonth);
        }

        const dailyMins = buildDailyMinutesMap();
        const todayStr = getLocalDateKey();
        const firstDayMon = (new Date(year, month, 1).getDay() + 6) % 7;
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        let monthMinsSum = 0;
        grid.innerHTML = "";

        for (let i = 0; i < firstDayMon; i++) {
            const empty = document.createElement("span");
            empty.className = "cal-heat-cell is-empty";
            grid.appendChild(empty);
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            const isFuture = key > todayStr;
            const mins = isFuture ? 0 : (dailyMins[key] || 0);
            monthMinsSum += mins;
            const isDayOff = !isFuture && Boolean(dayOffMap[key]);
            const tier = getHeatTier(mins);

            const btn = document.createElement("button");
            btn.type = "button";
            btn.disabled = isFuture;
            btn.className = "cal-heat-cell"
                + (tier > 0 ? ` heat-${tier}` : "")
                + (isDayOff ? " is-dayoff" : "")
                + (key === selectedDateKey ? " is-selected" : "")
                + (key === todayStr ? " is-today" : "")
                + (isFuture ? " is-future" : "");

            let subHTML = "";
            if (isDayOff && mins > 0) subHTML = `✈️ ${formatHM(mins)}`;
            else if (isDayOff) subHTML = "✈️";
            else if (mins > 0) subHTML = formatHM(mins);

            btn.innerHTML = `<span class="cal-heat-num">${d}</span><span class="cal-heat-val">${subHTML}</span>`;
            if (!isFuture) {
                btn.title = isDayOff
                    ? `${key} • Day Off ✈️${mins > 0 ? ` (${formatHM(mins)})` : ""}`
                    : `${key} • ${mins > 0 ? formatHM(mins) : "No sessions"}`;
                btn.addEventListener("click", () => {
                    selectedDateKey = key;
                    renderDWACalendar();
                    renderDWADetails();
                });
            }
            grid.appendChild(btn);
        }

        if (monthTotalEl) {
            monthTotalEl.textContent = `${(monthMinsSum / 60).toFixed(1)}h`;
        }
    }

    function renderDWADetails() {
        const todayStr = getLocalDateKey();
        if (selectedDateKey > todayStr) selectedDateKey = todayStr;

        const badge = document.getElementById("dwa-selected-badge");
        const dayMinsEl = document.getElementById("dwa-day-mins");
        const dayCountEl = document.getElementById("dwa-day-count");
        const trendEl = document.getElementById("dwa-trend-pill");
        const topLblEl = document.getElementById("dwa-top-label");
        const topDotEl = document.getElementById("dwa-top-label-dot");
        const goalTxtEl = document.getElementById("dwa-goal-text");
        const goalFillEl = document.getElementById("dwa-goal-fill");
        const timelineEl = document.getElementById("dwa-timeline-list");
        const stackEl = document.getElementById("dwa-stacked-bar");
        const dayOffBtn = document.getElementById("btn-toggle-dayoff");
        const dayOffNotice = document.getElementById("dwa-dayoff-notice");

        const isDayOff = Boolean(dayOffMap[selectedDateKey]);
        if (badge) badge.textContent = selectedDateKey === todayStr ? "Today" : selectedDateKey;
        if (dayOffNotice) dayOffNotice.classList.toggle("hidden", !isDayOff);
        if (dayOffBtn) {
            dayOffBtn.classList.toggle("is-active", isDayOff);
            dayOffBtn.textContent = isDayOff ? "✈️ Day Off (On)" : "✈️ Mark Day Off";
        }

        const dayLogs = historyLog.filter((h) => h && String(h.date || "").slice(0, 10) === selectedDateKey);
        const total = dayLogs.reduce((s, h) => s + Math.max(0, Math.round(Number(h.minutes) || 0)), 0);

        if (dayMinsEl) dayMinsEl.textContent = `${total}m`;
        if (dayCountEl) dayCountEl.textContent = `${dayLogs.length} session${dayLogs.length === 1 ? "" : "s"}`;

        const parts = selectedDateKey.split("-").map(Number);
        const prevDate = new Date(parts[0], parts[1] - 1, parts[2] - 1);
        const prevKey = getLocalDateKey(prevDate);
        const prevTotal = historyLog
            .filter((h) => h && String(h.date || "").slice(0, 10) === prevKey)
            .reduce((s, h) => s + Math.max(0, Math.round(Number(h.minutes) || 0)), 0);

        if (trendEl) {
            trendEl.className = "dwa-trend-pill";
            if (prevTotal === 0 && total === 0) {
                trendEl.textContent = isDayOff ? "Rest Day ✈️" : "No prior day";
            } else if (total >= prevTotal) {
                trendEl.classList.add("up");
                trendEl.textContent = `+${total - prevTotal}m vs prev`;
            } else {
                trendEl.classList.add("down");
                trendEl.textContent = `${total - prevTotal}m vs prev`;
            }
        }

        const byLbl = {};
        dayLogs.forEach((h) => {
            const l = h.label || "General";
            byLbl[l] = (byLbl[l] || 0) + Math.max(0, Math.round(Number(h.minutes) || 0));
        });
        const sortedLbls = Object.entries(byLbl).sort((a, b) => b[1] - a[1]);
        if (sortedLbls.length) {
            const [topName, topMin] = sortedLbls[0];
            if (topLblEl) topLblEl.textContent = `${topName} (${topMin}m)`;
            if (topDotEl) {
                topDotEl.style.background = getLabelColor(topName);
                topDotEl.classList.remove("hidden");
            }
        } else {
            if (topLblEl) topLblEl.textContent = "—";
            if (topDotEl) topDotEl.classList.add("hidden");
        }

        if (goalTxtEl) goalTxtEl.textContent = `${total} / ${dailyGoalMins}m goal`;
        if (goalFillEl) goalFillEl.style.width = `${Math.min(100, Math.round((total / dailyGoalMins) * 100))}%`;

        if (timelineEl) {
            if (!dayLogs.length) {
                timelineEl.innerHTML = `<p class="dwa-timeline-empty">${isDayOff ? "Planned Day Off ✈️ — Enjoy your rest!" : "No sessions logged on this day."}</p>`;
            } else {
                timelineEl.innerHTML = "";
                dayLogs.slice().reverse().forEach((h) => {
                    const col = getLabelColor(h.label);
                    const row = document.createElement("div");
                    row.className = "dwa-tl-item";
                    row.innerHTML = `
                        <span class="dwa-tl-node" style="background:${col}"></span>
                        <div class="dwa-tl-body">
                            <div class="dwa-tl-top">
                                <span>${escapeHTML(h.label || "General")}</span>
                                <span class="dwa-tl-time">${escapeHTML(h.time || "")}</span>
                            </div>
                            <span class="dwa-tl-task">${escapeHTML(h.task || "Focused Session")}</span>
                        </div>
                        <div class="dwa-tl-right">
                            <span class="dwa-tl-min">${h.minutes}m</span>
                            <button type="button" class="dwa-tl-del" title="Delete session" aria-label="Delete session">✕</button>
                        </div>
                    `;
                    row.querySelector(".dwa-tl-del").addEventListener("click", async () => {
                        if (!confirm(`Delete this ${h.minutes}m "${h.label || "General"}" session?`)) return;
                        historyLog = historyLog.filter((x) => x.id !== h.id);
                        saveJSON("ff_history", historyLog);
                        await deleteLogFromCloud(h.id);
                        renderAllAnalytics();
                    });
                    timelineEl.appendChild(row);
                });
            }
        }

        if (stackEl) {
            stackEl.classList.toggle("is-empty", !sortedLbls.length);
            if (!sortedLbls.length) {
                stackEl.innerHTML = `<div class="ghibli-empty">${isDayOff ? "Day Off ✈️ — No focus blocks logged." : "No sessions logged on this day."}</div>`;
            } else {
                stackEl.innerHTML = sortedLbls.map(([lbl, mins]) => {
                    const col = getLabelColor(lbl);
                    const fg = getContrastTextColor(col);
                    const pct = Math.max(14, Math.round((mins / Math.max(1, total)) * 100));
                    return `
                        <div class="ghibli-segment" style="flex-grow:${pct}; background:${col}; color:${fg};">
                            <span class="ghibli-seg-text">${escapeHTML(lbl)} • ${mins}m</span>
                        </div>
                    `;
                }).join("");
            }
        }
    }

    function jumpToMonthFromYearly(targetYear, targetMonth) {
        const now = new Date();
        if (targetYear > now.getFullYear() || (targetYear === now.getFullYear() && targetMonth > now.getMonth())) return;

        calCursor = new Date(targetYear, targetMonth, 1);

        const prefix = `${targetYear}-${String(targetMonth + 1).padStart(2, "0")}-`;
        const todayStr = getLocalDateKey();
        const monthDates = historyLog
            .filter((h) => h && h.date && h.date.startsWith(prefix) && h.date <= todayStr)
            .map((h) => h.date)
            .sort();

        if (monthDates.length) {
            selectedDateKey = monthDates[monthDates.length - 1];
        } else if (targetYear === now.getFullYear() && targetMonth === now.getMonth()) {
            selectedDateKey = todayStr;
        } else {
            selectedDateKey = `${prefix}01`;
        }

        renderDWACalendar();
        renderDWADetails();

        const dwaCard = document.getElementById("dwa-card");
        const calWrap = document.getElementById("dwa-cal-wrap");
        if (dwaCard) {
            dwaCard.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if (calWrap) {
            calWrap.classList.remove("is-jump-flash");
            void calWrap.offsetWidth;
            calWrap.classList.add("is-jump-flash");
            setTimeout(() => calWrap.classList.remove("is-jump-flash"), 900);
        }
    }

    function renderYearlyOverview() {
        const grid = document.getElementById("yr-months-grid");
        const yrLbl = document.getElementById("yr-label");
        const nextBtn = document.getElementById("yr-next");
        const daysEl = document.getElementById("yr-days-studied");
        const sesEl = document.getElementById("yr-sessions-total");
        const hrsEl = document.getElementById("yr-hours-total");
        if (!grid) return;

        const now = new Date();
        const curYear = now.getFullYear();
        const curMonth = now.getMonth();
        if (yrCursor > curYear) yrCursor = curYear;

        if (yrLbl) yrLbl.textContent = String(yrCursor);
        if (nextBtn) {
            nextBtn.disabled = yrCursor >= curYear;
            nextBtn.classList.toggle("is-future-locked", yrCursor >= curYear);
        }

        const dailyMins = buildDailyMinutesMap();
        const todayStr = getLocalDateKey();
        const yearPrefix = `${yrCursor}-`;

        let studiedDays = 0;
        let totalYearMins = 0;
        let totalYearSessions = 0;

        Object.entries(dailyMins).forEach(([k, m]) => {
            if (k.startsWith(yearPrefix) && k <= todayStr && m > 0) {
                studiedDays++;
                totalYearMins += m;
            }
        });
        historyLog.forEach((h) => {
            if (h && h.date && h.date.startsWith(yearPrefix) && h.date <= todayStr) {
                totalYearSessions++;
            }
        });

        if (daysEl) daysEl.textContent = `${studiedDays} day${studiedDays === 1 ? "" : "s"}`;
        if (sesEl) sesEl.textContent = `TOTAL SESSIONS LOGGED: ${totalYearSessions}`;
        if (hrsEl) hrsEl.textContent = `TOTAL FOCUS: ${(totalYearMins / 60).toFixed(1)}h`;

        grid.innerHTML = "";
        for (let m = 0; m < 12; m++) {
            const isFutureMonth = (yrCursor > curYear) || (yrCursor === curYear && m > curMonth);
            const firstDayMon = (new Date(yrCursor, m, 1).getDay() + 6) % 7;
            const daysInMonth = new Date(yrCursor, m + 1, 0).getDate();

            let monthDaysStudied = 0;
            let cellsHTML = "";

            for (let b = 0; b < firstDayMon; b++) {
                cellsHTML += `<span class="yr-dot is-blank"></span>`;
            }

            for (let d = 1; d <= daysInMonth; d++) {
                const key = `${yrCursor}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
                const isFutureDay = key > todayStr;
                const mins = isFutureDay ? 0 : (dailyMins[key] || 0);
                const isOff = !isFutureDay && Boolean(dayOffMap[key]);
                const tier = getHeatTier(mins);
                if (mins > 0) monthDaysStudied++;

                let cls = "yr-dot";
                if (isFutureDay) cls += " is-future";
                else if (isOff && tier === 0) cls += " is-dayoff";
                else if (tier > 0) cls += ` heat-${tier}`;
                cellsHTML += `<span class="${cls}"></span>`;
            }

            const card = document.createElement("button");
            card.type = "button";
            card.disabled = isFutureMonth;
            card.className = "yr-month-card"
                + (isFutureMonth ? " is-future-month" : "")
                + (calCursor.getFullYear() === yrCursor && calCursor.getMonth() === m ? " is-current-view" : "");
            card.innerHTML = `
                <div class="yr-month-top">
                    <span class="yr-month-name">${MONTH_SHORT[m]}</span>
                    <span class="yr-month-count">${isFutureMonth ? "—" : `${monthDaysStudied}d`}</span>
                </div>
                <div class="yr-mini-grid">${cellsHTML}</div>
            `;

            if (!isFutureMonth) {
                card.title = `Jump to ${MONTH_NAMES[m]} ${yrCursor}`;
                card.addEventListener("click", () => jumpToMonthFromYearly(yrCursor, m));
            }
            grid.appendChild(card);
        }
    }

    function renderAllAnalytics() {
        renderAnalyticsKPIs();
        renderDWACalendar();
        renderDWADetails();
        renderYearlyOverview();
    }

    document.getElementById("cal-prev-month")?.addEventListener("click", () => {
        calCursor.setMonth(calCursor.getMonth() - 1);
        renderDWACalendar();
        renderYearlyOverview();
    });

    document.getElementById("cal-next-month")?.addEventListener("click", () => {
        const now = new Date();
        if (calCursor.getFullYear() === now.getFullYear() && calCursor.getMonth() >= now.getMonth()) return;
        calCursor.setMonth(calCursor.getMonth() + 1);
        renderDWACalendar();
        renderYearlyOverview();
    });

    document.getElementById("btn-toggle-dayoff")?.addEventListener("click", () => {
        const todayStr = getLocalDateKey();
        if (selectedDateKey > todayStr) return;
        if (dayOffMap[selectedDateKey]) delete dayOffMap[selectedDateKey];
        else dayOffMap[selectedDateKey] = true;
        window.FocusFlowCloud.saveField("day_off_dates", dayOffMap);
        renderAllAnalytics();
    });

    document.getElementById("btn-edit-goal")?.addEventListener("click", () => {
        const val = prompt("Set your daily focus goal (minutes, e.g. 360 for 6h):", String(dailyGoalMins));
        const parsed = parseInt(val || "", 10);
        if (parsed && parsed >= 10 && parsed <= 960) {
            window.FocusFlowSetDailyGoal(parsed);
            renderDWADetails();
        }
    });

    document.getElementById("yr-prev")?.addEventListener("click", () => {
        yrCursor -= 1;
        renderYearlyOverview();
    });

    document.getElementById("yr-next")?.addEventListener("click", () => {
        const curYear = new Date().getFullYear();
        if (yrCursor >= curYear) return;
        yrCursor += 1;
        renderYearlyOverview();
    });

    window.addEventListener("resize", renderAnalyticsKPIs);
    window.FocusFlowCloud.onSynced(renderAllAnalytics);
    renderAllAnalytics();
    authReady.then(renderAllAnalytics);
}

// ==========================================
// PAGE 4: SETTINGS (settings.html)
// ==========================================
const settingsForm = document.getElementById("settings-form");
if (settingsForm) {
    const inpFocus = document.getElementById("set-focus");
    const inpShort = document.getElementById("set-short");
    const inpLong = document.getElementById("set-long");
    const inpGoal = document.getElementById("set-daily-goal");
    const inpSound = document.getElementById("set-sound");
    const inpSoundType = document.getElementById("set-sound-type");
    const inpAuto = document.getElementById("set-autostart");
    const feedback = document.getElementById("save-feedback");

    function syncSettingsFormInputs() {
        inpFocus.value = settings.focus;
        inpShort.value = settings.short;
        inpLong.value = settings.long;
        if (inpGoal) inpGoal.value = dailyGoalMins;
        inpSound.checked = settings.sound;
        if (inpSoundType) inpSoundType.value = settings.soundType || "chime";
        inpAuto.checked = settings.autoStart;
    }

    syncSettingsFormInputs();
    onPreferencesSynced = syncSettingsFormInputs;

    inpSoundType?.addEventListener("change", () => playChime(inpSoundType.value));

    settingsForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        settings = normalizeSettings({
            focus: inpFocus.value,
            short: inpShort.value,
            long: inpLong.value,
            sound: inpSound.checked,
            soundType: inpSoundType ? inpSoundType.value : "chime",
            autoStart: inpAuto.checked
        });

        if (inpGoal) {
            dailyGoalMins = Math.min(960, Math.max(10, parseInt(inpGoal.value, 10) || 360));
            localStorage.setItem("ff_daily_goal", String(dailyGoalMins));
        }

        syncSettingsFormInputs();
        saveJSON("ff_settings", settings);
        localStorage.setItem("ff_prefs_updated_at", String(Date.now()));
        await savePreferencesToCloud();

        if (window.FocusFlowEngine) window.FocusFlowEngine.onSettingsChanged();

        feedback.textContent = currentUser
            ? "Settings saved and synced to your account."
            : "Settings saved.";
        setTimeout(() => { feedback.textContent = ""; }, 2800);
    });

    document.getElementById("btn-test-sound")?.addEventListener("click", () => {
        const chosen = inpSoundType ? inpSoundType.value : settings.soundType;
        playChime(chosen || "chime");
    });

    const authForm = document.getElementById("auth-form");
    const googleWrap = document.getElementById("google-auth-wrap");
    const googleBtn = document.getElementById("btn-google-login");
    const authStatus = document.getElementById("auth-status");
    const authFeedback = document.getElementById("auth-feedback");
    const logoutBtn = document.getElementById("btn-auth-logout");
    const signupBtn = document.getElementById("btn-email-signup");
    const authNameInp = document.getElementById("auth-name");
    const authEmailInp = document.getElementById("auth-email");
    const authPassInp = document.getElementById("auth-password");

    function clearAuthInputs() {
        if (authNameInp) authNameInp.value = "";
        if (authEmailInp) authEmailInp.value = "";
        if (authPassInp) authPassInp.value = "";
    }

    function renderAuthUI() {
        if (currentUser) {
            const display = userProfileName || currentUser.email;
            if (authStatus) authStatus.textContent = `Signed in as ${display} (${currentUser.email})`;
            googleWrap?.classList.add("hidden");
            authForm?.classList.add("hidden");
            logoutBtn?.classList.remove("hidden");
        } else {
            if (authStatus) authStatus.textContent = "Sign in with Google or email to sync your sessions, To-Do, Habits, Mindfulness Garden, Day Offs, and settings across devices.";
            googleWrap?.classList.remove("hidden");
            authForm?.classList.remove("hidden");
            logoutBtn?.classList.add("hidden");
        }
    }

    onAuthStateUpdated = (msg) => {
        syncSettingsFormInputs();
        renderAuthUI();
        if (msg && authFeedback) authFeedback.textContent = msg;
    };

    googleBtn?.addEventListener("click", async () => {
        if (!db) {
            if (authFeedback) authFeedback.textContent = "Cloud sync is currently unavailable. Your data is saved locally.";
            return;
        }
        if (authFeedback) authFeedback.textContent = "Redirecting to Google...";
        const redirectTo = `${window.location.origin}${window.location.pathname}`;
        const { error } = await db.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo,
                queryParams: {
                    prompt: "select_account"
                }
            }
        });
        if (error && authFeedback) {
            authFeedback.textContent = error.message;
        }
    });

    authForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!db) {
            authFeedback.textContent = "Cloud sync is currently unavailable. Your data is saved locally.";
            return;
        }
        const email = (authEmailInp?.value || "").trim();
        const password = authPassInp?.value || "";
        authFeedback.textContent = "Signing in...";

        const { data, error } = await db.auth.signInWithPassword({ email, password });
        if (error) {
            authFeedback.textContent = error.message;
            return;
        }

        clearAuthInputs();
        await hydrateSignedInSession(data.user, true);
    });

    signupBtn?.addEventListener("click", async () => {
        if (!db) {
            authFeedback.textContent = "Cloud sync is currently unavailable. Your data is saved locally.";
            return;
        }
        const fullName = (authNameInp?.value || "").trim();
        const email = (authEmailInp?.value || "").trim();
        const password = authPassInp?.value || "";
        if (!email || password.length < 6) {
            authFeedback.textContent = "Enter a valid email and a password of at least 6 characters.";
            return;
        }
        authFeedback.textContent = "Creating account...";

        const hadPrevUser = Boolean(localStorage.getItem("ff_last_user_id"));
        const { data, error } = await db.auth.signUp({
            email,
            password,
            options: { data: { full_name: fullName } }
        });
        if (error) {
            authFeedback.textContent = error.message;
            return;
        }

        if (hadPrevUser) wipeLocalUserData();
        clearAuthInputs();

        if (data.session && data.user) {
            currentUser = data.user;
            lastSyncedUserId = currentUser.id;
            localStorage.setItem("ff_last_user_id", currentUser.id);
            setUserProfileFromAuth(currentUser);
            await savePreferencesToCloud();
            syncSettingsFormInputs();
            authFeedback.textContent = "Account created and synced across all modes.";
        } else {
            authFeedback.textContent = "Account created! Check your email to confirm, then sign in.";
        }
        renderAuthUI();
    });

    logoutBtn?.addEventListener("click", async () => {
        if (pendingCloudTimer && currentUser) {
            clearTimeout(pendingCloudTimer);
            pendingCloudTimer = null;
            await savePreferencesToCloud();
        }
        if (db) {
            try { await db.auth.signOut({ scope: "local" }); } catch (e) {}
        }
        currentUser = null;
        lastSyncedUserId = null;
        wipeLocalUserData();
        clearAuthInputs();
        syncSettingsFormInputs();
        authFeedback.textContent = "Signed out. Local data cleared cleanly.";
        renderAuthUI();
    });

    wireFeedbackForm("settings-feedback-form", "settings-fb-text", "settings-fb-status", "settings");

    renderAuthUI();
    authReady.then(() => {
        syncSettingsFormInputs();
        renderAuthUI();
    });
}

// ==========================================
// REPORTS PAGE: FUTURE PERIOD LOCK
// ==========================================
(function initReportFutureLock() {
    const rangeNav = document.querySelector(".report-range-nav");
    if (!rangeNav) return;

    const buttons = rangeNav.querySelectorAll("button");
    if (buttons.length < 2) return;
    const prevBtn = buttons[0];
    const nextBtn = buttons[buttons.length - 1];

    let offset = 0;

    function syncLock() {
        if (offset > 0) offset = 0;
        nextBtn.disabled = offset >= 0;
        nextBtn.classList.toggle("is-future-locked", offset >= 0);
        nextBtn.title = offset >= 0 ? "Future periods are locked" : "Next period";
    }

    nextBtn.addEventListener("click", (e) => {
        if (offset >= 0) {
            e.preventDefault();
            e.stopImmediatePropagation();
            syncLock();
            return;
        }
        offset += 1;
        syncLock();
    }, true);

    prevBtn.addEventListener("click", () => {
        offset -= 1;
        syncLock();
    }, true);

    document.querySelectorAll(".report-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
            offset = 0;
            syncLock();
        }, true);
    });

    syncLock();
})();

// ==========================================
// PWA OFFLINE ENGINE & AUTO-HIDE INSTALL UI
// ==========================================
(function initFocusFlowPWA() {
    if ("serviceWorker" in navigator) {
        window.addEventListener("load", () => {
            navigator.serviceWorker.register("./sw.js").catch(() => {});
        });
    }

    let deferredPrompt = null;
    const installBtns = [
        document.getElementById("btn-install-app"),
        document.getElementById("btn-install-app-settings")
    ].filter(Boolean);
    const installCard = document.getElementById("pwa-install-card");
    const statusEl = document.getElementById("pwa-install-status");

    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

    function updateInstallButtons(installed) {
        if (!installed) return;
        installBtns.forEach((btn) => btn.classList.add("hidden"));
        if (installCard) installCard.classList.add("hidden");
    }

    if (isStandalone) updateInstallButtons(true);

    window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (statusEl) statusEl.textContent = "Ready to install. Tap below to add FocusFlow to your home screen.";
    });

    window.addEventListener("appinstalled", () => {
        deferredPrompt = null;
        updateInstallButtons(true);
    });

    installBtns.forEach((btn) => {
        btn.addEventListener("click", async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const choice = await deferredPrompt.userChoice;
                deferredPrompt = null;
                if (choice && choice.outcome === "accepted") {
                    updateInstallButtons(true);
                }
            } else {
                const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
                alert(
                    isIOS
                        ? "To install FocusFlow on iPhone/iPad: tap Share in Safari, then choose 'Add to Home Screen'."
                        : "To install FocusFlow: open your browser menu (⋮) and choose 'Install app' or 'Add to Home screen'."
                );
            }
        });
    });

    function syncMetaThemeColor() {
        const meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) return;
        const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
        if (accent) meta.setAttribute("content", accent);
    }
    syncMetaThemeColor();
    const obs = new MutationObserver(syncMetaThemeColor);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();

// ==========================================
// ZEN MODE REFRESH GUARD & PENDING SYNC FLUSH (2-MODE)
// ==========================================
(function initZenStabilityAndSyncFlush() {
    function flushPendingSync() {
        if (pendingCloudTimer && currentUser) {
            clearTimeout(pendingCloudTimer);
            pendingCloudTimer = null;
            savePreferencesToCloud();
        }
    }
    window.addEventListener("pagehide", flushPendingSync);
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") flushPendingSync();
    });

    const file = (window.location.pathname || "").toLowerCase().split("/").pop() || "";
    if (file !== "zen.html") return;

    document.documentElement.style.overscrollBehaviorY = "contain";
    document.body.style.overscrollBehaviorY = "contain";

    const ZEN_TAB_KEY = "ff_zen_active_practice";

    document.addEventListener("click", (e) => {
        const btn = e.target.closest(".zen-practice-btn");
        if (!btn || btn.disabled) return;
        const mode = btn.getAttribute("data-practice");
        if (mode === "meditation" || mode === "breathing") {
            try { sessionStorage.setItem(ZEN_TAB_KEY, mode); } catch (err) {}
        }
    }, true);

    window.addEventListener("DOMContentLoaded", () => {
        let savedMode = "";
        try { savedMode = sessionStorage.getItem(ZEN_TAB_KEY) || ""; } catch (err) {}
        if (savedMode !== "meditation" && savedMode !== "breathing") return;

        setTimeout(() => {
            const target = document.querySelector(`.zen-practice-btn[data-practice="${savedMode}"]`);
            if (target && !target.classList.contains("active") && !target.disabled) {
                target.click();
            }
        }, 40);
    });
})();
