// ==========================================
// FOCUSFLOW CORE ENGINE (COMPLETE script.js)
// ==========================================
const SUPABASE_URL = "https://dsizxvpmmslojmrbfgkn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_IJHDHcuv4E92j8ZWSc6blA_BSb04AgZ";

const db = (typeof supabase !== "undefined" && SUPABASE_URL && SUPABASE_ANON_KEY)
    ? supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

// ==========================================
// 4 SOOTHING RETRO THEMES (2 LIGHT + 2 DARK)
// ==========================================
const THEMES = [
    {
        id: "retro-sage",
        name: "Retro Sage",
        tag: "CALM LIGHT",
        swatch: "linear-gradient(135deg, #e7ece4 0%, #839a7d 52%, #394b41 100%)"
    },
    {
        id: "mocha-journal",
        name: "Mocha Journal",
        tag: "WARM LIGHT",
        swatch: "linear-gradient(135deg, #f2ebe1 0%, #b37959 52%, #4a372f 100%)"
    },
    {
        id: "charcoal-desk",
        name: "Charcoal Desk",
        tag: "MATTE DARK",
        swatch: "linear-gradient(135deg, #181a1d 0%, #2a2e33 52%, #7ea395 100%)"
    },
    {
        id: "slate-harbor",
        name: "Slate Harbor",
        tag: "BLUE DARK",
        swatch: "linear-gradient(135deg, #141c26 0%, #233244 52%, #6d92b3 100%)"
    }
];

