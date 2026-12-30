const CACHE_NAME = "focusflow-retro-v64";
const CORE_ASSETS = [
    "./",
    "./index.html",
    "./welcome.html",
    "./welcome.js",
    "./todo.html",
    "./zen.html",
    "./sleep-space.html",
    "./analytics.html",
    "./report.html",
    "./achievements.html",
    "./settings.html",
    "./style.css",
    "./core-fixes.css",
    "./analytics.css",
    "./zen-music.css",
    "./todo-fixes.css",
    "./sleep-space.css",
    "./biku.css",
    "./script.js",
    "./timer-fx.js",
    "./biku-engine.js",
    "./guide.js",
    "./guide-boy.png",
    "./guideboyface.png",
    "./brain-pixel.png",
    "./stopwatch.js",
    "./habits.js",
    "./todo.js",
    "./articles.js",
    "./sleep-audio.js",
    "./asmr.js",
    "./zen-garden.js",
    "./zen.js",
    "./analytics-ui.js",
    "./badges-art.js",
    "./badges-stage.js",
    "./badges.js",
    "./report.js",
    "./manifest.json",
    "./icon.svg"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
    );
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
            )
        )
    );
    self.clients.claim();
});

// Focus or open FocusFlow when tapping a Biku Guardian PWA notification
self.addEventListener("notificationclick", (event) => {
    event.notification.close();
    const targetUrl = (event.notification.data && event.notification.data.url) || "./index.html";
    event.waitUntil(
        self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
            for (const client of clients) {
                if ("focus" in client) {
                    return client.focus();
                }
            }
            if (self.clients.openWindow) {
                return self.clients.openWindow(targetUrl);
            }
        })
    );
});

self.addEventListener("fetch", (event) => {
    const req = event.request;
    if (req.method !== "GET") return;
    const url = new URL(req.url);

    // Always stream audio files & auth/cloud traffic directly from network
    if (
        url.pathname.endsWith(".mp3") ||
        url.pathname.endsWith(".ogg") ||
        url.pathname.endsWith(".wav") ||
        url.hostname.includes("supabase.co") ||
        url.hostname.includes("google.com") ||
        url.hostname.includes("googleapis.com") ||
        url.search.includes("code=")
    ) {
        return;
    }

    event.respondWith(
        fetch(req)
            .then((res) => {
                if (res && res.status === 200 && url.origin === self.location.origin) {
                    const clone = res.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
                }
                return res;
            })
            .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
    );
});
