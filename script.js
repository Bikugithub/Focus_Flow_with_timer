// ==========================================
// FOCUSFLOW CORE ENGINE (COMPLETE script.js)
// ==========================================
const SUPABASE_URL = "https://dsizxvpmmslojmrbfgkn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_IJHDHcuv4E92j8ZWSc6blA_BSb04AgZ";

const db = (typeof supabase !== "undefined" && SUPABASE_URL && SUPABASE_ANON_KEY)
    ? supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

// ==========================================
// CONSTANTS & THEME PALETTE
// ==========================================
const THEMES = [
    { id: "sage-mist",      name: "Sage Mist",      swatch: "linear-gradient(135deg, #d7f2e8, #358a6d)" },
    { id: "ocean-breeze",   name: "Ocean Breeze",   swatch: "linear-gradient(135deg, #d6eefc, #2779b8)" },
    { id: "lavender-cloud", name: "Lavender Cloud", swatch: "linear-gradient(135deg, #eae2fc, #6c52c4)" },
    { id: "warm-peach",     name: "Warm Peach",     swatch: "linear-gradient(135deg, #fce7d6, #c96b34)" },
    { id: "rose-quartz",    name: "Rose Quartz",    swatch: "linear-gradient(135deg, #fae0e8, #bc5276)" },
    { id: "midnight-pine",  name: "Midnight Pine",  swatch: "linear-gradient(135deg, #162923, #6dc4a6)" },
    { id: "deep-ocean",     name: "Deep Ocean",     swatch: "linear-gradient(135deg, #102136, #5eb8e6)" },
    { id: "twilight-plum",  name: "Twilight Plum",  swatch: "linear-gradient(135deg, #1f172e, #a58be8)" },
    { id: "amber-dusk",     name: "Amber Dusk",     swatch: "linear-gradient(135deg, #291e16, #dfa066)" },
    { id: "nordic-slate",   name: "Nordic Slate",   swatch: "linear-gradient(135deg, #161d26, #7ea8c7)" }
];

const DEFAULT_LABELS = ["Study", "Coding", "Reading", "Work", "General"];
const DEFAULT_LABEL_COLORS = {
    Study: "#65a7d6",
    Coding: "#58b09c",
    Reading: "#e7b564",
    Work: "#dd7d9d",
    General: "#9b84d9"
};

const QUOTES = [
    { text: "Small focused blocks compounded daily build extraordinary results.", author: "FocusFlow" },
    { text: "Deep work is rare, valuable, and quietly transformative.", author: "Cal Newport" },
    { text: "Consistency beats intensity when building a lasting habit.", author: "FocusFlow" },
    { text: "Protect your attention—it is the rarest currency you own.", author: "FocusFlow" },
    { text: "One clean hour of focus is worth four scattered ones.", author: "FocusFlow" },
    { text: "Show up, start the clock, and let momentum handle the rest.", author: "FocusFlow" }
];

const GUIDE_STEPS = [
    {
        icon: "⏱️",
        title: "Two Ways to Focus",
        body: "Switch between structured Pomodoro blocks and unbounded Focus Flow. Both feed one Daily Master Clock and automatically open the animated full-screen stage.",
        tip: "Tip: Tap Back on the full-screen stage anytime to minimize into a draggable floating timer pill."
    },
    {
        icon: "🎮",
        title: "2-Hour Milestone Scenes",
        body: "Pick from 4 retro pixel-art scenes—Mole Dig, Bus Stop, Lakeside Cabin, or real-clock Roadside Camp. Scenes evolve automatically every 2 hours of daily focus.",
        tip: "Tip: Use the ◀ and ▶ arrows on the stage to preview any milestone anytime."
    },
    {
        icon: "🗂️",
        title: "Searchable History & Labels",
        body: "Every completed session is logged with its color-coded label, note, and timestamp. Use Manage Labels to create, rename, or recolor categories.",
        tip: "Tip: Your logs stay private to your device—or synced to your personal account when signed in."
    },
    {
        icon: "🎞️",
        title: "Retro Focus Reports",
        body: "Generate Weekly, Monthly, or Yearly animated 9-scene recaps right from the home screen, complete with selectable calming retro audio and thermal receipts.",
        tip: "Tip: Export your report as a .webm video or save the final receipt as a .png image."
    },
    {
        icon: "🎨",
        title: "10 Retro Pixel Themes & Sync",
        body: "Tap the palette icon in the top bar to switch between 5 light and 5 dark retro themes. Sign in under Settings to sync logs, labels, and preferences across devices.",
        tip: "Tip: Fine-tune Pomodoro durations and completion chimes anytime in Settings."
    }
];

// ==========================================
// STORAGE & SHARED HELPERS
// ==========================================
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
    return yiq >= 158 ? "#18181f" : "#ffffff";
}

function escapeHTML(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// ==========================================
// GLOBAL APP STATE (SHARED WITH report.js & stopwatch.js)
// ==========================================
let settings = normalizeSettings(loadJSON("ff_settings", {}));
let historyLog = loadJSON("ff_history", []);
if (!Array.isArray(historyLog)) historyLog = [];

let sessionLabels = loadJSON("ff_custom_labels", DEFAULT_LABELS.slice());
if (!Array.isArray(sessionLabels) || sessionLabels.length === 0) sessionLabels = DEFAULT_LABELS.slice();

let labelColors = Object.assign({}, DEFAULT_LABEL_COLORS, loadJSON("ff_label_colors", {}));
let dailyGoalMins = Math.max(10, parseInt(localStorage.getItem("ff_daily_goal") || "60", 10) || 60);

let currentUser = null;
let userProfileName = (localStorage.getItem("ff_user_name") || "").trim();
let onPreferencesSynced = null;

function getLabelColor(label) {
    if (labelColors[label]) return labelColors[label];
    const fallbackPalette = ["#65a7d6", "#58b09c", "#e7b564", "#dd7d9d", "#9b84d9", "#e07a5f", "#4aa39a"];
    let hash = 0;
    const str = String(label || "General");
    for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
    return fallbackPalette[Math.abs(hash) % fallbackPalette.length];
}
window.getLabelColor = getLabelColor;
window.getContrastTextColor = getContrastTextColor;

// ==========================================
// WEB AUDIO: COMPLETION CHIMES & AMBIENT SOUNDSCAPES
// ==========================================
let sharedAudioCtx = null;
function getAudioCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume().catch(() => {});
    return sharedAudioCtx;
}

