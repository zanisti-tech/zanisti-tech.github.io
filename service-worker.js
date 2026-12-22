
const CACHE_NAME = "technology-knowledge-v28";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./programming.html",
  "./computer.html",
  "./quizzes.html",
  "./style.css",
  "./home.css",
  "./home.js",
  "./script.js",
  "./manifest.json",
  "./og-image.jpg",
  "./course.html",
  "./course.css",
  "./course.js",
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
  "./img/hero-photo.jpg",
  "./img/field-quiz.svg",
  "./img/logo-mark.png",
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
      .then((cache) => cache.addAll(FILES_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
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
    }
    return response;
  };

  // لاپەڕەکان: سەرەتا ئینتەرنێت (هەمیشە نوێ)، ئەگەر نەبوو کاش
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req, { cache: "no-cache" }).then(save).catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
    );
    return;
  }

  // JS و CSS و JSON: سەرەتا ئینتەرنێت (هەمیشە نوێ)، ئەگەر نەبوو کاش
  if (/\.(js|css|json|md)$/.test(url.pathname)) {
    event.respondWith(
      fetch(req, { cache: "no-cache" }).then(save).catch(() => caches.match(req))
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
