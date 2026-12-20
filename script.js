/*
  ============================================================
  NEWSBEE - MAIN JAVASCRIPT (script.js)
  File path: NewsBee/script.js

  TABLE OF CONTENTS (search for the number to jump):
   1. CONFIGURATION (API key goes here)
   2. CATEGORIES
   3. LOCAL STORAGE FUNCTIONS
   4. LANGUAGE (English / Hindi)
   5. SAMPLE NEWS DATA
   6. NEWS API / FETCHING (future server goes here)
   7. HELPER FUNCTIONS
   8. USER / LOGIN CHECK
   9. UI: NEWS CARDS
  10. PAGE: HOME
  11. PAGE: NEWS
  12. PAGE: EXPLORE
  13. SEARCH
  14. PAGE: ARTICLE READING VIEW
  15. SAVED NEWS
  16. READING HISTORY
  17. NOTIFICATIONS
  18. PAGE: PROFILE AND SETTINGS
  19. THEME, FONT SIZE, SIDEBAR
  20. ROUTER (page switching)
  21. EVENTS (clicks, forms)
  22. APP START
  ============================================================
*/


// ========================================
// 1. CONFIGURATION CODE START
// This is the ONLY place you need to edit to connect a real
// News API. Steps are explained in the README text I gave you.
// ========================================
const CONFIG = {
  // Step 1: true = use real news from Currents API, false = only sample news.
  USE_REAL_API: true,

  // Step 2: paste your Currents API key between the quotes.
  // Get it free: currentsapi.services -> Register -> Dashboard -> API key.
  // Only the key - no spaces, no "Bearer", no extra quotes.
  // WARNING: anything in frontend JavaScript is visible to every
  // visitor. When you add a backend server later, move the key there.
  API_KEY: "x8gWzer-OgN1H1-HR0tUpNmnnMcO0i_kFW65R3Tgh0Pn-BFy",

  API_BASE_URL: "https://api.currentsapi.services/v1",
  API_LANGUAGE: "en",
  // Country must be a 2-letter CAPITAL code ("IN", "US"...).
  // Use "" (empty) to get news from all countries.
  API_COUNTRY: "IN",
  API_MAX_RESULTS: 20,   // free plan allows maximum 20

  // FUTURE SERVER: when you build your own backend, set USE_SERVER to
  // true and put its address below. Your server should return a JSON
  // list of articles in the same format as SAMPLE NEWS (see section 5).
  USE_SERVER: false,
  SERVER_URL: "http://localhost:3000/api/news"
};
// ========================================
// 1. CONFIGURATION CODE END
// ========================================


// ========================================
// ICONS (LUCIDE) CODE START
// All interface icons are Lucide icons (lucide.dev, ISC license)
// stored here as SVG paths, so NO internet or extra file is needed.
// Use:  icon("bell")  gives the SVG HTML for that icon.
// To add an icon: open lucide.dev/icons, copy the SVG inner
// shapes (the <path> lines) and add them to the list below.
// ========================================
const ICONS = {
  "camera": "<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" />",
  "arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />",
  "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
  "newspaper": "<path d=\"M15 18h-5\" /> <path d=\"M18 14h-8\" /> <path d=\"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2\" /> <rect width=\"8\" height=\"4\" x=\"10\" y=\"6\" rx=\"1\" />",
  "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />",
  "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />",
  "bookmark": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />",
  "bookmark-check": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" /> <path d=\"m9 10 2 2 4-4\" />",
  "history": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" /> <path d=\"M12 7v5l4 2\" />",
  "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />",
  "search": "<path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" />",
  "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />",
  "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />",
  "menu": "<path d=\"M4 5h16\" /> <path d=\"M4 12h16\" /> <path d=\"M4 19h16\" />",
  "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />",
  "share-2": "<circle cx=\"18\" cy=\"5\" r=\"3\" /> <circle cx=\"6\" cy=\"12\" r=\"3\" /> <circle cx=\"18\" cy=\"19\" r=\"3\" /> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" />",
  "trash-2": "<path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />",
  "check": "<path d=\"M20 6 9 17l-5-5\" />",
  "check-check": "<path d=\"M18 6 7 17l-5-5\" /> <path d=\"m22 10-7.5 7.5L13 16\" />",
  "external-link": "<path d=\"M15 3h6v6\" /> <path d=\"M10 14 21 3\" /> <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />",
  "arrow-left": "<path d=\"m12 19-7-7 7-7\" /> <path d=\"M19 12H5\" />",
  "flame": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />",
  "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />",
  "eye-off": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\" /> <path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" /> <path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" /> <path d=\"m2 2 20 20\" />",
  "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />",
  "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />",
  "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16 9-5.5 5.5L8 12\" />",
  "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />",
  "message-square": "<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\" />",
  "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />",
  "tag": "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\" /> <circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />",
  "megaphone": "<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\" /> <path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\" /> <path d=\"M8 6v8\" />",
  "zap": "<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />",
  "trending-up": "<path d=\"M16 7h6v6\" /> <path d=\"m22 7-8.5 8.5-5-5L2 17\" />",
  "shield-alert": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"M12 8v4\" /> <path d=\"M12 16h.01\" />",
  "landmark": "<path d=\"M10 18v-7\" /> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /> <path d=\"M14 18v-7\" /> <path d=\"M18 18v-7\" /> <path d=\"M3 22h18\" /> <path d=\"M6 18v-7\" />",
  "cpu": "<path d=\"M12 20v2\" /> <path d=\"M12 2v2\" /> <path d=\"M17 20v2\" /> <path d=\"M17 2v2\" /> <path d=\"M2 12h2\" /> <path d=\"M2 17h2\" /> <path d=\"M2 7h2\" /> <path d=\"M20 12h2\" /> <path d=\"M20 17h2\" /> <path d=\"M20 7h2\" /> <path d=\"M7 20v2\" /> <path d=\"M7 2v2\" /> <rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\" /> <rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\" />",
  "trophy": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /> <path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /> <path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /> <path d=\"M4 22h16\" /> <path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /> <path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />",
  "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />",
  "clipboard-list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />",
  "cloud-sun": "<path d=\"M12 2v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"M20 12h2\" /> <path d=\"m19.07 4.93-1.41 1.41\" /> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\" /> <path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6\" />",
  "clapperboard": "<path d=\"m12.296 3.464 3.02 3.956\" /> <path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\" /> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /> <path d=\"m6.18 5.276 3.1 3.899\" />",
  "flask-conical": "<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\" /> <path d=\"M6.453 15h11.094\" /> <path d=\"M8.5 2h7\" />",
  "heart-pulse": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" /> <path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />",
  "flag": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />",
  "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />",
  "log-out": "<path d=\"m16 17 5-5-5-5\" /> <path d=\"M21 12H9\" /> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />",
  "target": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <circle cx=\"12\" cy=\"12\" r=\"6\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" />",
  "inbox": "<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\" /> <path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\" />",
  "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />",
  "search-x": "<path d=\"m13.5 8.5-5 5\" /> <path d=\"m8.5 8.5 5 5\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />",
  "circle-help": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" /> <path d=\"M12 17h.01\" />"
};

function icon(name, extraClass) {
  return '<svg class="ic ' + (extraClass || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
}
// Fills every <span data-icon="name"> in index.html with its icon.
function fillStaticIcons() {
  document.querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = icon(el.getAttribute("data-icon"));
  });
}
// ========================================
// ICONS (LUCIDE) CODE END
// ========================================


// ========================================
// 2. CATEGORIES CODE START
// To add or rename a category, edit this list.
// "id" is used in code, "icon" is a Lucide icon name (see ICONS above),
// "color" is the muted tone used for sample-news pictures, "en" / "hi" are display names.
// NOTE: login/login.js has the same list - keep both in sync.
// ========================================
const CATEGORIES = [
  { id: "breaking",      icon: "zap", color: "#8b1e2d", en: "Breaking News",      hi: "ब्रेकिंग न्यूज़" },
  { id: "crime",         icon: "shield-alert", color: "#4a3b36", en: "Crime News",         hi: "अपराध समाचार" },
  { id: "politics",      icon: "landmark", color: "#2f3e6b", en: "Politics",           hi: "राजनीति" },
  { id: "technology",    icon: "cpu", color: "#1f5a63", en: "Technology",         hi: "प्रौद्योगिकी" },
  { id: "sports",        icon: "trophy", color: "#2f5d3a", en: "Sports",             hi: "खेल" },
  { id: "education",     icon: "graduation-cap", color: "#4b3a6b", en: "Education",          hi: "शिक्षा" },
  { id: "govexams",      icon: "clipboard-list", color: "#7a4a2a", en: "Government Exams",   hi: "सरकारी परीक्षाएँ" },
  { id: "weather",       icon: "cloud-sun", color: "#2d5a7b", en: "Weather",            hi: "मौसम" },
  { id: "business",      icon: "trending-up", color: "#3d4a57", en: "Business",           hi: "व्यापार" },
  { id: "entertainment", icon: "clapperboard", color: "#6b3a52", en: "Entertainment",      hi: "मनोरंजन" },
  { id: "science",       icon: "flask-conical", color: "#3f3a78", en: "Science",            hi: "विज्ञान" },
  { id: "health",        icon: "heart-pulse", color: "#1f5f68", en: "Health",             hi: "स्वास्थ्य" },
  { id: "national",      icon: "flag", color: "#7a4a1e", en: "National News",     hi: "राष्ट्रीय समाचार" },
  { id: "international", icon: "globe", color: "#24507a", en: "International News", hi: "अंतरराष्ट्रीय समाचार" }
];

function getCategory(id) {
  return CATEGORIES.find(function (c) { return c.id === id; });
}
function catName(id) {
  const c = getCategory(id);
  return c ? c[state.lang] || c.en : id;
}
// ========================================
// 2. CATEGORIES CODE END
// ========================================


// ========================================
// 3. LOCAL STORAGE FUNCTIONS CODE START
// Everything saved in the browser is listed here.
// ========================================
const KEYS = {
  users: "newsbee_users",            // all accounts (created by login.js)
  session: "newsbee_session",        // email of logged-in user
  theme: "newsbee_theme",            // "light" or "dark"
  language: "newsbee_language",      // "en" or "hi"
  fontSize: "newsbee_fontsize",      // "small" | "medium" | "large"
  notifSettings: "newsbee_notif_settings"
};