function playChime(typeOverride) {
    if (!typeOverride && !settings.sound) return;
    const ctx = getAudioCtx();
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
        // Default harmonic chime
        playTone(523.25, 0, 0.85, "sine", 0.16);
        playTone(659.25, 0.16, 0.95, "sine", 0.14);
        playTone(783.99, 0.32, 1.25, "sine", 0.14);
    }
}

let ambientNode = null;
let ambientGain = null;
let activeAmbientType = "off";
let ambientVol = 0.45;

function stopAmbientSound() {
    if (ambientNode) {
        try { ambientNode.stop(); } catch (e) {}
        try { ambientNode.disconnect(); } catch (e) {}
        ambientNode = null;
    }
    if (ambientGain) {
        try { ambientGain.disconnect(); } catch (e) {}
        ambientGain = null;
    }
}

function startAmbientSound(type) {
    stopAmbientSound();
    activeAmbientType = type || "off";
    if (activeAmbientType === "off") return;

    const ctx = getAudioCtx();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        if (activeAmbientType === "fire" || activeAmbientType === "river") {
            lastOut = (lastOut + 0.035 * white) / 1.035;
            data[i] = lastOut * 3.2;
        } else {
            lastOut = (lastOut + 0.08 * white) / 1.08;
            data[i] = lastOut * 1.8;
        }
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    if (activeAmbientType === "rain") {
        filter.type = "bandpass";
        filter.frequency.value = 1100;
        filter.Q.value = 0.7;
    } else if (activeAmbientType === "fire") {
        filter.type = "lowpass";
        filter.frequency.value = 340;
    } else if (activeAmbientType === "river") {
        filter.type = "lowpass";
        filter.frequency.value = 620;
    } else {
        filter.type = "bandpass";
        filter.frequency.value = 460;
        filter.Q.value = 1.4;
    }

    const gain = ctx.createGain();
    gain.gain.value = Math.max(0.001, ambientVol * 0.28);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    ambientNode = src;
    ambientGain = gain;
}

// ==========================================
// SUPABASE CLOUD SYNC HELPERS
// ==========================================
async function savePreferencesToCloud() {
    if (!db || !currentUser) return;
    try {
        await db.from("user_preferences").upsert({
            user_id: currentUser.id,
            theme: document.documentElement.getAttribute("data-theme") || "sage-mist",
            settings,
            labels: sessionLabels,
            label_colors: labelColors,
            daily_goal: dailyGoalMins,
            updated_at: new Date().toISOString()
        }, { onConflict: "user_id" });
    } catch (e) {}
}

async function syncPreferencesFromCloud() {
    if (!db || !currentUser) return;
    try {
        const { data, error } = await db
            .from("user_preferences")
            .select("*")
            .eq("user_id", currentUser.id)
            .maybeSingle();
        if (error || !data) return;

        if (data.theme) applyTheme(data.theme, false);
        if (data.settings) {
            settings = normalizeSettings(data.settings);
            saveJSON("ff_settings", settings);
        }
        if (Array.isArray(data.labels) && data.labels.length) {
            sessionLabels = data.labels;
            saveJSON("ff_custom_labels", sessionLabels);
        }
        if (data.label_colors && typeof data.label_colors === "object") {
            labelColors = Object.assign({}, DEFAULT_LABEL_COLORS, data.label_colors);
            saveJSON("ff_label_colors", labelColors);
        }
        if (data.daily_goal) {
            dailyGoalMins = Math.max(10, parseInt(data.daily_goal, 10) || 60);
            localStorage.setItem("ff_daily_goal", String(dailyGoalMins));
        }
        if (typeof onPreferencesSynced === "function") onPreferencesSynced();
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

const authReady = (async function initAuth() {
    if (!db) return null;
    try {
        const { data } = await db.auth.getSession();
        currentUser = data && data.session ? data.session.user : null;
        if (currentUser) {
            const metaName = (currentUser.user_metadata && currentUser.user_metadata.full_name) || "";
            if (metaName) {
                userProfileName = metaName;
                localStorage.setItem("ff_user_name", metaName);
            }
            await syncPreferencesFromCloud();
            await syncLogsFromCloud();
        }
    } catch (e) {}
    return currentUser;
})();

// ==========================================
// THEME POPOVER & AMBIENT PIXEL BACKDROP
// ==========================================
function applyTheme(themeId, shouldSync) {
    const valid = THEMES.some((t) => t.id === themeId) ? themeId : "sage-mist";
    document.documentElement.setAttribute("data-theme", valid);
    try { localStorage.setItem("ff_theme_v3", valid); } catch (e) {}

    document.querySelectorAll(".theme-circle-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-theme-pick") === valid);
    });
    if (shouldSync !== false) savePreferencesToCloud();
}

