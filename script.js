// ==========================================
// SUPABASE CLOUD CONFIGURATION
// ==========================================
const SUPABASE_URL = "https://dsizxvpmmslojmrbfgkn.supabase.co";
const SUPABASE_KEY = "sb_publishable_IJHDHcuv4E92j8ZWSc6blA_BSb04AgZ";

const db = (window.supabase && SUPABASE_KEY !== "PASTE_YOUR_PUBLISHABLE_KEY_HERE")
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

// ==========================================
// DEFAULTS, THEMES, LABELS, COLORS & HELPERS
// ==========================================
const DEFAULT_SETTINGS = {
    focus: 25,
    short: 5,
    long: 15,
    sound: true,
    soundType: "chime",
    autoStart: false
};

const SHORT_BREAK_MIN = 5;
const SHORT_BREAK_MAX = 12;
const LONG_BREAK_MIN = 15;
const LONG_BREAK_MAX = 50;

const DEFAULT_LABELS = ["Study", "Coding", "Reading", "Work", "General"];

const DEFAULT_LABEL_COLORS = {
    "Study": "#65a7d6",
    "Coding": "#58b09c",
    "Reading": "#e7b564",
    "Work": "#dd7d9d",
    "General": "#9b84d9"
};

const FALLBACK_HEX_COLORS = [
    "#65a7d6", "#58b09c", "#e7b564", "#dd7d9d", "#9b84d9", "#e09266", "#83bd6a"
];

const THEME_PALETTE = [
    { id: "sage-mist",      name: "Sage Mist",      gradient: "linear-gradient(135deg, #d7f2e8, #4c8f78)" },
    { id: "midnight-pine",  name: "Midnight Pine",  gradient: "linear-gradient(135deg, #162923, #72bda5)" },
    { id: "ocean-breeze",   name: "Ocean Breeze",   gradient: "linear-gradient(135deg, #d6eefc, #3b82b6)" },
    { id: "deep-ocean",     name: "Deep Ocean",     gradient: "linear-gradient(135deg, #102136, #5eb8e6)" },
    { id: "lavender-cloud", name: "Lavender Cloud", gradient: "linear-gradient(135deg, #eae2fc, #7c67c4)" },
    { id: "twilight-plum",  name: "Twilight Plum",  gradient: "linear-gradient(135deg, #1f172e, #a58be8)" },
    { id: "warm-peach",     name: "Warm Peach",     gradient: "linear-gradient(135deg, #fce7d6, #c97b4b)" },
    { id: "amber-dusk",     name: "Amber Dusk",     gradient: "linear-gradient(135deg, #291e16, #dfa066)" },
    { id: "rose-quartz",    name: "Rose Quartz",    gradient: "linear-gradient(135deg, #fae0e8, #bd6582)" },
    { id: "nordic-slate",   name: "Nordic Slate",   gradient: "linear-gradient(135deg, #161d26, #7ea8c7)" }
];

const MOTIVATIONAL_QUOTES = [
    { text: "Small consistent steps build extraordinary outcomes.", author: "FocusFlow" },
    { text: "Calm focus is a superpower in a noisy world.", author: "FocusFlow" },
    { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
    { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
    { text: "You do not rise to the level of your goals. You fall to the level of your systems.", author: "James Clear" },
    { text: "One focused session completed is better than ten planned.", author: "FocusFlow" },
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { text: "Protect your attention; it is your most valuable asset.", author: "FocusFlow" },
    { text: "Progress, not perfection, is what moves you forward.", author: "FocusFlow" },
    { text: "Rest when you need to, then return with quiet clarity.", author: "FocusFlow" }
];

const GUIDE_STEPS = [
    {
        icon: "✨",
        title: "Deep Focus, Visualized",
        body: "FocusFlow turns every study or work block into a calm visual rhythm. Watch the luminous golden border sweep clockwise as fine glittering dust shimmers inside the timer, paired with soothing rain, fireplace, river, or wind ambience.",
        tip: "Tip: Once a timer starts, mode and label switching lock automatically so you stay committed—use Pause or Reset anytime."
    },
    {
        icon: "🗂️",
        title: "Searchable Time History",
        body: "Every completed focus session is logged automatically with its color-coded label, task note, date, and completion time. Filter by label or search keywords anytime in the History tab.",
        tip: "Tip: Your logs stay 100% private to your device—or your personal account when signed in."
    },
    {
        icon: "🎨",
        title: "10 Soothing Ambient Themes",
        body: "Tap the palette icon in the top-right bar on any page to switch instantly between 5 airy light themes and 5 restful dark themes—complete with soft ambient lighting and custom label colors.",
        tip: "Tip: Tap '+ Add Session' on the Timer to create custom labels with any color you like."
    },
    {
        icon: "📊",
        title: "Smart Date-Wise Analytics",
        body: "Track your streak, 7-day focus chart, and label breakdown. In Date-Wise Analysis, click any date on the inline calendar to inspect its Day Summary, daily goal progress, chronological timeline, and glowing stacked bar.",
        tip: "Tip: Tap the pencil icon on your daily goal bar to customize your daily minute target."
    },
    {
        icon: "⚙️",
        title: "Settings & Cloud Sync",
        body: "Fine-tune your Focus minutes, Short Break (5–12m), Long Break (15–50m), and pick from 6 studio Web Audio chimes. Sign up with your Name, Email, and Password to sync logs, labels, colors, and themes across devices.",
        tip: "Tip: Tap the 'Timer Settings' button right below the Focus/Break bar anytime for quick adjustments."
    }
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

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function getLocalDateKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
}

function parseDateKey(key) {
    const parts = key.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
}

function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
}

function normalizeSettings(raw) {
    const merged = Object.assign({}, DEFAULT_SETTINGS, raw || {});
    merged.focus = clamp(parseInt(merged.focus, 10) || 25, 1, 180);
    merged.short = clamp(parseInt(merged.short, 10) || SHORT_BREAK_MIN, SHORT_BREAK_MIN, SHORT_BREAK_MAX);
    merged.long = clamp(parseInt(merged.long, 10) || LONG_BREAK_MIN, LONG_BREAK_MIN, LONG_BREAK_MAX);
    merged.sound = Boolean(merged.sound);
    merged.soundType = merged.soundType || "chime";
    merged.autoStart = Boolean(merged.autoStart);
    return merged;
}

function hexToRgb(hex) {
    const clean = String(hex || "#65a7d6").replace("#", "").trim();
    const full = clean.length === 3
        ? clean.split("").map((c) => c + c).join("")
        : clean.padEnd(6, "0").slice(0, 6);
    const num = parseInt(full, 16);
    if (isNaN(num)) return { r: 101, g: 167, b: 214 };
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function adjustHex(hex, amount) {
    const { r, g, b } = hexToRgb(hex);
    const c = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const rr = c(r + amount).toString(16).padStart(2, "0");
    const gg = c(g + amount).toString(16).padStart(2, "0");
    const bb = c(b + amount).toString(16).padStart(2, "0");
    return `#${rr}${gg}${bb}`;
}

function getContrastTextColor(hex) {
    const { r, g, b } = hexToRgb(hex);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.62 ? "#15201d" : "#ffffff";
}

function makeGhibliGradient(hex) {
    const light = adjustHex(hex, 34);
    const deep = adjustHex(hex, -14);
    return `linear-gradient(135deg, ${light} 0%, ${hex} 55%, ${deep} 100%)`;
}

// Local State Initialization
let settings = normalizeSettings(loadJSON("ff_settings", {}));
saveJSON("ff_settings", settings);

let historyLog = loadJSON("ff_history", []);
if (!Array.isArray(historyLog)) historyLog = [];

let sessionLabels = loadJSON("ff_custom_labels", null);
if (!Array.isArray(sessionLabels) || sessionLabels.length === 0) {
    sessionLabels = DEFAULT_LABELS.slice();
    saveJSON("ff_custom_labels", sessionLabels);
}

let labelColors = Object.assign({}, DEFAULT_LABEL_COLORS, loadJSON("ff_label_colors", {}));
saveJSON("ff_label_colors", labelColors);

let dailyGoalMins = clamp(parseInt(localStorage.getItem("ff_daily_goal"), 10) || 60, 5, 1440);
let userProfileName = (localStorage.getItem("ff_user_name") || "").trim();

function getLabelColor(labelName) {
    const key = labelName || "General";
    if (labelColors[key]) return labelColors[key];
    let hash = 0;
    for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) | 0;
    return FALLBACK_HEX_COLORS[Math.abs(hash) % FALLBACK_HEX_COLORS.length];
}

let currentUser = null;
let onPreferencesSynced = null;

// ==========================================
// IMMERSIVE INTERACTIVE BACKGROUND ENGINE
// ==========================================
function initInteractiveBackground() {
    if (document.getElementById("ambient-cursor-glow")) return;

    const cursorGlow = document.createElement("div");
    cursorGlow.id = "ambient-cursor-glow";
    cursorGlow.className = "ambient-cursor-glow";
    cursorGlow.setAttribute("aria-hidden", "true");

    const breathLayer = document.createElement("div");
    breathLayer.className = "focus-breath-layer";
    breathLayer.setAttribute("aria-hidden", "true");

    const particleLayer = document.createElement("div");
    particleLayer.className = "ambient-particles";
    particleLayer.setAttribute("aria-hidden", "true");

    const orbCount = window.innerWidth < 640 ? 9 : 15;
    for (let i = 0; i < orbCount; i++) {
        const orb = document.createElement("span");
        orb.className = "ambient-orb";
        const size = 6 + ((i * 7) % 14);
        orb.style.width = `${size}px`;
        orb.style.height = `${size}px`;
        orb.style.left = `${(i * 17 + 5) % 94}%`;
        orb.style.animationDuration = `${13 + (i % 6) * 3}s`;
        orb.style.animationDelay = `-${(i * 2.3).toFixed(1)}s`;
        orb.style.setProperty("--drift-x", `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 8)}px`);
        particleLayer.appendChild(orb);
    }

    document.body.prepend(particleLayer);
    document.body.prepend(breathLayer);
    document.body.prepend(cursorGlow);

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.32;
    let currX = targetX;
    let currY = targetY;
    let rafActive = false;

    function animateAurora() {
        currX += (targetX - currX) * 0.08;
        currY += (targetY - currY) * 0.08;
        cursorGlow.style.left = `${currX}px`;
        cursorGlow.style.top = `${currY}px`;
        if (Math.abs(targetX - currX) > 0.5 || Math.abs(targetY - currY) > 0.5) {
            requestAnimationFrame(animateAurora);
        } else {
            rafActive = false;
        }
    }

    window.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        targetX = e.clientX;
        targetY = e.clientY;
        if (!rafActive) {
            rafActive = true;
            requestAnimationFrame(animateAurora);
        }
    }, { passive: true });
}

initInteractiveBackground();

// ==========================================
// 10-THEME FLOATING PALETTE POPOVER ENGINE
// ==========================================
const themeBtn = document.getElementById("theme-toggle");
const allThemeIds = THEME_PALETTE.map((t) => t.id);
let currentTheme = localStorage.getItem("ff_theme_v3") || "sage-mist";
if (!allThemeIds.includes(currentTheme)) currentTheme = "sage-mist";

function applyTheme(theme, skipCloudSync) {
    if (!allThemeIds.includes(theme)) return;
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ff_theme_v3", theme);

    document.querySelectorAll("[data-theme-pick]").forEach((el) => {
        el.classList.toggle("active", el.getAttribute("data-theme-pick") === theme);
    });

    if (document.getElementById("focus-chart")) {
        drawAnalyticsChart();
    }

    if (typeof window.redrawCelestialRing === "function") {
        window.redrawCelestialRing();
    }

    if (!skipCloudSync) {
        savePreferencesToCloud();
    }
}

