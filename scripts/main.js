/* ==========================================================================
   PRAGATI — Core Editorial & Tactile Interactions (v2)
   Includes draggable "17 interests" collage stickers + playful ink stamp!
   ========================================================================== */

(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove("is-visible"), 3200);
  }
  window.showEditorialToast = showToast;

  /* ------------------------------------------------------------------------
     Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  if (header) {
    const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 18);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Mobile Editorial Drawer
     ------------------------------------------------------------------------ */
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  const closeBtn = document.querySelector("[data-drawer-close]");

  function setDrawer(open) {
    if (!drawer || !toggleBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    toggleBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && closeBtn) closeBtn.focus();
    if (!open) toggleBtn.focus();
  }

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setDrawer(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawer(false);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll-Spy for Active Nav Link
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  if (navLinks.length && "IntersectionObserver" in window) {
    const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
        });
      },
      { rootMargin: "-30% 0px -58% 0px", threshold: 0.01 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ------------------------------------------------------------------------
     Gentle Print Reveals
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (isReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-in"));
    } else {
      const ro = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              ro.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
      );
      revealEls.forEach((el) => ro.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     Interactive Draggable Collage Desk ("17 Interests") + Shuffle Button
     ------------------------------------------------------------------------ */
  const desk = document.querySelector("[data-collage-desk]");
  const shuffleBtn = document.querySelector("[data-shuffle-desk]");
  if (desk) {
    const stickers = Array.from(desk.querySelectorAll(".desk-sticker"));
    let topZ = 10;

    function layoutStickers(randomize) {
      const w = desk.clientWidth;
      const h = desk.clientHeight;
      const presets = [
        [0.06, 0.09, -6],
        [0.44, 0.07, 5],
        [0.14, 0.30, 4],
        [0.52, 0.28, -5],
        [0.05, 0.54, -4],
        [0.48, 0.52, 6],
        [0.20, 0.74, -3],
        [0.56, 0.73, 4]
      ];
      stickers.forEach((el, i) => {
        const sw = el.offsetWidth || 140;
        const sh = el.offsetHeight || 42;
        const maxLeft = Math.max(12, w - sw - 16);
        const maxTop = Math.max(12, h - sh - 22);
        let x, y, rot;
        if (randomize) {
          x = 12 + Math.random() * maxLeft;
          y = 12 + Math.random() * maxTop;
          rot = (Math.random() * 18 - 9).toFixed(1);
        } else {
          const p = presets[i % presets.length];
          x = Math.min(maxLeft, Math.max(10, p[0] * w));
          y = Math.min(maxTop, Math.max(10, p[1] * h));
          rot = p[2];
        }
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.style.transform = `rotate(${rot}deg)`;
        el.dataset.rot = String(rot);
      });
    }

    layoutStickers(false);
    window.addEventListener("resize", () => layoutStickers(false));

    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        layoutStickers(true);
        showToast("Brain shuffled — drag any note around!");
      });
    }

    stickers.forEach((sticker) => {
      let dragging = false;
      let startX = 0, startY = 0, origX = 0, origY = 0;

      sticker.addEventListener("pointerdown", (e) => {
        dragging = true;
        topZ += 1;
        sticker.style.zIndex = String(topZ);
        sticker.classList.add("is-dragging");
        sticker.setPointerCapture(e.pointerId);
        startX = e.clientX;
        startY = e.clientY;
        origX = parseFloat(sticker.style.left) || 0;
        origY = parseFloat(sticker.style.top) || 0;
      });

      sticker.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const maxLeft = Math.max(0, desk.clientWidth - sticker.offsetWidth);
        const maxTop = Math.max(0, desk.clientHeight - sticker.offsetHeight);
        const nx = Math.min(maxLeft, Math.max(0, origX + (e.clientX - startX)));
        const ny = Math.min(maxTop, Math.max(0, origY + (e.clientY - startY)));
        sticker.style.left = `${nx}px`;
        sticker.style.top = `${ny}px`;
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        sticker.classList.remove("is-dragging");
        sticker.style.transform = `rotate(${sticker.dataset.rot || 0}deg)`;
      };
      sticker.addEventListener("pointerup", endDrag);
      sticker.addEventListener("pointercancel", endDrag);
    });
  }

  /* ------------------------------------------------------------------------
     Playful Rubber-Stamp Mode Button (Hero Easter Egg)
     ------------------------------------------------------------------------ */
  const stampTrigger = document.querySelector("[data-stamp-btn]");
  const stampWords = [
    { text: "curious ★", color: "#1b45d6" },
    { text: "let's build!", color: "#e03c2a" },
    { text: "chai first", color: "#1f5f47" },
    { text: "17 tabs!", color: "#171412" },
    { text: "no templates", color: "#e03c2a" }
  ];
  let stampIdx = 0;

  if (stampTrigger) {
    stampTrigger.addEventListener("click", (e) => {
      const pick = stampWords[stampIdx % stampWords.length];
      stampIdx += 1;
      const rect = stampTrigger.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "dropped-stamp";
      s.textContent = pick.text;
      s.style.color = pick.color;
      s.style.background = "#fffcf5";
      const rx = rect.left + rect.width / 2 + (Math.random() * 140 - 70);
      const ry = rect.top - 16 - Math.random() * 36;
      s.style.left = `${Math.min(window.innerWidth - 70, Math.max(70, rx))}px`;
      s.style.top = `${Math.max(90, ry)}px`;
      s.style.setProperty("--rot", `${Math.random() * 20 - 10}deg`);
      document.body.appendChild(s);
      window.setTimeout(() => s.remove(), 1450);
      e.stopPropagation();
    });
  }

  /* ------------------------------------------------------------------------
     Hydrate Contact & Project Placeholder Links from site-config.js
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-email-value]").forEach((el) => {
    if (cfg.email) {
      el.textContent = cfg.emailIsPlaceholder ? `${cfg.email} (placeholder)` : cfg.email;
    }
  });

  document.querySelectorAll("[data-action='email']").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (cfg.emailIsPlaceholder) {
        showToast("Placeholder email — update scripts/site-config.js with yours");
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cfg.email).then(
          () => showToast(`Copied: ${cfg.email}`),
          () => { window.location.href = `mailto:${cfg.email}`; }
        );
      } else {
        window.location.href = `mailto:${cfg.email}`;
      }
    });
  });

  function wireExternalLink(selector, url, emptyMessage) {
    document.querySelectorAll(selector).forEach((el) => {
      if (url) {
        el.setAttribute("href", url);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          showToast(emptyMessage);
        });
      }
    });
  }

  wireExternalLink("[data-link='linkedin']", cfg.linkedinUrl, "LinkedIn placeholder — add URL in scripts/site-config.js");
  wireExternalLink("[data-link='github']", cfg.githubUrl, "GitHub placeholder — add URL in scripts/site-config.js");

  document.querySelectorAll("[data-link='resume']").forEach((el) => {
    if (cfg.resumeAvailable && cfg.resumeUrl) {
      el.setAttribute("href", el.getAttribute("data-prefix") ? el.getAttribute("data-prefix") + cfg.resumeUrl : cfg.resumeUrl);
      el.setAttribute("download", "");
    } else {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Drop resume.pdf in assets/ & flip resumeAvailable in site-config.js");
      });
    }
  });

  Object.entries(cfg.projects || {}).forEach(([key, links]) => {
    wireExternalLink(`[data-project-github='${key}']`, links.githubUrl, "GitHub repo placeholder — add link in scripts/site-config.js");
    wireExternalLink(`[data-project-live='${key}']`, links.liveUrl, "Live demo placeholder — add URL in scripts/site-config.js");
  });

  document.querySelectorAll("[data-scroll-top]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: isReducedMotion ? "auto" : "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     Cursor Stamp (only over [data-cursor-label] zones)
     ------------------------------------------------------------------------ */
  if (isFinePointer && !isReducedMotion) {
    const zones = document.querySelectorAll("[data-cursor-label]");
    if (zones.length) {
      const stamp = document.createElement("div");
      stamp.className = "cursor-stamp";
      stamp.setAttribute("aria-hidden", "true");
      document.body.appendChild(stamp);

      let active = false;
      zones.forEach((zone) => {
        zone.addEventListener("pointerenter", () => {
          active = true;
          stamp.textContent = zone.getAttribute("data-cursor-label");
          stamp.classList.add("is-active");
        });
        zone.addEventListener("pointerleave", () => {
          active = false;
          stamp.classList.remove("is-active");
        });
        zone.addEventListener("pointermove", (e) => {
          if (!active) return;
          stamp.style.left = e.clientX + "px";
          stamp.style.top = e.clientY + "px";
        });
      });
    }
  }
})();
