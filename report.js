// ==========================================
// FOCUSFLOW RETRO REPORT STUDIO (report.js — v55)
// Exact Total Alignment with Analytics • Fast Slide 2 Receipt Reveal
// Cloud Sync Refresh Listener • 9 Animated Scenes + Web Audio Export
// ==========================================
(function () {
    const canvas = document.getElementById("report-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const W = 540;
    const H = 960;

    const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const MONTHS_LONG = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const SCENES = [
        { id: "intro",    name: "1. Intro Charm",           duration: 3.4 },
        { id: "total",    name: "2. Calculator & Receipt",  duration: 5.2 },
        { id: "heatmap",  name: "3. Days Studied Matrix",   duration: 4.8 },
        { id: "topmonth", name: "4. Peak Period Calendar",  duration: 5.0 },
        { id: "weekday",  name: "5. Weekday Keypad",        duration: 5.0 },
        { id: "bestday",  name: "6. Biggest Focus Day",     duration: 4.8 },
        { id: "top5",     name: "7. Top 5 Labels",          duration: 4.6 },
        { id: "myday",    name: "8. My Day Snowglobe",      duration: 4.8 },
        { id: "receipt",  name: "9. Final Summary Receipt", duration: 5.4 }
    ];

    const NIGHT_STARS = Array.from({ length: 34 }, (_, i) => ({
        x: (i * 47 + 23) % (W - 24) + 12,
        y: (i * 31 + 19) % 520 + 20,
        size: i % 3 === 0 ? 4 : 3,
        phase: i * 0.75
    }));

    const state = {
        period: "yearly",
        anchorDate: new Date(),
        useSample: false,
        audioTrack: "musicbox",
        isAudioPreviewing: false,
        sceneIndex: 0,
        sceneTime: 0,
        isPlaying: true,
        isRecording: false,
        stats: null
    };

    try {
        const params = new URLSearchParams(window.location.search);
        const p = (params.get("period") || "").toLowerCase();
        if (p === "weekly" || p === "monthly" || p === "yearly") {
            state.period = p;
        }
    } catch (e) {}

    // ==========================================
    // DATE, TIME & CONTRAST UTILITIES
    // ==========================================
    function pad2(n) { return String(n).padStart(2, "0"); }

    function toDateKey(d) {
        return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }

    function fromDateKey(key) {
        const p = String(key).split("-").map(Number);
        return new Date(p[0] || 2026, (p[1] || 1) - 1, p[2] || 1);
    }

    function getMonday(dateObj) {
        const d = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
        const day = d.getDay();
        const diff = day === 0 ? -6 : 1 - day;
        d.setDate(d.getDate() + diff);
        return d;
    }

    function formatHoursDec(mins) {
        const hrs = mins / 60;
        if (hrs >= 100) return `${Math.round(hrs)}h`;
        if (mins >= 60) return `${hrs.toFixed(1)}h`;
        return `${Math.round(mins)}m`;
    }

    function formatHMM(mins) {
        const total = Math.max(0, Math.round(mins));
        const h = Math.floor(total / 60);
        const m = total % 60;
        return `${h}:${pad2(m)}`;
    }

    function formatHHMMSS(mins) {
        const totalSec = Math.max(0, Math.round(mins * 60));
        const h = Math.floor(totalSec / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;
        return `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
    }

    function parseTimeToMins(timeStr, createdAt) {
        if (timeStr) {
            const cleaned = String(timeStr).trim().toUpperCase();
            const match = cleaned.match(/(\d{1,2}):(\d{2})(?:\s*(AM|PM))?/);
            if (match) {
                let h = parseInt(match[1], 10);
                const m = parseInt(match[2], 10);
                const ampm = match[3];
                if (ampm === "PM" && h < 12) h += 12;
                if (ampm === "AM" && h === 12) h = 0;
                return (h * 60 + m) % 1440;
            }
        }
        if (createdAt) {
            const dt = new Date(createdAt);
            if (!isNaN(dt.getTime())) return dt.getHours() * 60 + dt.getMinutes();
        }
        return 14 * 60;
    }

    function formatClock(minsFromMidnight) {
        if (minsFromMidnight === null || isNaN(minsFromMidnight)) return "--:--";
        let m = Math.round(minsFromMidnight) % 1440;
        if (m < 0) m += 1440;
        const h24 = Math.floor(m / 60);
        const mm = m % 60;
        const suffix = h24 >= 12 ? "PM" : "AM";
        const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
        return `${h12}:${pad2(mm)} ${suffix}`;
    }

    function getColorForLabel(lbl) {
        if (typeof window.getLabelColor === "function") return window.getLabelColor(lbl);
        const map = { Study: "#65a7d6", Coding: "#58b09c", Reading: "#e7b564", Work: "#dd7d9d", General: "#9b84d9" };
        return map[lbl] || "#65a7d6";
    }

    function getContrastInk(hex) {
        if (typeof window.getContrastTextColor === "function") return window.getContrastTextColor(hex);
        let clean = String(hex || "").replace("#", "").trim();
        if (clean.length === 3) clean = clean.split("").map((c) => c + c).join("");
        if (clean.length !== 6) return "#ffffff";
        const r = parseInt(clean.slice(0, 2), 16);
        const g = parseInt(clean.slice(2, 4), 16);
        const b = parseInt(clean.slice(4, 6), 16);
        return (r * 299 + g * 587 + b * 114) / 1000 >= 158 ? "#1f1d2b" : "#ffffff";
    }

    function getUserDisplayName() {
        const stored = (localStorage.getItem("ff_user_name") || "").trim();
        if (stored) return stored;
        if (typeof userProfileName !== "undefined" && userProfileName) return userProfileName;
        return "FocusFlow User";
    }

    // ==========================================
    // PROCEDURAL RETRO CALMING AUDIO ENGINE
    // ==========================================
    let activeAudioSession = null;

    function stopRetroAudio() {
        if (!activeAudioSession) return;
        try { activeAudioSession.stop(); } catch (e) {}
        activeAudioSession = null;
    }

    function startRetroAudio(trackId, options) {
        stopRetroAudio();
        if (!trackId || trackId === "silent") return null;

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;

        const opts = options || {};
        const aCtx = new AudioCtx();
        if (aCtx.state === "suspended") aCtx.resume().catch(() => {});

        const masterGain = aCtx.createGain();
        masterGain.gain.setValueAtTime(0.001, aCtx.currentTime);
        masterGain.gain.exponentialRampToValueAtTime(0.42, aCtx.currentTime + 0.6);

        let recordDest = null;
        if (opts.forRecording) {
            recordDest = aCtx.createMediaStreamDestination();
            masterGain.connect(recordDest);
        }
        if (opts.playToSpeakers !== false) {
            masterGain.connect(aCtx.destination);
        }

        const timers = [];
        const activeSources = [];

        function playNote(freq, dur, wave, peak, attack, filterHz) {
            const now = aCtx.currentTime;
            const osc = aCtx.createOscillator();
            const g = aCtx.createGain();
            osc.type = wave || "triangle";
            osc.frequency.setValueAtTime(freq, now);

            g.gain.setValueAtTime(0.0001, now);
            g.gain.exponentialRampToValueAtTime(peak || 0.16, now + (attack || 0.03));
            g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

            if (filterHz) {
                const flt = aCtx.createBiquadFilter();
                flt.type = "lowpass";
                flt.frequency.value = filterHz;
                osc.connect(flt);
                flt.connect(g);
            } else {
                osc.connect(g);
            }
            g.connect(masterGain);
            osc.start(now);
            osc.stop(now + dur + 0.06);
        }

        if (trackId === "musicbox") {
            const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
            const pattern = [0, 2, 4, 5, 4, 2, 3, 5, 7, 5, 3, 1, 2, 4, 6, 4];
            const bassNotes = [130.81, 146.83, 174.61, 164.81];
            let step = 0;

            function tickBox() {
                const n = scale[pattern[step % pattern.length]];
                playNote(n, 0.95, "triangle", 0.14, 0.015, 2200);
                playNote(n * 2, 0.45, "sine", 0.04, 0.01, 2600);
                if (step % 4 === 0) {
                    const b = bassNotes[Math.floor(step / 4) % bassNotes.length];
                    playNote(b, 1.85, "sine", 0.12, 0.08, 600);
                }
                step++;
            }
            tickBox();
            timers.push(setInterval(tickBox, 460));
        } else if (trackId === "rainchimes") {
            const bufSize = aCtx.sampleRate * 3;
            const buf = aCtx.createBuffer(1, bufSize, aCtx.sampleRate);
            const data = buf.getChannelData(0);
            let last = 0;
            for (let i = 0; i < bufSize; i++) {
                const w = Math.random() * 2 - 1;
                last = (last + 0.06 * w) / 1.06;
                data[i] = last * 2.1;
            }
            const noise = aCtx.createBufferSource();
            noise.buffer = buf;
            noise.loop = true;

            const bp = aCtx.createBiquadFilter();
            bp.type = "bandpass";
            bp.frequency.value = 980;
            bp.Q.value = 0.65;

            const nGain = aCtx.createGain();
            nGain.gain.value = 0.22;

            noise.connect(bp);
            bp.connect(nGain);
            nGain.connect(masterGain);
            noise.start();
            activeSources.push(noise);

            const chimes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
            let cIdx = 0;
            function tickChime() {
                const f = chimes[(cIdx * 2 + (cIdx % 3)) % chimes.length];
                playNote(f, 2.1, "sine", 0.11, 0.03, 2800);
                playNote(f * 1.5, 1.5, "sine", 0.04, 0.05, 2800);
                cIdx++;
            }
            tickChime();
            timers.push(setInterval(tickChime, 1650));
        } else if (trackId === "synthpad") {
            const chords = [
                [261.63, 329.63, 392.0, 493.88],
                [220.0,  261.63, 329.63, 392.0],
                [174.61, 220.0,  261.63, 329.63],
                [196.0,  246.94, 293.66, 392.0]
            ];
            let cStep = 0;
            function tickPad() {
                const chord = chords[cStep % chords.length];
                chord.forEach((f, idx) => {
                    playNote(f, 3.6, idx % 2 === 0 ? "triangle" : "sine", 0.075, 0.7, 1100);
                });
                cStep++;
            }
            tickPad();
            timers.push(setInterval(tickPad, 3200));
        }

        const session = {
            audioContext: aCtx,
            stream: recordDest ? recordDest.stream : null,
            stop() {
                timers.forEach((id) => clearInterval(id));
                activeSources.forEach((src) => { try { src.stop(); } catch (e) {} });
                try {
                    masterGain.gain.cancelScheduledValues(aCtx.currentTime);
                    masterGain.gain.setTargetAtTime(0.0001, aCtx.currentTime, 0.08);
                } catch (e) {}
                setTimeout(() => { try { aCtx.close(); } catch (e) {} }, 250);
            }
        };

        activeAudioSession = session;
        return session;
    }

    window.addEventListener("beforeunload", stopRetroAudio);

    // ==========================================
    // SAMPLE DATA GENERATOR
    // ==========================================
    function generateSampleLogs(startDate, endDate) {
        const labels = ["Study", "Coding", "Reading", "Work", "Revision"];
        const logs = [];
        const cur = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        let seed = startDate.getFullYear() * 31 + startDate.getMonth() * 7 + 13;
        function rand() {
            seed = (seed * 1664525 + 1013904223) % 4294967296;
            return seed / 4294967296;
        }

        while (cur <= endDate) {
            const activeChance = cur.getDay() === 0 ? 0.55 : 0.74;
            if (rand() < activeChance) {
                const count = 1 + Math.floor(rand() * 5);
                let cursorMins = 450 + Math.floor(rand() * 140);
                for (let i = 0; i < count; i++) {
                    const dur = [25, 30, 45, 50, 60][Math.floor(rand() * 5)];
                    const endM = Math.min(1410, cursorMins + dur);
                    const lbl = labels[Math.floor(rand() * labels.length)];
                    logs.push({
                        id: logs.length + 1,
                        date: toDateKey(cur),
                        time: formatClock(endM),
                        minutes: dur,
                        label: lbl,
                        task: `${lbl} Deep Block`
                    });
                    cursorMins = endM + 35 + Math.floor(rand() * 120);
                    if (cursorMins > 1360) break;
                }
            }
            cur.setDate(cur.getDate() + 1);
        }
        return logs;
    }

    // ==========================================
    // METRICS ENGINE (ALIGNED WITH ANALYTICS)
    // ==========================================
    function getRangeInfo() {
        const a = state.anchorDate;
        if (state.period === "weekly") {
            const start = getMonday(a);
            const end = new Date(start);
            end.setDate(start.getDate() + 6);
            const label = `${MONTHS_SHORT[start.getMonth()]} ${start.getDate()} – ${MONTHS_SHORT[end.getMonth()]} ${end.getDate()}, ${end.getFullYear()}`;
            return { start, end, label, shortBadge: "WEEKLY REPORT", titleYear: `${start.getFullYear()}` };
        }
        if (state.period === "monthly") {
            const start = new Date(a.getFullYear(), a.getMonth(), 1);
            const end = new Date(a.getFullYear(), a.getMonth() + 1, 0);
            const label = `${MONTHS_LONG[a.getMonth()]} ${a.getFullYear()}`;
            return { start, end, label, shortBadge: "MONTHLY REPORT", titleYear: `${MONTHS_SHORT[a.getMonth()].toUpperCase()} ${a.getFullYear()}` };
        }
        const y = a.getFullYear();
        const start = new Date(y, 0, 1);
        const end = new Date(y, 11, 31);
        return { start, end, label: `${y}`, shortBadge: `${y} REPORT`, titleYear: `${y}` };
    }

    function getSourceLogs() {
        if (typeof historyLog !== "undefined" && Array.isArray(historyLog)) return historyLog;
        try {
            const raw = JSON.parse(localStorage.getItem("ff_history") || "[]");
            return Array.isArray(raw) ? raw : [];
        } catch (e) {
            return [];
        }
    }

    function computeStats() {
        const range = getRangeInfo();
        const startKey = toDateKey(range.start);
        const endKey = toDateKey(range.end);
        const todayStr = toDateKey(new Date());

        const rawLogs = state.useSample
            ? generateSampleLogs(range.start, range.end)
            : getSourceLogs();

        const logs = rawLogs.filter((item) => {
            if (!item || !item.date) return false;
            const m = Number(item.minutes) || 0;
            if (m <= 0) return false;
            if (!state.useSample && item.date > todayStr) return false;
            return item.date >= startKey && item.date <= endKey;
        });

        let totalMins = 0;
        const dayMap = {};
        const labelMap = {};
        const monthTotals = new Array(12).fill(0);
        const monthActiveDays = Array.from({ length: 12 }, () => new Set());
        const weekdayTotals = new Array(7).fill(0);
        const weekdayActiveDays = Array.from({ length: 7 }, () => new Set());

        logs.forEach((item) => {
            const mins = Number(item.minutes) || 0;
            totalMins += mins;

            const dKey = item.date;
            const dObj = fromDateKey(dKey);
            const mIdx = dObj.getMonth();
            const wdIdx = (dObj.getDay() + 6) % 7;

            monthTotals[mIdx] += mins;
            monthActiveDays[mIdx].add(dKey);
            weekdayTotals[wdIdx] += mins;
            weekdayActiveDays[wdIdx].add(dKey);

            const lbl = item.label || "General";
            labelMap[lbl] = (labelMap[lbl] || 0) + mins;

            const endM = parseTimeToMins(item.time, item.created_at);
            const startM = Math.max(0, endM - mins);

            if (!dayMap[dKey]) {
                dayMap[dKey] = { date: dKey, mins: 0, count: 0, minStart: startM, maxEnd: endM };
            }
            dayMap[dKey].mins += mins;
            dayMap[dKey].count += 1;
            if (startM < dayMap[dKey].minStart) dayMap[dKey].minStart = startM;
            if (endM > dayMap[dKey].maxEnd) dayMap[dKey].maxEnd = endM;
        });

        const dayEntries = Object.values(dayMap);
        const activeDays = dayEntries.length;
        const overallDailyAvg = activeDays > 0 ? totalMins / activeDays : 0;

        let bestDay = null;
        dayEntries.forEach((d) => {
            if (!bestDay || d.mins > bestDay.mins) bestDay = d;
        });

        let avgStartMins = null;
        let avgEndMins = null;
        if (activeDays > 0) {
            avgStartMins = dayEntries.reduce((s, d) => s + d.minStart, 0) / activeDays;
            avgEndMins = dayEntries.reduce((s, d) => s + d.maxEnd, 0) / activeDays;
        }

        let peakMonthIdx = range.start.getMonth();
        if (state.period === "yearly") {
            let bestMVal = -1;
            monthTotals.forEach((v, i) => {
                if (v > bestMVal) { bestMVal = v; peakMonthIdx = i; }
            });
        }

        const weekdayAvgs = weekdayTotals.map((tot, i) => {
            const cnt = weekdayActiveDays[i].size;
            return cnt > 0 ? tot / cnt : 0;
        });

        let bestWdTotalIdx = 0;
        let bestWdAvgIdx = 0;
        for (let i = 1; i < 7; i++) {
            if (weekdayTotals[i] > weekdayTotals[bestWdTotalIdx]) bestWdTotalIdx = i;
            if (weekdayAvgs[i] > weekdayAvgs[bestWdAvgIdx]) bestWdAvgIdx = i;
        }

        const topLabels = Object.entries(labelMap)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, mins]) => ({ name, mins, color: getColorForLabel(name) }));

        let breakdownBars = [];
        if (state.period === "yearly") {
            breakdownBars = MONTHS_SHORT.map((m, i) => ({ label: m, mins: monthTotals[i] }));
        } else if (state.period === "monthly") {
            const wSums = [0, 0, 0, 0, 0];
            dayEntries.forEach((d) => {
                const dayNum = fromDateKey(d.date).getDate();
                const wIdx = Math.min(4, Math.floor((dayNum - 1) / 7));
                wSums[wIdx] += d.mins;
            });
            breakdownBars = wSums.map((mins, i) => ({ label: `W${i + 1}`, mins }));
        } else {
            breakdownBars = WEEKDAYS.map((wd, i) => ({ label: wd, mins: weekdayTotals[i] }));
        }

        return {
            range,
            userName: getUserDisplayName(),
            sessionCount: logs.length,
            totalMins,
            activeDays,
            overallDailyAvg,
            dayMap,
            monthTotals,
            monthActiveDays,
            peakMonthIdx,
            peakYear: range.start.getFullYear(),
            weekdayTotals,
            weekdayAvgs,
            bestWdTotalIdx,
            bestWdAvgIdx,
            bestDay,
            topLabels,
            avgStartMins,
            avgEndMins,
            breakdownBars
        };
    }

    // ==========================================
    // RETRO CANVAS DRAWING HELPERS
    // ==========================================
    function easeOutCubic(t) {
        const x = Math.max(0, Math.min(1, t));
        return 1 - Math.pow(1 - x, 3);
    }

    function drawRetroBox(x, y, w, h, fill, stroke, radius, shadowOffset) {
        const r = radius || 16;
        const off = shadowOffset !== undefined ? shadowOffset : 6;
        ctx.save();
        if (off > 0) {
            ctx.fillStyle = stroke || "#1f1d2b";
            ctx.beginPath();
            ctx.roundRect(x + off, y + off, w, h, r);
            ctx.fill();
        }
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke || "#1f1d2b";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    function drawGraphPaper(bgColor, lineColor) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 28) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, H);
        }
        for (let y = 0; y <= H; y += 28) {
            ctx.moveTo(0, y);
            ctx.lineTo(W, y);
        }
        ctx.stroke();
    }

    function drawBarcode(x, y, w, h, col) {
        ctx.save();
        ctx.fillStyle = col || "#1f1d2b";
        let cx = x;
        let idx = 0;
        while (cx < x + w) {
            const barW = [2, 4, 2, 6, 3, 2, 5][idx % 7];
            const gap = [2, 3, 2, 2, 4][idx % 5];
            if (cx + barW <= x + w) ctx.fillRect(cx, y, barW, h);
            cx += barW + gap;
            idx++;
        }
        ctx.restore();
    }

    function drawBadge(text, y, bg, fg) {
        ctx.save();
        ctx.font = "800 16px 'Space Mono', 'Courier New', monospace";
        const tw = ctx.measureText(text).width + 32;
        drawRetroBox((W - tw) / 2, y, tw, 36, bg || "#ffd166", "#1f1d2b", 18, 4);
        ctx.fillStyle = fg || "#1f1d2b";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, W / 2, y + 18);
        ctx.restore();
    }

    // ==========================================
    // 9 RETRO ANIMATED SCENES
    // ==========================================
    function drawScene(sceneIdx, t, st) {
        const p = Math.max(0, Math.min(1, t / SCENES[sceneIdx].duration));
        const e = easeOutCubic(Math.min(1, p * 2.4));

        // SCENE 1: INTRO CHARM
        if (sceneIdx === 0) {
            drawGraphPaper("#f6efe2", "rgba(31,29,43,0.06)");
            const bob = Math.sin(t * 3.2) * 8;

            drawBadge("FOCUSFLOW RETRO ARCHIVE", 96, "#ffd166", "#1f1d2b");

            ctx.save();
            ctx.translate(W / 2, 340 + bob);
            ctx.scale(0.85 + 0.15 * e, 0.85 + 0.15 * e);
            drawRetroBox(-175, -105, 350, 210, "#9b84d9", "#1f1d2b", 32, 10);
            drawRetroBox(-155, -85, 310, 170, "#fffdf6", "#1f1d2b", 22, 0);

            ctx.fillStyle = "#1f1d2b";
            ctx.textAlign = "center";
            ctx.font = "900 58px -apple-system, BlinkMacSystemFont, sans-serif";
            ctx.fillText(st.range.titleYear, 0, -10);
            ctx.font = "800 22px 'Space Mono', 'Courier New', monospace";
            ctx.fillStyle = "#3d8b72";
            ctx.fillText(st.range.shortBadge, 0, 42);
            ctx.restore();

            drawRetroBox(85, 520, 370, 92, "#d7f2e8", "#1f1d2b", 20, 7);
            ctx.fillStyle = "#5a6f68";
            ctx.font = "800 14px 'Space Mono', 'Courier New', monospace";
            ctx.textAlign = "center";
            ctx.fillText("PREPARED FOR", W / 2, 548);
            ctx.fillStyle = "#1f1d2b";
            ctx.font = "900 28px -apple-system, BlinkMacSystemFont, sans-serif";
            ctx.fillText(st.userName, W / 2, 584);

            ctx.fillStyle = "#1f1d2b";
            ctx.font = "700 21px -apple-system, BlinkMacSystemFont, sans-serif";
            ctx.fillText("Shall we look back on", W / 2, 700);
            ctx.fillText(`your ${state.period} focus journey?`, W / 2, 732);

            drawBadge(st.range.label, 804, "#ffffff", "#1f1d2b");
            return;
        }

        // SCENE 2: RETRO PURPLE CALCULATOR + PRINTING RECEIPT (FAST REVEAL)
        if (sceneIdx === 1) {
            drawGraphPaper("#ece6fa", "rgba(75,55,130,0.08)");
            drawBadge("TOTAL FOCUS TIME", 58, "#ffd166", "#1f1d2b");

            drawRetroBox(46, 118, 448, 224, "#8b72cf", "#1f1d2b", 26, 8);
            drawRetroBox(72, 146, 396, 118, "#d4e6b5", "#1f1d2b", 14, 0);

            const animMins = st.totalMins * easeOutCubic(Math.min(1, p * 2.2));
            ctx.fillStyle = "#1f2e1c";
            ctx.font = "800 14px 'Space Mono', 'Courier New', monospace";
            ctx.textAlign = "left";
            ctx.fillText(`SESSIONS: ${st.sessionCount}`, 90, 172);
            ctx.textAlign = "right";
            ctx.fillText(st.range.shortBadge, 450, 172);

            ctx.textAlign = "center";
            ctx.font = "900 54px 'Space Mono', 'Courier New', monospace";
            ctx.fillText(formatHoursDec(animMins), W / 2, 232);

            ctx.fillStyle = "#1f1d2b";
            ctx.beginPath();
            ctx.roundRect(76, 294, 388, 18, 9);
            ctx.fill();

            const printProgress = easeOutCubic(Math.min(1, 0.38 + p * 2.1));
            const maxReceiptH = 540;
            const curH = Math.max(210, maxReceiptH * printProgress);

            ctx.save();
            ctx.beginPath();
            ctx.rect(80, 304, 380, curH + 14);
            ctx.clip();

            ctx.fillStyle = "#fffdf6";
            ctx.strokeStyle = "#1f1d2b";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.rect(86, 304, 368, maxReceiptH);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#1f1d2b";
            ctx.font = "800 15px 'Space Mono', 'Courier New', monospace";
            ctx.textAlign = "center";
            ctx.fillText("BREAKDOWN RECEIPT", W / 2, 336);
            ctx.fillStyle = "#665e80";
            ctx.font = "700 12px 'Space Mono', 'Courier New', monospace";
            ctx.fillText("--------------------------------", W / 2, 356);

            const bars = st.breakdownBars;
            const maxBar = Math.max(1, ...bars.map((b) => b.mins));
            const rowH = Math.min(34, Math.floor(380 / Math.max(1, bars.length)));

            bars.forEach((b, i) => {
                const ry = 374 + i * rowH;
                ctx.fillStyle = "#1f1d2b";
                ctx.font = "700 13px 'Space Mono', 'Courier New', monospace";
                ctx.textAlign = "left";
                ctx.fillText(b.label, 108, ry + 14);

                const barMaxW = 186;
                const fillW = Math.round((b.mins / maxBar) * barMaxW);
                ctx.fillStyle = "#ebe6f5";
                ctx.fillRect(156, ry + 3, barMaxW, 14);
                if (fillW > 0) {
                    ctx.fillStyle = "#7c67c4";
                    ctx.fillRect(156, ry + 3, Math.max(4, fillW), 14);
                }

                ctx.fillStyle = "#1f1d2b";
                ctx.textAlign = "right";
                ctx.fillText(formatHoursDec(b.mins), 432, ry + 14);
            });

            drawBarcode(132, 774, 276, 44, "#1f1d2b");
            ctx.restore();
            return;
        }

        // SCENE 3: SAGE LCD DAYS STUDIED HEATMAP
        if (sceneIdx === 2) {
            drawGraphPaper("#e6f2ec", "rgba(61,139,114,0.09)");
            drawBadge("DAYS STUDIED", 56, "#a8e6cf", "#1f1d2b");

            drawRetroBox(36, 114, 468, 760, "#759c87", "#1f1d2b", 26, 8);
            drawRetroBox(56, 138, 428, 712, "#dbe8d3", "#1f1d2b", 16, 0);

            const animDays = Math.round(st.activeDays * easeOutCubic(Math.min(1, p * 2)));
            ctx.fillStyle = "#1b2e21";
            ctx.textAlign = "center";
            ctx.font = "900 62px 'Space Mono', 'Courier New', monospace";
            ctx.fillText(`${animDays} days`, W / 2, 214);
            ctx.font = "700 15px 'Space Mono', 'Courier New', monospace";
            ctx.fillText(`TOTAL SESSIONS LOGGED: ${st.sessionCount}`, W / 2, 248);

            if (state.period === "yearly") {
                const cols = 3;
                const boxW = 122;
                const boxH = 132;
                const startX = 76;
                const startY = 278;

                for (let m = 0; m < 12; m++) {
                    const col = m % cols;
                    const row = Math.floor(m / cols);
                    const mx = startX + col * (boxW + 12);
                    const my = startY + row * (boxH + 10);

                    ctx.fillStyle = "rgba(255,255,255,0.45)";
                    ctx.strokeStyle = "#2d4a36";
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.roundRect(mx, my, boxW, boxH, 8);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = "#1b2e21";
                    ctx.font = "800 12px 'Space Mono', 'Courier New', monospace";
                    ctx.textAlign = "left";
                    ctx.fillText(MONTHS_SHORT[m].toUpperCase(), mx + 8, my + 18);
                    ctx.textAlign = "right";
                    ctx.fillText(`${st.monthActiveDays[m].size}d`, mx + boxW - 8, my + 18);

                    const daysInM = new Date(st.peakYear, m + 1, 0).getDate();
                    for (let d = 1; d <= daysInM; d++) {
                        const dk = `${st.peakYear}-${pad2(m + 1)}-${pad2(d)}`;
                        const entry = st.dayMap[dk];
                        const cx = mx + 10 + ((d - 1) % 7) * 15;
                        const cy = my + 30 + Math.floor((d - 1) / 7) * 16;
                        if (entry && entry.mins > 0) {
                            ctx.fillStyle = entry.mins >= 120 ? "#1f5f46" : entry.mins >= 60 ? "#3d8b72" : "#7ec4a7";
                        } else {
                            ctx.fillStyle = "rgba(31,46,28,0.12)";
                        }
                        ctx.fillRect(cx, cy, 11, 11);
                    }
                }
            } else {
                const cur = new Date(st.range.start);
                const cells = [];
                while (cur <= st.range.end) {
                    const dk = toDateKey(cur);
                    cells.push({ day: cur.getDate(), wd: WEEKDAYS[(cur.getDay() + 6) % 7], mins: st.dayMap[dk] ? st.dayMap[dk].mins : 0 });
                    cur.setDate(cur.getDate() + 1);
                }

                const cols = 7;
                const cellW = 50;
                const cellH = state.period === "weekly" ? 130 : 72;
                const sx = 78;
                const sy = 310;

                cells.forEach((c, i) => {
                    const cx = sx + (i % cols) * (cellW + 6);
                    const cy = sy + Math.floor(i / cols) * (cellH + 8);
                    const fill = c.mins >= 120 ? "#1f5f46" : c.mins >= 60 ? "#3d8b72" : c.mins > 0 ? "#7ec4a7" : "rgba(31,46,28,0.12)";
                    ctx.fillStyle = fill;
                    ctx.strokeStyle = "#1b2e21";
                    ctx.lineWidth = 1.8;
                    ctx.beginPath();
                    ctx.roundRect(cx, cy, cellW, cellH, 8);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = c.mins >= 60 ? "#ffffff" : "#1b2e21";
                    ctx.textAlign = "center";
                    ctx.font = "800 13px 'Space Mono', 'Courier New', monospace";
                    ctx.fillText(state.period === "weekly" ? c.wd : String(c.day), cx + cellW / 2, cy + 22);
                    if (c.mins > 0) {
                        ctx.font = "700 11px 'Space Mono', 'Courier New', monospace";
                        ctx.fillText(formatHMM(c.mins), cx + cellW / 2, cy + (state.period === "weekly" ? 78 : 50));
                    }
                });
            }
            return;
        }

        // SCENE 4: PEAK PERIOD / BIGGEST STUDY MONTH CALENDAR
        if (sceneIdx === 3) {
            drawGraphPaper("#fef6eb", "rgba(196,114,64,0.08)");
            const heading = state.period === "yearly" ? "BIGGEST FOCUS MONTH" : "CALENDAR INTENSITY";
            drawBadge(heading, 56, "#ffd166", "#1f1d2b");

            const mIdx = st.peakMonthIdx;
            const y = st.peakYear;
            const mMins = st.monthTotals[mIdx] || st.totalMins;
            const mDays = st.monthActiveDays[mIdx] ? st.monthActiveDays[mIdx].size : st.activeDays;
            const mAvg = mDays > 0 ? mMins / mDays : 0;

            drawRetroBox(36, 118, 468, 610, "#fffdf6", "#1f1d2b", 22, 8);

            ctx.fillStyle = "#e07a5f";
            ctx.beginPath();
            ctx.roundRect(36, 118, 468, 96, [22, 22, 0, 0]);
            ctx.fill();
            ctx.strokeStyle = "#1f1d2b";
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.fillStyle = "#ffffff";
            ctx.textAlign = "left";
            ctx.font = "900 32px -apple-system, BlinkMacSystemFont, sans-serif";
            ctx.fillText(`${MONTHS_LONG[mIdx]} ${y}`, 62, 174);
            ctx.textAlign = "right";
            ctx.font = "900 28px 'Space Mono', 'Courier New', monospace";
            ctx.fillText(formatHoursDec(mMins), 478, 174);

            WEEKDAYS.forEach((wd, i) => {
                ctx.fillStyle = "#7a6150";
                ctx.font = "800 13px 'Space Mono', 'Courier New', monospace";
                ctx.textAlign = "center";
                ctx.fillText(wd, 76 + i * 64, 244);
            });

            const firstDay = new Date(y, mIdx, 1);
            const startOffset = (firstDay.getDay() + 6) % 7;
            const daysInMonth = new Date(y, mIdx + 1, 0).getDate();

            for (let d = 1; d <= daysInMonth; d++) {
                const slot = startOffset + d - 1;
                const col = slot % 7;
                const row = Math.floor(slot / 7);
                const cx = 48 + col * 64;
                const cy = 262 + row * 72;
                const dk = `${y}-${pad2(mIdx + 1)}-${pad2(d)}`;
                const mins = st.dayMap[dk] ? st.dayMap[dk].mins : 0;

                const bg = mins >= 120 ? "#c47240" : mins >= 60 ? "#e8a87c" : mins > 0 ? "#fae1cd" : "#f4efe8";
                ctx.fillStyle = bg;
                ctx.strokeStyle = "#1f1d2b";
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.roundRect(cx, cy, 56, 62, 10);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = mins >= 120 ? "#ffffff" : "#1f1d2b";
                ctx.textAlign = "center";
                ctx.font = "800 13px 'Space Mono', 'Courier New', monospace";
                ctx.fillText(String(d), cx + 28, cy + 20);
                if (mins > 0) {
                    ctx.font = "700 11px 'Space Mono', 'Courier New', monospace";
                    ctx.fillText(formatHMM(mins), cx + 28, cy + 44);
                }
            }

            drawRetroBox(36, 756, 222, 118, "#d7f2e8", "#1f1d2b", 18, 6);
            drawRetroBox(282, 756, 222, 118, "#fce7d6", "#1f1d2b", 18, 6);

            ctx.fillStyle = "#1f1d2b";
            ctx.textAlign = "center";
            ctx.font = "800 13px 'Space Mono', 'Courier New', monospace";
            ctx.fillText("DAYS STUDIED", 147, 792);
            ctx.font = "900 34px 'Space Mono', 'Courier New', monospace";
            ctx.fillText(`${mDays}d`, 147, 838);

            ctx.font = "800 13px 'Space Mono', 'Courier New', monospace";
            ctx.fillText("DAILY AVERAGE", 393, 792);
            ctx.font = "900 34px 'Space Mono', 'Courier New', monospace";
            ctx.fillText(formatHMM(mAvg), 393, 838);
            return;
        }

        // SCENE 5: MECHANICAL KEYPAD & WEEKDAY EQUALIZER
        if (sceneIdx === 4) {
            drawGraphPaper("#fdf5d7", "rgba(184,139,61,0.1)");
            drawBadge("WEEKDAY ANALYSIS", 56, "#65a7d6", "#ffffff");

            drawRetroBox(36, 118, 468, 766, "#f2c94c", "#1f1d2b", 28, 8);
            drawRetroBox(60, 148, 420, 380, "#1c242b", "#1f1d2b", 18, 0);

            ctx.fillStyle = "#72f2c8";
            ctx.font = "800 14px 'Space Mono', 'Courier New', monospace";
            ctx.textAlign = "left";
            ctx.fillText("MON-SUN FOCUS EQUALIZER", 82, 180);

            const maxWd = Math.max(1, ...st.weekdayTotals);
            WEEKDAYS.forEach((wd, i) => {
                const bx = 84 + i * 54;
                const barH = Math.round((st.weekdayTotals[i] / maxWd) * 210 * e);
                const isTop = i === st.bestWdTotalIdx && st.weekdayTotals[i] > 0;

                ctx.fillStyle = isTop ? "#ffd166" : "#58b09c";
                ctx.beginPath();
                ctx.roundRect(bx, 444 - Math.max(8, barH), 34, Math.max(8, barH), [6, 6, 0, 0]);
                ctx.fill();

                ctx.fillStyle = "#ffffff";
                ctx.font = "700 11px 'Space Mono', 'Courier New', monospace";
                ctx.textAlign = "center";
                if (st.weekdayTotals[i] > 0) {
                    ctx.fillText(formatHoursDec(st.weekdayTotals[i]), bx + 17, 434 - Math.max(8, barH));
                }
                ctx.fillStyle = isTop ? "#ffd166" : "#98a8ba";
                ctx.font = "800 13px 'Space Mono', 'Courier New', monospace";
                ctx.fillText(wd, bx + 17, 468);
            });

            ctx.fillStyle = "#98a8ba";
            ctx.font = "700 13px 'Space Mono', 'Courier New', monospace";
            ctx.textAlign = "center";
            ctx.fillText(`BEST AVERAGE DAY: ${WEEKDAYS[st.bestWdAvgIdx].toUpperCase()} (${formatHMM(st.weekdayAvgs[st.bestWdAvgIdx])})`, W / 2, 504);

            const keys = [
                { k: "TOP DAY",   v: WEEKDAYS[st.bestWdTotalIdx].toUpperCase(), bg: "#fffdf6" },
                { k: "DAILY AVG", v: formatHMM(st.overallDailyAvg),             bg: "#d7f2e8" },
                { k: "PEAK AVG",  v: formatHMM(st.weekdayAvgs[st.bestWdAvgIdx]), bg: "#fce7d6" }
            ];

            keys.forEach((item, idx) => {
                const ky = 556 + idx * 102;
                drawRetroBox(66, ky, 408, 82, item.bg, "#1f1d2b", 16, 6);
                ctx.fillStyle = "#5a6f68";
                ctx.font = "800 14px 'Space Mono', 'Courier New', monospace";
                ctx.textAlign = "left";
                ctx.fillText(item.k, 92, ky + 48);
                ctx.fillStyle = "#1f1d2b";
                ctx.font = "900 30px 'Space Mono', 'Courier New', monospace";
                ctx.textAlign = "right";
                ctx.fillText(item.v, 448, ky + 50);
            });
            return;
        }

        // SCENE 6: BIGGEST FOCUS DAY FLIP-CALENDAR
        if (sceneIdx === 5) {
            drawGraphPaper("#fae8ee", "rgba(184,91,122,0.08)");
            drawBadge("BIGGEST FOCUS DAY", 62, "#dd7d9d", "#ffffff");

            drawRetroBox(54, 150, 432, 470, "#fffdf6", "#1f1d2b", 26, 10);
            ctx.fillStyle = "#c95858";
            ctx.beginPath();
            ctx.roundRect(54, 150, 432, 104, [26, 26, 0, 0]);
            ctx.fill();
            ctx.strokeStyle = "#1f1d2b";
            ctx.lineWidth = 3;
            ctx.stroke();

            for (let i = 0; i < 4; i++) {
                drawRetroBox(122 + i * 94, 126, 18, 48, "#ffd166", "#1f1d2b", 8, 2);
            }

            if (st.bestDay) {
                const bd = fromDateKey(st.bestDay.date);
                ctx.fillStyle = "#ffffff";
                ctx.textAlign = "center";
                ctx.font = "900 28px 'Space Mono', 'Courier New', monospace";
                ctx.fillText(`${MONTHS_LONG[bd.getMonth()].toUpperCase()} ${bd.getFullYear()}`, W / 2, 218);

                ctx.fillStyle = "#1f1d2b";
                ctx.font = "900 132px -apple-system, BlinkMacSystemFont, sans-serif";
                ctx.fillText(String(bd.getDate()), W / 2, 412);

                ctx.fillStyle = "#b85b7a";
                ctx.font = "800 22px 'Space Mono', 'Courier New', monospace";
                ctx.fillText(WEEKDAYS[(bd.getDay() + 6) % 7].toUpperCase(), W / 2, 474);

                drawRetroBox(82, 514, 376, 76, "#ffd166", "#1f1d2b", 16, 5);
                ctx.fillStyle = "#1f1d2b";
                ctx.font = "900 34px 'Space Mono', 'Courier New', monospace";
                ctx.fillText(formatHHMMSS(st.bestDay.mins), W / 2, 562);

                drawRetroBox(54, 668, 432, 146, "#ffffff", "#1f1d2b", 20, 7);
                ctx.fillStyle = "#7a5967";
                ctx.font = "800 15px 'Space Mono', 'Courier New', monospace";
                ctx.fillText("SESSION TIME SPAN", W / 2, 708);
                ctx.fillStyle = "#1f1d2b";
                ctx.font = "900 26px 'Space Mono', 'Courier New', monospace";
                ctx.fillText(`${formatClock(st.bestDay.minStart)}  –  ${formatClock(st.bestDay.maxEnd)}`, W / 2, 756);
                ctx.fillStyle = "#3d8b72";
                ctx.font = "800 14px 'Space Mono', 'Courier New', monospace";
                ctx.fillText(`${st.bestDay.count} COMPLETED SESSIONS`, W / 2, 792);
            } else {
                ctx.fillStyle = "#7a5967";
                ctx.textAlign = "center";
                ctx.font = "800 22px 'Space Mono', 'Courier New', monospace";
                ctx.fillText("NO SESSIONS LOGGED", W / 2, 410);
            }
            return;
        }

        // SCENE 7: TOP 5 SUBJECTS / LABELS
        if (sceneIdx === 6) {
            drawGraphPaper("#eaf4fb", "rgba(46,125,184,0.08)");
            drawBadge("TOP 5 FOCUS LABELS", 64, "#65a7d6", "#ffffff");

            ctx.fillStyle = "#182736";
            ctx.textAlign = "center";
            ctx.font = "900 28px -apple-system, BlinkMacSystemFont, sans-serif";
            ctx.fillText("Where Your Time Went", W / 2, 144);

            const list = st.topLabels;
            if (list.length === 0) {
                drawRetroBox(60, 320, 420, 140, "#fffdf6", "#1f1d2b", 20, 7);
                ctx.fillStyle = "#546d82";
                ctx.font = "800 18px 'Space Mono', 'Courier New', monospace";
                ctx.fillText("Complete sessions to rank labels", W / 2, 396);
                return;
            }

            const maxMins = Math.max(1, list[0].mins);
            list.forEach((item, idx) => {
                const slide = easeOutCubic(Math.min(1, p * 2.2 - idx * 0.12));
                const xOff = (1 - slide) * 60;
                const y = 196 + idx * 124;

                drawRetroBox(46 + xOff, y, 448, 98, "#fffdf6", "#1f1d2b", 18, 7);

                drawRetroBox(64 + xOff, y + 19, 60, 60, item.color, "#1f1d2b", 14, 3);
                ctx.fillStyle = getContrastInk(item.color);
                ctx.textAlign = "center";
                ctx.font = "900 24px 'Space Mono', 'Courier New', monospace";
                ctx.fillText(`#${idx + 1}`, 94 + xOff, y + 57);

                ctx.fillStyle = "#1f1d2b";
                ctx.textAlign = "left";
                ctx.font = "900 22px -apple-system, BlinkMacSystemFont, sans-serif";
                ctx.fillText(item.name.slice(0, 16), 144 + xOff, y + 42);

                ctx.textAlign = "right";
                ctx.font = "900 22px 'Space Mono', 'Courier New', monospace";
                ctx.fillText(formatHoursDec(item.mins), 472 + xOff, y + 42);

                const pct = Math.max(0.08, item.mins / maxMins);
                ctx.fillStyle = "#e8eef2";
                ctx.beginPath();
                ctx.roundRect(144 + xOff, y + 58, 328, 18, 9);
                ctx.fill();
                ctx.fillStyle = item.color;
                ctx.beginPath();
                ctx.roundRect(144 + xOff, y + 58, 328 * pct * slide, 18, 9);
                ctx.fill();
                ctx.strokeStyle = "#1f1d2b";
                ctx.lineWidth = 2;
                ctx.stroke();
            });
            return;
        }

        // SCENE 8: MY DAY SNOWGLOBE
        if (sceneIdx === 7) {
            const isNight = p >= 0.72;
            const grad = ctx.createLinearGradient(0, 0, 0, H);
            if (p < 0.45) {
                grad.addColorStop(0, "#74c0fc");
                grad.addColorStop(1, "#ffe8cc");
            } else if (!isNight) {
                grad.addColorStop(0, "#d084a8");
                grad.addColorStop(1, "#ffd8a8");
            } else {
                grad.addColorStop(0, "#101730");
                grad.addColorStop(1, "#24345e");
            }
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, W, H);

            if (isNight) {
                NIGHT_STARS.forEach((s) => {
                    const alpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 3.2 + s.phase));
                    ctx.fillStyle = `rgba(255, 248, 214, ${alpha.toFixed(2)})`;
                    ctx.fillRect(s.x, s.y, s.size, s.size);
                });
            }

            drawBadge("MY FOCUS RHYTHM", 58, "#ffd166", "#1f1d2b");

            const gx = W / 2;
            const gy = 370;
            const gr = 178;

            ctx.save();
            ctx.beginPath();
            ctx.arc(gx, gy, gr, 0, Math.PI * 2);
            ctx.fillStyle = p < 0.55 ? "#d6eefc" : "#182442";
            ctx.fill();
            ctx.lineWidth = 5;
            ctx.strokeStyle = isNight ? "#d6e4ff" : "#1f1d2b";
            ctx.stroke();
            ctx.clip();

            if (p >= 0.55) {
                NIGHT_STARS.slice(0, 14).forEach((s, i) => {
                    const sx = gx - 130 + ((i * 53) % 260);
                    const sy = gy - 130 + ((i * 37) % 140);
                    if (Math.sin(t * 3.5 + i) > -0.1) {
                        ctx.fillStyle = "#fff8d6";
                        ctx.fillRect(sx, sy, 3, 3);
                    }
                });
            }

            const ang = Math.PI + p * Math.PI;
            const ox = gx + Math.cos(ang) * 112;
            const oy = gy + 30 + Math.sin(ang) * 112;
            ctx.fillStyle = p < 0.65 ? "#ffd166" : "#fff8d6";
            ctx.beginPath();
            ctx.arc(ox, oy, 28, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#1f1d2b";
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.fillStyle = p < 0.65 ? "#58b09c" : "#254e45";
            ctx.beginPath();
            ctx.arc(gx, gy + 150, 175, Math.PI, 0);
            ctx.fill();
            ctx.stroke();
            ctx.restore();

            drawRetroBox(gx - 126, gy + 150, 252, 54, "#c47240", "#1f1d2b", 14, 6);
            ctx.fillStyle = "#fffdf6";
            ctx.textAlign = "center";
            ctx.font = "800 16px 'Space Mono', 'Courier New', monospace";
            ctx.fillText("DAILY CLOCK", gx, gy + 182);

            drawRetroBox(46, 616, 448, 108, "#fffdf6", "#1f1d2b", 20, 7);
            drawRetroBox(46, 746, 448, 108, "#fffdf6", "#1f1d2b", 20, 7);

            ctx.textAlign = "left";
            ctx.fillStyle = "#c47240";
            ctx.font = "800 15px 'Space Mono', 'Courier New', monospace";
            ctx.fillText("☀ AVERAGE START TIME", 76, 654);
            ctx.fillStyle = "#1f1d2b";
            ctx.font = "900 34px 'Space Mono', 'Courier New', monospace";
            ctx.fillText(formatClock(st.avgStartMins), 76, 700);

            ctx.fillStyle = "#5c6bc0";
            ctx.font = "800 15px 'Space Mono', 'Courier New', monospace";
            ctx.fillText("☾ AVERAGE END TIME", 76, 784);
            ctx.fillStyle = "#1f1d2b";
            ctx.font = "900 34px 'Space Mono', 'Courier New', monospace";
            ctx.fillText(formatClock(st.avgEndMins), 76, 830);
            return;
        }

        // SCENE 9: FINAL THERMAL SUMMARY RECEIPT
        drawGraphPaper("#e9e4f8", "rgba(31,29,43,0.07)");
        drawReceiptPaper(st, easeOutCubic(Math.min(1, p * 1.8)));
    }

    function drawReceiptPaper(st, printFrac) {
        const slideY = (1 - printFrac) * -140;
        ctx.save();
        ctx.translate(0, slideY);

        drawRetroBox(36, 36, 468, 56, "#2c2a3b", "#1f1d2b", 16, 6);
        ctx.fillStyle = "#12111a";
        ctx.beginPath();
        ctx.roundRect(62, 62, 416, 14, 7);
        ctx.fill();

        const rx = 68;
        const ry = 70;
        const rw = 404;
        const rh = 816;

        ctx.fillStyle = "#fffdf6";
        ctx.strokeStyle = "#1f1d2b";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + rw, ry);
        ctx.lineTo(rx + rw, ry + rh);
        const teeth = 20;
        const tw = rw / teeth;
        for (let i = teeth; i > 0; i--) {
            ctx.lineTo(rx + (i - 0.5) * tw, ry + rh - 10);
            ctx.lineTo(rx + (i - 1) * tw, ry + rh);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#1f1d2b";
        ctx.textAlign = "center";
        ctx.font = "900 26px 'Space Mono', 'Courier New', monospace";
        ctx.fillText("FOCUSFLOW RECEIPT", W / 2, 126);

        ctx.fillStyle = "#5a6f68";
        ctx.font = "800 14px 'Space Mono', 'Courier New', monospace";
        ctx.fillText(`${st.range.shortBadge} • ${st.range.label}`, W / 2, 152);
        ctx.fillText("====================================", W / 2, 178);

        const topLbl = st.topLabels.length > 0
            ? `${st.topLabels[0].name} (${formatHoursDec(st.topLabels[0].mins)})`
            : "—";
        const bestDayStr = st.bestDay
            ? `${st.bestDay.date} (${formatHMM(st.bestDay.mins)})`
            : "—";

        const rows = [
            ["NAME", st.userName.slice(0, 18)],
            ["DAYS STUDIED", `${st.activeDays} days`],
            ["SESSIONS DONE", `${st.sessionCount}`],
            ["DAILY AVERAGE", formatHMM(st.overallDailyAvg)],
            ["BIGGEST DAY", bestDayStr],
            ["AVG START TIME", formatClock(st.avgStartMins)],
            ["AVG END TIME", formatClock(st.avgEndMins)],
            ["TOP LABEL", topLbl.slice(0, 20)]
        ];

        rows.forEach(([k, v], idx) => {
            const y = 218 + idx * 52;
            ctx.fillStyle = "#5a6f68";
            ctx.font = "800 14px 'Space Mono', 'Courier New', monospace";
            ctx.textAlign = "left";
            ctx.fillText(k, 96, y);

            ctx.fillStyle = "#1f1d2b";
            ctx.font = "900 15px 'Space Mono', 'Courier New', monospace";
            ctx.textAlign = "right";
            ctx.fillText(v, 444, y);

            ctx.strokeStyle = "rgba(31,29,43,0.12)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(96, y + 16);
            ctx.lineTo(444, y + 16);
            ctx.stroke();
        });

        drawRetroBox(96, 636, 348, 80, "#d7f2e8", "#1f1d2b", 12, 4);
        ctx.fillStyle = "#1f1d2b";
        ctx.textAlign = "left";
        ctx.font = "800 15px 'Space Mono', 'Courier New', monospace";
        ctx.fillText("TOTAL FOCUS", 116, 682);
        ctx.textAlign = "right";
        ctx.font = "900 32px 'Space Mono', 'Courier New', monospace";
        ctx.fillText(formatHoursDec(st.totalMins), 424, 686);

        drawBarcode(116, 740, 308, 54, "#1f1d2b");
        ctx.fillStyle = "#1f1d2b";
        ctx.textAlign = "center";
        ctx.font = "800 15px 'Space Mono', 'Courier New', monospace";
        ctx.fillText(`Keep flowing into ${st.peakYear + 1}! ✨`, W / 2, 836);
        ctx.restore();
    }

    // ==========================================
    // UI SYNC & STORY BARS
    // ==========================================
    const rangeLabelEl = document.getElementById("report-range-label");
    const storyBarsEl = document.getElementById("report-story-bars");
    const sceneListEl = document.getElementById("report-scene-list");
    const snapshotEl = document.getElementById("report-snapshot-grid");
    const playBtn = document.getElementById("btn-report-play");
    const sampleBtn = document.getElementById("btn-sample-toggle");
    const audioPreviewBtn = document.getElementById("btn-audio-preview");
    const dlVideoBtn = document.getElementById("btn-download-video");
    const exportStatusEl = document.getElementById("report-export-status");
    const recBadgeEl = document.getElementById("report-rec-badge");

    function renderStoryBars() {
        if (!storyBarsEl) return;
        if (storyBarsEl.children.length !== SCENES.length) {
            storyBarsEl.innerHTML = SCENES.map(() => `<div class="story-bar-track"><div class="story-bar-fill"></div></div>`).join("");
        }
        const fills = storyBarsEl.querySelectorAll(".story-bar-fill");
        fills.forEach((el, idx) => {
            if (idx < state.sceneIndex) el.style.width = "100%";
            else if (idx > state.sceneIndex) el.style.width = "0%";
            else el.style.width = `${Math.min(100, (state.sceneTime / SCENES[idx].duration) * 100)}%`;
        });
    }

    function updateAudioUI() {
        document.querySelectorAll("#report-audio-group .report-audio-btn").forEach((btn) => {
            const active = btn.getAttribute("data-audio") === state.audioTrack;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-checked", String(active));
        });

        if (audioPreviewBtn) {
            if (state.audioTrack === "silent") {
                audioPreviewBtn.disabled = true;
                audioPreviewBtn.textContent = "♪ Silent";
                audioPreviewBtn.setAttribute("aria-pressed", "false");
            } else {
                audioPreviewBtn.disabled = false;
                audioPreviewBtn.textContent = state.isAudioPreviewing ? "■ Stop Audio" : "♪ Preview Audio";
                audioPreviewBtn.setAttribute("aria-pressed", String(state.isAudioPreviewing));
            }
        }

        if (dlVideoBtn && !state.isRecording) {
            dlVideoBtn.textContent = state.audioTrack === "silent"
                ? "Download Video (.webm)"
                : "Download Video + Audio (.webm)";
        }
    }

    function renderSidebarUI() {
        const st = state.stats;
        if (rangeLabelEl) rangeLabelEl.textContent = st.range.label;

        document.querySelectorAll(".report-tab").forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-period") === state.period);
        });

        if (sampleBtn) {
            sampleBtn.textContent = state.useSample ? "Sample Preview: On" : "Sample Preview: Off";
            sampleBtn.classList.toggle("active", state.useSample);
            sampleBtn.setAttribute("aria-pressed", String(state.useSample));
        }

        if (playBtn) {
            playBtn.textContent = state.isPlaying ? "⏸ Pause" : "▶ Play";
        }

        if (sceneListEl) {
            sceneListEl.innerHTML = "";
            SCENES.forEach((sc, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "report-scene-btn" + (idx === state.sceneIndex ? " active" : "");
                btn.textContent = sc.name;
                btn.addEventListener("click", () => {
                    if (state.isRecording) return;
                    state.sceneIndex = idx;
                    state.sceneTime = 0;
                    renderSidebarUI();
                });
                sceneListEl.appendChild(btn);
            });
        }

        if (snapshotEl) {
            const topLbl = st.topLabels[0] ? st.topLabels[0].name : "—";
            snapshotEl.innerHTML = `
                <div class="stat-tile"><span class="stat-label">TOTAL</span><span class="stat-val">${formatHoursDec(st.totalMins)}</span></div>
                <div class="stat-tile"><span class="stat-label">ACTIVE DAYS</span><span class="stat-val">${st.activeDays}d</span></div>
                <div class="stat-tile"><span class="stat-label">DAILY AVG</span><span class="stat-val">${formatHMM(st.overallDailyAvg)}</span></div>
                <div class="stat-tile"><span class="stat-label">TOP LABEL</span><span class="stat-val" style="font-size:0.95rem;">${topLbl}</span></div>
            `;
        }

        updateAudioUI();
    }

    function rebuildStats(resetToStart) {
        state.stats = computeStats();
        if (resetToStart) {
            state.sceneIndex = 0;
            state.sceneTime = 0;
        }
        renderSidebarUI();
    }

    // ==========================================
    // 60 FPS RENDER LOOP
    // ==========================================
    let lastTs = 0;
    function tick(ts) {
        if (!lastTs) lastTs = ts;
        const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
        lastTs = ts;

        if (!state.isRecording && state.isPlaying && state.stats) {
            state.sceneTime += dt;
            if (state.sceneTime >= SCENES[state.sceneIndex].duration) {
                state.sceneTime = 0;
                state.sceneIndex = (state.sceneIndex + 1) % SCENES.length;
                renderSidebarUI();
            }
        }

        if (!state.isRecording && state.stats) {
            drawScene(state.sceneIndex, state.sceneTime, state.stats);
            renderStoryBars();
        }
        requestAnimationFrame(tick);
    }

    // ==========================================
    // EXPORT: SYNCHRONIZED VIDEO + AUDIO (.webm) & RECEIPT (.png)
    // ==========================================
    async function downloadReportVideo() {
        if (state.isRecording) return;
        if (typeof MediaRecorder === "undefined" || !canvas.captureStream) {
            if (exportStatusEl) exportStatusEl.textContent = "Video recording is not supported in this browser. Use Save Final Receipt (.png) instead.";
            return;
        }

        stopRetroAudio();
        state.isAudioPreviewing = false;
        state.isRecording = true;
        const prevPlaying = state.isPlaying;
        state.isPlaying = false;

        if (dlVideoBtn) dlVideoBtn.disabled = true;
        if (recBadgeEl) recBadgeEl.classList.remove("hidden");
        if (exportStatusEl) {
            exportStatusEl.textContent = state.audioTrack === "silent"
                ? "Recording all 9 retro scenes... keep this tab open."
                : "Recording all 9 retro scenes with calming audio... keep this tab open.";
        }

        const videoStream = canvas.captureStream(30);
        const tracks = [...videoStream.getVideoTracks()];

        let recAudio = null;
        if (state.audioTrack !== "silent") {
            recAudio = startRetroAudio(state.audioTrack, { forRecording: true, playToSpeakers: true });
            if (recAudio && recAudio.stream) {
                recAudio.stream.getAudioTracks().forEach((t) => tracks.push(t));
            }
        }

        const combinedStream = new MediaStream(tracks);
        const hasAudio = tracks.some((t) => t.kind === "audio");
        const mimeCandidates = hasAudio
            ? ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"]
            : ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
        const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || "";

        const chunks = [];
        let recorder;
        try {
            recorder = mimeType
                ? new MediaRecorder(combinedStream, { mimeType, videoBitsPerSecond: 3200000 })
                : new MediaRecorder(combinedStream);
        } catch (err) {
            recorder = new MediaRecorder(combinedStream);
        }

        recorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) chunks.push(ev.data);
        };

        const stopped = new Promise((resolve) => { recorder.onstop = resolve; });
        recorder.start();

        const totalDuration = SCENES.reduce((s, sc) => s + sc.duration, 0);
        let elapsed = 0;
        let recLast = performance.now();

        await new Promise((resolve) => {
            function recFrame(now) {
                const dt = Math.min(0.05, Math.max(0.001, (now - recLast) / 1000));
                recLast = now;
                elapsed += dt;

                let acc = 0;
                let sIdx = SCENES.length - 1;
                let sTime = SCENES[sIdx].duration;
                for (let i = 0; i < SCENES.length; i++) {
                    if (elapsed < acc + SCENES[i].duration) {
                        sIdx = i;
                        sTime = elapsed - acc;
                        break;
                    }
                    acc += SCENES[i].duration;
                }

                state.sceneIndex = sIdx;
                state.sceneTime = sTime;
                drawScene(sIdx, sTime, state.stats);
                renderStoryBars();

                const pct = Math.min(100, Math.round((elapsed / totalDuration) * 100));
                if (recBadgeEl) recBadgeEl.textContent = `● REC ${pct}%`;

                if (elapsed < totalDuration) {
                    requestAnimationFrame(recFrame);
                } else {
                    resolve();
                }
            }
            requestAnimationFrame(recFrame);
        });

        recorder.stop();
        await stopped;
        if (recAudio) stopRetroAudio();

        const blob = new Blob(chunks, { type: mimeType || "video/webm" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const safeLabel = state.stats.range.label.replace(/[^a-z0-9]+/gi, "-");
        a.href = url;
        a.download = `FocusFlow-${state.period}-${safeLabel}.webm`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);

        state.isRecording = false;
        state.isPlaying = prevPlaying;
        if (dlVideoBtn) dlVideoBtn.disabled = false;
        if (recBadgeEl) recBadgeEl.classList.add("hidden");
        updateAudioUI();
        if (exportStatusEl) {
            exportStatusEl.textContent = "Report video downloaded to your device.";
            setTimeout(() => { exportStatusEl.textContent = ""; }, 4000);
        }
    }

    function downloadReceiptPNG() {
        if (state.isRecording || !state.stats) return;
        drawGraphPaper("#e9e4f8", "rgba(31,29,43,0.07)");
        drawReceiptPaper(state.stats, 1);
        const a = document.createElement("a");
        const safeLabel = state.stats.range.label.replace(/[^a-z0-9]+/gi, "-");
        a.href = canvas.toDataURL("image/png");
        a.download = `FocusFlow-Receipt-${state.period}-${safeLabel}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        if (exportStatusEl) {
            exportStatusEl.textContent = "Final receipt saved as PNG.";
            setTimeout(() => { exportStatusEl.textContent = ""; }, 3000);
        }
    }

    // ==========================================
    // CONTROLS WIRING
    // ==========================================
    document.querySelectorAll(".report-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (state.isRecording) return;
            state.period = btn.getAttribute("data-period") || "yearly";
            rebuildStats(true);
        });
    });

    document.getElementById("btn-range-prev")?.addEventListener("click", () => {
        if (state.isRecording) return;
        const d = state.anchorDate;
        if (state.period === "weekly") d.setDate(d.getDate() - 7);
        else if (state.period === "monthly") d.setMonth(d.getMonth() - 1);
        else d.setFullYear(d.getFullYear() - 1);
        rebuildStats(true);
    });

    document.getElementById("btn-range-next")?.addEventListener("click", () => {
        if (state.isRecording) return;
        const d = state.anchorDate;
        if (state.period === "weekly") d.setDate(d.getDate() + 7);
        else if (state.period === "monthly") d.setMonth(d.getMonth() - 1);
        else d.setFullYear(d.getFullYear() - 1);
        rebuildStats(true);
    });

    sampleBtn?.addEventListener("click", () => {
        if (state.isRecording) return;
        state.useSample = !state.useSample;
        rebuildStats(true);
    });

    document.querySelectorAll("#report-audio-group .report-audio-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (state.isRecording) return;
            state.audioTrack = btn.getAttribute("data-audio") || "musicbox";
            if (state.audioTrack === "silent") {
                stopRetroAudio();
                state.isAudioPreviewing = false;
            } else if (state.isAudioPreviewing) {
                startRetroAudio(state.audioTrack, { forRecording: false, playToSpeakers: true });
            }
            updateAudioUI();
        });
    });

    audioPreviewBtn?.addEventListener("click", () => {
        if (state.isRecording || state.audioTrack === "silent") return;
        if (state.isAudioPreviewing) {
            stopRetroAudio();
            state.isAudioPreviewing = false;
        } else {
            startRetroAudio(state.audioTrack, { forRecording: false, playToSpeakers: true });
            state.isAudioPreviewing = true;
        }
        updateAudioUI();
    });

    playBtn?.addEventListener("click", () => {
        if (state.isRecording) return;
        state.isPlaying = !state.isPlaying;
        renderSidebarUI();
    });

    document.getElementById("btn-scene-prev")?.addEventListener("click", () => {
        if (state.isRecording) return;
        state.sceneIndex = (state.sceneIndex + SCENES.length - 1) % SCENES.length;
        state.sceneTime = 0;
        renderSidebarUI();
    });

    document.getElementById("btn-scene-next")?.addEventListener("click", () => {
        if (state.isRecording) return;
        state.sceneIndex = (state.sceneIndex + 1) % SCENES.length;
        state.sceneTime = 0;
        renderSidebarUI();
    });

    document.getElementById("report-canvas-wrap")?.addEventListener("click", (ev) => {
        if (state.isRecording) return;
        const rect = ev.currentTarget.getBoundingClientRect();
        const x = ev.clientX - rect.left;
        if (x < rect.width * 0.35) {
            state.sceneIndex = (state.sceneIndex + SCENES.length - 1) % SCENES.length;
        } else {
            state.sceneIndex = (state.sceneIndex + 1) % SCENES.length;
        }
        state.sceneTime = 0;
        renderSidebarUI();
    });

    dlVideoBtn?.addEventListener("click", downloadReportVideo);
    document.getElementById("btn-download-receipt")?.addEventListener("click", downloadReceiptPNG);

    // Boot & sync listeners
    rebuildStats(true);
    requestAnimationFrame(tick);

    if (window.FocusFlowCloud && typeof window.FocusFlowCloud.onSynced === "function") {
        window.FocusFlowCloud.onSynced(() => rebuildStats(false));
    }

    if (typeof authReady !== "undefined" && authReady && typeof syncLogsFromCloud === "function") {
        authReady.then(() => syncLogsFromCloud().then(() => rebuildStats(false)));
    }
})();
