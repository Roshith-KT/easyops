const CACHE_NAME = "easyops-shell-v3";
const SHELL_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./server-bridge.js",
  "./easyops-logo.png",
  "./manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_FILES))
      .catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (new URL(event.request.url).pathname.startsWith("/api/")) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
  );
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type !== "EASYOPS_NOTIFY") return;
  const title = data.title || "EasyOps";
  const options = {
    body: data.body || "",
    icon: "./easyops-logo.png",
    badge: "./easyops-logo.png",
    tag: data.tag || `easyops-${Date.now()}`,
    renotify: false,
    data: data.data || {}
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { title: "EasyOps", body: event.data?.text() || "New EasyOps update" };
  }
  const title = data.title || "EasyOps";
  const options = {
    body: data.body || data.message || "",
    icon: "./easyops-logo.png",
    badge: "./easyops-logo.png",
    tag: data.tag || `easyops-push-${Date.now()}`,
    data: data.data || { url: "./index.html" }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url || "./index.html";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      const existing = clients.find((client) => client.url.includes("index.html") || client.url.endsWith("/"));
      if (existing) {
        existing.focus();
        existing.postMessage({ type: "EASYOPS_NOTIFICATION_CLICK", data: event.notification.data || {} });
        return;
      }
      return self.clients.openWindow(url);
    })
  );
});
