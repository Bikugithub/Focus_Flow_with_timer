// ==========================================
// FOCUSFLOW INTERACTIVE BIKU WALKTHROUGH & FLOATING BOT (guide.js)
// 2-Step Floating Biku ("Need help?" -> Semi-Transparent Frosted Manual)
// One-by-One Spring Animations • Theme-Highlighted Keywords • Tactile UI Sounds
// Self-Contained Styles • Desktop Mode Tap Fix • guideboyface.png + Fallback
// ==========================================
(function () {
    if (window.FocusFlowGuide) return;

    const CHAPTERS = [
        {
            id: "welcome",
            num: "01",
            tab: "Welcome",
            title: "Hello! I'm Biku.",
            speech: "Welcome to FocusFlow! Let's walk through why staying focused feels hard — and how one calm, offline app fixes it.",
            points: [
                {
                    head: "The Problem: App-Hopping",
                    html: "Jumping between <mark class='biku-hl'>4 or 5 apps</mark> for a timer, to-do list, habits, and sleep sounds breaks your focus before you even start."
                },
                {
                    head: "The Problem: Phone Distractions",
                    html: "Boring timers make it easy to scroll your phone, lose an hour, and feel <mark class='biku-hl'>streak guilt</mark> whenever you take a rest day."
                },
                {
                    head: "The Solution: All-in-One Calm Space",
                    html: "FocusFlow combines <mark class='biku-hl'>living study worlds</mark>, tasks, daily habits, breathing, <mark class='biku-hl'>20 sleep sounds</mark>, and charts — 100% offline &amp; ad-free."
                },
                {
                    head: "I Stay With You Everywhere",
                    html: "Tap my floating face on any page, then press <mark class='biku-hl'>Need help?</mark> for a quick, calm walkthrough of that exact screen."
                }
            ]
        },
        {
            id: "timer",
            num: "02",
            tab: "Timer",
            title: "Animated Timer",
            speech: "Your daily study launchpad. Pick a mode, tag your subject, and step into a calm living world.",
            points: [
                {
                    head: "Today's Total &amp; Daily Goal",
                    html: "The top hero clock adds up every minute you earn today. Tap <mark class='biku-hl'>4h</mark>, <mark class='biku-hl'>6h</mark>, <mark class='biku-hl'>8h</mark>, or <mark class='biku-hl'>Edit</mark> to set your personal daily target."
                },
                {
                    head: "Pomodoro or Focus Flow",
                    html: "Pick <mark class='biku-hl'>Pomodoro</mark> for timed focus + breaks, or <mark class='biku-hl'>Focus Flow</mark> for an open stopwatch that saves whenever you hit Finish."
                },
                {
                    head: "3 Living 2-Hour Worlds",
                    html: "Enter <mark class='biku-hl'>Lone Boy</mark>, <mark class='biku-hl'>Pixel Express</mark>, or <mark class='biku-hl'>Skyline Observatory</mark>. The sky and ambient sound evolve automatically every 2 hours."
                },
                {
                    head: "Fold Bar &amp; Floating Pill",
                    html: "Tap <mark class='biku-hl'>Fold</mark> inside the stage to hide clutter. Switch to another page while running and a <mark class='biku-hl'>draggable pill</mark> keeps your clock visible."
                }
            ]
        },
        {
            id: "todo",
            num: "03",
            tab: "To-Do &amp; Habit",
            title: "To-Do &amp; Daily Habits",
            speech: "Keep today's one-time tasks clear on the left and your long-term daily promises on the right.",
            points: [
                {
                    head: "Clean Daily Checklist",
                    html: "Add tasks with a <mark class='biku-hl'>subject tag</mark> and short note. Checking one off celebrates and glides it to the bottom so unfinished work stays on top."
                },
                {
                    head: "Quick Swipes &amp; Focus ▶",
                    html: "<mark class='biku-hl'>Swipe right</mark> to finish, <mark class='biku-hl'>swipe left</mark> to delete (with Undo), or tap <mark class='biku-hl'>Focus ▶</mark> to launch any task straight into the timer."
                },
                {
                    head: "Color Flames &amp; Dot Sheets",
                    html: "Tap <mark class='biku-hl'>✓</mark> each day to light your habit flame and fill its dot grid. Tap <mark class='biku-hl'>✎</mark> anytime to rename or change its color without losing your streak."
                },
                {
                    head: "Perfect Day Streak &amp; 10 Stages",
                    html: "Finish all habits in a day to grow your <mark class='biku-hl'>Perfect Day Streak</mark> across 10 milestones — from <mark class='biku-hl'>7 days</mark> all the way to <mark class='biku-hl'>365 days</mark>."
                }
            ]
        },
        {
            id: "zen",
            num: "04",
            tab: "Zen Mode",
            title: "Zen Mode (Calm &amp; Sleep)",
            speech: "Rest is part of focus. Breathe slowly, grow calm trees, read a short reflection, or mix sleep sounds at night.",
            points: [
                {
                    head: "Meditation &amp; Zen Garden",
                    html: "Pick <mark class='biku-hl'>3m–60m</mark>, choose 1 of 5 plants, and pick from <mark class='biku-hl'>10 warm tones</mark>. Finishing blooms your tree into your Zen Garden."
                },
                {
                    head: "3D Flip Box Breathing",
                    html: "Pick <mark class='biku-hl'>5× to 20×</mark> breathing boxes (4s Inhale, 4s Hold, 4s Exhale, 4s Hold). Tap the glowing card to <mark class='biku-hl'>flip 180°</mark> and peek at your growing plant."
                },
                {
                    head: "20 Warm Sleep Sounds",
                    html: "Open <mark class='biku-hl'>Sleep Sounds</mark> at bedtime. Layer multiple tiles (rain, brown noise, ocean, thunder), <mark class='biku-hl'>Save Mix</mark>, and set a gentle 30s fade-out timer."
                },
                {
                    head: "Today's Inspiring Read",
                    html: "Every morning unlocks one fresh, practical reflection (<mark class='biku-hl'>Day 1 to 62</mark>) — kept completely separate from your study Analytics."
                }
            ]
        },
        {
            id: "analytics",
            num: "05",
            tab: "Analytics",
            title: "Analytics &amp; Calendars",
            speech: "Clear, honest proof of your consistency — with streak protection when you take a planned rest day.",
            points: [
                {
                    head: "7-Day KPI Summary",
                    html: "See your live <mark class='biku-hl'>Current Streak</mark> alongside Total Focus Time, Sessions Done, and 7-Day Average right at the top."
                },
                {
                    head: "Monday-First 5-Shade Heatmap",
                    html: "Each day box shows your study time shaded from <mark class='biku-hl'>light (0–2h)</mark> to <mark class='biku-hl'>deep (8h+)</mark>. Tap any past or current date to inspect it."
                },
                {
                    head: "Day Off (✈️) Streak Saver",
                    html: "Taking a planned break? Select today or a past day and tap <mark class='biku-hl'>✈️ Mark Day Off</mark> so your streak stays safe guilt-free."
                },
                {
                    head: "Subject Mix &amp; 12-Month Jump",
                    html: "Check your full-width <mark class='biku-hl'>Subject Mix</mark> bar, delete accidental logs with <mark class='biku-hl'>✕</mark>, or tap any past month in Yearly Overview to jump straight to it."
                }
            ]
        },
        {
            id: "report",
            num: "06",
            tab: "Reports",
            title: "Animated Video Reports",
            speech: "Turn weeks and months of quiet study into an animated visual story you can replay or save.",
            points: [
                {
                    head: "Weekly, Monthly &amp; Yearly",
                    html: "Switch tabs and use the arrows to revisit any past period — <mark class='biku-hl'>future periods</mark> stay locked automatically."
                },
                {
                    head: "Scenes &amp; Gentle Music",
                    html: "Pick your favorite <mark class='biku-hl'>animated scene</mark> and calm soundtrack to match the mood of your study recap."
                },
                {
                    head: "Preview Sample Anytime",
                    html: "Just starting out? Tap <mark class='biku-hl'>Preview Sample</mark> to watch a complete 9-slide animated recap right away."
                },
                {
                    head: "Download &amp; Keep",
                    html: "Tap <mark class='biku-hl'>Download Video</mark> to record and save your animated study recap straight to your device."
                }
            ]
        },
        {
            id: "settings",
            num: "07",
            tab: "Settings",
            title: "Settings &amp; Cloud Sync",
            speech: "Shape FocusFlow around your daily rhythm, switch dual-tone themes, and sync across devices.",
            points: [
                {
                    head: "Custom Timers &amp; Chimes",
                    html: "Set exact <mark class='biku-hl'>Focus</mark>, <mark class='biku-hl'>Short Break</mark>, and <mark class='biku-hl'>Long Break</mark> minutes, your daily target, auto-start, and test gentle chimes."
                },
                {
                    head: "4 Dual-Tone Retro Themes",
                    html: "Tap the <mark class='biku-hl'>palette icon</mark> in the top bar anytime to switch between Sage &amp; Clay, Paper &amp; Cobalt, Charcoal &amp; Amber, and Harbor &amp; Mint."
                },
                {
                    head: "Cross-Device Cloud Sync",
                    html: "Sign in inside Settings to sync your <mark class='biku-hl'>sessions, To-Do, Habits, Day Off dates &amp; Zen Garden</mark> across phone and PC."
                },
                {
                    head: "Install Offline App",
                    html: "Tap <mark class='biku-hl'>Install App</mark> to add FocusFlow to your home screen. Everything saves locally first so it works without internet."
                }
            ]
        }
    ];

    // ==========================================
    // SELF-CONTAINED STYLES (IMMUNE TO STALE style.css CACHE)
    // ==========================================
    function injectBikuStyles() {
        if (document.getElementById("biku-self-styles")) return;
        const css = `
            body.stage-open .biku-float-wrap { display: none !important; }

            /* Floating Wrapper (Draggable Face + Smart Directional "Need help?" Bubble) */
            .biku-float-wrap {
                position: fixed;
                z-index: 9450;
                display: flex;
                align-items: center;
                gap: 8px;
                touch-action: none;
                user-select: none;
                -webkit-user-select: none;
            }
            .biku-float-wrap.is-side-left { flex-direction: row; }
            .biku-float-wrap.is-side-right { flex-direction: row-reverse; }

            .biku-float-btn {
                position: relative;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 3px;
                background: transparent;
                border: none;
                padding: 0;
                cursor: grab;
                touch-action: none;
                animation: bikuGentleBob 3.4s ease-in-out infinite;
                transition: transform 0.16s cubic-bezier(0.22, 1.4, 0.36, 1);
            }
            .biku-float-wrap.is-dragging .biku-float-btn {
                cursor: grabbing;
                animation: none;
                transform: scale(1.07);
            }
            .biku-float-wrap.is-prompt-open .biku-float-btn {
                animation: none;
                transform: scale(1.05);
            }
            @keyframes bikuGentleBob {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-4px); }
            }

            .biku-face-ring {
                width: 56px;
                height: 56px;
                border-radius: 50%;
                background: #ffffff;
                border: 3px solid var(--biku-border, var(--accent));
                outline: 2px solid var(--biku-outer, var(--ink, var(--border)));
                box-shadow: 0 0 0 3px var(--biku-glow, var(--accent-soft)), 0 6px 16px rgba(0, 0, 0, 0.24);
                overflow: hidden;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            .biku-face-ring.is-sm {
                width: 46px;
                height: 46px;
                border-width: 2.5px;
            }
            .biku-face-img {
                width: 100%;
                height: 100%;
                max-width: 100%;
                max-height: 100%;
                object-fit: cover;
                object-position: center 20%;
                display: block;
                pointer-events: none;
            }
            .biku-face-img.is-fallback-full {
                object-position: 48% 10%;
                transform-origin: 48% 12%;
                transform: scale(2.45);
            }

            .biku-float-badge {
                font-family: "Silkscreen", monospace;
                font-size: 0.48rem;
                letter-spacing: 0.6px;
                padding: 2px 7px;
                border-radius: 5px;
                background: var(--biku-border, var(--accent));
                color: var(--accent-text, #fff);
                border: 1.5px solid var(--biku-outer, var(--ink, var(--border)));
                box-shadow: var(--shadow-ctrl);
                line-height: 1.1;
            }

            /* Step 1: "Need help?" Speech Bubble */
            .biku-prompt-bubble {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 8px 13px;
                border-radius: 12px;
                background: var(--popover-solid, var(--surface));
                color: var(--text);
                border: 2px solid var(--biku-border, var(--accent));
                outline: 1.5px solid var(--biku-outer, var(--border));
                box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28);
                font-family: "Silkscreen", monospace;
                font-size: 0.66rem;
                white-space: nowrap;
                cursor: pointer;
                transform-origin: center;
                animation: bikuBubblePop 0.28s cubic-bezier(0.22, 1.45, 0.36, 1) both;
            }
            .biku-prompt-bubble:hover {
                background: var(--accent);
                color: var(--accent-text, #fff);
            }
            .biku-prompt-dot {
                width: 7px;
                height: 7px;
                border-radius: 50%;
                background: var(--accent);
                animation: bikuPulseDot 1.4s ease-in-out infinite;
            }
            .biku-prompt-bubble:hover .biku-prompt-dot { background: var(--accent-text, #fff); }
            @keyframes bikuBubblePop {
                0%   { opacity: 0; transform: scale(0.72) translateY(4px); }
                100% { opacity: 1; transform: scale(1) translateY(0); }
            }
            @keyframes bikuPulseDot {
                0%, 100% { transform: scale(0.9); opacity: 0.7; }
                50%      { transform: scale(1.25); opacity: 1; }
            }

            /* Step 2: Semi-Transparent Frosted Overlay */
            .biku-frosted-backdrop {
                position: fixed;
                inset: 0;
                z-index: 10100;
                background: rgba(12, 16, 22, 0.56);
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 14px;
                animation: bikuFadeIn 0.24s ease-out both;
            }
            @keyframes bikuFadeIn {
                from { opacity: 0; }
                to   { opacity: 1; }
            }

            .biku-modal-shell {
                width: 100%;
                max-width: 640px;
                max-height: 90vh;
                overflow-y: auto;
                animation: bikuSheetUp 0.32s cubic-bezier(0.22, 1.15, 0.36, 1) both;
            }
            @keyframes bikuSheetUp {
                0%   { opacity: 0; transform: translateY(18px) scale(0.96); }
                100% { opacity: 1; transform: translateY(0) scale(1); }
            }

            /* Stage Card (Frosted Glass in Overlay, Crisp Card in Welcome Page) */
            .biku-stage-frame {
                position: relative;
                overflow: hidden;
                background: color-mix(in srgb, var(--surface) 88%, transparent);
                border: 2.5px solid var(--biku-border, var(--accent));
                outline: 2px solid var(--biku-outer, var(--border));
                border-radius: 14px;
                padding: 16px;
                box-shadow: 0 14px 36px rgba(0, 0, 0, 0.34);
                display: flex;
                flex-direction: column;
                gap: 12px;
            }
            .biku-stage-frame.is-embedded {
                background: var(--surface);
                box-shadow: var(--shadow-card);
            }

            .biku-wipe-layer {
                position: absolute;
                inset: 0;
                z-index: 20;
                pointer-events: none;
                opacity: 0;
                background: repeating-linear-gradient(
                    135deg,
                    var(--biku-border, var(--accent)) 0 18px,
                    var(--surface-2) 18px 36px
                );
                transform: translateX(-110%);
            }
            .biku-wipe-layer.is-wiping {
                animation: bikuPixelWipe 0.36s steps(10, end) forwards;
            }
            @keyframes bikuPixelWipe {
                0%   { opacity: 0.92; transform: translateX(-105%); }
                45%  { opacity: 0.96; transform: translateX(0%); }
                100% { opacity: 0;    transform: translateX(105%); }
            }

            .biku-stage-top {
                display: flex;
                flex-wrap: wrap;
                justify-content: space-between;
                align-items: center;
                gap: 8px;
            }
            .biku-head-id {
                display: inline-flex;
                align-items: center;
                gap: 10px;
                min-width: 0;
            }
            .biku-head-titles {
                display: flex;
                flex-direction: column;
                gap: 2px;
                min-width: 0;
            }
            .biku-chap-pill {
                font-family: "Silkscreen", monospace;
                font-size: 0.56rem;
                padding: 2px 8px;
                border-radius: 5px;
                background: var(--biku-border, var(--accent));
                color: var(--accent-text, #fff);
                border: 1.5px solid var(--biku-outer, var(--border));
                width: fit-content;
            }
            .biku-chapter-title {
                font-family: "Silkscreen", monospace;
                font-size: clamp(0.9rem, 2.8vw, 1.12rem);
                color: var(--text);
                line-height: 1.25;
            }

            .biku-top-controls {
                display: inline-flex;
                align-items: center;
                gap: 6px;
            }
            .biku-showall-btn.is-on,
            .biku-sfx-btn.is-muted {
                background: var(--accent);
                color: var(--accent-text, #fff);
                border-color: var(--accent);
            }

            .biku-chap-tabs {
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
                padding-bottom: 9px;
                border-bottom: 1.5px dashed var(--border);
            }

            .biku-speech-line {
                background: color-mix(in srgb, var(--surface-2) 86%, transparent);
                border: 1.5px solid var(--biku-border, var(--accent));
                border-radius: 10px;
                padding: 10px 12px;
                font-size: 0.78rem;
                color: var(--text);
                line-height: 1.55;
            }

            /* Embedded Welcome Layout (Cards + Full-Body Biku Portrait) */
            .biku-welcome-grid {
                display: grid;
                grid-template-columns: 1fr;
                gap: 14px;
                align-items: start;
            }
            @media (min-width: 680px) {
                .biku-welcome-grid {
                    grid-template-columns: 1.55fr 0.72fr;
                    align-items: end;
                }
            }
            .biku-portrait-col {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 6px;
            }
            .biku-portrait-frame {
                width: 100%;
                max-width: 195px;
                background: #ffffff;
                border: 3.5px solid var(--biku-border, var(--accent));
                outline: 2.5px solid var(--biku-outer, var(--border));
                border-radius: 12px;
                padding: 8px 8px 4px;
                box-shadow: 0 0 0 4px var(--biku-glow, var(--accent-soft)), var(--shadow-card);
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .biku-portrait-frame.is-nodding {
                animation: bikuNod 0.36s cubic-bezier(0.22, 1.38, 0.36, 1);
            }
            @keyframes bikuNod {
                0%   { transform: translateY(0) scale(1); }
                45%  { transform: translateY(-5px) scale(1.03); }
                100% { transform: translateY(0) scale(1); }
            }
            .biku-full-img {
                width: 100%;
                max-height: 235px;
                object-fit: contain;
                display: block;
            }
            @media (max-width: 679px) {
                .biku-portrait-frame { max-width: 140px; }
                .biku-full-img { max-height: 165px; }
            }
            .biku-name-tag {
                font-family: "Silkscreen", monospace;
                font-size: 0.54rem;
                padding: 2px 9px;
                border-radius: 6px;
                background: var(--surface-2);
                color: var(--accent);
                border: 1.5px solid var(--biku-border, var(--accent));
            }

            /* Animated One-by-One Bullet Cards */
            .biku-points-list {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            .biku-point-card {
                display: grid;
                grid-template-columns: auto 1fr;
                align-items: start;
                gap: 10px;
                background: color-mix(in srgb, var(--surface-2) 92%, transparent);
                border: 1.5px solid var(--border);
                border-left: 4px solid var(--biku-border, var(--accent));
                border-radius: 9px;
                padding: 10px 12px;
                box-shadow: var(--shadow-ctrl);
            }
            .biku-point-card.is-new {
                animation: bikuPointSpring 0.42s cubic-bezier(0.22, 1.25, 0.36, 1) both;
            }
            .biku-point-card.is-stagger {
                animation: bikuPointSpring 0.36s cubic-bezier(0.22, 1.15, 0.36, 1) both;
                animation-delay: calc(var(--pt-i, 0) * 65ms);
            }
            @keyframes bikuPointSpring {
                0%   { opacity: 0; transform: translateY(14px) scale(0.96); box-shadow: 0 0 0 4px var(--biku-glow, var(--accent-soft)); }
                70%  { opacity: 1; transform: translateY(-2px) scale(1.005); }
                100% { opacity: 1; transform: translateY(0) scale(1); box-shadow: var(--shadow-ctrl); }
            }

            .biku-point-num {
                font-family: "Silkscreen", monospace;
                width: 24px;
                height: 24px;
                border-radius: 6px;
                background: var(--accent);
                color: var(--accent-text, #fff);
                border: 1.5px solid var(--biku-outer, var(--border));
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.66rem;
                flex-shrink: 0;
            }
            .biku-point-copy {
                display: flex;
                flex-direction: column;
                gap: 3px;
                min-width: 0;
            }
            .biku-point-copy strong {
                font-size: 0.8rem;
                color: var(--text);
                line-height: 1.3;
            }
            .biku-point-copy p {
                font-size: 0.75rem;
                color: var(--muted);
                line-height: 1.55;
            }
            .biku-hl {
                background: var(--accent-soft);
                color: var(--accent);
                border-bottom: 1.5px solid var(--accent);
                padding: 0 4px;
                border-radius: 4px;
                font-weight: 700;
            }

            /* Step Dots + Footer Controls */
            .biku-step-dots {
                display: inline-flex;
                align-items: center;
                gap: 6px;
            }
            .biku-sdot {
                width: 8px;
                height: 8px;
                border-radius: 3px;
                background: var(--surface-2);
                border: 1.5px solid var(--border);
                transition: transform 0.2s ease, background-color 0.2s ease;
            }
            .biku-sdot.is-filled {
                background: var(--accent);
                border-color: var(--accent);
                transform: scale(1.1);
            }

            .biku-stage-footer {
                display: flex;
                flex-direction: column;
                gap: 8px;
                padding-top: 9px;
                border-top: 1.5px dashed var(--border);
            }
            .biku-progress-meta {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 8px;
                flex-wrap: wrap;
            }
            .biku-progress-pct {
                font-family: "Silkscreen", monospace;
                font-size: 0.62rem;
                color: var(--accent);
            }
            .biku-progress-track {
                width: 100%;
                height: 7px;
                border-radius: 4px;
                background: var(--surface-2);
                border: 1.5px solid var(--border);
                overflow: hidden;
            }
            .biku-progress-fill {
                height: 100%;
                background: var(--accent);
                transition: width 0.34s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .biku-nav-row {
                display: flex;
                flex-wrap: wrap;
                justify-content: space-between;
                align-items: center;
                gap: 8px;
                margin-top: 2px;
            }
            .biku-nav-left {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                flex-wrap: wrap;
            }
            .biku-next-btn {
                height: 38px !important;
                padding: 0 16px !important;
                font-size: 0.78rem !important;
            }

            @media (prefers-reduced-motion: reduce) {
                .biku-float-btn, .biku-prompt-bubble, .biku-frosted-backdrop,
                .biku-modal-shell, .biku-point-card, .biku-wipe-layer, .biku-portrait-frame {
                    animation: none !important;
                    transition: none !important;
                }
            }
        `;
        const styleEl = document.createElement("style");
        styleEl.id = "biku-self-styles";
        styleEl.textContent = css;
        document.head.appendChild(styleEl);
    }

    // ==========================================
    // WARM TACTILE WEB AUDIO UI SOUNDS (ZERO ROBOTIC BUZZ)
    // ==========================================
    let sfxCtx = null;
    let sfxLP = null;
    let bikuMuted = localStorage.getItem("ff_biku_muted") === "1";

    function isSfxAllowed() {
        if (bikuMuted) return false;
        if (typeof settings !== "undefined" && settings && settings.sound === false) return false;
        try {
            const raw = localStorage.getItem("ff_settings");
            if (raw && JSON.parse(raw).sound === false) return false;
        } catch (e) {}
        return true;
    }

    function getSfxAudio() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!sfxCtx) {
            try { sfxCtx = new AC({ latencyHint: "interactive" }); } catch (e) { sfxCtx = new AC(); }
            sfxLP = sfxCtx.createBiquadFilter();
            sfxLP.type = "lowpass";
            sfxLP.frequency.value = 3200;
            sfxLP.Q.value = 0.6;
            sfxLP.connect(sfxCtx.destination);
        }
        if (sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
        return { ctx: sfxCtx, out: sfxLP };
    }

    function playBikuSfx(kind, stepNum) {
        if (!isSfxAllowed()) return;
        const audio = getSfxAudio();
        if (!audio) return;
        const { ctx, out } = audio;
        const now = ctx.currentTime;

        function tone(fStart, fEnd, off, dur, peak) {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(fStart, now + off);
            if (fEnd && fEnd !== fStart) {
                osc.frequency.exponentialRampToValueAtTime(fEnd, now + off + dur);
            }
            g.gain.setValueAtTime(0.0001, now + off);
            g.gain.exponentialRampToValueAtTime(peak || 0.10, now + off + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, now + off + dur);
            osc.connect(g);
            g.connect(out);
            osc.start(now + off);
            osc.stop(now + off + dur + 0.03);
        }

        if (kind === "bubble") {
            tone(420, 560, 0, 0.075, 0.09);
            tone(620, 740, 0.055, 0.085, 0.08);
        } else if (kind === "open") {
            tone(392, 392, 0, 0.16, 0.08);
            tone(523.25, 523.25, 0.06, 0.22, 0.09);
            tone(659.25, 659.25, 0.12, 0.28, 0.075);
        } else if (kind === "next") {
            const pitches = [440, 493.88, 554.37, 659.25];
            const f = pitches[Math.min(3, Math.max(0, (stepNum || 1) - 1))];
            tone(f, f * 1.06, 0, 0.08, 0.095);
        } else if (kind === "back") {
            tone(460, 350, 0, 0.075, 0.08);
        } else if (kind === "chapter") {
            tone(330, 440, 0, 0.11, 0.08);
            tone(523.25, 587.33, 0.08, 0.14, 0.075);
        } else if (kind === "toggle") {
            tone(540, 620, 0, 0.055, 0.075);
        } else if (kind === "close") {
            tone(420, 260, 0, 0.10, 0.075);
        } else if (kind === "done") {
            tone(523.25, 523.25, 0, 0.22, 0.09);
            tone(659.25, 659.25, 0.08, 0.26, 0.09);
            tone(783.99, 783.99, 0.16, 0.36, 0.10);
        }
    }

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

    // Wire automatic fallback from guideboyface.png -> face-zoomed guide-boy.png
    function bindFaceFallback(imgEl) {
        if (!imgEl) return;
        imgEl.addEventListener("error", function onErr() {
            imgEl.removeEventListener("error", onErr);
            imgEl.src = "guide-boy.png";
            imgEl.classList.add("is-fallback-full");
        });
    }

    // ==========================================
    // REUSABLE 7-CHAPTER ANIMATED STAGE
    // ==========================================
    function createRetroStage(container, options) {
        const isEmbedded = Boolean(options && options.embedded);
        const onClose = (options && options.onClose) || null;

        let chapterIdx = 0;
        let revealedCount = 1;
        let showAllMode = false;

        function setChapter(idx, withWipe) {
            const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
            const runUpdate = () => {
                chapterIdx = clamped;
                revealedCount = showAllMode ? CHAPTERS[chapterIdx].points.length : 1;
                render(showAllMode ? "stagger" : "single");
            };

            if (withWipe) {
                playBikuSfx("chapter");
                const wipe = container.querySelector(".biku-wipe-layer");
                if (wipe) {
                    wipe.classList.remove("is-wiping");
                    void wipe.offsetWidth;
                    wipe.classList.add("is-wiping");
                    setTimeout(runUpdate, 150);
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
                playBikuSfx("next", revealedCount);
                render("single");
            } else if (chapterIdx < CHAPTERS.length - 1) {
                setChapter(chapterIdx + 1, true);
            } else {
                playBikuSfx("done");
                if (onClose) {
                    setTimeout(onClose, 180);
                } else {
                    try { localStorage.setItem("ff_welcome_seen", "1"); } catch (e) {}
                    setTimeout(() => { window.location.href = "index.html"; }, 180);
                }
            }
        }

        function handlePrev() {
            if (revealedCount > 1 && !showAllMode) {
                revealedCount--;
                playBikuSfx("back");
                render("none");
            } else if (chapterIdx > 0) {
                playBikuSfx("back");
                chapterIdx--;
                revealedCount = CHAPTERS[chapterIdx].points.length;
                render("none");
            }
        }

        function render(animMode) {
            const ch = CHAPTERS[chapterIdx];
            const pct = computeProgressPct();
            const isLastChapter = chapterIdx === CHAPTERS.length - 1;
            const isLastPoint = revealedCount >= ch.points.length;

            let nextLabel = `Next (${revealedCount}/${ch.points.length}) →`;
            if (isLastPoint && !isLastChapter) nextLabel = `Next: ${CHAPTERS[chapterIdx + 1].tab} →`;
            else if (isLastPoint && isLastChapter) nextLabel = isEmbedded ? "Start FocusFlow →" : "Got It ✓";

            const pointsHTML = ch.points.slice(0, revealedCount).map((pt, idx) => {
                let cls = "biku-point-card";
                if (animMode === "single" && idx === revealedCount - 1) cls += " is-new";
                else if (animMode === "stagger") cls += " is-stagger";
                return `
                    <div class="${cls}" style="--pt-i:${idx}">
                        <span class="biku-point-num">${idx + 1}</span>
                        <div class="biku-point-copy">
                            <strong>${pt.head}</strong>
                            <p>${pt.html}</p>
                        </div>
                    </div>
                `;
            }).join("");

            const stepDotsHTML = ch.points.map((_, i) =>
                `<span class="biku-sdot ${i < revealedCount ? "is-filled" : ""}"></span>`
            ).join("");

            const bodyHTML = isEmbedded
                ? `
                    <div class="biku-welcome-grid">
                        <div class="biku-points-list">${pointsHTML}</div>
                        <div class="biku-portrait-col">
                            <div class="biku-portrait-frame ${animMode === "single" ? "is-nodding" : ""}">
                                <img src="guide-boy.png" alt="Biku, your FocusFlow guide" class="biku-full-img">
                            </div>
                            <span class="biku-name-tag">BIKU • GUIDE</span>
                        </div>
                    </div>
                `
                : `<div class="biku-points-list">${pointsHTML}</div>`;

            container.innerHTML = `
                <div class="biku-stage-frame ${isEmbedded ? "is-embedded" : ""}">
                    <div class="biku-wipe-layer" aria-hidden="true"></div>

                    <div class="biku-stage-top">
                        <div class="biku-head-id">
                            <span class="biku-face-ring is-sm">
                                <img src="guideboyface.png" alt="Biku" class="biku-face-img biku-head-face">
                            </span>
                            <div class="biku-head-titles">
                                <span class="biku-chap-pill">CHAPTER ${ch.num} / 0${CHAPTERS.length}</span>
                                <h2 class="biku-chapter-title">${ch.title}</h2>
                            </div>
                        </div>

                        <div class="biku-top-controls">
                            <button type="button" class="icon-btn-sm biku-sfx-btn ${bikuMuted ? "is-muted" : ""}" title="${bikuMuted ? "Unmute guide sounds" : "Mute guide sounds"}" aria-label="Toggle guide sound">
                                ${bikuMuted ? "🔇" : "🔊"}
                            </button>
                            <button type="button" class="btn-mini biku-showall-btn ${showAllMode ? "is-on" : ""}">
                                ${showAllMode ? "1-by-1" : "Show All"}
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

                    <div class="biku-speech-line">${ch.speech}</div>

                    ${bodyHTML}

                    <div class="biku-stage-footer">
                        <div class="biku-progress-meta">
                            <div class="biku-step-dots" aria-label="Points revealed">${stepDotsHTML}</div>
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

            bindFaceFallback(container.querySelector(".biku-head-face"));

            container.querySelectorAll("[data-chap-idx]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const target = parseInt(btn.getAttribute("data-chap-idx"), 10);
                    if (!isNaN(target) && target !== chapterIdx) setChapter(target, true);
                });
            });

            container.querySelector(".biku-sfx-btn")?.addEventListener("click", () => {
                bikuMuted = !bikuMuted;
                try { localStorage.setItem("ff_biku_muted", bikuMuted ? "1" : "0"); } catch (e) {}
                if (!bikuMuted) playBikuSfx("toggle");
                render("none");
            });

            container.querySelector(".biku-showall-btn")?.addEventListener("click", () => {
                playBikuSfx("toggle");
                showAllMode = !showAllMode;
                revealedCount = showAllMode ? CHAPTERS[chapterIdx].points.length : 1;
                render(showAllMode ? "stagger" : "single");
            });

            container.querySelector(".biku-prev-btn")?.addEventListener("click", handlePrev);
            container.querySelector(".biku-next-btn")?.addEventListener("click", handleNext);
            container.querySelector(".biku-close-btn")?.addEventListener("click", () => {
                playBikuSfx("close");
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
            next: handleNext,
            prev: handlePrev,
            render
        };
    }

    // ==========================================
    // SEMI-TRANSPARENT FROSTED GUIDE OVERLAY
    // ==========================================
    let modalBackdrop = null;
    let modalStage = null;

    function ensureModal() {
        if (modalBackdrop) return;
        modalBackdrop = document.createElement("div");
        modalBackdrop.id = "biku-guide-modal";
        modalBackdrop.className = "biku-frosted-backdrop hidden";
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
            if (e.target === modalBackdrop) {
                playBikuSfx("close");
                closeGuide();
            }
        });
    }

    function openGuide(pageId) {
        ensureModal();
        playBikuSfx("open");
        modalStage.jumpToId(pageId || detectPageId());
        modalBackdrop.classList.remove("hidden");
    }

    function closeGuide() {
        if (modalBackdrop) modalBackdrop.classList.add("hidden");
    }

    // ==========================================
    // 2-STEP FLOATING BIKU (TAP -> "Need help?" -> FROSTED OVERLAY)
    // ==========================================
    function mountFloatingBiku() {
        if (detectPageId() === "welcome") return;
        if (document.getElementById("biku-float-wrap")) return;

        const wrap = document.createElement("div");
        wrap.id = "biku-float-wrap";
        wrap.className = "biku-float-wrap is-side-right";
        wrap.innerHTML = `
            <button type="button" id="biku-float-btn" class="biku-float-btn" title="Tap Biku for help" aria-label="Tap Biku for help">
                <span class="biku-face-ring">
                    <img src="guideboyface.png" alt="Biku" class="biku-face-img" id="biku-float-face-img">
                </span>
                <span class="biku-float-badge">BIKU</span>
            </button>
            <button type="button" id="biku-prompt-bubble" class="biku-prompt-bubble hidden">
                <span class="biku-prompt-dot" aria-hidden="true"></span>
                <span>Need help?</span>
            </button>
        `;
        document.body.appendChild(wrap);

        const faceBtn = document.getElementById("biku-float-btn");
        const promptBtn = document.getElementById("biku-prompt-bubble");
        bindFaceFallback(document.getElementById("biku-float-face-img"));

        let promptOpen = false;
        let promptAutoTimer = null;

        function setPromptOpen(open) {
            promptOpen = Boolean(open);
            promptBtn.classList.toggle("hidden", !promptOpen);
            wrap.classList.toggle("is-prompt-open", promptOpen);
            clearTimeout(promptAutoTimer);
            if (promptOpen) {
                promptAutoTimer = setTimeout(() => setPromptOpen(false), 5500);
            }
        }

        // Load side ("left"|"right") + vertical % so Mobile <-> Desktop Mode always stays cleanly anchored
        let statePos = { side: "right", yPct: 0.74 };
        try {
            const raw = JSON.parse(localStorage.getItem("ff_biku_pos_v2") || "null");
            if (raw && (raw.side === "left" || raw.side === "right") && typeof raw.yPct === "number") {
                statePos = raw;
            }
        } catch (e) {}

        function applyDockedPosition() {
            const h = faceBtn.offsetHeight || 74;
            const maxY = Math.max(76, window.innerHeight - h - 18);
            const yPx = Math.max(76, Math.min(maxY, Math.round(window.innerHeight * statePos.yPct)));
            wrap.classList.toggle("is-side-left", statePos.side === "left");
            wrap.classList.toggle("is-side-right", statePos.side === "right");
            wrap.style.top = `${yPx}px`;
            wrap.style.bottom = "auto";
            if (statePos.side === "left") {
                wrap.style.left = "12px";
                wrap.style.right = "auto";
            } else {
                wrap.style.right = "12px";
                wrap.style.left = "auto";
            }
        }

        applyDockedPosition();
        window.addEventListener("resize", applyDockedPosition);

        // Desktop-Mode-Safe Drag + Tap Detection
        let dragging = false;
        let moved = false;
        let downTime = 0;
        let startX = 0, startY = 0, origLeft = 0, origTop = 0;

        faceBtn.addEventListener("pointerdown", (e) => {
            dragging = true;
            moved = false;
            downTime = Date.now();
            startX = e.clientX;
            startY = e.clientY;
            const rect = wrap.getBoundingClientRect();
            origLeft = rect.left;
            origTop = rect.top;
            try { faceBtn.setPointerCapture(e.pointerId); } catch (err) {}
        });

        faceBtn.addEventListener("pointermove", (e) => {
            if (!dragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            // Higher threshold for Desktop Mode / zoomed viewports on phones
            const threshold = window.innerWidth >= 820 ? 20 : 12;
            if (!moved && Math.hypot(dx, dy) > threshold) {
                moved = true;
                setPromptOpen(false);
                wrap.classList.add("is-dragging");
            }
            if (moved) {
                const maxX = Math.max(10, window.innerWidth - (faceBtn.offsetWidth || 60) - 10);
                const maxY = Math.max(72, window.innerHeight - (faceBtn.offsetHeight || 74) - 14);
                const nx = Math.max(10, Math.min(maxX, origLeft + dx));
                const ny = Math.max(72, Math.min(maxY, origTop + dy));
                wrap.style.left = `${nx}px`;
                wrap.style.right = "auto";
                wrap.style.top = `${ny}px`;
            }
        });

        function finishPointer(e) {
            if (!dragging) return;
            dragging = false;
            wrap.classList.remove("is-dragging");
            try { faceBtn.releasePointerCapture(e.pointerId); } catch (err) {}

            const elapsed = Date.now() - downTime;
            const totalMove = Math.hypot(e.clientX - startX, e.clientY - startY);

            // Treat quick taps (<220ms and <28px) reliably as taps even in Desktop Mode
            if (!moved || (elapsed < 220 && totalMove < 28)) {
                applyDockedPosition();
                const nextState = !promptOpen;
                setPromptOpen(nextState);
                playBikuSfx(nextState ? "bubble" : "close");
            } else {
                const rect = wrap.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                statePos.side = centerX < window.innerWidth / 2 ? "left" : "right";
                statePos.yPct = Math.max(0.10, Math.min(0.86, rect.top / Math.max(1, window.innerHeight)));
                try { localStorage.setItem("ff_biku_pos_v2", JSON.stringify(statePos)); } catch (err) {}
                applyDockedPosition();
            }
        }

        faceBtn.addEventListener("pointerup", finishPointer);
        faceBtn.addEventListener("pointercancel", finishPointer);

        // Step 2: Tapping "Need help?" opens the semi-transparent frosted guide
        promptBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            setPromptOpen(false);
            openGuide();
        });

        // Dismiss "Need help?" if user taps anywhere outside Biku
        document.addEventListener("pointerdown", (e) => {
            if (promptOpen && !wrap.contains(e.target)) {
                setPromptOpen(false);
            }
        });
    }

    // ==========================================
    // KEYBOARD NAVIGATION FOR PC & DESKTOP MODE
    // ==========================================
    let embeddedStageRef = null;

    document.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select") return;

        const isModalOpen = modalBackdrop && !modalBackdrop.classList.contains("hidden");
        const activeStage = isModalOpen ? modalStage : embeddedStageRef;
        if (!activeStage) return;

        if (e.key === "Escape" && isModalOpen) {
            playBikuSfx("close");
            closeGuide();
        } else if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
            if (isModalOpen || e.key === "ArrowRight") {
                e.preventDefault();
                activeStage.next();
            }
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            activeStage.prev();
        }
    });

    // Boot
    injectBikuStyles();
    const welcomeMount = document.getElementById("welcome-biku-mount");
    if (welcomeMount) {
        embeddedStageRef = createRetroStage(welcomeMount, { embedded: true });
        embeddedStageRef.jumpToId("welcome");
    } else {
        mountFloatingBiku();
    }

    window.FocusFlowGuide = {
        open: openGuide,
        close: closeGuide,
        detectPageId
    };
})();
