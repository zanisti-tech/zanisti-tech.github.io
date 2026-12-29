
const CACHE_NAME = "technology-knowledge-v53";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./programming.html",
  "./computer.html",
  "./courses/computer.md",
  "./quizzes.html",
  "./style.css",
  "./home.css",
  "./home.js",
  "./script.js",
  "./manifest.json",
  "./settings.html",
  "./theme.js",
  "./og-image.jpg",
  "./course.html",
  "./course.css",
  "./course.js",
  "./exercises.js",
  "./extra.js",
  "./dashboard.js",
  "./portfolio.html",
  "./portfolio.js",
  "./offline.html",
  "./offline.js",
  "./report.html",
  "./report.js",
  "./courses/sizes.json",
  "./runner.js",
  "./miniprojects.js",
  "./review.html",
  "./glossary.html",
  "./notes.html",
  "./notes.js",
  "./typing.html",
  "./typing.js",
  "./security.html",
  "./security.js",
  "./aurora.css",
  "./fonts/vazirmatn-arabic-400-normal.woff2",
  "./fonts/vazirmatn-arabic-700-normal.woff2",
  "./fonts/vazirmatn-arabic-900-normal.woff2",
  "./tabbar.css",
  "./tabbar.js",
  "./header.css",
  "./header.js",
  "./img/header-anim.svg",
  "./search.html",
  "./search.js",
  "./search-index.json",
  "./playground.html",
  "./js-live.html",
  "./library.html",
  "./library.json",
  "./cheats.json",
  "./videos.html",
  "./videos.json",
  "./projects.html",
  "./assistant.html",
  "./assistant.js",
  "./account.html",
  "./cloud.js",
  "./qa.js",
  "./welcome.js",
  "./certificate.html",
  "./profile.html",
  "./img/hero-photo.webp",
  "./img/field-quiz.svg",
  "./img/logo-mark.webp",
  "./img/quiz-programming.svg",
  "./img/quiz-computer.svg",
  "./img/quiz-ai.svg",
  "./img/quiz-network.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(FILES_TO_CACHE.map((u) => cache.add(new Request(u, { cache: "reload" })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key !== "zt-offline")
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const save = (response) => {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((c) => c.put(req, copy));
      // وانە دابەزێنراوەکانیش نوێ دەمێننەوە
      const fresh = response.clone();
      caches.open("zt-offline").then((c) => c.match(req).then((m) => m && c.put(req, fresh)));
    }
    return response;
  };

  // وەڵامی ئینتەرنێت بە کاتی سنووردار؛ ئەگەر هێواش بوو کاش بەکاربێت (خێرا)
  const timed = (ms) => new Promise((res) => {
    const cached = caches.match(req, { ignoreSearch: req.mode === "navigate" });
    const net = fetch(req, { cache: "no-cache" }).then(save);
    const t = setTimeout(() => cached.then((c) => c && res(c)), ms);
    net.then((r) => { clearTimeout(t); res(r); }).catch(() => cached.then((c) => res(c || caches.match("./index.html"))));
  });

  // لاپەڕەکان و داتا: ئینتەرنێت (ئەگەر لە 1.5 چرکە زیاتر خایاند کاش)
  if (req.mode === "navigate" || /\.(json|md)$/.test(url.pathname)) {
    event.respondWith(timed(1500));
    return;
  }

  // JS و CSS: یەکسەر لە کاش، لە پشتەوە نوێ دەکرێتەوە (هەر وەشانێک کاشی تازە دەبێت)
  if (/\.(js|css)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const fresh = fetch(req, { cache: "no-cache" }).then(save).catch(() => cached);
        return cached || fresh;
      })
    );
    return;
  }

  // وێنە و فۆنت: لە کاشەوە زوو، و لە پشتەوە نوێ دەکرێتەوە
  event.respondWith(
    caches.match(req).then((cached) => {
      const fresh = fetch(req).then(save).catch(() => cached);
      return cached || fresh;
    })
  );
});
