/**
 * SaklinCodes Gifts — Realistic Christmas Special Wish Template
 * -------------------------------------------------------------
 * Zero-edit customization file!
 * Customers or the SaklinCodes backend can customize everything here
 * OR dynamically override values via URL query parameters:
 *
 * Example URL:
 *   ?to=Priya&from=Saklin&msg=May+your+days+be+merry+and+bright!&theme=midnight-gold&record=0
 *
 * Supported query params:
 *   to, from, headline, msg, year, photo, music, theme, snow, quality,
 *   santa (0/1), cabin (0/1), fireworks (0/1), aurora (0/1),
 *   watermark (0/1), record (0/1), autoplay (0/1)
 */

(function () {
  "use strict";

  var DEFAULT_CONFIG = {
    // --- Personalization ---
    recipientName: "Supriya",
    senderName: "Sam",
    headline: "Merry Christmas",
    message:
      "Supriya, I hope this Christmas brings you countless little reasons to smile, warm moments to remember, and beautiful surprises in the year ahead. May your days be as lovely and bright as the joy you bring to the people around you.",
    subNote: "A little Christmas surprise, made just for you",
    year: "2026",

    // Optional photo URL for the polaroid memory card (default cute anime gift portrait!)
    photoUrl: "assets/supriya-memory-2.jpg",
    photoCaption: "A little moment to make you smile",

    // 2nd Gift Polaroid Memory Notes (3 brand-new unique matching poses — ZERO repeat of 1st gift!)
    secondGiftTitle: "Little Moments, Just for You",
    secondGiftItems: [
      { image: "assets/supriya-memory-1.jpg", note: "A memory worth keeping" },
      { image: "assets/supriya-memory-2.jpg", note: "Keep smiling, Supriya" },
      { image: "assets/supriya-memory-3.jpg", note: "Keep shining in your own way" },
    ],

    // Optional custom MP3 URL (leave "" to use built-in Web Audio Music Box)
    musicUrl: "",

    // --- Visual Theme Presets ---
    // "midnight-gold" | "royal-crimson" | "arctic-aurora"
    themePreset: "midnight-gold",

    // --- Snow Intensity ---
    // "gentle" | "classic" | "heavy"
    snowIntensity: "classic",

    // --- Performance Quality ---
    // "auto" | "ultra" | "high" | "balanced" | "lite"
    quality: "auto",

    // --- Feature Toggles ---
    features: {
      showSanta: true,
      showCabin: true,
      showFireworks: true,
      showAurora: true,
      showWatermark: false,
    },

    // --- Playback Behavior ---
    autoplay: false,   // Skip intro curtain automatically (note: browsers mute audio until user gesture)
    loopWish: true,    // Keep celebrating smoothly in finale

    // --- Branding ---
    brandName: "A Christmas Gift from Sam",
    brandTagline: "Made with care for Supriya",
  };

  var THEME_PRESETS = {
    "midnight-gold": {
      label: "Midnight Gold",
      skyTop: 0x01030a,
      skyMid: 0x03091a,
      skyHorizon: 0x09162e,
      fogColor: 0x030916,
      moonTint: 0xfff5dc,
      auroraA: 0x1fc4ab,
      auroraB: 0x3b6fd8,
      treeLightPrimary: 0xffcf6e,
      treeLightSecondary: 0xff922b,
      treeLightAccent: 0xfff6dc,
      baublePalette: [0xc91f37, 0xe5b95c, 0xf2eee4, 0x9b1c2c, 0xd49b3a],
      fireworkPalette: [0xffd27d, 0xfff2cf, 0xff8a65, 0xc7e0ff],
      accentCss: "#f5c973",
      accentSoftCss: "rgba(245, 201, 115, 0.35)",
      cardBgCss: "rgba(5, 11, 24, 0.62)",
    },
    "royal-crimson": {
      label: "Royal Crimson",
      skyTop: 0x040107,
      skyMid: 0x120510,
      skyHorizon: 0x240c1a,
      fogColor: 0x0e040c,
      moonTint: 0xffe9c8,
      auroraA: 0xd94b6b,
      auroraB: 0xd99641,
      treeLightPrimary: 0xffc966,
      treeLightSecondary: 0xff4757,
      treeLightAccent: 0xfff1d6,
      baublePalette: [0xe01e37, 0xf5cb5c, 0xffffff, 0xb2182b, 0x1f6e43],
      fireworkPalette: [0xff5e78, 0xffd27a, 0xffffff, 0xff9f68],
      accentCss: "#ff9b7a",
      accentSoftCss: "rgba(255, 130, 110, 0.35)",
      cardBgCss: "rgba(18, 6, 14, 0.64)",
    },
    "arctic-aurora": {
      label: "Arctic Aurora",
      skyTop: 0x01050b,
      skyMid: 0x02121d,
      skyHorizon: 0x082636,
      fogColor: 0x03111c,
      moonTint: 0xe6f7ff,
      auroraA: 0x2ad9a0,
      auroraB: 0x3b8be0,
      treeLightPrimary: 0xdff6ff,
      treeLightSecondary: 0x62dcff,
      treeLightAccent: 0xffe69c,
      baublePalette: [0x6fd8ff, 0xf4f9ff, 0xc7a3ff, 0x2e8bc0, 0xffe3a0],
      fireworkPalette: [0x7ff5ff, 0x9cf7c8, 0xffffff, 0xffdf99],
      accentCss: "#8be9ff",
      accentSoftCss: "rgba(139, 233, 255, 0.35)",
      cardBgCss: "rgba(4, 15, 26, 0.62)",
    },
  };

  function parseBool(val, fallback) {
    if (val === null || val === undefined || val === "") return fallback;
    var s = String(val).toLowerCase();
    if (s === "1" || s === "true" || s === "yes" || s === "on") return true;
    if (s === "0" || s === "false" || s === "no" || s === "off") return false;
    return fallback;
  }

  function sanitizeText(val, maxLen) {
    if (typeof val !== "string") return "";
    return val.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen || 280);
  }

  function sanitizeUrl(val) {
    if (!val || typeof val !== "string") return "";
    var trimmed = val.trim();
    if (/^(https?:\/\/|\.\/|\.\.\/|\/)/i.test(trimmed)) return trimmed;
    return "";
  }

  function loadConfig() {
    var cfg = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (e) {
      params = null;
    }

    if (params) {
      if (params.has("to")) cfg.recipientName = sanitizeText(params.get("to"), 48) || cfg.recipientName;
      if (params.has("from")) cfg.senderName = sanitizeText(params.get("from"), 48) || cfg.senderName;
      if (params.has("headline")) cfg.headline = sanitizeText(params.get("headline"), 42) || cfg.headline;
      if (params.has("msg")) cfg.message = sanitizeText(params.get("msg"), 260) || cfg.message;
      if (params.has("sub")) cfg.subNote = sanitizeText(params.get("sub"), 80) || cfg.subNote;
      if (params.has("year")) cfg.year = sanitizeText(params.get("year"), 8) || cfg.year;
      if (params.has("photo")) cfg.photoUrl = sanitizeUrl(params.get("photo"));
      if (params.has("caption")) cfg.photoCaption = sanitizeText(params.get("caption"), 50) || cfg.photoCaption;
      if (params.has("music")) cfg.musicUrl = sanitizeUrl(params.get("music"));

      var t = params.get("theme");
      if (t && THEME_PRESETS[t]) cfg.themePreset = t;

      var s = params.get("snow");
      if (s === "gentle" || s === "classic" || s === "heavy") cfg.snowIntensity = s;

      var q = params.get("quality");
      if (q === "auto" || q === "ultra" || q === "high" || q === "balanced" || q === "lite") {
        cfg.quality = q;
      }

      cfg.features.showSanta = parseBool(params.get("santa"), cfg.features.showSanta);
      cfg.features.showCabin = parseBool(params.get("cabin"), cfg.features.showCabin);
      cfg.features.showFireworks = parseBool(params.get("fireworks"), cfg.features.showFireworks);
      cfg.features.showAurora = parseBool(params.get("aurora"), cfg.features.showAurora);
      cfg.features.showWatermark = parseBool(params.get("watermark"), cfg.features.showWatermark);
      cfg.autoplay = parseBool(params.get("autoplay"), cfg.autoplay);
    }

    // Apply CSS theme custom properties immediately
    var preset = THEME_PRESETS[cfg.themePreset] || THEME_PRESETS["midnight-gold"];
    var root = document.documentElement.style;
    root.setProperty("--accent", preset.accentCss);
    root.setProperty("--accent-soft", preset.accentSoftCss);
    root.setProperty("--card-bg", preset.cardBgCss);

    return cfg;
  }

  /**
   * Auto-detects the ideal quality profile for smooth 30–60 FPS on both
   * flagship laptops and budget low-end Android phones.
   */
  function resolveQuality(requested) {
    if (requested && requested !== "auto") return requested;

    var ua = navigator.userAgent || "";
    var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    var cores = navigator.hardwareConcurrency || (isMobile ? 4 : 6);
    var mem = navigator.deviceMemory || (isMobile ? 3 : 8);
    var pixels = (window.innerWidth || 1280) * (window.innerHeight || 720);

    // Very low-end device detection
    if (mem <= 2 || cores <= 2) return "lite";
    if (isMobile && (mem <= 4 || cores <= 4)) return "balanced";
    if (isMobile) return "balanced";
    if (pixels > 1920 * 1080 && mem >= 8 && cores >= 8) return "ultra";
    return "high";
  }

  window.CHRISTMAS_THEMES = THEME_PRESETS;
  window.CHRISTMAS_CONFIG = loadConfig();
  window.resolveChristmasQuality = resolveQuality;
})();