// The app state (data kept in memory while the page is open)
const state = {
  user: null,
  lang: localStorage.getItem(KEYS.language) || "en",
  cache: {},            // every article we have seen, by id
  newsList: [],         // list shown on the News page (for live filter)
  apiMessage: "",       // message when API failed
  lastListRoute: "#home",
  renderToken: 0
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}
function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Could not save to localStorage:", error);
  }
}
// Saved news, history and notifications are stored separately for each user.
function userKey(base) {
  return base + "_" + (state.user ? state.user.email : "guest");
}

function getSaved()          { return readJSON(userKey("newsbee_saved"), []); }
function setSaved(list)      { writeJSON(userKey("newsbee_saved"), list); }
function getHistory()        { return readJSON(userKey("newsbee_history"), []); }
function setHistory(list)    { writeJSON(userKey("newsbee_history"), list); }
function getNotifications()  { return readJSON(userKey("newsbee_notifications"), null); }
function setNotifications(l) { writeJSON(userKey("newsbee_notifications"), l); }

function getNotifSettings() {
  const defaults = { breaking: true, trending: true, category: true, general: false };
  return Object.assign(defaults, readJSON(KEYS.notifSettings, {}));
}
function setNotifSettings(s) { writeJSON(KEYS.notifSettings, s); }
// ========================================
// 3. LOCAL STORAGE FUNCTIONS CODE END
// ========================================


// ========================================
// 4. LANGUAGE CODE START
// Only the app's buttons and headings are translated.
// News articles stay in their original language unless you
// add a real translation service later.
// To add a word: add the same key in "en" and "hi".
// To add a new language: copy the "hi" block, rename it
// (example "bn") and add an <option> in the Profile page.
// ========================================
const TEXT = {
  en: {
    nav_home: "Home", nav_news: "News", nav_explore: "Explore", nav_notifications: "Notifications",
    nav_saved: "Saved News", nav_history: "History", nav_profile: "Profile",
    search_placeholder: "Search news...",
    breaking_news: "Breaking News", top_headlines: "Top Headlines", trending_news: "Trending News",
    latest_news: "Latest News", recommended: "Recommended For You", personalized: "Personalized News",
    popular_categories: "Popular Categories", most_read: "Most Read News",
    read_more: "Read More", save: "Save", saved: "Saved", remove: "Remove", share: "Share",
    back_to_news: "Back to News", open_original: "Open Original Article",
    sample_note: "You are viewing SAMPLE news (demo content, not real events). See script.js section 1 to connect a real News API.",
    sample_article_note: "This is a sample article, so there is no original link.",
    api_short_note: "Real news APIs often send only a short summary. Use the button below to read the full story at the source.",
    loading: "Loading news...", no_results: "No news found.", no_saved: "You have not saved any news yet.",
    no_history: "Your reading history is empty.", no_notifications: "No notifications here.",
    all_news: "All News", latest: "Latest", filter_placeholder: "Search within this list...",
    explore_title: "Explore", explore_sub: "Discover what people are reading.",
    trending_topics: "Trending Topics", most_discussed: "Most Discussed Topics",
    popular_headlines: "Popular Headlines", new_topics: "New Topics", discussions: "discussions",
    notifications_title: "Notifications", mark_all_read: "Mark all as read", clear_all: "Clear all",
    mark_read: "Mark as read", tab_all: "All", tab_unread: "Unread", tab_history: "History (read)",
    saved_title: "Saved News", history_title: "Reading History", clear_history: "Clear all history",
    profile_title: "Your Profile", edit_profile: "Edit Profile", name: "Name", email: "Email",
    save_changes: "Save Changes", change_password: "Change Password (demo UI)",
    old_password: "Current password", new_password: "New password", confirm_password: "Confirm new password",
    interests_title: "Your News Interests", save_interests: "Save Interests",
    settings_title: "Account Settings", language: "Language", font_size: "Article font size",
    small: "Small", medium: "Medium", large: "Large", theme: "Dark mode",
    notif_settings: "Notification Settings", n_breaking: "Breaking news alerts",
    n_trending: "Trending news alerts", n_category: "Selected category alerts",
    n_general: "General news notifications", logout: "Logout",
    just_now: "Just now", min_ago: "min ago", hr_ago: "hr ago", day_ago: "days ago",
    views: "views", read: "Read", personalized_hint: "Based on your interests",
    no_interest_news: "Pick interests in your profile to see personalized news.",
    offline_msg: "You seem to be offline. Showing sample news instead.",
    api_error_msg: "Could not load live news. Showing sample news instead.",
    results_for: "Results for", articles_word: "articles", go_home: "Go to Home",
    saved_toast: "Saved to your list", removed_toast: "Removed", link_copied: "Link copied!",
    done: "Saved!", pw_demo: "Frontend demo only. Real password security needs a backend server.",
    not_found: "This article is no longer available. Open it from the News page again.",
    welcome: "Welcome back,"
  },
  hi: {
    nav_home: "होम", nav_news: "समाचार", nav_explore: "एक्सप्लोर", nav_notifications: "सूचनाएँ",
    nav_saved: "सहेजी खबरें", nav_history: "इतिहास", nav_profile: "प्रोफ़ाइल",
    search_placeholder: "खबरें खोजें...",
    breaking_news: "ब्रेकिंग न्यूज़", top_headlines: "मुख्य सुर्खियाँ", trending_news: "ट्रेंडिंग खबरें",
    latest_news: "ताज़ा खबरें", recommended: "आपके लिए सुझाव", personalized: "आपकी पसंद की खबरें",
    popular_categories: "लोकप्रिय श्रेणियाँ", most_read: "सबसे ज़्यादा पढ़ी गई",
    read_more: "और पढ़ें", save: "सहेजें", saved: "सहेजी गई", remove: "हटाएँ", share: "शेयर",
    back_to_news: "समाचार पर वापस", open_original: "मूल लेख खोलें",
    sample_note: "आप सैंपल खबरें देख रहे हैं (डेमो सामग्री, असली घटनाएँ नहीं)। असली News API जोड़ने के लिए script.js का सेक्शन 1 देखें।",
    sample_article_note: "यह सैंपल लेख है, इसलिए मूल लिंक नहीं है।",
    api_short_note: "असली News API अक्सर सिर्फ़ छोटा सारांश देती हैं। पूरी खबर के लिए नीचे का बटन दबाएँ।",
    loading: "खबरें लोड हो रही हैं...", no_results: "कोई खबर नहीं मिली।", no_saved: "आपने अभी कोई खबर सहेजी नहीं है।",
    no_history: "आपका पढ़ने का इतिहास खाली है।", no_notifications: "यहाँ कोई सूचना नहीं है।",
    all_news: "सभी खबरें", latest: "ताज़ा", filter_placeholder: "इस सूची में खोजें...",
    explore_title: "एक्सप्लोर", explore_sub: "देखें लोग क्या पढ़ रहे हैं।",
    trending_topics: "ट्रेंडिंग विषय", most_discussed: "सबसे चर्चित विषय",
    popular_headlines: "लोकप्रिय सुर्खियाँ", new_topics: "नए विषय", discussions: "चर्चाएँ",
    notifications_title: "सूचनाएँ", mark_all_read: "सभी पढ़ी हुई करें", clear_all: "सभी हटाएँ",
    mark_read: "पढ़ी हुई करें", tab_all: "सभी", tab_unread: "अपठित", tab_history: "इतिहास (पढ़ी)",
    saved_title: "सहेजी खबरें", history_title: "पढ़ने का इतिहास", clear_history: "पूरा इतिहास हटाएँ",
    profile_title: "आपकी प्रोफ़ाइल", edit_profile: "प्रोफ़ाइल बदलें", name: "नाम", email: "ईमेल",
    save_changes: "बदलाव सहेजें", change_password: "पासवर्ड बदलें (डेमो)",
    old_password: "मौजूदा पासवर्ड", new_password: "नया पासवर्ड", confirm_password: "नया पासवर्ड दोबारा",
    interests_title: "आपकी रुचियाँ", save_interests: "रुचियाँ सहेजें",
    settings_title: "अकाउंट सेटिंग्स", language: "भाषा", font_size: "लेख का फ़ॉन्ट आकार",
    small: "छोटा", medium: "मध्यम", large: "बड़ा", theme: "डार्क मोड",
    notif_settings: "सूचना सेटिंग्स", n_breaking: "ब्रेकिंग न्यूज़ अलर्ट",
    n_trending: "ट्रेंडिंग न्यूज़ अलर्ट", n_category: "चुनी श्रेणी के अलर्ट",
    n_general: "सामान्य समाचार सूचनाएँ", logout: "लॉगआउट",
    just_now: "अभी", min_ago: "मिनट पहले", hr_ago: "घंटे पहले", day_ago: "दिन पहले",
    views: "व्यू", read: "पढ़ा", personalized_hint: "आपकी रुचियों के आधार पर",
    no_interest_news: "पर्सनलाइज़्ड खबरों के लिए प्रोफ़ाइल में रुचियाँ चुनें।",
    offline_msg: "आप ऑफ़लाइन लगते हैं। सैंपल खबरें दिखाई जा रही हैं।",
    api_error_msg: "लाइव खबरें लोड नहीं हो सकीं। सैंपल खबरें दिखाई जा रही हैं।",
    results_for: "परिणाम:", articles_word: "लेख", go_home: "होम पर जाएँ",
    saved_toast: "सूची में सहेजा गया", removed_toast: "हटाया गया", link_copied: "लिंक कॉपी हो गया!",
    done: "सहेजा गया!", pw_demo: "यह सिर्फ़ फ्रंटएंड डेमो है। असली पासवर्ड सुरक्षा के लिए बैकएंड सर्वर चाहिए।",
    not_found: "यह लेख अब उपलब्ध नहीं है। इसे समाचार पेज से दोबारा खोलें।",
    welcome: "वापसी पर स्वागत है,"
  }
};

function t(key) {
  const pack = TEXT[state.lang] || TEXT.en;
  return pack[key] || TEXT.en[key] || key;
}

// Translate the fixed text inside index.html (elements with data-i18n)
function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });
}
// ========================================
// 4. LANGUAGE CODE END
// ========================================


