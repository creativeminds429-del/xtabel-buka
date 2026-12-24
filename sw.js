self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// This is the fetch block:
self.addEventListener("fetch", (event) => {
  // Never intercept Google Apps Script requests or its redirects
  if (
    event.request.url.includes("script.google.com") ||
    event.request.url.includes("script.googleusercontent.com")
  ) {
    return;
  }
  event.respondWith(fetch(event.request));
});
