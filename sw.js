const NOM_CACHE = "medmola-unikin-v2";
const FICHIERS_A_SAUVEGARDER = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./images/logo_medmola.png",
    "./images/blason_unikin.png",
    "./images/stetho.png"
];
// Installation et mise en cache des fichiers principaux
self.addEventListener("install", function(event) {
    event.waitUntil(
        caches.open(NOM_CACHE).then(function(cache) {
            return cache.addAll(FICHIERS_A_SAUVEGARDER);
        })
    );
});

// Répondre même sans connexion Internet (mode hors ligne)
self.addEventListener("fetch", function(event) {
    event.respondWith(
        caches.match(event.request).then(function(reponseCache) {
            return reponseCache || fetch(event.request);
        })
    );
});