// ========================================
// 5. SAMPLE NEWS DATA CODE START
// All sample articles are FICTIONAL demo content.
// Every article (sample or real) uses this same shape:
//   { id, title, description, content, image, source,
//     publishedAt, category, url, views }
// Rows below: [category, title, description, content, source, hoursAgo, views]
// ========================================
const SAMPLE_ROWS = [
  ["breaking", "Heavy rain alert issued for several districts as relief teams get ready",
    "Authorities have asked residents of low-lying areas to stay alert as heavy rain is expected through the night.",
    "Local officials said emergency teams and boats are on standby in the affected districts.\nResidents are advised to avoid unnecessary travel and keep emergency contacts handy.",
    "Demo Daily", 1, 9200],
  ["breaking", "City-wide power restored after overnight outage",
    "Electricity supply returned to most neighbourhoods by morning after a grid fault caused a long outage.",
    "Engineers worked through the night to repair a damaged transformer at the main substation.\nThe utility company said a full report on the fault will be shared this week.",
    "Sample Times", 3, 7400],
  ["crime", "Police arrest gang behind a series of mobile thefts in busy market",
    "Officers recovered dozens of stolen phones after a week-long operation based on CCTV footage.",
    "According to the demo report, the group targeted crowded stalls during evening hours.\nPolice urged shoppers to keep phones in front pockets and report thefts quickly.",
    "Demo Daily", 6, 5100],
  ["crime", "Cyber safety cell warns citizens about fake job offer messages",
    "Fraudsters are sending messages promising easy jobs and asking for registration fees, officials say.",
    "The cyber safety cell advised people never to share OTPs or pay money for job offers.\nSuspicious messages can be reported on the national cyber helpline.",
    "NewsBee Demo Desk", 10, 6800],
  ["politics", "Committee reviews new public transport funding proposal",
    "A review panel met to discuss how to fund more buses and better bus stops across the region.",
    "Members said better public transport could reduce traffic and pollution.\nA final decision is expected after public suggestions are collected next month.",
    "Sample Times", 5, 3900],
  ["politics", "Local leaders discuss plan for smart cities projects",
    "Representatives from several towns shared ideas on digital services, clean streets and safer roads.",
    "The meeting focused on using technology to improve garbage collection and water supply.\nCitizens can send suggestions through the official feedback portal.",
    "Demo Tribune", 22, 2700],
  ["technology", "New artificial intelligence tools help students learn faster, survey finds",
    "A demo survey says students using AI study helpers saved time on revision and homework planning.",
    "Teachers said the tools work best when students still think for themselves first.\nExperts suggest checking facts, because AI tools can sometimes give wrong answers.",
    "NewsBee Demo Desk", 4, 8800],
  ["technology", "Electric vehicle charging network expands to more highways",
    "More fast-charging points are being installed at highway rest stops to support long trips.",
    "Companies plan to add hundreds of chargers over the next year.\nDrivers will be able to find and pay for charging using a single mobile app.",
    "Demo Tech Wire", 28, 4300],
  ["sports", "Cricket: home team clinches the series with a last-over finish",
    "A thrilling final over decided the match as the home side won the series two games to one.",
    "The captain praised the bowlers for staying calm under pressure.\nFans filled the stadium to celebrate the win late into the evening.",
    "Demo Sports Network", 2, 9900],
  ["sports", "Young athletes shine at the state-level athletics meet",
    "Several new records were set in sprint and long jump events on the final day of the meet.",
    "Coaches said better training facilities in smaller towns are producing talented athletes.\nTop performers will now get a chance to train at a national camp.",
    "Demo Sports Network", 30, 3100],
  ["education", "Exam results for secondary boards to be announced next week",
    "The board has confirmed the result date and shared steps to check marks online.",
    "Students can check results on the official website using their roll number.\nThe board advised students to keep a copy of the marksheet safe.",
    "Sample Times", 7, 8100],
  ["education", "Universities add an online safety course to first-year classes",
    "The new short course teaches students how to protect passwords, spot scams and use social media wisely.",
    "Officials said digital habits are as important as academic skills today.\nThe course will be offered in English and Hindi from the next session.",
    "Demo Tribune", 40, 2600],
  ["govexams", "Recruitment notification released for clerical posts; applications open",
    "Candidates can apply online until the last date mentioned in the official notice.",
    "Applicants should read eligibility rules carefully and keep documents ready.\nAlways apply only through the official website to avoid fraud.",
    "Demo Jobs Desk", 8, 7700],
  ["govexams", "Admit cards for upcoming government job exam available for download",
    "Candidates can download hall tickets by entering their registration number and date of birth.",
    "Officials reminded candidates to carry a photo ID along with the admit card.\nReach the centre early, as late entry is usually not allowed.",
    "Demo Jobs Desk", 18, 5900],
  ["weather", "Weather alert: cold wave expected across northern plains this week",
    "Temperatures may drop several degrees, with dense fog likely in the early morning.",
    "Forecasters advised people to wear warm clothes and drive slowly in foggy conditions.\nElderly people and children should avoid going out early in the morning.",
    "Demo Weather Desk", 2, 6100],
  ["weather", "Clear skies forecast for the weekend after days of fog",
    "Sunshine is expected to return, bringing relief after a foggy week.",
    "Visibility should improve by mid-morning on Saturday.\nTemperatures will slowly rise through the weekend.",
    "Demo Weather Desk", 26, 2200],
  ["business", "Stock market ends higher as banking shares rally",
    "Major indices closed in the green, led by gains in banking and technology companies.",
    "Analysts said steady buying by investors lifted the market.\nExperts remind new investors to do research and not follow tips blindly.",
    "Sample Business Wire", 5, 4700],
  ["business", "Startup raises funding to expand its digital payments platform",
    "The young company plans to bring simple mobile payments to small shops in more towns.",
    "Its founders said easy digital payments can help small traders grow.\nThe funding will be used to hire engineers and open support centres.",
    "Sample Business Wire", 34, 3300],
  ["entertainment", "New regional film breaks opening-day records at the box office",
    "Audiences praised the story and music, helping the film earn a record first-day collection.",
    "Critics described the film as emotional and well acted.\nTheatres have added extra shows to meet the demand this weekend.",
    "Demo Entertainment", 9, 7100],
  ["entertainment", "Music festival announces line-up for its winter edition",
    "Dozens of artists will perform over three days at the open-air festival.",
    "Organisers said ticket sales will begin next Monday.\nPublic transport and parking facilities will be arranged near the venue.",
    "Demo Entertainment", 50, 2900],
  ["science", "Space mission team completes key test of next lander",
    "Engineers say the test brings the mission one step closer to its planned launch window.",
    "The lander was tested in a special chamber that copies conditions in space.\nScientists hope the mission will teach us more about the surface of the Moon.",
    "Demo Science Daily", 12, 5300],
  ["science", "Researchers develop clean energy battery with longer life",
    "A new battery design could store solar power for longer and cost less to make.",
    "The team said early tests show the battery lasts much longer than current designs.\nMore testing is needed before it can be used in homes.",
    "Demo Science Daily", 44, 3600],
  ["health", "Doctors share winter health tips to prevent seasonal flu",
    "Simple habits such as washing hands, sleeping well and eating fresh food can lower risk.",
    "Doctors advise people with long-term illnesses to consult their physician before the season changes.\nDrink enough water even when it is cold.",
    "Demo Health Desk", 11, 6400],
  ["health", "Mental health helpline sees rise in student calls during exam season",
    "Counsellors say talking to someone early can reduce stress and worry.",
    "Experts encourage parents to listen without pressure and to keep routines balanced.\nStudents should take short breaks, sleep on time and ask for help when needed.",
    "Demo Health Desk", 36, 4100],
  ["national", "Railways to add new express services on busy routes",
    "More trains will run on popular routes to reduce crowding during the festival season.",
    "Passengers can check timetables and book tickets on the official railway app.\nOfficials said extra staff will be deployed at major stations.",
    "Sample Times", 14, 5500],
  ["national", "Government launches portal to simplify scholarship applications",
    "Students can now apply, upload documents and track status for several scholarships in one place.",
    "The portal is available in multiple languages to help students from small towns.\nHelp desks will be set up in colleges to guide first-time users.",
    "Demo Tribune", 20, 4900],
  ["international", "Global leaders gather for climate technology summit",
    "Delegates will discuss clean energy, electric transport and ways to share new technology.",
    "Organisers said the summit aims to speed up cooperation between countries.\nSeveral startups will also show their latest green inventions.",
    "Demo World Service", 16, 3800],
  ["international", "Cross-border trade talks resume with focus on shipping routes",
    "Negotiators said safer and faster shipping could lower the price of everyday goods.",
    "Both sides described the discussions as positive and practical.\nA joint statement is expected at the end of the week.",
    "Demo World Service", 48, 2400]
];

const SAMPLE_NEWS = SAMPLE_ROWS.map(function (row, index) {
  return {
    id: "s" + (index + 1),
    category: row[0],
    title: row[1],
    description: row[2],
    content: row[3],
    source: row[4],
    publishedAt: new Date(Date.now() - row[5] * 3600000).toISOString(),
    views: row[6],
    image: "",   // empty = a colored picture is generated automatically
    url: "",     // sample articles have no original link
    isSample: true
  };
});

// Used when the real API is off or fails.
function getSampleNews(category, query) {
  let list = SAMPLE_NEWS.slice();
  if (category && category !== "all") {
    list = list.filter(function (a) { return a.category === category; });
  }
  if (query) {
    const q = query.toLowerCase();
    list = SAMPLE_NEWS.filter(function (a) {
      const c = getCategory(a.category);
      const text = [a.title, a.description, a.content, a.source, c.en, c.hi].join(" ").toLowerCase();
      return text.indexOf(q) !== -1;
    });
  }
  return list;
}
// ========================================
// 5. SAMPLE NEWS DATA CODE END
// ========================================


// ========================================
// 6. NEWS API / FETCHING CODE START  (now uses Currents API)
// All code that talks to a news provider is in this section
// ONLY. The pages (sections 10-18) just call fetchNews().
//
//   fetchNews(category, query)  <- the ONE function pages use
//   fetchFromApi(...)           <- talks to Currents API (or your server)
//   normalizeApiArticles(...)   <- converts API data to our shape
//
// FUTURE SERVER INTEGRATION: change fetchFromApi() so it calls
// your own backend (CONFIG.SERVER_URL). Nothing else changes.
// ========================================

