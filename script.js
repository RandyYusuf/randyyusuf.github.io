(function () {
  "use strict";

  const root = document.documentElement;
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer =
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const scrollProgress = document.getElementById("scroll-progress");
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-status");
  const contactForm = document.getElementById("contact-form");
  const toastEl = document.getElementById("toast");

  /* ------------------------------------------------------------------------
     Anonymized Data: Hero Blueprint Pipelines & Case Studies (NDA-Safe)
     ------------------------------------------------------------------------ */
  const BLUEPRINTS = {
    renewal: {
      caseId: "renewal",
      note: "Validates uploaded workbooks in PHP, updates policy status through SQL Server stored procedures, and generates PDF renewal notices automatically.",
      steps: [
        { title: "Excel Upload", sub: "Batch policy spreadsheet intake" },
        {
          title: "PHP Validation & SQL Stored Proc",
          sub: "Row validation & SQL Server execution",
        },
        {
          title: "In-Force Update + Auto PDF",
          sub: "Status update & formatted renewal notices",
        },
      ],
    },
    scheduler: {
      caseId: "scheduler",
      note: "Runs scheduled billing reminders and Excel-driven renewal campaigns through the Mekari Qontak REST API without manual dispatch.",
      steps: [
        { title: "Cron / Task Scheduler", sub: "Timed background trigger" },
        {
          title: "Billing & Renewal Batch",
          sub: "SQL Server query & Excel target list",
        },
        {
          title: "Mekari Qontak REST API",
          sub: "Automated WhatsApp notification delivery",
        },
      ],
    },
    geotagging: {
      caseId: "geotagging",
      note: "Resolves field survey addresses into coordinates with Google Geocoding API and renders draggable Leaflet.js pins for exact placement.",
      steps: [
        { title: "Survey Address", sub: "Text input from vehicle survey" },
        {
          title: "Google Geocoding API",
          sub: "Address-to-coordinate lookup",
        },
        {
          title: "Draggable Leaflet.js Pin",
          sub: "Interactive lat/lng refinement",
        },
      ],
    },
  };

  const CASE_STUDIES = {
    renewal: {
      index: "01",
      title: "Bulk Policy Renewal & Automated PDF Engine",
      flow: [
        { icon: "file", label: "Excel Upload", detail: "Ops workbook intake" },
        { icon: "code", label: "PHP Validator", detail: "Schema & field checks" },
        { icon: "db", label: "SQL Stored Proc", detail: "Renewal & in-force write" },
        { icon: "doc", label: "PDF Generator", detail: "Formatted renewal notice" },
      ],
      context:
        "Operations teams previously processed policy renewals and in-force updates record by record, which slowed down high-volume cycles and left room for manual data entry errors.",
      approach:
        "Built an Excel-upload pipeline in PHP that validates incoming rows upfront, executes batched updates through SQL Server stored procedures, and triggers automated PDF renewal notice generation in one workflow.",
      responsibilities: [
        "Built Excel parsing and row-level validation logic compatible across PHP 7.x–8.x environments.",
        "Wrote and tuned Microsoft SQL Server stored procedures for bulk renewal and in-force status transitions.",
        "Implemented automated PDF template rendering for standardized renewal notices.",
        "Ran unit tests and supported business users through UAT sign-off and production deployment.",
      ],
      stack: [
        "PHP",
        "Microsoft SQL Server",
        "Stored Procedures",
        "Excel Processing",
        "PDF Generation",
      ],
    },
    scheduler: {
      index: "02",
      title: "Automated Billing & Renewal Notification Scheduler",
      flow: [
        { icon: "clock", label: "Task Scheduler", detail: "Recurring job trigger" },
        { icon: "code", label: "PHP Worker", detail: "SQL query / Excel batch" },
        { icon: "layers", label: "Payload Builder", detail: "Template & recipient map" },
        { icon: "send", label: "Mekari Qontak API", detail: "WhatsApp dispatch" },
      ],
      context:
        "Recurring billing reminders and policy renewal outreach relied on manual tracking, making consistent customer follow-up hard to maintain at scale.",
      approach:
        "Implemented scheduled PHP jobs that pull due accounts from SQL Server alongside an Excel-driven campaign uploader, sending structured WhatsApp messages through the Mekari Qontak REST API.",
      responsibilities: [
        "Built scheduled billing reminder jobs and Excel-based batch outreach workflows.",
        "Integrated Mekari Qontak REST API endpoints with structured request payloads tested in Postman.",
        "Handled server configuration (php.ini, WampServer, task scheduling) for predictable execution.",
        "Collaborated with business users during UAT to verify message templates and timing.",
      ],
      stack: [
        "PHP",
        "Task Scheduler",
        "REST API",
        "Mekari Qontak",
        "SQL Server",
      ],
    },
    geotagging: {
      index: "03",
      title: "Interactive Geotagging & Vehicle Survey Mapping Module",
      flow: [
        { icon: "doc", label: "Survey Address", detail: "Form text input" },
        { icon: "globe", label: "Geocoding API", detail: "Lat / Lng resolution" },
        { icon: "pin", label: "Leaflet.js Map", detail: "Draggable marker pin" },
        { icon: "db", label: "Saved Coords", detail: "Verified survey record" },
      ],
      context:
        "Text-only vehicle survey addresses were frequently imprecise, requiring field teams to clarify exact inspection locations manually.",
      approach:
        "Paired the Google Maps/Geocoding API with an interactive Leaflet.js map so submitted addresses resolve automatically to initial coordinates that operators can refine by dragging the marker pin.",
      responsibilities: [
        "Integrated Google Maps/Geocoding API lookups to translate street addresses into latitude and longitude.",
        "Built interactive Leaflet.js map rendering with draggable pins that keep form coordinate inputs in sync.",
        "Handled missing or ambiguous geocoding responses with clean manual pin fallback.",
        "Verified usability with internal survey operators during UAT and production rollout.",
      ],
      stack: [
        "PHP",
        "JavaScript",
        "Google Maps/Geocoding API",
        "Leaflet.js",
      ],
    },
    portals: {
      index: "04",
      title: "Multi-Product Insurance Portals & Partner Price-Mapping UI",
      flow: [
        { icon: "layout", label: "Product Landing", detail: "Customer entry pages" },
        { icon: "layers", label: "Price-Range Map", detail: "Product-to-coverage UI" },
        { icon: "code", label: "PHP Controllers", detail: "Plan & form handling" },
        { icon: "db", label: "SQL Backend", detail: "Rate & policy lookup" },
      ],
      context:
        "Multiple insurance verticals and partner workflows needed clear web interfaces for customers and staff, including a reliable way to match retail product prices to eligible coverage tiers.",
      approach:
        "Designed and built responsive HTML5/CSS3/JavaScript interfaces backed by PHP across 4+ insurance applications, covering customer landing pages, specialty asset and pet portals, and a structured price-mapping interface.",
      responsibilities: [
        "Designed and built responsive frontend views across desktop and mobile browsers.",
        "Implemented a product-to-coverage price-mapping UI translating retail price bands into eligible plans.",
        "Maintained compatibility across PHP 7.x–8.x server environments and local WampServer setups.",
        "Worked directly with business stakeholders on layout feedback, UAT bug fixes, and releases.",
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "PHP", "Responsive UI"],
    },
  };

  /* ------------------------------------------------------------------------
     Floating Toast Notification
     ------------------------------------------------------------------------ */
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !message) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  function syncThemeButton(theme) {
    if (!themeToggle) return;
    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  syncThemeButton(root.getAttribute("data-theme") || "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme =
        root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      syncThemeButton(nextTheme);
      showToast(
        nextTheme === "dark" ? "Dark mode enabled" : "Light mode enabled"
      );
      try {
        localStorage.setItem("theme", nextTheme);
      } catch {
        // Ignore storage errors in restricted browsing modes.
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation
     ------------------------------------------------------------------------ */
  function closeMenu() {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const opening = !primaryNav.classList.contains("is-open");
      primaryNav.classList.toggle("is-open", opening);
      menuToggle.setAttribute("aria-expanded", String(opening));
      menuToggle.setAttribute(
        "aria-label",
        opening ? "Close navigation menu" : "Open navigation menu"
      );
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("is-open") &&
        !primaryNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    const desktopMedia = window.matchMedia("(min-width: 768px)");
    if (desktopMedia.addEventListener) {
      desktopMedia.addEventListener("change", (event) => {
        if (event.matches) closeMenu();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Bar & Active Section Indicator
     ------------------------------------------------------------------------ */
  const trackedSections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function setActiveNav(activeId) {
    navLinks.forEach((link) => {
      const isMatch =
        Boolean(activeId) && link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  let scrollTicking = false;

  function updateOnScroll() {
    scrollTicking = false;
    const scrollY = window.scrollY;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    if (scrollProgress) {
      const ratio = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }

    if (!trackedSections.length) return;
    if (scrollY < 100) {
      setActiveNav(null);
      return;
    }
    if (maxScroll > 0 && scrollY >= maxScroll - 4) {
      setActiveNav(trackedSections[trackedSections.length - 1].id);
      return;
    }

    let currentId = null;
    for (const section of trackedSections) {
      if (section.getBoundingClientRect().top <= 140) {
        currentId = section.id;
      }
    }
    setActiveNav(currentId);
  }

  function scheduleScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  window.addEventListener("resize", scheduleScrollUpdate, { passive: true });
  updateOnScroll();

  /* ------------------------------------------------------------------------
     Hero Interactive System Blueprint Tabs
     ------------------------------------------------------------------------ */
  const bpTabs = Array.from(document.querySelectorAll(".bp-tab"));
  const bpPanel = document.getElementById("bp-panel");
  const bpFlow = document.getElementById("bp-flow");
  const bpNote = document.getElementById("bp-note");
  const bpInspectBtn = document.getElementById("bp-inspect-btn");

  function createArrowSvg(isVertical) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const path1 = document.createElementNS(svgNS, "path");
    const path2 = document.createElementNS(svgNS, "path");
    if (isVertical) {
      path1.setAttribute("d", "M12 4v14");
      path2.setAttribute("d", "m7 13 5 5 5-5");
    } else {
      path1.setAttribute("d", "M5 12h14");
      path2.setAttribute("d", "m13 6 6 6-6 6");
    }
    svg.append(path1, path2);
    return svg;
  }

  function renderBlueprint(pipelineKey, animate) {
    const data = BLUEPRINTS[pipelineKey];
    if (!data || !bpFlow || !bpNote || !bpPanel) return;

    bpTabs.forEach((tab) => {
      const isSelected = tab.getAttribute("data-pipeline") === pipelineKey;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
      tab.setAttribute("tabindex", isSelected ? "0" : "-1");
      if (isSelected) {
        bpPanel.setAttribute("aria-labelledby", tab.id);
      }
    });

    bpFlow.innerHTML = "";
    data.steps.forEach((step, idx) => {
      const li = document.createElement("li");
      li.className = "bp-step";

      const badge = document.createElement("span");
      badge.className = "bp-step-index";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = `0${idx + 1}`;

      const body = document.createElement("div");
      body.className = "bp-step-body";

      const title = document.createElement("span");
      title.className = "bp-step-title";
      title.textContent = step.title;

      const sub = document.createElement("span");
      sub.className = "bp-step-sub";
      sub.textContent = step.sub;

      body.append(title, sub);
      li.append(badge, body);
      bpFlow.appendChild(li);

      if (idx < data.steps.length - 1) {
        const conn = document.createElement("li");
        conn.className = "bp-connector";
        conn.setAttribute("aria-hidden", "true");
        conn.appendChild(createArrowSvg(true));
        bpFlow.appendChild(conn);
      }
    });

    bpNote.textContent = data.note;
    if (bpInspectBtn) {
      bpInspectBtn.setAttribute("data-case-id", data.caseId);
    }

    if (animate && !prefersReducedMotion) {
      bpFlow.classList.remove("is-animating");
      void bpFlow.offsetWidth;
      bpFlow.classList.add("is-animating");
    }
  }

  bpTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      renderBlueprint(tab.getAttribute("data-pipeline"), true);
    });

    tab.addEventListener("keydown", (event) => {
      let targetIdx = null;
      if (event.key === "ArrowRight") targetIdx = (index + 1) % bpTabs.length;
      else if (event.key === "ArrowLeft")
        targetIdx = (index - 1 + bpTabs.length) % bpTabs.length;
      else if (event.key === "Home") targetIdx = 0;
      else if (event.key === "End") targetIdx = bpTabs.length - 1;

      if (targetIdx !== null) {
        event.preventDefault();
        const nextTab = bpTabs[targetIdx];
        renderBlueprint(nextTab.getAttribute("data-pipeline"), true);
        nextTab.focus();
      }
    });
  });

  /* ------------------------------------------------------------------------
     Selected Work Category Filters & Interactive Skill Cross-Highlighting
     ------------------------------------------------------------------------ */
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const workCards = Array.from(document.querySelectorAll(".work-card"));
  const timelineItems = Array.from(document.querySelectorAll(".timeline-item"));
  const workFilterStatus = document.getElementById("work-filter-status");
  const skillChips = Array.from(document.querySelectorAll(".skill-chip"));
  const skillsBanner = document.getElementById("skills-filter-banner");
  const skillsBannerText = document.getElementById("skills-banner-text");
  const skillsBannerJump = document.getElementById("skills-banner-jump");
  const workSkillBanner = document.getElementById("work-skill-banner");
  const workSkillBannerText = document.getElementById("work-skill-banner-text");
  const clearSkillBtns = Array.from(
    document.querySelectorAll("[data-clear-skill]")
  );

  let activeCategory = "all";
  let activeSkillKey = null;

  function applyCategoryFilter(category, announce) {
    activeCategory = category;

    filterPills.forEach((pill) => {
      const isMatch = pill.getAttribute("data-filter") === category;
      pill.classList.toggle("is-active", isMatch);
      pill.setAttribute("aria-pressed", String(isMatch));
    });

    let visibleCount = 0;
    workCards.forEach((card) => {
      const categories = (card.getAttribute("data-categories") || "").split(/\s+/);
      const show = category === "all" || categories.includes(category);
      const wasHidden = card.hidden;
      card.hidden = !show;
      if (show) {
        visibleCount += 1;
        card.classList.add("is-revealed");
        if (wasHidden && !prefersReducedMotion) {
          card.classList.remove("is-filtering-in");
          void card.offsetWidth;
          card.classList.add("is-filtering-in");
        }
      }
    });

    if (announce && workFilterStatus) {
      workFilterStatus.textContent = `Showing ${visibleCount} selected ${
        visibleCount === 1 ? "project" : "projects"
      }.`;
    }
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      applyCategoryFilter(pill.getAttribute("data-filter") || "all", true);
    });
  });

  function clearSkillFilter() {
    activeSkillKey = null;
    skillChips.forEach((chip) => {
      chip.classList.remove("is-active");
      chip.setAttribute("aria-pressed", "false");
    });
    workCards.forEach((card) => {
      card.classList.remove("is-skill-match", "is-skill-dimmed");
    });
    timelineItems.forEach((item) => {
      item.classList.remove("is-skill-match", "is-skill-dimmed");
    });
    if (skillsBanner) skillsBanner.hidden = true;
    if (workSkillBanner) workSkillBanner.hidden = true;
  }

  function applySkillFilter(skillKey, skillLabel) {
    if (activeSkillKey === skillKey) {
      clearSkillFilter();
      return;
    }

    activeSkillKey = skillKey;
    if (activeCategory !== "all") {
      applyCategoryFilter("all", false);
    }

    skillChips.forEach((chip) => {
      const isMatch = chip.getAttribute("data-skill") === skillKey;
      chip.classList.toggle("is-active", isMatch);
      chip.setAttribute("aria-pressed", String(isMatch));
    });

    let matchedWork = 0;
    workCards.forEach((card) => {
      const skills = (card.getAttribute("data-skills") || "").split(/\s+/);
      const match = skills.includes(skillKey);
      card.classList.add("is-revealed");
      card.classList.toggle("is-skill-match", match);
      card.classList.toggle("is-skill-dimmed", !match);
      if (match) matchedWork += 1;
    });

    let matchedRoles = 0;
    timelineItems.forEach((item) => {
      const skills = (item.getAttribute("data-skills") || "").split(/\s+/);
      const match = skills.includes(skillKey);
      item.classList.add("is-revealed");
      item.classList.toggle("is-skill-match", match);
      item.classList.toggle("is-skill-dimmed", !match);
      if (match) matchedRoles += 1;
    });

    if (skillsBanner && skillsBannerText && skillsBannerJump) {
      if (matchedWork > 0) {
        skillsBannerText.textContent = `Showing work using: ${skillLabel} (${matchedWork} ${
          matchedWork === 1 ? "project" : "projects"
        }${
          matchedRoles > 0
            ? `, ${matchedRoles} ${matchedRoles === 1 ? "role" : "roles"}`
            : ""
        })`;
        skillsBannerJump.href = "#work";
        skillsBannerJump.textContent = "Jump to Selected Work";
        skillsBannerJump.hidden = false;
      } else if (matchedRoles > 0) {
        skillsBannerText.textContent = `Showing experience using: ${skillLabel} (${matchedRoles} ${
          matchedRoles === 1 ? "role" : "roles"
        })`;
        skillsBannerJump.href = "#experience";
        skillsBannerJump.textContent = "Jump to Experience";
        skillsBannerJump.hidden = false;
      } else {
        skillsBannerText.textContent = `Selected: ${skillLabel} — core language from computer science coursework (no anonymized enterprise card tagged).`;
        skillsBannerJump.hidden = true;
      }
      skillsBanner.hidden = false;
    }

    if (workSkillBanner && workSkillBannerText) {
      if (matchedWork > 0) {
        workSkillBannerText.textContent = `Showing work using: ${skillLabel} (${matchedWork} of ${workCards.length} projects highlighted)`;
        workSkillBanner.hidden = false;
      } else {
        workSkillBanner.hidden = true;
      }
    }
  }

  skillChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.getAttribute("data-skill");
      const label = chip.getAttribute("data-skill-label") || chip.textContent.trim();
      if (key) applySkillFilter(key, label);
    });
  });

  clearSkillBtns.forEach((btn) => {
    btn.addEventListener("click", clearSkillFilter);
  });

  /* ------------------------------------------------------------------------
     Accessible Case-Study Architecture Modal (Focus Trap, Esc, Backdrop)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("case-modal");
  const modalPanel = document.getElementById("modal-panel");
  const modalClose = document.getElementById("modal-close");
  const modalIndex = document.getElementById("modal-index");
  const modalTitle = document.getElementById("modal-title");
  const modalFlow = document.getElementById("modal-flow");
  const modalContext = document.getElementById("modal-context");
  const modalApproach = document.getElementById("modal-approach");
  const modalResponsibilities = document.getElementById("modal-responsibilities");
  const modalStack = document.getElementById("modal-stack");

  let previouslyFocused = null;

  function getModalFocusable() {
    if (!modalPanel) return [];
    return Array.from(
      modalPanel.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (previouslyFocused && typeof previouslyFocused.focus === "function") {
      previouslyFocused.focus();
    }
    previouslyFocused = null;
  }

  const NODE_ICONS = {
    file: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6"],
    doc: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M8 13h8", "M8 17h6"],
    code: ["m16 18 6-6-6-6", "m8 6-6 6 6 6"],
    db: ["M4 6c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3Z", "M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6", "M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"],
    clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z", "M12 6v6l4 2"],
    layers: ["m12 2 9 4.5-9 4.5L3 6.5 12 2Z", "m3 12 9 4.5 9-4.5", "m3 17.5 9 4.5 9-4.5"],
    send: ["m22 2-7 20-4-9-9-4Z", "M22 2 11 13"],
    globe: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z", "M2 12h20", "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"],
    pin: ["M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z", "M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"],
    layout: ["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Z", "M3 9h18", "M9 21V9"],
  };

  function createNodeIconSvg(iconName) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "arch-node-icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    (NODE_ICONS[iconName] || NODE_ICONS.layers).forEach((d) => {
      const p = document.createElementNS(svgNS, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  function openModal(caseId) {
    const study = CASE_STUDIES[caseId];
    if (!study || !modal || !modalTitle || !modalFlow) return;

    previouslyFocused = document.activeElement;
    if (modalIndex) modalIndex.textContent = study.index;
    modalTitle.textContent = study.title;
    if (modalContext) modalContext.textContent = study.context;
    if (modalApproach) modalApproach.textContent = study.approach;

    modalFlow.innerHTML = "";
    study.flow.forEach((node, idx) => {
      const li = document.createElement("li");
      li.className = "arch-node";

      const head = document.createElement("div");
      head.className = "arch-node-head";

      const step = document.createElement("span");
      step.className = "arch-node-step";
      step.textContent = `0${idx + 1}`;

      head.append(step, createNodeIconSvg(node.icon));

      const label = document.createElement("span");
      label.className = "arch-node-label";
      label.textContent = node.label;

      const detail = document.createElement("span");
      detail.className = "arch-node-detail";
      detail.textContent = node.detail;

      li.append(head, label, detail);
      modalFlow.appendChild(li);

      if (idx < study.flow.length - 1) {
        const arrow = document.createElement("li");
        arrow.className = "arch-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.appendChild(createArrowSvg(false));
        modalFlow.appendChild(arrow);
      }
    });

    if (modalResponsibilities) {
      modalResponsibilities.innerHTML = "";
      study.responsibilities.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        modalResponsibilities.appendChild(li);
      });
    }

    if (modalStack) {
      modalStack.innerHTML = "";
      study.stack.forEach((tech) => {
        const li = document.createElement("li");
        li.textContent = tech;
        modalStack.appendChild(li);
      });
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (modalClose) modalClose.focus();
  }

  document.querySelectorAll("[data-case-id]").forEach((trigger) => {
    if (trigger.tagName !== "BUTTON") return;
    trigger.addEventListener("click", () => {
      openModal(trigger.getAttribute("data-case-id"));
    });
  });

  if (modal && modalClose) {
    modalClose.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getModalFocusable();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Cursor Spotlight on Cards (Fine-Pointer / Desktop Only)
     ------------------------------------------------------------------------ */
  if (hasFinePointer) {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener(
        "pointermove",
        (event) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal (Progressive, Bypassed Under Reduced Motion)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
  if (
    revealEls.length &&
    !prefersReducedMotion &&
    "IntersectionObserver" in window
  ) {
    root.classList.add("js-reveal");
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     One-Click Copy Email
     ------------------------------------------------------------------------ */
  if (copyBtn && copyStatus) {
    let resetTimer = null;
    const labelSpan = copyBtn.querySelector(".copy-btn-text");

    async function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(helper);
      if (!copied) throw new Error("Copy command rejected");
    }

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "";
      try {
        await copyText(email);
        copyBtn.classList.add("is-copied");
        if (labelSpan) labelSpan.textContent = "Copied";
        copyStatus.textContent = "Email address copied to clipboard.";
        showToast("Email copied to clipboard");
      } catch {
        copyStatus.textContent = `Copy failed. Email: ${email}`;
        showToast("Could not copy email");
      }

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        if (labelSpan) labelSpan.textContent = "Copy";
        copyStatus.textContent = "";
      }, 2500);
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Contact Form Validation (progressive enhancement)
     ------------------------------------------------------------------------ */
  if (contactForm) {
    contactForm.setAttribute("novalidate", "");
    const summary = document.getElementById("form-error-summary");
    const summaryList = document.getElementById("form-error-list");

    const rules = [
      {
        id: "name",
        validate: (v) => (v.trim() ? "" : "Enter your name."),
      },
      {
        id: "email",
        validate: (v) => {
          const val = v.trim();
          if (!val) return "Enter your email address.";
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
            ? ""
            : "Enter a valid email address.";
        },
      },
      {
        id: "message",
        validate: (v) => (v.trim() ? "" : "Enter a message."),
      },
    ];

    function setFieldError(id, msg) {
      const input = document.getElementById(id);
      const err = document.getElementById(`${id}-error`);
      if (!input || !err) return;
      err.textContent = msg;
      if (msg) {
        input.setAttribute("aria-invalid", "true");
      } else {
        input.removeAttribute("aria-invalid");
      }
    }

    rules.forEach(({ id, validate }) => {
      const input = document.getElementById(id);
      if (!input) return;
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          setFieldError(id, validate(input.value));
          if (summary && !contactForm.querySelector('[aria-invalid="true"]')) {
            summary.hidden = true;
          }
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      const errors = [];
      rules.forEach(({ id, validate }) => {
        const input = document.getElementById(id);
        if (!input) return;
        const msg = validate(input.value);
        setFieldError(id, msg);
        if (msg) errors.push({ id, msg });
      });

      if (!errors.length) {
        if (summary) summary.hidden = true;
        return;
      }

      event.preventDefault();
      if (summary && summaryList) {
        summaryList.innerHTML = "";
        errors.forEach(({ id, msg }) => {
          const li = document.createElement("li");
          const link = document.createElement("a");
          link.href = `#${id}`;
          link.textContent = msg;
          li.appendChild(link);
          summaryList.appendChild(li);
        });
        summary.hidden = false;
        summary.focus();
      }
    });
  }
})();