const PALETTE_ICON_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`;

const DEFAULT_LABELS = ["Study", "Coding", "Reading", "Work", "General"];
const DEFAULT_LABEL_COLORS = {
    Study: "#658fb3",
    Coding: "#5f8f7e",
    Reading: "#c99b5b",
    Work: "#b8748a",
    General: "#8979b3"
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
        icon: "01",
        title: "Collapsible Launchpad & Stage",
        body: "Tap Session Mode or Session Label to smoothly reveal your options before starting. Once a session begins, your mode, break shifts, and label stay cleanly locked until completion or reset.",
        tip: "Tip: On mobile, tap Fold ⌄ inside the stage to shrink the timer bar and enjoy the full scenery."
    },
    {
        icon: "02",
        title: "3 Living +2h Parallax Worlds",
        body: "Choose between Walking Lone Boy, Pixel Express (Study Train), and Skyline Observatory—or drop your own loops into scenes/stage-1.mp4 to stage-4.mp4. Every world evolves automatically every 2 hours of daily focus.",
        tip: "Tip: Preview all 4 milestones with ◀ and ▶ while idle before starting your session."
    },
    {
        icon: "03",
        title: "Focus Garden & Leveling",
        body: "Grow 5 distinct retro plants (Sage Clover, Mocha Bonsai, Sakura Sprig, Alpine Pine, and Moonlit Lotus) by completing tasks and focus sessions. Switch between Synced and Independent mode anytime.",
        tip: "Tip: In Synced mode, tap any task title to arm it as your session note."
    },
    {
        icon: "04",
        title: "Auto-Synced Soundscapes",
        body: "Audio crossfades automatically to match each 2-hour scenery and gently softens whenever you pause. Use the top speaker button for instant mute, or lock a manual track in the Audio drawer.",
        tip: "Tip: Both Pomodoro and Focus Flow feed the same Daily Master Clock."
    },
    {
        icon: "05",
        title: "4 Soothing Themes & Reports",
        body: "Switch between Retro Sage, Mocha Journal, Charcoal Desk, and Slate Harbor via the palette icon. Open Reports for animated Weekly, Monthly, and Yearly recaps with audio+video export.",
        tip: "Tip: Sign in under Settings to sync logs, labels, and preferences across devices."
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
// GLOBAL APP STATE (SHARED WITH stopwatch.js & report.js)
// ==========================================
let settings = normalizeSettings(loadJSON("ff_settings", {}));
let historyLog = loadJSON("ff_history", []);
if (!Array.isArray(historyLog)) historyLog = [];

let sessionLabels = loadJSON("ff_custom_labels", DEFAULT_LABELS.slice());
if (!Array.isArray(sessionLabels) || sessionLabels.length === 0) sessionLabels = DEFAULT_LABELS.slice();

let labelColors = Object.assign({}, DEFAULT_LABEL_COLORS, loadJSON("ff_label_colors", {}));
let dailyGoalMins = Math.min(960, Math.max(10, parseInt(localStorage.getItem("ff_daily_goal") || "360", 10) || 360));

let currentUser = null;
let userProfileName = (localStorage.getItem("ff_user_name") || "").trim();
let onPreferencesSynced = null;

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
        localStorage.setItem("ff_prefs_updated_at", String(Date.now()));
    } catch (e) {}
    savePreferencesToCloud();
};

// ==========================================
// WEB AUDIO: CHIMES, GOAL FANFARE & 4-STAGE CROSSFADING SOUNDSCAPES
// ==========================================
let sharedAudioCtx = null;
function getAudioCtx(allowCreate) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
        if (allowCreate === false) return null;
        sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === "suspended" && allowCreate !== false) {
        sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
}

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

// Auto-Synced Crossfading Soundscape Engine (dawn | lakeside | rain | midnight)
(function initFocusFlowAudio() {
    let activeChannel = null;

    function createNoiseBuffer(ctx, color) {
        const len = ctx.sampleRate * 4;
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, last = 0;
        for (let i = 0; i < len; i++) {
            const white = Math.random() * 2 - 1;
            if (color === "brown") {
                last = (last + 0.025 * white) / 1.025;
                data[i] = last * 3.4;
            } else {
                b0 = 0.997 * b0 + white * 0.029;
                b1 = 0.985 * b1 + white * 0.032;
                b2 = 0.950 * b2 + white * 0.048;
                data[i] = (b0 + b1 + b2 + white * 0.015) * 1.4;
            }
        }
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
                chords[cIdx % chords.length].forEach((f) => addSoftNote(f, 4.6, "triangle", 0.045));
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
                osc.type = idx === 0 ? "sine" : "triangle";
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
// SUPABASE CLOUD SYNC HELPERS (TIMESTAMP-SAFE)
// ==========================================
async function savePreferencesToCloud() {
    if (!db || !currentUser) return;
    try {
        const nowIso = new Date().toISOString();
        await db.from("user_preferences").upsert({
            user_id: currentUser.id,
            theme: migrateThemeId(localStorage.getItem("ff_theme_v3") || document.documentElement.getAttribute("data-theme")),
            settings,
            labels: sessionLabels,
            label_colors: labelColors,
            daily_goal: dailyGoalMins,
            updated_at: nowIso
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

        const cloudTs = data.updated_at ? new Date(data.updated_at).getTime() : 0;
        const localThemeTs = parseInt(localStorage.getItem("ff_theme_updated_at") || "0", 10) || 0;
        const localPrefsTs = parseInt(localStorage.getItem("ff_prefs_updated_at") || "0", 10) || 0;

        if (data.theme && cloudTs > localThemeTs) {
            applyTheme(migrateThemeId(data.theme), false);
        } else if (localThemeTs > cloudTs) {
            savePreferencesToCloud();
        }

        if (cloudTs >= localPrefsTs) {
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
                dailyGoalMins = Math.min(960, Math.max(10, parseInt(data.daily_goal, 10) || 360));
                localStorage.setItem("ff_daily_goal", String(dailyGoalMins));
            }
            if (typeof onPreferencesSynced === "function") onPreferencesSynced();
            if (window.FocusFlowEngine) window.FocusFlowEngine.onSettingsChanged();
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
// COMPACT 2x2 SOOTHING THEME POPOVER & UNIFIED PALETTE ICON
// ==========================================
function applyTheme(themeId, shouldSync) {
    const valid = migrateThemeId(themeId);
    document.documentElement.setAttribute("data-theme", valid);
    try {
        localStorage.setItem("ff_theme_v3", valid);
        if (shouldSync !== false) {
            localStorage.setItem("ff_theme_updated_at", String(Date.now()));
        }
    } catch (e) {}

    document.querySelectorAll(".theme-circle-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-theme-pick") === valid);
    });
    if (shouldSync !== false) savePreferencesToCloud();
}

(function initThemePopover() {
    const saved = migrateThemeId(localStorage.getItem("ff_theme_v3"));
    applyTheme(saved, false);

    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    toggleBtn.innerHTML = PALETTE_ICON_SVG;

    const popover = document.createElement("div");
    popover.className = "theme-popover hidden";
    popover.innerHTML = `
        <div class="theme-popover-title">STUDY THEMES</div>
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
// FOCUS GARDEN ENGINE: 5 DISTINCT PLANTS + LEVELED TO-DO
// ==========================================
(function initFocusGarden() {
    const PLANTS = [
        { id: "clover", name: "Sage Clover",   short: "Clover", target: 100, leaf: "#6b9c78", accent: "#a8d5b0", pot: "#b36e54" },
        { id: "bonsai", name: "Mocha Bonsai",  short: "Bonsai", target: 140, leaf: "#5c8c69", accent: "#8cb895", pot: "#73584c" },
        { id: "sakura", name: "Sakura Sprig",  short: "Sakura", target: 180, leaf: "#e098ad", accent: "#f7cbd7", pot: "#856a66" },
        { id: "pine",   name: "Alpine Pine",   short: "Pine",   target: 220, leaf: "#48786d", accent: "#7fb3a6", pot: "#635a52" },
        { id: "lotus",  name: "Moonlit Lotus", short: "Lotus",  target: 260, leaf: "#9ebce0", accent: "#e8effa", pot: "#475c73" }
    ];

    const TIER_ORDER = ["easy", "med", "hard"];
    const TIERS = {
        easy: { label: "EASY", xp: 15, growth: 15 },
        med:  { label: "MED",  xp: 30, growth: 30 },
        hard: { label: "HARD", xp: 60, growth: 60 }
    };

    const STAGE_NAMES = ["Seed", "Sprout", "Bud", "Full Bloom"];

    function xpForNext(level) {
        return 100 + (Math.max(1, level) - 1) * 50;
    }

    let garden = Object.assign({
        level: 1,
        xp: 0,
        plantIdx: 0,
        growth: 0,
        mode: "synced", // synced | independent
        selectedTier: "med",
        armedTaskId: null,
        collection: { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 },
        items: []
    }, loadJSON("ff_garden_v1", {}));

    if (!garden.collection || typeof garden.collection !== "object") {
        garden.collection = { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 };
    }
    if (!Array.isArray(garden.items)) garden.items = [];
    if (!TIERS[garden.selectedTier]) garden.selectedTier = "med";
    garden.plantIdx = ((Number(garden.plantIdx) || 0) % PLANTS.length + PLANTS.length) % PLANTS.length;

    function saveGarden() { saveJSON("ff_garden_v1", garden); }

    let bloomBannerTimer = null;
    function flashGardenBanner(msg) {
        const el = document.getElementById("garden-bloom-banner");
        if (!el) return;
        el.textContent = msg;
        el.classList.remove("hidden");
        clearTimeout(bloomBannerTimer);
        bloomBannerTimer = setTimeout(() => el.classList.add("hidden"), 4200);
    }

    function getStageIndex(growth, target) {
        const pct = (growth / Math.max(1, target)) * 100;
        if (pct >= 85) return 3;
        if (pct >= 55) return 2;
        if (pct >= 25) return 1;
        return 0;
    }

    function buildPlantSVG(plant, stageIdx) {
        const pot = plant.pot;
        const leaf = plant.leaf;
        const acc = plant.accent;

        // Pot or shallow water basin for Moonlit Lotus
        const base = plant.id === "lotus"
            ? `<ellipse cx="32" cy="52" rx="20" ry="6" fill="${pot}" stroke="#1c242b" stroke-width="1.8"/>
               <ellipse cx="32" cy="51" rx="15" ry="3.5" fill="#6b8ba8" opacity="0.75"/>`
            : `<path d="M18 44 L46 44 L42 58 L22 58 Z" fill="${pot}" stroke="#1f1c18" stroke-width="1.8"/>
               <rect x="16" y="40" width="32" height="5" rx="2" fill="${pot}" stroke="#1f1c18" stroke-width="1.8"/>`;

        let foliage = "";

        if (stageIdx === 0) {
            // Seed
            foliage = `<ellipse cx="32" cy="40" rx="5" ry="3.5" fill="#c9a87c" stroke="#241e18" stroke-width="1.5"/>
                       <path d="M32 37 Q34 33 36 34" fill="none" stroke="${leaf}" stroke-width="2" stroke-linecap="round"/>`;
        } else if (stageIdx === 1) {
            // Sprout
            foliage = `<path d="M32 41 L32 29" stroke="#4f7556" stroke-width="2.4" stroke-linecap="round"/>
                       <ellipse cx="26" cy="29" rx="5.5" ry="3" transform="rotate(-24 26 29)" fill="${leaf}" stroke="#1f2922" stroke-width="1.4"/>
                       <ellipse cx="38" cy="29" rx="5.5" ry="3" transform="rotate(24 38 29)" fill="${acc}" stroke="#1f2922" stroke-width="1.4"/>`;
        } else if (plant.id === "clover") {
            const r = stageIdx === 3 ? 6.8 : 5.4;
            foliage = `<path d="M32 41 Q30 31 32 21" fill="none" stroke="#4c7a57" stroke-width="2.5" stroke-linecap="round"/>
                       <circle cx="26" cy="21" r="${r}" fill="${leaf}" stroke="#1f2b22" stroke-width="1.4"/>
                       <circle cx="38" cy="21" r="${r}" fill="${leaf}" stroke="#1f2b22" stroke-width="1.4"/>
                       <circle cx="32" cy="14" r="${r}" fill="${acc}" stroke="#1f2b22" stroke-width="1.4"/>
                       ${stageIdx === 3 ? `<circle cx="32" cy="20" r="2.2" fill="#f7f3d4"/>` : ""}`;
        } else if (plant.id === "bonsai") {
            foliage = `<path d="M32 41 C27 35 38 28 31 20" fill="none" stroke="#5e4638" stroke-width="4.2" stroke-linecap="round"/>
                       <path d="M33 30 L42 26" stroke="#5e4638" stroke-width="2.6" stroke-linecap="round"/>
                       <ellipse cx="29" cy="17" rx="${stageIdx === 3 ? 13 : 10}" ry="6.5" fill="${leaf}" stroke="#1e2920" stroke-width="1.5"/>
                       <ellipse cx="42" cy="24" rx="${stageIdx === 3 ? 9 : 7}" ry="4.8" fill="${acc}" stroke="#1e2920" stroke-width="1.4"/>`;
        } else if (plant.id === "sakura") {
            foliage = `<path d="M30 41 Q31 28 24 18 M30 30 Q38 24 44 19" fill="none" stroke="#634843" stroke-width="2.8" stroke-linecap="round"/>
                       <circle cx="24" cy="17" r="${stageIdx === 3 ? 5.5 : 4}" fill="${leaf}" stroke="#3b232a" stroke-width="1.3"/>
                       <circle cx="34" cy="14" r="${stageIdx === 3 ? 5 : 3.5}" fill="${acc}" stroke="#3b232a" stroke-width="1.3"/>
                       <circle cx="43" cy="19" r="${stageIdx === 3 ? 5.2 : 3.8}" fill="${leaf}" stroke="#3b232a" stroke-width="1.3"/>
                       ${stageIdx === 3 ? `<circle cx="29" cy="23" r="4" fill="${acc}" stroke="#3b232a" stroke-width="1.2"/>` : ""}`;
        } else if (plant.id === "pine") {
            foliage = `<rect x="30" y="34" width="4" height="8" fill="#5c4738"/>
                       <polygon points="32,19 18,36 46,36" fill="${leaf}" stroke="#182622" stroke-width="1.5"/>
                       <polygon points="32,12 21,27 43,27" fill="${acc}" stroke="#182622" stroke-width="1.5"/>
                       ${stageIdx === 3 ? `<polygon points="32,6 24,18 40,18" fill="${leaf}" stroke="#182622" stroke-width="1.4"/>` : ""}`;
        } else {
            // Moonlit Lotus
            foliage = `<ellipse cx="32" cy="46" rx="14" ry="4" fill="#467363" stroke="#182622" stroke-width="1.4"/>
                       <path d="M32 45 C22 40 20 26 26 22 C29 28 31 36 32 45 Z" fill="${leaf}" stroke="#233245" stroke-width="1.4"/>
                       <path d="M32 45 C42 40 44 26 38 22 C35 28 33 36 32 45 Z" fill="${leaf}" stroke="#233245" stroke-width="1.4"/>
                       <path d="M32 44 C27 34 27 20 32 14 C37 20 37 34 32 44 Z" fill="${acc}" stroke="#233245" stroke-width="1.5"/>
                       ${stageIdx === 3 ? `<circle cx="32" cy="26" r="2.8" fill="#ffe699"/>` : ""}`;
        }

        return `<svg viewBox="0 0 64 64" width="58" height="58" aria-hidden="true">${base}${foliage}</svg>`;
    }

    function addGardenProgress(addXp, addGrowth) {
        garden.xp = Math.max(0, (Number(garden.xp) || 0) + addXp);
        garden.growth = Math.max(0, (Number(garden.growth) || 0) + addGrowth);

        let leveledUp = false;
        while (garden.xp >= xpForNext(garden.level)) {
            garden.xp -= xpForNext(garden.level);
            garden.level += 1;
            leveledUp = true;
        }

        let bloomedName = null;
        let currentPlant = PLANTS[garden.plantIdx];
        while (garden.growth >= currentPlant.target) {
            garden.growth -= currentPlant.target;
            garden.collection[currentPlant.id] = (Number(garden.collection[currentPlant.id]) || 0) + 1;
            bloomedName = currentPlant.name;
            garden.plantIdx = (garden.plantIdx + 1) % PLANTS.length;
            currentPlant = PLANTS[garden.plantIdx];
        }

        saveGarden();
        renderGarden();

        if (bloomedName) {
            playChime("harp");
            flashGardenBanner(`${bloomedName} bloomed! Next planted: ${currentPlant.name}.`);
        } else if (leveledUp) {
            playChime("crystal");
            flashGardenBanner(`Level Up! Reached LVL ${garden.level}.`);
        }
    }

    function revertGardenProgress(subXp, subGrowth) {
        garden.xp = Math.max(0, (Number(garden.xp) || 0) - subXp);
        garden.growth = Math.max(0, (Number(garden.growth) || 0) - subGrowth);
        saveGarden();
        renderGarden();
    }

    function renderGarden() {
        const card = document.getElementById("focus-garden-card");
        if (!card) return;

        const plant = PLANTS[garden.plantIdx];
        const stageIdx = getStageIndex(garden.growth, plant.target);
        const xpNeed = xpForNext(garden.level);
        const growthPct = Math.min(100, Math.round((garden.growth / plant.target) * 100));
        const xpPct = Math.min(100, Math.round((garden.xp / xpNeed) * 100));

        document.getElementById("garden-level-badge").textContent = `LVL ${garden.level}`;
        document.getElementById("garden-plant-name").textContent = plant.name;
        document.getElementById("garden-plant-stage").textContent = STAGE_NAMES[stageIdx];
        document.getElementById("garden-plant-svg").innerHTML = buildPlantSVG(plant, stageIdx);
        document.getElementById("garden-growth-text").textContent = `${garden.growth} / ${plant.target}`;
        document.getElementById("garden-growth-fill").style.width = `${growthPct}%`;
        document.getElementById("garden-xp-text").textContent = `${garden.xp} / ${xpNeed}`;
        document.getElementById("garden-xp-fill").style.width = `${xpPct}%`;

        const syncBtn = document.getElementById("btn-garden-sync-mode");
        if (syncBtn) {
            const isSynced = garden.mode === "synced";
            syncBtn.textContent = isSynced ? "Synced" : "Independent";
            syncBtn.classList.toggle("is-synced", isSynced);
        }

        const tierBtn = document.getElementById("btn-garden-tier");
        if (tierBtn) {
            tierBtn.textContent = TIERS[garden.selectedTier].label;
            tierBtn.className = `garden-tier-btn tier-${garden.selectedTier}`;
        }

        // 5-plant shelf
        const shelfEl = document.getElementById("garden-shelf");
        if (shelfEl) {
            shelfEl.innerHTML = PLANTS.map((p, idx) => {
                const count = Number(garden.collection[p.id]) || 0;
                const isActive = idx === garden.plantIdx;
                return `
                    <div class="garden-shelf-chip ${isActive ? "is-growing" : ""}" title="${p.name} (${count} bloomed)">
                        <span class="shelf-dot" style="background:${p.leaf}"></span>
                        <span class="shelf-name">${p.short}</span>
                        <span class="shelf-count">×${count}</span>
                    </div>
                `;
            }).join("");
        }

        // Task list
        const listEl = document.getElementById("garden-task-list");
        if (!listEl) return;
        if (!garden.items.length) {
            listEl.innerHTML = `<p class="muted-text" style="text-align:center; padding:6px 0;">Add a task to start growing ${plant.name}.</p>`;
            return;
        }

        listEl.innerHTML = "";
        garden.items.forEach((item) => {
            const tierInfo = TIERS[item.tier] || TIERS.med;
            const isArmed = garden.mode === "synced" && garden.armedTaskId === item.id && !item.done;
            const row = document.createElement("div");
            row.className = `garden-task-item ${item.done ? "is-done" : ""} ${isArmed ? "is-armed" : ""}`;
            row.innerHTML = `
                <input type="checkbox" class="garden-check" ${item.done ? "checked" : ""} aria-label="Complete ${escapeHTML(item.title)}">
                <button type="button" class="garden-task-title" title="${garden.mode === "synced" ? "Tap to set as active session note" : ""}">${escapeHTML(item.title)}</button>
                <span class="garden-xp-tag tier-${item.tier}">+${tierInfo.xp}</span>
                <button type="button" class="garden-del-btn" aria-label="Delete task">✕</button>
            `;

            row.querySelector(".garden-check").addEventListener("change", (e) => {
                const nowDone = e.target.checked;
                if (nowDone === item.done) return;
                item.done = nowDone;
                if (nowDone) {
                    if (garden.armedTaskId === item.id) garden.armedTaskId = null;
                    addGardenProgress(tierInfo.xp, tierInfo.growth);
                } else {
                    revertGardenProgress(tierInfo.xp, tierInfo.growth);
                }
            });

            row.querySelector(".garden-task-title").addEventListener("click", () => {
                if (garden.mode !== "synced" || item.done) return;
                if (window.FocusFlowEngine && typeof window.FocusFlowEngine.isLocked === "function" && window.FocusFlowEngine.isLocked()) {
                    flashGardenBanner("Timer is active. Finish or reset to switch synced task.");
                    return;
                }
                garden.armedTaskId = item.id;
                saveGarden();
                if (window.FocusFlowEngine && typeof window.FocusFlowEngine.setTaskNote === "function") {
                    window.FocusFlowEngine.setTaskNote(item.title);
                }
                renderGarden();
            });

            row.querySelector(".garden-del-btn").addEventListener("click", () => {
                garden.items = garden.items.filter((x) => x.id !== item.id);
                if (garden.armedTaskId === item.id) garden.armedTaskId = null;
                saveGarden();
                renderGarden();
            });

            listEl.appendChild(row);
        });
    }

    // Wire Garden DOM controls (if on index.html)
    const gardenCard = document.getElementById("focus-garden-card");
    if (gardenCard) {
        document.getElementById("btn-garden-sync-mode")?.addEventListener("click", () => {
            garden.mode = garden.mode === "synced" ? "independent" : "synced";
            if (garden.mode === "independent") garden.armedTaskId = null;
            saveGarden();
            renderGarden();
        });

        document.getElementById("btn-garden-tier")?.addEventListener("click", () => {
            const nextIdx = (TIER_ORDER.indexOf(garden.selectedTier) + 1) % TIER_ORDER.length;
            garden.selectedTier = TIER_ORDER[nextIdx];
            saveGarden();
            renderGarden();
        });

        document.getElementById("garden-add-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const inp = document.getElementById("garden-task-input");
            const title = (inp && inp.value || "").trim();
            if (!title) return;
            garden.items.unshift({
                id: Date.now(),
                title,
                tier: garden.selectedTier,
                done: false
            });
            inp.value = "";
            saveGarden();
            renderGarden();
        });

        renderGarden();
    }

    window.FocusFlowGarden = {
        onFocusComplete(mins) {
            if (garden.mode !== "synced") return;
            const m = Math.floor(Number(mins) || 0);
            if (m < 1) return;
            const pts = m * 2;
            addGardenProgress(pts, pts);
        }
    };
})();