(function initThemePopover() {
    const saved = localStorage.getItem("ff_theme_v3") || "sage-mist";
    applyTheme(saved, false);

    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    const popover = document.createElement("div");
    popover.className = "theme-popover hidden";
    popover.innerHTML = `
        <div class="theme-popover-title">RETRO THEMES</div>
        <div class="theme-popover-grid">
            ${THEMES.map((t) => `
                <button type="button" class="theme-circle-btn" data-theme-pick="${t.id}">
                    <span class="theme-circle-dot" style="background:${t.swatch}"></span>
                    <span class="theme-circle-name">${t.name}</span>
                </button>
            `).join("")}
        </div>
    `;
    toggleBtn.parentElement.appendChild(popover);

    applyTheme(saved, false);

    toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = !popover.classList.contains("hidden");
        popover.classList.toggle("hidden", isOpen);
        toggleBtn.classList.toggle("active", !isOpen);
    });

    popover.addEventListener("click", (e) => {
        const btn = e.target.closest(".theme-circle-btn");
        if (!btn) return;
        applyTheme(btn.getAttribute("data-theme-pick"), true);
        popover.classList.add("hidden");
        toggleBtn.classList.remove("active");
    });

    document.addEventListener("click", (e) => {
        if (!popover.contains(e.target) && e.target !== toggleBtn) {
            popover.classList.add("hidden");
            toggleBtn.classList.remove("active");
        }
    });
})();

(function initAmbientBackdrop() {
    if (document.querySelector(".ambient-particles")) return;
    const breath = document.createElement("div");
    breath.className = "focus-breath-layer";
    document.body.prepend(breath);

    const particles = document.createElement("div");
    particles.className = "ambient-particles";
    for (let i = 0; i < 12; i++) {
        const orb = document.createElement("span");
        orb.className = "ambient-orb";
        const size = 6 + (i % 4) * 3;
        orb.style.width = `${size}px`;
        orb.style.height = `${size}px`;
        orb.style.left = `${(i * 9 + 4) % 96}%`;
        orb.style.animationDuration = `${12 + (i % 6) * 3}s`;
        orb.style.animationDelay = `${-i * 1.9}s`;
        orb.style.setProperty("--drift-x", `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 8)}px`);
        particles.appendChild(orb);
    }
    document.body.prepend(particles);
})();

// ==========================================
// STATS & STREAK CALCULATOR
// ==========================================
function computeOverviewStats(logs) {
    const today = getLocalDateKey();
    let todayMins = 0;
    let todayCount = 0;
    let totalMins = 0;
    const dateSet = new Set();

    (logs || []).forEach((item) => {
        if (!item) return;
        const m = Number(item.minutes) || 0;
        totalMins += m;
        if (item.date) dateSet.add(item.date);
        if (item.date === today) {
            todayMins += m;
            todayCount += 1;
        }
    });

    // Calculate consecutive day streak ending today or yesterday
    let streak = 0;
    const cursor = new Date();
    if (!dateSet.has(getLocalDateKey(cursor))) {
        cursor.setDate(cursor.getDate() - 1);
    }
    while (dateSet.has(getLocalDateKey(cursor))) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
    }

    return { todayMins, todayCount, totalMins, totalSessions: (logs || []).length, streak };
}

