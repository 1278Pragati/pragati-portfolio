/* ==========================================================================
   PRAGATI — Interactive Project Showcases
   1. TrueLabel AI: Packaging Back-Panel Ingredient Decoder
   2. Spend Trace: Thermal Receipt Hygiene & Deduplication Inspector
   3. Campus Errands: Pinned Noticeboard & Route Map Flow
   All example data is explicitly illustrative — no fabricated metrics.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. TRUELABEL AI — Illustrative Product Label Decoder
     ------------------------------------------------------------------------ */
  const labelData = {
    granola: {
      name: "Crunch & Honey Bar",
      note: "Illustrative label · ordered by weight (highest first)",
      ingredients: [
        {
          name: "Rolled Oats",
          bar: 86,
          tone: "base",
          badge: "Main Base",
          headline: "Mostly oats — that's what gives it structure.",
          explain: "Because it's listed first, rolled oats make up the largest share of the bar by weight. A familiar whole-grain base."
        },
        {
          name: "Invert Sugar Syrup",
          bar: 58,
          tone: "warn",
          badge: "Added Sugar",
          headline: "A liquid sweetener listed second — right behind oats.",
          explain: "Invert syrup blends glucose and fructose so the bar stays chewy and sweet. Even if the front says 'honey', a syrup listed higher weighs more."
        },
        {
          name: "Maltodextrin",
          bar: 34,
          tone: "warn",
          badge: "Texture / Filler",
          headline: "Starch-derived powder that binds and thickens.",
          explain: "Not table sugar on the box, though the body still breaks it down quickly as a carbohydrate. Worth spotting when scanning labels."
        },
        {
          name: "Honey (3%)",
          bar: 16,
          tone: "info",
          badge: "Percent Clues",
          headline: "Less honey than the front artwork suggests.",
          explain: "When a small percentage appears next to a headline ingredient, everything listed after it weighs even less."
        },
        {
          name: "Tocopherols",
          bar: 8,
          tone: "base",
          badge: "Shelf Life",
          headline: "A Vitamin E family antioxidant.",
          explain: "Sounds intimidating in caps, yet it's commonly added in tiny amounts to help oils stay fresh longer."
        }
      ]
    },
    tea: {
      name: "Peach Iced Tea",
      note: "Illustrative label · ordered by weight (highest first)",
      ingredients: [
        {
          name: "Purified Water",
          bar: 92,
          tone: "base",
          badge: "Main Base",
          headline: "Water makes up almost the entire bottle.",
          explain: "Normal for ready-to-drink beverages — what matters next is the second and third item right behind it."
        },
        {
          name: "Sucrose",
          bar: 52,
          tone: "warn",
          badge: "Plain Name",
          headline: "Simply another word for standard table sugar.",
          explain: "Listing sugar directly after water means sweetness is the second heaviest ingredient in the drink."
        },
        {
          name: "Acidity Regulator (INS 330)",
          bar: 22,
          tone: "info",
          badge: "INS Code",
          headline: "INS 330 is citric acid — the sharp tang.",
          explain: "Adds tartness to balance the sweetness and helps keep the bottled tea stable. Think lemon-juice sharpness."
        },
        {
          name: "Black Tea Extract",
          bar: 12,
          tone: "base",
          badge: "Flavor Base",
          headline: "Concentrated tea solids in a small dose.",
          explain: "Because it sits after sugar and acid, there's much less brewed tea concentrate than you might imagine."
        }
      ]
    },
    crackers: {
      name: "Herb Savory Crackers",
      note: "Illustrative label · ordered by weight (highest first)",
      ingredients: [
        {
          name: "Refined Wheat Flour",
          bar: 84,
          tone: "base",
          badge: "Main Base",
          headline: "Standard milled flour with the bran removed.",
          explain: "Gives the crisp snap you expect from a biscuit, though it has less fiber than whole wheat flour."
        },
        {
          name: "Edible Vegetable Oil (Palm)",
          bar: 48,
          tone: "info",
          badge: "Oil Source",
          headline: "Parentheses tell you which specific oil was used.",
          explain: "Reading past 'vegetable oil' helps consumers notice palm oil vs. sunflower or groundnut oil."
        },
        {
          name: "Yeast Extract",
          bar: 24,
          tone: "warn",
          badge: "Savory Boost",
          headline: "Adds rich umami seasoning without the word MSG.",
          explain: "Derived from baker's yeast; boosts savory flavor alongside salt and herbs."
        },
        {
          name: "Sodium Bicarbonate",
          bar: 10,
          tone: "base",
          badge: "Kitchen Staple",
          headline: "That's just baking soda.",
          explain: "Used in small amounts so the cracker dough puffs slightly and bakes airy instead of dense."
        }
      ]
    }
  };

  const labelRoot = document.querySelector("[data-truelabel]");
  if (labelRoot) {
    const switchBtns = labelRoot.querySelectorAll("[data-product]");
    const packTitle = labelRoot.querySelector("[data-pack-title]");
    const packNote = labelRoot.querySelector("[data-pack-note]");
    const ingContainer = labelRoot.querySelector("[data-ing-list]");
    const decBadge = labelRoot.querySelector("[data-dec-badge]");
    const decHead = labelRoot.querySelector("[data-dec-head]");
    const decText = labelRoot.querySelector("[data-dec-text]");

    function renderDecoder(item) {
      decBadge.textContent = item.badge;
      decBadge.className = "decoder-badge decoder-badge--" + item.tone;
      decHead.textContent = item.headline;
      decText.textContent = item.explain;
    }

    function renderProduct(key) {
      const prod = labelData[key];
      if (!prod) return;
      packTitle.textContent = prod.name;
      packNote.textContent = prod.note;
      switchBtns.forEach((b) => {
        const active = b.getAttribute("data-product") === key;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      ingContainer.innerHTML = "";
      prod.ingredients.forEach((ing, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ing-row" + (idx === 0 ? " is-selected" : "");
        btn.setAttribute("data-tone", ing.tone);
        btn.setAttribute("aria-pressed", String(idx === 0));
        btn.innerHTML = `
          <span class="ing-rank">0${idx + 1}</span>
          <span class="ing-name">${ing.name}</span>
          <span class="ing-bar-track" aria-hidden="true">
            <span class="ing-bar-fill" style="width:${ing.bar}%"></span>
          </span>
        `;
        btn.addEventListener("click", () => {
          ingContainer.querySelectorAll(".ing-row").forEach((r) => {
            r.classList.remove("is-selected");
            r.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-selected");
          btn.setAttribute("aria-pressed", "true");
          renderDecoder(ing);
        });
        ingContainer.appendChild(btn);
      });

      renderDecoder(prod.ingredients[0]);
    }

    switchBtns.forEach((btn) => {
      btn.addEventListener("click", () => renderProduct(btn.getAttribute("data-product")));
    });
    renderProduct("granola");
  }

  /* ------------------------------------------------------------------------
     2. SPEND TRACE — Receipt Pipeline Toggle
     ------------------------------------------------------------------------ */
  const spendStages = {
    raw: {
      hashText: "FILE: statement_march_export(2).csv",
      hashStatus: "UNCHECKED",
      rows: [
        {
          merchant: "UPI/DR/409182/CHAI POINT BLR**8842",
          amt: "₹180.00",
          meta: "04 Mar · messy raw string · card digits exposed",
          cls: ""
        },
        {
          merchant: "UPI/DR/409182/CHAI POINT BLR**8842",
          amt: "₹180.00",
          meta: "04 Mar · uploaded again in overlapping CSV",
          cls: ""
        },
        {
          merchant: "POS*METRO-CARD-RELOAD-REF#99281",
          amt: "₹500.00",
          meta: "05 Mar · raw ref noise · uncategorized",
          cls: ""
        }
      ],
      note: "<strong>Problem:</strong> Real exports are messy. Uploading an overlapping file quietly double-counts coffee and leaves sensitive card digits sitting around."
    },
    dedup: {
      hashText: "SHA-256: 9f4c...a81d · MATCHED",
      hashStatus: "DUPLICATE CAUGHT",
      rows: [
        {
          merchant: "UPI/DR/409182/CHAI POINT BLR**8842",
          amt: "₹180.00",
          meta: "FP: sha256(date|amt|norm_merchant) → KEEP #1",
          cls: ""
        },
        {
          merchant: "UPI/DR/409182/CHAI POINT BLR**8842",
          amt: "₹180.00",
          meta: "× SAME FINGERPRINT — SKIPPED BY SPRING BOOT",
          cls: "r-row--dup"
        },
        {
          merchant: "POS*METRO-CARD-RELOAD-REF#99281",
          amt: "₹500.00",
          meta: "FP: sha256(date|amt|norm_merchant) → KEEP #2",
          cls: ""
        }
      ],
      note: "<strong>Step 2:</strong> First a file-level hash checks if the whole sheet was seen before. Then per-row transaction fingerprinting catches sneaky overlapping duplicates."
    },
    clean: {
      hashText: "SANITIZED · PII MASKED",
      hashStatus: "READY FOR INSIGHTS",
      rows: [
        {
          merchant: "Chai Point",
          amt: "₹180.00",
          meta: "04 Mar · Food & Drink · digits stripped",
          cls: "r-row--clean"
        },
        {
          merchant: "Metro Card Reload",
          amt: "₹500.00",
          meta: "05 Mar · Commute · ref ID removed",
          cls: "r-row--clean"
        }
      ],
      note: "<strong>Clean Ledger:</strong> Only sanitized, deduplicated entries reach the AI layer — so expense summaries are grounded in trustworthy data, not raw bank clutter."
    }
  };

  const spendRoot = document.querySelector("[data-spendtrace]");
  if (spendRoot) {
    const stageBtns = spendRoot.querySelectorAll("[data-stage]");
    const hashFile = spendRoot.querySelector("[data-hash-file]");
    const hashStatus = spendRoot.querySelector("[data-hash-status]");
    const rowsWrap = spendRoot.querySelector("[data-receipt-rows]");
    const noteBox = spendRoot.querySelector("[data-receipt-note]");

    function renderStage(key) {
      const stage = spendStages[key];
      if (!stage) return;
      stageBtns.forEach((b) => {
        const active = b.getAttribute("data-stage") === key;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      hashFile.textContent = stage.hashText;
      hashStatus.textContent = stage.hashStatus;
      rowsWrap.innerHTML = stage.rows
        .map(
          (r) => `
          <div class="r-row ${r.cls}">
            <span class="r-row__merchant">${r.merchant}</span>
            <span class="r-row__amt">${r.amt}</span>
            <span class="r-row__meta">${r.meta}</span>
          </div>`
        )
        .join("");
      noteBox.innerHTML = stage.note;
    }

    stageBtns.forEach((btn) => {
      btn.addEventListener("click", () => renderStage(btn.getAttribute("data-stage")));
    });
    renderStage("dedup");
  }

  /* ------------------------------------------------------------------------
     3. CAMPUS ERRANDS — Noticeboard Slips & SVG Map Path Flow
     ------------------------------------------------------------------------ */
  const errandData = {
    print: {
      routeId: "route-print",
      flow: "Angular → JWT Auth (RBAC) → Spring Boot REST → PostgreSQL → WebSocket",
      detail: "A requester posts a print pickup near Hostel A; Spring Security checks role access and WebSockets broadcast live updates from 'accepted' to 'delivered'."
    },
    coffee: {
      routeId: "route-coffee",
      flow: "Angular → DTO Validation → Spring Boot Service → PostgreSQL → WebSocket",
      detail: "Transactional persistence in PostgreSQL guarantees two runners never claim the same canteen request twice while WebSockets update status live."
    },
    lab: {
      routeId: "route-lab",
      flow: "Angular → JWT Guard (Requester / Runner) → Spring Boot → Live Status Push",
      detail: "Role-based JWT guards ensure only verified requesters and assigned runners can update or close out a handover at the CS Block."
    }
  };

  const campusRoot = document.querySelector("[data-campus]");
  if (campusRoot) {
    const slips = campusRoot.querySelectorAll("[data-errand]");
    const routes = campusRoot.querySelectorAll(".map-route-path");
    const flowSteps = campusRoot.querySelector("[data-flow-steps]");
    const flowDetail = campusRoot.querySelector("[data-flow-detail]");

    function selectErrand(key) {
      const data = errandData[key];
      if (!data) return;
      slips.forEach((s) => {
        const active = s.getAttribute("data-errand") === key;
        s.classList.toggle("is-active", active);
        s.setAttribute("aria-pressed", String(active));
      });
      routes.forEach((r) => {
        r.classList.toggle("is-active", r.id === data.routeId);
      });
      flowSteps.textContent = data.flow;
      flowDetail.textContent = data.detail;
    }

    slips.forEach((s) => {
      s.addEventListener("click", () => selectErrand(s.getAttribute("data-errand")));
    });
    selectErrand("print");
  }
})();