// ==========================================
// PAGE 1: COLLAPSIBLE FOCUS LAUNCHPAD (index.html)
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

    function showQuote() {
        if (!quoteBanner || !quoteText || !quoteAuthor) return;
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
                localStorage.setItem("ff_prefs_updated_at", String(Date.now()));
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
                if (getSelectedLabel() === removed) setSelectedLabel(sessionLabels[0]);
                saveJSON("ff_custom_labels", sessionLabels);
                localStorage.setItem("ff_prefs_updated_at", String(Date.now()));
                savePreferencesToCloud();
                renderLabelPills();
                renderLabelManager();
            });

            labelMgrList.appendChild(row);
        });
    }

    document.getElementById("btn-close-label-x")?.addEventListener("click", () => labelModal?.classList.add("hidden"));

    document.getElementById("add-label-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("new-label-input");
        const colInp = document.getElementById("new-label-color");
        const name = (inp && inp.value || "").trim();
        if (!name) return;
        if (!sessionLabels.includes(name)) sessionLabels.push(name);
        labelColors[name] = (colInp && colInp.value) || "#5f7a6a";
        saveJSON("ff_custom_labels", sessionLabels);
        saveJSON("ff_label_colors", labelColors);
        localStorage.setItem("ff_prefs_updated_at", String(Date.now()));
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

    renderLabelPills();
    updateTodayWidgets();

    onPreferencesSynced = () => {
        renderLabelPills();
        updateTodayWidgets();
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
        const accent = cs.getPropertyValue("--accent").trim() || "#5f7a6a";
        const ink = cs.getPropertyValue("--ink").trim() || "#2f3a34";
        const muted = cs.getPropertyValue("--muted").trim() || "#5c6860";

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

        if (goalTxtEl) goalTxtEl.textContent = `${total} / ${dailyGoalMins}m goal`;
        if (goalFillEl) goalFillEl.style.width = `${Math.min(100, Math.round((total / dailyGoalMins) * 100))}%`;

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
        const val = prompt("Set your daily focus goal (minutes, e.g. 360 for 6h):", String(dailyGoalMins));
        const parsed = parseInt(val || "", 10);
        if (parsed && parsed >= 10 && parsed <= 960) {
            window.FocusFlowSetDailyGoal(parsed);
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
// REPORTS PAGE: FUTURE PERIOD LOCK (WEEKLY / MONTHLY / YEARLY)
// ==========================================
(function initReportFutureLock() {
    const rangeNav = document.querySelector(".report-range-nav");
    if (!rangeNav) return;

    const buttons = rangeNav.querySelectorAll("button");
    if (buttons.length < 2) return;
    const prevBtn = buttons[0];
    const nextBtn = buttons[buttons.length - 1];

    let offset = 0; // 0 = current week/month/year; negative = past; > 0 blocked

    function syncLock() {
        if (offset > 0) offset = 0;
        nextBtn.disabled = offset >= 0;
        nextBtn.classList.toggle("is-future-locked", offset >= 0);
        nextBtn.title = offset >= 0 ? "Future periods are locked" : "Next period";
    }

    // Capture phase ensures future clicks are blocked before report.js increments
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