// ==========================================
// SHARED FEEDBACK FORM HANDLER
// ==========================================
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
// PAGE 1: FOCUS TIMER (index.html)
// ==========================================
const timerDisplay = document.getElementById("timer-display");
if (timerDisplay) {
    const timerStatus = document.getElementById("timer-status");
    const startPauseBtn = document.getElementById("btn-start-pause");
    const resetBtn = document.getElementById("btn-reset");
    const taskInput = document.getElementById("task-input");
    const modeSwitcher = document.getElementById("mode-switcher-unified");
    const focusModeBtn = document.getElementById("mode-focus-btn");
    const breakGlideSwitch = document.getElementById("break-glide-switch");
    const modeLockNote = document.getElementById("mode-lock-note");
    const labelPicker = document.getElementById("label-picker");
    const labelPillGroup = document.getElementById("label-pill-group");
    const quoteBanner = document.getElementById("quote-banner");
    const quoteText = document.getElementById("quote-text");
    const quoteAuthor = document.getElementById("quote-author");

    let timerState = Object.assign({
        mode: "focus",
        preferredBreak: "short",
        remainingSeconds: settings.focus * 60,
        isRunning: false,
        isLocked: false,
        endTime: null,
        label: sessionLabels[0] || "Study",
        task: ""
    }, loadJSON("ff_timer_state", {}));

    if (!sessionLabels.includes(timerState.label)) timerState.label = sessionLabels[0] || "Study";
    if (taskInput) taskInput.value = timerState.task || "";

    function saveTimerState() { saveJSON("ff_timer_state", timerState); }

    function getModeFullSeconds(mode) {
        if (mode === "short") return settings.short * 60;
        if (mode === "long") return settings.long * 60;
        return settings.focus * 60;
    }

    function formatMMSS(sec) {
        const s = Math.max(0, Math.floor(sec));
        return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    }

    function renderLabelPills() {
        if (!labelPillGroup) return;
        if (!sessionLabels.includes(timerState.label)) timerState.label = sessionLabels[0] || "Study";
        labelPillGroup.innerHTML = "";

        sessionLabels.forEach((lbl) => {
            const col = getLabelColor(lbl);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "label-pill" + (timerState.label === lbl ? " active" : "");
            btn.style.setProperty("--pill-color", col);
            btn.style.setProperty("--pill-text", getContrastTextColor(col));
            btn.innerHTML = `<span class="label-pill-dot" style="background:${col}"></span><span>${escapeHTML(lbl)}</span>`;
            btn.addEventListener("click", () => {
                if (timerState.isLocked || timerState.isRunning) return;
                timerState.label = lbl;
                saveTimerState();
                renderLabelPills();
                renderTimerUI();
            });
            labelPillGroup.appendChild(btn);
        });

        if (window.FocusFlowEngine) window.FocusFlowEngine.populateFlowLabels();
    }

    function updateTodayWidgets() {
        const stats = computeOverviewStats(historyLog);
        const elMin = document.getElementById("today-minutes");
        const elSes = document.getElementById("today-sessions");
        const elStr = document.getElementById("today-streak");
        if (elMin) elMin.textContent = String(stats.todayMins);
        if (elSes) elSes.textContent = String(stats.todayCount);
        if (elStr) elStr.textContent = stats.streak + "d";

        const recentBadge = document.getElementById("recent-count-badge");
        if (recentBadge) recentBadge.textContent = String(historyLog.length);

        const miniList = document.getElementById("recent-mini-log");
        if (miniList) {
            const recent = historyLog.slice(0, 4);
            if (recent.length === 0) {
                miniList.innerHTML = `<p class="muted-text">No sessions saved yet.</p>`;
            } else {
                miniList.innerHTML = recent.map((item) => {
                    const col = getLabelColor(item.label);
                    const fg = getContrastTextColor(col);
                    return `
                        <div class="log-item">
                            <div class="log-main">
                                <div class="log-top-line">
                                    <span class="label-chip" style="background:${col}; color:${fg};">${escapeHTML(item.label || "General")}</span>
                                    <span class="log-task">${escapeHTML(item.task || "Focused Session")}</span>
                                </div>
                                <span class="log-meta">${escapeHTML(item.date)} • ${escapeHTML(item.time || "")}</span>
                            </div>
                            <span class="log-badge">${item.minutes}m</span>
                        </div>
                    `;
                }).join("");
            }
        }
        if (window.FocusFlowEngine) window.FocusFlowEngine.syncAllUI();
    }
    window.FocusFlowRefreshToday = updateTodayWidgets;

    function renderTimerUI() {
        timerDisplay.textContent = formatMMSS(timerState.remainingSeconds);
        const modeLabel = timerState.mode === "focus" ? "FOCUS" : (timerState.mode === "long" ? "LONG BREAK" : "SHORT BREAK");
        if (timerStatus) {
            timerStatus.textContent = timerState.isRunning ? `${modeLabel}ING` : (timerState.isLocked ? "PAUSED" : "READY");
        }
        if (startPauseBtn) startPauseBtn.textContent = timerState.isRunning ? "Pause" : "Start";

        document.body.classList.toggle("focus-active", timerState.isRunning && timerState.mode === "focus");

        const locked = Boolean(timerState.isRunning || timerState.isLocked);
        modeSwitcher?.classList.toggle("mode-locked", locked);
        labelPicker?.classList.toggle("labels-locked", locked);
        modeLockNote?.classList.toggle("hidden", !locked);

        focusModeBtn?.classList.toggle("active", timerState.mode === "focus");
        if (breakGlideSwitch) {
            breakGlideSwitch.classList.toggle("break-active", timerState.mode !== "focus");
            breakGlideSwitch.setAttribute("data-active-break", timerState.preferredBreak || "short");
            breakGlideSwitch.querySelectorAll(".break-glide-opt").forEach((b) => {
                b.classList.toggle("active-choice", b.getAttribute("data-break") === (timerState.preferredBreak || "short"));
            });
        }

        if (window.FocusFlowEngine) window.FocusFlowEngine.syncAllUI();
    }

    function showQuote() {
        if (!quoteBanner || !quoteText || !quoteAuthor) return;
        const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        quoteText.textContent = `“${q.text}”`;
        quoteAuthor.textContent = `— ${q.author}`;
        quoteBanner.classList.remove("hidden");
    }

    async function handleTimerComplete() {
        timerState.isRunning = false;
        timerState.isLocked = false;
        timerState.endTime = null;
        playChime();

        if (timerState.mode === "focus") {
            const entry = {
                id: Date.now(),
                date: getLocalDateKey(),
                time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                minutes: settings.focus,
                label: timerState.label || "General",
                task: (timerState.task || "").trim() || "Focused Session"
            };
            const saved = await addLogToCloud(entry);
            historyLog.unshift(saved);
            saveJSON("ff_history", historyLog);
            updateTodayWidgets();
            showQuote();
            timerState.mode = timerState.preferredBreak || "short";
        } else {
            timerState.mode = "focus";
        }

        timerState.remainingSeconds = getModeFullSeconds(timerState.mode);
        saveTimerState();
        renderTimerUI();

        if (settings.autoStart) {
            setTimeout(() => startTimer(), 900);
        }
    }

    function startTimer() {
        if (timerState.isRunning) return;
        timerState.isRunning = true;
        timerState.isLocked = true;
        timerState.endTime = Date.now() + timerState.remainingSeconds * 1000;
        saveTimerState();
        renderTimerUI();
    }

    function pauseTimer() {
        if (!timerState.isRunning) return;
        if (timerState.endTime) {
            timerState.remainingSeconds = Math.max(0, Math.ceil((timerState.endTime - Date.now()) / 1000));
        }
        timerState.isRunning = false;
        timerState.endTime = null;
        saveTimerState();
        renderTimerUI();
    }

    function resetTimer() {
        timerState.isRunning = false;
        timerState.isLocked = false;
        timerState.endTime = null;
        timerState.remainingSeconds = getModeFullSeconds(timerState.mode);
        saveTimerState();
        renderTimerUI();
    }

    // Mode switchers
    focusModeBtn?.addEventListener("click", () => {
        if (timerState.isRunning || timerState.isLocked) return;
        timerState.mode = "focus";
        timerState.remainingSeconds = getModeFullSeconds("focus");
        saveTimerState();
        renderTimerUI();
    });

    breakGlideSwitch?.querySelectorAll(".break-glide-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (timerState.isRunning || timerState.isLocked) return;
            const brk = btn.getAttribute("data-break") === "long" ? "long" : "short";
            timerState.preferredBreak = brk;
            timerState.mode = brk;
            timerState.remainingSeconds = getModeFullSeconds(brk);
            saveTimerState();
            renderTimerUI();
        });
    });

    startPauseBtn?.addEventListener("click", () => {
        if (timerState.isRunning) pauseTimer();
        else startTimer();
    });

    resetBtn?.addEventListener("click", resetTimer);

    taskInput?.addEventListener("input", () => {
        timerState.task = taskInput.value;
        saveTimerState();
    });

    document.getElementById("btn-dismiss-quote")?.addEventListener("click", () => {
        quoteBanner?.classList.add("hidden");
    });

    // Ambient soundscape pills
    document.querySelectorAll("#ambient-pill-group .ambient-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            const type = btn.getAttribute("data-ambient") || "off";
            document.querySelectorAll("#ambient-pill-group .ambient-pill").forEach((b) => b.classList.toggle("active", b === btn));
            startAmbientSound(type);
        });
    });

    const ambVolSlider = document.getElementById("ambient-volume");
    if (ambVolSlider) {
        ambVolSlider.addEventListener("input", () => {
            ambientVol = Math.max(0, Math.min(1, Number(ambVolSlider.value) / 100));
            if (ambientGain) ambientGain.gain.value = Math.max(0.001, ambientVol * 0.28);
        });
    }

    // Celestial Ring Canvas Animation
    const ringCanvas = document.getElementById("celestial-ring-canvas");
    if (ringCanvas) {
        const rCtx = ringCanvas.getContext("2d");
        const stardust = Array.from({ length: 26 }, (_, i) => ({
            ang: (i / 26) * Math.PI * 2,
            dist: 0.94 + (i % 5) * 0.045,
            size: 1.6 + (i % 3) * 0.9,
            speed: 0.14 + (i % 4) * 0.06
        }));

        function drawRing(ts) {
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const rect = ringCanvas.getBoundingClientRect();
            const w = Math.max(100, Math.round(rect.width * dpr));
            const h = Math.max(100, Math.round(rect.height * dpr));
            if (ringCanvas.width !== w || ringCanvas.height !== h) {
                ringCanvas.width = w;
                ringCanvas.height = h;
            }
            rCtx.clearRect(0, 0, w, h);

            const cx = w / 2;
            const cy = h / 2;
            const radius = Math.min(w, h) * 0.34;
            const fullSec = Math.max(1, getModeFullSeconds(timerState.mode));
            const frac = Math.max(0, Math.min(1, timerState.remainingSeconds / fullSec));

            const cs = getComputedStyle(document.documentElement);
            const accent = cs.getPropertyValue("--accent").trim() || "#358a6d";
            const borderCol = cs.getPropertyValue("--border").trim() || "#182621";

            // Track ring
            rCtx.beginPath();
            rCtx.arc(cx, cy, radius, 0, Math.PI * 2);
            rCtx.strokeStyle = borderCol;
            rCtx.globalAlpha = 0.2;
            rCtx.lineWidth = 10 * dpr;
            rCtx.stroke();
            rCtx.globalAlpha = 1;

            // Active golden-accent arc
            const startAng = -Math.PI / 2;
            const endAng = startAng + frac * Math.PI * 2;
            rCtx.save();
            rCtx.beginPath();
            rCtx.arc(cx, cy, radius, startAng, endAng);
            rCtx.strokeStyle = accent;
            rCtx.lineWidth = 10 * dpr;
            rCtx.lineCap = "round";
            rCtx.shadowColor = accent;
            rCtx.shadowBlur = 16 * dpr;
            rCtx.stroke();
            rCtx.restore();

            // Drifting stardust pixels
            const t = (ts || 0) / 1000;
            stardust.forEach((p, idx) => {
                const a = p.ang + t * p.speed * (timerState.isRunning ? 1.5 : 0.45);
                const r = radius * p.dist + Math.sin(t * 2 + idx) * 4 * dpr;
                const px = cx + Math.cos(a) * r;
                const py = cy + Math.sin(a) * r;
                rCtx.fillStyle = idx % 2 === 0 ? "#ffd166" : accent;
                rCtx.globalAlpha = 0.45 + 0.4 * Math.sin(t * 3 + idx);
                rCtx.fillRect(px, py, p.size * dpr, p.size * dpr);
            });
            rCtx.globalAlpha = 1;

            requestAnimationFrame(drawRing);
        }
        requestAnimationFrame(drawRing);
    }

    // Manage Session Labels Modal
    const labelModal = document.getElementById("label-modal");
    const labelMgrList = document.getElementById("label-manager-list");
    const labelModalMsg = document.getElementById("label-modal-msg");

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
                if (timerState.label === oldName) {
                    timerState.label = newName;
                    saveTimerState();
                }
                saveJSON("ff_custom_labels", sessionLabels);
                saveJSON("ff_label_colors", labelColors);
                savePreferencesToCloud();
                renderLabelPills();
                renderLabelManager();
                if (labelModalMsg) {
                    labelModalMsg.textContent = "Label updated.";
                    setTimeout(() => { labelModalMsg.textContent = ""; }, 2000);
                }
            });

            row.querySelector(".btn-del-lbl").addEventListener("click", () => {
                if (sessionLabels.length <= 1) return;
                const removed = sessionLabels.splice(idx, 1)[0];
                if (timerState.label === removed) {
                    timerState.label = sessionLabels[0];
                    saveTimerState();
                }
                saveJSON("ff_custom_labels", sessionLabels);
                savePreferencesToCloud();
                renderLabelPills();
                renderLabelManager();
            });

            labelMgrList.appendChild(row);
        });
    }

    document.getElementById("btn-manage-labels")?.addEventListener("click", () => {
        if (timerState.isRunning || timerState.isLocked) return;
        renderLabelManager();
        labelModal?.classList.remove("hidden");
    });
    document.getElementById("btn-close-label-x")?.addEventListener("click", () => labelModal?.classList.add("hidden"));

    document.getElementById("add-label-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("new-label-input");
        const colInp = document.getElementById("new-label-color");
        const name = (inp && inp.value || "").trim();
        if (!name) return;
        if (!sessionLabels.includes(name)) sessionLabels.push(name);
        labelColors[name] = (colInp && colInp.value) || "#65a7d6";
        saveJSON("ff_custom_labels", sessionLabels);
        saveJSON("ff_label_colors", labelColors);
        savePreferencesToCloud();
        inp.value = "";
        renderLabelPills();
        renderLabelManager();
    });

    // Interactive Walkthrough Guide Modal
    const guideModal = document.getElementById("guide-modal");
    let guideIdx = 0;

    function renderGuideStep() {
        const step = GUIDE_STEPS[guideIdx];
        document.getElementById("guide-step-badge").textContent = `STEP ${guideIdx + 1} OF ${GUIDE_STEPS.length}`;
        document.getElementById("guide-step-icon").textContent = step.icon;
        document.getElementById("guide-step-title").textContent = step.title;
        document.getElementById("guide-step-body").textContent = step.body;
        document.getElementById("guide-step-tip").textContent = step.tip;

        const dots = document.getElementById("guide-dots");
        if (dots) {
            dots.innerHTML = GUIDE_STEPS.map((_, i) => `<span class="guide-dot ${i === guideIdx ? "active" : ""}"></span>`).join("");
        }
        const prevBtn = document.getElementById("btn-guide-prev");
        const nextBtn = document.getElementById("btn-guide-next");
        if (prevBtn) prevBtn.disabled = guideIdx === 0;
        if (nextBtn) nextBtn.textContent = guideIdx === GUIDE_STEPS.length - 1 ? "Done" : "Next →";
    }

    function openGuide() {
        guideIdx = 0;
        renderGuideStep();
        guideModal?.classList.remove("hidden");
    }

    document.getElementById("btn-open-guide")?.addEventListener("click", openGuide);
    document.getElementById("btn-guide-card")?.addEventListener("click", openGuide);
    document.getElementById("btn-close-guide-x")?.addEventListener("click", () => guideModal?.classList.add("hidden"));
    document.getElementById("btn-guide-skip")?.addEventListener("click", () => guideModal?.classList.add("hidden"));
    document.getElementById("btn-guide-prev")?.addEventListener("click", () => {
        if (guideIdx > 0) { guideIdx--; renderGuideStep(); }
    });
    document.getElementById("btn-guide-next")?.addEventListener("click", () => {
        if (guideIdx < GUIDE_STEPS.length - 1) { guideIdx++; renderGuideStep(); }
        else guideModal?.classList.add("hidden");
    });

    // Feedback Modal
    const fbModal = document.getElementById("feedback-modal");
    document.getElementById("btn-open-feedback")?.addEventListener("click", () => fbModal?.classList.remove("hidden"));
    document.getElementById("btn-close-fb-x")?.addEventListener("click", () => fbModal?.classList.add("hidden"));
    wireFeedbackForm("modal-feedback-form", "modal-fb-text", "modal-fb-status", "modal", () => fbModal?.classList.add("hidden"));

    // Tick loop
    setInterval(() => {
        if (!timerState.isRunning || !timerState.endTime) return;
        const left = Math.ceil((timerState.endTime - Date.now()) / 1000);
        if (left <= 0) {
            timerState.remainingSeconds = 0;
            handleTimerComplete();
        } else {
            timerState.remainingSeconds = left;
            renderTimerUI();
        }
    }, 500);

    // Boot Page 1
    if (timerState.isRunning && timerState.endTime) {
        const left = Math.ceil((timerState.endTime - Date.now()) / 1000);
        if (left <= 0) handleTimerComplete();
        else timerState.remainingSeconds = left;
    } else if (!timerState.isLocked) {
        timerState.remainingSeconds = getModeFullSeconds(timerState.mode);
    }

    renderLabelPills();
    updateTodayWidgets();
    renderTimerUI();

    onPreferencesSynced = () => {
        if (!timerState.isRunning && !timerState.isLocked) {
            timerState.remainingSeconds = getModeFullSeconds(timerState.mode);
        }
        renderLabelPills();
        renderTimerUI();
    };

    authReady.then(() => {
        renderLabelPills();
        updateTodayWidgets();
    });
}