function setupThemePalettePopover() {
    if (!themeBtn) return;

    themeBtn.title = "Choose Theme";
    themeBtn.setAttribute("aria-label", "Choose Theme");
    themeBtn.setAttribute("aria-expanded", "false");
    themeBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="13.5" cy="6.5" r=".8" fill="currentColor"></circle>
            <circle cx="17.5" cy="10.5" r=".8" fill="currentColor"></circle>
            <circle cx="8.5" cy="7.5" r=".8" fill="currentColor"></circle>
            <circle cx="6.5" cy="12.5" r=".8" fill="currentColor"></circle>
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
        </svg>
    `;

    const popover = document.createElement("div");
    popover.id = "theme-popover";
    popover.className = "theme-popover hidden";
    popover.setAttribute("role", "menu");
    popover.innerHTML = `
        <div class="theme-popover-title">Themes</div>
        <div class="theme-popover-grid">
            ${THEME_PALETTE.map((t) => `
                <button type="button" class="theme-circle-btn ${t.id === currentTheme ? "active" : ""}" data-theme-pick="${t.id}">
                    <span class="theme-circle-dot" style="background: ${t.gradient};"></span>
                    <span class="theme-circle-name">${t.name}</span>
                </button>
            `).join("")}
        </div>
    `;

    const container = themeBtn.parentElement || document.body;
    container.appendChild(popover);

    function positionPopover() {
        const btnRect = themeBtn.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        const popW = 236;
        const margin = 12;

        let desiredLeft = btnRect.left - containerRect.left;
        const screenLeft = containerRect.left + desiredLeft;

        if (screenLeft + popW > window.innerWidth - margin) {
            desiredLeft = (window.innerWidth - margin - popW) - containerRect.left;
        }
        if (containerRect.left + desiredLeft < margin) {
            desiredLeft = margin - containerRect.left;
        }
        popover.style.left = `${Math.round(desiredLeft)}px`;
    }

    function openPopover() {
        positionPopover();
        popover.classList.remove("hidden");
        themeBtn.classList.add("active");
        themeBtn.setAttribute("aria-expanded", "true");
    }

    function closePopover() {
        popover.classList.add("hidden");
        themeBtn.classList.remove("active");
        themeBtn.setAttribute("aria-expanded", "false");
    }

    themeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (popover.classList.contains("hidden")) openPopover();
        else closePopover();
    });

    popover.querySelectorAll("[data-theme-pick]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            applyTheme(btn.getAttribute("data-theme-pick"), false);
            closePopover();
        });
    });

    document.addEventListener("click", (e) => {
        if (!popover.classList.contains("hidden") && !popover.contains(e.target) && e.target !== themeBtn) {
            closePopover();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !popover.classList.contains("hidden")) closePopover();
    });

    window.addEventListener("resize", () => {
        if (!popover.classList.contains("hidden")) positionPopover();
    });
}

setupThemePalettePopover();
applyTheme(currentTheme, true);

document.querySelectorAll(".theme-card").forEach((card) => {
    card.addEventListener("click", () => {
        applyTheme(card.getAttribute("data-theme-pick"), false);
    });
});

// ==========================================
// USER PREFERENCES CLOUD SYNC
// ==========================================
async function savePreferencesToCloud() {
    if (!db || !currentUser) return;
    try {
        const payload = {
            user_id: currentUser.id,
            full_name: userProfileName || "",
            theme: currentTheme,
            daily_goal: dailyGoalMins,
            settings: settings,
            session_labels: sessionLabels,
            label_colors: labelColors,
            updated_at: new Date().toISOString()
        };

        const { error } = await db
            .from("user_preferences")
            .upsert(payload, { onConflict: "user_id" });

        if (error) console.error("Supabase preferences save error:", error.message);
    } catch (e) {
        console.error("Network error saving preferences:", e);
    }
}

async function syncPreferencesFromCloud(overrideName) {
    if (!db || !currentUser) return;
    try {
        const { data, error } = await db
            .from("user_preferences")
            .select("*")
            .eq("user_id", currentUser.id)
            .maybeSingle();

        if (error) {
            console.error("Supabase preferences fetch error:", error.message);
            return;
        }

        const metaName = (currentUser.user_metadata && currentUser.user_metadata.full_name)
            ? String(currentUser.user_metadata.full_name).trim()
            : "";

        if (!data) {
            userProfileName = (overrideName || metaName || userProfileName || "").trim();
            try { localStorage.setItem("ff_user_name", userProfileName); } catch (e) {}
            updateAuthUI();
            await savePreferencesToCloud();
            return;
        }

        let needsSaveBack = false;

        if (overrideName && overrideName.trim()) {
            userProfileName = overrideName.trim();
            if (userProfileName !== (data.full_name || "").trim()) needsSaveBack = true;
        } else if (data.full_name && data.full_name.trim()) {
            userProfileName = data.full_name.trim();
        } else if (metaName) {
            userProfileName = metaName;
            needsSaveBack = true;
        }
        try { localStorage.setItem("ff_user_name", userProfileName); } catch (e) {}

        if (data.theme && allThemeIds.includes(data.theme)) applyTheme(data.theme, true);

        if (data.daily_goal) {
            dailyGoalMins = clamp(parseInt(data.daily_goal, 10) || 60, 5, 1440);
            try { localStorage.setItem("ff_daily_goal", String(dailyGoalMins)); } catch (e) {}
        }

        if (data.settings && typeof data.settings === "object" && Object.keys(data.settings).length > 0) {
            settings = normalizeSettings(data.settings);
            saveJSON("ff_settings", settings);
        }

        if (Array.isArray(data.session_labels) && data.session_labels.length > 0) {
            sessionLabels = data.session_labels.slice();
            saveJSON("ff_custom_labels", sessionLabels);
        }

        if (data.label_colors && typeof data.label_colors === "object" && Object.keys(data.label_colors).length > 0) {
            labelColors = Object.assign({}, DEFAULT_LABEL_COLORS, data.label_colors);
            saveJSON("ff_label_colors", labelColors);
        }

        updateAuthUI();
        if (typeof onPreferencesSynced === "function") onPreferencesSynced();
        if (needsSaveBack) await savePreferencesToCloud();
    } catch (e) {
        console.error("Network error fetching preferences:", e);
    }
}

// ==========================================
// NAME, EMAIL & PASSWORD AUTHENTICATION
// ==========================================
async function initAuth() {
    if (!db) return;
    try {
        const { data } = await db.auth.getSession();
        currentUser = data && data.session ? data.session.user : null;
        if (currentUser && !userProfileName && currentUser.user_metadata && currentUser.user_metadata.full_name) {
            userProfileName = String(currentUser.user_metadata.full_name).trim();
            try { localStorage.setItem("ff_user_name", userProfileName); } catch (e) {}
        }
        updateAuthUI();

        if (currentUser) await syncPreferencesFromCloud();

        db.auth.onAuthStateChange((_event, session) => {
            currentUser = session ? session.user : null;
            updateAuthUI();
        });
    } catch (e) {
        console.error("Auth init error:", e);
    }
}

function updateAuthUI() {
    const authStatus = document.getElementById("auth-status");
    const authForm = document.getElementById("auth-form");
    const logoutBtn = document.getElementById("btn-auth-logout");
    if (!authStatus || !authForm || !logoutBtn) return;

    if (currentUser) {
        const metaName = (currentUser.user_metadata && currentUser.user_metadata.full_name)
            ? String(currentUser.user_metadata.full_name).trim()
            : "";
        const displayName = userProfileName || metaName;
        authStatus.textContent = displayName
            ? `Signed in as ${displayName} (${currentUser.email})`
            : `Signed in as ${currentUser.email}`;
        authForm.classList.add("hidden");
        logoutBtn.classList.remove("hidden");
    } else {
        authStatus.textContent = "Log in or sign up to sync your sessions, custom labels, colors, and settings across devices.";
        authForm.classList.remove("hidden");
        logoutBtn.classList.add("hidden");
    }
}

const authReady = initAuth();

const authForm = document.getElementById("auth-form");
const authNameInp = document.getElementById("auth-name");
const authEmailInp = document.getElementById("auth-email");
const authPassInp = document.getElementById("auth-password");
const loginBtn = document.getElementById("btn-email-login");
const signupBtn = document.getElementById("btn-email-signup");
const logoutBtn = document.getElementById("btn-auth-logout");
const authFeedback = document.getElementById("auth-feedback");

function setAuthMessage(msg) {
    if (authFeedback) authFeedback.textContent = msg;
}

if (authForm) {
    authForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!db) {
            setAuthMessage("Add your Supabase Publishable Key in script.js first.");
            return;
        }
        const enteredName = authNameInp ? authNameInp.value.trim() : "";
        const email = authEmailInp.value.trim();
        const password = authPassInp.value;

        loginBtn.disabled = true;
        signupBtn.disabled = true;
        setAuthMessage("Logging in...");

        try {
            const { data, error } = await db.auth.signInWithPassword({ email, password });
            if (error) {
                setAuthMessage(error.message);
            } else {
                currentUser = data && data.user ? data.user : currentUser;
                if (enteredName && currentUser) {
                    await db.auth.updateUser({ data: { full_name: enteredName } });
                }
                await Promise.all([
                    syncPreferencesFromCloud(enteredName),
                    syncLogsFromCloud()
                ]);
                authPassInp.value = "";
                if (authNameInp) authNameInp.value = "";
                updateAuthUI();
                setAuthMessage("Logged in & synced!");
                setTimeout(() => setAuthMessage(""), 2500);
            }
        } finally {
            loginBtn.disabled = false;
            signupBtn.disabled = false;
        }
    });

    signupBtn.addEventListener("click", async () => {
        if (!db) {
            setAuthMessage("Add your Supabase Publishable Key in script.js first.");
            return;
        }
        const fullName = authNameInp ? authNameInp.value.trim() : "";
        const email = authEmailInp.value.trim();
        const password = authPassInp.value;

        if (fullName.length < 2) {
            setAuthMessage("Please enter your full name to sign up.");
            if (authNameInp) authNameInp.focus();
            return;
        }
        if (!email || !email.includes("@")) {
            setAuthMessage("Please enter a valid email address.");
            return;
        }
        if (password.length < 6) {
            setAuthMessage("Password must be at least 6 characters.");
            return;
        }

        loginBtn.disabled = true;
        signupBtn.disabled = true;
        setAuthMessage("Creating account...");

        try {
            const { data, error } = await db.auth.signUp({
                email,
                password,
                options: { data: { full_name: fullName } }
            });
            if (error) {
                setAuthMessage(error.message);
            } else if (data && data.session) {
                currentUser = data.session.user;
                userProfileName = fullName;
                try { localStorage.setItem("ff_user_name", userProfileName); } catch (e) {}
                await Promise.all([
                    savePreferencesToCloud(),
                    syncLogsFromCloud()
                ]);
                authPassInp.value = "";
                if (authNameInp) authNameInp.value = "";
                updateAuthUI();
                setAuthMessage(`Welcome, ${fullName}! Account created and signed in.`);
                setTimeout(() => setAuthMessage(""), 3000);
            } else {
                authPassInp.value = "";
                if (authNameInp) authNameInp.value = "";
                setAuthMessage("Account created! Check your inbox to confirm, then log in.");
            }
        } finally {
            loginBtn.disabled = false;
            signupBtn.disabled = false;
        }
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
        if (!db) return;
        await db.auth.signOut();
        currentUser = null;
        userProfileName = "";
        historyLog = [];
        saveJSON("ff_history", historyLog);
        try { localStorage.removeItem("ff_user_name"); } catch (e) {}
        updateAuthUI();
        setAuthMessage("Signed out successfully.");
        setTimeout(() => setAuthMessage(""), 2500);
    });
}

// ==========================================
// SUPABASE CLOUD SYNC (STRICTLY PER-USER ONLY)
// ==========================================
async function syncLogsFromCloud() {
    if (!db || !currentUser) return;
    try {
        const { data, error } = await db
            .from("focus_logs")
            .select("*")
            .eq("user_id", currentUser.id)
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Supabase fetch error:", error.message);
            return;
        }
        historyLog = data || [];
        saveJSON("ff_history", historyLog);
    } catch (e) {
        console.error("Network error fetching logs:", e);
    }
}

async function addLogToCloud(entry) {
    if (!db || !currentUser) return entry;
    try {
        const payload = {
            user_id: currentUser.id,
            date: entry.date,
            time: entry.time,
            minutes: entry.minutes,
            label: entry.label,
            task: entry.task
        };

        const { data, error } = await db.from("focus_logs").insert([payload]).select().single();
        if (error) {
            console.error("Supabase insert error:", error.message);
            return entry;
        }
        return data;
    } catch (e) {
        return entry;
    }
}

async function deleteLogFromCloud(id) {
    if (!db || !currentUser) return;
    try {
        await db.from("focus_logs").delete().eq("id", id).eq("user_id", currentUser.id);
    } catch (e) {}
}

async function clearAllLogsFromCloud() {
    if (!db || !currentUser) return;
    try {
        await db.from("focus_logs").delete().eq("user_id", currentUser.id);
    } catch (e) {}
}

async function submitFeedbackToCloud(rating, message, statusEl) {
    if (!message.trim()) return false;
    if (!db) {
        if (statusEl) statusEl.textContent = "Feedback saved locally (connect Supabase key to sync).";
        return true;
    }

    const displayName = userProfileName
        || (currentUser && currentUser.user_metadata && currentUser.user_metadata.full_name)
        || "Guest";
    const emailVal = currentUser ? currentUser.email : "Guest";

    const { error } = await db.from("feedback").insert([{
        user_name: displayName,
        user_email: emailVal,
        rating: rating,
        message: message.trim()
    }]);

    if (error) {
        const retry = await db.from("feedback").insert([{
            user_email: currentUser ? `${displayName} (${currentUser.email})` : "Guest",
            rating: rating,
            message: message.trim()
        }]);
        if (retry.error) {
            if (statusEl) statusEl.textContent = "Could not send feedback: " + retry.error.message;
            return false;
        }
    }
    if (statusEl) statusEl.textContent = "Thank you! Your feedback was sent.";
    return true;
}

function bindFeedbackForm(formId, textareaId, statusId, groupName, onDone) {
    const formEl = document.getElementById(formId);
    if (!formEl) return;

    let selectedRating = 5;
    const group = document.querySelector(`[data-rating-group="${groupName}"]`);
    if (group) {
        group.querySelectorAll(".rate-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                selectedRating = parseInt(btn.getAttribute("data-val"), 10) || 5;
                group.querySelectorAll(".rate-btn").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
            });
        });
    }

    formEl.addEventListener("submit", async (e) => {
        e.preventDefault();
        const textarea = document.getElementById(textareaId);
        const statusEl = document.getElementById(statusId);
        const ok = await submitFeedbackToCloud(selectedRating, textarea.value, statusEl);
        if (ok) {
            textarea.value = "";
            setTimeout(() => {
                if (statusEl) statusEl.textContent = "";
                if (onDone) onDone();
            }, 1600);
        }
    });
}

const feedbackModal = document.getElementById("feedback-modal");
if (feedbackModal) {
    const openFbBtn = document.getElementById("btn-open-feedback");
    const closeFbX = document.getElementById("btn-close-fb-x");

    function closeFeedbackModal() { feedbackModal.classList.add("hidden"); }
    if (openFbBtn) openFbBtn.addEventListener("click", () => feedbackModal.classList.remove("hidden"));
    if (closeFbX) closeFbX.addEventListener("click", closeFeedbackModal);
    feedbackModal.addEventListener("click", (e) => { if (e.target === feedbackModal) closeFeedbackModal(); });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !feedbackModal.classList.contains("hidden")) closeFeedbackModal();
    });

    bindFeedbackForm("modal-feedback-form", "modal-fb-text", "modal-fb-status", "modal", closeFeedbackModal);
}

bindFeedbackForm("settings-feedback-form", "settings-fb-text", "settings-fb-status", "settings");

// ==========================================
// 5-STEP INTERACTIVE WALKTHROUGH MODAL
// ==========================================
const guideModal = document.getElementById("guide-modal");
if (guideModal) {
    const openGuideBtn = document.getElementById("btn-open-guide");
    const openGuideCardBtn = document.getElementById("btn-guide-card");
    const closeGuideX = document.getElementById("btn-close-guide-x");
    const prevBtn = document.getElementById("btn-guide-prev");
    const nextBtn = document.getElementById("btn-guide-next");
    const skipBtn = document.getElementById("btn-guide-skip");

    const stepBadgeEl = document.getElementById("guide-step-badge");
    const stepIconEl = document.getElementById("guide-step-icon");
    const stepTitleEl = document.getElementById("guide-step-title");
    const stepBodyEl = document.getElementById("guide-step-body");
    const stepTipEl = document.getElementById("guide-step-tip");
    const dotsEl = document.getElementById("guide-dots");
    const stageEl = guideModal.querySelector(".guide-stage");

    let guideIndex = 0;

    function renderGuideStep() {
        const step = GUIDE_STEPS[guideIndex];
        stepBadgeEl.textContent = `STEP ${guideIndex + 1} OF ${GUIDE_STEPS.length}`;
        stepIconEl.textContent = step.icon;
        stepTitleEl.textContent = step.title;
        stepBodyEl.textContent = step.body;
        stepTipEl.textContent = step.tip;

        if (stageEl) {
            stageEl.style.animation = "none";
            void stageEl.offsetWidth;
            stageEl.style.animation = "guideFadeIn 0.24s ease";
        }

        dotsEl.innerHTML = GUIDE_STEPS.map((_, idx) =>
            `<span class="guide-dot ${idx === guideIndex ? "active" : ""}"></span>`
        ).join("");

        prevBtn.disabled = guideIndex === 0;
        prevBtn.style.visibility = guideIndex === 0 ? "hidden" : "visible";
        nextBtn.textContent = guideIndex === GUIDE_STEPS.length - 1 ? "GET STARTED" : "NEXT →";
    }

    function openGuide() {
        guideIndex = 0;
        renderGuideStep();
        guideModal.classList.remove("hidden");
    }

    function closeGuide() {
        guideModal.classList.add("hidden");
        localStorage.setItem("ff_guide_v2_seen", "true");
    }

    if (!localStorage.getItem("ff_guide_v2_seen")) openGuide();
    if (openGuideBtn) openGuideBtn.addEventListener("click", openGuide);
    if (openGuideCardBtn) openGuideCardBtn.addEventListener("click", openGuide);
    if (closeGuideX) closeGuideX.addEventListener("click", closeGuide);
    if (skipBtn) skipBtn.addEventListener("click", closeGuide);

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            if (guideIndex > 0) {
                guideIndex--;
                renderGuideStep();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            if (guideIndex < GUIDE_STEPS.length - 1) {
                guideIndex++;
                renderGuideStep();
            } else {
                closeGuide();
            }
        });
    }

    guideModal.addEventListener("click", (e) => { if (e.target === guideModal) closeGuide(); });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !guideModal.classList.contains("hidden")) closeGuide();
    });
}

// ==========================================
// WEB AUDIO API: COMPLETION CHIMES + WARM AMBIENT SOUNDSCAPES
// ==========================================
let sharedAudioCtx = null;

function getAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume();
    return sharedAudioCtx;
}

function playTone(ctx, freq, startOffset, duration, volume, type, endFreq) {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + Math.min(0.04, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
}

function playChime(previewType) {
    if (!previewType && !settings.sound) return;
    try {
        const ctx = getAudioContext();
        if (!ctx) return;

        const choice = previewType || settings.soundType || "chime";

        if (choice === "bowl") {
            playTone(ctx, 220, 0, 2.6, 0.22, "sine");
            playTone(ctx, 222.5, 0, 2.6, 0.14, "sine");
            playTone(ctx, 440, 0.02, 1.8, 0.08, "sine");
            playTone(ctx, 659.25, 0.04, 1.2, 0.04, "sine");
        } else if (choice === "crystal") {
            [880, 1046.5, 1174.66, 1318.51, 1567.98].forEach((freq, i) => {
                playTone(ctx, freq, i * 0.11, 0.9, 0.1, "sine");
            });
        } else if (choice === "gong") {
            playTone(ctx, 130.81, 0, 2.8, 0.26, "sine");
            playTone(ctx, 196.0, 0.03, 2.4, 0.14, "triangle");
            playTone(ctx, 261.63, 0.06, 2.0, 0.08, "sine");
        } else if (choice === "harp") {
            [261.63, 329.63, 392.0, 493.88, 523.25].forEach((freq, i) => {
                playTone(ctx, freq, i * 0.12, 1.1, 0.13, "triangle");
            });
        } else if (choice === "drops") {
            playTone(ctx, 420, 0.0, 0.18, 0.18, "sine", 780);
            playTone(ctx, 520, 0.22, 0.18, 0.16, "sine", 940);
            playTone(ctx, 470, 0.44, 0.22, 0.18, "sine", 860);
        } else {
            [440, 554.37, 659.25].forEach((freq, i) => {
                playTone(ctx, freq, i * 0.18, 0.7, 0.16, "sine");
            });
        }
    } catch (e) {}
}

// Procedural Focus Ambient Sound Engine (Warm Rain, Fireplace, River, Wind)
const AmbientSoundEngine = (function () {
    let activeType = "off";
    let masterGain = null;
    let activeNodes = [];
    let timers = [];
    let previewTimeout = null;
    let cachedPink = null;
    let cachedBrown = null;

    function getPinkBuffer(ctx) {
        if (cachedPink && cachedPink.sampleRate === ctx.sampleRate) return cachedPink;
        const len = ctx.sampleRate * 4;
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < len; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.0168980;
            data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
            b6 = white * 0.115926;
        }
        cachedPink = buf;
        return buf;
    }

    function getBrownBuffer(ctx) {
        if (cachedBrown && cachedBrown.sampleRate === ctx.sampleRate) return cachedBrown;
        const len = ctx.sampleRate * 4;
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < len; i++) {
            const white = Math.random() * 2 - 1;
            data[i] = (last + 0.02 * white) / 1.02;
            last = data[i];
            data[i] *= 2.4;
        }
        cachedBrown = buf;
        return buf;
    }

    function makeLoopSource(ctx, buffer) {
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        return src;
    }

    function clearTimers() {
        timers.forEach((id) => clearTimeout(id));
        timers = [];
        if (previewTimeout) {
            clearTimeout(previewTimeout);
            previewTimeout = null;
        }
    }

    function stop(immediate) {
        clearTimers();
        const nodesToStop = activeNodes.slice();
        const oldMaster = masterGain;
        activeNodes = [];
        masterGain = null;
        activeType = "off";

        if (!oldMaster) return;
        try {
            const ctx = getAudioContext();
            const now = ctx ? ctx.currentTime : 0;
            const fade = immediate ? 0.05 : 0.35;
            oldMaster.gain.cancelScheduledValues(now);
            oldMaster.gain.setValueAtTime(Math.max(0.0001, oldMaster.gain.value), now);
            oldMaster.gain.linearRampToValueAtTime(0.0001, now + fade);

            setTimeout(() => {
                nodesToStop.forEach((n) => {
                    try { if (n.stop) n.stop(); } catch (e) {}
                    try { if (n.disconnect) n.disconnect(); } catch (e) {}
                });
                try { oldMaster.disconnect(); } catch (e) {}
            }, Math.round(fade * 1000) + 60);
        } catch (e) {}
    }

    function setVolume(vol01) {
        if (!masterGain) return;
        try {
            const ctx = getAudioContext();
            const now = ctx.currentTime;
            masterGain.gain.cancelScheduledValues(now);
            masterGain.gain.linearRampToValueAtTime(clamp(vol01, 0, 1) * 0.52, now + 0.15);
        } catch (e) {}
    }

    function start(type, vol01, isPreview) {
        if (!type || type === "off") {
            stop(false);
            return;
        }
        if (activeType === type && !isPreview && !previewTimeout) {
            setVolume(vol01);
            return;
        }

        stop(true);
        const ctx = getAudioContext();
        if (!ctx) return;

        activeType = type;
        masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(clamp(vol01, 0, 1) * 0.52, ctx.currentTime + 0.55);
        masterGain.connect(ctx.destination);

        if (type === "rain") {
            const rainSrc = makeLoopSource(ctx, getPinkBuffer(ctx));
            const lp = ctx.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.value = 1350;
            lp.Q.value = 0.4;

            const hp = ctx.createBiquadFilter();
            hp.type = "highpass";
            hp.frequency.value = 260;

            const rainGain = ctx.createGain();
            rainGain.gain.value = 0.72;

            rainSrc.connect(hp);
            hp.connect(lp);
            lp.connect(rainGain);
            rainGain.connect(masterGain);
            rainSrc.start();
            activeNodes.push(rainSrc, hp, lp, rainGain);

            const lowSrc = makeLoopSource(ctx, getBrownBuffer(ctx));
            const lowFilter = ctx.createBiquadFilter();
            lowFilter.type = "lowpass";
            lowFilter.frequency.value = 240;
            const lowGain = ctx.createGain();
            lowGain.gain.value = 0.36;
            lowSrc.connect(lowFilter);
            lowFilter.connect(lowGain);
            lowGain.connect(masterGain);
            lowSrc.start();
            activeNodes.push(lowSrc, lowFilter, lowGain);

            function scheduleDrop() {
                if (activeType !== "rain" || !masterGain) return;
                try {
                    const now = ctx.currentTime;
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    const baseFreq = 900 + Math.random() * 1400;
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(baseFreq, now);
                    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, now + 0.035);
                    g.gain.setValueAtTime(0.0001, now);
                    g.gain.linearRampToValueAtTime(0.025 + Math.random() * 0.03, now + 0.008);
                    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
                    osc.connect(g);
                    g.connect(masterGain);
                    osc.start(now);
                    osc.stop(now + 0.05);
                } catch (e) {}
                timers.push(setTimeout(scheduleDrop, 90 + Math.random() * 260));
            }
            scheduleDrop();
        } else if (type === "fire") {
            const hearthSrc = makeLoopSource(ctx, getBrownBuffer(ctx));
            const lp = ctx.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.value = 165;
            const hearthGain = ctx.createGain();
            hearthGain.gain.value = 0.85;

            hearthSrc.connect(lp);
            lp.connect(hearthGain);
            hearthGain.connect(masterGain);
            hearthSrc.start();
            activeNodes.push(hearthSrc, lp, hearthGain);

            const hissSrc = makeLoopSource(ctx, getPinkBuffer(ctx));
            const hissBp = ctx.createBiquadFilter();
            hissBp.type = "bandpass";
            hissBp.frequency.value = 620;
            hissBp.Q.value = 1.2;
            const hissGain = ctx.createGain();
            hissGain.gain.value = 0.18;
            hissSrc.connect(hissBp);
            hissBp.connect(hissGain);
            hissGain.connect(masterGain);
            hissSrc.start();
            activeNodes.push(hissSrc, hissBp, hissGain);

            function scheduleCrackle() {
                if (activeType !== "fire" || !masterGain) return;
                try {
                    const now = ctx.currentTime;
                    const burstLen = Math.floor(ctx.sampleRate * (0.012 + Math.random() * 0.022));
                    const burstBuf = ctx.createBuffer(1, burstLen, ctx.sampleRate);
                    const ch = burstBuf.getChannelData(0);
                    for (let i = 0; i < burstLen; i++) {
                        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (burstLen * 0.28));
                    }
                    const src = ctx.createBufferSource();
                    src.buffer = burstBuf;
                    const hp = ctx.createBiquadFilter();
                    hp.type = "bandpass";
                    hp.frequency.value = 1800 + Math.random() * 2200;
                    hp.Q.value = 1.8;
                    const g = ctx.createGain();
                    g.gain.value = 0.15 + Math.random() * 0.28;
                    src.connect(hp);
                    hp.connect(g);
                    g.connect(masterGain);
                    src.start(now);
                } catch (e) {}
                timers.push(setTimeout(scheduleCrackle, 150 + Math.random() * 620));
            }
            scheduleCrackle();
        } else if (type === "river") {
            const riverBody = makeLoopSource(ctx, getBrownBuffer(ctx));
            const lp = ctx.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.value = 420;
            lp.Q.value = 0.6;

            const lfo = ctx.createOscillator();
            lfo.type = "sine";
            lfo.frequency.value = 0.14;
            const lfoGain = ctx.createGain();
            lfoGain.gain.value = 110;
            lfo.connect(lfoGain);
            lfoGain.connect(lp.frequency);

            const bodyGain = ctx.createGain();
            bodyGain.gain.value = 0.85;

            riverBody.connect(lp);
            lp.connect(bodyGain);
            bodyGain.connect(masterGain);
            riverBody.start();
            lfo.start();
            activeNodes.push(riverBody, lp, lfo, lfoGain, bodyGain);

            const shimmer = makeLoopSource(ctx, getPinkBuffer(ctx));
            const bp = ctx.createBiquadFilter();
            bp.type = "bandpass";
            bp.frequency.value = 880;
            bp.Q.value = 1.6;
            const shimmerGain = ctx.createGain();
            shimmerGain.gain.value = 0.18;

            shimmer.connect(bp);
            bp.connect(shimmerGain);
            shimmerGain.connect(masterGain);
            shimmer.start();
            activeNodes.push(shimmer, bp, shimmerGain);
        } else if (type === "wind") {
            const wind1 = makeLoopSource(ctx, getPinkBuffer(ctx));
            const bp1 = ctx.createBiquadFilter();
            bp1.type = "bandpass";
            bp1.frequency.value = 340;
            bp1.Q.value = 2.4;

            const lfo1 = ctx.createOscillator();
            lfo1.frequency.value = 0.09;
            const lfo1G = ctx.createGain();
            lfo1G.gain.value = 150;
            lfo1.connect(lfo1G);
            lfo1G.connect(bp1.frequency);

            const g1 = ctx.createGain();
            g1.gain.value = 0.82;
            wind1.connect(bp1);
            bp1.connect(g1);
            g1.connect(masterGain);
            wind1.start();
            lfo1.start();
            activeNodes.push(wind1, bp1, lfo1, lfo1G, g1);

            const wind2 = makeLoopSource(ctx, getPinkBuffer(ctx));
            const bp2 = ctx.createBiquadFilter();
            bp2.type = "bandpass";
            bp2.frequency.value = 680;
            bp2.Q.value = 3.2;

            const lfo2 = ctx.createOscillator();
            lfo2.frequency.value = 0.13;
            const lfo2G = ctx.createGain();
            lfo2G.gain.value = 200;
            lfo2.connect(lfo2G);
            lfo2G.connect(bp2.frequency);

            const g2 = ctx.createGain();
            g2.gain.value = 0.32;
            wind2.connect(bp2);
            bp2.connect(g2);
            g2.connect(masterGain);
            wind2.start();
            lfo2.start();
            activeNodes.push(wind2, bp2, lfo2, lfo2G, g2);
        }

        if (isPreview) {
            previewTimeout = setTimeout(() => {
                previewTimeout = null;
                stop(false);
            }, 2600);
        }
    }

    return { start, stop, setVolume };
})();

// ==========================================
// DESKTOP NOTIFICATIONS & STREAKS
// ==========================================
function requestDesktopNotifications(callback) {
    if (typeof Notification === "undefined") {
        alert("Desktop notifications are not supported in this browser.");
        return;
    }
    Notification.requestPermission().then((perm) => { if (callback) callback(perm); });
}

function sendDesktopNotification(title, body) {
    if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        try { new Notification(title, { body: body }); } catch (e) {}
    }
}

function calculateStreak() {
    const activeDates = new Set(historyLog.map((item) => item.date));
    let streak = 0;
    const cursor = new Date();
    if (!activeDates.has(getLocalDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    while (activeDates.has(getLocalDateKey(cursor))) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
}

function getTodayStats() {
    const todayKey = getLocalDateKey();
    const todaySessions = historyLog.filter((item) => item.date === todayKey);
    return {
        minutes: todaySessions.reduce((sum, item) => sum + item.minutes, 0),
        count: todaySessions.length,
        streak: calculateStreak()
    };
}

// ==========================================
// 60 FPS INTERIOR GLITTERING DUST & GOLDEN BORDER ENGINE
// ==========================================
function createCelestialRingEngine(canvas) {
    if (!canvas) {
        return { setRunning() {}, reset() {}, redraw() {} };
    }

    const ctx = canvas.getContext("2d");
    const DARK_THEMES = new Set([
        "midnight-pine", "deep-ocean", "twilight-plum", "amber-dusk", "nordic-slate"
    ]);

    const TOP = -Math.PI / 2;
    const TAU = Math.PI * 2;

    // Seamless 11s loop:
    // 0.0 -> 3.8s : Golden border draws clockwise from top, igniting high-frequency interior dust
    //               and sweeping lingering fading dust clockwise along with the border line.
    // 3.8 -> 4.6s : Full luminous golden border peak while interior dust shimmers densely.
    // 4.6 -> 8.2s : Golden border smoothly retracts clockwise while interior dust continues glittering.
    // 8.2 -> 11.0s: Border is off; interior dust stays alive, glittering and slowly fading until
    //               the next golden border sweep starts from the top and sweeps it along.
    const DRAW_END = 3.8;
    const HOLD_END = 4.6;
    const OFF_END = 8.2;
    const CYCLE_DURATION = 11.0;

    let isRunning = false;
    let cycleTime = 0;
    let rafId = null;
    let lastTs = 0;
    let spawnCarry = 0;
    let particles = [];

    let cssW = 380;
    let cssH = 380;
    let cx = 190;
    let cy = 190;
    let radius = 118;
    let innerClipRadius = 112;

    function isDarkTheme() {
        const t = document.documentElement.getAttribute("data-theme") || "sage-mist";
        return DARK_THEMES.has(t);
    }

    function easeInOutCubic(x) {
        const t = clamp(x, 0, 1);
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function easeInOutSine(x) {
        const t = clamp(x, 0, 1);
        return -(Math.cos(Math.PI * t) - 1) / 2;
    }

    function resize() {
        const wrapper = canvas.parentElement;
        const rect = wrapper ? wrapper.getBoundingClientRect() : { width: 268, height: 268 };
        const base = Math.max(180, Math.min(rect.width || 268, rect.height || 268));
        const pad = 56;
        cssW = base + pad * 2;
        cssH = base + pad * 2;
        cx = cssW / 2;
        cy = cssH / 2;
        radius = base * 0.435;
        innerClipRadius = Math.max(40, radius - 4.5);

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawFrame();
    }

    function getPalette() {
        if (isDarkTheme()) {
            return {
                dark: true,
                idleTrack: "rgba(255, 224, 150, 0.16)",
                idleRim: "rgba(255, 200, 96, 0.30)",
                innerWash: "rgba(255, 198, 86, 0.06)",
                bloomWide: "rgba(255, 174, 48, 0.16)",
                bloomMid: "rgba(255, 204, 98, 0.38)",
                goldRing: "rgba(255, 222, 134, 0.92)",
                core: "#fffef6",
                dustColors: [
                    [255, 184, 58],
                    [255, 212, 108],
                    [255, 232, 166],
                    [255, 248, 220],
                    [255, 255, 255]
                ],
                glintArm: [255, 246, 210]
            };
        }
        // Light themes: burnished warm amber-gold + sparkling sunlit champagne & ivory-white
        // so fine dust and the golden-white border stay sharp and unmistakable on light cards
        return {
            dark: false,
            idleTrack: "rgba(182, 122, 26, 0.22)",
            idleRim: "rgba(194, 132, 28, 0.42)",
            innerWash: "rgba(218, 156, 38, 0.06)",
            bloomWide: "rgba(196, 124, 18, 0.16)",
            bloomMid: "rgba(224, 154, 34, 0.40)",
            goldRing: "rgba(232, 164, 42, 0.96)",
            core: "#fffdf5",
            dustColors: [
                [172, 102, 10],
                [202, 128, 18],
                [226, 158, 34],
                [244, 192, 68],
                [255, 248, 218]
            ],
            glintArm: [196, 126, 18]
        };
    }

    function spawnInteriorDust(anchorAngle, spreadRad, countPerSec, dt, mode) {
        const isMobile = window.innerWidth < 640;
        const maxParticles = isMobile ? 340 : 500;
        spawnCarry += countPerSec * dt;

        while (spawnCarry >= 1) {
            spawnCarry -= 1;
            if (particles.length >= maxParticles) {
                particles.shift();
            }

            // Pick a point strictly INSIDE the timer circle near the active golden border
            const ang = anchorAngle - Math.random() * spreadRad;
            const depthRand = Math.pow(Math.random(), 1.35);
            const dist = innerClipRadius - (1.5 + depthRand * (innerClipRadius * 0.62));
            const px = cx + Math.cos(ang) * dist;
            const py = cy + Math.sin(ang) * dist;

            // Tangent (clockwise) + inward radial drift so dust streams cleanly inside the ring
            const cosA = Math.cos(ang);
            const sinA = Math.sin(ang);
            const tangX = -sinA;
            const tangY = cosA;
            const inX = -cosA;
            const inY = -sinA;

            const inwardSpeed = mode === "draw"
                ? (14 + Math.random() * 28)
                : (8 + Math.random() * 22);
            const swirlSpeed = mode === "draw"
                ? (12 + Math.random() * 22)
                : (4 + Math.random() * 14);

            const vx = inX * inwardSpeed + tangX * swirlSpeed + (Math.random() - 0.5) * 14;
            const vy = inY * inwardSpeed + tangY * swirlSpeed + (Math.random() - 0.5) * 14 + 4;

            const isGlint = Math.random() < 0.24;
            particles.push({
                x: px,
                y: py,
                vx,
                vy,
                // Razor-fine dust sizes (NOT bubbles!)
                size: isGlint ? (1.05 + Math.random() * 0.55) : (0.55 + Math.random() * 0.85),
                glint: isGlint,
                glintLen: isGlint ? (2.6 + Math.random() * 2.6) : 0,
                colorIdx: Math.floor(Math.random() * 5),
                age: 0,
                life: 3.4 + Math.random() * 2.8,
                twinkleFreq: 10 + Math.random() * 14,
                phase: Math.random() * TAU
            });
        }
    }

    function updateParticles(dt, sweeping, sweepAngle) {
        const drag = Math.pow(0.55, dt);
        const maxR = innerClipRadius - 1.5;

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.age += dt;
            if (p.age >= p.life) {
                particles.splice(i, 1);
                continue;
            }

            const dx = p.x - cx;
            const dy = p.y - cy;
            const dist = Math.hypot(dx, dy) || 1;
            const ux = dx / dist;
            const uy = dy / dist;
            // Clockwise unit tangent
            const tx = -uy;
            const ty = ux;

            if (sweeping) {
                // Gently carry lingering/fading dust clockwise with the advancing golden border line
                const pAng = Math.atan2(dy, dx);
                let delta = pAng - sweepAngle;
                while (delta > Math.PI) delta -= TAU;
                while (delta < -Math.PI) delta += TAU;
                const proximity = Math.exp(-(delta * delta) / 0.75);
                const push = (14 + 46 * proximity) * dt;
                p.vx += tx * push - ux * (6 * proximity * dt);
                p.vy += ty * push - uy * (6 * proximity * dt);
            } else {
                // Soft ambient interior swirl while lingering and fading
                p.vx += tx * (5.5 * dt);
                p.vy += ty * (5.5 * dt);
            }

            // Subtle micro-shimmer jitter
            p.x += (p.vx + Math.sin(p.age * 3.2 + p.phase) * 5.5) * dt;
            p.y += (p.vy + Math.cos(p.age * 2.7 + p.phase) * 5.5) * dt;
            p.vx *= drag;
            p.vy *= drag;

            // Keep every dust grain strictly inside the circle
            const ndx = p.x - cx;
            const ndy = p.y - cy;
            const ndist = Math.hypot(ndx, ndy);
            if (ndist > maxR) {
                const scale = maxR / ndist;
                p.x = cx + ndx * scale;
                p.y = cy + ndy * scale;
                // Reflect inward softly
                const nx = ndx / ndist;
                const ny = ndy / ndist;
                p.vx -= nx * 18 * dt;
                p.vy -= ny * 18 * dt;
            }
        }
    }

    function drawInteriorDust(pal) {
        if (particles.length === 0) return;

        ctx.save();
        // Hard clip strictly inside the timer circle so zero dust ever appears outside
        ctx.beginPath();
        ctx.arc(cx, cy, innerClipRadius, 0, TAU);
        ctx.clip();

        // Subtle warm luminous interior depth while active
        if (isRunning) {
            const wash = ctx.createRadialGradient(cx, cy, innerClipRadius * 0.2, cx, cy, innerClipRadius);
            wash.addColorStop(0, "rgba(0,0,0,0)");
            wash.addColorStop(1, pal.innerWash);
            ctx.fillStyle = wash;
            ctx.fillRect(cx - innerClipRadius, cy - innerClipRadius, innerClipRadius * 2, innerClipRadius * 2);
        }

        const [gr, gg, gb] = pal.glintArm;

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const progress = p.age / p.life;
            const fadeIn = Math.min(1, p.age / 0.14);
            const fadeOut = Math.pow(1 - progress, 1.4);
            const wave = 0.5 + 0.5 * Math.sin(p.age * p.twinkleFreq + p.phase);
            const twinkle = 0.18 + 0.82 * wave * wave;
            const alpha = fadeIn * fadeOut * twinkle;
            if (alpha <= 0.02) continue;

            const rgb = pal.dustColors[p.colorIdx];
            ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;

            // Crisp micro-dust grain (no bubble halo!)
            const d = p.size * 2;
            ctx.fillRect(p.x - p.size, p.y - p.size, d, d);

            // Sharp 4-point diamond glitter cross on sparkling specks
            if (p.glint && wave > 0.55) {
                const armAlpha = alpha * ((wave - 0.55) / 0.45) * 0.9;
                const len = p.glintLen * (0.65 + 0.35 * wave);
                ctx.fillStyle = `rgba(${gr}, ${gg}, ${gb}, ${armAlpha.toFixed(3)})`;
                ctx.fillRect(p.x - len, p.y - 0.45, len * 2, 0.9);
                ctx.fillRect(p.x - 0.45, p.y - len, 0.9, len * 2);
            }
        }

        ctx.restore();
    }

    function drawSmoothGoldenArc(startA, endA, pal, alphaScale, widthScale) {
        if (endA - startA <= 0.002 || alphaScale <= 0.01) return;
        const baseW = 8.5 * (widthScale || 1);

        ctx.save();
        ctx.lineCap = "round";

        // Pass 1: Wide soft golden aura (zero shadowBlur -> locked 60 FPS & zero clipping)
        ctx.globalAlpha = alphaScale;
        ctx.strokeStyle = pal.bloomWide;
        ctx.lineWidth = baseW * 2.15;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startA, endA, false);
        ctx.stroke();

        // Pass 2: Warm golden glow
        ctx.strokeStyle = pal.bloomMid;
        ctx.lineWidth = baseW * 1.45;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startA, endA, false);
        ctx.stroke();

        // Pass 3: Main golden border
        ctx.strokeStyle = pal.goldRing;
        ctx.lineWidth = baseW * 0.96;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startA, endA, false);
        ctx.stroke();

        // Pass 4: Crisp warm-white incandescent filament
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = baseW * 0.42;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startA, endA, false);
        ctx.stroke();

        ctx.restore();
    }

    function drawRetractingGoldenArc(startA, endA, pal) {
        const rem = endA - startA;
        if (rem <= 0.004) return;

        // Smoothly fade the entire final sliver as it finishes retracting
        const tailGlobalAlpha = rem < 0.35 ? clamp(rem / 0.35, 0, 1) : 1;
        const taperSpan = Math.min(rem, 0.32);

        if (rem > taperSpan) {
            drawSmoothGoldenArc(startA + taperSpan * 0.85, endA, pal, tailGlobalAlpha, 1);
        }

        // Silky overlapping round-cap taper with zero notches
        const steps = 8;
        const stepA = taperSpan / steps;
        for (let i = 0; i < steps; i++) {
            const frac = (i + 1) / steps;
            const segStart = startA + i * stepA;
            const segEnd = Math.min(endA, segStart + stepA * 1.4);
            drawSmoothGoldenArc(segStart, segEnd, pal, tailGlobalAlpha * frac * frac, 0.45 + 0.55 * frac);
        }
    }

    function drawIdleRing(pal) {
        ctx.save();
        ctx.strokeStyle = pal.idleTrack;
        ctx.lineWidth = 7.5;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, TAU);
        ctx.stroke();

        ctx.strokeStyle = pal.idleRim;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, TAU);
        ctx.stroke();
        ctx.restore();
    }

    function drawFrame() {
        ctx.clearRect(0, 0, cssW, cssH);
        const pal = getPalette();

        // 1. Subtle guide track underneath
        drawIdleRing(pal);

        // 2. High-frequency glittering dust strictly inside the circle
        drawInteriorDust(pal);

        // 3. Luminous golden-white border ring on top
        if (isRunning || cycleTime > 0) {
            if (cycleTime < DRAW_END) {
                const p = easeInOutCubic(cycleTime / DRAW_END);
                if (p > 0.003) {
                    drawSmoothGoldenArc(TOP, TOP + p * TAU, pal, 1, 1);
                }
            } else if (cycleTime < HOLD_END) {
                const holdP = (cycleTime - DRAW_END) / (HOLD_END - DRAW_END);
                const pulse = 1 + 0.06 * Math.sin(holdP * Math.PI);
                drawSmoothGoldenArc(TOP, TOP + TAU, pal, 1, pulse);
            } else if (cycleTime < OFF_END) {
                const d = easeInOutSine((cycleTime - HOLD_END) / (OFF_END - HOLD_END));
                drawRetractingGoldenArc(TOP + d * TAU, TOP + TAU, pal);
            }
            // OFF_END -> CYCLE_DURATION: golden border is off while interior dust keeps glittering & fading
        }
    }

    function loop(ts) {
        if (!lastTs) lastTs = ts;
        const dt = Math.min(0.033, Math.max(0.001, (ts - lastTs) / 1000));
        lastTs = ts;

        const isMobile = window.innerWidth < 640;
        let sweeping = false;
        let sweepAngle = TOP;

        if (isRunning) {
            cycleTime = (cycleTime + dt) % CYCLE_DURATION;

            if (cycleTime < DRAW_END) {
                // Phase 1: Golden border draws from top -> dense high-frequency dust bursts inside
                const p = easeInOutCubic(cycleTime / DRAW_END);
                sweepAngle = TOP + p * TAU;
                sweeping = true;
                spawnInteriorDust(sweepAngle, Math.min(0.55, p * TAU + 0.08), isMobile ? 145 : 210, dt, "draw");
            } else if (cycleTime < HOLD_END) {
                // Phase 2: Full golden ring glows -> fine shimmer across inner perimeter
                spawnInteriorDust(TOP + Math.random() * TAU, TAU, isMobile ? 55 : 85, dt, "hold");
            } else if (cycleTime < OFF_END) {
                // Phase 3: Border turns off clockwise -> gentle wisp of dust sheds inward while interior glitters
                const d = easeInOutSine((cycleTime - HOLD_END) / (OFF_END - HOLD_END));
                const tipA = TOP + d * TAU;
                spawnInteriorDust(tipA, 0.35, isMobile ? 55 : 85, dt, "off");
            }
            // Phase 4 (OFF_END -> CYCLE_DURATION): Border off, no new dust spawned -> existing dust glitters & fades
        }

        updateParticles(dt, sweeping, sweepAngle);
        drawFrame();

        if (isRunning || particles.length > 0) {
            rafId = requestAnimationFrame(loop);
        } else {
            rafId = null;
            lastTs = 0;
        }
    }

    function ensureLoop() {
        if (!rafId) {
            lastTs = 0;
            rafId = requestAnimationFrame(loop);
        }
    }

    window.addEventListener("resize", resize);
    resize();

    return {
        setRunning(running) {
            isRunning = Boolean(running);
            if (isRunning || particles.length > 0) {
                ensureLoop();
            } else {
                drawFrame();
            }
        },
        reset() {
            isRunning = false;
            cycleTime = 0;
            spawnCarry = 0;
            particles = [];
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
            lastTs = 0;
            drawFrame();
        },
        redraw() {
            drawFrame();
        }
    };
}

// ==========================================
// PAGE 1: FOCUS TIMER (index.html)
// ==========================================
const timerDisplay = document.getElementById("timer-display");

if (timerDisplay) {
    const timerCardEl = document.getElementById("timer-card");
    const modeSwitcherEl = document.getElementById("mode-switcher-unified");
    const modeLockNoteEl = document.getElementById("mode-lock-note");
    const labelPickerEl = document.getElementById("label-picker");
    const celestialCanvas = document.getElementById("celestial-ring-canvas");
    const statusEl = document.getElementById("timer-status");
    const startPauseBtn = document.getElementById("btn-start-pause");
    const resetBtn = document.getElementById("btn-reset");
    const taskInput = document.getElementById("task-input");
    const focusModeBtn = document.getElementById("mode-focus-btn");
    const breakGlideSwitch = document.getElementById("break-glide-switch");
    const breakGlideOpts = document.querySelectorAll(".break-glide-opt");
    const pillGroupEl = document.getElementById("label-pill-group");
    const quickNotifyBtn = document.getElementById("btn-quick-notify");
    const quoteBanner = document.getElementById("quote-banner");
    const quoteTextEl = document.getElementById("quote-text");
    const quoteAuthorEl = document.getElementById("quote-author");
    const dismissQuoteBtn = document.getElementById("btn-dismiss-quote");

    const ambientPills = document.querySelectorAll(".ambient-pill");
    const ambientVolSlider = document.getElementById("ambient-volume");

    const celestialRing = createCelestialRingEngine(celestialCanvas);
    window.redrawCelestialRing = () => celestialRing.redraw();

    let tickInterval = null;

    let selectedAmbient = localStorage.getItem("ff_ambient_sound") || "off";
    const savedAmbVol = parseInt(localStorage.getItem("ff_ambient_vol"), 10);
    let ambientVol = isNaN(savedAmbVol) ? 45 : clamp(savedAmbVol, 0, 100);
    if (ambientVolSlider) ambientVolSlider.value = ambientVol;

    function getModeSeconds(mode) {
        if (mode === "short") return settings.short * 60;
        if (mode === "long") return settings.long * 60;
        return settings.focus * 60;
    }

    let timerState = loadJSON("ff_timer_state", {
        mode: "focus",
        preferredBreak: "short",
        isRunning: false,
        isLocked: false,
        endTime: null,
        remainingSeconds: getModeSeconds("focus"),
        label: sessionLabels[0] || "Study",
        task: ""
    });
    if (typeof timerState.isLocked !== "boolean") {
        timerState.isLocked = timerState.isRunning || timerState.remainingSeconds < getModeSeconds(timerState.mode);
    }
    if (timerState.preferredBreak !== "short" && timerState.preferredBreak !== "long") {
        timerState.preferredBreak = timerState.mode === "long" ? "long" : "short";
    }
    if (!sessionLabels.includes(timerState.label)) {
        timerState.label = sessionLabels[0] || "Study";
    }

    function syncAmbientPlayback() {
        if (timerState.isRunning && timerState.mode === "focus" && selectedAmbient !== "off") {
            AmbientSoundEngine.start(selectedAmbient, ambientVol / 100, false);
        } else {
            AmbientSoundEngine.stop(false);
        }
    }

    function renderAmbientUI() {
        ambientPills.forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-ambient") === selectedAmbient);
        });
    }

    ambientPills.forEach((btn) => {
        btn.addEventListener("click", () => {
            selectedAmbient = btn.getAttribute("data-ambient") || "off";
            try { localStorage.setItem("ff_ambient_sound", selectedAmbient); } catch (e) {}
            renderAmbientUI();

            if (selectedAmbient === "off") {
                AmbientSoundEngine.stop(false);
            } else if (timerState.isRunning && timerState.mode === "focus") {
                AmbientSoundEngine.start(selectedAmbient, ambientVol / 100, false);
            } else {
                AmbientSoundEngine.start(selectedAmbient, ambientVol / 100, true);
            }
        });
    });

    if (ambientVolSlider) {
        ambientVolSlider.addEventListener("input", () => {
            ambientVol = clamp(parseInt(ambientVolSlider.value, 10) || 0, 0, 100);
            try { localStorage.setItem("ff_ambient_vol", String(ambientVol)); } catch (e) {}
            AmbientSoundEngine.setVolume(ambientVol / 100);
        });
    }

    const labelModal = document.getElementById("label-modal");
    const openLabelModalBtn = document.getElementById("btn-manage-labels");
    const closeLabelModalX = document.getElementById("btn-close-label-x");
    const addLabelForm = document.getElementById("add-label-form");
    const newLabelInput = document.getElementById("new-label-input");
    const newLabelColorInput = document.getElementById("new-label-color");
    const labelManagerList = document.getElementById("label-manager-list");
    const labelModalMsg = document.getElementById("label-modal-msg");
    let editingLabelIndex = -1;

    function renderLabelPills() {
        if (!pillGroupEl) return;
        if (!sessionLabels.includes(timerState.label)) {
            timerState.label = sessionLabels[0] || "Study";
            saveJSON("ff_timer_state", timerState);
        }
        const locked = Boolean(timerState.isLocked);
        pillGroupEl.innerHTML = "";
        sessionLabels.forEach((lbl) => {
            const color = getLabelColor(lbl);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "label-pill" + (lbl === timerState.label ? " active" : "");
            btn.disabled = locked;
            btn.style.setProperty("--pill-color", color);
            btn.style.setProperty("--pill-text", getContrastTextColor(color));
            btn.innerHTML = `<span class="label-pill-dot" style="background: ${color};"></span><span>${escapeHTML(lbl)}</span>`;
            btn.addEventListener("click", () => {
                if (timerState.isLocked) return;
                timerState.label = lbl;
                saveJSON("ff_timer_state", timerState);
                renderLabelPills();
                renderTimerUI();
            });
            pillGroupEl.appendChild(btn);
        });
    }

    function showLabelMsg(msg) {
        if (!labelModalMsg) return;
        labelModalMsg.textContent = msg;
        if (msg) setTimeout(() => { if (labelModalMsg.textContent === msg) labelModalMsg.textContent = ""; }, 2400);
    }

    function renderLabelManager() {
        if (!labelManagerList) return;
        labelManagerList.innerHTML = "";

        sessionLabels.forEach((lbl, idx) => {
            const currentColor = getLabelColor(lbl);
            const row = document.createElement("div");
            row.className = "label-manager-item";

            if (editingLabelIndex === idx) {
                const editWrap = document.createElement("div");
                editWrap.className = "label-edit-wrap";

                const inp = document.createElement("input");
                inp.type = "text";
                inp.className = "label-edit-input";
                inp.value = lbl;
                inp.maxLength = 24;

                const colorInp = document.createElement("input");
                colorInp.type = "color";
                colorInp.className = "label-color-circle";
                colorInp.value = currentColor;
                colorInp.title = "Pick label color";

                editWrap.appendChild(inp);
                editWrap.appendChild(colorInp);

                const actions = document.createElement("div");
                actions.className = "label-manager-actions";

                const saveBtn = document.createElement("button");
                saveBtn.type = "button";
                saveBtn.className = "btn-mini";
                saveBtn.textContent = "Save";
                saveBtn.addEventListener("click", () => {
                    const updated = inp.value.trim();
                    if (!updated) { showLabelMsg("Label name cannot be empty."); return; }
                    const duplicate = sessionLabels.some((item, i) => i !== idx && item.toLowerCase() === updated.toLowerCase());
                    if (duplicate) { showLabelMsg("That label already exists."); return; }

                    const oldName = sessionLabels[idx];
                    sessionLabels[idx] = updated;
                    labelColors[updated] = colorInp.value;
                    saveJSON("ff_custom_labels", sessionLabels);
                    saveJSON("ff_label_colors", labelColors);
                    savePreferencesToCloud();

                    if (timerState.label === oldName) {
                        timerState.label = updated;
                        saveJSON("ff_timer_state", timerState);
                    }
                    editingLabelIndex = -1;
                    renderLabelPills();
                    renderLabelManager();
                    renderTimerUI();
                    showLabelMsg("Label & color updated for future sessions.");
                });

                const cancelBtn = document.createElement("button");
                cancelBtn.type = "button";
                cancelBtn.className = "btn-mini";
                cancelBtn.textContent = "Cancel";
                cancelBtn.addEventListener("click", () => {
                    editingLabelIndex = -1;
                    renderLabelManager();
                });

                actions.appendChild(saveBtn);
                actions.appendChild(cancelBtn);
                row.appendChild(editWrap);
                row.appendChild(actions);
                setTimeout(() => inp.focus(), 20);
            } else {
                const nameSpan = document.createElement("span");
                nameSpan.className = "label-manager-name";
                nameSpan.textContent = lbl;

                const colorInp = document.createElement("input");
                colorInp.type = "color";
                colorInp.className = "label-color-circle";
                colorInp.value = currentColor;
                colorInp.title = `Change color for ${lbl}`;
                colorInp.addEventListener("input", () => {
                    labelColors[lbl] = colorInp.value;
                    saveJSON("ff_label_colors", labelColors);
                    renderLabelPills();
                    updateTodayWidgets();
                });
                colorInp.addEventListener("change", () => savePreferencesToCloud());

                const actions = document.createElement("div");
                actions.className = "label-manager-actions";

                const editBtn = document.createElement("button");
                editBtn.type = "button";
                editBtn.className = "btn-mini";
                editBtn.textContent = "Edit";
                editBtn.addEventListener("click", () => {
                    editingLabelIndex = idx;
                    renderLabelManager();
                });

                const delBtn = document.createElement("button");
                delBtn.type = "button";
                delBtn.className = "btn-danger-sm";
                delBtn.textContent = "Delete";
                delBtn.addEventListener("click", () => {
                    if (sessionLabels.length <= 1) {
                        showLabelMsg("Keep at least one session label.");
                        return;
                    }
                    const removed = sessionLabels.splice(idx, 1)[0];
                    saveJSON("ff_custom_labels", sessionLabels);
                    savePreferencesToCloud();
                    if (timerState.label === removed) {
                        timerState.label = sessionLabels[0];
                        saveJSON("ff_timer_state", timerState);
                    }
                    renderLabelPills();
                    renderLabelManager();
                    renderTimerUI();
                    showLabelMsg(`Deleted "${removed}" (past logs kept).`);
                });

                actions.appendChild(editBtn);
                actions.appendChild(delBtn);
                row.appendChild(nameSpan);
                row.appendChild(colorInp);
                row.appendChild(actions);
            }
            labelManagerList.appendChild(row);
        });
    }

    if (labelModal) {
        function closeLabelModal() {
            editingLabelIndex = -1;
            labelModal.classList.add("hidden");
        }
        if (openLabelModalBtn) {
            openLabelModalBtn.addEventListener("click", () => {
                if (timerState.isLocked) return;
                editingLabelIndex = -1;
                if (newLabelColorInput) {
                    newLabelColorInput.value = FALLBACK_HEX_COLORS[sessionLabels.length % FALLBACK_HEX_COLORS.length];
                }
                renderLabelManager();
                labelModal.classList.remove("hidden");
            });
        }
        if (closeLabelModalX) closeLabelModalX.addEventListener("click", closeLabelModal);
        labelModal.addEventListener("click", (e) => { if (e.target === labelModal) closeLabelModal(); });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !labelModal.classList.contains("hidden")) closeLabelModal();
        });

        if (addLabelForm) {
            addLabelForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const name = newLabelInput.value.trim();
                if (!name) return;
                if (sessionLabels.some((item) => item.toLowerCase() === name.toLowerCase())) {
                    showLabelMsg("That label already exists.");
                    return;
                }
                const pickedColor = newLabelColorInput ? newLabelColorInput.value : getLabelColor(name);
                sessionLabels.push(name);
                labelColors[name] = pickedColor;
                saveJSON("ff_custom_labels", sessionLabels);
                saveJSON("ff_label_colors", labelColors);
                savePreferencesToCloud();
                timerState.label = name;
                saveJSON("ff_timer_state", timerState);
                newLabelInput.value = "";
                if (newLabelColorInput) {
                    newLabelColorInput.value = FALLBACK_HEX_COLORS[sessionLabels.length % FALLBACK_HEX_COLORS.length];
                }
                renderLabelPills();
                renderLabelManager();
                renderTimerUI();
                showLabelMsg(`Added "${name}".`);
            });
        }
    }

    if (taskInput) {
        taskInput.value = timerState.task || "";
        taskInput.addEventListener("input", () => {
            timerState.task = taskInput.value;
            saveJSON("ff_timer_state", timerState);
        });
    }

    function showRandomQuote() {
        if (!quoteBanner) return;
        const pick = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
        quoteTextEl.textContent = `"${pick.text}"`;
        quoteAuthorEl.textContent = `— ${pick.author}`;
        quoteBanner.classList.remove("hidden");
    }

    if (dismissQuoteBtn) dismissQuoteBtn.addEventListener("click", () => quoteBanner.classList.add("hidden"));

    function updateTodayWidgets() {
        const stats = getTodayStats();
        document.getElementById("today-minutes").textContent = stats.minutes;
        document.getElementById("today-sessions").textContent = stats.count;
        document.getElementById("today-streak").textContent = stats.streak + "d";

        const miniLog = document.getElementById("recent-mini-log");
        if (miniLog) {
            miniLog.innerHTML = "";
            if (historyLog.length === 0) {
                miniLog.innerHTML = `<p class="muted-text">No sessions saved yet.</p>`;
            } else {
                historyLog.slice(0, 3).forEach((item) => {
                    const lbl = item.label || "General";
                    const chipBg = getLabelColor(lbl);
                    const chipText = getContrastTextColor(chipBg);
                    const row = document.createElement("div");
                    row.className = "log-item";
                    row.style.padding = "10px 12px";
                    row.innerHTML = `
                        <div class="log-main">
                            <div class="log-top-line">
                                <span class="label-chip" style="background:${chipBg};color:${chipText};">${escapeHTML(lbl)}</span>
                                <span class="log-task">${escapeHTML(item.task)}</span>
                            </div>
                            <span class="log-meta">${escapeHTML(item.date)} • ${escapeHTML(item.time)}</span>
                        </div>
                        <span class="log-badge">+${item.minutes}m</span>
                    `;
                    miniLog.appendChild(row);
                });
            }
        }
    }

    function renderTimerUI() {
        const rem = Math.max(0, timerState.remainingSeconds);
        const formatted = `${String(Math.floor(rem / 60)).padStart(2, "0")}:${String(rem % 60).padStart(2, "0")}`;

        timerDisplay.textContent = formatted;
        document.title = `${formatted} - FocusFlow`;

        const isFocus = timerState.mode === "focus";
        const locked = Boolean(timerState.isLocked);

        if (modeSwitcherEl) modeSwitcherEl.classList.toggle("mode-locked", locked);
        if (modeLockNoteEl) modeLockNoteEl.classList.toggle("hidden", !locked);
        if (focusModeBtn) {
            focusModeBtn.classList.toggle("active", isFocus);
            focusModeBtn.disabled = locked;
        }
        if (breakGlideSwitch) {
            breakGlideSwitch.classList.toggle("break-active", !isFocus);
            breakGlideSwitch.setAttribute("data-active-break", timerState.preferredBreak);
        }
        breakGlideOpts.forEach((opt) => {
            opt.classList.toggle("active-choice", opt.getAttribute("data-break") === timerState.preferredBreak);
            opt.disabled = locked;
        });

        if (labelPickerEl) labelPickerEl.classList.toggle("labels-locked", locked);
        if (openLabelModalBtn) openLabelModalBtn.disabled = locked;
        if (pillGroupEl) {
            pillGroupEl.querySelectorAll(".label-pill").forEach((pill) => {
                pill.disabled = locked;
            });
        }

        startPauseBtn.textContent = timerState.isRunning ? "PAUSE" : "START";
        statusEl.textContent = timerState.isRunning
            ? (isFocus ? `FOCUSING • ${timerState.label.toUpperCase()}` : (timerState.mode === "long" ? "LONG BREAK..." : "SHORT BREAK..."))
            : (locked ? "PAUSED" : "READY");

        if (timerCardEl) timerCardEl.classList.toggle("is-running", timerState.isRunning);
        document.body.classList.toggle("focus-active", timerState.isRunning);
    }

    async function completeSession() {
        clearInterval(tickInterval);
        tickInterval = null;
        timerState.isRunning = false;
        timerState.isLocked = false;
        timerState.endTime = null;

        celestialRing.reset();
        AmbientSoundEngine.stop(false);
        playChime();
        showRandomQuote();

        if (timerState.mode === "focus") {
            const entry = {
                id: Date.now(),
                date: getLocalDateKey(),
                time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                minutes: settings.focus,
                label: timerState.label || "General",
                task: (timerState.task || "").trim() || "Focused Session"
            };
            const savedEntry = await addLogToCloud(entry);
            historyLog.unshift(savedEntry);
            saveJSON("ff_history", historyLog);
            updateTodayWidgets();
            sendDesktopNotification("Focus Session Complete!", `${settings.focus} min logged under ${entry.label}.`);
            timerState.mode = timerState.preferredBreak || "short";
        } else {
            sendDesktopNotification("Break Complete!", "Ready for your next calm focus session.");
            timerState.mode = "focus";
        }

        timerState.remainingSeconds = getModeSeconds(timerState.mode);
        saveJSON("ff_timer_state", timerState);
        renderTimerUI();
        if (settings.autoStart) startTimer();
    }

    function tick() {
        if (!timerState.isRunning || !timerState.endTime) return;
        const remaining = Math.ceil((timerState.endTime - Date.now()) / 1000);
        if (remaining <= 0) {
            timerState.remainingSeconds = 0;
            renderTimerUI();
            completeSession();
        } else if (remaining !== timerState.remainingSeconds) {
            timerState.remainingSeconds = remaining;
            renderTimerUI();
        }
    }

    function startTimer() {
        if (timerState.isRunning) return;
        getAudioContext();
        timerState.isRunning = true;
        timerState.isLocked = true;
        timerState.endTime = Date.now() + timerState.remainingSeconds * 1000;
        saveJSON("ff_timer_state", timerState);
        renderTimerUI();
        celestialRing.setRunning(true);
        syncAmbientPlayback();
        tickInterval = setInterval(tick, 250);
    }

    function pauseTimer() {
        clearInterval(tickInterval);
        tickInterval = null;
        if (timerState.isRunning && timerState.endTime) {
            timerState.remainingSeconds = Math.max(0, Math.ceil((timerState.endTime - Date.now()) / 1000));
        }
        timerState.isRunning = false;
        timerState.endTime = null;
        saveJSON("ff_timer_state", timerState);
        renderTimerUI();
        celestialRing.setRunning(false);
        syncAmbientPlayback();
    }

    function switchMode(newMode, forceUnlock) {
        if (timerState.isLocked && !forceUnlock) return;
        pauseTimer();
        celestialRing.reset();
        timerState.isLocked = false;
        timerState.mode = newMode;
        if (newMode === "short" || newMode === "long") {
            timerState.preferredBreak = newMode;
        }
        timerState.remainingSeconds = getModeSeconds(newMode);
        saveJSON("ff_timer_state", timerState);
        renderTimerUI();
    }

    startPauseBtn.addEventListener("click", () => (timerState.isRunning ? pauseTimer() : startTimer()));
    resetBtn.addEventListener("click", () => switchMode(timerState.mode, true));

    if (focusModeBtn) {
        focusModeBtn.addEventListener("click", () => switchMode("focus", false));
    }

    breakGlideOpts.forEach((opt) => {
        opt.addEventListener("click", () => {
            if (timerState.isLocked) return;
            const chosenBreak = opt.getAttribute("data-break");
            if (chosenBreak === "short" || chosenBreak === "long") {
                timerState.preferredBreak = chosenBreak;
                switchMode(chosenBreak, false);
            }
        });
    });

    if (quickNotifyBtn) {
        if (typeof Notification !== "undefined" && Notification.permission === "granted") {
            quickNotifyBtn.textContent = "Desktop Alerts Enabled ✓";
        }
        quickNotifyBtn.addEventListener("click", () => {
            requestDesktopNotifications((perm) => {
                quickNotifyBtn.textContent = perm === "granted" ? "Desktop Alerts Enabled ✓" : "Permission Denied";
            });
        });
    }

    onPreferencesSynced = () => {
        renderLabelPills();
        updateTodayWidgets();
        if (!timerState.isLocked) {
            timerState.remainingSeconds = getModeSeconds(timerState.mode);
            saveJSON("ff_timer_state", timerState);
        }
        renderTimerUI();
    };

    renderAmbientUI();
    renderLabelPills();
    updateTodayWidgets();
    renderTimerUI();

    authReady.then(() => {
        if (timerState.isRunning && timerState.endTime) {
            const left = Math.ceil((timerState.endTime - Date.now()) / 1000);
            if (left <= 0) {
                completeSession().then(() => syncLogsFromCloud().then(updateTodayWidgets));
            } else {
                timerState.remainingSeconds = left;
                timerState.isLocked = true;
                renderTimerUI();
                celestialRing.setRunning(true);
                tickInterval = setInterval(tick, 250);
                syncLogsFromCloud().then(updateTodayWidgets);
            }
        } else {
            syncLogsFromCloud().then(updateTodayWidgets);
        }
    });
}

// ==========================================
// PAGE 2: TIME HISTORY (history.html)
// ==========================================
const fullHistoryList = document.getElementById("full-history-list");

if (fullHistoryList) {
    const searchInput = document.getElementById("history-search");
    const labelFilter = document.getElementById("history-label-filter");
    const countText = document.getElementById("history-count-text");
    const totalText = document.getElementById("history-total-text");
    const clearAllBtn = document.getElementById("btn-clear-history");

    function populateHistoryLabelFilter() {
        if (!labelFilter) return;
        const prev = labelFilter.value || "ALL";
        const allLabels = new Set(sessionLabels);
        historyLog.forEach((item) => allLabels.add(item.label || "General"));

        labelFilter.innerHTML = `<option value="ALL">All Labels</option>`;
        Array.from(allLabels).forEach((lbl) => {
            const opt = document.createElement("option");
            opt.value = lbl;
            opt.textContent = lbl;
            labelFilter.appendChild(opt);
        });
        labelFilter.value = Array.from(allLabels).includes(prev) ? prev : "ALL";
    }

    function renderFullHistory() {
        const query = (searchInput.value || "").trim().toLowerCase();
        const selectedLabel = labelFilter.value;

        const filtered = historyLog.filter((item) => {
            const itemLabel = item.label || "General";
            const matchLabel = selectedLabel === "ALL" || itemLabel === selectedLabel;
            const matchQuery = !query || (item.task || "").toLowerCase().includes(query) || itemLabel.toLowerCase().includes(query);
            return matchLabel && matchQuery;
        });

        const totalMins = filtered.reduce((sum, item) => sum + item.minutes, 0);
        countText.textContent = `${filtered.length} session${filtered.length === 1 ? "" : "s"} shown`;
        totalText.textContent = `${totalMins} min total`;
        fullHistoryList.innerHTML = "";

        if (filtered.length === 0) {
            fullHistoryList.innerHTML = `<p class="muted-text" style="text-align:center; padding: 24px;">No matching time history found.</p>`;
            return;
        }

        filtered.forEach((item) => {
            const lbl = item.label || "General";
            const chipBg = getLabelColor(lbl);
            const chipText = getContrastTextColor(chipBg);
            const row = document.createElement("div");
            row.className = "log-item";
            row.innerHTML = `
                <div class="log-main">
                    <div class="log-top-line">
                        <span class="label-chip" style="background:${chipBg};color:${chipText};">${escapeHTML(lbl)}</span>
                        <span class="log-task">${escapeHTML(item.task)}</span>
                    </div>
                    <span class="log-meta">${escapeHTML(item.date)} • Completed at ${escapeHTML(item.time)}</span>
                </div>
                <div class="log-right">
                    <span class="log-badge">+${item.minutes} min</span>
                    <button type="button" class="btn-danger-sm del-entry-btn">Delete</button>
                </div>
            `;
            row.querySelector(".del-entry-btn").addEventListener("click", async () => {
                await deleteLogFromCloud(item.id);
                historyLog = historyLog.filter((entry) => entry.id !== item.id);
                saveJSON("ff_history", historyLog);
                renderFullHistory();
            });
            fullHistoryList.appendChild(row);
        });
    }

    searchInput.addEventListener("input", renderFullHistory);
    labelFilter.addEventListener("change", renderFullHistory);
    clearAllBtn.addEventListener("click", async () => {
        if (historyLog.length > 0 && confirm("Delete all saved time history?")) {
            await clearAllLogsFromCloud();
            historyLog = [];
            saveJSON("ff_history", historyLog);
            renderFullHistory();
        }
    });

    onPreferencesSynced = () => {
        populateHistoryLabelFilter();
        renderFullHistory();
    };

    populateHistoryLabelFilter();
    renderFullHistory();
    authReady.then(() => syncLogsFromCloud().then(() => {
        populateHistoryLabelFilter();
        renderFullHistory();
    }));
}

// ==========================================
// PAGE 3: ANALYTICS (analytics.html)
// ==========================================
function drawAnalyticsChart() {
    const canvas = document.getElementById("focus-chart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width === 0) return;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = getLocalDateKey(d);
        const label = d.toLocaleDateString(undefined, { weekday: "short" });
        const mins = historyLog.filter((item) => item.date === key).reduce((sum, item) => sum + item.minutes, 0);
        days.push({ label, mins });
    }

    const styles = getComputedStyle(document.documentElement);
    const textColor = styles.getPropertyValue("--muted").trim();
    const borderColor = styles.getPropertyValue("--border").trim();
    const accent = styles.getPropertyValue("--accent").trim();
    const accent2 = styles.getPropertyValue("--accent-2").trim();

    ctx.clearRect(0, 0, width, height);

    const padTop = 28, padBottom = 34, padX = 14;
    const chartH = height - padTop - padBottom;
    const chartW = width - padX * 2;
    const maxVal = Math.max(60, ...days.map((d) => d.mins));

    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
        const y = padTop + (chartH / 3) * i;
        ctx.beginPath();
        ctx.moveTo(padX, y);
        ctx.lineTo(width - padX, y);
        ctx.stroke();
    }

    const slotW = chartW / days.length;
    const barW = Math.min(40, slotW * 0.55);

    days.forEach((day, idx) => {
        const x = padX + slotW * idx + (slotW - barW) / 2;
        const barH = (day.mins / maxVal) * chartH;
        const drawH = Math.max(4, barH);
        const drawY = padTop + chartH - drawH;

        const grad = ctx.createLinearGradient(0, drawY, 0, padTop + chartH);
        grad.addColorStop(0, accent);
        grad.addColorStop(1, accent2);

        ctx.fillStyle = day.mins > 0 ? grad : borderColor;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, drawY, barW, drawH, [6, 6, 0, 0]);
        else ctx.rect(x, drawY, barW, drawH);
        ctx.fill();

        ctx.fillStyle = textColor;
        ctx.font = "700 11px sans-serif";
        ctx.textAlign = "center";
        if (day.mins > 0) ctx.fillText(day.mins + "m", x + barW / 2, drawY - 8);
        ctx.fillText(day.label, x + barW / 2, height - 10);
    });
}

let refreshDateWiseAnalysis = null;

function initDateWiseAnalysis() {
    const section = document.getElementById("date-wise-section");
    if (!section) return;

    const badgeEl = document.getElementById("dwa-selected-badge");
    const calPrevBtn = document.getElementById("cal-prev-month");
    const calNextBtn = document.getElementById("cal-next-month");
    const calMonthLabel = document.getElementById("cal-month-label");
    const calGrid = document.getElementById("cal-days-grid");

    const summaryDayEl = document.getElementById("dwa-summary-day");
    const dayMinsEl = document.getElementById("dwa-day-mins");
    const dayCountEl = document.getElementById("dwa-day-count");
    const trendPillEl = document.getElementById("dwa-trend-pill");
    const topLabelEl = document.getElementById("dwa-top-label");
    const topLabelDotEl = document.getElementById("dwa-top-label-dot");
    const editGoalBtn = document.getElementById("btn-edit-goal");
    const goalTextEl = document.getElementById("dwa-goal-text");
    const goalFillEl = document.getElementById("dwa-goal-fill");

    const timelineSubEl = document.getElementById("dwa-timeline-sub");
    const timelineListEl = document.getElementById("dwa-timeline-list");
    const stackedBarEl = document.getElementById("dwa-stacked-bar");

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayKey = getLocalDateKey(today);

    let selectedDateKey = todayKey;
    let calViewYear = today.getFullYear();
    let calViewMonth = today.getMonth();
    let lastBarSignature = "";

    function getChronologicalSessions(dateKey) {
        const items = historyLog.filter((item) => item.date === dateKey);
        return items.slice().sort((a, b) => {
            if (a.created_at && b.created_at) {
                return new Date(a.created_at) - new Date(b.created_at);
            }
            return (Number(a.id) || 0) - (Number(b.id) || 0);
        });
    }

    function renderDaySummaryAndTimeline() {
        const d = parseDateKey(selectedDateKey);
        const dayLong = d.toLocaleDateString(undefined, { weekday: "long" });
        const shortSub = d.toLocaleDateString(undefined, { day: "numeric", month: "short" });
        const fullLabel = d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" });

        badgeEl.textContent = selectedDateKey === todayKey ? `Today • ${shortSub}` : fullLabel;
        if (summaryDayEl) summaryDayEl.textContent = `${dayLong} • ${shortSub}`;

        const daySessions = getChronologicalSessions(selectedDateKey);
        const totalMins = daySessions.reduce((sum, item) => sum + item.minutes, 0);

        dayMinsEl.textContent = `${totalMins}m`;
        dayCountEl.textContent = `${daySessions.length} session${daySessions.length === 1 ? "" : "s"}`;

        const prevDate = new Date(d);
        prevDate.setDate(d.getDate() - 1);
        const prevKey = getLocalDateKey(prevDate);
        const prevShort = prevDate.toLocaleDateString(undefined, { day: "numeric", month: "short" });
        const prevMins = historyLog
            .filter((item) => item.date === prevKey)
            .reduce((sum, item) => sum + item.minutes, 0);

        const diff = totalMins - prevMins;
        trendPillEl.className = "dwa-trend-pill";
        if (totalMins === 0 && prevMins === 0) {
            trendPillEl.textContent = `0m vs ${prevShort}`;
        } else if (diff > 0) {
            trendPillEl.classList.add("up");
            trendPillEl.textContent = `+${diff}m vs ${prevShort}`;
        } else if (diff < 0) {
            trendPillEl.classList.add("down");
            trendPillEl.textContent = `${diff}m vs ${prevShort}`;
        } else {
            trendPillEl.textContent = `Same as ${prevShort}`;
        }

        const totalsByLabel = {};
        daySessions.forEach((item) => {
            const lbl = item.label || "General";
            totalsByLabel[lbl] = (totalsByLabel[lbl] || 0) + item.minutes;
        });
        const sortedLabels = Object.entries(totalsByLabel).sort((a, b) => b[1] - a[1]);

        if (sortedLabels.length > 0) {
            const [topName, topMins] = sortedLabels[0];
            const topColor = getLabelColor(topName);
            topLabelEl.textContent = `${topName} (${topMins}m)`;
            topLabelDotEl.style.background = topColor;
            topLabelDotEl.classList.remove("hidden");
        } else {
            topLabelEl.textContent = "—";
            topLabelDotEl.classList.add("hidden");
        }

        const goalPct = Math.min(100, Math.round((totalMins / dailyGoalMins) * 100));
        goalTextEl.textContent = `${totalMins} / ${dailyGoalMins}m goal`;
        goalFillEl.style.width = `${goalPct}%`;

        if (timelineSubEl) {
            timelineSubEl.textContent = daySessions.length > 0
                ? `${daySessions.length} block${daySessions.length === 1 ? "" : "s"}`
                : "Empty";
        }

        timelineListEl.innerHTML = "";
        if (daySessions.length === 0) {
            timelineListEl.innerHTML = `<p class="dwa-timeline-empty">No sessions logged on this day.</p>`;
            return;
        }

        daySessions.forEach((item) => {
            const lbl = item.label || "General";
            const color = getLabelColor(lbl);
            const { r, g, b } = hexToRgb(color);
            const row = document.createElement("div");
            row.className = "dwa-tl-item";
            row.innerHTML = `
                <span class="dwa-tl-node" style="background:${color}; --tl-glow: rgba(${r}, ${g}, ${b}, 0.65);"></span>
                <div class="dwa-tl-body">
                    <div class="dwa-tl-top">
                        <span>${escapeHTML(lbl)}</span>
                        <span class="dwa-tl-time">• ${escapeHTML(item.time || "")}</span>
                    </div>
                    <span class="dwa-tl-task">${escapeHTML(item.task || "Focused Session")}</span>
                </div>
                <span class="dwa-tl-min">+${item.minutes}m</span>
            `;
            timelineListEl.appendChild(row);
        });
    }

    function renderGhibliBar(forceAnimate) {
        const daySessions = historyLog.filter((item) => item.date === selectedDateKey);
        const totalMins = daySessions.reduce((sum, item) => sum + item.minutes, 0);

        const totalsByLabel = {};
        daySessions.forEach((item) => {
            const lbl = item.label || "General";
            totalsByLabel[lbl] = (totalsByLabel[lbl] || 0) + item.minutes;
        });

        const entries = Object.entries(totalsByLabel).sort((a, b) => b[1] - a[1]);
        const signature = selectedDateKey + "|" + entries.map(([l, m]) => `${l}:${m}:${getLabelColor(l)}`).join(",");

        if (!forceAnimate && signature === lastBarSignature) return;
        lastBarSignature = signature;

        stackedBarEl.innerHTML = "";

        if (entries.length === 0 || totalMins <= 0) {
            stackedBarEl.classList.add("is-empty");
            stackedBarEl.innerHTML = `<div class="ghibli-empty">No sessions logged on this day.</div>`;
            return;
        }

        stackedBarEl.classList.remove("is-empty");

        entries.forEach(([lbl, mins], idx) => {
            const pct = Math.max(1, Math.round((mins / totalMins) * 100));
            const baseHex = getLabelColor(lbl);
            const bg = makeGhibliGradient(baseHex);
            const textColor = getContrastTextColor(baseHex);
            const { r, g, b } = hexToRgb(baseHex);
            const brightEdge = adjustHex(baseHex, 48);

            const seg = document.createElement("div");
            seg.className = "ghibli-segment";
            seg.style.flex = `${pct} 0 26px`;
            seg.style.background = bg;
            seg.style.setProperty("--seg-edge", brightEdge);
            seg.style.setProperty("--seg-glow", `rgba(${r}, ${g}, ${b}, 0.56)`);
            seg.style.setProperty("--seg-glow-strong", `rgba(${r}, ${g}, ${b}, 0.82)`);
            seg.style.animationDelay = `${idx * 0.07}s`;
            seg.title = `${lbl} - ${pct}% - ${mins}m`;

            const textSpan = document.createElement("span");
            textSpan.className = "ghibli-seg-text";
            textSpan.style.color = textColor;
            textSpan.textContent = `${lbl} - ${pct}% - ${mins}m`;
            seg.appendChild(textSpan);
            stackedBarEl.appendChild(seg);
        });
    }

    function renderCalendarGrid() {
        const loggedDates = new Set(historyLog.map((item) => item.date));
        const firstDay = new Date(calViewYear, calViewMonth, 1);
        const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
        const startWeekday = firstDay.getDay();

        calMonthLabel.textContent = firstDay.toLocaleDateString(undefined, { month: "long", year: "numeric" });

        const isCurrentMonth = (calViewYear === today.getFullYear() && calViewMonth === today.getMonth());
        calNextBtn.disabled = isCurrentMonth;
        calNextBtn.style.opacity = isCurrentMonth ? "0.35" : "1";

        calGrid.innerHTML = "";

        for (let i = 0; i < startWeekday; i++) {
            const blank = document.createElement("span");
            blank.className = "cal-day-cell empty";
            calGrid.appendChild(blank);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const cellDate = new Date(calViewYear, calViewMonth, day);
            const cellKey = getLocalDateKey(cellDate);
            const isFuture = cellDate > today;

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "cal-day-cell";
            btn.textContent = String(day);

            if (isFuture) {
                btn.classList.add("future");
                btn.disabled = true;
                btn.title = "Future date locked";
            } else {
                if (loggedDates.has(cellKey)) btn.classList.add("has-log");
                if (cellKey === selectedDateKey) btn.classList.add("selected");
                btn.addEventListener("click", () => {
                    if (cellKey === selectedDateKey) return;
                    selectedDateKey = cellKey;
                    renderCalendarGrid();
                    renderDaySummaryAndTimeline();
                    renderGhibliBar(true);
                });
            }
            calGrid.appendChild(btn);
        }
    }

    if (editGoalBtn) {
        editGoalBtn.addEventListener("click", () => {
            const input = prompt("Set your daily focus goal (in minutes, 5–1440):", String(dailyGoalMins));
            if (input === null) return;
            const parsed = parseInt(input.trim(), 10);
            if (!isNaN(parsed)) {
                dailyGoalMins = clamp(parsed, 5, 1440);
                try { localStorage.setItem("ff_daily_goal", String(dailyGoalMins)); } catch (e) {}
                savePreferencesToCloud();
                renderDaySummaryAndTimeline();
            }
        });
    }

    calPrevBtn.addEventListener("click", () => {
        calViewMonth--;
        if (calViewMonth < 0) { calViewMonth = 11; calViewYear--; }
        renderCalendarGrid();
    });

    calNextBtn.addEventListener("click", () => {
        if (calViewYear === today.getFullYear() && calViewMonth === today.getMonth()) return;
        calViewMonth++;
        if (calViewMonth > 11) { calViewMonth = 0; calViewYear++; }
        renderCalendarGrid();
    });

    refreshDateWiseAnalysis = () => {
        renderCalendarGrid();
        renderDaySummaryAndTimeline();
        renderGhibliBar(false);
    };
}

if (document.getElementById("focus-chart")) {
    function renderAnalytics() {
        const totalMins = historyLog.reduce((sum, item) => sum + item.minutes, 0);
        const streak = calculateStreak();
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - 6);
        const cutoffKey = getLocalDateKey(cutoff);
        const last7Logs = historyLog.filter((item) => item.date >= cutoffKey);
        const last7Mins = last7Logs.reduce((sum, item) => sum + item.minutes, 0);

        document.getElementById("metric-streak").textContent = `${streak} Days`;
        document.getElementById("metric-total-mins").textContent = `${totalMins} min`;
        document.getElementById("metric-sessions").textContent = historyLog.length;
        document.getElementById("metric-avg").textContent = `${Math.round(last7Mins / 7)} min`;

        const breakdownEl = document.getElementById("label-breakdown");
        breakdownEl.innerHTML = "";
        const totalsByLabel = {};
        last7Logs.forEach((item) => {
            const lbl = item.label || "General";
            totalsByLabel[lbl] = (totalsByLabel[lbl] || 0) + item.minutes;
        });

        const entries = Object.entries(totalsByLabel).sort((a, b) => b[1] - a[1]);
        if (entries.length === 0) {
            breakdownEl.innerHTML = `<p class="muted-text">Complete a session in the last 7 days to see your label breakdown.</p>`;
        } else {
            entries.forEach(([lbl, mins]) => {
                const pct = last7Mins > 0 ? Math.round((mins / last7Mins) * 100) : 0;
                const fillColor = getLabelColor(lbl);
                const row = document.createElement("div");
                row.innerHTML = `
                    <div class="breakdown-item-top">
                        <span>${escapeHTML(lbl)}</span>
                        <span>${mins} min (${pct}%)</span>
                    </div>
                    <div class="bar-track"><div class="bar-fill" style="width: ${pct}%; background: ${fillColor};"></div></div>
                `;
                breakdownEl.appendChild(row);
            });
        }
        drawAnalyticsChart();
        if (refreshDateWiseAnalysis) refreshDateWiseAnalysis();
    }

    onPreferencesSynced = renderAnalytics;

    initDateWiseAnalysis();
    window.addEventListener("resize", drawAnalyticsChart);
    renderAnalytics();
    authReady.then(() => syncLogsFromCloud().then(renderAnalytics));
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
    const notifyStatus = document.getElementById("notify-status");
    const notifyBtn = document.getElementById("btn-request-notify");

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

    if (inpSoundType) {
        inpSoundType.addEventListener("change", () => {
            playChime(inpSoundType.value);
        });
    }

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
            ? "Settings saved & synced to your account."
            : "Settings saved (Short Break: 5–12m, Long Break: 15–50m).";
        setTimeout(() => { feedback.textContent = ""; }, 2800);
    });

    document.getElementById("btn-test-sound").addEventListener("click", () => {
        const chosen = inpSoundType ? inpSoundType.value : settings.soundType;
        playChime(chosen || "chime");
    });

    function updateNotifyStatus() {
        if (typeof Notification === "undefined") {
            notifyStatus.textContent = "Status: Not supported in this browser.";
            notifyBtn.style.display = "none";
        } else if (Notification.permission === "granted") {
            notifyStatus.textContent = "Status: Desktop notifications are ENABLED.";
            notifyBtn.textContent = "Notifications Active ✓";
        } else if (Notification.permission === "denied") {
            notifyStatus.textContent = "Status: Blocked in browser site permissions.";
        } else {
            notifyStatus.textContent = "Status: Not enabled yet.";
        }
    }

    notifyBtn.addEventListener("click", () => requestDesktopNotifications(updateNotifyStatus));
    updateNotifyStatus();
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
    const statusEl = document.getElementById("pwa-install-status");

    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

    function updateInstallButtons(installed) {
        installBtns.forEach((btn) => {
            if (installed) {
                btn.textContent = "✓ FocusFlow App Installed";
                btn.disabled = true;
            }
        });
        if (statusEl && installed) {
            statusEl.textContent = "FocusFlow is installed and running in standalone app mode.";
        }
    }

    if (isStandalone) updateInstallButtons(true);

    window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (statusEl) statusEl.textContent = "Ready to install! Tap the button below to add FocusFlow to your home screen.";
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
                        ? "To install FocusFlow on iPhone/iPad: tap the Share button in Safari, then tap 'Add to Home Screen'."
                        : "To install FocusFlow: open your browser's menu (⋮) and tap 'Install app' or 'Add to Home screen'."
                );
            }
        });
    });

    // Keep mobile address/status bar color synced with active theme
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
