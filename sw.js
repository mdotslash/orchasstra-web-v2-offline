const CACHE_NAME = "orchasstra-stage-v2"; // Version bumped for WebP
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/doug.wav",
  "./assets/secret.wav",
  "./assets/stem1.wav",
  "./assets/stem2.wav",
  "./assets/stem3.wav",
  "./assets/stem4.wav",
  "./assets/stem5.wav",
  "./assets/stem6.wav",
  // UPDATED TO WEBP
  "./assets/stem1_anim.webp",
  "./assets/stem2_anim.webp",
  "./assets/stem3_anim.webp",
  "./assets/stem4_anim.webp",
  "./assets/stem5_anim.webp",
  "./assets/stem6_anim.webp",
  "./assets/twerk.gif",
  "./assets/twerk2.gif",
  "./assets/twerk3.gif",
  "./assets/twerk4.gif",
  "https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.js",
  "https://cdn.jsdelivr.net/npm/webmidi@3.1.6/dist/iife/webmidi.iife.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});