
const CACHE_NAME = "technology-knowledge-v10";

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
  "./hero-tech.jpg",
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
  "./certificate.html",
  "./profile.html",
  "./img/hero-brain.svg",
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
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const updateCache = fetch(event.request).then((response) => {
    if (response && response.ok) {
      const copy = response.clone();
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, copy);
        return response;
      });
    }
    return response;
  });

  event.waitUntil(updateCache.catch(() => {}));

  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || updateCache;
    })
  );
});
