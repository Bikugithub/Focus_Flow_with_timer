// ==========================================
// FOCUSFLOW ZEN MODE ENGINE (zen.js)
// Meditation + Garden Timer • Box Breathing Animation + Garden Timer
// Tagged Zen Grass Garden Plot • 31-Day Offline Inspiring Articles
// ==========================================
(function () {
    if (!document.getElementById("zen-dial-card")) return;

    const PLANTS = [
        { id: "clover", name: "Clover", fullName: "Sage Clover",   swatch: "#5fa366" },
        { id: "bonsai", name: "Bonsai", fullName: "Mocha Bonsai",  swatch: "#2f7d44" },
        { id: "sakura", name: "Sakura", fullName: "Sakura Tree",   swatch: "#e88da6" },
        { id: "pine",   name: "Pine",   fullName: "Alpine Pine",   swatch: "#2b6e5c" },
        { id: "lotus",  name: "Lotus",  fullName: "Moonlit Lotus", swatch: "#6ca6d9" }
    ];

    const STAGE_NAMES = ["Seed", "Sprout", "Sapling", "Full Bloom"];
    const RING_CIRC = 2 * Math.PI * 108;

    const DAILY_ARTICLES = [
        { tag: "STILLNESS", title: "Begin Before You Feel Ready", body: ["Waiting for a perfectly quiet mind before starting is like waiting for the ocean to stop moving before swimming. Calm is not the entry ticket—it is the result of sitting down anyway.", "Give yourself five unhurried minutes. Let thoughts pass like clouds across a window without chasing or fighting them."], takeaway: "Action creates calm far more reliably than calm creates action." },
        { tag: "BREATH", title: "The Four-Second Reset", body: ["When stress spikes, your breathing quietly becomes shallow and rapid, signaling your nervous system to stay on high alert.", "Box breathing—four seconds in, four held, four out, four held—acts like a manual brake. Within three cycles, heart rate softens and mental noise drops."], takeaway: "Change the rhythm of your breath and your mind follows." },
        { tag: "FOCUS", title: "One Tab, One Thought", body: ["Mental fatigue rarely comes from hard work alone; it comes from switching gears twenty times an hour. Every half-finished thought leaves residue behind.", "Close the extra tabs—both on your screen and in your head. Depth feels slower for the first ten minutes, then effortlessly faster for the next fifty."], takeaway: "Attention is strongest when it is narrow." },
        { tag: "PATIENCE", title: "Roots Grow Before Leaves", body: ["A seed spends its first quiet days building roots completely out of sight. Nothing looks different on the surface, yet everything important is happening underground.", "Your daily study hours and quiet habits work the exact same way. Trust the invisible weeks."], takeaway: "Unseen effort is never wasted effort." },
        { tag: "CLARITY", title: "Subtract to Move Faster", body: ["When days feel heavy, we usually try to add a new trick or tool. More often, clarity comes from removing two unnecessary obligations.", "Ask yourself today: what is the one task that makes everything else easier once it is finished?"], takeaway: "Simplicity is a discipline, not an accident." },
        { tag: "RESILIENCE", title: "Never Miss Twice", body: ["A single off day does not erase a month of steady effort. What breaks momentum is turning one stumble into a week of guilt.", "If yesterday slipped, forgive it in ten seconds and show up for a small, clean win today."], takeaway: "Consistency is measured by how gently you restart." },
        { tag: "PRESENCE", title: "Leave Tomorrow's Weight in Tomorrow", body: ["Half of today's exhaustion comes from rehearsing exams, deadlines, or conversations that haven't arrived yet.", "Bring your attention back to the single page, breath, or hour in front of you. You only ever have to carry today."], takeaway: "Today's strength is sized for today's load." },
        { tag: "DEEP WORK", title: "Guard Your First Hour", body: ["The first hour after waking sets the tone for your entire nervous system. Filling it immediately with scrolling trains your brain to crave constant noise.", "Protect even twenty quiet minutes in the morning—a walk, a breath, or one focused block—and the rest of the day feels steadier."], takeaway: "How you start the morning echoes all afternoon." },
        { tag: "BALANCE", title: "Rest Is Part of the Rep", body: ["Muscles don't grow during the lift; they grow during recovery. Memory consolidates the same way—during quiet pauses and solid sleep.", "Stepping away for a ten-minute Zen break isn't losing study time; it is locking in what you just learned."], takeaway: "Deliberate rest sharpens tomorrow's focus." },
        { tag: "MINDSET", title: "Progress Over Perfection", body: ["Perfectionism disguises itself as high standards, but it mostly produces hesitation and burnout.", "An imperfect forty-minute session beats a flawless plan that stayed on paper. Show up, finish the block, and refine next time."], takeaway: "Done steadily beats perfect someday." },
        { tag: "CALM", title: "Notice the Space Between Thoughts", body: ["You don't need to force your mind blank during meditation. Simply notice when you've drifted into a worry, name it gently, and return to your breath.", "That exact moment of noticing is the entire workout—each return strengthens mental control."], takeaway: "Returning your attention is the practice itself." },
        { tag: "DISCIPLINE", title: "Make the Starting Line Tiny", body: ["Resistance is always loudest in the two minutes before you begin. Once your pen touches paper, half the friction disappears.", "Shrink the start until it feels almost too easy: open one chapter, solve three questions, or breathe for five minutes."], takeaway: "Small starts unlock long sessions." },
        { tag: "GRIT", title: "Boredom Is a Superpower", body: ["Real mastery has long stretches that feel plain and repetitive. Most people quit right when the novelty fades.", "If you can stay calm and steady through ordinary days without chasing constant stimulation, you automatically outlast the crowd."], takeaway: "Fall in love with steady, unglamorous reps." },
        { tag: "ENERGY", title: "Drop Your Shoulders", body: ["Right now, check your jaw, your forehead, and your shoulders. We carry hours of silent tension in our posture without realizing it.", "On your next exhale, let your shoulders drop two inches and unclench your teeth. A relaxed body sends safety straight back to the brain."], takeaway: "Physical ease invites mental clarity." },
        { tag: "GROWTH", title: "Measure Against Yesterday", body: ["Comparing your middle to someone else's highlight reel steals joy from genuine progress.", "Look only at your own log from thirty days ago. Are you slightly calmer, slightly sharper, slightly steadier? That is the only scoreboard that counts."], takeaway: "Quiet daily gains compound into remarkable years." },
        { tag: "FOCUS", title: "Silence Is Not Empty", body: ["We often treat quiet moments as gaps to fill with feeds and notifications. Yet your best insights arrive in the silence between inputs.", "Give your brain ten minutes without new information today so it can organize what it already holds."], takeaway: "Your mind needs quiet space to connect the dots." },
        { tag: "COURAGE", title: "Do the Heavy Thing Early", body: ["A single avoided task quietly drains energy from every other hour of the day.", "Tackle the hardest subject or chapter while your willpower is fresh. Even thirty minutes on it turns dread into relief."], takeaway: "Facing the tough task early frees the whole day." },
        { tag: "BREATH", title: "Longer Exhales Calm the Pulse", body: ["Every inhale slightly speeds up your heart; every exhale slows it down. When you linger on the exhale, you activate your body's natural rest response.", "Even three unhurried breath cycles before an exam or study block can steady shaky hands and racing thoughts."], takeaway: "Your exhale is a built-in calm switch." },
        { tag: "HABITS", title: "Design Your Environment", body: ["Willpower fades by evening, but a clean desk works all day without effort.", "Keep your study materials visible and distractions one room away. Good habits thrive when they are the easiest choice within reach."], takeaway: "Shape your space and your habits follow." },
        { tag: "WISDOM", title: "Control the Inputs, Release the Noise", body: ["You cannot control every outcome, question paper, or outside delay. You can always control your preparation, posture, and daily hours.", "Pour 100% of your energy into the inputs you own, and let the results take care of themselves."], takeaway: "Own the process; peace comes with it." },
        { tag: "STILLNESS", title: "Slow Is Smooth, Smooth Is Fast", body: ["Rushing through pages creates sloppy mistakes that take twice as long to fix later.", "Slow your pace by ten percent, read every word cleanly, and watch your accuracy—and speed—climb together."], takeaway: "Calm precision outpaces frantic speed." },
        { tag: "RHYTHM", title: "Honour Your Seasons", body: ["Not every day will feel like a peak-energy sprint, and it doesn't have to. Some days are for heavy lifting; others are for gentle maintenance.", "On low-energy days, keep the flame alive with a lighter session rather than abandoning your rhythm."], takeaway: "Keep the chain alive, even with a small link." },
        { tag: "CLARITY", title: "Write It Down to Let It Go", body: ["A head full of unrecorded reminders stays tense because it fears forgetting.", "Transfer loose tasks onto paper or your To-Do list. Once captured outside your mind, your attention is free to focus on one thing."], takeaway: "Your brain is for thinking, not storing lists." },
        { tag: "GRATITUDE", title: "Notice One Ordinary Good Thing", body: ["Ambitious minds naturally scan for what is still missing. Left unchecked, that habit makes even real wins feel hollow.", "Before closing your eyes tonight, name one small, ordinary thing that went right today—a cup of tea, a finished chapter, a quiet walk."], takeaway: "Appreciation refuels long-distance effort." },
        { tag: "PRESENCE", title: "Single-Tasking Is a Rare Craft", body: ["Multitasking feels productive while quietly cutting comprehension in half.", "Treat each study block or Zen session as a closed room. When you are studying, only study; when you are resting, truly rest."], takeaway: "Be fully wherever your feet are." },
        { tag: "PATIENCE", title: "Compounding Looks Flat at First", body: ["For the first several weeks of any worthwhile habit, results look almost invisible. Then, quietly, the curve bends upward.", "Stay patient through the flat part of the curve—that is where everyone else walks away."], takeaway: "Time multiplies steady work." },
        { tag: "CALM", title: "Respond Instead of React", body: ["Between any frustrating moment and your reaction, there is a small pause. Most regrets happen when we skip that pause.", "Take one full breath before answering, quitting, or switching tasks. Four seconds is enough to choose wisely."], takeaway: "A single breath can change an entire afternoon." },
        { tag: "ENERGY", title: "Step Outside for Five Minutes", body: ["Staring at close-up text for hours locks your eye muscles and narrows your mood.", "Look at the distant sky, trees, or horizon for five minutes. Wide-angle vision naturally signals your brain to unwind."], takeaway: "A wide horizon resets a tired mind." },
        { tag: "PURPOSE", title: "Remember Why You Started", body: ["Routine can make big goals feel distant and mechanical. Pause once in a while to reconnect with the future you are building.", "Every quiet hour you invest today is a gift to your future self."], takeaway: "Your future self is cheering for today's effort." },
        { tag: "MINDFULNESS", title: "Let Good Enough Be Enough Tonight", body: ["There will always be one more chapter or one more problem left undone when evening arrives.", "Close your books cleanly at the end of the day. Resting without guilt prepares you to return sharper tomorrow."], takeaway: "Know when to close the day with peace." },
        { tag: "RENEWAL", title: "Every Morning Is a Clean Page", body: ["No matter how noisy last week felt, today arrives untouched and ready.", "Plant one small seed, breathe steadily, and take the next calm step forward."], takeaway: "Today is always a fresh beginning." }
    ];

    function readJSON(key, fb) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fb;
        } catch (e) { return fb; }
    }

    function writeJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function pad2(n) { return String(Math.floor(Math.max(0, n))).padStart(2, "0"); }

    function dateKey(dateObj) {
        if (typeof getLocalDateKey === "function") return getLocalDateKey(dateObj);
        const d = dateObj ? new Date(dateObj) : new Date();
        return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }

    function isGlobalSoundEnabled() {
        if (typeof settings !== "undefined" && settings) return Boolean(settings.sound);
        const s = readJSON("ff_settings", { sound: true });
        return s.sound !== false;
    }

    // Pure Web Audio Zen Chimes & Soft Breathing Cues
    let zenAudioCtx = null;
    function playZenTone(kind) {
        if (!zen.chimesOn || !isGlobalSoundEnabled()) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!zenAudioCtx) zenAudioCtx = new AC();
        if (zenAudioCtx.state === "suspended") zenAudioCtx.resume().catch(() => {});
        const now = zenAudioCtx.currentTime;

        function tone(freq, off, dur, wave, peak) {
            const osc = zenAudioCtx.createOscillator();
            const g = zenAudioCtx.createGain();
            osc.type = wave || "sine";
            osc.frequency.setValueAtTime(freq, now + off);
            g.gain.setValueAtTime(0.0001, now + off);
            g.gain.exponentialRampToValueAtTime(peak || 0.09, now + off + 0.03);
            g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
            osc.connect(g);
            g.connect(zenAudioCtx.destination);
            osc.start(now + off);
            osc.stop(now + off + dur + 0.05);
        }

        if (kind === "click") {
            tone(480, 0, 0.05, "triangle", 0.04);
        } else if (kind === "inhale") {
            tone(396, 0, 0.45, "sine", 0.065);
        } else if (kind === "hold") {
            tone(440, 0, 0.28, "sine", 0.045);
        } else if (kind === "exhale") {
            tone(330, 0, 0.50, "sine", 0.065);
        } else if (kind === "start") {
            tone(396, 0, 0.6, "sine", 0.09);
            tone(528, 0.12, 0.85, "sine", 0.08);
        } else if (kind === "wither") {
            tone(260, 0, 0.16, "triangle", 0.08);
            tone(196, 0.12, 0.24, "sine", 0.07);
        } else if (kind === "bloom") {
            [396, 528, 660, 792].forEach((f, i) => tone(f, i * 0.14, 0.9, "sine", 0.09));
        }
    }

    // ==========================================
    // PERSISTENT ZEN STATE (SEPARATE FROM STUDY LOGS)
    // ==========================================
    let zen = Object.assign({
        selectedPlant: "lotus",
        chimesOn: true,
        counts: { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 },
        trees: [], // { id, plantId, tag: "meditation"|"breathing", date, time, minutes, status: "bloomed"|"withered", stage }
        plotRange: "today",
        plotTag: "all"
    }, readJSON("ff_zen_v1", {}));

    if (!PLANTS.some((p) => p.id === zen.selectedPlant)) zen.selectedPlant = "lotus";
    if (!zen.counts || typeof zen.counts !== "object") zen.counts = { clover: 0, bonsai: 0, sakura: 0, pine: 0, lotus: 0 };
    if (!Array.isArray(zen.trees)) zen.trees = [];

    let timer = Object.assign({
        practice: "meditation", // meditation | breathing
        durationMins: 10,
        running: false,
        started: false,
        endTime: null,
        remainingSec: 10 * 60,
        breathBaseMs: 0
    }, readJSON("ff_zen_timer_v1", {}));

    if (!["meditation", "breathing"].includes(timer.practice)) timer.practice = "meditation";

    let bannerTimer = null;
    let lastPreviewWitherUntil = 0;
    let lastBreathPhaseIdx = -1;

    // Daily Article Index (deterministic by day of month, 0..30)
    const todayArticleIdx = (new Date().getDate() - 1) % DAILY_ARTICLES.length;
    let activeArticleIdx = todayArticleIdx;

    function saveZen() { writeJSON("ff_zen_v1", zen); }
    function saveTimer() { writeJSON("ff_zen_timer_v1", timer); }

    function getRemainingSec() {
        if (timer.running && timer.endTime) {
            return Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000));
        }
        return Math.max(0, Math.floor(Number(timer.remainingSec) || timer.durationMins * 60));
    }

    function getProgressFraction() {
        if (!timer.started) return 0;
        const full = Math.max(60, timer.durationMins * 60);
        return Math.min(1, Math.max(0, (full - getRemainingSec()) / full));
    }

    function getStageFromProgress(frac) {
        if (frac >= 0.90) return 3;
        if (frac >= 0.55) return 2;
        if (frac >= 0.25) return 1;
        return 0;
    }

    function showBanner(tag, text) {
        const el = document.getElementById("zen-banner");
        const tagEl = document.getElementById("zen-banner-tag");
        const txtEl = document.getElementById("zen-banner-text");
        if (!el || !tagEl || !txtEl) return;
        tagEl.textContent = tag;
        txtEl.textContent = text;
        el.classList.remove("hidden");
        clearTimeout(bannerTimer);
        bannerTimer = setTimeout(() => el.classList.add("hidden"), 5200);
    }

    // ==========================================
    // PIXEL-ART TREE SPRITE RENDERER (5 SPECIES × 4 STAGES + WITHERED)
    // ==========================================
    function px(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawPixelTree(ctx, plantId, stageIdx, t, isWithered, size) {
        const u = size / 40;
        ctx.save();
        ctx.imageSmoothingEnabled = false;

        px(ctx, 0, 0, size, size * 0.72, "#d8e9d7");
        px(ctx, 0, size * 0.62, size, size * 0.14, "#e6efe0");
        const cloudShift = ((t * 1.3) % 46) - 6;
        px(ctx, (6 + cloudShift * 0.4) * u, 6 * u, 7 * u, 2 * u, "#f6f8ee");
        px(ctx, (7 + cloudShift * 0.4) * u, 5 * u, 5 * u, 1 * u, "#f6f8ee");
        px(ctx, (24 + ((cloudShift * 0.3 + 12) % 44 - 6)) * u, 9 * u, 6 * u, 2 * u, "#f6f8ee");
        px(ctx, 7 * u, 6 * u, 4 * u, 4 * u, "#f6d776");
        px(ctx, 8 * u, 5 * u, 2 * u, 6 * u, "#f6d776");
        px(ctx, 6 * u, 7 * u, 6 * u, 2 * u, "#f6d776");

        px(ctx, 0, 30 * u, size, 10 * u, "#7aa85c");
        px(ctx, 0, 33 * u, size, 7 * u, "#5e8c49");
        for (let gx = 1; gx < 39; gx += 3) {
            px(ctx, gx * u, 29 * u, 1 * u, 2 * u, gx % 2 === 0 ? "#8ec06b" : "#5e8c49");
        }

        const isLotusPond = plantId === "lotus" && stageIdx >= 1 && !isWithered;
        if (isLotusPond) {
            const pondW = stageIdx === 3 ? 26 : (stageIdx === 2 ? 22 : 16);
            const pondX = 20 - pondW / 2;
            px(ctx, pondX * u, 30 * u, pondW * u, 5 * u, "#4c95b8");
            px(ctx, (pondX + 2) * u, 31 * u, (pondW - 4) * u, 3 * u, "#74bdd9");
            const rip = Math.sin(t * 3.0) > 0 ? 1 : 0;
            px(ctx, (pondX + 4 + rip) * u, 32 * u, 4 * u, 1 * u, "#d4f2ff");
            px(ctx, (pondX + pondW - 8 - rip) * u, 33 * u, 3 * u, 1 * u, "#d4f2ff");
        } else {
            px(ctx, 11 * u, 31 * u, 18 * u, 3 * u, "#6e472d");
            px(ctx, 13 * u, 30 * u, 14 * u, 2 * u, "#85583a");
            px(ctx, 15 * u, 29 * u, 10 * u, 1 * u, "#966646");
        }

        const sway = Math.round(Math.sin(t * 2.2) * 0.6);

        if (isWithered) {
            px(ctx, 19 * u, 21 * u, 2 * u, 9 * u, "#5c4a3d");
            px(ctx, 16 * u, 23 * u, 3 * u, 1 * u, "#5c4a3d");
            px(ctx, 15 * u, 22 * u, 2 * u, 1 * u, "#4a3b30");
            px(ctx, 21 * u, 24 * u, 3 * u, 1 * u, "#5c4a3d");
            px(ctx, 23 * u, 22 * u, 2 * u, 2 * u, "#4a3b30");
            px(ctx, 14 * u, 30 * u, 2 * u, 1 * u, "#8c7456");
            px(ctx, 24 * u, 31 * u, 2 * u, 1 * u, "#8c7456");
            ctx.restore();
            return;
        }

        if (stageIdx === 0) {
            if (plantId === "bonsai") {
                px(ctx, 18 * u, 27 * u, 4 * u, 3 * u, "#8c5b32");
                px(ctx, 19 * u, 27 * u, 2 * u, 1 * u, "#c4945e");
            } else if (plantId === "sakura") {
                px(ctx, 17 * u, 27 * u, 2 * u, 3 * u, "#d9b47e");
                px(ctx, 21 * u, 27 * u, 2 * u, 3 * u, "#d9b47e");
            } else if (plantId === "pine") {
                px(ctx, 16 * u, 27 * u, 3 * u, 2 * u, "#7d502e");
                px(ctx, 21 * u, 27 * u, 3 * u, 2 * u, "#9c6b43");
            } else {
                px(ctx, 17 * u, 27 * u, 2 * u, 2 * u, "#5c3b24");
                px(ctx, 21 * u, 27 * u, 2 * u, 2 * u, "#5c3b24");
            }
            ctx.restore();
            return;
        }

        if (stageIdx === 1) {
            if (plantId === "sakura") {
                px(ctx, 19 * u, 25 * u, 2 * u, 5 * u, "#6e4238");
                px(ctx, (15 + sway) * u, 23 * u, 4 * u, 2 * u, "#d9758b");
                px(ctx, (21 + sway) * u, 23 * u, 4 * u, 2 * u, "#f09cb3");
            } else if (plantId === "pine") {
                px(ctx, 19 * u, 24 * u, 2 * u, 6 * u, "#357355");
                px(ctx, (16 + sway) * u, 23 * u, 2 * u, 4 * u, "#4c9670");
                px(ctx, (22 + sway) * u, 23 * u, 2 * u, 4 * u, "#4c9670");
            } else if (plantId === "lotus") {
                px(ctx, 19 * u, 25 * u, 2 * u, 6 * u, "#3e7849");
                px(ctx, (17 + sway) * u, 22 * u, 6 * u, 3 * u, "#69b86c");
                px(ctx, (18 + sway) * u, 21 * u, 4 * u, 1 * u, "#99db8e");
            } else {
                px(ctx, 19 * u, 25 * u, 2 * u, 5 * u, "#477d48");
                px(ctx, (15 + sway) * u, 23 * u, 4 * u, 2 * u, "#63ad5c");
                px(ctx, (21 + sway) * u, 23 * u, 4 * u, 2 * u, "#8bd173");
            }
            ctx.restore();
            return;
        }

        if (stageIdx === 2) {
            if (plantId === "clover") {
                px(ctx, 19 * u, 21 * u, 2 * u, 9 * u, "#3c7544");
                px(ctx, 15 * u, 24 * u, 2 * u, 6 * u, "#3c7544");
                px(ctx, 23 * u, 24 * u, 2 * u, 6 * u, "#3c7544");
                [[19, 18], [16, 20], [22, 20], [14, 23], [24, 23]].forEach(([cx, cy]) => {
                    px(ctx, (cx + sway) * u, cy * u, 3 * u, 3 * u, "#57a65c");
                    px(ctx, (cx + sway) * u, cy * u, 2 * u, 1 * u, "#8cd984");
                });
            } else if (plantId === "bonsai") {
                px(ctx, 18 * u, 22 * u, 4 * u, 8 * u, "#784f32");
                px(ctx, 15 * u, 23 * u, 4 * u, 2 * u, "#784f32");
                px(ctx, 21 * u, 21 * u, 4 * u, 2 * u, "#784f32");
                px(ctx, (12 + sway) * u, 19 * u, 7 * u, 4 * u, "#387d43");
                px(ctx, (16 + sway) * u, 16 * u, 9 * u, 5 * u, "#4b9952");
                px(ctx, (22 + sway) * u, 19 * u, 6 * u, 4 * u, "#387d43");
                px(ctx, (18 + sway) * u, 16 * u, 5 * u, 2 * u, "#7dcc74");
            } else if (plantId === "sakura") {
                px(ctx, 19 * u, 21 * u, 2 * u, 9 * u, "#664033");
                px(ctx, 14 * u, 20 * u, 5 * u, 2 * u, "#664033");
                px(ctx, 21 * u, 19 * u, 5 * u, 2 * u, "#664033");
                [[13, 18], [18, 16], [24, 17], [16, 21], [22, 21]].forEach(([cx, cy]) => {
                    px(ctx, (cx + sway) * u, cy * u, 4 * u, 3 * u, "#f099b0");
                    px(ctx, (cx + 1 + sway) * u, cy * u, 2 * u, 1 * u, "#ffd6e2");
                });
            } else if (plantId === "pine") {
                px(ctx, 19 * u, 25 * u, 2 * u, 5 * u, "#63412b");
                px(ctx, (14 + sway) * u, 23 * u, 12 * u, 3 * u, "#256651");
                px(ctx, (16 + sway) * u, 19 * u, 8 * u, 4 * u, "#338064");
                px(ctx, (18 + sway) * u, 16 * u, 4 * u, 3 * u, "#4ea382");
            } else {
                px(ctx, 12 * u, 28 * u, 7 * u, 3 * u, "#529954");
                px(ctx, 22 * u, 29 * u, 6 * u, 2 * u, "#64ad61");
                px(ctx, 19 * u, 21 * u, 2 * u, 10 * u, "#3f7a49");
                px(ctx, (18 + sway) * u, 17 * u, 4 * u, 5 * u, "#ed8ca6");
                px(ctx, (19 + sway) * u, 16 * u, 2 * u, 2 * u, "#ffd1de");
            }
            ctx.restore();
            return;
        }

        if (plantId === "clover") {
            px(ctx, 9 * u, 21 * u, 22 * u, 10 * u, "#2c6b39");
            px(ctx, 11 * u, 18 * u, 18 * u, 11 * u, "#438f4d");
            px(ctx, 13 * u, 16 * u, 14 * u, 9 * u, "#62b363");
            [[13, 18], [19, 15], [25, 19], [16, 23], [22, 24]].forEach(([fx, fy]) => {
                px(ctx, (fx + sway) * u, fy * u, 3 * u, 3 * u, "#f7f4dc");
                px(ctx, (fx + 1 + sway) * u, (fy + 1) * u, 1 * u, 1 * u, "#e8d27d");
            });
        } else if (plantId === "bonsai") {
            px(ctx, 13 * u, 27 * u, 14 * u, 4 * u, "#8f5d3e");
            px(ctx, 12 * u, 26 * u, 16 * u, 2 * u, "#ad7450");
            px(ctx, 19 * u, 21 * u, 4 * u, 6 * u, "#6e472d");
            px(ctx, 16 * u, 18 * u, 5 * u, 4 * u, "#6e472d");
            px(ctx, 19 * u, 14 * u, 4 * u, 5 * u, "#6e472d");
            px(ctx, (8 + sway) * u, 17 * u, 10 * u, 4 * u, "#2b6e39");
            px(ctx, (10 + sway) * u, 16 * u, 7 * u, 2 * u, "#5fb562");
            px(ctx, (13 + sway) * u, 10 * u, 14 * u, 5 * u, "#378544");
            px(ctx, (15 + sway) * u, 9 * u, 10 * u, 2 * u, "#78cc70");
            px(ctx, (22 + sway) * u, 16 * u, 10 * u, 4 * u, "#2b6e39");
            px(ctx, (24 + sway) * u, 15 * u, 7 * u, 2 * u, "#5fb562");
        } else if (plantId === "sakura") {
            px(ctx, 18 * u, 20 * u, 4 * u, 11 * u, "#5e3a2d");
            px(ctx, 17 * u, 28 * u, 6 * u, 3 * u, "#5e3a2d");
            px(ctx, 13 * u, 18 * u, 6 * u, 2 * u, "#5e3a2d");
            px(ctx, 21 * u, 17 * u, 6 * u, 2 * u, "#5e3a2d");
            px(ctx, (8 + sway) * u, 12 * u, 24 * u, 8 * u, "#e3819c");
            px(ctx, (11 + sway) * u, 8 * u, 18 * u, 10 * u, "#f5a2b8");
            px(ctx, (14 + sway) * u, 7 * u, 12 * u, 5 * u, "#ffd4e0");
            const p1y = 19 + ((t * 4) % 10);
            const p2y = 18 + ((t * 3.2 + 5) % 11);
            px(ctx, (11 + Math.sin(t * 2) * 2) * u, p1y * u, 2 * u, 1 * u, "#ffb8cc");
            px(ctx, (27 + Math.cos(t * 2.2) * 2) * u, p2y * u, 2 * u, 1 * u, "#ffd4e0");
        } else if (plantId === "pine") {
            px(ctx, 18 * u, 26 * u, 4 * u, 5 * u, "#5e3c26");
            px(ctx, (8 + sway) * u, 23 * u, 24 * u, 4 * u, "#1c4f41");
            px(ctx, (11 + sway) * u, 18 * u, 18 * u, 5 * u, "#256652");
            px(ctx, (14 + sway) * u, 13 * u, 12 * u, 5 * u, "#328067");
            px(ctx, (17 + sway) * u, 8 * u, 6 * u, 5 * u, "#4ea385");
            px(ctx, (19 + sway) * u, 6 * u, 2 * u, 3 * u, "#79c7aa");
        } else {
            px(ctx, 8 * u, 27 * u, 10 * u, 4 * u, "#448c4d");
            px(ctx, 10 * u, 28 * u, 6 * u, 2 * u, "#66b368");
            px(ctx, 23 * u, 28 * u, 9 * u, 3 * u, "#448c4d");
            px(ctx, 16 * u, 29 * u, 8 * u, 3 * u, "#55a15a");
            px(ctx, 14 * u, 22 * u, 1 * u, 6 * u, "#387042");
            px(ctx, (13 + sway) * u, 19 * u, 3 * u, 4 * u, "#f099b0");
            px(ctx, 21 * u, 21 * u, 2 * u, 8 * u, "#387042");
            px(ctx, (16 + sway) * u, 17 * u, 12 * u, 5 * u, "#e884a0");
            px(ctx, (18 + sway) * u, 14 * u, 8 * u, 6 * u, "#f7aec2");
            px(ctx, (20 + sway) * u, 12 * u, 4 * u, 5 * u, "#ffe0ea");
            px(ctx, (21 + sway) * u, 16 * u, 2 * u, 2 * u, "#f7d979");
        }

        if (Math.sin(t * 4) > 0.35) {
            px(ctx, 11 * u, 10 * u, 1.5 * u, 1.5 * u, "#fff6c2");
            px(ctx, 28 * u, 12 * u, 1.5 * u, 1.5 * u, "#fff6c2");
        }
        ctx.restore();
    }

    // ==========================================
    // ANIMATED BOX BREATHING RENDERER (4-4-4-4 SQUARE)
    // ==========================================
    const boxCanvas = document.getElementById("zen-box-canvas");
    const boxCtx = boxCanvas ? boxCanvas.getContext("2d") : null;
    const boxPhaseEl = document.getElementById("zen-box-phase");
    const boxCountEl = document.getElementById("zen-box-count");

    function renderBoxBreathing(nowMs) {
        if (!boxCtx || timer.practice !== "breathing") return;
        const w = boxCanvas.width;
        const h = boxCanvas.height;
        const cs = getComputedStyle(document.documentElement);
        const accent = cs.getPropertyValue("--accent").trim() || "#5f7a6a";
        const borderCol = cs.getPropertyValue("--border").trim() || "#4d6156";
        const surf2 = cs.getPropertyValue("--surface-2").trim() || "#dce3d9";

        boxCtx.clearRect(0, 0, w, h);

        const pad = 26;
        const side = w - pad * 2;
        const x0 = pad, y0 = pad, x1 = pad + side, y1 = pad + side;

        // Outer track square
        boxCtx.strokeStyle = surf2;
        boxCtx.lineWidth = 8;
        boxCtx.strokeRect(x0, y0, side, side);

        // Corner anchors
        boxCtx.fillStyle = borderCol;
        [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(([cx, cy]) => {
            boxCtx.fillRect(cx - 4, cy - 4, 8, 8);
        });

        let phaseIdx = 0;
        let phaseFrac = 0;
        let lungFill = 0.25;
        let dotX = x0, dotY = y0;

        if (timer.running) {
            const elapsedSec = Math.max(0, (nowMs - (timer.breathBaseMs || nowMs)) / 1000);
            const cycleSec = elapsedSec % 16;
            phaseIdx = Math.floor(cycleSec / 4); // 0:Inhale, 1:Hold, 2:Exhale, 3:Hold
            phaseFrac = (cycleSec % 4) / 4;

            if (phaseIdx !== lastBreathPhaseIdx) {
                lastBreathPhaseIdx = phaseIdx;
                if (phaseIdx === 0) playZenTone("inhale");
                else if (phaseIdx === 2) playZenTone("exhale");
                else playZenTone("hold");
            }

            const countNum = Math.min(4, Math.floor(cycleSec % 4) + 1);
            const names = ["INHALE", "HOLD", "EXHALE", "HOLD"];
            if (boxPhaseEl) boxPhaseEl.textContent = names[phaseIdx];
            if (boxCountEl) boxCountEl.textContent = String(countNum);

            if (phaseIdx === 0) {
                dotX = x0 + side * phaseFrac;
                dotY = y0;
                lungFill = 0.22 + phaseFrac * 0.64;
            } else if (phaseIdx === 1) {
                dotX = x1;
                dotY = y0 + side * phaseFrac;
                lungFill = 0.86;
            } else if (phaseIdx === 2) {
                dotX = x1 - side * phaseFrac;
                dotY = y1;
                lungFill = 0.86 - phaseFrac * 0.64;
            } else {
                dotX = x0;
                dotY = y1 - side * phaseFrac;
                lungFill = 0.22;
            }

            // Active progress perimeter trace
            boxCtx.strokeStyle = accent;
            boxCtx.lineWidth = 8;
            boxCtx.lineCap = "square";
            boxCtx.beginPath();
            boxCtx.moveTo(x0, y0);
            if (phaseIdx === 0) {
                boxCtx.lineTo(dotX, dotY);
            } else if (phaseIdx === 1) {
                boxCtx.lineTo(x1, y0);
                boxCtx.lineTo(dotX, dotY);
            } else if (phaseIdx === 2) {
                boxCtx.lineTo(x1, y0);
                boxCtx.lineTo(x1, y1);
                boxCtx.lineTo(dotX, dotY);
            } else {
                boxCtx.lineTo(x1, y0);
                boxCtx.lineTo(x1, y1);
                boxCtx.lineTo(x0, y1);
                boxCtx.lineTo(dotX, dotY);
            }
            boxCtx.stroke();
        } else {
            lastBreathPhaseIdx = -1;
            if (boxPhaseEl) boxPhaseEl.textContent = timer.started ? "PAUSED" : "READY";
            if (boxCountEl) boxCountEl.textContent = "4";
        }

        // Expanding/contracting calm inner square
        const innerSide = (side - 26) * lungFill;
        const ix = (w - innerSide) / 2;
        const iy = (h - innerSide) / 2;
        boxCtx.save();
        boxCtx.globalAlpha = 0.20;
        boxCtx.fillStyle = accent;
        boxCtx.fillRect(ix, iy, innerSide, innerSide);
        boxCtx.globalAlpha = 0.65;
        boxCtx.strokeStyle = accent;
        boxCtx.lineWidth = 2;
        boxCtx.strokeRect(ix, iy, innerSide, innerSide);
        boxCtx.restore();

        // Moving tracer bead on the box perimeter
        if (timer.running) {
            boxCtx.fillStyle = accent;
            boxCtx.beginPath();
            boxCtx.arc(dotX, dotY, 8.5, 0, Math.PI * 2);
            boxCtx.fill();
            boxCtx.fillStyle = "#ffffff";
            boxCtx.beginPath();
            boxCtx.arc(dotX, dotY, 3.2, 0, Math.PI * 2);
            boxCtx.fill();
        }
    }

    // Live Animation Loop
    const treeCanvas = document.getElementById("zen-tree-canvas");
    const treeCtx = treeCanvas.getContext("2d");

    function renderZenFrame(ts) {
        const t = ts / 1000;
        const frac = getProgressFraction();
        const isWitherPreview = Date.now() < lastPreviewWitherUntil && !timer.started;
        const stageIdx = timer.started ? getStageFromProgress(frac) : 0;

        treeCtx.clearRect(0, 0, treeCanvas.width, treeCanvas.height);
        drawPixelTree(treeCtx, zen.selectedPlant, stageIdx, t, isWitherPreview, treeCanvas.width);
        renderBoxBreathing(Date.now());
        requestAnimationFrame(renderZenFrame);
    }
    requestAnimationFrame(renderZenFrame);

    // ==========================================
    // TIMER CONTROLS & ZEN GARDEN LOGGING
    // ==========================================
    function startOrToggleZen() {
        // Prevent dual-timer conflict if Animated Study Timer is actively running
        if (!timer.running && window.FocusFlowEngine && typeof window.FocusFlowEngine.isRunning === "function" && window.FocusFlowEngine.isRunning()) {
            showBanner("STUDY TIMER ACTIVE", "Pause your Animated Study Timer first so both clocks don't run at once.");
            return;
        }

        if (!timer.started) {
            timer.started = true;
            timer.running = true;
            timer.remainingSec = timer.durationMins * 60;
            timer.endTime = Date.now() + timer.remainingSec * 1000;
            timer.breathBaseMs = Date.now();
            lastBreathPhaseIdx = -1;
            playZenTone("start");
        } else if (timer.running) {
            timer.remainingSec = getRemainingSec();
            timer.running = false;
            timer.endTime = null;
            playZenTone("click");
        } else {
            timer.running = true;
            timer.endTime = Date.now() + getRemainingSec() * 1000;
            timer.breathBaseMs = Date.now();
            lastBreathPhaseIdx = -1;
            playZenTone("click");
        }

        saveTimer();
        renderDialUI();
        renderSpeciesStrip();
    }

    function completeZenSession() {
        const mins = timer.durationMins;
        const plantId = zen.selectedPlant;
        const tag = timer.practice;
        const plantObj = PLANTS.find((p) => p.id === plantId) || PLANTS[0];
        const tagLabel = tag === "breathing" ? "Box Breathing" : "Meditation";

        timer.running = false;
        timer.started = false;
        timer.endTime = null;
        timer.remainingSec = timer.durationMins * 60;
        lastBreathPhaseIdx = -1;
        saveTimer();

        zen.trees.unshift({
            id: Date.now(),
            plantId,
            tag,
            date: dateKey(),
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            minutes: mins,
            status: "bloomed",
            stage: 3
        });
        zen.counts[plantId] = (Number(zen.counts[plantId]) || 0) + 1;
        saveZen();

        playZenTone("bloom");
        showBanner("ZEN BLOOMED", `${plantObj.fullName} (${mins}m • ${tagLabel}) planted in your Zen Garden.`);
        renderAll();
    }

    function giveUpZen() {
        if (!confirm("Leave this Zen session early? Your growing plant will wither in today's Zen Garden.")) return;
        const plantObj = PLANTS.find((p) => p.id === zen.selectedPlant) || PLANTS[0];
        const tagLabel = timer.practice === "breathing" ? "Box Breathing" : "Meditation";

        zen.trees.unshift({
            id: Date.now(),
            plantId: zen.selectedPlant,
            tag: timer.practice,
            date: dateKey(),
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            minutes: 0,
            status: "withered",
            stage: 0
        });
        lastPreviewWitherUntil = Date.now() + 3200;
        saveZen();

        timer.running = false;
        timer.started = false;
        timer.endTime = null;
        timer.remainingSec = timer.durationMins * 60;
        lastBreathPhaseIdx = -1;
        saveTimer();

        playZenTone("wither");
        showBanner("PLANT WITHERED", `Ended ${tagLabel} early. A dry twig was placed in today's Zen Garden.`);
        renderAll();
    }

    // ==========================================
    // UI RENDERERS
    // ==========================================
    function renderDialUI() {
        const frac = getProgressFraction();
        const stageIdx = timer.started ? getStageFromProgress(frac) : 0;

        const ringEl = document.getElementById("zen-ring-fill");
        if (ringEl) ringEl.style.strokeDashoffset = String((RING_CIRC * (1 - frac)).toFixed(2));

        const stagePill = document.getElementById("zen-stage-pill");
        if (stagePill) stagePill.textContent = `Stage ${stageIdx + 1} • ${STAGE_NAMES[stageIdx]}`;

        const rem = timer.started ? getRemainingSec() : timer.durationMins * 60;
        const clockEl = document.getElementById("zen-clock-display");
        if (clockEl) clockEl.textContent = `${pad2(Math.floor(rem / 60))}:${pad2(rem % 60)}`;

        const subEl = document.getElementById("zen-session-sub");
        if (subEl) {
            subEl.textContent = timer.practice === "breathing"
                ? "Follow the 4-4-4-4 box rhythm as your plant blooms."
                : "Sit comfortably, soften your focus, and let your seed bloom.";
        }

        const visualStage = document.getElementById("zen-visual-stage");
        const boxPanel = document.getElementById("zen-box-panel");
        const isBreathing = timer.practice === "breathing";
        boxPanel?.classList.toggle("hidden", !isBreathing);
        visualStage?.classList.toggle("has-box", isBreathing);

        document.querySelectorAll(".zen-practice-btn").forEach((b) => {
            const act = b.getAttribute("data-practice") === timer.practice;
            b.classList.toggle("active", act);
            b.setAttribute("aria-selected", String(act));
            b.disabled = timer.started;
        });

        const soundBtn = document.getElementById("zen-sound-toggle");
        if (soundBtn) soundBtn.textContent = zen.chimesOn ? "Chimes: ON" : "Chimes: OFF";

        document.getElementById("zen-duration-controls")?.classList.toggle("hidden", timer.started);
        document.querySelectorAll(".zen-dur-btn").forEach((b) => {
            b.classList.toggle("active", parseInt(b.getAttribute("data-mins"), 10) === timer.durationMins);
        });
        const slider = document.getElementById("zen-dur-slider");
        if (slider) slider.value = String(timer.durationMins);

        const primaryBtn = document.getElementById("btn-zen-primary");
        if (primaryBtn) {
            if (!timer.started) primaryBtn.textContent = isBreathing ? "Begin Breathing" : "Begin & Plant";
            else primaryBtn.textContent = timer.running ? "Pause" : "Resume";
        }
        document.getElementById("btn-zen-giveup")?.classList.toggle("hidden", !timer.started);
    }

    function renderSpeciesStrip() {
        const strip = document.getElementById("zen-species-strip");
        if (!strip) return;
        strip.innerHTML = "";
        PLANTS.forEach((p) => {
            const count = Number(zen.counts[p.id]) || 0;
            const isSel = zen.selectedPlant === p.id;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `gd-species-tile ${isSel ? "active" : ""}`;
            btn.disabled = timer.started;
            btn.setAttribute("role", "radio");
            btn.setAttribute("aria-checked", String(isSel));
            btn.innerHTML = `
                <span class="gd-species-dot" style="background:${p.swatch}"></span>
                <span class="gd-species-name">${p.name}</span>
                <span class="gd-species-count">×${count}</span>
            `;
            btn.addEventListener("click", () => {
                if (timer.started || zen.selectedPlant === p.id) return;
                playZenTone("click");
                zen.selectedPlant = p.id;
                saveZen();
                renderSpeciesStrip();
            });
            strip.appendChild(btn);
        });
    }

    function renderArticle() {
        const idx = ((activeArticleIdx % DAILY_ARTICLES.length) + DAILY_ARTICLES.length) % DAILY_ARTICLES.length;
        const art = DAILY_ARTICLES[idx];
        const isToday = idx === todayArticleIdx;

        document.getElementById("zen-article-day").textContent = isToday ? `TODAY • DAY ${idx + 1}` : `DAY ${idx + 1}`;
        document.getElementById("zen-article-tag").textContent = art.tag;
        document.getElementById("zen-article-title").textContent = art.title;
        document.getElementById("zen-article-readtime").textContent = "1 min read";
        document.getElementById("zen-article-body").innerHTML = art.body.map((p) => `<p>${p}</p>`).join("");
        document.getElementById("zen-article-takeaway").textContent = `“${art.takeaway}”`;
    }

    function filterZenTrees() {
        const today = dateKey();
        let list = zen.trees;

        if (zen.plotRange === "today") {
            list = list.filter((tr) => tr.date === today);
        } else if (zen.plotRange === "week") {
            const valid = new Set();
            for (let i = 0; i < 7; i++) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                valid.add(dateKey(d));
            }
            list = list.filter((tr) => valid.has(tr.date));
        } else {
            list = list.slice(0, 48);
        }

        if (zen.plotTag !== "all") {
            list = list.filter((tr) => tr.tag === zen.plotTag);
        }
        return list;
    }

    function renderZenGardenPlot() {
        const grid = document.getElementById("zen-meadow-grid");
        const sumEl = document.getElementById("zen-plot-summary");
        const minsEl = document.getElementById("zen-plot-mins");
        const inspEl = document.getElementById("zen-tree-inspector");
        if (!grid) return;

        document.querySelectorAll("#zen-plot-ranges .todo-mini-filter").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-plot-range") === zen.plotRange);
        });
        document.querySelectorAll("#zen-plot-tags .todo-mini-filter").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-plot-tag") === zen.plotTag);
        });

        const list = filterZenTrees();
        const bloomed = list.filter((x) => x.status !== "withered").length;
        const withered = list.filter((x) => x.status === "withered").length;
        const totalMins = list.reduce((s, x) => s + (Number(x.minutes) || 0), 0);
        const rangeWord = zen.plotRange === "today" ? "today" : (zen.plotRange === "week" ? "this week" : "all time");

        if (sumEl) {
            sumEl.textContent = `${bloomed} bloomed${withered > 0 ? ` • ${withered} withered` : ""} (${rangeWord})`;
        }
        if (minsEl) minsEl.textContent = `${totalMins}m calm`;

        if (!list.length) {
            grid.innerHTML = `<div class="gd-meadow-empty">Complete a Meditation or Box Breathing session to populate your Zen Garden.</div>`;
            return;
        }

        grid.innerHTML = "";
        list.forEach((tr) => {
            const tagShort = tr.tag === "breathing" ? "BOX" : "MED";
            const cell = document.createElement("button");
            cell.type = "button";
            cell.className = `gd-plot-cell zen-plot-cell ${tr.status === "withered" ? "is-withered" : ""}`;

            const mini = document.createElement("canvas");
            mini.width = 64;
            mini.height = 64;
            mini.className = "gd-plot-sprite";
            drawPixelTree(mini.getContext("2d"), tr.plantId, tr.stage ?? 3, 0.5, tr.status === "withered", 64);

            const badge = document.createElement("span");
            badge.className = `zen-cell-tag tag-${tr.tag || "meditation"}`;
            badge.textContent = tagShort;

            cell.appendChild(mini);
            cell.appendChild(badge);

            cell.addEventListener("click", () => {
                playZenTone("click");
                const pObj = PLANTS.find((p) => p.id === tr.plantId) || PLANTS[0];
                const fullTag = tr.tag === "breathing" ? "Box Breathing" : "Meditation";
                if (inspEl) {
                    inspEl.textContent = tr.status === "withered"
                        ? `Withered ${pObj.name} [${fullTag}] • ${tr.date} ${tr.time || ""}`
                        : `${pObj.fullName} [${fullTag} • ${tr.minutes}m] • ${tr.date} ${tr.time || ""}`;
                }
            });
            grid.appendChild(cell);
        });
    }

    function renderAll() {
        renderDialUI();
        renderSpeciesStrip();
        renderArticle();
        renderZenGardenPlot();
    }

    // ==========================================
    // EVENT WIRING & TICK LOOP
    // ==========================================
    document.querySelectorAll(".zen-practice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (timer.started) return;
            playZenTone("click");
            timer.practice = btn.getAttribute("data-practice") === "breathing" ? "breathing" : "meditation";
            saveTimer();
            renderDialUI();
        });
    });

    document.getElementById("zen-sound-toggle")?.addEventListener("click", () => {
        zen.chimesOn = !zen.chimesOn;
        saveZen();
        if (zen.chimesOn) playZenTone("click");
        renderDialUI();
    });

    document.querySelectorAll(".zen-dur-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (timer.started) return;
            playZenTone("click");
            timer.durationMins = parseInt(btn.getAttribute("data-mins"), 10) || 10;
            timer.remainingSec = timer.durationMins * 60;
            saveTimer();
            renderDialUI();
        });
    });

    document.getElementById("zen-dur-slider")?.addEventListener("input", (e) => {
        if (timer.started) return;
        timer.durationMins = Math.min(60, Math.max(3, parseInt(e.target.value, 10) || 10));
        timer.remainingSec = timer.durationMins * 60;
        saveTimer();
        renderDialUI();
    });

    document.getElementById("btn-zen-primary")?.addEventListener("click", startOrToggleZen);
    document.getElementById("btn-zen-giveup")?.addEventListener("click", giveUpZen);

    document.querySelectorAll("#zen-plot-ranges .todo-mini-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            playZenTone("click");
            zen.plotRange = btn.getAttribute("data-plot-range") || "today";
            saveZen();
            renderZenGardenPlot();
        });
    });

    document.querySelectorAll("#zen-plot-tags .todo-mini-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            playZenTone("click");
            zen.plotTag = btn.getAttribute("data-plot-tag") || "all";
            saveZen();
            renderZenGardenPlot();
        });
    });

    document.getElementById("btn-article-prev")?.addEventListener("click", () => {
        playZenTone("click");
        activeArticleIdx = (activeArticleIdx - 1 + DAILY_ARTICLES.length) % DAILY_ARTICLES.length;
        renderArticle();
    });
    document.getElementById("btn-article-next")?.addEventListener("click", () => {
        playZenTone("click");
        activeArticleIdx = (activeArticleIdx + 1) % DAILY_ARTICLES.length;
        renderArticle();
    });
    document.getElementById("btn-article-today")?.addEventListener("click", () => {
        playZenTone("click");
        activeArticleIdx = todayArticleIdx;
        renderArticle();
    });

    document.getElementById("btn-zen-banner-close")?.addEventListener("click", () => {
        document.getElementById("zen-banner")?.classList.add("hidden");
    });

    // Live 500ms tick loop
    setInterval(() => {
        if (timer.running && timer.endTime && Date.now() >= timer.endTime) {
            completeZenSession();
            return;
        }
        if (timer.running) renderDialUI();
    }, 500);

    if (timer.running && timer.endTime && Date.now() >= timer.endTime) {
        completeZenSession();
    }

    renderAll();
})();