// How our categories map to Currents API.
//  "category" = Currents category name (we also try keywords if it is empty)
//  "search"   = we search with these keywords instead
const API_CATEGORY_MAP = {
  all:           { type: "latest" },
  breaking:      { type: "category", value: "general",       words: "breaking news" },
  national:      { type: "category", value: "regional",      words: "india national" },
  international: { type: "category", value: "world",         words: "world news" },
  technology:    { type: "category", value: "technology",    words: "technology" },
  sports:        { type: "category", value: "sports",        words: "sports" },
  business:      { type: "category", value: "business",      words: "business" },
  entertainment: { type: "category", value: "entertainment", words: "entertainment" },
  science:       { type: "category", value: "science",       words: "science" },
  health:        { type: "category", value: "health",        words: "health" },
  politics:      { type: "search", value: "politics" },
  crime:         { type: "search", value: "crime police" },
  education:     { type: "search", value: "education" },
  govexams:      { type: "search", value: "government exam recruitment" },
  weather:       { type: "search", value: "weather" }
};

const apiCache = {}; // remembers results for 5 minutes (saves your free API limit)

// The ONE function the rest of the app uses to get news.
async function fetchNews(category, query) {
  category = category || "all";
  query = (query || "").trim();

  if (!CONFIG.USE_REAL_API && !CONFIG.USE_SERVER) {
    state.apiMessage = "";
    return getSampleNews(category, query);
  }
  if (!navigator.onLine) {
    state.apiMessage = t("offline_msg");
    return getSampleNews(category, query);
  }
  const cacheKey = category + "|" + query;
  const hit = apiCache[cacheKey];
  if (hit && Date.now() - hit.time < 300000) {
    state.apiMessage = "";
    return hit.list;
  }
  try {
    const list = await fetchFromApi(category, query);
    // Home page needs something to show: treat "0 articles" as a problem
    if (!list.length && !query && category === "all") throw new Error("API returned 0 articles");
    apiCache[cacheKey] = { time: Date.now(), list: list };
    state.apiMessage = "";
    return list;
  } catch (error) {
    console.warn("News API problem:", error);
    // The reason is shown in the yellow/red banner so you can see what went wrong
    state.apiMessage = t("api_error_msg") + " (" + error.message + ")";
    return getSampleNews(category, query);
  }
}

// Sends ONE request to Currents API and returns the raw "news" list.
// The key goes in the URL as apiKey=... (the way Currents recommends).
// We do NOT use a custom "Authorization" header, because browsers send an
// extra "preflight" check for custom headers, and that often fails (CORS).
async function currentsRequest(endpoint, params) {
  const search = new URLSearchParams(params);
  search.set("apiKey", CONFIG.API_KEY);
  const response = await fetch(CONFIG.API_BASE_URL + endpoint + "?" + search.toString());
  let data = null;
  try { data = await response.json(); } catch (error) { /* not JSON */ }
  if (!response.ok || !data || data.status !== "ok") {
    const reason = (data && (data.message || data.msg)) || "HTTP " + response.status;
    throw new Error(reason);
  }
  return data.news || [];
}

// Builds the request(s), calls the API and returns articles in our shape.
// If a request returns 0 articles it tries a wider one (no country, then keywords).
async function fetchFromApi(category, query) {
  if (CONFIG.USE_SERVER) {
    // FUTURE SERVER: your backend returns the same article shape.
    const url = CONFIG.SERVER_URL + "?category=" + encodeURIComponent(category) + "&q=" + encodeURIComponent(query);
    const response = await fetch(url);
    if (!response.ok) throw new Error("Server returned status " + response.status);
    return await response.json();
  }
  if (!CONFIG.API_KEY || CONFIG.API_KEY.indexOf("PASTE_") === 0) {
    throw new Error("API key not set in CONFIG.API_KEY");
  }

  const base = { language: CONFIG.API_LANGUAGE, page_size: String(CONFIG.API_MAX_RESULTS) };
  const withCountry = Object.assign({}, base);
  if (CONFIG.API_COUNTRY) withCountry.country = CONFIG.API_COUNTRY;
  const map = API_CATEGORY_MAP[category] || API_CATEGORY_MAP.all;

  // List of attempts: first one that returns articles wins.
  const attempts = [];
  if (query) {
    attempts.push(["/search", Object.assign({ keywords: query }, withCountry)]);
    attempts.push(["/search", Object.assign({ keywords: query }, base)]);
  } else if (map.type === "latest") {
    attempts.push(["/latest-news", { language: CONFIG.API_LANGUAGE }]);
  } else if (map.type === "search") {
    attempts.push(["/search", Object.assign({ keywords: map.value }, withCountry)]);
    attempts.push(["/search", Object.assign({ keywords: map.value }, base)]);
  } else {
    attempts.push(["/search", Object.assign({ category: map.value }, withCountry)]);
    attempts.push(["/search", Object.assign({ category: map.value }, base)]);
    attempts.push(["/search", Object.assign({ keywords: map.words }, base)]);
  }

  let items = [];
  for (let i = 0; i < attempts.length && !items.length; i++) {
    items = await currentsRequest(attempts[i][0], attempts[i][1]);
  }
  return normalizeApiArticles(items, category);
}

// Converts Currents articles into the NewsBee article shape.
// Currents fields: id, title, description, url, author, image, language, category[], published
function normalizeApiArticles(items, category) {
  return items.map(function (item) {
    const key = item.id || item.url || item.title || "";
    let cat = category;
    if (!cat || cat === "all") cat = categoryFromCurrents(item.category) || guessCategory((item.title || "") + " " + (item.description || ""));
    const image = item.image && item.image !== "None" && String(item.image).indexOf("http") === 0 ? item.image : "";
    const author = item.author && item.author !== "None" ? item.author : "";
    return {
      id: "a" + hashString(String(key)),
      title: item.title || "Untitled",
      description: item.description || "",
      content: item.description || "",
      image: image,
      source: author || hostName(item.url) || "Currents News",
      publishedAt: parseApiDate(item.published),
      category: cat,
      url: item.url || "",
      views: 500 + (hashString(String(key) + "v") % 9500), // Currents gives no view count, so we make a stable number
      isSample: false
    };
  });
}
// Currents sends dates like "2026-12-11 08:30:00 +0000". Some browsers cannot read
// that, so we change it to the standard form first. (Bad dates crashed the old code.)
function parseApiDate(text) {
  if (!text) return new Date().toISOString();
  let fixed = String(text).trim().replace(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) ?\+0000$/, "$1T$2Z");
  let d = new Date(fixed);
  if (isNaN(d.getTime())) d = new Date(String(text).replace(" +0000", " UTC"));
  return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}
function hostName(url) {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch (error) { return ""; }
}
// Currents gives a list like ["technology","world"]. Pick the first one we know.
function categoryFromCurrents(list) {
  const names = { technology: "technology", sports: "sports", business: "business", finance: "business", entertainment: "entertainment",
    science: "science", health: "health", world: "international", regional: "national", politics: "politics", general: "national" };
  if (!Array.isArray(list)) return "";
  for (let i = 0; i < list.length; i++) {
    if (names[list[i]]) return names[list[i]];
  }
  return "";
}

// Very simple keyword guess, used only when the API doesn't tell us the category.
function guessCategory(text) {
  const words = {
    crime: ["police", "arrest", "murder", "theft", "crime"],
    sports: ["cricket", "match", "tournament", "football", "olympic"],
    technology: ["tech", "ai ", "software", "smartphone", "app "],
    business: ["market", "stock", "company", "economy", "bank"],
    health: ["health", "doctor", "hospital", "disease"],
    weather: ["weather", "rain", "storm", "heat", "cold wave"],
    entertainment: ["film", "movie", "actor", "music", "box office"],
    science: ["space", "research", "scientist", "nasa", "isro"],
    education: ["school", "student", "university", "exam"],
    politics: ["minister", "election", "party", "parliament"],
    international: ["global", "world", "un ", "china", "us "]
  };
  const lower = " " + text.toLowerCase() + " ";
  for (const id in words) {
    for (let i = 0; i < words[id].length; i++) {
      if (lower.indexOf(words[id][i]) !== -1) return id;
    }
  }
  return "national";
}
// ========================================
// 6. NEWS API / FETCHING CODE END
// ========================================


// ========================================
// 7. HELPER FUNCTIONS CODE START
// Small tools used all over the app.
// ========================================
const $ = function (selector) { return document.querySelector(selector); };