// ==========================================
// PAGE 2: HISTORY (history.html)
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
            `<option value="${escapeHTML(lbl)}">${lbl === "ALL" ? "All Labels" : escapeHTML(lbl)}</option>`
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
    let selectedDateKey = getLocalDateKey();
    let calCursor = new Date();
    calCursor.setDate(1);

    function renderAnalyticsKPIs() {
        const stats = computeOverviewStats(historyLog);
        document.getElementById("metric-streak").textContent = `${stats.streak} Day${stats.streak === 1 ? "" : "s"}`;
        document.getElementById("metric-total-mins").textContent = `${stats.totalMins} min`;
        document.getElementById("metric-sessions").textContent = String(stats.totalSessions);

        // 7-day average
        let sum7 = 0;
        const keys7 = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            keys7.push(getLocalDateKey(d));
        }
        const keySet = new Set(keys7);
        const labelTotals = {};
        historyLog.forEach((h) => {
            if (h && keySet.has(h.date)) {
                const m = Number(h.minutes) || 0;
                sum7 += m;
                const l = h.label || "General";
                labelTotals[l] = (labelTotals[l] || 0) + m;
            }
        });
        document.getElementById("metric-avg").textContent = `${Math.round(sum7 / 7)} min`;

        // 7-day label breakdown
        const breakdownEl = document.getElementById("label-breakdown");
        if (breakdownEl) {
            const entries = Object.entries(labelTotals).sort((a, b) => b[1] - a[1]);
            if (!entries.length) {
                breakdownEl.innerHTML = `<p class="muted-text">Complete a session in the last 7 days to see your label breakdown.</p>`;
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

        draw7DayChart(keys7);
    }

    function draw7DayChart(keys7) {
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
        const accent = cs.getPropertyValue("--accent").trim() || "#358a6d";
        const ink = cs.getPropertyValue("--ink").trim() || "#182621";
        const muted = cs.getPropertyValue("--muted").trim() || "#556";

        const totals = keys7.map((k) =>
            historyLog.reduce((s, item) => (item && item.date === k ? s + (Number(item.minutes) || 0) : s), 0)
        );
        const maxVal = Math.max(30, ...totals);
        const padL = 18, padR = 18, padT = 28, padB = 34;
        const plotW = w - padL - padR;
        const plotH = h - padT - padB;
        const slotW = plotW / 7;
        const barW = Math.min(36, slotW * 0.56);

        ctx.clearRect(0, 0, w, h);

        totals.forEach((val, i) => {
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
        if (!grid || !monthLbl) return;

        const year = calCursor.getFullYear();
        const month = calCursor.getMonth();
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        monthLbl.textContent = `${monthNames[month]} ${year}`;

        const loggedDates = new Set(historyLog.map((h) => h && h.date).filter(Boolean));
        const todayStr = getLocalDateKey();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        grid.innerHTML = "";
        for (let i = 0; i < firstDay; i++) {
            const empty = document.createElement("span");
            empty.className = "cal-day-cell empty";
            grid.appendChild(empty);
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            const isFuture = key > todayStr;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = String(d);
            btn.className = "cal-day-cell"
                + (loggedDates.has(key) ? " has-log" : "")
                + (key === selectedDateKey ? " selected" : "")
                + (isFuture ? " future" : "");
            btn.disabled = isFuture;
            if (!isFuture) {
                btn.addEventListener("click", () => {
                    selectedDateKey = key;
                    renderDWACalendar();
                    renderDWADetails();
                });
            }
            grid.appendChild(btn);
        }
    }

    function renderDWADetails() {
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

        if (badge) badge.textContent = selectedDateKey === getLocalDateKey() ? "Today" : selectedDateKey;

        const dayLogs = historyLog.filter((h) => h && h.date === selectedDateKey);
        const total = dayLogs.reduce((s, h) => s + (Number(h.minutes) || 0), 0);

        if (dayMinsEl) dayMinsEl.textContent = `${total}m`;
        if (dayCountEl) dayCountEl.textContent = `${dayLogs.length} session${dayLogs.length === 1 ? "" : "s"}`;

        // Compare vs previous day
        const parts = selectedDateKey.split("-").map(Number);
        const prevDate = new Date(parts[0], parts[1] - 1, parts[2] - 1);
        const prevKey = getLocalDateKey(prevDate);
        const prevTotal = historyLog
            .filter((h) => h && h.date === prevKey)
            .reduce((s, h) => s + (Number(h.minutes) || 0), 0);

        if (trendEl) {
            trendEl.className = "dwa-trend-pill";
            if (prevTotal === 0 && total === 0) {
                trendEl.textContent = "No prior day";
            } else if (total >= prevTotal) {
                trendEl.classList.add("up");
                trendEl.textContent = `+${total - prevTotal}m vs prev`;
            } else {
                trendEl.classList.add("down");
                trendEl.textContent = `${total - prevTotal}m vs prev`;
            }
        }

        // Top label
        const byLbl = {};
        dayLogs.forEach((h) => {
            const l = h.label || "General";
            byLbl[l] = (byLbl[l] || 0) + (Number(h.minutes) || 0);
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

        // Goal progress
        if (goalTxtEl) goalTxtEl.textContent = `${total} / ${dailyGoalMins}m goal`;
        if (goalFillEl) goalFillEl.style.width = `${Math.min(100, Math.round((total / dailyGoalMins) * 100))}%`;

        // Timeline
        if (timelineEl) {
            if (!dayLogs.length) {
                timelineEl.innerHTML = `<p class="dwa-timeline-empty">No sessions logged on this day.</p>`;
            } else {
                timelineEl.innerHTML = dayLogs.slice().reverse().map((h) => {
                    const col = getLabelColor(h.label);
                    return `
                        <div class="dwa-tl-item">
                            <span class="dwa-tl-node" style="background:${col}"></span>
                            <div class="dwa-tl-body">
                                <div class="dwa-tl-top">
                                    <span>${escapeHTML(h.label || "General")}</span>
                                    <span class="dwa-tl-time">${escapeHTML(h.time || "")}</span>
                                </div>
                                <span class="dwa-tl-task">${escapeHTML(h.task || "Focused Session")}</span>
                            </div>
                            <span class="dwa-tl-min">${h.minutes}m</span>
                        </div>
                    `;
                }).join("");
            }
        }

        // Stacked vertical bar
        if (stackEl) {
            stackEl.classList.toggle("is-empty", !sortedLbls.length);
            if (!sortedLbls.length) {
                stackEl.innerHTML = `<div class="ghibli-empty">No sessions logged on this day.</div>`;
            } else {
                stackEl.innerHTML = sortedLbls.map(([lbl, mins]) => {
                    const col = getLabelColor(lbl);
                    const fg = getContrastTextColor(col);
                    const pct = Math.max(12, Math.round((mins / Math.max(1, total)) * 100));
                    return `
                        <div class="ghibli-segment" style="height:${pct}%; background:${col}; color:${fg};">
                            <span class="ghibli-seg-text">${escapeHTML(lbl)} • ${mins}m</span>
                        </div>
                    `;
                }).join("");
            }
        }
    }

    document.getElementById("cal-prev-month")?.addEventListener("click", () => {
        calCursor.setMonth(calCursor.getMonth() - 1);
        renderDWACalendar();
    });
    document.getElementById("cal-next-month")?.addEventListener("click", () => {
        calCursor.setMonth(calCursor.getMonth() + 1);
        renderDWACalendar();
    });
    document.getElementById("btn-edit-goal")?.addEventListener("click", () => {
        const val = prompt("Set your daily focus goal (minutes):", String(dailyGoalMins));
        const parsed = parseInt(val || "", 10);
        if (parsed && parsed >= 10 && parsed <= 960) {
            dailyGoalMins = parsed;
            localStorage.setItem("ff_daily_goal", String(dailyGoalMins));
            savePreferencesToCloud();
            renderDWADetails();
        }
    });

    window.addEventListener("resize", renderAnalyticsKPIs);
    renderAnalyticsKPIs();
    renderDWACalendar();
    renderDWADetails();
    authReady.then(() => {
        renderAnalyticsKPIs();
        renderDWACalendar();
        renderDWADetails();
    });
}

// ==========================================
// PAGE 4: SETTINGS (settings.html)
// ==========================================
const settingsForm = document.getElementById("settings-form");
if (settingsForm) {
    const inpFocus = document.getElementById("set-focus");
    const inpShort = document.getElementById("set-short");
    const inpLong = document.getElementById("set-long");
    const inpSound = document.getElementById("set-sound");
    const inpSoundType = document.getElementById("set-sound-type");
    const inpAuto = document.getElementById("set-autostart");
    const feedback = document.getElementById("save-feedback");

    function syncSettingsFormInputs() {
        inpFocus.value = settings.focus;
        inpShort.value = settings.short;
        inpLong.value = settings.long;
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

        syncSettingsFormInputs();
        saveJSON("ff_settings", settings);
        await savePreferencesToCloud();

        const currentTimer = loadJSON("ff_timer_state", null);
        if (currentTimer && !currentTimer.isRunning && !currentTimer.isLocked) {
            const secs = currentTimer.mode === "short" ? settings.short * 60 : currentTimer.mode === "long" ? settings.long * 60 : settings.focus * 60;
            currentTimer.remainingSeconds = secs;
            saveJSON("ff_timer_state", currentTimer);
        }

        feedback.textContent = currentUser
            ? "Settings saved and synced to your account."
            : "Settings saved.";
        setTimeout(() => { feedback.textContent = ""; }, 2800);
    });

    document.getElementById("btn-test-sound")?.addEventListener("click", () => {
        const chosen = inpSoundType ? inpSoundType.value : settings.soundType;
        playChime(chosen || "chime");
    });

    // Account Auth
    const authForm = document.getElementById("auth-form");
    const authStatus = document.getElementById("auth-status");
    const authFeedback = document.getElementById("auth-feedback");
    const logoutBtn = document.getElementById("btn-auth-logout");
    const signupBtn = document.getElementById("btn-email-signup");

    function renderAuthUI() {
        if (currentUser) {
            const display = userProfileName || currentUser.email;
            if (authStatus) authStatus.textContent = `Signed in as ${display} (${currentUser.email})`;
            authForm?.classList.add("hidden");
            logoutBtn?.classList.remove("hidden");
        } else {
            if (authStatus) authStatus.textContent = "Sign in or create an account to sync your sessions, labels, and settings across devices.";
            authForm?.classList.remove("hidden");
            logoutBtn?.classList.add("hidden");
        }
    }

    authForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!db) {
            authFeedback.textContent = "Cloud sync is currently unavailable. Your data is saved locally.";
            return;
        }
        const email = document.getElementById("auth-email").value.trim();
        const password = document.getElementById("auth-password").value;
        authFeedback.textContent = "Signing in...";
        const { data, error } = await db.auth.signInWithPassword({ email, password });
        if (error) {
            authFeedback.textContent = error.message;
            return;
        }
        currentUser = data.user;
        userProfileName = (currentUser.user_metadata && currentUser.user_metadata.full_name) || "";
        if (userProfileName) localStorage.setItem("ff_user_name", userProfileName);
        await syncPreferencesFromCloud();
        await syncLogsFromCloud();
        authFeedback.textContent = "Signed in and synced.";
        renderAuthUI();
    });

    signupBtn?.addEventListener("click", async () => {
        if (!db) {
            authFeedback.textContent = "Cloud sync is currently unavailable. Your data is saved locally.";
            return;
        }
        const fullName = (document.getElementById("auth-name").value || "").trim();
        const email = document.getElementById("auth-email").value.trim();
        const password = document.getElementById("auth-password").value;
        if (!email || password.length < 6) {
            authFeedback.textContent = "Enter a valid email and a password of at least 6 characters.";
            return;
        }
        authFeedback.textContent = "Creating account...";
        const { data, error } = await db.auth.signUp({
            email,
            password,
            options: { data: { full_name: fullName } }
        });
        if (error) {
            authFeedback.textContent = error.message;
            return;
        }
        if (fullName) {
            userProfileName = fullName;
            localStorage.setItem("ff_user_name", fullName);
        }
        currentUser = data.user;
        authFeedback.textContent = "Account created! Check your email if verification is enabled.";
        renderAuthUI();
    });

    logoutBtn?.addEventListener("click", async () => {
        if (db) await db.auth.signOut();
        currentUser = null;
        authFeedback.textContent = "Signed out.";
        renderAuthUI();
    });

    wireFeedbackForm("settings-feedback-form", "settings-fb-text", "settings-fb-status", "settings");

    renderAuthUI();
    authReady.then(renderAuthUI);
}

// ==========================================
// PWA OFFLINE ENGINE & INSTALL APP BUTTONS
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
