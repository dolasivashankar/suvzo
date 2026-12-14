/**
 * ============================================================================
 * SUVZO.IN — Interactive Configuration & Application Script
 * ============================================================================
 *
 * OWNER QUICK-EDIT GUIDE:
 * 1. GOOGLE_FORM_URL : Paste your live Google Form link below.
 * 2. LEGAL_CONFIG    : Update the "Last Updated" dates whenever you edit
 *                      Terms & Conditions or Privacy Policy in index.html.
 * 3. PORTFOLIO_ITEMS : Replace placeholder image/video URLs with your real
 *                      project files or hosted links, and set isPlaceholder: false.
 * ============================================================================
 */

/* ----------------------------------------------------------------------------
 * 1. CENTRAL BOOKING CONFIGURATION
 * Replace the placeholder string below with your live Google Form URL, e.g.:
 * const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";
 * ---------------------------------------------------------------------------- */
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdy31dppp7OYhx9lRAn-KmyPmthGSvy_by7O2YEh-DzdAra0g/viewform?usp=publish-editor";

/* ----------------------------------------------------------------------------
 * 2. LEGAL DATES CONFIGURATION
 * Update these strings whenever you revise legal notices in index.html.
 * ---------------------------------------------------------------------------- */
const LEGAL_CONFIG = {
  termsLastUpdated: "December 14, 2026",
  privacyLastUpdated: "December 14, 2026"
};

/* ----------------------------------------------------------------------------
 * 3. PORTFOLIO SHOWCASE CONFIGURATION
 * Categories supported:
 *   "Reels" | "Video Production" | "Branding" | "Social Media" | "Creative Campaigns"
 *
 * Media types supported:
 *   mediaType: "image" -> displays image at mediaUrl
 *   mediaType: "video" -> displays posterUrl in grid (or muted looping video if
 *                         mediaUrl points to an .mp4/.webm file) and plays with
 *                         controls inside the lightbox modal.
 * ---------------------------------------------------------------------------- */
const PORTFOLIO_ITEMS = [
  {
    id: "slot-reels-01",
    category: "Reels",
    title: "Vertical Reels — Showcase Slot 01",
    format: "9:16 Short-Form Video Slot",
    mediaType: "video",
    mediaUrl: "",
    posterUrl: "assets/images/portfolio-reels.jpg",
    aspectLabel: "Vertical 9:16",
    placeholderNote:
      "Placeholder showcase frame. Add your MP4 path in assets/videos/ (e.g. 'assets/videos/reel-01.mp4') to mediaUrl and set isPlaceholder: false in script.js.",
    isPlaceholder: true
  },
  {
    id: "slot-video-02",
    category: "Video Production",
    title: "Commercial Film — Showcase Slot 02",
    format: "16:9 Production Video Slot",
    mediaType: "video",
    mediaUrl: "",
    posterUrl: "assets/images/portfolio-video-production.svg",
    aspectLabel: "Widescreen 16:9",
    placeholderNote:
      "Placeholder video production slot. Replace posterUrl with a film still and mediaUrl with your MP4/WebM path when ready.",
    isPlaceholder: true
  },
  {
    id: "slot-branding-03",
    category: "Branding",
    title: "Visual Identity — Showcase Slot 03",
    format: "Brand Identity & Packaging Plate",
    mediaType: "image",
    mediaUrl: "assets/images/portfolio-branding.svg",
    posterUrl: "assets/images/portfolio-branding.svg",
    aspectLabel: "Editorial 4:3",
    placeholderNote:
      "Placeholder branding showcase slot. Replace mediaUrl with approved brand identity imagery in assets/images/.",
    isPlaceholder: true
  },
  {
    id: "slot-social-04",
    category: "Social Media",
    title: "Social Visual Grid — Showcase Slot 04",
    format: "4:5 Editorial Feed Composition",
    mediaType: "image",
    mediaUrl: "assets/images/portfolio-social-media.svg",
    posterUrl: "assets/images/portfolio-social-media.svg",
    aspectLabel: "Feed 4:5",
    placeholderNote:
      "Placeholder social media showcase slot. Replace mediaUrl with curated feed artwork in assets/images/.",
    isPlaceholder: true
  },
  {
    id: "slot-campaign-05",
    category: "Creative Campaigns",
    title: "Campaign Direction — Showcase Slot 05",
    format: "Multi-Format Launch Showcase",
    mediaType: "image",
    mediaUrl: "assets/images/portfolio-campaigns.svg",
    posterUrl: "assets/images/portfolio-campaigns.svg",
    aspectLabel: "Campaign 16:10",
    placeholderNote:
      "Placeholder creative campaign showcase slot. Update mediaUrl or switch mediaType to 'video' for campaign reels.",
    isPlaceholder: true
  },
  {
    id: "slot-reels-edit-06",
    category: "Reels",
    title: "Motion Cut & Grading — Showcase Slot 06",
    format: "Short-Form Edit & Finishing Slot",
    mediaType: "video",
    mediaUrl: "",
    posterUrl: "assets/images/portfolio-reels-cut.svg",
    aspectLabel: "Vertical 9:16",
    placeholderNote:
      "Placeholder short-form edit & finishing slot. Add your MP4 clip path to mediaUrl and set isPlaceholder: false when ready.",
    isPlaceholder: true
  }
];