// Makes text safe before putting it in HTML (stops broken or harmful HTML).
function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function hashString(text) {
  let h = 0;
  for (let i = 0; i < text.length; i++) { h = (h * 31 + text.charCodeAt(i)) % 1000000007; }
  return String(h);
}
// A colored picture used when an article has no image.
function placeholderImage(categoryId) {
  const c = getCategory(categoryId) || CATEGORIES[0];
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'>" +
    "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + c.color +
    "'/><stop offset='1' stop-color='#0f172a'/></linearGradient></defs>" +
    "<rect width='800' height='450' fill='url(#g)'/>" +
    "<g transform='translate(304 129) scale(8)' fill='none' stroke='#ffffff' stroke-opacity='0.28' stroke-width='0.9' " +
    "stroke-linecap='round' stroke-linejoin='round'>" + (ICONS[c.icon] || "") + "</g></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
// A round picture with the first letter of the name (used if profile.png is missing).
function avatarFallback(name) {
  const letter = (name || "U").trim().charAt(0).toUpperCase() || "U";
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='#f5a623'/>" +
    "<text x='100' y='135' font-size='100' font-family='Arial' font-weight='bold' text-anchor='middle' fill='#1b1f3b'>" +
    esc(letter) + "</text></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function timeAgo(iso) {
  const seconds = (Date.now() - new Date(iso).getTime()) / 1000;
  if (isNaN(seconds)) return "";
  if (seconds < 60) return t("just_now");
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return minutes + " " + t("min_ago");
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours + " " + t("hr_ago");
  const days = Math.floor(hours / 24);
  if (days < 7) return days + " " + t("day_ago");
  return new Date(iso).toLocaleDateString();
}
function formatDate(iso) {
  return new Date(iso).toLocaleString(state.lang === "hi" ? "hi-IN" : "en-IN",
    { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
function sortByDate(list) {
  return list.slice().sort(function (a, b) { return new Date(b.publishedAt) - new Date(a.publishedAt); });
}
function sortByViews(list) {
  return list.slice().sort(function (a, b) { return b.views - a.views; });
}
function dedupe(list) {
  const seen = {};
  return list.filter(function (a) {
    if (seen[a.id]) return false;
    seen[a.id] = true;
    return true;
  });
}
// Remember articles so the article page can open them later.
function remember(list) {
  list.forEach(function (a) { state.cache[a.id] = a; });
}
function getArticleById(id) {
  if (state.cache[id]) return state.cache[id];
  const found = getSaved().concat(getHistory()).find(function (a) { return a.id === id; });
  return found || null;
}
function showToast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(function () { el.classList.add("hidden"); }, 2400);
}
function setView(html) {
  $("#view").innerHTML = html;
  window.scrollTo(0, 0);
}
function loadingHTML() {
  return '<div class="state-box"><div class="spinner"></div><p>' + t("loading") + "</p></div>";
}
function emptyHTML(iconName, text, extra) {
  return '<div class="state-box"><div class="big">' + icon(iconName, "xl") + "</div><p>" + esc(text) + "</p>" + (extra || "") + "</div>";
}
// Banner shown on top of news pages (sample info or API problem).
function statusBannerHTML() {
  if (state.apiMessage) return '<div class="banner warn">' + icon("triangle-alert") + "<span>" + esc(state.apiMessage) + "</span></div>";
  if (!CONFIG.USE_REAL_API && !CONFIG.USE_SERVER) return '<div class="banner">' + icon("info") + "<span>" + esc(t("sample_note")) + "</span></div>";
  return "";
}
// ========================================
// 7. HELPER FUNCTIONS CODE END
// ========================================


// ========================================
// 8. USER / LOGIN CHECK CODE START
// Accounts are created by login/login.js and stored in
// localStorage. This is NOT secure - it is for learning only.
// FUTURE BACKEND: replace getCurrentUser() with a call to your
// server (for example fetch("/api/me")) and logout() with
// fetch("/api/logout").
// ========================================
function getCurrentUser() {
  const email = localStorage.getItem(KEYS.session) || sessionStorage.getItem(KEYS.session);
  if (!email) return null;
  const users = readJSON(KEYS.users, []);
  return users.find(function (u) { return u.email === email; }) || null;
}
function logout() {
  localStorage.removeItem(KEYS.session);
  sessionStorage.removeItem(KEYS.session);
  window.location.href = "login/login.html";
}
// Saves changes to the logged-in user's account.
function updateCurrentUser(changes) {
  const users = readJSON(KEYS.users, []);
  const oldEmail = state.user.email;
  const index = users.findIndex(function (u) { return u.email === oldEmail; });
  if (index === -1) return false;
  const updated = Object.assign({}, users[index], changes);
  users[index] = updated;
  writeJSON(KEYS.users, users);
  state.user = updated;
  if (updated.email !== oldEmail) {
    // move this user's saved data to the new email
    ["newsbee_saved", "newsbee_history", "newsbee_notifications"].forEach(function (base) {
      const value = localStorage.getItem(base + "_" + oldEmail);
      if (value !== null) {
        localStorage.setItem(base + "_" + updated.email, value);
        localStorage.removeItem(base + "_" + oldEmail);
      }
    });
    if (localStorage.getItem(KEYS.session) === oldEmail) localStorage.setItem(KEYS.session, updated.email);
    if (sessionStorage.getItem(KEYS.session) === oldEmail) sessionStorage.setItem(KEYS.session, updated.email);
  }
  return true;
}
// Same simple (NOT secure) scrambling used in login.js.
function demoHash(password) {
  return btoa(unescape(encodeURIComponent("newsbee:" + password)));
}
// ========================================
// 8. USER / LOGIN CHECK CODE END
// ========================================


// ========================================
// 9. UI: NEWS CARDS CODE START
// cardHTML() is the ONE news card design. It works with sample
// and real news because it only uses the article shape.
// To change the card, edit this function and style.css section 6.
// mode: "saved" or "history" changes the middle button.
// ========================================
// CARD LAYOUT (vertical feed): image on the left (top on mobile),
// category / source / date line, headline, description, buttons.
function saveBtnInner(id) {
  return isSaved(id) ? icon("bookmark-check") + " " + t("saved") : icon("bookmark") + " " + t("save");
}
function cardHTML(a, mode) {
  const placeholder = placeholderImage(a.category);
  const cat = getCategory(a.category) || CATEGORIES[0];
  let middleButton;
  if (mode === "saved") {
    middleButton = '<button class="btn btn-ghost" data-action="remove-saved" data-id="' + esc(a.id) + '">' + icon("trash-2") + " " + t("remove") + "</button>";
  } else if (mode === "history") {
    middleButton = '<button class="btn btn-ghost" data-action="remove-history" data-id="' + esc(a.id) + '">' + icon("trash-2") + " " + t("remove") + "</button>";
  } else {
    middleButton = '<button class="btn btn-ghost" data-action="save" data-id="' + esc(a.id) + '">' + saveBtnInner(a.id) + "</button>";
  }
  const readLine = a.readAt ? '<span class="dot"></span><span>' + t("read") + ": " + timeAgo(a.readAt) + "</span>" : "";
  const breaking = a.category === "breaking";
  return '<article class="card' + (breaking ? " card-breaking" : "") + '">' +
    '<div class="card-img-wrap" data-action="read" data-id="' + esc(a.id) + '"><img class="card-img" src="' + esc(a.image || placeholder) +
    '" data-fallback="' + esc(placeholder) + '" alt="" loading="lazy"></div>' +
    '<div class="card-body">' +
    '<div class="card-top"><span class="tag' + (breaking ? " tag-breaking" : "") + '">' + icon(cat.icon) + " " + esc(catName(a.category)) + "</span>" +
    '<span class="dot"></span><span>' + esc(a.source) + '</span><span class="dot"></span><span>' + timeAgo(a.publishedAt) + "</span>" + readLine + "</div>" +
    '<h3 class="card-title" data-action="read" data-id="' + esc(a.id) + '">' + esc(a.title) + "</h3>" +
    '<p class="card-desc">' + esc(a.description) + "</p>" +
    '<div class="card-actions">' +
    '<button class="btn btn-primary" data-action="read" data-id="' + esc(a.id) + '">' + t("read_more") + icon("arrow-right") + "</button>" +
    middleButton +
    '<button class="btn btn-ghost" data-action="share" data-id="' + esc(a.id) + '">' + icon("share-2") + " " + t("share") + "</button>" +
    "</div></div></article>";
}
function gridHTML(list, mode) {
  return '<div class="feed">' + list.map(function (a) { return cardHTML(a, mode); }).join("") + "</div>";
}
// Small numbered list item (used by Trending / Most Read)
function rankItemHTML(a, rank) {
  return '<li class="rank-item" data-action="read" data-id="' + esc(a.id) + '"><span class="rank">' + rank + "</span><div><h4>" +
    esc(a.title) + "</h4><small>" + esc(catName(a.category)) + " • " + esc(a.source) + " • " +
    a.views.toLocaleString() + " " + t("views") + "</small></div></li>";
}
function rankListHTML(list) {
  return '<ul class="rank-list">' + list.map(function (a, i) { return rankItemHTML(a, i + 1); }).join("") + "</ul>";
}
function sectionHTML(title, body, extraClass) {
  return '<section class="section"><h2 class="section-title">' + title + "</h2>" + body + "</section>";
}
// ========================================
// 9. UI: NEWS CARDS CODE END
// ========================================


// ========================================
// 10. PAGE: HOME CODE START
// Sections: Breaking, Top Headlines, Trending, Latest,
// Recommended, Personalized, Popular Categories, Most Read.
// ========================================
async function renderHome(token) {
  setView(loadingHTML());
  const all = await fetchNews("all");
  let interestNews = [];
  const interests = state.user.interests || [];
  for (let i = 0; i < Math.min(interests.length, 3); i++) {
    interestNews = interestNews.concat(await fetchNews(interests[i]));
  }
  if (token !== state.renderToken) return;
  interestNews = dedupe(interestNews);
  remember(all);
  remember(interestNews);

  const pool = dedupe(all.concat(interestNews));
  const breaking = pool.filter(function (a) { return a.category === "breaking"; }).slice(0, 3);
  const breakingIds = breaking.map(function (a) { return a.id; });
  const topHeadlines = sortByViews(pool).filter(function (a) { return breakingIds.indexOf(a.id) === -1; }).slice(0, 6);
  const trending = pool.slice().sort(function (a, b) {
    const hoursA = (Date.now() - new Date(a.publishedAt)) / 3600000 + 2;
    const hoursB = (Date.now() - new Date(b.publishedAt)) / 3600000 + 2;
    return b.views / hoursB - a.views / hoursA;
  }).slice(0, 5);
  const latest = sortByDate(pool).slice(0, 6);

  const readIds = getHistory().map(function (a) { return a.id; });
  const recommended = sortByViews(interestNews).filter(function (a) { return readIds.indexOf(a.id) === -1; }).slice(0, 4);
  const recIds = recommended.map(function (a) { return a.id; });
  const personal = sortByDate(interestNews).filter(function (a) { return recIds.indexOf(a.id) === -1; }).slice(0, 6);

  const counts = {};
  pool.forEach(function (a) { counts[a.category] = (counts[a.category] || 0) + 1; });
  const catCards = CATEGORIES.map(function (c) {
    return '<a class="cat-card" href="#news/' + c.id + '">' + icon(c.icon) + " " + esc(catName(c.id)) +
      "<small>" + (counts[c.id] || 0) + " " + t("articles_word") + "</small></a>";
  }).join("");

  const interestChips = interests.map(function (id) { return esc(catName(id)); }).join(", ");
  const personalBody = personal.length
    ? '<p class="page-sub">' + t("personalized_hint") + ": " + interestChips + "</p>" + gridHTML(personal)
    : emptyHTML("target", t("no_interest_news"), '<p><a class="btn btn-primary" href="#profile">' + t("nav_profile") + "</a></p>");

  setView(
    '<h1 class="page-title">' + t("welcome") + " " + esc(state.user.name) + "</h1>" + statusBannerHTML() +
    (breaking.length ? sectionHTML('<span class="breaking-label"><span class="pulse-dot"></span>' + t("breaking_news") + "</span>", gridHTML(breaking)) : "") +
    sectionHTML(t("top_headlines"), gridHTML(topHeadlines)) +
    sectionHTML(icon("flame") + " " + t("trending_news"), rankListHTML(trending)) +
    sectionHTML(t("latest_news"), gridHTML(latest)) +
    (recommended.length ? sectionHTML(t("recommended"), gridHTML(recommended)) : "") +
    sectionHTML(t("personalized"), personalBody) +
    sectionHTML(t("popular_categories"), '<div class="grid">' + catCards + "</div>") +
    sectionHTML(icon("eye") + " " + t("most_read"), rankListHTML(sortByViews(pool).slice(0, 5)))
  );
}
// ========================================
// 10. PAGE: HOME CODE END
// ========================================


// ========================================
// 11. PAGE: NEWS CODE START
// URL examples: #news  #news/latest  #news/sports
// ========================================
async function renderNews(token, arg) {
  let category = "all";
  let mode = "all";
  if (arg === "latest") mode = "latest";
  else if (getCategory(arg)) category = arg;

  setView(loadingHTML());
  let list = await fetchNews(category);
  if (token !== state.renderToken) return;
  remember(list);
  list = mode === "latest" ? sortByDate(list) : list;
  state.newsList = list;

  const chips = CATEGORIES.map(function (c) {
    return '<a class="chip ' + (category === c.id ? "active" : "") + '" href="#news/' + c.id + '">' + icon(c.icon) + " " + esc(catName(c.id)) + "</a>";
  }).join("");
  const title = category === "all" ? t("all_news") : catName(category);

  setView(
    '<h1 class="page-title">' + icon("newspaper") + " " + esc(title) + "</h1>" + statusBannerHTML() +
    '<div class="chips" style="margin-bottom:14px">' +
    '<a class="chip ' + (mode === "all" && category === "all" ? "active" : "") + '" href="#news">' + t("all_news") + "</a>" +
    '<a class="chip ' + (mode === "latest" ? "active" : "") + '" href="#news/latest">' + icon("clock") + " " + t("latest") + "</a>" +
    "</div>" +
    '<div class="chips" style="margin-bottom:16px">' + chips + "</div>" +
    '<div class="toolbar"><input id="newsFilterInput" class="text-input" style="flex:1" type="text" placeholder="' + esc(t("filter_placeholder")) + '"></div>' +
    '<div id="newsGrid"></div>'
  );
  renderNewsGrid("");
}
// Re-draws only the cards (used by the live "search within list" box).
function renderNewsGrid(filterText) {
  const q = filterText.trim().toLowerCase();
  const list = state.newsList.filter(function (a) {
    return !q || (a.title + " " + a.description + " " + a.source).toLowerCase().indexOf(q) !== -1;
  });
  $("#newsGrid").innerHTML = list.length ? gridHTML(list) : emptyHTML("search-x", t("no_results"));
}
// ========================================
// 11. PAGE: NEWS CODE END
// ========================================


// ========================================
// 12. PAGE: EXPLORE CODE START
// Topic lists below are sample data. Edit them freely.
// Clicking a topic runs a search for it.
// ========================================
const EXPLORE_TOPICS = {
  trending: ["Artificial Intelligence", "Exam Results", "Weather", "Cricket", "Startup", "Space", "Stock Market", "Health"],
  discussed: [["Online Safety", 1240], ["Smart Cities", 980], ["Jobs", 870], ["Cricket", 760], ["Clean Energy", 640]],
  newTopics: ["Electric Vehicle", "Digital Payments", "Mental Health", "Climate", "Cyber Safety", "Scholarship"]
};
function topicChip(text) {
  return '<a class="chip" href="#search/' + encodeURIComponent(text) + '">#' + esc(text) + "</a>";
}
async function renderExplore(token) {
  setView(loadingHTML());
  const all = await fetchNews("all");
  if (token !== state.renderToken) return;
  remember(all);
  const catChips = CATEGORIES.map(function (c) {
    return '<a class="chip" href="#news/' + c.id + '">' + icon(c.icon) + " " + esc(catName(c.id)) + "</a>";
  }).join("");
  const discussed = '<ul class="rank-list">' + EXPLORE_TOPICS.discussed.map(function (d, i) {
    return '<li class="rank-item" data-action="topic" data-q="' + esc(d[0]) + '"><span class="rank">' + (i + 1) + "</span><div><h4>" +
      esc(d[0]) + "</h4><small>" + d[1].toLocaleString() + " " + t("discussions") + "</small></div></li>";
  }).join("") + "</ul>";
  setView(
    '<h1 class="page-title">' + icon("compass") + " " + t("explore_title") + '</h1><p class="page-sub">' + t("explore_sub") + "</p>" +
    sectionHTML(icon("flame") + " " + t("trending_topics"), '<div class="chips">' + EXPLORE_TOPICS.trending.map(topicChip).join("") + "</div>") +
    sectionHTML(t("popular_categories"), '<div class="chips">' + catChips + "</div>") +
    sectionHTML(icon("message-square") + " " + t("most_discussed"), discussed) +
    sectionHTML(t("popular_headlines"), rankListHTML(sortByViews(all).slice(0, 5))) +
    sectionHTML(icon("sparkles") + " " + t("new_topics"), '<div class="chips">' + EXPLORE_TOPICS.newTopics.map(topicChip).join("") + "</div>")
  );
}
// ========================================
// 12. PAGE: EXPLORE CODE END
// ========================================


// ========================================
// 13. SEARCH CODE START
// The search box in the header sends you to #search/your-words.
// ========================================
async function renderSearch(token, query) {
  $("#searchInput").value = query;
  $("#clearSearch").classList.toggle("hidden", !query);
  setView(loadingHTML());
  const list = query ? await fetchNews("all", query) : [];
  if (token !== state.renderToken) return;
  remember(list);
  setView(
    '<h1 class="page-title">' + icon("search") + " " + t("results_for") + ' "' + esc(query) + '"</h1>' + statusBannerHTML() +
    '<p class="page-sub">' + list.length + " " + t("articles_word") + "</p>" +
    (list.length ? gridHTML(list) : emptyHTML("search-x", t("no_results"),
      '<div class="chips" style="justify-content:center">' + EXPLORE_TOPICS.trending.slice(0, 5).map(topicChip).join("") + "</div>"))
  );
}
function runSearch() {
  const q = $("#searchInput").value.trim();
  if (q) window.location.hash = "#search/" + encodeURIComponent(q);
}
function clearSearch() {
  $("#searchInput").value = "";
  $("#clearSearch").classList.add("hidden");
  if (getRoute().name === "search") window.location.hash = "#news";
  $("#searchInput").focus();
}
// ========================================
// 13. SEARCH CODE END
// ========================================


// ========================================
// 14. PAGE: ARTICLE READING VIEW CODE START
// Opens when you click any news card (#article/ID).
// Also records the article in reading history.
// ========================================
function renderArticle(id) {
  const a = getArticleById(id);
  if (!a) {
    setView(emptyHTML("info", t("not_found"), '<p><a class="btn btn-primary" href="#news">' + t("nav_news") + "</a></p>"));
    return;
  }
  addToHistory(a);
  const placeholder = placeholderImage(a.category);
  const cat = getCategory(a.category) || CATEGORIES[0];
  const paragraphs = (a.content || a.description || "").split(/\n+/).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  const hasLink = a.url && a.url.indexOf("http") === 0;
  const note = hasLink ? t("api_short_note") : t("sample_article_note");
  setView(
    '<article class="article">' +
    '<button class="btn btn-ghost" data-action="back">' + icon("arrow-left") + " " + t("back_to_news") + "</button>" +
    '<h1>' + esc(a.title) + "</h1>" +
    '<div class="article-meta"><span class="tag' + (a.category === "breaking" ? " tag-breaking" : "") + '">' + icon(cat.icon) + " " + esc(catName(a.category)) +
    '</span><span class="meta-item">' + icon("newspaper") + " " + esc(a.source) + '</span><span class="meta-item">' + icon("clock") + " " + formatDate(a.publishedAt) + "</span></div>" +
    '<img class="article-img" src="' + esc(a.image || placeholder) + '" data-fallback="' + esc(placeholder) + '" alt="">' +
    '<div class="article-content">' + paragraphs + "</div>" +
    '<p class="page-sub">' + esc(note) + "</p>" +
    '<div class="article-actions">' +
    (hasLink ? '<a class="btn btn-primary" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer">' + icon("external-link") + " " + t("open_original") + "</a>" : "") +
    '<button class="btn btn-ghost" data-action="save" data-id="' + esc(a.id) + '">' + saveBtnInner(a.id) + "</button>" +
    '<button class="btn btn-ghost" data-action="share" data-id="' + esc(a.id) + '">' + icon("share-2") + " " + t("share") + "</button>" +
    "</div></article>"
  );
}
// ========================================
// 14. PAGE: ARTICLE READING VIEW CODE END
// ========================================


// ========================================
// 15. SAVED NEWS CODE START
// ========================================
function isSaved(id) {
  return getSaved().some(function (a) { return a.id === id; });
}
function toggleSave(article) {
  let list = getSaved();
  if (isSaved(article.id)) {
    list = list.filter(function (a) { return a.id !== article.id; });
    showToast(t("removed_toast"));
  } else {
    list.unshift(Object.assign({}, article, { savedAt: new Date().toISOString() }));
    showToast(t("saved_toast"));
  }
  setSaved(list);
  // update every Save button for this article on screen
  document.querySelectorAll('[data-action="save"][data-id="' + article.id + '"]').forEach(function (btn) {
    btn.innerHTML = saveBtnInner(article.id);
  });
}
function renderSaved() {
  const list = getSaved();
  setView('<h1 class="page-title">' + icon("bookmark") + " " + t("saved_title") + "</h1>" +
    (list.length ? gridHTML(list, "saved") : emptyHTML("bookmark", t("no_saved"), '<p><a class="btn btn-primary" href="#news">' + t("nav_news") + "</a></p>")));
}
// ========================================
// 15. SAVED NEWS CODE END
// ========================================


// ========================================
// 16. READING HISTORY CODE START
// Keeps the last 50 articles you opened.
// ========================================
function addToHistory(article) {
  let list = getHistory().filter(function (a) { return a.id !== article.id; });
  list.unshift(Object.assign({}, article, { readAt: new Date().toISOString() }));
  setHistory(list.slice(0, 50));
}
function renderHistory() {
  const list = getHistory();
  setView('<h1 class="page-title">' + icon("history") + " " + t("history_title") + "</h1>" +
    (list.length
      ? '<div class="toolbar"><button class="btn btn-danger" data-action="clear-history">' + icon("trash-2") + " " + t("clear_history") + "</button></div>" + gridHTML(list, "history")
      : emptyHTML("history", t("no_history"), '<p><a class="btn btn-primary" href="#news">' + t("nav_news") + "</a></p>")));
}
// ========================================
// 16. READING HISTORY CODE END
// ========================================


// ========================================
// 17. NOTIFICATIONS CODE START
// Notifications are sample data + a timer that creates a new
// one every 60 seconds (if allowed in Notification Settings).
// FUTURE SERVER: replace startSimulatedAlerts() with a real
// push / polling call to your backend.
// ========================================
const NOTIF_ICONS = { breaking: "zap", trending: "trending-up", category: "tag", general: "megaphone" }; // Lucide icon names
let notifTab = "all";

function seedNotifications() {
  if (getNotifications() !== null) return;
  // [type, article category, minutes ago]
  const plan = [["breaking", "breaking", 5], ["trending", "technology", 40], ["category", "sports", 130],
                ["general", "education", 400], ["breaking", "weather", 900]];
  const list = plan.map(function (p, i) {
    const art = SAMPLE_NEWS.find(function (a) { return a.category === p[1]; });
    return { id: "n" + Date.now() + i, type: p[0], title: art.title, articleId: art.id,
             time: new Date(Date.now() - p[2] * 60000).toISOString(), read: i > 2 };
  });
  setNotifications(list);
}
function addNotification(type, article) {
  const list = getNotifications() || [];
  list.unshift({ id: "n" + Date.now(), type: type, title: article.title, articleId: article.id, time: new Date().toISOString(), read: false });
  setNotifications(list.slice(0, 50));
  updateBadge();
  showToast(article.title);
  if (getRoute().name === "notifications") renderNotifications();
}
function startSimulatedAlerts() {
  setInterval(function () {
    const types = ["breaking", "trending", "category", "general"];
    const type = types[Math.floor(Math.random() * types.length)];
    if (!getNotifSettings()[type]) return;   // user turned this alert type off
    const pool = SAMPLE_NEWS.filter(function (a) {
      if (type === "category") return (state.user.interests || []).indexOf(a.category) !== -1;
      if (type === "breaking") return a.category === "breaking";
      return true;
    });
    if (!pool.length) return;
    addNotification(type, pool[Math.floor(Math.random() * pool.length)]);
  }, 60000);
}
function updateBadge() {
  const unread = (getNotifications() || []).filter(function (n) { return !n.read; }).length;
  const badge = $("#bellBadge");
  badge.textContent = unread > 9 ? "9+" : unread;
  badge.classList.toggle("hidden", unread === 0);
}
function renderNotifications() {
  let list = getNotifications() || [];
  if (notifTab === "unread") list = list.filter(function (n) { return !n.read; });
  if (notifTab === "history") list = list.filter(function (n) { return n.read; });
  const tabs = [["all", t("tab_all")], ["unread", t("tab_unread")], ["history", t("tab_history")]].map(function (x) {
    return '<button class="chip ' + (notifTab === x[0] ? "active" : "") + '" data-action="notif-tab" data-tab="' + x[0] + '">' + x[1] + "</button>";
  }).join("");
  const items = list.map(function (n) {
    return '<div class="notif ' + (n.read ? "" : "unread") + '" data-action="notif-open" data-nid="' + esc(n.id) + '" data-id="' + esc(n.articleId) + '">' +
      '<span class="notif-icon">' + icon(NOTIF_ICONS[n.type]) + '</span><div class="notif-text"><h4>' + esc(n.title) +
      "</h4><small>" + timeAgo(n.time) + "</small></div>" +
      (n.read ? "" : '<button class="btn btn-ghost" data-action="notif-read" data-nid="' + esc(n.id) + '">' + icon("check") + " " + t("mark_read") + "</button>") + "</div>";
  }).join("");
  setView(
    '<h1 class="page-title">' + icon("bell") + " " + t("notifications_title") + "</h1>" +
    '<div class="toolbar"><button class="btn btn-primary" data-action="notif-mark-all">' + icon("check-check") + " " + t("mark_all_read") + "</button>" +
    '<button class="btn btn-danger" data-action="notif-clear">' + icon("trash-2") + " " + t("clear_all") + "</button></div>" +
    '<div class="chips" style="margin-bottom:16px">' + tabs + "</div>" +
    (items || emptyHTML("bell", t("no_notifications")))
  );
}
function markNotification(nid) {
  const list = getNotifications() || [];
  list.forEach(function (n) { if (n.id === nid) n.read = true; });
  setNotifications(list);
  updateBadge();
}
// ========================================
// 17. NOTIFICATIONS CODE END
// ========================================


// ========================================
// 18. PAGE: PROFILE AND SETTINGS CODE START
// Profile info, interests, language, font size, theme,
// notification settings, change password (demo) and logout.
// ========================================
function renderProfile() {
  const u = state.user;
  const ns = getNotifSettings();
  const fs = localStorage.getItem(KEYS.fontSize) || "medium";
  const interestChecks = CATEGORIES.map(function (c) {
    const on = (u.interests || []).indexOf(c.id) !== -1;
    return '<label class="chip-check"><input type="checkbox" name="interest" value="' + c.id + '"' + (on ? " checked" : "") + "><span>" +
      icon(c.icon) + " " + esc(catName(c.id)) + "</span></label>";
  }).join("");
  const fsRadios = [["small", t("small")], ["medium", t("medium")], ["large", t("large")]].map(function (f) {
    return '<label class="check-row"><input type="radio" name="fontsize" value="' + f[0] + '"' + (fs === f[0] ? " checked" : "") + "> " + f[1] + "</label>";
  }).join("");
  const notifRows = [["breaking", "n_breaking"], ["trending", "n_trending"], ["category", "n_category"], ["general", "n_general"]].map(function (r) {
    return '<label class="check-row"><input type="checkbox" class="notif-toggle" data-key="' + r[0] + '"' + (ns[r[0]] ? " checked" : "") + "> " + t(r[1]) + "</label>";
  }).join("");

  setView(
    '<h1 class="page-title">' + icon("user") + " " + t("profile_title") + "</h1>" +
    // PROFILE PHOTO (upload / remove) START
    '<div class="panel"><div class="profile-head">' +
    '<div class="avatar-edit-wrap">' +
    '<img id="profileAvatar" class="avatar-lg" src="' + esc(u.photo || "images/profile.png") + '" data-fallback="' + esc(avatarFallback(u.name)) + '" alt="">' +
    '<label class="avatar-edit-btn" for="photoInput" title="Change photo">' + icon("camera") + "</label>" +
    '<input id="photoInput" type="file" accept="image/*" hidden>' +
    (u.photo ? '<button type="button" class="avatar-remove-btn" data-action="remove-photo" title="Remove photo">' + icon("x") + "</button>" : "") +
    "</div>" +
    // PROFILE PHOTO (upload / remove) END
    "<div><h2>" + esc(u.name) + "</h2><p>" + esc(u.email) + "</p></div></div></div>" +

    '<div class="panel"><h2>' + t("edit_profile") + '</h2><form id="editProfileForm" class="form-grid">' +
    "<label>" + t("name") + '<input class="text-input" name="name" required minlength="2" value="' + esc(u.name) + '"></label>' +
    "<label>" + t("email") + '<input class="text-input" name="email" type="email" required value="' + esc(u.email) + '"></label>' +
    '<button class="btn btn-primary" type="submit">' + t("save_changes") + "</button></form></div>" +

    '<div class="panel"><h2>' + t("interests_title") + '</h2><form id="interestsForm"><div class="chips" style="margin-bottom:14px">' + interestChecks +
    '</div><button class="btn btn-primary" type="submit">' + t("save_interests") + "</button></form></div>" +

    '<div class="panel"><h2>' + t("settings_title") + "</h2>" +
    '<div class="form-grid"><label>' + t("language") + '<select id="langSelect" class="select"><option value="en"' + (state.lang === "en" ? " selected" : "") +
    '>English</option><option value="hi"' + (state.lang === "hi" ? " selected" : "") + ">हिन्दी (Hindi)</option></select></label></div>" +
    "<h3 style='margin:16px 0 4px'>" + t("font_size") + "</h3>" + fsRadios +
    '<label class="check-row"><input type="checkbox" id="themeToggle"' + (document.documentElement.getAttribute("data-theme") === "dark" ? " checked" : "") + "> " + icon("moon") + " " + t("theme") + "</label>" +
    "<h3 style='margin:16px 0 4px'>" + t("notif_settings") + "</h3>" + notifRows + "</div>" +

    '<div class="panel"><h2>' + t("change_password") + '</h2><p class="page-sub">' + t("pw_demo") + '</p><form id="passwordForm" class="form-grid">' +
    "<label>" + t("old_password") + '<input class="text-input" type="password" name="oldp" required></label>' +
    "<label>" + t("new_password") + '<input class="text-input" type="password" name="newp" required minlength="6"></label>' +
    "<label>" + t("confirm_password") + '<input class="text-input" type="password" name="confirmp" required minlength="6"></label>' +
    '<button class="btn btn-primary" type="submit">' + t("save_changes") + "</button></form></div>" +

    '<button class="btn btn-danger" data-action="logout">' + icon("log-out") + " " + t("logout") + "</button>"
  );
}

function handleEditProfile(form) {
  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim().toLowerCase();
  const users = readJSON(KEYS.users, []);
  const taken = users.some(function (u) { return u.email === email && u.email !== state.user.email; });
  if (taken) { showToast(email + " is already used."); return; }
  updateCurrentUser({ name: name, email: email });
  setupHeaderUser();
  showToast(t("done"));
  renderProfile();
}
function handleInterests(form) {
  const chosen = Array.from(form.querySelectorAll('input[name="interest"]:checked')).map(function (i) { return i.value; });
  if (chosen.length < 1) { showToast("Select at least one interest."); return; }
  updateCurrentUser({ interests: chosen });
  showToast(t("done"));
}
function handlePassword(form) {
  const oldp = form.elements["oldp"].value;
  const newp = form.elements["newp"].value;
  const confirmp = form.elements["confirmp"].value;
  if (demoHash(oldp) !== state.user.passwordHash) { showToast(t("old_password") + " is incorrect."); return; }
  if (newp.length < 6) { showToast("Min 6 characters."); return; }
  if (newp !== confirmp) { showToast("Passwords do not match."); return; }
  updateCurrentUser({ passwordHash: demoHash(newp) });
  form.reset();
  showToast(t("done"));
}
// ----- PROFILE PHOTO UPLOAD START -----
// Resizes the chosen image to max 400px and saves it (as text) in localStorage.
function handlePhotoUpload(file) {
  if (!file) return;
  if (!file.type.startsWith("image/")) { showToast("Please select an image file."); return; }
  if (file.size > 5 * 1024 * 1024) { showToast("Image too large. Max 5 MB."); return; }
  const reader = new FileReader();
  reader.onload = function (event) {
    const img = new Image();
    img.onload = function () {
      const maxSize = 400;
      let w = img.width, h = img.height;
      if (w > h && w > maxSize) { h = h * maxSize / w; w = maxSize; }
      else if (h >= w && h > maxSize) { w = w * maxSize / h; h = maxSize; }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      updateCurrentUser({ photo: canvas.toDataURL("image/jpeg", 0.85) });
      setupHeaderUser();
      showToast(t("done"));
      renderProfile();
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}
// ----- PROFILE PHOTO UPLOAD END -----

// ========================================
// 18. PAGE: PROFILE AND SETTINGS CODE END
// ========================================


// ========================================
// 19. THEME, FONT SIZE, SIDEBAR CODE START
// ========================================
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("#themeBtn").innerHTML = icon(theme === "dark" ? "sun" : "moon");
}
function toggleTheme() {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem(KEYS.theme, next);
  applyTheme(next);
  const box = $("#themeToggle");
  if (box) box.checked = next === "dark";
}
function applyFontSize(size) {
  document.body.classList.remove("font-small", "font-medium", "font-large");
  document.body.classList.add("font-" + size);
}
function isMobile() { return window.innerWidth <= 900; }
function toggleSidebar() {
  if (isMobile()) document.body.classList.toggle("sidebar-open");
  else document.body.classList.toggle("sidebar-collapsed");
}
function closeMobileSidebar() { document.body.classList.remove("sidebar-open"); }
function setupHeaderUser() {
  const img = $("#headerAvatar");
  img.dataset.fallback = avatarFallback(state.user.name);
  img.src = state.user.photo || "images/profile.png";   // uploaded photo, else default
}
// ========================================
// 19. THEME, FONT SIZE, SIDEBAR CODE END
// ========================================


// ========================================
// 20. ROUTER CODE START
// Page changes use the address bar "#" part:
//   #home  #news  #news/sports  #explore  #notifications
//   #saved  #history  #profile  #article/ID  #search/words
// To add a new page: add a case below + a render function.
// ========================================
function getRoute() {
  const raw = window.location.hash.replace(/^#/, "") || "home";
  const parts = raw.split("/");
  let arg = parts.slice(1).join("/");
  try { arg = decodeURIComponent(arg); } catch (error) { /* keep raw text */ }
  return { name: parts[0], arg: arg };
}
function highlightNav(name) {
  const map = { article: "news", search: "news" };
  const active = map[name] || name;
  document.querySelectorAll(".nav-link").forEach(function (link) {
    link.classList.toggle("active", link.dataset.route === active);
  });
}
async function renderRoute() {
  const token = ++state.renderToken;
  const route = getRoute();
  closeMobileSidebar();
  highlightNav(route.name);
  if (route.name !== "article") state.lastListRoute = window.location.hash || "#home";
  if (route.name !== "search") {
    $("#searchInput").value = "";
    $("#clearSearch").classList.add("hidden");
  }
  switch (route.name) {
    case "home":          await renderHome(token); break;
    case "news":          await renderNews(token, route.arg); break;
    case "explore":       await renderExplore(token); break;
    case "notifications": renderNotifications(); break;
    case "saved":         renderSaved(); break;
    case "history":       renderHistory(); break;
    case "profile":       renderProfile(); break;
    case "article":       renderArticle(route.arg); break;
    case "search":        await renderSearch(token, route.arg); break;
    default:              window.location.hash = "#home";
  }
}
// ========================================
// 20. ROUTER CODE END
// ========================================


// ========================================
// 21. EVENTS CODE START
// One click listener handles every button that has a
// data-action attribute (see the HTML strings above).
// ========================================
async function shareArticle(a) {
  const link = a.url && a.url.indexOf("http") === 0 ? a.url : window.location.href.split("#")[0] + "#article/" + a.id;
  if (navigator.share) {
    try { await navigator.share({ title: a.title, text: a.description, url: link }); } catch (error) { /* user cancelled */ }
    return;
  }
  try {
    await navigator.clipboard.writeText(link);
    showToast(t("link_copied"));
  } catch (error) {
    window.prompt("Copy this link:", link);
  }
}

document.addEventListener("click", function (e) {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  const id = el.dataset.id;
  const article = id ? getArticleById(id) : null;

  switch (action) {
    case "read":   window.location.hash = "#article/" + id; break;
    case "save":   if (article) toggleSave(article); break;
    case "share":  if (article) shareArticle(article); break;
    case "back":   window.location.hash = state.lastListRoute || "#home"; break;
    case "topic":  window.location.hash = "#search/" + encodeURIComponent(el.dataset.q); break;
    case "remove-saved":
      setSaved(getSaved().filter(function (a) { return a.id !== id; }));
      showToast(t("removed_toast")); renderSaved(); break;
    case "remove-history":
      setHistory(getHistory().filter(function (a) { return a.id !== id; }));
      renderHistory(); break;
    case "clear-history":
      setHistory([]); renderHistory(); break;
    case "notif-tab":
      notifTab = el.dataset.tab; renderNotifications(); break;
    case "notif-read":
      e.stopPropagation(); markNotification(el.dataset.nid); renderNotifications(); break;
    case "notif-open":
      markNotification(el.dataset.nid);
      if (getArticleById(id)) window.location.hash = "#article/" + id; else renderNotifications();
      break;
    case "notif-mark-all": {
      const list = getNotifications() || [];
      list.forEach(function (n) { n.read = true; });
      setNotifications(list); updateBadge(); renderNotifications(); break;
    }
    case "notif-clear":
      setNotifications([]); updateBadge(); renderNotifications(); break;
    case "remove-photo":
      updateCurrentUser({ photo: "" }); setupHeaderUser(); showToast(t("removed_toast")); renderProfile(); break;
    case "logout": logout(); break;
  }
});

document.addEventListener("submit", function (e) {
  const form = e.target;
  if (form.id === "searchForm")      { e.preventDefault(); runSearch(); }
  else if (form.id === "editProfileForm") { e.preventDefault(); handleEditProfile(form); }
  else if (form.id === "interestsForm")   { e.preventDefault(); handleInterests(form); }
  else if (form.id === "passwordForm")    { e.preventDefault(); handlePassword(form); }
});

document.addEventListener("input", function (e) {
  if (e.target.id === "newsFilterInput") renderNewsGrid(e.target.value);
  if (e.target.id === "searchInput") $("#clearSearch").classList.toggle("hidden", !e.target.value);
});

document.addEventListener("change", function (e) {
  const el = e.target;
  if (el.id === "photoInput") { handlePhotoUpload(el.files && el.files[0]); return; }
  if (el.id === "langSelect") {
    state.lang = el.value;
    localStorage.setItem(KEYS.language, state.lang);
    applyLanguage();
    renderRoute();
  } else if (el.name === "fontsize") {
    localStorage.setItem(KEYS.fontSize, el.value);
    applyFontSize(el.value);
    showToast(t("done"));
  } else if (el.id === "themeToggle") {
    toggleTheme();
  } else if (el.classList.contains("notif-toggle")) {
    const settings = getNotifSettings();
    settings[el.dataset.key] = el.checked;
    setNotifSettings(settings);
    showToast(t("done"));
  }
});

// If an image fails to load, use its backup picture.
document.addEventListener("error", function (e) {
  const img = e.target;
  if (img.tagName !== "IMG") return;
  if (img.dataset.fallback) {
    const backup = img.dataset.fallback;
    img.removeAttribute("data-fallback"); // avoid endless loop
    img.src = backup;
  } else if (img.classList.contains("brand-logo")) {
    img.style.display = "none";
  }
}, true);

window.addEventListener("hashchange", renderRoute);
window.addEventListener("online", function () { showToast("Back online"); });
window.addEventListener("offline", function () { showToast(t("offline_msg")); });
// ========================================
// 21. EVENTS CODE END
// ========================================


// ========================================
// 22. APP START CODE START
// Runs once when the page opens.
// ========================================
function startApp() {
  fillStaticIcons();   // draw the icons that are written in index.html

  // 1. Apply saved preferences first
  applyTheme(localStorage.getItem(KEYS.theme) || "light");
  applyFontSize(localStorage.getItem(KEYS.fontSize) || "medium");

  // 2. Must be logged in, otherwise go to the login page
  state.user = getCurrentUser();
  if (!state.user) {
    localStorage.removeItem(KEYS.session);
    sessionStorage.removeItem(KEYS.session);
    window.location.href = "login/login.html";
    return;
  }

  // 3. Prepare data and header
  remember(SAMPLE_NEWS);
  applyLanguage();
  setupHeaderUser();
  seedNotifications();
  updateBadge();

  // 4. Header buttons
  $("#menuBtn").addEventListener("click", toggleSidebar);
  $("#backdrop").addEventListener("click", closeMobileSidebar);
  $("#themeBtn").addEventListener("click", toggleTheme);
  $("#clearSearch").addEventListener("click", clearSearch);

  // 5. Show the first page and start notification timer
  renderRoute();
  startSimulatedAlerts();
}
startApp();
// ========================================
// 22. APP START CODE END
// ========================================