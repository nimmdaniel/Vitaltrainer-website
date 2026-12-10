// PostHog (EU-Projekt 372818) — analog zu firebase-analytics.js:
// dieses Modul wird erst nach Einwilligung dynamisch geladen (siehe consent.js),
// vorher geht kein Request raus. GA4 (Firebase Analytics) bleibt parallel aktiv.
// Kein Autocapture, kein Session-Replay — nur Seitenaufrufe und explizite Events (Vitaltrainer-website#5).
import posthog from "https://cdn.jsdelivr.net/npm/posthog-js@1/dist/module.js";

const POSTHOG_TOKEN = "phc_kRFcQU4ARKBWmFfvnhHJv8DRBCXTBpfF7VUWBxwdcC4m";
const API_HOST = "https://eu.i.posthog.com";

// Nur echte Live-Domains messen; lokale Tests und Vorschau-Hosts verfälschen sonst die Zahlen.
const LIVE_HOSTS = ["daniel-vitaltrainer.web.app", "daniel-vitaltrainer.firebaseapp.com", "vitalos.at", "www.vitalos.at"];

if (LIVE_HOSTS.includes(location.hostname)) {
  posthog.init(POSTHOG_TOKEN, {
    api_host: API_HOST,
    autocapture: false,
    capture_pageview: true,
    disable_session_recording: true,
    persistence: "localStorage+cookie",
  });

  // Wird nur nach "Zustimmen" geladen → Einwilligung liegt vor; älteren Opt-out-Stand (z. B. nach Widerruf) zurücksetzen.
  posthog.opt_in_capturing();

  // site_id pro Domain + Umgebung (Audit Vitaltrainer-website#4, Event-Definition #6): beide Domains teilen sich ein Hosting.
  posthog.register({ site_id: location.hostname.endsWith("vitalos.at") ? "web_vitalos" : "web_dtv", environment: "production" });

  // Queue analog vtTrackQueue: Events vor SDK-Start puffern (z. B. offer_viewed aus app.js, siehe #6).
  const queued = window.vtPostHogQueue || [];
  window.vtPostHog = (name, params = {}) => posthog.capture(name, params);
  queued.forEach(([name, params]) => window.vtPostHog(name, params));
  window.vtPostHogQueue = [];
}