/* ============================================================================
 * INTERNAL APPLICATION LOGIC (No changes required below for routine edits)
 * ============================================================================ */
(function initSuvzoSite() {
  "use strict";

  const PLACEHOLDER_TOKENS = [
    "",
    "PASTE_YOUR_GOOGLE_FORM_LINK_HERE",
    "YOUR_GOOGLE_FORM_URL",
    "YOUR_GOOGLE_FORM_LINK",
    "#"
  ];

  let activeModal = null;
  let lastFocusedElement = null;

  /**
   * Validates that GOOGLE_FORM_URL is a real HTTP(S) URL and not an untouched placeholder.
   */
  function getValidatedBookingUrl(rawUrl) {
    if (typeof rawUrl !== "string") return null;
    const trimmed = rawUrl.trim();
    if (!trimmed || PLACEHOLDER_TOKENS.includes(trimmed.toUpperCase()) || PLACEHOLDER_TOKENS.includes(trimmed)) {
      return null;
    }

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
      return null;
    } catch (_err) {
      return null;
    }
  }

  /**
   * Configures every booking button across the site to use GOOGLE_FORM_URL.
   */
  function initBookingButtons() {
    const validUrl = getValidatedBookingUrl(GOOGLE_FORM_URL);
    const bookingLinks = document.querySelectorAll("[data-book-service]");
    const serviceLabelEl = document.getElementById("booking-notice-service");

    bookingLinks.forEach((link) => {
      if (validUrl) {
        link.setAttribute("href", validUrl);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
      } else {
        link.setAttribute("href", "#booking-unavailable");
        link.removeAttribute("target");
      }

      link.addEventListener("click", (event) => {
        const currentValidUrl = getValidatedBookingUrl(GOOGLE_FORM_URL);
        if (currentValidUrl) {
          // If the element wasn't already configured with an external target, open cleanly in a new tab.
          if (link.getAttribute("href") !== currentValidUrl) {
            event.preventDefault();
            window.open(currentValidUrl, "_blank", "noopener,noreferrer");
          }
          return;
        }

        event.preventDefault();
        const serviceName = link.getAttribute("data-service-name") || "this service";
        if (serviceLabelEl) {
          serviceLabelEl.textContent = serviceName;
        }
        openModal("booking-notice-modal", link);
      });
    });
  }

  /**
   * Syncs footer copyright year and legal Last Updated labels.
   */
  function initDates() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      const year = new Date().getFullYear();
      yearEl.textContent = String(year >= 2026 ? year : 2026);
    }

    document.querySelectorAll(".js-terms-updated").forEach((el) => {
      if (LEGAL_CONFIG.termsLastUpdated) {
        el.textContent = LEGAL_CONFIG.termsLastUpdated;
      }
    });

    document.querySelectorAll(".js-privacy-updated").forEach((el) => {
      if (LEGAL_CONFIG.privacyLastUpdated) {
        el.textContent = LEGAL_CONFIG.privacyLastUpdated;
      }
    });
  }

  /**
   * Sticky Header State, Smooth Scroll Navigation & Mobile Drawer
   */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const mobileDrawer = document.getElementById("mobile-nav-drawer");
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link, .mobile-nav-link, .header-actions a[href^="#"], .brand-lockup, .hero-cta-row a[href^="#"]');
    const backToTopBtn = document.getElementById("back-to-top");

    function setDrawerOpen(isOpen) {
      if (!menuToggle || !mobileDrawer) return;
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
      mobileDrawer.classList.toggle("is-open", isOpen);
    }

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener("click", () => {
        const isCurrentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setDrawerOpen(!isCurrentlyOpen);
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 920) {
          setDrawerOpen(false);
        }
      });
    }

    // Smooth scrolling with sticky header offset
    navLinks.forEach((anchor) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || !targetId.startsWith("#") || targetId === "#booking-service" || targetId === "#booking-unavailable") {
        return;
      }

      anchor.addEventListener("click", (event) => {
        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        setDrawerOpen(false);

        const headerHeight = header ? header.offsetHeight : 0;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight + 2;
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: prefersReduced ? "auto" : "smooth"
        });
      });
    });

    // Footer smooth navigation & back to top
    document.querySelectorAll('.footer-links a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const targetId = anchor.getAttribute("href");
        const targetEl = targetId ? document.querySelector(targetId) : null;
        if (!targetEl) return;

        event.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight + 2;
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: prefersReduced ? "auto" : "smooth"
        });
      });
    });

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? "auto" : "smooth"
        });
      });
    }

    // Sticky header border shadow on scroll + scroll progress hairline
    const progressBar = document.getElementById("scroll-progress-bar");
    let scrollTicking = false;

    function updateHeaderOnScroll() {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 18);
      }
      if (progressBar) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      scrollTicking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          window.requestAnimationFrame(updateHeaderOnScroll);
          scrollTicking = true;
        }
      },
      { passive: true }
    );
    updateHeaderOnScroll();

    // Active section highlight
    const sections = document.querySelectorAll("main section[id]");
    const desktopNavLinks = document.querySelectorAll(".desktop-nav .nav-link");

    if ("IntersectionObserver" in window && sections.length && desktopNavLinks.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            desktopNavLinks.forEach((link) => {
              const href = link.getAttribute("href");
              link.classList.toggle("is-active", href === `#${id}` || (id === "why-suvzo" && href === "#work"));
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );

      sections.forEach((section) => spy.observe(section));
    }

    return { setDrawerOpen };
  }

  /**
   * Renders & Filters Portfolio Items from PORTFOLIO_ITEMS
   */
  function initPortfolio() {
    const grid = document.getElementById("portfolio-grid");
    const filterButtons = document.querySelectorAll(".portfolio-filters .filter-btn");
    if (!grid) return;

    function createPortfolioCard(item) {
      const card = document.createElement("article");
      card.className = "portfolio-card";
      card.dataset.category = item.category;

      const mediaWrap = document.createElement("div");
      mediaWrap.className = "portfolio-media-wrap";

      const isPlayableVideo =
        item.mediaType === "video" &&
        typeof item.mediaUrl === "string" &&
        item.mediaUrl.trim() !== "";

      if (isPlayableVideo) {
        const video = document.createElement("video");
        video.src = item.mediaUrl;
        if (item.posterUrl) video.poster = item.posterUrl;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.setAttribute("aria-label", item.title);
        mediaWrap.appendChild(video);
      } else {
        const img = document.createElement("img");
        img.src = item.posterUrl || item.mediaUrl || "assets/images/portfolio-branding.svg";
        img.alt = `${item.title} — ${item.category}`;
        img.loading = "lazy";
        mediaWrap.appendChild(img);
      }

      if (item.isPlaceholder) {
        const slotTag = document.createElement("span");
        slotTag.className = "portfolio-slot-tag";
        slotTag.textContent = "Showcase Placeholder";
        mediaWrap.appendChild(slotTag);
      }

      if (item.mediaType === "video") {
        const videoBadge = document.createElement("span");
        videoBadge.className = "portfolio-video-badge";
        videoBadge.innerHTML = `
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6,4 20,12 6,20"></polygon>
          </svg>
          <span>${isPlayableVideo ? "Video Reel" : "Video Slot"}</span>
        `;
        mediaWrap.appendChild(videoBadge);
      }

      const meta = document.createElement("div");
      meta.className = "portfolio-meta";

      const catEl = document.createElement("span");
      catEl.className = "portfolio-cat";
      catEl.textContent = `${item.category} • ${item.aspectLabel || ""}`.replace(/\s•\s$/, "");

      const titleEl = document.createElement("h3");
      titleEl.className = "portfolio-title";
      titleEl.textContent = item.title;

      const formatEl = document.createElement("p");
      formatEl.className = "portfolio-format";
      formatEl.textContent = item.format;

      const previewBtn = document.createElement("button");
      previewBtn.type = "button";
      previewBtn.className = "portfolio-preview-btn";
      previewBtn.textContent = item.mediaType === "video" ? "Preview Video Slot" : "Preview Frame";
      previewBtn.addEventListener("click", () => openPortfolioModal(item, previewBtn));

      meta.append(catEl, titleEl, formatEl, previewBtn);
      card.append(mediaWrap, meta);

      return card;
    }

    function renderPortfolio(category) {
      grid.innerHTML = "";
      const filtered =
        category === "All"
          ? PORTFOLIO_ITEMS
          : PORTFOLIO_ITEMS.filter((item) => item.category === category);

      filtered.forEach((item, index) => {
        const card = createPortfolioCard(item);
        card.style.animationDelay = `${Math.min(index * 45, 225)}ms`;
        grid.appendChild(card);
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-filter") || "All";
        filterButtons.forEach((other) => {
          const isCurrent = other === btn;
          other.classList.toggle("is-active", isCurrent);
          other.setAttribute("aria-pressed", String(isCurrent));
        });
        renderPortfolio(category);
      });
    });

    renderPortfolio("All");
  }

  /**
   * Opens the Portfolio Preview Lightbox Modal
   */
  function openPortfolioModal(item, triggerEl) {
    const modal = document.getElementById("portfolio-modal");
    const catEl = document.getElementById("portfolio-modal-category");
    const titleEl = document.getElementById("portfolio-modal-title");
    const stageEl = document.getElementById("portfolio-modal-stage");
    const formatEl = document.getElementById("portfolio-modal-format");
    const noteEl = document.getElementById("portfolio-modal-note");

    if (!modal || !stageEl) return;

    if (catEl) catEl.textContent = `${item.category} — ${item.aspectLabel || "Showcase"}`;
    if (titleEl) titleEl.textContent = item.title;
    if (formatEl) formatEl.textContent = `Format: ${item.format}`;
    if (noteEl) noteEl.textContent = item.placeholderNote || "";

    stageEl.innerHTML = "";
    const hasVideoUrl =
      item.mediaType === "video" &&
      typeof item.mediaUrl === "string" &&
      item.mediaUrl.trim() !== "";

    if (hasVideoUrl) {
      const video = document.createElement("video");
      video.src = item.mediaUrl;
      if (item.posterUrl) video.poster = item.posterUrl;
      video.controls = true;
      video.playsInline = true;
      video.autoplay = true;
      video.muted = true;
      stageEl.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = item.posterUrl || item.mediaUrl || "assets/images/portfolio-branding.svg";
      img.alt = item.title;
      stageEl.appendChild(img);
    }

    openModal("portfolio-modal", triggerEl);
  }

  /**
   * Accessible Modal System (Terms, Privacy Draft, Booking Notice, Portfolio)
   */
  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
  }

  function openModal(modalId, triggerEl) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    if (activeModal && activeModal !== modal) {
      closeModal(activeModal, false);
    }

    lastFocusedElement = triggerEl || document.activeElement;
    activeModal = modal;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const scrollArea = modal.querySelector(".legal-scroll-body");
    if (scrollArea) {
      scrollArea.scrollTop = 0;
    }

    const closeBtn = modal.querySelector(".modal-close-btn");
    window.setTimeout(() => {
      if (closeBtn) {
        closeBtn.focus();
      } else {
        const focusables = getFocusableElements(modal);
        if (focusables[0]) focusables[0].focus();
      }
    }, 30);
  }

  function closeModal(modal, restoreFocus = true) {
    if (!modal) return;

    // Pause any active video inside modal
    modal.querySelectorAll("video").forEach((vid) => {
      vid.pause();
    });

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (activeModal === modal) {
      activeModal = null;
    }

    if (restoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  function initModals(navController) {
    document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const targetModalId = trigger.getAttribute("data-open-modal");
        if (targetModalId) {
          openModal(targetModalId, trigger);
        }
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) {
          closeModal(backdrop);
        }
      });

      backdrop.querySelectorAll("[data-close-modal]").forEach((closeBtn) => {
        closeBtn.addEventListener("click", () => closeModal(backdrop));
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (activeModal) {
          event.preventDefault();
          closeModal(activeModal);
          return;
        }
        if (navController) {
          navController.setDrawerOpen(false);
        }
      }

      if (event.key === "Tab" && activeModal) {
        const focusables = getFocusableElements(activeModal);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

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

  /**
   * Subtle Section Reveal Animations (Respects prefers-reduced-motion)
   */
  function initRevealAnimations() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = document.querySelectorAll(".reveal-up");
    if (prefersReduced || !("IntersectionObserver" in window) || !revealEls.length) {
      return;
    }

    document.documentElement.classList.add("has-reveal");

    function revealVisibleOrPassed() {
      revealEls.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98) {
          el.classList.add("is-visible");
        }
      });
    }

    revealVisibleOrPassed();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 80px 0px" }
    );

    revealEls.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });

    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDates();
    const navController = initNavigation();
    initPortfolio();
    initBookingButtons();
    initModals(navController);
    initRevealAnimations();
  });
})();
