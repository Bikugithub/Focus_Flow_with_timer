// ==========================================
// FOCUSFLOW DAILY INSPIRING READS (articles.js)
// 62 Curated 80-100 Word Reflections • Local Midnight 1 -> 62 Cycle
// Swap this single file every 2 months for a brand-new reading cycle.
// ==========================================
(function () {
    const ANCHOR_UTC = Date.UTC(2026, 11, 27); // Dec 27, 2026 = Day 1

    const ARTICLES = [
        {
            day: 1,
            tag: "FOCUS",
            title: "The Cost of Attention Residue",
            source: "Sophie Leroy • Cognitive Science",
            body: [
                "When you glance at a message or switch tasks for even ten seconds, your brain does not switch cleanly. Professor Sophie Leroy named this lag attention residue: part of your working memory stays stuck on the previous task while you try to engage the new one.",
                "Over a two-hour study block, frequent micro-checks quietly cut your reasoning speed and retention in half. Protecting one uninterrupted window lets your full cognitive bandwidth settle into a single problem, turning ordinary effort into deep, lasting comprehension."
            ],
            takeaway: "Every quick glance away taxes the next fifteen minutes of focus."
        },
        {
            day: 2,
            tag: "HABITS",
            title: "The Plateau of Latent Potential",
            source: "James Clear • Atomic Habits",
            body: [
                "Imagine an ice cube sitting in a cold room at twenty-five degrees. You warm the room to twenty-six, twenty-seven, twenty-eight, and nothing visibly changes. At thirty-two degrees, the ice finally begins to melt. All that earlier heat was not wasted; it was being stored.",
                "Daily study and discipline work identically. For weeks, your mock scores or skills may look flat while your foundation quietly strengthens beneath the surface. Most people quit right before their melting point. Stay steady long enough for stored work to show."
            ],
            takeaway: "Results are a lagging measure of the quiet work you are storing today."
        },
        {
            day: 3,
            tag: "STOICISM",
            title: "The Dichotomy of Control",
            source: "Epictetus • Enchiridion",
            body: [
                "Epictetus taught that human peace begins by drawing a sharp line between two categories: things completely within your control, and things outside it. You cannot control exam difficulty, other people's opinions, or yesterday's mistakes.",
                "You do control your preparation, your posture, your honesty with yourself, and how you spend the next thirty minutes. Anxiety flourishes when you pour energy into outcomes you cannot command. Pull that energy back into your daily actions, and your mind immediately grows lighter and steadier."
            ],
            takeaway: "Pour 100% of your energy into the inputs you own, and release the rest."
        },
        {
            day: 4,
            tag: "BREATH",
            title: "The Physiological Sigh",
            source: "Dr. Andrew Huberman • Neuroscience",
            body: [
                "When stress builds, tiny air sacs in your lungs partially collapse, raising carbon dioxide levels and keeping your nervous system on alert. Neuroscientists highlight a fast built-in reset called the physiological sigh: take two quick inhales through your nose, followed by one long, slow exhale through your mouth.",
                "The second short inhale pops those air sacs back open, and the extended exhale activates your parasympathetic brake. Just two or three cycles visibly lower heart rate and clear mental fog before an intense study session."
            ],
            takeaway: "Two inhales in, one long exhale out resets a racing nervous system."
        },
        {
            day: 5,
            tag: "PARABLE",
            title: "The Chinese Bamboo Tree",
            source: "Traditional Eastern Parable",
            body: [
                "When a farmer plants Chinese bamboo, he waters and tends the soil every day for four full years without seeing a single sprout break the ground. To any passerby, the effort looks pointless. Then, in the fifth year, the bamboo shoots up ninety feet in just six weeks.",
                "Did it grow ninety feet in six weeks, or in five years? Without those four invisible years of building a deep root network underground, it could never survive its height. Trust your root-building season."
            ],
            takeaway: "Invisible roots always precede rapid, lasting growth."
        },
        {
            day: 6,
            tag: "PSYCHOLOGY",
            title: "The Zeigarnik Effect",
            source: "Bluma Zeigarnik • Memory Research",
            body: [
                "Psychologist Bluma Zeigarnik noticed that waiters remembered unpaid orders with razor precision, yet forgot them the instant the bill was settled. Your brain holds open loops in active tension, draining mental energy until a task is finished or clearly captured.",
                "This explains why vague, unscheduled goals feel exhausting even before you begin. Write down your exact next step on your To-Do list and set a clear start time. Once your mind sees a concrete plan, the background noise quiets immediately."
            ],
            takeaway: "Capture open loops on paper so your working memory stays free to think."
        },
        {
            day: 7,
            tag: "MINDFULNESS",
            title: "The Second Arrow",
            source: "Sallatha Sutta • Mindfulness",
            body: [
                "An ancient teaching compares life's hardships to being struck by two arrows. The first arrow is the unavoidable event: a tough question, a low test score, or a sudden delay. The second arrow is optional: the hours of self-criticism, panic, and frustration we fire at ourselves afterward.",
                "Pain from the first arrow is brief and informational; suffering from the second arrow is what truly exhausts us. Next time a plan slips, pause and notice whether you are loading a second arrow."
            ],
            takeaway: "Accept the setback cleanly, and refuse to fire the second arrow."
        },
        {
            day: 8,
            tag: "HABITS",
            title: "The Two-Minute Rule",
            source: "James Clear • Behavioral Design",
            body: [
                "Procrastination rarely means you are lazy; it usually means the starting step feels too large for a tired brain. The Two-Minute Rule solves this by shrinking any intimidating habit down to a two-minute gateway.",
                "Instead of forcing yourself to study for three hours, commit only to opening your notebook and solving two problems. Once you cross the starting line, momentum naturally carries you forward. You cannot improve a session that never begins, so make beginning effortless."
            ],
            takeaway: "Master the art of showing up for two minutes; momentum handles the rest."
        },
        {
            day: 9,
            tag: "FLOW",
            title: "Finding the Flow Channel",
            source: "Mihaly Csikszentmihalyi • Flow",
            body: [
                "Psychologist Mihaly Csikszentmihalyi discovered that effortless absorption—called Flow—appears in a narrow channel between boredom and anxiety. When a task is far too easy, your attention wanders. When it is wildly beyond your current level, overwhelm kicks in.",
                "The sweet spot sits roughly four percent above your current skill: challenging enough to demand full presence, yet solvable with focused effort. Whenever you feel bored or panicked, adjust the difficulty of your next practice block to re-enter the channel."
            ],
            takeaway: "Deep engagement lives just slightly beyond your comfort zone."
        },
        {
            day: 10,
            tag: "RESILIENCE",
            title: "The Space Between Stimulus and Response",
            source: "Viktor Frankl • Man's Search for Meaning",
            body: [
                "Between stimulus and response there is a space. In that space lies our power to choose our response, and in our response lies our growth and our freedom. Psychiatrist Viktor Frankl proved this principle under unimaginable hardship.",
                "In daily life, stimuli arrive constantly—distractions, irritation, fatigue, or doubt. Most people react automatically within half a second. Training yourself to pause for one deliberate breath widens that space, turning impulsive reactions into calm, intentional choices."
            ],
            takeaway: "One deliberate breath is enough to reclaim control of your response."
        },
        {
            day: 11,
            tag: "PARABLE",
            title: "The Stonecutter's 101st Blow",
            source: "Jacob Riis • Classic Grit Story",
            body: [
                "When nothing seems to help, I go and look at a stonecutter hammering away at his rock, perhaps a hundred times without as much as a crack showing in it. Yet at the hundred and first blow, it splits cleanly in two.",
                "We know it was not that final strike alone that broke the stone, but all hundred blows that came before it. Every unglamorous revision session you complete today is weakening the rock, even when no crack is visible yet."
            ],
            takeaway: "Every steady repetition counts, especially the ones before the breakthrough."
        },
        {
            day: 12,
            tag: "LEARNING",
            title: "Active Recall Over Passive Reading",
            source: "Cognitive Psychology • Testing Effect",
            body: [
                "Rereading highlighted notes feels comfortable because familiarity tricks your brain into thinking you have mastered the material. Cognitive research calls this the illusion of competence. Real memory is forged when you close the book and force your brain to retrieve the answer from scratch.",
                "Active recall feels harder and slightly slower, which is exactly why it works. Even spending the final five minutes of every study block summarizing key points from memory dramatically outperforms an extra hour of passive reading."
            ],
            takeaway: "Struggling to recall a fact strengthens memory far more than rereading it."
        },
        {
            day: 13,
            tag: "STOICISM",
            title: "Suffering More in Imagination",
            source: "Seneca • Letters from a Stoic",
            body: [
                "Seneca observed over two thousand years ago that we suffer far more often in imagination than in reality. A restless mind rehearses worst-case scenarios, exam failures, and future regrets as if they are happening right now.",
                "Every minute spent fighting an imaginary crisis steals clarity from the real task sitting in front of you. When worry spirals, ask a grounded question: what is actually happening in this room right now, and what is the single helpful step I can take?"
            ],
            takeaway: "Deal with today's real work, not tomorrow's imagined storms."
        },
        {
            day: 14,
            tag: "CONSISTENCY",
            title: "Never Miss Twice",
            source: "Behavioral Science • Habit Recovery",
            body: [
                "Top performers do not have flawless streaks; they simply recover faster than everyone else. Missing one workout, one meditation, or one study day is an accident. Missing two in a row is the beginning of a new habit.",
                "Perfectionism whispers that once a streak breaks, the whole week is ruined. Reject that all-or-nothing trap. On chaotic days, shrink the habit to a ten-minute version just to keep the identity alive, and return at full strength tomorrow."
            ],
            takeaway: "One missed day is a blip; showing up the next day protects the habit."
        },
        {
            day: 15,
            tag: "PRODUCTIVITY",
            title: "Parkinson's Law",
            source: "Cyril Northcote Parkinson • Time Craft",
            body: [
                "Work expands to fill the time available for its completion. If you give yourself an entire open afternoon to finish one chapter, your brain naturally stretches it with slow pacing, snack breaks, and unnecessary checking.",
                "When you place a firm, realistic boundary around the same chapter—say, two clean forty-five-minute blocks—your mind strips away friction and locks onto essentials. Tight, respectful deadlines do not create panic; they create focus and free up genuine guilt-free rest afterward."
            ],
            takeaway: "Clear time boundaries sharpen focus and protect your free time."
        },
        {
            day: 16,
            tag: "MINDFULNESS",
            title: "Shoshin: Beginner's Mind",
            source: "Shunryu Suzuki • Zen Mind",
            body: [
                "In Zen tradition, Shoshin means approaching every subject with the openness and curiosity of a beginner. In the beginner's mind there are many possibilities, Suzuki wrote, but in the expert's mind there are few.",
                "When you assume you already know a chapter or a routine, your eyes skim past subtle mistakes and fresh insights. Bring genuine curiosity back to familiar basics today. Humility keeps your mind agile, observant, and far less frustrated by errors."
            ],
            takeaway: "Curiosity spots the details that overconfidence skips."
        },
        {
            day: 17,
            tag: "BREATH",
            title: "Box Breathing & The Vagus Nerve",
            source: "Autonomic Nervous System Physiology",
            body: [
                "Box breathing—four seconds in, four seconds held, four seconds out, four seconds held—is used by athletes, surgeons, and emergency responders to stay composed under pressure. The equal rhythm steadies carbon dioxide tolerance and stimulates the vagus nerve, the main highway of calm in your body.",
                "Unlike passive relaxation, the structured count gives a wandering mind an exact anchor to follow. Five quiet cycles before a difficult test or study block shift your physiology from fight-or-flight into steady alertness."
            ],
            takeaway: "A steady four-count breath turns pressure into poised alertness."
        },
        {
            day: 18,
            tag: "PARABLE",
            title: "The Jar of Rocks, Pebbles, and Sand",
            source: "Stephen Covey • Priority Framework",
            body: [
                "A teacher filled a glass jar with large rocks, then poured in pebbles, and finally sand, filling every gap. When asked the lesson, he explained: if you pour the sand in first, there is no room left for the big rocks.",
                "Your day is that jar. Small errands, messages, and low-value browsing are the sand. Your core study blocks, health, and meaningful goals are the big rocks. Place your big rocks into the morning first; the sand will always fit around them."
            ],
            takeaway: "Schedule your most important work first, or small tasks will swallow the day."
        },
        {
            day: 19,
            tag: "GRIT",
            title: "Effort Counts Twice",
            source: "Angela Duckworth • Grit",
            body: [
                "Psychologist Angela Duckworth studied top achievers across academics, music, and athletics and condensed her findings into two simple equations: talent times effort equals skill, and skill times effort equals achievement.",
                "Talent only determines how quickly you improve when you invest effort, whereas effort builds skill and then turns that skill into real-world results. Natural ability without consistency fades quietly, while steady effort compounds twice over into mastery."
            ],
            takeaway: "Talent opens the door, but consistent effort builds both skill and results."
        },
        {
            day: 20,
            tag: "KAIZEN",
            title: "The Power of 1% Daily Improvement",
            source: "Masaaki Imai • Kaizen Philosophy",
            body: [
                "Kaizen is the Japanese practice of continuous, small improvement. Most people wait for dramatic bursts of motivation to overhaul their entire routine in a single weekend—and burn out by Wednesday.",
                "Improving a process by just one percent each day looks tiny on Tuesday, yet over a year those quiet refinements multiply into a completely different level of capability. Ask a humble question tonight: what is one small friction I can smooth out before tomorrow?"
            ],
            takeaway: "Small daily refinements outlast dramatic bursts of motivation."
        },
        {
            day: 21,
            tag: "LEARNING",
            title: "Spaced Repetition Beats Cramming",
            source: "Hermann Ebbinghaus • Forgetting Curve",
            body: [
                "In 1885, Hermann Ebbinghaus mapped how rapidly human memory fades without review. Cramming five hours in a single night pushes facts into short-term memory, only for most of them to vanish within days.",
                "Revisiting the same concept across spaced intervals—day one, day three, day seven, and day twenty-one—signals your brain that the information is vital for survival. Shorter, spaced reviews require less total time while locking knowledge in for months."
            ],
            takeaway: "Brief, spaced reviews build permanent memory far better than marathon cramming."
        },
        {
            day: 22,
            tag: "REST",
            title: "The Default Mode Network",
            source: "Neuroscience of Incubation",
            body: [
                "Have you ever struggled with a tough problem at your desk, only for the solution to appear effortlessly during a walk or shower? When you step away from active concentration, your brain activates the Default Mode Network.",
                "Far from being idle, this network quietly integrates facts, repairs mental fatigue, and links distant ideas together. True rest means stepping away from screens and feeds—not scrolling. Give your brain quiet offline gaps so it can finish processing what you studied."
            ],
            takeaway: "Unplugged quiet breaks are when your brain connects what you learned."
        },
        {
            day: 23,
            tag: "STOICISM",
            title: "Amor Fati: Use Every Obstacle",
            source: "Marcus Aurelius • Meditations",
            body: [
                "Marcus Aurelius wrote that the impediment to action advances action; what stands in the way becomes the way. Rather than wishing every day were smooth and predictable, Stoics practice Amor Fati—treating setbacks as raw fuel.",
                "A tough mock exam exposes your exact weak chapter before the real day arrives. A noisy afternoon becomes practice in keeping your composure. Every inconvenience contains a hidden rep that strengthens you if you choose to use it."
            ],
            takeaway: "Treat every setback as diagnostic feedback rather than a stop sign."
        },
        {
            day: 24,
            tag: "CRAFT",
            title: "Kintsugi: The Art of Golden Repair",
            source: "Japanese Aesthetic Tradition",
            body: [
                "In Japan, Kintsugi is the craft of repairing broken pottery with lacquer dusted in powdered gold. Instead of hiding the cracks or discarding the vessel, the artisan highlights its history, making the mended piece stronger and more distinctive than before.",
                "Your preparation journey will include cracks—bad weeks, failed attempts, and moments of doubt. Those fractures do not disqualify you; repairing them with honesty and renewed discipline is what gives your character real weight."
            ],
            takeaway: "Your past setbacks do not ruin the story—they add strength to the rebuild."
        },
        {
            day: 25,
            tag: "FOCUS",
            title: "Monotasking Is a Competitive Edge",
            source: "Cal Newport • Deep Work",
            body: [
                "In a world engineered to fracture attention every thirty seconds, the simple ability to sit with one demanding task for an hour without switching has become rare and extraordinarily valuable.",
                "Multitasking is an illusion; the brain merely toggles rapidly between tracks, losing accuracy and burning glucose with every jump. Choose one clear objective, silence alerts, and stay with it until the bell rings. Depth is your quiet superpower."
            ],
            takeaway: "Do one thing at a time with full presence, and your output doubles."
        },
        {
            day: 26,
            tag: "HABITS",
            title: "Identity-Based Habits",
            source: "Behavioral Psychology",
            body: [
                "Outcome-based goals focus on what you want to win, such as clearing an exam or losing weight. Identity-based habits focus on who you are becoming: someone who studies daily, walks every morning, and keeps promises to themselves.",
                "Every completed task or habit check-in is a quiet vote for that new identity. You do not need a unanimous vote to change—just a steady majority. Cast one small, honest vote for the person you want to become today."
            ],
            takeaway: "Every small action today is a vote for the person you are becoming."
        },
        {
            day: 27,
            tag: "PARABLE",
            title: "The Two Wolves",
            source: "Classic Folk Wisdom",
            body: [
                "An elder told a young listener that a quiet battle rages inside every person between two wolves. One wolf represents doubt, envy, impatience, and self-pity. The other represents calm, courage, honesty, and steady perseverance.",
                "When the listener asked which wolf wins the fight, the elder replied simply: the one you feed. Your attention is the food. Notice what thoughts and media you nourish today, because whatever you feed grows stronger."
            ],
            takeaway: "Starve self-doubt of attention, and feed calm, practical action."
        },
        {
            day: 28,
            tag: "EXECUTION",
            title: "Eat the Frog First",
            source: "Brian Tracy • Priority Discipline",
            body: [
                "If your toughest, most important task sits untouched all morning, it casts a subtle shadow of guilt over everything else you do. Tackling that single demanding block first—before checking messages or polishing easy chores—flips the psychology of the entire day.",
                "Even forty-five focused minutes on your hardest subject early in the day creates an immediate wave of relief and self-respect. Once the hardest climb is behind you, every remaining task feels lighter."
            ],
            takeaway: "Finish your hardest block while your willpower is freshest."
        },
        {
            day: 29,
            tag: "LEARNING",
            title: "The Feynman Technique",
            source: "Richard Feynman • Nobel Physicist",
            body: [
                "Nobel laureate Richard Feynman believed that jargon often hides gaps in understanding. His test was brutally simple: try explaining a concept out loud or on a blank sheet in plain, everyday language as if teaching a twelve-year-old.",
                "Wherever you stumble, hesitate, or hide behind memorized buzzwords, you have found the exact spot that needs review. Go back to the source, clear up that single gap, and simplify again until the idea feels effortless."
            ],
            takeaway: "If you can explain an idea simply, you truly understand it."
        },
        {
            day: 30,
            tag: "MINDFULNESS",
            title: "The Monk at the River",
            source: "Zen Parable of Letting Go",
            body: [
                "Two monks helped a traveler cross a muddy river and continued walking in silence. Hours later, the younger monk burst out, criticizing the older monk for breaking their strict rule against carrying anyone.",
                "The older monk smiled gently and replied: I set the traveler down at the riverbank hours ago—why are you still carrying them? Replaying yesterday's frustration keeps a finished moment alive in your mind. Set it down at the riverbank."
            ],
            takeaway: "Leave finished mistakes at the riverbank instead of carrying them all day."
        },
        {
            day: 31,
            tag: "DECISIONS",
            title: "The 80/20 Principle",
            source: "Vilfredo Pareto • Strategic Focus",
            body: [
                "Economist Vilfredo Pareto observed that roughly eighty percent of outcomes often flow from twenty percent of causes. In exam preparation and personal growth, a small handful of high-weight topics, core fundamentals, and daily habits drive the vast majority of your results.",
                "Being busy is not the same as being effective. Pause before your next block and identify the vital twenty percent that truly moves the needle, rather than polishing low-impact details."
            ],
            takeaway: "Focus first on the vital few topics that drive most of your progress."
        },
        {
            day: 32,
            tag: "ENVIRONMENT",
            title: "Design Friction, Not Willpower",
            source: "Wendy Wood • Habit Research",
            body: [
                "People with strong discipline rarely rely on heroic willpower all day; instead, they arrange their environment so good choices have zero friction and distractions take extra effort.",
                "Place your phone in another room while studying, keep your desk clear the night before, and leave your open notebook waiting for morning. When you remove twenty seconds of friction from starting—and add twenty seconds of friction to distracting apps—consistency becomes automatic."
            ],
            takeaway: "Make good habits the easiest choice in the room and distractions inconvenient."
        },
        {
            day: 33,
            tag: "STOICISM",
            title: "Marcus Aurelius's Morning Reset",
            source: "Marcus Aurelius • Book II",
            body: [
                "Each morning before ruling an empire, Marcus Aurelius reminded himself that he would encounter delays, difficult people, and unexpected friction—and chose in advance not to let them steal his composure.",
                "Expecting mild friction ahead of time removes the shock when it arrives. When a power cut, noisy neighbor, or tough practice set shows up today, smile quietly and recognize it as part of the terrain, then keep moving calmly."
            ],
            takeaway: "Expect minor friction in advance so it never hijacks your calm."
        },
        {
            day: 34,
            tag: "SLEEP",
            title: "Sleep Is Your Memory Printer",
            source: "Matthew Walker • Why We Sleep",
            body: [
                "Studying late into the night by sacrificing sleep is like typing an important document and closing the computer without pressing Save. During deep sleep, your hippocampus transfers freshly studied facts into long-term cortical storage.",
                "Sleep deprivation also impairs emotional regulation, making small setbacks feel overwhelming the next morning. Protecting seven to eight consistent hours of rest is not stepping back from ambition—it is locking in every hour you worked."
            ],
            takeaway: "Consistent sleep is the save button for everything you studied today."
        },
        {
            day: 35,
            tag: "CLARITY",
            title: "The Rule of Three",
            source: "J.D. Meier • Daily Planning",
            body: [
                "Long checklists of fifteen items create false ambition in the morning and unnecessary guilt by evening. The Rule of Three cuts through noise: before your day begins, choose just three meaningful outcomes that will make today a genuine win.",
                "Everything else is a bonus. Completing three focused priorities builds real confidence and clean momentum, whereas partially touching twelve scattered tasks leaves you tired with nothing finished."
            ],
            takeaway: "Win your top three priorities today; treat everything else as a bonus."
        },
        {
            day: 36,
            tag: "GROWTH",
            title: "Embrace Desirable Difficulty",
            source: "Robert Bjork • Learning Science",
            body: [
                "Psychologist Robert Bjork coined the term desirable difficulty to explain why easy study sessions rarely stick. Mixing problem types, testing yourself under timed conditions, and working slightly before you feel ready all feel uncomfortable in the moment.",
                "Yet that exact friction signals your neural pathways to rewire more deeply. When a practice set feels challenging, do not interpret the strain as failure—interpret it as your brain actively upgrading."
            ],
            takeaway: "Mental strain during practice is the exact signal of real learning."
        },
        {
            day: 37,
            tag: "CALM",
            title: "Name It to Tame It",
            source: "Dr. Dan Siegel • Affect Labeling",
            body: [
                "Brain imaging studies show that simply putting an accurate word to a heavy emotion—saying silently, 'I am feeling anxious' or 'I am feeling impatient'—measurably calms the amygdala and brings the rational prefrontal cortex back online.",
                "Unnamed stress feels like an inescapable fog; named stress becomes a temporary weather pattern you can observe. Next time restlessness hits mid-session, label it in three calm words and return gently to your page."
            ],
            takeaway: "Naming a tough emotion out loud immediately shrinks its grip."
        },
        {
            day: 38,
            tag: "DISCIPLINE",
            title: "Don't Break the Chain",
            source: "Jerry Seinfeld • Consistency Method",
            body: [
                "Asked how to become a better writer, comedian Jerry Seinfeld recommended hanging a big wall calendar and drawing a bold mark for every single day you complete your craft. After a few days, a visual chain appears.",
                "Your only job from then on is simple: do not break the chain. Visual dot sheets and streaks work because they turn distant, abstract goals into one unmistakable, winnable promise right in front of you today."
            ],
            takeaway: "Protect today's link; the chain will carry you to the finish."
        },
        {
            day: 39,
            tag: "MOVEMENT",
            title: "Walking Clears Mental Static",
            source: "Stanford Creativity & Walking Study",
            body: [
                "Researchers at Stanford found that a simple brisk walk boosts creative problem-solving by roughly sixty percent compared to staying seated. Rhythmic walking increases blood flow to the brain while letting your gaze relax onto the distant horizon.",
                "Whenever you feel stuck re-reading the same paragraph three times, forcing yourself to stare harder rarely helps. Take a ten-minute walk without headphones, let your mind breathe, and return with fresh eyes."
            ],
            takeaway: "A brisk ten-minute walk solves problems that staring at a desk cannot."
        },
        {
            day: 40,
            tag: "PARABLE",
            title: "The Cracked Water Pot",
            source: "Traditional Indian Parable",
            body: [
                "A water bearer carried two pots on a pole; one was flawless, while the other had a small crack that leaked half its water along the path. Ashamed of its flaw, the cracked pot apologized for wasting the bearer's effort.",
                "The bearer pointed to the wildflowers blooming brilliantly along only that side of the trail. He had planted flower seeds there knowing the leak would water them daily. Even your imperfect seasons are quietly nourishing unseen growth."
            ],
            takeaway: "Imperfect effort still waters good things along the way."
        },
        {
            day: 41,
            tag: "MINDSET",
            title: "The Growth Mindset Word: Yet",
            source: "Carol Dweck • Stanford Psychology",
            body: [
                "Saying 'I am bad at quantitative puzzles' closes the door and turns a temporary skill gap into a permanent label. Adding a single three-letter word—'I have not mastered this yet'—completely alters how your brain responds to mistakes.",
                "Professor Carol Dweck showed that students who frame difficulty as an unfinished stage rather than a fixed trait persist longer and bounce back faster from low scores. Keep 'yet' in your vocabulary."
            ],
            takeaway: "Replace 'I can't do this' with 'I haven't mastered this yet.'"
        },
        {
            day: 42,
            tag: "MINDFULNESS",
            title: "The Sky and the Weather",
            source: "Contemplative Awareness",
            body: [
                "Your thoughts, moods, and sudden waves of doubt are like weather—bright sun one hour, heavy clouds the next. Your underlying awareness is the vast blue sky behind them. Storms can roll across the sky, yet they never damage or permanently stain it.",
                "During meditation, you do not have to chase away every passing cloud. Simply sit as the sky, watch thoughts drift by without grabbing them, and notice how naturally they dissolve on their own."
            ],
            takeaway: "You are the calm sky, not the temporary storm passing through."
        },
        {
            day: 43,
            tag: "FOCUS",
            title: "Protect Your Shutdown Ritual",
            source: "Cal Newport • Deep Rest",
            body: [
                "Many dedicated learners carry vague guilt all evening because they never formally end their workday. Half-resting while mentally worrying about unfinished chapters gives you neither good study nor real recovery.",
                "Create a crisp two-minute shutdown ritual: review tomorrow's top three tasks, close your books, and declare today complete. Giving your brain an official off-switch restores deep motivation and fresh clarity for the next morning."
            ],
            takeaway: "Close your study day cleanly so your rest is truly restorative."
        },
        {
            day: 44,
            tag: "STOICISM",
            title: "Practice Voluntary Simplicity",
            source: "Musonius Rufus • Stoic Ethics",
            body: [
                "Modern life constantly invents new desires, shiny apps, and complicated routines that promise effortless results. Yet the sharpest thinkers throughout history prized simplicity: one solid desk, one clear plan, and fewer, better commitments.",
                "Complexity is often a polite disguise for avoidance. Trim away one unnecessary distraction, subscription, or comparison today. The less noise you have to manage, the more power you can channel into what genuinely matters."
            ],
            takeaway: "Trim the noise until only your highest-value work remains."
        },
        {
            day: 45,
            tag: "PSYCHOLOGY",
            title: "Implementation Intentions",
            source: "Peter Gollwitzer • Goal Science",
            body: [
                "Vague intentions like 'I will revise more this week' fail over seventy percent of the time because they leave the decision to your future mood. Psychologist Peter Gollwitzer proved that simple If-Then plans double or triple follow-through.",
                "Write it concretely: 'At 6:30 AM at my desk, I will complete one timed mock set.' When the cue arrives, you no longer negotiate with yourself—the pre-made decision simply executes."
            ],
            takeaway: "Decide when and where you will act before the moment arrives."
        },
        {
            day: 46,
            tag: "ENERGY",
            title: "Ultradian Rhythms",
            source: "Nathaniel Kleitman • Chronobiology",
            body: [
                "Human energy does not run in a flat straight line; it pulses in roughly ninety-minute biological cycles called ultradian rhythms. Pushing straight through for four hours without pausing forces your brain into diminishing returns and careless errors.",
                "Working intensely for forty-five to ninety minutes, then taking a genuine ten-minute screen-free break to stretch, hydrate, or breathe, rides your body's natural wave instead of fighting against it."
            ],
            takeaway: "Ride ninety-minute focus waves followed by clean, screen-free recovery."
        },
        {
            day: 47,
            tag: "CHARACTER",
            title: "Keep Small Promises to Yourself",
            source: "Self-Efficacy Research",
            body: [
                "Self-confidence is not built by repeating grand affirmations in the mirror; it is built quietly through a track record of kept promises. Every time you set a twenty-five-minute timer and honor it until zero, you prove to yourself that your word means something.",
                "Never set giant promises you plan to break by noon. Set modest, honest commitments and honor them completely. Over weeks, that quiet integrity turns into unshakable self-trust."
            ],
            takeaway: "Unshakable confidence grows from keeping small daily promises to yourself."
        },
        {
            day: 48,
            tag: "PARABLE",
            title: "The Pound of Clay",
            source: "Art & Mastery Lesson",
            body: [
                "A pottery teacher split his class in two. Group A was graded solely on producing one single perfect pot; Group B was graded purely on total weight of pots made. At semester's end, the highest-quality pots came overwhelmingly from Group B.",
                "While Group A sat frozen theorizing about perfection, Group B made mistakes, learned from every imperfect attempt, and rapidly refined their hands. Quantity of honest practice is the fastest road to quality."
            ],
            takeaway: "Consistent imperfect reps teach more than endless planning for perfection."
        },
        {
            day: 49,
            tag: "CALM",
            title: "Soften Your Gaze",
            source: "Visual-Autonomic Connection",
            body: [
                "When you stare tightly at a phone screen or textbook for hours, your eyes stay locked in narrow foveal vision, which subtly keeps your nervous system wired in alert mode.",
                "Widening your gaze to take in the edges of the room—or looking out a window at the distant sky for sixty seconds—switches on panoramic vision, immediately signaling safety to your brain. Rest your eyes wide between heavy study blocks."
            ],
            takeaway: "Looking toward the horizon for one minute relaxes both eyes and mind."
        },
        {
            day: 50,
            tag: "WISDOM",
            title: "Compare Downward for Gratitude, Inward for Growth",
            source: "Positive Psychology",
            body: [
                "Scrolling through curated highlights of other people's wins triggers a quiet sense of inadequacy, even when you are making genuine progress. You see their polished finish line while living inside your messy middle.",
                "Measure your growth strictly against who you were six months ago. Notice the discipline you have built, the books you have finished, and the skills you are sharpening. Your timeline belongs only to you."
            ],
            takeaway: "Measure progress against your past self, never someone else's highlight reel."
        },
        {
            day: 51,
            tag: "FOCUS",
            title: "The Five-Second Launch",
            source: "Action Activation Principle",
            body: [
                "Your brain is wired to protect you from discomfort. Whenever you feel a brief spark to begin a task, you have roughly five seconds before your mind invents a polite excuse to delay it.",
                "Count down silently—five, four, three, two, one—and physically move: sit down, open the page, or press Start. Moving your body first interrupts hesitation and shifts you straight into execution mode."
            ],
            takeaway: "Act within five seconds of an impulse before hesitation talks you out of it."
        },
        {
            day: 52,
            tag: "LEARNING",
            title: "Review Your Mistakes Like Gold",
            source: "Deliberate Practice • Anders Ericsson",
            body: [
                "Most learners feel embarrassed by wrong answers on practice tests, so they glance away and move on quickly. Top performers do the opposite: they keep a dedicated mistake log and study every error with curiosity.",
                "Questions you already answer correctly only confirm what you know; questions you miss hand you an exact map of where your next score jump lives. Treat every mistake as free tuition."
            ],
            takeaway: "Every error you analyze today prevents ten errors on exam day."
        },
        {
            day: 53,
            tag: "BREATH",
            title: "The Anchor of Exhalation",
            source: "Mindful Breathing Practice",
            body: [
                "When thoughts scatter during meditation, trying to force silence only creates more tension. Instead, gently place your full attention on the physical sensation of the exhale leaving your nose and your chest softening.",
                "You do not need to control the next ten minutes—only this single out-breath. Each time your mind wanders off to plans or memories, notice it kindly and return to the next exhale. That gentle return is the entire art."
            ],
            takeaway: "You only ever need to stay present for one breath at a time."
        },
        {
            day: 54,
            tag: "CONSISTENCY",
            title: "Fall in Love with Boring Days",
            source: "Mastery Mindset",
            body: [
                "Anyone can work hard on the first excited Monday of a new month or right after watching an inspiring video. What separates dreamers from finishers is how they handle ordinary, slightly dull Thursdays.",
                "Real excellence is mostly quiet repetition performed when nobody is watching and nothing feels dramatic. Learn to find quiet pride in showing up on plain days—that is where every meaningful breakthrough is forged."
            ],
            takeaway: "Ordinary days handled with quiet discipline build extraordinary years."
        },
        {
            day: 55,
            tag: "STOICISM",
            title: "Memento Mori: Value This Hour",
            source: "Seneca • On the Shortness of Life",
            body: [
                "Seneca reminded readers that life is long enough if we invest it well, yet feels painfully brief when leaked away in mindless scrolling and endless postponement.",
                "Remembering that our time is finite is not meant to create fear—it is meant to spark gratitude and clarity. Treat the next focused hour as something precious. Spend it on work, learning, or rest that you will be proud to look back on tonight."
            ],
            takeaway: "Spend this hour intentionally, because it will not come around twice."
        },
        {
            day: 56,
            tag: "GRATITUDE",
            title: "The Three Good Things Practice",
            source: "Martin Seligman • Positive Psychology",
            body: [
                "The human brain evolved a negativity bias to spot threats, which means ten small wins can be overshadowed by one minor annoyance. Psychologist Martin Seligman showed that naming three specific things that went well each evening measurably lifts mood and resilience.",
                "They do not need to be grand milestones—a focused morning block, a peaceful walk, or a good conversation all count. Training your mind to notice progress fuels long-term stamina."
            ],
            takeaway: "Spotting three small wins tonight builds fresh energy for tomorrow."
        },
        {
            day: 57,
            tag: "PARABLE",
            title: "Sharpen the Saw",
            source: "Abraham Lincoln • Renewal Principle",
            body: [
                "A woodcutter sawed furiously for hours while his blade grew duller and his progress slowed to a crawl. When a passerby suggested stopping for five minutes to sharpen the saw, he replied he was too busy cutting.",
                "Pushing forward while exhausted, scattered, or stressed mimics that dull blade. Ten minutes of Zen breathing, a solid meal, or organizing your desk sharpens your mind so the next hour cuts twice as cleanly."
            ],
            takeaway: "Pausing to sharpen your mind saves hours of dull, frantic effort."
        },
        {
            day: 58,
            tag: "DISCIPLINE",
            title: "Subtract Before You Add",
            source: "Essentialism • Greg McKeown",
            body: [
                "When goals feel stalled, our instinct is to pile on another book, another playlist, or another ambitious rule. Often, real momentum appears the moment you subtract.",
                "Cut one distracting habit, narrow your study sources down to two trusted references, and clear your desk down to one open page. Fewer, better resources studied deeply always outperform twenty half-read resources."
            ],
            takeaway: "Master two great resources completely instead of skimming twenty."
        },
        {
            day: 59,
            tag: "MINDFULNESS",
            title: "Non-Striving in Rest",
            source: "Jon Kabat-Zinn • Mindfulness",
            body: [
                "Driven people often turn even meditation into another performance exam, grading themselves on whether their mind stayed completely blank. Jon Kabat-Zinn calls the antidote non-striving: sitting simply to be present, with nothing to fix or prove.",
                "Paradoxically, the moment you stop wrestling your thoughts into submission, your nervous system softens on its own. Let your Zen session be a sanctuary where you do not have to chase anything."
            ],
            takeaway: "In Zen mode, simply showing up and breathing is already a complete success."
        },
        {
            day: 60,
            tag: "RESILIENCE",
            title: "Zoom Out to Ten Thousand Feet",
            source: "Perspective Shifting",
            body: [
                "When you are inches away from a tough week, a single bad test or delayed plan fills your entire field of vision. Practice zooming out: ask whether this specific rough day will still matter one year from now.",
                "From ten thousand feet, temporary dips shrink into tiny ripples on a long upward climb. Zoom out to regain calm perspective, then zoom right back in to take the next steady step."
            ],
            takeaway: "One rough afternoon is a tiny ripple inside a much bigger journey."
        },
        {
            day: 61,
            tag: "PURPOSE",
            title: "Write a Note to Your Future Self",
            source: "Hal Hershfield • Future-Self Research",
            body: [
                "Psychologist Hal Hershfield discovered that when people picture their future self vividly, they naturally make healthier, more disciplined choices today instead of trading tomorrow's peace for five minutes of distraction.",
                "Picture yourself six months from today feeling calm, prepared, and proud of the consistency you built. Every focused block and daily habit you complete right now is a direct gift handed forward to that person."
            ],
            takeaway: "Today's discipline is the greatest gift you can send your future self."
        },
        {
            day: 62,
            tag: "RENEWAL",
            title: "Completion and the Next Cycle",
            source: "FocusFlow • Full-Cycle Reflection",
            body: [
                "Reaching the end of a sixty-two-day cycle is proof that steady, quiet attention adds up to real transformation. Take a moment today to look back at your logs, your dot sheets, and the calm trees growing in your Zen Garden.",
                "Mastery is not a single finish line you cross once; it is a spiral where you return to the timeless fundamentals at a higher level every season. Breathe deeply, celebrate your steadiness, and begin the next cycle stronger."
            ],
            takeaway: "Return to the fundamentals with fresh eyes—you are starting higher than before."
        }
    ];

    function getLocalDayIndex() {
        const now = new Date();
        const todayUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
        const diffDays = Math.floor((todayUTC - ANCHOR_UTC) / 86400000);
        return ((diffDays % ARTICLES.length) + ARTICLES.length) % ARTICLES.length;
    }

    function getTodayArticle() {
        const idx = getLocalDayIndex();
        const item = ARTICLES[idx];
        const now = new Date();
        const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
        return {
            index: idx,
            dayNumber: idx + 1,
            totalDays: ARTICLES.length,
            dateBadge: `${months[now.getMonth()]} ${now.getDate()}`,
            article: item
        };
    }

    window.FocusFlowArticles = {
        total: ARTICLES.length,
        list: ARTICLES,
        getTodayArticle
    };
})();
